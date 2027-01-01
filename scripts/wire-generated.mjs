// Raccorde les lots validés (scripts/content-done.json), les programmes et les examens ajoutés.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('..', import.meta.url).pathname;
const dir = join(root, 'src/data/content');
const done = new Set(JSON.parse(readFileSync(join(root, 'scripts/content-done.json'), 'utf8')));
const pick = (re) => readdirSync(dir).filter((f) => re.test(f) && done.has(f.replace(/^gen-|\.ts$/g, ''))).sort();
const exp = (f, type) => {
  const m = readFileSync(join(dir, f), 'utf8').match(new RegExp(`export const (\\w+): ${type}\\[\\]`))?.[1];
  if (!m) throw new Error(`export ${type}[] introuvable dans ${f}`);
  return [f.replace(/\.ts$/, ''), m];
};
// Cours : les lots détaillés (d-…) passent en dernier et remplacent l'ancienne version de même identifiant.
const files = pick(/^gen-(?!x-).*\.ts$/);
const lots = [...files.filter((f) => !f.startsWith('gen-d-')), ...files.filter((f) => f.startsWith('gen-d-'))].map((f) => exp(f, 'Chapter'));
writeFileSync(join(root, 'src/data/chapters.ts'), `/** Généré par scripts/wire-generated.mjs : ne pas modifier à la main. */
import { COLLEGE_CHAPTERS } from './content/college';
import { EXTRA_CHAPTERS } from './content/extra';
${lots.map(([f, e]) => `import { ${e} } from './content/${f}';`).join('\n')}
import { LYCEE_CHAPTERS } from './content/lycee';
import { PRIMAIRE_CHAPTERS } from './content/primaire';
import type { Chapter } from './types';

const REMOVED = new Set<string>(${JSON.stringify(JSON.parse(readFileSync(join(root, 'scripts/content-removed.json'), 'utf8')))});
const BY_ID = new Map<string, Chapter>();
for (const lot of [PRIMAIRE_CHAPTERS, COLLEGE_CHAPTERS, LYCEE_CHAPTERS, EXTRA_CHAPTERS${lots.map(([, e]) => `, ${e}`).join('')}])
  for (const c of lot) if (!REMOVED.has(c.id)) BY_ID.set(c.id, c);

export const CHAPTERS: Chapter[] = [...BY_ID.values()];
export const getChapter = (id: string): Chapter | undefined => BY_ID.get(id);
`);
const exams = pick(/^gen-x-.*\.ts$/).map((f) => exp(f, 'Exam'));
writeFileSync(join(root, 'src/data/exams-generated.ts'), `/** Généré par scripts/wire-generated.mjs : ne pas modifier à la main. */
${exams.map(([f, e]) => `import { ${e} } from './content/${f}';`).join('\n')}
import type { Exam } from './types';

export const GENERATED_EXAMS: Exam[] = [${exams.map(([, e]) => `...${e}`).join(', ')}];
`);
const pdir = join(root, 'src/data/programme');
const progs = readdirSync(pdir).filter((f) => f.endsWith('.json') && f !== 'ready.json')
  .filter((f) => { try { JSON.parse(readFileSync(join(pdir, f), 'utf8')); return true; } catch { console.warn(`programme illisible ignoré : ${f}`); return false; } }).sort();
writeFileSync(join(pdir, 'index.ts'), `/** Programmes ajoutés ou révisés (généré par scripts/wire-generated.mjs). Ils remplacent ceux d'official.json. */
${progs.map((f, i) => `import P${i} from './${f}';`).join('\n')}

export const EXTENSIONS: unknown[] = [${progs.map((_, i) => `P${i}`).join(', ')}];
`);
console.log(`${lots.length} lots de cours, ${exams.length} lots d'examens, ${progs.length} programmes raccordés.`);
