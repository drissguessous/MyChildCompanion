// Découpe le contenu en un paquet par niveau et par matière, chargé à la demande par l'application.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ALL_CHAPTERS, ALL_EXAMS } from '../src/data/content/all.ts';

const out = join(new URL('..', import.meta.url).pathname, 'src/data/packs');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const packs: Record<string, { chapters: unknown[]; exams: unknown[] }> = {};
const pack = (k: string) => (packs[k] ??= { chapters: [], exams: [] });
for (const { id, objectives, lesson, exercises, levelId, subjectId } of ALL_CHAPTERS) pack(`${levelId}.${subjectId}`).chapters.push({ id, objectives, lesson, exercises });
for (const { id, sections, levelId, subjectId } of ALL_EXAMS) pack(`${levelId}.${subjectId}`).exams.push({ id, sections });
const keys = Object.keys(packs).sort();
for (const k of keys) writeFileSync(join(out, `${k}.json`), JSON.stringify(packs[k]));
// Index toujours présent : titres et nombres de questions, sans le contenu
const chapters = ALL_CHAPTERS.map((c) => [c.id, c.levelId, c.subjectId, c.title, c.lang, c.exercises.length, c.exercises.some((q) => q.type !== 'open') ? 1 : 0]);
const exams = ALL_EXAMS.map(({ sections, ...e }) => ({ ...e, count: sections.reduce((n, s) => n + s.questions.length, 0) }));
writeFileSync(join(out, 'index.json'), JSON.stringify({ chapters, exams }));
writeFileSync(join(out, 'index.js'), `import INDEX from './index.json';
export { INDEX };
export const LOADERS = {
${keys.map((k) => `  '${k}': () => import('./${k}.json'),`).join('\n')}
};
`);
writeFileSync(join(out, 'index.d.ts'), `import type { Chapter, Exam, Lang, SubjectId } from '../types';
export declare const INDEX: { chapters: [string, string, SubjectId, string, Lang, number, 0 | 1][]; exams: (Omit<Exam, 'sections'> & { count: number })[] };
export interface Pack { chapters: Pick<Chapter, 'id' | 'objectives' | 'lesson' | 'exercises'>[]; exams: Pick<Exam, 'id' | 'sections'>[] }
export declare const LOADERS: Record<string, () => Promise<{ default: Pack }>>;
`);
console.log(`${keys.length} paquets de contenu.`);
