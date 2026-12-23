// source/tex + content-src  ->  src/content/generated. Run with `npm run convert`.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { parseAxis, type ChartData } from './tex/pgf.ts';
import { readArg, readOpt, splitTop, stripComments, TexError } from './tex/scan.ts';
import { clean, toMd } from './tex/text.ts';

const OUT = 'src/content/generated';
const json = (p: string) => JSON.parse(readFileSync(p, 'utf8'));
const CHAPTERS = [
  { id: 'optics', file: '1_optics', order: 1 },
  { id: 'fourier', file: '4_fourier', order: 2 },
  { id: 'waves', file: '2_waves', order: 3 },
  { id: 'em', file: '3_em', order: 4 },
  { id: 'quantum', file: '5_quantum', order: 5 },
];

type Block = { type: 'md'; text: string } | { type: 'figure'; name: string; caption: string };
interface Step { title: string; body: Block[]; marks?: number }
interface Problem {
  id: string; chapter: string; n: number; title: string; origin: 'notes' | 'extra' | 'mock'; topic: string; type: 'written' | 'numerical' | 'mcq';
  difficulty: number; section: string; question: Block[]; steps: Step[]; answer: string; idea: string; mistake: string;
  options?: { text: string; why: string; correct: boolean }[]; value?: number; tolerance?: number; unit?: string;
}

const ids: Record<string, Record<string, string>> = json('content-src/ids.json');
const meta: Record<string, { topic: string; difficulty: number; idea: string; mistake: string }> = json('content-src/meta.json');
const figures: Record<string, { component?: string; alt: string; sha?: string }> = json('content-src/figures.json');
const topics: Record<string, { id: string; title: string; section: string }[]> = json('content-src/topics.json');
const demos: Record<string, string> = json('content-src/demos.json');
const patches: { file: string; find: string; replace: string }[] = json('content-src/patches.json');

const charts: Record<string, ChartData & { alt: string }> = {};
const problems: Problem[] = [];
const formulas: { id: string; chapter: string; title: string; section: string; body: string }[] = [];
const mistakes: Record<string, string> = {};
const chapters: unknown[] = [];
const lessons: Record<string, string> = {};
let idsChanged = false;

const slug = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s/g, '-');
const inline = (s: string) => clean(toMd(s, { figure: () => { throw new TexError('No figure allowed here'); } })).replace(/\n+/g, ' ');

/** Registers figures of one file. Every TikZ picture needs an entry in figures.json, and a drawing must match the source it was made from. */
function figureMaker(prefix: string) {
  let c = 0, f = 0;
  return (tikz: string): string => {
    const isChart = /\\begin\{(axis|semilogxaxis)\}/.test(tikz);
    const name = isChart ? `${prefix}-chart-${++c}` : `${prefix}-fig-${++f}`;
    const entry = figures[name];
    const sha = createHash('sha256').update(tikz).digest('hex').slice(0, 8);
    if (!entry?.alt) throw new TexError(`figures.json has no entry for ${name} (sha ${sha})`);
    if (isChart) charts[name] = { ...parseAxis(tikz), alt: entry.alt };
    else if (entry.sha !== sha) throw new TexError(`${name} changed in the source (sha ${sha}). Check the drawing, then update figures.json`);
    return name;
  };
}

function blocks(tex: string, fig: (t: string) => string): Block[] {
  const found: Block[] = [];
  const md = clean(toMd(tex, { figure: (t, caption) => { found.push({ type: 'figure', name: fig(t), caption }); return `@@${found.length - 1}@@`; } }));
  return md.split(/@@(\d+)@@/).flatMap((p, i): Block[] => (i % 2 ? [found[+p]] : p.trim() ? [{ type: 'md', text: p.trim() }] : []));
}

function parseMeta(body: string): [Record<string, string>, string] {
  const m = /^\s*\\meta/.exec(body);
  if (!m) return [{}, body];
  const [a, n] = readArg(body, m[0].length);
  const { head, parts } = splitTop(a, /^;/);
  return [Object.fromEntries([head, ...parts.map((p) => p.body)].filter((q) => q.trim()).map((q) => [q.slice(0, q.indexOf('=')).trim(), q.slice(q.indexOf('=') + 1).trim()])), body.slice(n)];
}

function parseProblem(env: string, body: string, fig: (t: string) => string) {
  const [m, rest] = parseMeta(body);
  if (env === 'mcq') {
    const { head, parts } = splitTop(rest, /^\\(opt|correct)\b/);
    const options = parts.map(({ match, body: b }) => {
      const [text, n] = readArg(b, 0);
      return { text: inline(text), why: inline(readArg(b, n)[0]), correct: match[1] === 'correct' };
    });
    if (options.length !== 4 || options.filter((o) => o.correct).length !== 1) throw new TexError('An MCQ needs 4 options and exactly one \\correct');
    const right = options.find((o) => o.correct)!;
    return { m, question: blocks(head, fig), options, steps: [{ title: 'Why this is right', body: [{ type: 'md' as const, text: right.why }] }], answer: right.text };
  }
  const at = rest.search(/\\sol\b/);
  if (at < 0) throw new TexError('Problem has no \\sol');
  const { head, parts } = splitTop(rest.slice(at + 4), /^\\(step|ans)\b/);
  if (head.trim()) throw new TexError('Text between \\sol and the first \\step: ' + head.slice(0, 40));
  const steps: Step[] = [];
  let answer = '';
  for (const { match, body: b } of parts) {
    if (match[1] === 'ans') {
      const [a, n] = readArg(b, 0);
      if (answer || b.slice(n).trim()) throw new TexError('Problem has text after \\ans, or two answers');
      answer = inline(a);
      continue;
    }
    const [mk, k] = readOpt(b, 0);
    const [title, n] = readArg(b, k);
    steps.push({ title: inline(title).replace(/\.$/, ''), body: blocks(b.slice(n), fig), ...(mk ? { marks: Number(mk) } : {}) });
  }
  if (!steps.length || !answer) throw new TexError('Problem needs at least one step and an answer');
  return { m, question: blocks(rest.slice(0, at), fig), steps, answer };
}

function problemId(key: string, prefix: string, title: string): string {
  const map = (ids[key] ??= {});
  if (!map[title]) {
    if (process.env.CI) throw new TexError(`"${title}" has no ID in content-src/ids.json. Run npm run convert and commit the file.`);
    const n = Math.max(0, ...Object.values(map).map((v) => Number(v.match(/\d+$/)![0]))) + 1;
    map[title] = `${prefix}${String(n).padStart(2, '0')}`;
    idsChanged = true;
  }
  return map[title];
}

function finish(p: Omit<Problem, 'topic' | 'difficulty' | 'idea' | 'mistake'>, m: Record<string, string>): Problem {
  const x = p.origin === 'notes' ? meta[p.id] : { topic: m.topic, difficulty: Number(m.difficulty ?? 2), idea: m.idea ? inline(m.idea) : '', mistake: m.mistake ? inline(m.mistake) : '' };
  if (!x) throw new TexError(`meta.json has no entry for ${p.id}`);
  if (!topics[p.chapter]?.some((t) => t.id === x.topic)) throw new TexError(`${p.id}: unknown topic "${x.topic}"`);
  if (p.type !== 'mcq' && p.origin !== 'mock' && (!x.idea || !x.mistake)) throw new TexError(`${p.id} needs an idea and a common mistake`);
  return { ...p, ...x };
}

function lesson(ch: (typeof CHAPTERS)[number], tex: string, origin: 'notes' | 'extra') {
  let n = problems.filter((p) => p.chapter === ch.id).length;
  let section = '';
  const fig = figureMaker(origin === 'notes' ? ch.id : `${ch.id}-extra`);
  const own: string[] = [];
  const md = toMd(tex, {
    section: (t) => { section = slug(t); },
    figure: (t, caption) => `<Figure name="${fig(t)}" caption={${JSON.stringify(caption)}} />`,
    keybox: (title, body) => {
      const id = `${ch.id}-f-${slug(title)}`;
      const text = clean(toMd(body, { figure: () => { throw new TexError('No figure in a keybox'); } }));
      formulas.push({ id, chapter: ch.id, title, section, body: text });
      return `<FormulaBox id="${id}" title={${JSON.stringify(title)}}>\n\n${text}\n\n</FormulaBox>`;
    },
    warn: (body) => { mistakes[ch.id] = clean(toMd(body, { figure: () => '' })); return `<!--warn-->`; },
    problem: (env, rawTitle, body) => {
      const title = inline(rawTitle);
      const id = problemId(origin === 'notes' ? ch.id : `${ch.id}-extra`, origin === 'notes' ? `${ch.id}-` : `${ch.id}-x`, rawTitle);
      try {
        const { m, ...q } = parseProblem(env, body, fig);
        const p = finish({ id, chapter: ch.id, n: ++n, title, origin, type: env === 'mcq' ? 'mcq' : m.value ? 'numerical' : 'written', section: '', ...q,
          ...(m.value ? { value: Number(m.value), tolerance: Number(m.tol ?? 0.02), unit: m.unit ?? '' } : {}) }, m);
        p.section = origin === 'notes' ? section : topics[ch.id].find((t) => t.id === p.topic)!.section;
        problems.push(p);
      } catch (e) { throw new TexError(`${id} (${title}): ${(e as Error).message}`); }
      own.push(id);
      if (origin === 'extra') return '';
      return `<ProblemCard id="${id}" />` + (demos[id] ? `\n\n<Demo name="${demos[id]}" />` : '');
    },
  });
  return clean(md);
}

function readSource(path: string) {
  let s = readFileSync(path, 'utf8');
  for (const p of patches.filter((q) => path.endsWith(q.file))) {
    if (!s.includes(p.find)) throw new TexError(`Patch text not found in ${path}: ${p.find}`);
    s = s.replace(p.find, p.replace);
  }
  return stripComments(s);
}

function main() {
  for (const ch of CHAPTERS) {
    try {
      const tex = readSource(`source/tex/${ch.file}.tex`);
      const t = tex.indexOf('\\maketop');
      const [, a] = readArg(tex, t + 8);
      const [summary, b] = readArg(tex, a);
      const title = readArg(tex, tex.indexOf('\\booktitle}') + 11)[0];
      const main = lesson(ch, tex.slice(b, tex.indexOf('\\end{document}')), 'notes');
      const extraPath = `content-src/extra/${ch.id}.tex`;
      const extra = existsSync(extraPath) ? lesson(ch, readSource(extraPath), 'extra') : '';
      if (!main.includes('<!--warn-->')) throw new TexError('No list of common mistakes');
      lessons[ch.id] = main.replace('<!--warn-->', () => `${extra}\n\n## Common mistakes\n\n<Mistakes>\n\n${mistakes[ch.id]}\n\n</Mistakes>`);
      chapters.push({ id: ch.id, order: ch.order, title, summary: inline(summary), topics: topics[ch.id] });
    } catch (e) { throw new TexError(`${ch.id}: ${(e as Error).message}`); }
  }

  const mocks = [1, 2].flatMap((n) => {
    const path = `content-src/mocks/mock-${n}.tex`;
    if (!existsSync(path)) return [];
    const fig = figureMaker(`mock-${n}`);
    const mcqs: Problem[] = [], written: (Problem & { marks: number })[] = [];
    const left = toMd(readSource(path), {
      figure: () => { throw new TexError('Figures belong inside a question'); },
      problem: (env, title, body) => {
        const mcq = env === 'mcq';
        const id = mcq ? `mock-${n}-q${mcqs.length + 1}` : `mock-${n}-p${written.length + 2}`;
        try {
          const { m, ...q } = parseProblem(env, body, fig);
          const p = finish({ id, chapter: m.chapter, n: mcq ? mcqs.length + 1 : written.length + 2, title: inline(title), origin: 'mock', type: mcq ? 'mcq' : 'written', section: '', ...q }, m);
          p.section = topics[p.chapter].find((t) => t.id === p.topic)!.section;
          if (mcq) mcqs.push(p);
          else {
            const marks = p.steps.reduce((s, x) => s + (x.marks ?? NaN), 0);
            if (marks !== 10) throw new TexError(`step marks add up to ${marks}, not 10`);
            written.push({ ...p, marks });
          }
        } catch (e) { throw new TexError(`${id} (${title}): ${(e as Error).message}`); }
        return '';
      },
    });
    if (left.trim()) throw new TexError(`mock-${n}: stray text ${left.trim().slice(0, 60)}`);
    return [{ id: `mock-${n}`, n, minutes: 90, mcqs, written }];
  });

  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(`${OUT}/lessons`, { recursive: true });
  const write = (name: string, data: unknown) => writeFileSync(`${OUT}/${name}.json`, JSON.stringify(data, null, 1));
  write('chapters', chapters);
  write('problems', problems);
  write('formulas', formulas);
  write('mistakes', mistakes);
  write('charts', charts);
  write('mocks', mocks);
  for (const [id, md] of Object.entries(lessons)) writeFileSync(`${OUT}/lessons/${id}.mdx`, md + '\n');
  if (idsChanged) writeFileSync('content-src/ids.json', JSON.stringify(ids, null, 2) + '\n');
  const count = (o: string) => problems.filter((p) => p.origin === o).length;
  console.log(`convert: ${count('notes')} problems from the notes, ${count('extra')} extra, ${formulas.length} formula boxes, ${Object.keys(charts).length} charts, ${mocks.length} mocks`);
}

try { main(); } catch (e) {
  if (!(e instanceof TexError)) throw e;
  console.error('convert failed: ' + e.message);
  process.exit(1);
}
