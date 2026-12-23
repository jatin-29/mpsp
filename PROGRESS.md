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
- Extra questions and added theory: `content-src/extra/*.tex`. Mock tests: `content-src/mocks/*.tex` (step marks must add up to 10).
- KaTeX stays on 0.16 because `rehype-katex` uses it. A newer KaTeX style sheet breaks the subscripts.

## Status
- Done: 5 chapters, 68 + 40 questions, 2 mock tests, 5 demos, formula sheet with print style, progress with backup, search, resources, about.
- Tests: unit tests, number checks, browser tests, link check.

## Notes
- All 68 solutions in `source/tex/` were checked by hand. No physics mistake was found.
- Problem "Tunnelling": T is 0.02356 with the constants of the notes and 0.02355 with newer constants, so the printed 0.0236 is at the edge of rounding.
- `RESOURCES.md` has one dead link: MIT 2.71 Spring 2014 (`/resources/`). It is not on the site.
- Not published by MPSP, so assumed: 10 multiple-choice questions and all marks.

## Ideas for later
- Import MIT OpenCourseWare questions with credit (allowed by CLAUDE.md, not done).
