# Site specification

> **Note (overrides this file):** the site uses the original 5 chapters, not 10 subjects, and only important and relevant questions. See `PROGRESS.md` for all decisions.

## Goal
One website where I can study for the whole test without opening a book, PDF or another site. Every topic has **detailed theory** and **questions with detailed solutions**, organised chapter-wise.

- The files in `source/` are **reference only**. They set the notation and supply 68 solved problems. They do not limit what the site covers: if a topic needs something the notes do not have, write it.
- Layout model: my own GATE site, https://jatin-29.github.io/Gate-EC/#/ec . Open it in a browser and study two pages before planning: the topics page, and a practice page such as https://jatin-29.github.io/Gate-EC/#/ec/practice?tp=electronic-devices-circuits%2Foptoelectronic-devices
- Take from it: subject cards with topic lists and counts, the left filter panel, one question at a time, the numbered question grid, keyboard shortcuts.
- **Leave out**: fast track, weightage, practise by year, badges, streaks.

## The test I am preparing for
- 90 minutes in total.
- Problem 1 is a set of multiple-choice questions answered online. Problems 2 to 13 are solved with pen and paper.
- Most people do not finish. Choosing the order of problems is part of the skill.
- Named topics: differential equations of harmonic oscillators, simple lens design, charged particles in E and B fields, Fourier transforms. Overall: maths, physics and electrical engineering with a focus on optics.

## Subjects and topics
10 subjects, 59 topics, about 396 questions or more.

| # | Subject | Topics | Min. questions per topic |
|---|---|---|---|
| 1 | **Geometrical Optics and Lens Design** | Refraction and Fermat's principle; Total internal reflection and fibres; Thin lenses and lens combinations; Lens design and aberrations; Stops, f-number and optical instruments; ABCD matrices | 10 |
| 2 | **Wave Optics** | Interference and coherence; Thin films and interferometers; Fabry-Perot cavities; Diffraction, gratings and resolution; Polarisation, wave plates and Fresnel equations; Gaussian beams | 10 |
| 3 | **Mathematics** | First-order differential equations; Second-order differential equations; Matrices and eigenvalues; Complex numbers, series and integrals; Vector calculus; Probability and error analysis | 6 |
| 4 | **Oscillations and Waves** | Simple harmonic motion; Damping and Q; Driven oscillators and resonance; Coupled oscillators and normal modes; Wave equation and standing waves; Reflection at boundaries and impedance; Phase velocity, group velocity and dispersion | 6 |
| 5 | **Electromagnetism** | Motion in an electric field; Motion in a magnetic field; Crossed fields and E x B drift; Electrostatics and Gauss's law; Capacitors, dielectrics and energy; Magnetostatics and Ampere's law; Induction and inductance; Maxwell's equations and EM waves; Boundaries, energy flow and skin depth | 6 |
| 6 | **Fourier and Signals** | Fourier series; The Fourier transform; Properties and common pairs; Convolution and Parseval; Bandwidth and short pulses; Fourier optics; Sampling and aliasing | 6 |
| 7 | **Circuits and Electronics** | AC circuits and impedance; RC and RL filters; RLC resonance; Diodes and transistors; Op-amps and photodiode amplifiers | 6 |
| 8 | **Quantum and Atomic Physics** | Photons, photoelectric effect and black bodies; Matter waves and uncertainty; Schrodinger equation and the box; Steps, barriers and tunnelling; Harmonic oscillator and hydrogen | 6 |
| 9 | **Lasers and Semiconductors** | Absorption, spontaneous and stimulated emission; Laser gain, threshold and modes; Semiconductors and doping; p-n junction; LEDs, laser diodes and photodetectors | 6 |
| 10 | **Mechanics, Heat and Relativity** | Newtonian mechanics and conservation laws; Thermodynamics and statistical basics; Special relativity | 4 |

These minimums count original and MIT questions together. In each topic aim for roughly 30% easy, 45% medium, 25% hard, and include at least 2 multiple-choice and 3 written questions (Mechanics, Heat and Relativity: at least 1 and 2).

## Pages
Top navigation: **Topics, Practice, Formulas, Mock test, Revise, Progress**.

1. **Topics** (home): days left to my test, a "continue" button, a topic search box, then one card per subject. Each card has its own accent colour, a small drawing of the subject, the question count, a progress bar, and its topics listed with counts.
2. **Topic page** (`/topics/[subject]/[topic]`): the main study page, with tabs:
   - **Theory**: the full lesson, with a sticky contents list.
   - **Formulas**: the formulas of this topic, each with symbols, units and when it is valid.
   - **Questions**: the list for this topic, opening in the practice view.
   - Previous and next topic at the bottom, and a "mark theory as read" button.
3. **Practice** (`/practice`, filters kept in the URL): three parts.
   - Left: search, subject and topic tree with counts, type (MCQ, numerical, written), difficulty, origin (Original, MIT), status (new, correct, wrong, bookmarked, with notes), order.
   - Centre: one question, with topic path, type, difficulty, origin and timer.
   - Right: numbered grid coloured by status.
   - On a phone the left part becomes a drawer and the grid moves below the question.
4. **Question behaviour**:
   - MCQ: choose, check, then see the solution. Numerical: type a value, accepted within a stated tolerance, unit shown. Written: solve on paper, reveal the solution step by step, then mark yourself.
   - The solution is on the same page and always complete.
   - Bookmark, private note, link to the exact theory section, and "similar questions".
   - Shortcuts: 1-4 option, Enter check, S solution, B bookmark, N and P next and previous, ? help.
5. **Formulas**: all formulas by subject, searchable, with an A4 print layout.
6. **Mock test**: see below.
7. **Revise**: a short summary per subject, plus my wrong and bookmarked questions.
8. **Progress**: per subject and topic: theory read, questions done, accuracy, weak topics. Backup and restore as a JSON file.
9. **Resources, GRE guide, About**: linked from the footer.
- A scientific calculator opens from a floating button on practice and mock pages.

## Detailed theory (every topic)
Before writing a topic, make a coverage list: every sub-topic a good undergraduate course teaches under this title. Compare it with the finished lesson. Nothing on the list may be missing.

**Each lesson has, in this order**
1. What you will learn, and what to know first (linked).
2. The idea in plain words, with an everyday example or picture, before any equation.
3. Definitions: every symbol with its meaning and SI unit.
4. Full derivations from a clear starting point. No skipped algebra. Say why each step is done and which assumption is used.
5. Labelled diagrams and charts, at least two.
6. What the result means: limiting cases, what happens when each quantity grows, unit check.
7. When it is valid and when it fails.
8. Special cases and variations that exams like to ask.
9. Three worked examples: easy, medium, test level.
10. Where it is used in photonics.
11. Common mistakes.
12. Five quick check questions with explained answers.
13. Summary, then links to the questions.

Length: whatever the topic needs, usually 1500 to 3000 words plus equations. Easy English, short paragraphs, points where they help.

**Rules**
- Write it fresh. Do not copy or closely reword textbooks or websites. Listing them as further reading is fine.
- MIT lecture notes may be adapted only with the same credit and licence as MIT questions.
- Check every final formula with SymPy or a numerical test in `checks/`, plus units and one limiting case.
- If you are unsure of a statement, list it for me instead of publishing it.
- Write one topic at a time. Later topics must be as deep as the first.

## Detailed solutions (every question)
1. **Given and asked**: list the values with units.
2. **Idea**: which principle applies, and why.
3. **Steps**: formula, substitution with units, result. Never jump over algebra.
4. **Answer**: value, unit, sensible number of digits.
5. **Check**: units, size, or a limiting case.
6. **Common mistake** for this question. For an MCQ, say why each wrong option is wrong.
7. **Faster method**, if there is one.

Never write "it can be shown" or "similarly". Every numerical answer is recalculated by a script in `checks/`.

## Content model
```
source/            supplied notes, never edited
source/mit/        downloaded MIT PDFs
scripts/           conversion script
checks/            one script per topic
src/content/theory/<subject>/<topic>.mdx
src/content/formulas/<subject>.json
src/content/revision/<subject>.mdx
src/content/questions/<subject>/<topic>.json
src/content/mocks/<id>.json
src/lib/physics/   pure functions + unit tests
```
Validate everything with schemas at build time.
- Topic: id, subject, order, title, prerequisites[], minutes, coverage[], checkFile.
- Question: id, origin (`original` | `mit`), type (`mcq` | `numerical` | `written`), subject, topic, theorySection, difficulty (1-3), question, figure, options[] with why, answer {value, unit, tolerance}, given[], idea, steps[] {title, body}, check, mistake, fasterMethod, checkFile. For MIT also: course, term, instructor, assignment, number, url, licence, changes, solutionBy.
- Mock: id, minutes, mcqs[], written[] {question, steps[], answer, marks, topic}.
- Saved progress: versioned JSON keyed by question and topic ID, with migration when the version changes.

## Source question bank (questions from the real sources)
The 68 problems in `source/` are original. Add real source questions as a separate, clearly labelled set.

**MIT OpenCourseWare: import the actual questions**
- Use the MIT courses listed in RESOURCES.md. Download the problem and solution PDFs into `source/mit/` and read them page by page, including the figures.
- Pick only questions that fit this test: optics and lens design, oscillations and waves, charged particles in E and B, Fourier transforms, lasers and photonics. Skip MATLAB tasks, long projects and plasma-only topics.
- Aim for 60 to 100 questions across the topics. Fewer good ones is better than filling the number.
- Keep the question wording faithful to the source. Redraw figures as SVG. Do not change numbers.
- Solutions: base them on the MIT solution and expand it into small steps in easy English. If MIT gives no solution, write one and label it "Solution written for this site, not by MIT".
- Recalculate every numerical answer in `checks/`. If yours differs from MIT's, list it for me with your working. Do not choose silently.
- Each entry stores: id (such as `mit-271-s09-hw3-q2`), course, term, instructor, assignment and question number, source URL, licence, whether it was changed, and who wrote the solution.
- Show on every question: "Adapted from [instructor], [course title], [term], MIT OpenCourseWare. Licence: CC BY-NC-SA 4.0. Changes: ..." with links to the source and to https://ocw.mit.edu/terms.
- Skip anything marked "All rights reserved" or taken from a textbook or other third party.
- If a page is unreadable or a figure is unclear, skip it and tell me. Never guess or invent a question and label it as MIT's.

**GRE Physics (ETS): do not import the questions**
- They are copyrighted. Do not copy, reword or translate them, and do not show screenshots.
- Instead make `/gre-guide`: a table with only the question number, topic, and a link to the matching topic, for questions relevant to this test. I open the official PDF beside it. Add a box to enter my own answers and time.

**Original questions**
- For topics where the sources have few questions, write new ones and label them "Original".

**More practice on my GATE site**
On topic pages, add a "More practice" link to the matching topic there. Link only; do not copy that content. Check each link works.
- Base: `https://jatin-29.github.io/Gate-EC/#/ec/practice?tp=`
- Fourier series `signals-and-systems%2Fcontinuous-time-fourier-series`, Fourier transform `signals-and-systems%2Fcontinuous-time-fourier-transform`
- Differential equations `engineering-mathematics%2Fdifferential-equations`, matrices `engineering-mathematics%2Flinear-algebra`, vector calculus `engineering-mathematics%2Fvector-calculus`
- EM waves `electromagnetic-fields%2Fem-waves`, Maxwell `electromagnetic-fields%2Fmaxwell-equations`
- AC circuits `network-theory%2Fac-circuit-analysis`, op-amps `analog-electronics%2Foperational-amplifier`
- Semiconductors `electronic-devices-circuits%2Fbasic-semiconductor-physics`, p-n junction `electronic-devices-circuits%2Fpn-junctions`, LEDs and detectors `electronic-devices-circuits%2Foptoelectronic-devices`

## Interactive demos (inside the matching topic)
1. Two thin lenses: drag f1, f2 and separation; draw the rays; show image position and effective focal length.
2. Driven damped oscillator: sliders for damping and drive frequency; show amplitude and phase curves.
3. Charged particle in crossed E and B: animate the path; show drift speed E/B.
4. Pulse and spectrum: change the width of a rectangular or Gaussian pulse and see its transform.
5. Particle in a box or barrier: change width and energy; show the wavefunction and transmission.

Every demo must reproduce a solved example from the notes as its default state:
- Demo 1: f1 = 100 mm, f2 = -50 mm, d = 70 mm gives f = 250 mm and image distance 75 mm.
- Demo 2: Q = 10 gives an amplitude at resonance of 10 times the static value.
- Demo 3: proton, E = 1e4 V/m, B = 0.10 T gives drift 1.0e5 m/s and maximum height 2.09 cm.
- Demo 4: Gaussian, 100 fs intensity FWHM, gives 4.41 THz.
- Demo 5: E = 1 eV, V = 2 eV, 0.50 nm gives T = 0.0236.

## Mock test
- 90-minute countdown that survives a page refresh. The end time is fixed when the test starts.
- Problem 1: 10 multiple-choice questions, marked automatically.
- Problems 2 to 13: 12 written problems. I solve them on paper, so the page shows only the question and a flag button.
- First show an overview of all problems so I can choose my order.
- At the end: MCQ score, then model solutions with a marking guide so I can mark myself, then a weak-topic summary that links back to lessons.
- Write 2 complete mocks with NEW original questions. Do not reuse the 68 problems and do not copy any published exam.
- Weight: about 5 written problems on optics, 2 on EM, 2 on Fourier/signals/circuits, 1 on oscillations or maths, 1 on quantum, 1 on lasers or semiconductors.
- Number of MCQs and marks per question are my assumptions, because MPSP does not publish them. Say so on the page.

## Converting the notes
- Write a repeatable script (`scripts/convert.ts` or Python). Do not retype content by hand.
- Environments: `prob` -> problem entry, `\step{...}` -> step, `\ans{...}` -> answer, `keybox` -> FormulaBox, `warn` -> Mistakes.
- Custom macros: `\U{x}` -> `\,\mathrm{x}`, `\dd` -> `\mathrm{d}`, `\dv{a}{b}` -> `\frac{\mathrm{d}a}{\mathrm{d}b}`, `\pd{a}{b}` -> `\frac{\partial a}{\partial b}`. Give these to KaTeX as macros.
- TikZ and pgfplots do not work in KaTeX. Redraw flowcharts and diagrams as accessible SVG components, and charts as SVG computed from the formula in the source.
- Give each problem a stable ID such as `optics-05`, because saved progress depends on it. Map each one to its new topic.
- Expand the converted solutions to the full solution structure above. Do not change the physics or the numbers.
- Use the supplied formula boxes and mistakes as a starting point for the Formulas and Revise pages.

## Design
- Same family as my GATE site: dark theme first with a light theme, one accent colour per subject, rounded cards, clear sans-serif font, compact top bar.
- Improve on it: larger body text on theory pages (17 to 18 px, about 70 characters per line) and calmer pages with no emoji.
- Must work at 360 px width. Long equations scroll inside their own box, never the whole page.
- Colour is never the only sign of status. Keyboard accessible, visible focus, WCAG AA contrast, respects prefers-reduced-motion.
- Loading a topic page must not download the whole question bank.

## Stack
- Astro, TypeScript (strict), MDX content collections.
- React only for interactive parts (islands).
- KaTeX rendered at build time.
- Tailwind CSS.
- No backend, login or database. Progress is saved in localStorage, with export and import as a JSON file.
- Static build, deployed on Vercel.

## Done means
- Build, type check and tests pass.
- All 59 topics exist with every part of the lesson structure, a coverage list and a check script.
- Every topic meets its minimum number of questions, and every question has every required part of the solution. A test enforces this.
- All 68 supplied problems are present: optics 15, waves 13, EM 13, Fourier 12, quantum 15.
- The build fails on bad maths, a missing check script, or an MIT question without full credit.
- Unit tests check the physics functions against the five demo values.
- Browser tests: answer an MCQ, a numerical and a written question; filters stay in the URL; progress and the mock timer survive a reload.
- Screenshots of each page type at 360 px and 1280 px have been looked at and fixed.
- Lighthouse accessibility 95 or higher on a topic page and a practice page.
- No physics mistake is fixed silently. List it with your working and ask me.
