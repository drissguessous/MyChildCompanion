/**
 * Prépare les lots de rédaction détaillée : npx tsx scripts/make-batches.mts <dossier> <niveau|*> <matière|*> [ar]
 * Pour chaque leçon du programme (et chaque complément) sans cours détaillé, écrit le lot dans content-manifest-detail.json
 * et l'ancienne version des cours dans <dossier>/old/. Avec `ar` : version arabe (identifiant suffixé -ar).
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ALL_CHAPTERS as CHAPTERS } from '../src/data/content/all.ts';
const getChapter = (id: string) => CHAPTERS.find((c) => c.id === id);
import { ALL_LEVEL_IDS, getLevel, SUBJECTS } from '../src/data/curriculum.ts';

const [out, lvlArg, subArg, ar] = process.argv.slice(2);
const root = new URL('..', import.meta.url).pathname;
const read = (f: string) => JSON.parse(readFileSync(join(root, f), 'utf8'));
const manPath = 'scripts/content-manifest-detail.json';
const man: Record<string, any[]> = existsSync(join(root, manPath)) ? read(manPath) : {};
const planned = new Set(Object.values(man).flat().map((x) => x.id));
const RAW: any = {};
const pdir = 'src/data/programme/';
for (const src of [read('src/data/official.json'), ...readdirSync(join(root, pdir)).filter((f) => f.endsWith('.json') && f !== 'ready.json').sort().map((f) => read(pdir + f))])
  for (const [l, s] of Object.entries(src) as any) RAW[l] = { ...RAW[l], ...s };

const ARABIC = new Set(['arabe', 'islamique', 'hg', 'philo', 'famille', 'arts', 'eps', 'langue', 'adab', 'tafsir', 'fiqh', 'faraid']);
const langOf = (sub: string) => (ar || ARABIC.has(sub) ? 'ar' : sub === 'anglais' ? 'en' : sub === 'amazigh' ? 'zgh' : 'fr');
const size = (lvl: string, sub: string) => (['eps', 'arts'].includes(sub) ? 16 : /^[1-6]AP/.test(lvl) ? 11 : /AC$/.test(lvl) ? 9 : 7);
mkdirSync(join(out, 'old'), { recursive: true });
const made: string[] = [];
for (const lvl of lvlArg === '*' ? ALL_LEVEL_IDS : lvlArg.split(',')) {
  for (const sub of subArg === '*' ? Object.keys(SUBJECTS) : subArg.split(',')) {
    const items = new Map<string, any>();
    for (const key of [lvl, `${lvl}@P`]) for (const u of RAW[key]?.[sub]?.units ?? []) for (const l of u.l) {
      const id = l.id ?? l.c; if (!id || items.has(id)) continue;
      items.set(id, { id, unit: u.u, topic: l.t, topicFr: l.f ?? null });
    }
    // Leçon reliée jusqu'ici à un cours général : elle garde l'identifiant de ce cours
    for (const c of CHAPTERS) if (c.levelId === lvl && c.subjectId === sub && !items.has(c.id) && !c.id.endsWith('-ar')) items.set(c.id, { id: c.id, unit: 'Compléments', topic: c.title, topicFr: null });
    const todo = [...items.values()].map((x) => ({ ...x, baseId: x.id, id: ar ? `${x.id}-ar` : x.id, levelId: lvl, subjectId: sub, lang: langOf(sub) })).filter((x) => !planned.has(x.id));
    const n = size(lvl, sub); const parts = Math.ceil(todo.length / n);
    let k = 1; const name = () => `d-${lvl}-${sub}${ar ? '-ar' : ''}-${k}`.toLowerCase();
    for (let i = 0; i < parts; i++) {
      while (man[name()]) k++;
      const g = name();
      man[g] = todo.slice(Math.round((i * todo.length) / parts), Math.round(((i + 1) * todo.length) / parts)).map(({ baseId, ...x }) => x);
      writeFileSync(join(out, 'old', `${g}.json`), JSON.stringify(todo.slice(Math.round((i * todo.length) / parts), Math.round(((i + 1) * todo.length) / parts)).map((x) => getChapter(x.baseId)).filter(Boolean), null, 1));
      made.push(`${g} ${man[g].length}`);
    }
  }
}
writeFileSync(join(root, manPath), JSON.stringify(man, null, 1));
console.log(made.join('\n'), `\n${made.length} lots, ${Object.values(man).flat().length} cours au total`);
