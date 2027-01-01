/**
 * Catalogue des cours et des examens. Seuls les titres sont toujours présents ;
 * le contenu est chargé par paquet (niveau + matière) avec `loadPacks`, puis complète les mêmes objets.
 */
import { INDEX } from './packs';
import { readPack } from './source';
import type { Chapter, Exam } from './types';

export const CHAPTERS: Chapter[] = INDEX.chapters.map(([id, levelId, subjectId, title, lang, count, auto]) => (
  { id, levelId, subjectId, title, lang, count, auto: !!auto, objectives: [], lesson: [], exercises: [] }));
export const EXAMS: Exam[] = INDEX.exams.map((e) => ({ ...e, sections: [] }));

const CH = new Map(CHAPTERS.map((c) => [c.id, c]));
const EX = new Map(EXAMS.map((e) => [e.id, e]));
export const getChapter = (id: string): Chapter | undefined => CH.get(id);
export const getExam = (id: string): Exam | undefined => EX.get(id);

export const packOf = (x: { levelId: string; subjectId: string }) => `${x.levelId}.${x.subjectId}`;
export const ALL_PACKS = Object.keys(INDEX.packs);
export const packSize = (key: string) => INDEX.packs[key]?.[1] ?? 0;
export const packVersion = (key: string) => INDEX.packs[key]?.[0];
const loaded = new Set<string>();
const pending = new Map<string, Promise<void>>();

export const packsLoaded = (keys: string[]) => keys.every((k) => loaded.has(k) || !INDEX.packs[k]);

function loadPack(key: string): Promise<void> {
  if (loaded.has(key) || !INDEX.packs[key]) return Promise.resolve();
  let p = pending.get(key);
  if (!p) {
    p = readPack(key, INDEX.packs[key][0]).then((pack) => {
      // le paquet peut être plus récent que l'application : ce qu'elle ne connaît pas est ignoré
      for (const c of pack.chapters) { const x = CH.get(c.id); if (x) Object.assign(x, c); }
      for (const e of pack.exams) { const x = EX.get(e.id); if (x) Object.assign(x, e); }
      loaded.add(key);
    }).finally(() => pending.delete(key));
    pending.set(key, p);
  }
  return p;
}

/** À appeler quand un paquet est retiré de l'appareil. */
export const forgetPack = (key: string) => { loaded.delete(key); };

export const loadPacks = (keys: string[]) => Promise.all(keys.map(loadPack)).then(() => undefined);
