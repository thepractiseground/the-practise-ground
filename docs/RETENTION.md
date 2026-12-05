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

## Answer key placement (Dec 2026)
The server-rendered answer key (`QuizQuestionList`) sits **below** the quiz, labelled "Answer key: check your answers after you finish". It stays in the HTML for indexing (added 19 Nov 2026 for thin-content / "with answers" intent). Never show it to crawlers but hide it from users (cloaking). Judge it with `answer_key_open` vs `quiz_complete`: many opens with `finished_this_visit=false` and `done_before=false` = students reading answers instead of practising.
