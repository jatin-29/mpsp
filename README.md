# Photonics Prep

An unofficial study site for the MPSP study-phase selection test. It is not made or supported by the Max Planck School of Photonics.

- 5 chapters with theory, 17 formula boxes and 5 demos
- 142 questions with full solutions: 108 original and 34 from MIT OpenCourseWare (CC BY-NC-SA 4.0, credit on every question)
- 2 mock tests (90 minutes, 13 problems)
- Progress is saved only in the browser

## Run it

```bash
npm install
npm run dev
```

## Check it

```bash
npm run check && npm test && npm run checks && npm run build && npm run test:e2e
```

`npm run checks` calculates the numbers in the added questions, the MIT questions and the mock tests again. `npm run links` checks the external links.
If Chromium is already installed, set `CHROMIUM_PATH` for the browser tests.

## Publish it

**GitHub Pages:** in the repository open Settings, then Pages, and choose "GitHub Actions" as the source. Every push runs the tests and publishes the site.

**Vercel:** import the repository. `vercel.json` has the settings.

## Add a question

Write it in `content-src/extra/<chapter>.tex` in the same form as the others. A question from MIT OpenCourseWare goes in `content-src/mit/<chapter>.tex` with a `\mit{...}` line for the credit. The courses are listed in `content-src/mit/courses.json`.

The detailed theory is in `content-src/theory/<chapter>.tex`, one `\topic{...}` block for each topic in `content-src/topics.json`. New IDs are added to `content-src/ids.json`; commit that file.
Add a line with the calculation to `checks/run.ts`.
