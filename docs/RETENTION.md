# Retention (Repeat Users)

**Priority #1.** Baseline (GA4, 28 days to 18 Nov 2026): ~2–3% week-1 return, <1% week-2+. "Unless we have repeat users it is a leaking system."

## Constraints
No accounts, no server storage, no email capture (under-18 audience, DPDP). Everything is on-device (localStorage). UI notes: "Saved on this device only. If you clear your browser data, your progress will be reset."

## What exists (live)
- `src/lib/progress.ts`: keys `tpg_progress_v1` (`{path:{best,last,attempts,ts}}`) and `tpg_streak_v1` (`{last:'YYYY-MM-DD',count}`, local date). `saveResult(path, percent)` → `{entry, previousBest, streak}`; `track(name, params)` wraps `window.gtag`. Streak counts any quiz incl. Fun quizzes.
- `QuizEngine.tsx`: on finish saves result, fires `quiz_complete`, shows saved line/streak, **Next-quiz** link (`nextQuiz` prop), Try Again, hub link (`hubHref`). Fun quiz has no next quiz.
- `ContinueBanner.tsx` (top of each hub) and `ProgressMark.tsx` (per-week marks) on the 12 hub templates; 12 `[week]/page.tsx` templates pass `nextQuiz`.
- GA4 events: `quiz_complete`, `next_quiz_click`, `continue_click`, `hub_click`, `answer_key_open` (params: subject, grade, `finished_this_visit`, `done_before`; once per page view) (plus guide_quiz_*, pdf_download, classroom_share_click, calculator_*).

## Next steps
- Fix "Try Again" wrapping (`whitespace-nowrap`).
- "Same topic, other grades" links and a weekly-plan framing.
- Review the new GA4 events ~2 weeks after 18 Nov 2026 (cohort exploration; compare week-1 return vs baseline).
- Later: WhatsApp Channel for opt-in returns (email deferred — minors/DPDP).

## Agreed baseline and targets (Ari, 7 Dec 2026)
Baseline (GA4, 28 days 9 Nov to 6 Dec 2026):
- 23.3k users: 22k new, 3.5k returning (15%).
- Return rates: Day 1 2.8%, Day 7 0.5%, Day 28 0.1%.
- Engagement: 3m53s per active user; DAU/MAU ~3%.
- quiz_complete by 4,179 users (18%), 2.35 per completer.
- Other events: next_quiz_click 935 users; continue_click 64 users.
- GSC: ~600 clicks/day, ~43K impressions/day.
- Local testers' time on TPG: 0.

Targets are measured on the 28 days ending 8 weeks after Phase 1 launches. **Floor** is the stop rule; **stretch** is the goal.

| Metric | Floor | Stretch |
|---|---|---|
| Day 1 return | 5.5% | 8% |
| Day 7 return | 1.5% | 3% |
| Day 28 return | 0.4% | 1% |
| Returning users share | 25% | 35% |
| Users finishing a quiz | 25% | 35% |
| Engagement per user | 5m50s | 8m |
| DAU/MAU | 5% | 8% |
| GSC clicks/day | 1,200 | 1,500 (by end Mar 2027) |
| Testers | most return unprompted in week 1 | 30+ min/week each by week 4 |

Stop rules:
- At 4 weeks, stop and rethink if fewer than 10% of finishers use Redo missed or the review queue, or if Day 1 hasn't moved.
- At 8 weeks, remove the features if Day 7 is below 1.0%.

Judge on ratios, not totals: Jan–Feb board season lifts raw traffic.

North-star metric for investors: **Weekly Active Learners**, i.e. users who finish at least one quiz in a week (`learner_week` event).

## Audience groups (lenses), chosen by the page, never by asking age
| Group | Who brings them back | Look | Unit of progress | Reminder prompt speaks to |
|---|---|---|---|---|
| Grades 5–7 | Parent | Mochi, playful | Chapter tiles (Mastery Map) | Parent |
| Grades 8–10 | Student (+ parent) | Clean, no cartoons, XP/ranks | Chapters; Class 10 = board readiness in marks | Student |
| Grades 11–12 | Student only | Dark, stats-heavy | Board readiness by stream, JEE/NEET-style | Student |
| Language (CEFR) | Learner, any age | Adult, warm | CEFR level, words known | Learner |

## Phases
1. **Phase 1:**
   - review queue + Redo missed (spaced review, on device)
   - lenses (start with 11–12 and Class 10)
   - board readiness for Class 10
   - teacher "This week's set" link
   - Add to Home Screen prompt
   - anonymous weekly topic reminders (web push). No legal review needed (Ari, 7 Dec 2026). Live once the Upstash + env keys are set in Vercel.
   - Weekly Active Learners + tester tag (`?tester=1`)
2. **Phase 2:** Duel Mode + Rematch, XP and ranked ladder (by accuracy), Mastery Map, 5–7 lens with parent summary.
3. **Phase 3:** practice area + hidden Mochi room + boss, free Exam Season Pass (rewards never expire), "Beat my score" links, Language lens.

Out of scope (needs a server holding children's data): squads, leaderboards, live mocks, parent/teacher dashboards.
Never: loot boxes, paid passes, energy limits, rank decay, rewards for logging in or time spent. Rewards come only from correct answers and mastery.

Ari to do:
- Add the Upstash Redis integration and the push env keys in Vercel.
- Register GA4 custom definitions `lens` (event) and `tpg_tester` (user).
- Create the TPG WhatsApp Channel (later).
- Testers open TPG once with `?tester=1`.

## Answer key placement (Dec 2026)
The server-rendered answer key (`QuizQuestionList`) sits **below** the quiz, labelled "Answer key: check your answers after you finish". It stays in the HTML for indexing (added 19 Nov 2026 for thin-content / "with answers" intent). Never show it to crawlers but hide it from users (cloaking). Judge it with `answer_key_open` vs `quiz_complete`: many opens with `finished_this_visit=false` and `done_before=false` = students reading answers instead of practising.

## Challenge a friend (Dec 2026)
Result screen card (`ChallengeCard`, `src/lib/challenge.ts`). The challenger's score, time and right/wrong per question travel in the link's `#challenge=1.<score>.<total>.<secs>.<bits>` fragment, so nothing reaches our server and there are no names. The friend sees a yellow "Beat them" bar with a live You vs Friend count, then a head-to-head result and a rematch button. Questions are not shuffled, so both play the same 25 in the same order.
GA4 events: `challenge_create` / `challenge_rematch` {channel: whatsapp|native|copy}, `challenge_open`, `challenge_complete` {result: win|lose|draw}.

**"Unlocked" strip (9 Dec 2026):** the quiz result card ends with "You unlocked … by finishing this quiz", with chips that jump to the weekly-reminder and Challenge-a-friend cards (both styled as highlighted "Unlocked" cards). GA4: `unlocked_chip_click` {what: reminder|challenge, lens}. Compare `reminder_follow` and `challenge_create` rates before/after 9 Dec.
