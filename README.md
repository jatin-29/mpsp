# Photonics Prep

An unofficial study site for the MPSP study-phase selection test. It is not made or supported by the Max Planck School of Photonics.

- 5 chapters with theory, 17 formula boxes and 5 demos
- 108 questions with full solutions: 68 from the original notes and 40 extra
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

`npm run checks` calculates the numbers in the extra questions and mock tests again. `npm run links` checks the external links.
If Chromium is already installed, set `CHROMIUM_PATH` for the browser tests.

## Publish it

**GitHub Pages:** in the repository open Settings, then Pages, and choose "GitHub Actions" as the source. Every push runs the tests and publishes the site.

**Vercel:** import the repository. `vercel.json` has the settings.

## Add a question

Write it in `content-src/extra/<chapter>.tex` in the same form as the others. New IDs are added to `content-src/ids.json`; commit that file.
Add a line with the calculation to `checks/run.ts`.
