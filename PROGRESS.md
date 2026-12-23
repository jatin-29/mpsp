# Progress

## Decisions (these override SPEC.md)
- The site has the **original 5 chapters**, not 10 subjects with 59 topics. Only important and relevant questions.
- Main set: the 68 problems from `source/tex/`. Extra set: a small number of new original questions per chapter, half of them multiple choice.
- Look: same family as the GATE site (dark first, one accent colour per chapter).
- Hosting: GitHub Pages at `/mpsp/`. `vercel.json` is ready for Vercel at the root.
- MIT and ETS: links only for now. No question is copied.

## How it works
- `npm run convert` turns `source/tex/` and `content-src/` into `src/content/generated/` (not committed).
- `content-src/ids.json` keeps problem IDs stable. Never change an ID: saved progress depends on it.
- `content-src/figures.json` holds the alt text and a fingerprint of every TikZ drawing. If a drawing changes in the source, the build stops.
