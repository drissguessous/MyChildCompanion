// Découpe le contenu en un paquet par niveau et par matière, chargé à la demande par l'application.
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ALL_CHAPTERS as RAW_CHAPTERS, ALL_EXAMS as RAW_EXAMS } from '../src/data/content/all.ts';
import { isolateCalc } from '../src/lib/bidi.ts';

// Calculs isolés de gauche à droite dans les textes arabes ; les réponses attendues et les unités restent brutes
const KEEP = new Set(['id', 'accept', 'unit', 'type', 'levelId', 'subjectId', 'lang']);
const show = <T,>(x: T, rtl: boolean, key = ''): T => (KEEP.has(key) ? x : typeof x === 'string' ? isolateCalc(x, rtl) : Array.isArray(x) ? x.map((y) => show(y, rtl)) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, show(v, rtl, k)])) : x) as T;
const ALL_CHAPTERS = RAW_CHAPTERS.map((c) => show(c, c.lang === 'ar')), ALL_EXAMS = RAW_EXAMS.map((e) => show(e, e.lang === 'ar'));

const out = join(new URL('..', import.meta.url).pathname, 'src/data/packs');
mkdirSync(out, { recursive: true });
const packs: Record<string, { chapters: unknown[]; exams: unknown[] }> = {};
const pack = (k: string) => (packs[k] ??= { chapters: [], exams: [] });
for (const { id, objectives, lesson, exercises, levelId, subjectId } of ALL_CHAPTERS) pack(`${levelId}.${subjectId}`).chapters.push({ id, objectives, lesson, exercises });
for (const { id, sections, levelId, subjectId } of ALL_EXAMS) pack(`${levelId}.${subjectId}`).exams.push({ id, sections });
const file = (k: string) => `cours_${k.toLowerCase().replace('.', '_')}.pack`;
const keys = Object.keys(packs).sort();
const meta: Record<string, [string, number]> = {};
for (const k of keys) {
  const text = JSON.stringify(packs[k]);
  writeFileSync(join(out, `${k}.json`), text);
  writeFileSync(join(out, file(k)), text);
  meta[k] = [createHash('sha1').update(text).digest('hex').slice(0, 10), Buffer.byteLength(text)];
}
// Application installée : les mêmes paquets, embarqués comme fichiers
writeFileSync(join(out, 'assets.js'), `export const ASSETS = {
${keys.map((k) => `  '${k}': require('./${file(k)}'),`).join('\n')}
};
`);
writeFileSync(join(out, 'assets.d.ts'), 'export declare const ASSETS: Record<string, number>;\n');
// Catalogue toujours présent dans l'application : titres, nombres de questions, version et taille des paquets
const chapters = ALL_CHAPTERS.map((c) => [c.id, c.levelId, c.subjectId, c.title, c.lang, c.exercises.length, c.exercises.some((q) => q.type !== 'open') ? 1 : 0]);
const exams = ALL_EXAMS.map(({ sections, ...e }) => ({ ...e, count: sections.reduce((n, s) => n + s.questions.length, 0) }));
writeFileSync(join(out, 'index.json'), JSON.stringify({ chapters, exams, packs: meta }));
writeFileSync(join(out, 'index.js'), `import INDEX from './index.json';
export { INDEX };
`);
writeFileSync(join(out, 'index.d.ts'), `import type { Chapter, Exam, Lang, SubjectId } from '../types';
export declare const INDEX: { chapters: [string, string, SubjectId, string, Lang, number, 0 | 1][]; exams: (Omit<Exam, 'sections'> & { count: number })[]; packs: Record<string, [string, number]> };
export interface Pack { chapters: Pick<Chapter, 'id' | 'objectives' | 'lesson' | 'exercises'>[]; exams: Pick<Exam, 'id' | 'sections'>[] }
`);
// Version web seulement : un fichier par paquet, chargé à la demande
writeFileSync(join(out, 'loaders.js'), `export const LOADERS = {
${keys.map((k) => `  '${k}': () => import('./${k}.json'),`).join('\n')}
};
`);
writeFileSync(join(out, 'loaders.d.ts'), `import type { Pack } from './index';
export declare const LOADERS: Record<string, () => Promise<{ default: Pack }>>;
`);
for (const f of readdirSync(out)) if (f.endsWith('.json') && f !== 'index.json' && !packs[f.slice(0, -5)]) rmSync(join(out, f));
for (const f of readdirSync(out)) if (f.endsWith('.pack') && !keys.some((k) => file(k) === f)) rmSync(join(out, f));
console.log(`${keys.length} paquets de contenu.`);
