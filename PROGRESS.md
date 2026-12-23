# Progress

## Decisions (these override SPEC.md)
- The site has the **original 5 chapters**, not 10 subjects with 59 topics. Only important and relevant questions.
- Questions: the 68 problems from `source/tex/`, 40 more original ones (half multiple choice) and 34 from MIT OpenCourseWare. On the site they are one list called "Questions". There is no "extra" group. Each question still shows its source (Original or MIT).
- MIT questions: only easy and medium ones that fit the test. Hard ones were left out on purpose.
- Look: same family as the GATE site (dark first, one accent colour per chapter).
- Hosting: GitHub Pages at `/mpsp/`. `vercel.json` is ready for Vercel at the root.
- ETS: links only. No question is copied.

## How it works
- `npm run convert` turns `source/tex/` and `content-src/` into `src/content/generated/` (not committed).
- `content-src/ids.json` keeps problem IDs stable. Never change an ID: saved progress depends on it.
- `content-src/figures.json` holds the alt text and a fingerprint of every TikZ drawing. If a drawing changes in the source, the build stops.
- More original questions: `content-src/extra/*.tex` (questions only). MIT questions: `content-src/mit/*.tex`, courses in `content-src/mit/courses.json`, list of files in `source/mit/SOURCES.md`.
- Detailed theory: `content-src/theory/*.tex`, one `\topic{id}` block per topic. The converter puts it at the end of the section of the topic, and the questions of the topic after it.
- New drawings: `\fig{Name}{caption}`, the SVG is in `src/components/Diagram.astro`, the alt text in `content-src/figures.json`.
- Mock tests: `content-src/mocks/*.tex` (step marks must add up to 10).
- KaTeX stays on 0.16 because `rehype-katex` uses it. A newer KaTeX style sheet breaks the subscripts.

## Status
- Done: 5 chapters with detailed theory for all 29 topics, 108 original + 34 MIT questions, 2 mock tests, 5 demos, formula sheet with print style, progress with backup, search, resources, about.
- Tests: unit tests, number checks, browser tests, link check.

## Notes
- All 68 solutions in `source/tex/` were checked by hand. No physics mistake was found.
- Problem "Tunnelling": T is 0.02356 with the constants of the notes and 0.02355 with newer constants, so the printed 0.0236 is at the edge of rounding.
- `RESOURCES.md` has one dead link: MIT 2.71 Spring 2014 (`/resources/`). It is not on the site.
- Not published by MPSP, so assumed: 10 multiple-choice questions and all marks.
- MIT 2.71 final exam, question 2 (d): MIT prints 1.22 λ/NA = 12.2 µm. The usual Rayleigh limit is 0.61 λ/NA = 6.1 µm. The site uses 6.1 µm and explains the difference.
- The ETS link on the resources page did not answer the link check from the build machine.
