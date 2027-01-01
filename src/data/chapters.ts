/**
 * Catalogue des cours et des examens. Seuls les titres sont toujours présents ;
 * le contenu est chargé par paquet (niveau + matière) avec `loadPacks`, puis complète les mêmes objets.
 */
import { INDEX, LOADERS, type Pack } from './packs';
import type { Chapter, Exam } from './types';

export const CHAPTERS: Chapter[] = INDEX.chapters.map(([id, levelId, subjectId, title, lang, count, auto]) => (
  { id, levelId, subjectId, title, lang, count, auto: !!auto, objectives: [], lesson: [], exercises: [] }));
export const EXAMS: Exam[] = INDEX.exams.map((e) => ({ ...e, sections: [] }));

const CH = new Map(CHAPTERS.map((c) => [c.id, c]));
const EX = new Map(EXAMS.map((e) => [e.id, e]));
export const getChapter = (id: string): Chapter | undefined => CH.get(id);
export const getExam = (id: string): Exam | undefined => EX.get(id);

export const packOf = (x: { levelId: string; subjectId: string }) => `${x.levelId}.${x.subjectId}`;
export const ALL_PACKS = Object.keys(LOADERS);
const loaded = new Set<string>();
const pending = new Map<string, Promise<void>>();

export const packsLoaded = (keys: string[]) => keys.every((k) => loaded.has(k) || !LOADERS[k]);

function loadPack(key: string): Promise<void> {
  if (loaded.has(key) || !LOADERS[key]) return Promise.resolve();
  let p = pending.get(key);
  if (!p) {
    p = LOADERS[key]().then((m) => {
      const pack = (m.default ?? m) as Pack;
      for (const c of pack.chapters) Object.assign(CH.get(c.id)!, c);
      for (const e of pack.exams) Object.assign(EX.get(e.id)!, e);
      loaded.add(key);
    }).finally(() => pending.delete(key));
    pending.set(key, p);
  }
  return p;
}

export const loadPacks = (keys: string[]) => Promise.all(keys.map(loadPack)).then(() => undefined);
