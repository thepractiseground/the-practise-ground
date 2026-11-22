# Posters, Printables & QR Codes

## Why
Free, brand-styled, printable A2/A4 posters and PDF packs drive search (printables queries), WhatsApp sharing and classroom noticeboards. Every poster/pack carries a QR to a matching quiz so the noticeboard becomes a traffic and repeat-use channel. Future PDF packs must include the QR + the line "Print it. Pin it on your classroom noticeboard."

## Tooling (`scripts/posters/`)
- `nb.py` — shared helpers: fonts (Open Sans, Varela Round in `fonts/`), brand colours NAVY `#263A70`, ORANGE `#E86833`, TEAL `#1A8A7D`, `poster()` with optional `scan_text`.
- `batch.py`, `batch2.py`, `batch4.py` — poster batches (examples of per-poster definitions).
- Deps: `pip install reportlab segno pillow zxing-cpp`.

## QR rules
- Generate with `segno`; verify every QR with `zxingcpp.read_barcodes(gray, formats=QRCode, try_rotate, try_downscale, try_invert)`. OpenCV QR detection is unreliable.
- URL format: English `https://www.thepractiseground.in/quiz/6?utm_source=noticeboard&utm_medium=poster&utm_campaign=<slug>`; Maths `/quiz/maths/7?…`; Biology `/quiz/science/9-10` or `/quiz/biology/11-12`. PDF packs use `utm_source=pdf` for answer-key QRs.
- AI-redrawn poster images (Gemini) corrupt QRs and add sparkle watermarks: always re-verify, and re-draw the QR over a sampled-colour card when needed (match bg/fg colours; keep it inside the frame).

## Output specs
- Poster PDFs: A2 image PDFs via reportlab — portrait 1190.25×1683.75 pt, landscape 1683.75×1190.25.
- Thumbnails: `public/posters/thumbnails/<slug>-poster.png`, 600×848 (portrait) / 600×425 (landscape).
- Files: `public/posters/<slug>-poster.pdf`; list in `src/app/posters-printables/page.tsx` (`title, classes, file, subject, tags, isNew`).

## Status
Branch `feat/poster-qr-fix` (unmerged): QR repairs for creative-writing, decimal-wall, grammar-verbs, financial-math, fractions-chart, math-split-strategy, maths-symbols, multiplication-table, order-of-operations, types-of-sentences, percentage-wall; 4 posters keep Ari's original QR (present-continuous, adverbs, conjunctions + one more); new Solid Figures entry. Waiting on Ari's typo fixes to the poster artwork before preview → merge.

Backlog: Class 6–8 posters.
