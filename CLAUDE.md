# The Practice Ground (TPG) — Project Context

Owner: Ari. Site: https://www.thepractiseground.in. Goal: grow traffic and **repeat users**, 3–5 year exit.
Read the `docs/` folder before doing anything non-trivial:

| Doc | Read when |
|-----|-----------|
| `docs/WORKFLOW.md` | Before ANY deploy, push or merge (accounts, approval rule, git/Vercel procedure) |
| `docs/SEO_STRATEGY.md` | Choosing what to build; GSC findings; traffic strategy |
| `docs/POSTERS.md` | Making posters / printable PDFs / QR codes |
| `docs/RETENTION.md` | Anything touching repeat-user features, progress, streaks, GA4 events |
| `docs/BACKLOG.md` | "What's next?" — open tasks, scheduled reviews |
| `PARKING_LOT.md` | Older ideas and the v2 audit notes |

## Standing rules (non-negotiable)
1. **Confirm before deploying.** Build on a branch, verify on the Vercel preview, share it, and wait for Ari's explicit "merge/push it" before merging to `main` (merge auto-deploys to production).
2. **Right accounts only.** TPG = GitHub `thepractiseground` + Vercel team `thepractisegrounds-projects`. Ari also runs Packsmartapp, careertalks, aithinktank under *other* accounts. The Vercel MCP and Chrome's Google Analytics default to the **packsmartapp** account — never use them for TPG. TPG GA4: account "TPG" → property "The Practise Ground" (a385946142p526389577). Never sign in for Ari; he signs into Vercel/GitHub himself.
3. Minimise manual work for Ari, but never skip rule 1.
4. Audience includes under-18s: no sign-ups, no server-side personal data, no email capture (DPDP). Progress lives in localStorage only. **Exception (Ari, 7 Dec 2026):** anonymous, opt-in, topic-only reminders are allowed. The server may store a browser push subscription plus a topic (e.g. "maths-10"), and nothing that identifies a person. Every subscriber to a topic gets the same message, and unsubscribing takes one tap. Ari decided (7 Dec 2026) that no legal review is needed because nothing identifying is stored. See `docs/RETENTION.md`.

## Quality directive (read first, act always)
> **"We cannot have bad quality issues — it's about the students getting accurate information."**

Applies to quizzes, blog posts, images/assets and data files.
- **Quizzes:** correct answer present in options, exactly 4 unique options, real NCERT/CEFR-aligned content, zero placeholders.
  - **Answer format rule:** every `answer` is a single capital letter `"A"|"B"|"C"|"D"` = zero-indexed position in `options`. Never answer text, never lowercase/other forms. `QuizEngine.tsx` only accepts this. CI enforces via `scripts/qa-structural-all-files.py` on every PR touching `src/data/*.json`.
  - **Authoring standards (v2 audit, see `PARKING_LOT.md`):** (1) balance A/B/C/D per week, max single letter ≤ ~30%; (2) no within-week duplicates (closed-taxonomy items differ in stem); (3) cross-grade/language de-dupe scan after parallel authoring; (4) application over rote; (5) Indian-language keys need native review (one contested live item: Kannada G8 wk2 `ಬೆಟ್ಟದಾವರೆ`).
- **Blog posts:** accurate facts, trustworthy citations, answerable FAQs, clean grammar.
- **Images/assets:** no broken links, correct alt text, no misleading visuals.
- **Data files:** schema valid, 25 Qs/week, enrichment complete (intro, objectives).
- Run structural validation before shipping content; fix placeholders in the same session; prefer NCERT/CBSE/CEFR sources; never trade quality for speed.

## Tech stack
Next.js 16 (App Router) + React 19 + TypeScript 5 + Tailwind CSS 4, hosted on Vercel. ~1,500 statically generated quiz pages (production build takes 4+ minutes).

## Structure
```
src/app/            routes: blog, quiz/<subject>/<grade>/[week], fun, third-language, posters-printables, calculators, robots.ts ...
src/components/     QuizEngine, QuizQuestionList, ContinueBanner, ProgressMark, GuideMiniQuiz, ...
src/data/           blog-posts.ts (main blog file), quiz JSONs, quiz-enrichment.json, guide-quizzes.ts
src/lib/            progress.ts (localStorage progress/streak + GA track()), markdown.ts
public/posters/     printable PDFs; public/posters/thumbnails/ for previews
public/images/blog/ blog images (1200x630 PNG)
scripts/            QA/fix python scripts; scripts/posters/ poster generator (see docs/POSTERS.md)
```

## Blog notes
- `src/data/blog-posts.ts` is a huge array of `BlogPost` objects (`slug,title,metaDescription,keywords,excerpt,author,publishDate,lastModified?,readTime,category,grade,content,featuredImage?,featuredImageAlt?`). Content is in template literals — escape backticks. Edit bottom-to-top when making multiple insertions.
- FAQ: `## FAQ` section with `**Q: …?**\nA: …`; FAQPage JSON-LD is generated in `src/app/blog/[slug]/page.tsx` by regex. Known bug: regex expects single `\n`, ~10 science posts use `\n\n` (fix: `\n\n?`).
- Blog images: Gemini Nano Banana 2 → verify → `public/images/blog/{slug}-diagram.png` (1200x630, dark navy #0B1F3F, "thepractiseground.in" watermark) → set `featuredImage` + alt.
- Run `npm run build` after edits.

## Housekeeping gotchas
- macOS creates stray duplicates with " 2" in the name (e.g. `RelatedGuides 2.tsx`, `cefr-enrichment 2.json`, `letter-writing-format-pack 2.pdf`). **Never commit them**; `git add` explicit paths only.
- A `stash@{0}` ("stale local edits before SSH sync 2026-11-11") exists — leave it alone.
- Stale `.git/index.lock` → `rm -f .git/index.lock`.
- Preview deployments always send `X-Robots-Tag: noindex` (Vercel). Verify header behaviour on production only.

## Current state (22 Nov 2026)
Live on main (through `dca5b2c`): geometry/trig/physics/distance packs, 60+ noticeboard posters incl. Class 11–12 + Biology, in-guide mini quizzes (6 guides), Classroom share buttons, answer keys on quiz pages (`QuizQuestionList`), retention layer (progress, streak, next-quiz CTA, continue banner), titles cleanup, OG/Twitter image noindex fix.
Unmerged: branch `feat/poster-qr-fix` (QR repairs on 11 posters + new Solid Figures + 4 QR posters) — waiting on Ari's poster typo corrections. See `docs/BACKLOG.md`.
