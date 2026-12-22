import type { Context, Config } from "@netlify/functions";

// Server-side proxy for the R3 app's AI features. Keeps ANTHROPIC_API_KEY off
// the client, and only answers families who are signed in to the app.

// Both values are public: they already ship inside app.html.
const SUPABASE_URL = "https://djyaiyasgytendldrtpa.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable__Lg2WFYhA212kD2M7z2fhQ_otKuP8kO";

const DEFAULT_MODEL = "claude-sonnet-5-6";
const ALLOWED_MODELS = new Set([DEFAULT_MODEL, "claude-haiku-5-5"]);

// Current models think before answering and that counts toward max_tokens, so
// each request gets extra room on top of what the app asked for.
const THINKING_ROOM = 4000;
const MAX_TOKENS_CAP = 12000;

// Dollars per million tokens: [input, output].
const PRICES: Record<string, [number, number]> = {
  "claude-sonnet-5-6": [2, 10],
  "claude-haiku-5-5": [0.1, 0.5],
};

// Best-effort brake on runaway use. It is per server instance, so the spending
// limit in the Anthropic console is still the real ceiling.
const MAX_PER_MINUTE = 30;
const recent = new Map<string, number[]>();
const verified = new Map<string, { userId: string; until: number }>();

const json = (status: number, error: string) =>
  new Response(JSON.stringify({ error }), {
    status,
    headers: { "Content-Type": "application/json" },
  });

async function signedInUser(req: Request): Promise<string | null> {
  const match = /^Bearer (.+)$/.exec(req.headers.get("authorization") || "");
  if (!match) return null;
  const token = match[1];
  const now = Date.now();
  const known = verified.get(token);
  if (known && known.until > now) return known.userId;
  const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return null;
  const user = (await res.json()) as { id?: string };
  if (!user.id) return null;
  if (verified.size > 500) verified.clear();
  verified.set(token, { userId: user.id, until: now + 5 * 60 * 1000 });
  return user.id;
}

function tooFast(userId: string): boolean {
  const now = Date.now();
  const times = (recent.get(userId) || []).filter((t) => now - t < 60_000);
  if (times.length >= MAX_PER_MINUTE) return true;
  times.push(now);
  if (recent.size > 500) recent.clear();
  recent.set(userId, times);
  return false;
}

// Adds this request's cost to the family's monthly total, which drives the
// usage warning in the app. A failure here never blocks the lesson.
async function recordCost(req: Request, model: string, replyText: string) {
  try {
    const usage = JSON.parse(replyText).usage;
    if (!usage) return;
    const [input, output] = PRICES[model];
    const cost = (usage.input_tokens * input + usage.output_tokens * output) / 1_000_000;
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/record_ai_usage`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: req.headers.get("authorization") || "",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ p_cost: cost }),
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) console.error("AI usage not recorded", res.status);
  } catch (err) {
    console.error("AI usage not recorded", String(err));
  }
}

export default async (req: Request, context: Context) => {
  if (req.method !== "POST") return json(405, "Method not allowed");

  const apiKey = Netlify.env.get("ANTHROPIC_API_KEY");
  if (!apiKey) return json(500, "Server misconfigured: ANTHROPIC_API_KEY not set");

  let userId: string | null;
  try {
    userId = await signedInUser(req);
  } catch {
    return json(503, "Could not check sign-in");
  }
  if (!userId) return json(401, "Please sign in");
  if (tooFast(userId)) return json(429, "Too many requests. Wait a minute and try again.");

  let body: Record<string, any>;
  try {
    body = await req.json();
  } catch {
    return json(400, "Invalid JSON body");
  }
  if (!body || !Array.isArray(body.messages)) return json(400, "Invalid request");

  // Only the fields the app uses are passed on.
  const payload: Record<string, any> = {
    model: ALLOWED_MODELS.has(body.model) ? body.model : DEFAULT_MODEL,
    max_tokens: Math.min((Number(body.max_tokens) || 1000) + THINKING_ROOM, MAX_TOKENS_CAP),
    output_config: { effort: body.output_config?.effort === "medium" ? "medium" : "low" },
    messages: body.messages,
  };
  if (body.system) payload.system = body.system;

  let upstream: Response;
  try {
    upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    return json(502, "Upstream request failed");
  }

  const replyText = await upstream.text();
  if (upstream.ok) await recordCost(req, payload.model, replyText);
  return new Response(replyText, {
    status: upstream.status,
    headers: { "Content-Type": "application/json" },
  });
};

export const config: Config = {
  path: "/.netlify/functions/claude",
};
