# Pioneer Pathway — Changelog

This is the one authoritative record of what's shipped, when, and why. Every entry answers three things: **what changed**, **which part of the product it touches**, and **which work lane it belongs to**. Nothing ships without an entry here first, and no entry gets written without Collin's sign-off.

**Product surfaces:** Website · Parent/Teacher app · Student app (not yet built)
**Work lanes:** Technical (database/security/data) · UI/UX · Marketing

---

## Draft / in review

### 2026-12-26 — v130 (draft, not live): Review alerts on the parent's devices
**What changes:** Settings gets a "Review alerts" section. A parent turns it on once on each laptop, iPad or iPhone. When a student finishes a lesson, a worksheet or an activity on another device, those devices get an alert with the child's name and the lesson. Tapping it opens Work to Review. Half-finished activities stay quiet unless one has a note for the parent. If the student is offline, the alert goes out once they reconnect (within 12 hours). Signing out turns alerts off on that device.
**On iPhone and iPad:** the app must first be added to the Home Screen and opened from that icon. This is Apple's rule. The Settings screen shows the steps.
**Limits:** works on the website version only, not the desktop app. The device the student is using does not alert itself.
**Needed to go live:** one new private list of devices in the database, and a pair of alert keys on the server.
**Tested:** 9 server checks and 15 browser checks, all passing, against a stand-in server. Not yet tested as a real alert on a real Mac, iPad or iPhone.
**Surface:** Parent/Teacher app + Student app · **Lane:** Technical

### 2026-08-24 — Full status report (printable)
A complete, thorough status report covering everything done, connected-but-not-live, and still open — including the stalled MailerLite connection and the unfixed waitlist-capture problem. Built as a printable document matching the site's real brand, same pattern as the compliance checklist. Saved at `research/status-report-2026-08-24.html`.
**Surface:** N/A (internal) · **Lane:** N/A (internal)

---

### 2026-09-08 — MailerLite email automations written, active, and tested
Both welcome-email automations ("Waitlist Welcome" and "Compliance Checklist Delivery") now have real, finished email text (written 2026-09-02, pasted into MailerLite's editor by Collin) and are switched on. Tested by sending real copies to Collin's inbox — both arrived correctly with the right subject and content. This closes out the MailerLite build started 2026-08-25.
**Decision (2026-09-08):** the `/nc-checklist` signup page stays unlinked from the live site for now — reachable only by direct address, private/soft-launch by choice, not an oversight.
**Surface:** Website · **Lane:** Marketing

## Reference material (not shipped features — background research to inform future work)

### 2026-08-20 — Tools/connectors inventory + real gap list
A full accounting of every connected service, skill, and API key available for this project, plus a recommendation to stay on a single AI provider (Claude) for now. Also checked directly and confirmed the actual gaps, ranked by urgency: **(1) the homepage waitlist form doesn't actually send signups anywhere — they only save in each visitor's own browser, so Collin currently can't see who's signed up; (2) no email-sending service is connected**, which the compliance-checklist email-gate decision also depends on. Lower-priority gaps also listed: analytics, social posting, uptime monitoring, SMS, domain/DNS access. Saved at `research/tools-and-connectors-2026-08-20.md`.
**Surface:** Website · **Lane:** Marketing + Technical

### 2026-08-20 — Overnight UI research (scheduled attempt failed, redone live)
The overnight scheduled version of this job failed partway through — the cloud environment's GitHub connection doesn't currently have permission to post notifications on this repo (a 403 error), which likely also stopped it before it could save any file. Confirmed: no report file or commit resulted from the overnight attempt. **Fix going forward: scheduled research/report tasks should save results as a file commit only, and skip trying to open a GitHub notification, until the permission gap is resolved.** Redone directly (live, same morning) instead: real research on polished app UI (Duolingo, Linear, Notion, Things 3, Seesaw/ClassDojo), with real sources, applied to Pioneer Pathway's five pillars, plus a concrete list of "AI-generated design" tells to avoid. Saved at `research/ui-inspiration-2026-08-20.md`.
**Surface:** Parent/Teacher · **Lane:** UI/UX

### 2026-08-20 — Session recap + tomorrow's agenda
A plain-language recap of everything from tonight's session, plus a proposed agenda for the next session (review the UI research and the gap list; the compliance checklist redesign stays on Friday's schedule, not tomorrow's). Saved at `research/session-recap-2026-08-20.md`. A reminder is scheduled for 2026-08-20 9am ET.

---

## Phase 0 rewrite progress (saved, not live — separate project, doesn't touch the real site)

### 2026-08-20 — Login wired into the rewrite project
Connected the new, properly-organized rewrite to the same account system the live app already uses (same accounts, same passwords, nothing changes for existing users). Built the login/signup screen and confirmed it actually talks to the real account system correctly.
**Surface:** Parent/Teacher (rewrite) · **Lane:** Technical

---

## Shipped

### 2027-01-02 — v146: Full-year courses for 4th grade
**Why:** the built-in courses had 24 lessons per subject. Math ran out in about five weeks.
**What changes:** 4th grade gets a 36-week course in all eight subjects: 744 lessons plus review, check and sharing days, 936 school-day slots in all. Lessons are still written by AI when they are opened. Other grades keep the short courses for now.
**New 4th graders:** get the full year automatically, from "Add student" or first-time setup.
**Children already using the app:** nothing switches by itself. A "Switch to full-year courses" button on the Family card lists each subject. Finished lessons, lessons with worksheets, and the family's own units stay. Grades don't change. The Sacraments and The Saints stay, at the end of Religion. Lessons not yet started are set aside, and "Undo" brings them back in any subject until the child starts a full-year lesson in it.
**Starting point:** after switching, the app asks where the child should start. The placement quiz now samples four units across the whole year instead of the first four.
**Includes:** everything in v145 (joining mid-year, Records grades, lessons for a second child). The two ship together.
**Limits:** new families get a Bible overview without sacraments or saints; that is waiting on a decision. Heather has not reviewed the outlines. A family on a light daily schedule will need more than 36 weeks. One full-year child adds about 500 KB of saved data, so three or more on one device needs a storage check.
**AI cost:** not measured. The website's usage table has no entries yet. Estimate for writing every lesson once: about $25 to $35 per child per year at the prices set in the server file. Quizzes, worksheets and grading are extra. The desktop app uses the family's own Claude plan.
**Tested:** in a browser with a made-up family: 63 checks on the website build and 62 on the desktop build. On a copy of the current family data, backed up 2027-01-02: 7 checks on each build, covering switching all eight subjects, keeping work, grades and dates, and undoing. All passing. Not tested with real AI lessons or quiz questions, the live shared database, or a real iPad.
**Builds on:** v143. The desktop build does not include the v144 covers.
**Where it is live:** website and desktop app, signed off by Collin 2027-01-02. Family data was backed up first: the desktop records to `backups/family-data-before-v146.json`, and the website records to `backups.app_state_before_v146` in the database.
**Surface:** Parent/Teacher app + Student app (desktop and website) · **Lane:** Technical + UI/UX

### 2027-01-02 — v145 (shipped inside v146): Joining mid-year, and Records grades from real scores
**Why:** a child who joins partway through the year had to start at the first unit. "Start here" only moved earlier units to the end of the course. The Records grade was the percent of lessons finished, so a child partway through the year could show an F.
**Joining mid-year:** after adding a student, and at the end of first-time setup from about mid-September through May, the app asks if the child is starting fresh or joining mid-year. One screen lists every subject with a suggested unit based on the date. The parent can change any of them or open the placement quiz, which only sets the unit here and is not filed as a grade. "Joining mid-year" is also a button on each Family card.
**Covered before R3:** earlier units leave the schedule, progress, grades and the student's page. They show in gray on the course page with "Bring back," and in their own list on Records. They are never marked complete. Lessons the child already finished or handed in are always kept.
**Course page:** "Start here" now offers "Skip earlier units" as well as moving them to the end. Any waiting unit can be marked "Already covered."
**Records grades:** the grade is now the average of the scores in the Grade Book, with a dash when nothing is graded. The grade export matches, and lists covered units.
**Also fixed:** a student added after setup got no lessons and no calendar. Calendar "Rebuild" no longer plans a new student's lessons before the day they joined.
**Limits:** the built-in courses are 4 units of 6 lessons. A February joiner who skips two units has 12 lessons left per subject, about two and a half weeks of Math. The screen shows the date each subject runs out. The year topic map still lists skipped topics.
**Known, not changed:** the Compliance overview's "Avg Lesson Mastery" and its overall score still use percent of lessons finished.
**Tested:** in a browser with a made-up family dated February 1: 45 checks on the website build and 44 on the desktop build, all passing. Not tested with real AI quiz questions, the real shared database, a real iPad, or a copy of the family's own saved data.
**Builds on:** v143. The desktop build does not include the v144 covers.
**Where it is live:** website and desktop app, as part of v146.
**Surface:** Parent/Teacher app + Student app (desktop and website) · **Lane:** Technical + UI/UX

### 2026-12-30 — v143: Book covers in the Library
**Why:** Collin wants covers on the book cards. The cards only had a colored strip with an emoji.
**What changes:** each of the 75 cards now shows a book cover at the top. The descriptions, tags, search and the Read Free, Listen and Buy buttons are unchanged.
**Where covers come from:** 73 are real covers shown straight from Open Library, a free library site that lets other sites show its covers. Each was picked by hand and checked against its title. The page credits Open Library with a link. No family information is sent.
**No picture:** if a cover cannot load, the card shows a cover the app draws itself, with the title and author. Two books always use the drawn cover because no correct one was found: Story of the World Vol. 1 and CK-12 Earth Science.
**Limits:** the desktop app is expected to show the drawn covers, because it blocks pictures from other sites. Some covers show a different edition from the one behind the Read Free link. The covers belong to their publishers.
**Tested:** website and desktop builds in a browser with sample data and stand-in pictures: 68 checks on both looks, with pictures loading and blocked, at phone, tablet and computer widths. All 73 real covers were loaded and looked at in Chrome. Not tested on a real iPad or in the real desktop app.
**Where it is live:** website and desktop app, signed off by Collin 2026-12-30. Family data was backed up before the desktop update.
**Surface:** Parent/Teacher app (desktop and website) · **Lane:** UI/UX

### 2026-12-30 — v142: Camera banner matches the page
**Why:** the dark brown "Grade paper work" banner sat above the page title and clashed with the light newspaper look.
**What changes:** on the parent's main page it is now a slim row under the title, with the page's own headline font, thin lines and square outlined button. Work to Review gets the same style. Classic view gets a white card like the others there. The wording and what the button does are unchanged.
**Also:** on screens 1300 pixels wide or less, the top row sits a little lower so the Sign out button does not cover the student circles.
**Tested:** website version in a browser with sample data: both looks at phone, tablet and computer widths, and the button still opens and closes the camera. The desktop build was tested the same way with a copy of the real saved data: both looks, the button, and the lesson page; opening it changed nothing in the data but the version number. Not tested on a real iPad.
**Known, not changed:** Classic view scrolls sideways at tablet width (768 pixels). It did before this change too.
**Where it is live:** website and desktop app, signed off by Collin 2026-12-30. Family data was backed up before the desktop update. On the desktop the button opens the grading screen, but the camera itself works on the website only. The desktop build now also contains v141; its lesson page keeps the old video links, as planned.
**Surface:** Parent/Teacher app (desktop and website) · **Lane:** UI/UX

### 2026-12-30 — v141: Help videos play inside the lesson
**Why:** the "Stuck? Try these" links sent students out to YouTube, and getting back to the lesson was causing problems.
**What changes:** the three YouTube links on the student lesson page become one "Watch a video" button. It opens a popup that plays a video about that lesson, with up to two more to choose from. "Back to lesson" closes it. When the video ends, the app shows its own finish screen instead of YouTube's suggestions. Links inside the player that open YouTube are blocked.
**Where videos come from:** the app searches YouTube, keeps only channels already on the Resources page plus Saddleback Kids (added for Religion, approved by Collin 2026-12-30), checks each video with YouTube, and AI picks the best fit for the lesson and study level. CrashCourse and HISTORY are held back until grade 6. Through grade 5, SciShow Kids is searched first for Science and Saddleback Kids first for Religion. The choice is saved on the lesson, so each lesson is searched once. No child names are sent.
**Cost:** estimated at 2 to 3 cents per lesson, the first time a video is opened. It counts toward the monthly AI usage warning.
**Limits:** website only. The Claude desktop app blocks video players from other sites, so it keeps the old links. Spanish has no approved channel yet (the one on the Resources page no longer exists), and Music, PE and other subjects have none, so those lessons say no video was found. YouTube may show ads.
**Also shipped:** one new server file (`videos.mts`).
**Tested:** 16 browser checks and 10 server checks with stand-in replies. The real YouTube player was tested in Chrome on the live site's address: it plays, reports the end, and "Watch on YouTube" opened nothing. Not yet tested: the live video search from the server, a real iPad, or the desktop build.
**Before shipping:** the website database had been paused (Supabase free plan) and was turned back on 2026-12-30. Website family data was copied to `backups.app_state_before_v141` in the database and verified identical.
**Where it is live:** website only, signed off by Collin 2026-12-30.
**Surface:** Student app (website) · **Lane:** UI/UX

### 2026-12-30 — v140: School year checklist on the Family page
**Why:** Collin wants one easy checklist for setting up the school, meeting state requirements and building a productive year.
**What changes:** a checklist card at the top of the Family page shows progress and the next step. It opens six sections: Start your school, State requirements, Know each student, Plan the year, Keep it going, and Finish the year. Each step says why it matters and has a button to the right page in the app or on the state's website.
**What ticks itself:** Teacher PIN, student profiles, levels, AI plans, courses, calendar, this month's AI summary, an empty review list, and a yearly test that covers what North Carolina asks for. A parent ticks the rest. Yearly steps reset July 1, weekly ones on Monday, monthly ones on the 1st.
**Correction:** the Compliance page told North Carolina families to file every year with the local school district by August 1. The state's rule is one notice, filed once, with the Division of Non-Public Education, at least 5 business days before starting, and none accepted in May or June. The list of tested subjects also wrongly included geography, history and health. Both are fixed.
**Limits:** only North Carolina was checked against the state's website. Other states show the app's older summaries with a warning to confirm them.
**Includes:** everything in v138 (recap, tests, study levels) and v139 (camera grading).
**Tested:** in a browser on website and desktop builds with a copy of the real saved data: ticking, undoing, saving, every button, the July 1 and Monday resets, another state, and phone width. All v138 checks were run again on this combined version. For v139, only opening the camera and its buttons were rechecked here; its full filmed-page tests were run on the v139 build, not on this one. Not tested on a real iPad or the real shared database.
**Where it is live:** desktop app and website, shipped together as v140, signed off by Collin 2026-12-30. Family data was backed up first.
**Surface:** Parent/Teacher app (desktop and website) · **Lane:** UI/UX

### 2026-12-30 — v139: Grade paper work with the live camera
**Why:** the photo feature worked, but getting pages in was slow: one photo at a time, inside each lesson, picked as a file, and the score typed in by hand.
**Live camera:** "Open the camera" on Today and in Work to Review. Hold up a page and the app takes the picture by itself when the page is still, then waits for the next page. There is no file to choose. Children and subjects can be mixed.
**Page codes:** every worksheet printed from the app now has a small code in the corner that tells the app the child, lesson and answer key. Worksheets printed before this version have no code. A second sheet with no code joins the worksheet shown just before it.
**Marking on the picture:** green checks, red circles around mistakes with the right answer beside them, and a typed explanation of each mistake that the parent can edit.
**Who decides the grade:** where there is an answer key, the app's own rules mark the page and the AI is never shown the key. Written answers and pages with no code get AI suggestions, labeled that way. If the handwriting is unclear, or the AI disagrees with the key, the page can't be saved until a parent picks. Nothing reaches the Grade Book until a parent approves it.
**After approving:** the grade is filed, the marked page can be reopened or printed, and the student sees "Your marked page is back" on Today's trail. A tick box also approves the lesson; it starts ticked only if the child had already submitted it.
**Snap your work (student):** now uses the same live camera and circles the spots to look at again. Still no answers and no score.
**Limits:** needs a browser with a camera; it may be blocked in the installed desktop app and the Claude phone app. Pages not yet approved are lost if the window is closed (it warns first). Pictures are kept for the newest 8 marked pages per child; the notes stay for the newest 60.
**Tested:** in a browser on website and desktop builds with a filmed page as the camera and stand-in AI replies: 16 checks on each build, plus 14 more on the website build. Not tested with real handwriting, real AI replies, a real iPad or phone, or the shared database.
**Builds on:** the v138 draft, so v138 goes live with it or before it.
**Where it is live:** desktop app and website, shipped together as v140, signed off by Collin 2026-12-30. Family data was backed up first. The camera works on the website only; the desktop app does not allow cameras.
**Surface:** Parent/Teacher app + Student app (desktop and website) · **Lane:** Technical + UI/UX

### 2026-12-30 — v138: Learning recap and tests that shape lessons
**Why:** Collin wants to look back on how each student's curriculum was designed, and wants test results to raise or lower each student's study level. Until now a new AI plan erased the old one, and saved test scores and AI plan advice never reached the AI that writes lessons.
**Learning recap (Family page):** each student gets a recap page. It has an AI summary written on request, how each subject is set up now and why, and a dated history of AI summaries, AI plans, test results used, and units added, swapped or moved.
**Tests (same page):** lists outside tests for the student's grade: Math Mammoth (free, printed), MAP Growth, California Achievement Test, Iowa E Online and ALEKS. A parent can put a test on the student's page with a link, a day and a note. The student opens it there and taps "I finished," and the Family page shows scores are needed.
**Scores:** AI can copy them from a PDF or photo, or a parent types them. Plain rules suggest the level: below the 25th percentile is one grade lower, 75th or higher is one grade higher. The parent can change it and nothing is used until they save.
**Study levels:** each subject now has its own grade level, so math can be taught at Grade 3 while reading is at Grade 5. The parent can set it by hand.
**Free level check:** 12 questions in Math, Reading, Writing, Science or History: 4 a grade below, 4 at the current level, 4 a grade above. AI writes them, a second AI pass answers them without the key, and any disagreement is dropped. The app scores it: 3 of 4 passes a grade. It suggests one grade up or down at most and can be retaken with new questions.
**Daily work counts too:** after five lesson quizzes at one level, 4 or 5 passed on the first try suggests moving up, and 0 or 1 suggests moving down. The parent approves every move, and each one is kept in the history.
**Effect on lessons:** the approved level and skills go into new lessons, parent lesson plans, lesson worksheets, practice, quizzes, new units and new courses. The AI plan's advice, strengths and teaching notes now go in too. A lesson not started yet is rewritten the next time it opens. For each skill to work on, the parent can start a matching unit now or add one.
**What stays the same:** passing scores and mastery rules. Units only move when a parent confirms.
**Also fixed:** the last button on the Family card was cut off.
**Limits:** the tests are bought and taken on the companies' own sites; scores do not come back by themselves. Worksheets and plans made from the yearly topic map do not use the level, and the topic list itself stays at the enrolled grade. The level check is not a national test. Plans replaced before this version cannot be recovered. Theme changes are not listed as their own history entries.
**Tested:** in a browser on website and desktop builds with a copy of the real saved data and stand-in AI replies: 36 checks, 9 on lesson rewriting and saving, 26 on study levels, and the v137 rewards checks on the website build, all passing. Not tested with a real score report, real AI replies, a real iPad or the real shared database.
**Where it is live:** desktop app and website, shipped together as v140, signed off by Collin 2026-12-30. Family data was backed up first.
**Surface:** Parent/Teacher app + Student app (desktop and website) · **Lane:** Technical + UI/UX

### 2026-12-29 — v137: Rewards tab and prize store
**Why:** Collin wants students to earn tangible rewards, such as gift cards, for performance, run by the parent from its own tab. Until now points came only from games and practice, and finished lessons paid nothing.
**Parents:** a new Rewards tab. Turn the prize store on for each student. Add, edit or remove rewards, add or subtract points with a reason, set a monthly dollar limit, and approve or decline prize requests. The Game library settings moved here from the Rewards window, and the Rewards button on the Family page now opens this tab.
**Students:** the Treasure box shows points to spend and how to earn more. The prize store shows each reward and how far away it is. Asking for one holds the points until the parent decides. Declined or cancelled requests return them.
**Earning:** 10 points when a parent approves a lesson in Work to Review, 10 more if its quiz was passed on the first try, 50 for finishing a unit. Games and practice are limited to 50 a week. 100 points is about $1. Points already earned carry over.
**Buying:** the app never spends money. The parent buys the gift card and marks it given. No gift card codes are stored.
**Limits:** lessons checked off anywhere other than Work to Review pay nothing. Quizzes passed before this version do not get the first-try bonus. The old list of unlock-at rewards can no longer be edited; any not yet given become prizes when the store is turned on. The monthly limit warns but does not block. With the store off, points work as before.
**Tested:** in a browser on website and desktop builds with a copy of the real saved data and stand-in storage: earning, double taps, holds, refunds, the limit, two devices approving the same lesson, pausing, and phone width. First-try quizzes were tested on the website build with stand-in quiz questions. Not tested on a real iPad, the real shared database or a website login.
**Where it is live:** desktop app and website, signed off by Collin 2026-12-29. Family data was backed up first.
**Surface:** Parent/Teacher app + Student app (desktop and website) · **Lane:** UI/UX

### 2026-12-29 — v136: Game library on the student page
**Why:** Collin wants a library of learning games on the student page, matched to each student's level, starting with fourth grade. Word Garden is Heather's game, rebuilt inside the app.
**What changes:** the student's Today page gets a Game library with three games. Word Garden: 90 words and 21 word roots. Star Math: 69 skills across grades 3 to 6, 27 of them grade 4, with new numbers every time. Map Explorer: 50 states with capitals and clues, continents, oceans, 24 map words and 42 countries. Three right answers master an item, and it blooms, lights up or is colored in.
**Level:** follows the student's grade. Math opens the next grade once 80% of the current one is mastered. World countries open at grade 5 or after 25 states. Students outside grades 3 to 6 do not see the library unless a parent picks a level.
**Points:** 10 for each newly mastered item, once. Repeating easy questions earns nothing.
**Parents:** the Rewards window shows progress and sets the level and when games are open (any time, after today's lessons, or off).
**What stays the same:** lessons, grades, mastery and the in-lesson games. No AI is used. Progress saves with the family's data, so it follows the student between devices.
**Limits:** progress from Heather's own Word Garden does not carry over. Spelling bee shows only where the device has a reading voice.
**Added code:** map shapes from us-atlas and world-atlas (ISC license), about 150 KB. The full license notices for these and for Motion and NumberFlow (v135) are now inside the app file.
**Tested:** in a browser on website and desktop builds with a copy of the real saved data and stand-in storage: every game type, saving, points paid once, the timed round, parent settings and phone width. 207,000 generated math questions checked for repeated or broken choices; 78,000 of them recalculated separately. Not tested on a real iPad or the real shared database; the spelling bee was not tested.
**Where it is live:** desktop app and website, signed off by Collin 2026-12-29. Family data was backed up first.
**Surface:** Student app + Parent/Teacher app (desktop and website) · **Lane:** UI/UX

### 2026-12-29 — v135: Smoother motion, a planner that works by touch, and the website caught up
**Why:** Collin wants the app to feel more polished, and the website was behind the desktop app. The day planner's drag only listened for a mouse, so it could not be expected to work on an iPad.
**Day planner:** lessons can be moved and resized with a mouse, finger or pencil. On a touch screen, hold a lesson for a moment and then drag; a quick swipe still scrolls. The dragged lesson lifts and glides between half-hour slots. The resize edge is larger on touch screens.
**Today and Work to Review:** a checked-off lesson glides to the bottom of today's list. Approved or returned work slides away and the list closes up. A double-tap on Approve counts once.
**Numbers:** the Today ledger, progress rings, budget totals and student points roll to their new value.
**Consistency:** eight animation curves are now two, one for the parent side and one springier one for the student side. Five duplicate spinners are now one. Library topics open smoothly. Devices set to reduce motion skip the movement.
**Website only:** also gets themes and books (v132, v133) and the lesson recovery fix (v131).
**Not included:** review alerts (v130), which still need a database change, server keys and testing on real devices.
**Added code:** Motion 15.0.3 and NumberFlow 0.6.2 (both MIT), built into the app file, about 65 KB compressed. dnd kit was considered and not used: the planner is a time grid, and its own drag code only needed touch support.
**Tested:** in a browser, website and desktop builds: Today, double-tap approve, send back, budget, student page, reduced motion, planner by mouse and simulated touch, saving, and the 12 lesson checks. On the website build, a cut-off lesson recovered. A copy of the real saved data opened with all 192 lessons intact. Not tested on a real iPad, a real website login, or with real replies from Claude.
**Where it is live:** desktop app and website, shipped at Collin's request 2026-12-29.
**Surface:** Parent/Teacher app + Student app (desktop and website) · **Lane:** UI/UX

### 2026-12-29 — v134: Safer saving, backups and a locked student side (desktop app)
**Why:** the website got these in v129. The desktop app holds the family's real records and did not have them.
**Saving:** every change now triggers a save, including attendance, calendar, budget, compliance and college records. If the connection drops, work stays on the device and is sent when it returns; before, a failed load stopped shared saving until the app was reopened. If two devices are open, their changes are combined. If both change the same item, the later save wins. A save cut off halfway can no longer damage the shared copy. A new device that can't reach the shared copy says so instead of showing a sample family.
**Your data (Settings, by clicking the family name):** Download my data, Restore from a backup, a safety copy that undoes a restore, and Start over (replaces "Reset to sample data").
**Student side:** leaving it needs the Teacher PIN, even after a restart. A student's Log out returns to the student picker. If no PIN is set, the app asks for one first. A forgotten PIN is reset by asking Claude.
**Also from v129:** sample names and "Heather Rowe" are gone from the app itself, and North Carolina is the default state. Saved family data is not touched.
**Different from the website:** no account sign-in, because the desktop app uses its own shared storage.
**Important:** every device must be on v134. A window still on an older version can overwrite newer work.
**Tested:** in a browser against a stand-in shared database: 13 saving checks (two devices, cut-off saves, outages, rollback to v133), 14 lock and backup checks, the 12 lesson checks and the book lesson path, all passing. A read-only copy of the real saved data opened with nothing lost. Not tested on the real shared database or an iPad.
**Where it is live:** desktop app, signed off by Collin 2026-12-29. Family data was backed up first.
**Surface:** Parent/Teacher app + Student app (desktop) · **Lane:** Technical

### 2026-12-29 — v133: The book they're reading runs through the whole subject (desktop app)
**Why:** Collin wants a subject's whole curriculum to support the book a child is reading at the time. In v132 a theme only reached the lesson text.
**What changes:** "Themes" is now "Themes & books." For any subject, a parent types the book, ticks "They're reading this book," and can add the author and the last chapter read. That book then shapes lessons, parent lesson plans, worksheets, endless practice, quizzes, the puppy, stories, and any new course or unit built for that subject. Lessons are told not to reveal anything past the chapter entered, or past the opening if none is given. A plain theme (Space, Sports) now reaches all the same places.
**Lessons already written:** a lesson the child has not started is rewritten the next time it is opened; one earlier copy is kept. A lesson with any work on it is left alone. If the rewrite fails, the old lesson opens as before.
**What stays the same:** lesson titles, skills, order, schedule and grades. Quiz and worksheet questions are told to test the skill, never memory of the plot. Existing book units keep their own chapter-by-chapter rules.
**Teacher PIN:** if one is set, it is needed to open Themes & books.
**Limits:** existing worksheets are not rewritten. Worksheets made from the yearly topic map do not use the book. Nothing checks plot details against the actual book. Does not bring v129 to the desktop app.
**Tested:** in a browser with a sample family and stand-in Claude replies: PIN, saving, rewriting, fallback, work left alone, and the book reaching lessons, worksheets, practice, both quiz types and the puppy. The parent plan, story, new-unit and new-course requests were edited but not run. The 12 lesson checks pass. Not tested with real replies from Claude.
**Where it is live:** desktop app only, signed off by Collin 2026-12-29. The live website is still on v129, without themes, books or the v131 lesson fix.
**Surface:** Student app + Parent/Teacher app (desktop) · **Lane:** UI/UX

### 2026-12-29 — v132: Subject themes (desktop app)
**What changes:** a Themes button on the "Who's learning today?" screen. Pick a theme for any subject, per child (Space, Animals, Sports or anything typed in), and new lessons use it for examples, word problems and the Your turn task. The skill, facts and difficulty stay the same. Built with the orb on 2026-12-29 as v130; renumbered because v130 is the review-alerts draft and v131 is the lesson fix, which this version includes.
**Limits:** lessons already built keep their old text. Themes apply to lessons only, not worksheets, practice or quizzes. The button is not behind the Teacher PIN, so a student can change themes. This does not bring v129 (safer saving, backups, student lock) to the desktop app.
**Tested:** in a browser with a sample family and stand-in Claude replies: set a theme, it survives a restart, and the math lesson request carries it. The 12 lesson checks from v131 also pass. Not yet tested with a real lesson from Claude.
**Where it is live:** desktop app only, signed off by Collin 2026-12-29. The live website is still on v129 and does not have themes or the v131 lesson fix.
**Surface:** Student app + Parent/Teacher app (desktop) · **Lane:** UI/UX

### 2026-12-29 — v131: Broken lessons recover (desktop app only)
**Why:** on 2026-12-29 a student's math lesson failed twice, at least 10 minutes apart, with "code: garbled." The desktop app reused a broken answer for 5 minutes, ignored Claude's "cut short" flag, and gave the same code for three different problems. Which one hit her lesson is not known yet.
**What changes:** every try asks Claude for a new lesson. A retry, automatic or by button, asks for a shorter lesson. Small formatting slips are repaired instead of failing the lesson. Lessons use plain text for math, and Claude is asked to spend less time thinking, as on the website. The grown-up note now says cut_short, dropped or bad_format, with details.
**Tested:** 12 checks with simulated replies, all passing. Not yet tested with a real lesson from Claude.
**Where it is live:** desktop app only, signed off by Collin 2026-12-29. The live website is still on v129. The next desktop build must carry this fix forward.
**Surface:** Student app (desktop) · **Lane:** Technical

### 2026-12-26 — v129: Safer saving, backups, a locked student side and no Rowe details
**What changed for saving:** every change now triggers a save, including attendance dates, calendar, budget, compliance and college records, which used to wait for some other change. If the internet drops, work stays on the device and the app keeps retrying by itself. If two devices are open, their changes are combined instead of the last one erasing the other. If the account can't be reached on a new device, the app says so instead of showing (and then saving) a sample family over real work. Each family's work is kept separate on a shared computer.
**New in Settings, under Your data:** Download my data, Restore from a backup, and a one-step safety copy that can undo a restore. "Reset to sample data" is now "Start over."
**Student side:** leaving it needs the parent PIN (the same PIN as Teacher PIN), even after a refresh. The first time, the app asks a parent to choose one. A student's "Log out" returns to the student picker, not the parent side. A child with no PIN can now get in. "Forgot PIN" signs out, so it takes the account password.
**Login:** the two special links that skipped login no longer work on the live site. Signing out removes the family's records from that device after they are saved. The sign-in code is built into the app instead of loaded from another site.
**Family details:** "Heather Rowe," "The Rowe Family" and the girls' sample profiles are gone from the app; saved family data is not touched. The default state is North Carolina. Made-up budget expenses no longer appear.
**Tested:** 44 browser checks and 7 change-combining checks, all passing, against a stand-in server. Not yet tested with a real login on the live site, or on an iPad.
**Where it is live:** the live website, signed off by Collin 2026-12-26. This also brings the live site the v128 lesson retry screen, which had been desktop only. The desktop app is still on v128 and does not have these changes yet.
**Surface:** Parent/Teacher app + Student app · **Lane:** Technical

### 2026-12-25 — v128: Lessons that fail say why, and can be retried (desktop app only)
**Why:** on 2026-12-25 student lessons stopped loading in the desktop app. Every failure showed the same dead-end message, so the cause could not be seen.
**What changed:** when a lesson can't be built, the student sees "This lesson isn't ready yet" with a Try again button. Below it, a note for a grown-up gives the reason and a short code. If a lesson comes back incomplete, the app quietly asks once more. It now waits up to 150 seconds for a lesson instead of 75.
**Not fixed by this alone:** whatever is making Claude turn the requests away. This version shows what that is.
**Tested:** in a test copy with real saved data and simulated replies: normal lesson, no permission, no connection, incomplete lesson, and a lesson that works on the second try.
**Where it is live:** desktop app only, signed off by Collin 2026-12-25. The live website is still on v127.
**Surface:** Student app · **Lane:** Technical

### 2026-12-22 — v127: Pictures and drawing on worksheets, and parents can see finished worksheets
**What changed:** New worksheets can include pictures: fraction bars and circles, number lines, arrays, groups of objects, clocks, coins, place-value blocks, labeled shapes, bar charts, timelines, maps, numbered science diagrams and small topic pictures. The AI picks the picture and its numbers; the app checks them and draws it, so no picture-generating service is used. If a picture disagrees with the answer key (a clock showing the wrong time, for example), that question is dropped. Some questions are now "draw it" boxes: students draw on screen with a finger or mouse, or on paper. Older fraction and multiplication sheets get picture clues on the first four problems only, so the student finishes without help.
**Fixed:** parents could never see what a child typed on a worksheet, only the score, even though the app said the teacher would look. Finished worksheets now appear in Work to Review with the child's answers and drawings. Worksheets finished before this version are not listed there. Clock times and amounts like "63 cents" are now checked properly.
**Tested:** every picture type on screen, on a phone and as Letter-size PDFs; wrong-picture checks; and the full path from a new worksheet to the parent's review screen. Real AI-written picture worksheets not yet tested.
**Surface:** Student app + Parent/Teacher app · **Lane:** UI/UX

### 2026-12-22 — v126: Worksheets that read well on a computer and print the same way
**What changed:** The on-screen worksheet was locked to a phone-width column, and the printed one was a separate, plainer layout. Both now use one page design. On a computer it looks like a full sheet of paper with larger text; on a phone it still fits the screen. Reading passages sit in their own box, multiple-choice options are listed A to D instead of running together, short math problems sit in two columns with room to work, and written answers get ruled lines. Text is larger for K-2. Printing sends only the worksheet, keeps each question whole on a page, and includes any answers already typed. Old saved worksheets are cleaned up the same way when opened.
**Fixed:** students no longer see the answer key when they print. Parents can choose to print the key on its own page. Checking is fairer: "4" now matches "4 feet" and "0.8" matches "4/5," and written answers are left for the teacher instead of being marked wrong for wording.
**Tested:** all four worksheet types on laptop and phone and as Letter-size PDFs, plus the full path from inside a lesson in both the live and desktop versions.
**Surface:** Student app + Parent/Teacher app · **Lane:** UI/UX

### 2026-12-22 — v125: Six new ways to learn, and a lock on the AI connection
**What changed for students:**
- **Warm-up (smart review).** Any lesson check, practice question or lesson quiz question a child misses comes back 2, 7 and 21 days later as a short warm-up on Today's trail (up to five a day). A miss starts that question's schedule over. No AI.
- **Hands-on cards.** New lessons can include something to move: a number line, fraction bar, put-in-order, sorting, a US or world map, or a picture to label. The AI picks the tool; the app checks the answer. Lessons already built keep their old cards.
- **Endless practice.** Five questions at a time with up to three hints. The level moves up or down with how the child does. In math, the app works out the arithmetic itself and throws away any AI question whose answer key is wrong.
- **Teach the Puppy.** The child explains the lesson to a confused puppy, who asks questions until the big ideas are covered.
- **Snap your work.** A photo of paper work comes back with the first tricky spot pointed out and a hint, never the answer.
- **Step into the Story.** A short scene with a made-up person from the lesson's world. Never a real person, and never a voice for God, Jesus, a prophet or a saint. Ends with a list of the real facts used. Not shown for math, PE or book-based lessons.
- **Quiet reminders.** The puppy gives one tip a day on Today's trail, starting with things that child has never tried. After a lesson, one activity is marked "Try this next," and it points to practice if they missed questions. The paper-work card mentions they can snap a photo.
**What changed for parents:** Work to Review has "See their work" and a "New from your kids" section with puppy talks, stories and photos. If a child writes something worrying, that item goes to the top with a note. The AI never grades or marks anything done. Photos are deleted once a parent marks the work seen or approves the lesson. Each activity has a per-lesson limit to control cost.
**Behind the scenes:** the AI connection now answers only signed-in families, limits how fast one account can use it, and runs on Claude Sonnet 5.6 and Haiku 5.5 with room to think. Before this, anyone who found the address could run up the bill. The "Sign out" button is hidden on student screens, where it was covering "Log out" and "Parent view."
**AI usage warning:** the server adds up the real cost of every AI request each month. When the total across all families reaches $10, and at each further $10, the account that pays the bill sees a small note on the parent screens. It is a warning only; nothing is switched off. Counting starts with this version. The desktop app is not counted because it runs on Collin's Claude plan.
**Database:** the account database had paused itself from low use (free plan), which blocked sign-in on the live site. Turned back on 2026-12-22.
**Tested:** full student day and parent review in a browser at iPad, phone and laptop sizes with stand-in AI replies; answer checking, review dates and the connection lock tested directly. Real AI replies not yet tested.
**Surface:** Student app + Parent/Teacher app (inside app.html) · **Lane:** UI/UX (+ Technical for the connection lock)

### 2026-12-22 — v122: A fun PIN screen for students
**What changed:** After a child taps their face, the PIN step is no longer a plain white box. It is now part of the same sky scene as the login screen. A curly merle puppy (black, grey, tan and white, based on a photo Collin sent), wearing a bandana in that child's color, covers his eyes while they type ("I'm not peeking!"), cheers when the PIN is right, and looks worried when it's wrong. The number keys are big colored stepping stones. Each number entered lights up a picture that matches the time of day: suns in the morning, flowers in the afternoon, lanterns in the evening, stars at night. After a correct PIN there is a pause of just under a second so the child sees the cheer. The Teacher PIN pop-up from v120 uses the same puppy and keys. (v121 was a local draft with a fox instead of the puppy; never shipped.) PINs and how they are checked are unchanged.
**Why:** the PIN step was drab and didn't fit the student theme around it.
**Surface:** Student app (inside Parent/Teacher app) · **Lane:** UI/UX

### 2026-12-21 — v120: "Are you caught up?" check + teacher PIN to skip ahead
When a student taps a lesson on today's trail but earlier lessons in that subject aren't finished, the app no longer silently opens the older lesson. It now asks "Are you caught up in Math?" and lists the unfinished earlier lessons. The student can either do the earliest unfinished lesson first or ask their teacher, who enters a 4-digit Teacher PIN to let them skip ahead to the tapped lesson. The approval is remembered for that lesson, so the student isn't asked again. Skipped lessons are not marked done; they stay on the parent's list. A parent sets or changes the Teacher PIN with a new "Teacher PIN" button on the Family page. Lessons that are already next in order now open directly from the trail.
**Why:** tapping "Line Symmetry" opened "Multi-digit Addition" because the calendar had moved ahead of course progress. That was confusing, especially in the test setup where lessons weren't finished on schedule.
**Surface:** Parent/Teacher app + Student portal (inside app.html) · **Lane:** UI/UX

### 2026-12-17 — v119: The lesson screen matches the trail
**What changed:** The screen a kid sees after tapping a lesson now matches the trail look instead of the old plain white boxes. The top bar takes on the subject's color (brown for Math, teal for Reading and so on) and has a "Today's trail" back button, the subject name in the new serif font, the kid's points and a log-out button. The lesson title is big and bold, the Learn / Play / Practice / Quiz steps are chunkier, and the current step, progress bar, buttons and highlighted words all use the subject's color. The side panels have proper headings with no emoji. "Need more help?" is now "Stuck? Try these," with plain links, and the rewards card is the same dark "Treasure" box as on the home screen. How lessons, games, worksheets and quizzes work is unchanged; this is look only.
**Why:** To finish making the student side feel like one designed app, from login to lesson.
**Surface:** Student app (inside Parent/Teacher app) · **Lane:** UI/UX

### 2026-12-17 — v118: Student Today becomes "Today's trail"
**What changed:** The kid's home screen after logging in was a set of plain pastel boxes with emoji. It now matches the new login screen. The top has the same time-of-day sky (morning, afternoon, evening, night) with a big greeting, the kid's points and an "Up next" card with a progress ring and a "Let's go" button. Today's lessons are numbered stops on a winding trail that ends at a "Free time" flag. Finished stops get a check mark, and the next one says "Start here" or "You are here." All subjects sit on a bookshelf as colored book spines, and points and rewards live in a dark "Treasure" box that shows progress toward the next reward the teacher set up. Emoji icons are replaced with simple line drawings. On a phone the trail turns into a list going down the page. Tapping a stop or a book opens that subject, the same as before.
**Why:** The old screen looked remedial and generic. Now a kid can see their whole day at a glance, and it feels like one app with the login screen.
**Surface:** Student app (inside Parent/Teacher app) · **Lane:** UI/UX

### 2026-12-17 — v117: new "Who's learning today?" screen that follows the time of day (plus v105–v116 catch-up)
**What changed (v117):** The screen where a child taps their name to log in is no longer a small white box on a black page. It now fills the whole screen with a scene that changes through the day: an orange sunrise in the morning, blue sky and green hills in the afternoon, a pink sunset in the evening, and a starry night sky after 9pm. The greeting changes to match ("Good morning!", "Good afternoon!", "Good evening!", "Hello, night owls!"). Each child gets a big round face button with a ring showing how much of today's work is done (for example "2/5") and what's up next. A verse of the day that matches the time of day sits at the bottom. The PIN-entry step now uses the same scene. Headline font is now Fraunces.
**Why:** The old screen felt remedial. Kids should be excited to log in, and the screen now shows them their day at a glance.
**Catch-up, v105–v116 (built locally Dec 7–16, never pushed or logged until now):** in-lesson practice games (Lightning Round, matching, put-in-order, sorting, fill-the-gap), a points and rewards card for students, a new student top bar, an in-app setup guide, and building curriculum units from a book's chapters. These are listed from the code itself because no notes were kept at the time.
**Surface:** Student app (inside Parent/Teacher app) · **Lane:** UI/UX


### 2026-12-07 — v104: curriculum you can customize, a real teaching lesson for students, and the redesign goes live
This brings the live app from v66 up to v104. It includes everything built in the Nov 25–Dec 1 sessions that had never been published.
- **The redesign (v67–v101):** the newspaper-style "Morning Edition" Today page, "Work to Review" (renamed from Review Queue), and the rest of the refreshed look. The old separate "Planner" screen is gone. Scheduling lives in the Calendar.
- **Customize a student's course (v102):** on any course page, type a topic (for example "World War I and the rise of Nazi Germany") and R3 writes a full unit for that student's grade. "Start here" on any unit lets a mid-year joiner begin wherever you choose. Earlier units move to the end of the course, nothing is marked complete, and the planner reschedules that subject from today. Deleting a unit or lesson now also removes it from the planner.
- **Guided student lesson (v103):** the old wall of text is replaced with a short lesson the student taps through. It has an opening question, 3–4 short teaching cards (each with read-aloud, a simple visual, and tap-to-define words), a check question after each card that re-explains the idea another way on a wrong answer, a "Your turn" task that fits the subject, and a recap. Quiz and worksheets unlock after the recap. Work to Review shows how many checks the student got right on the first try and where they got stuck. Unfinished old-style lessons rebuild in the new format the next time a student opens them.
- **Kept the account fix (v65):** the redesign track had been built without the 2026-11-10 sign-up and Forgot Password fix. It was carried over unchanged, so nothing regresses.
- **Version shown in the app:** the sidebar now reads "The Rowe Family · v104", so any device can be checked at a glance.
- The installed desktop app (Claude artifact "Pioneer Pathway") was updated to the same v104 at the same time.
Tested before shipping in a real browser: course customization, start-here rescheduling, the full guided lesson flow, and sign-in code checked (all inline scripts validated).
**Surface:** Parent/Teacher app + Student portal · **Lane:** UI/UX (+ Technical for the account fix carry-over)

### 2026-11-10 — Fixed: new sign-ups and password resets, and a real "Forgot password" option
Real, urgent fix — a new user signing up got a confirmation email whose link pointed at `localhost`, a developer-only address that could never work for a real visitor ("localhost refused to connect"). Root cause: the account system's confirmation/reset emails were built from one single saved address in its settings, left on its default test value instead of the real site.
Fixed two ways, so this can't happen again the same way: (1) that saved address has been corrected to point at the real site; (2) more importantly, sign-up and password-reset emails no longer depend on that single saved address at all — the app now tells each email exactly where to send the person back to, based on wherever they actually are when they sign up. That also means this keeps working correctly if ever tested from a private preview link instead of the real site.
**Also added, since it was missing entirely:** a "Forgot password?" option on the login screen. Before this, there was no self-serve way for anyone to recover their account — only you, from the back-end dashboard, could manually trigger a one-time recovery link, and even then nothing let the person actually set a real, lasting replacement password; they'd be stuck needing a new one-time link every time. Now clicking "Forgot password?" sends a real reset email, and clicking that link shows an actual "Choose a new password" screen that saves a working password going forward.
Verified end to end before shipping (sign-up points to the right place, Forgot-password sends and the new-password screen correctly appears and saves) using a simulated login flow — not just reading the code.
**Surface:** Website + Parent/Teacher app · **Lane:** Technical (bug fix, account security)

### 2026-09-02 — NC compliance checklist: redesigned + real email-gated signup page
Redesigned the NC Homeschool Compliance Checklist to match the site's brand more distinctively (`assets/nc-homeschool-compliance-checklist.html` — same address as the old draft, content unchanged, design refreshed per Collin's 2026-08-19 request). Built a new standalone signup page (`nc-homeschool-checklist.html`, live at `r3pioneerpathway.com/nc-checklist`) that asks for an email before delivering the checklist — the real lead-magnet gate decided on 2026-08-19. Uses the same MailerLite connection as the waitlist form; submissions go into the "NC Compliance Checklist" list. Not yet linked from anywhere on the live site — reachable only by direct address for now, by design, until Collin decides where to promote it.
**Surface:** Website · **Lane:** Marketing

### 2026-09-02 — Waitlist signups now actually reach us
The homepage's two "Join the Waitlist" boxes used to only save an email in that one visitor's own browser — it never reached us. They now send the email to MailerLite for real, into a new "Website Waitlist" list, using a private server-side connection (same pattern as the AI feature's key). If the connection ever fails, the visitor now sees a "please try again" message instead of a fake success. A second list ("NC Compliance Checklist") and two welcome-email automations were also created in MailerLite for later use — both automations are off until their email text is written and, for the checklist one, until the checklist itself is gated behind a signup.
**Surface:** Website · **Lane:** Marketing

### 2026-08-19 — v64
Added a special web link (`?demo=1`) that lets someone use the app without logging in, starting from a completely empty account — plus a related `?devmode=1` link and a hidden on-device setting that do the same thing without wiping data. Once triggered on a browser, it's remembered — that browser skips login from then on, link or no link.
**Decision (2026-08-19):** private testing tool only, not advertised anywhere on the site — no public "try it" button. Collin has the direct links to use himself.
**Surface:** Parent/Teacher · **Lane:** Technical (security-relevant)

### 2026-08-17 — v63
Fixed a bug that could wipe out a family's onboarding progress on load.
**Surface:** Parent/Teacher · **Lane:** Technical (bug fix / data integrity)

### 2026-08-12
Fixed the homepage and app pointing at the wrong file versions again.
**Surface:** Website + Parent/Teacher · **Lane:** Technical

### 2026-08-11
Added a "Sign In" link to the homepage that goes to the app.
**Surface:** Website · **Lane:** UI/UX

### 2026-08-10 — v59
Improved the behind-the-scenes activity logging (now records which child and subject), fixed a calendar toggle bug, added session-end tracking.
**Surface:** Parent/Teacher · **Lane:** Technical

### 2026-08-07 — v58
Added a parent PIN editor and a family activity card.
**Surface:** Parent/Teacher · **Lane:** UI/UX

### 2026-08-07 — v57
Added behind-the-scenes activity logging (foundation for the reporting/analytics work).
**Surface:** Parent/Teacher · **Lane:** Technical

### 2026-08-06 (two fixes)
Fixed a broken image and a color/hover glitch on the School Guides page.
**Surface:** Parent/Teacher · **Lane:** UI/UX

### 2026-08-04
Saved an initial iOS app design (a first mockup of what a phone app version could look like) for future reference. Not connected to the live product.
**Surface:** Future Student/mobile · **Lane:** UI/UX

### 2026-08-03
Built the real foundation for a properly-organized database: found some pre-existing but disconnected pieces (family accounts, students, grades) and finished the job — added proper, privacy-protected tables for courses, lessons, the daily schedule, and budget. **Not yet connected to the live app** — it still runs on the old setup day-to-day.
Also started an empty, separate project as the seed for a future, more solid rebuild of the whole app (not live, doesn't affect anything).
**Surface:** Parent/Teacher (backend) · **Lane:** Technical

### 2026-07-30
Fixed a mix-up where the homepage was showing the app instead of the marketing page. Rebuilt the homepage as a sturdier, self-contained page (same look and wording, more reliable, restored two background photos that had gone missing). Cleaned up leftover code comments that could have caused problems if the app is ever compressed for speed.
**Surface:** Website + Parent/Teacher · **Lane:** Technical

### 2026-07-03 – 2026-07-27 — early build
Initial build and early iteration, before this tracked process existed. Versions were uploaded directly and iterated quickly; detailed reasoning from this period wasn't preserved.
**Surface:** Parent/Teacher · **Lane:** Technical + UI/UX
