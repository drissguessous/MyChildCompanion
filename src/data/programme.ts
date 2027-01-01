/**
 * Programme national (unités et leçons dans l'ordre), par niveau et par filière.
 * Sources : official.json, puis les fichiers de programme/ qui le complètent ou le remplacent.
 * Une filière reprend les matières communes d'un autre niveau (`from` dans curriculum.ts).
 */
import { CHAPTERS, getChapter } from './chapters';
import { LEVELS } from './curriculum';
import OFFICIAL from './official.json';
import { EXTENSIONS } from './programme/index';
import type { Chapter, SubjectId } from './types';

export interface Topic {
  title: string;
  unit: string;
  chapterId?: string;
}

/** Réglages du profil qui changent le programme affiché. */
export interface ProgrammeOptions {
  /** Langue des maths et des sciences. */
  lang?: 'fr' | 'ar';
  /** École pionnière : répartition annuelle propre à ces écoles, quand elle existe. */
  pioneer?: boolean;
}

interface RawLesson { t: string; f?: string; c?: string; id?: string }
interface RawSubject { conf: string; units: { u: string; l: RawLesson[] }[] }
type Raw = Record<string, Partial<Record<SubjectId, RawSubject>>>;
interface FullTopic { ar: string; fr?: string; unit: string; id?: string; idAr?: string; raw: string }

const PIONEER = '@P';
const FR_SUBJECTS = new Set<SubjectId>(['math', 'pc', 'svt', 'eveil', 'informatique', 'techno', 'si', 'agro', 'eco', 'compta', 'orga', 'droit', 'infogestion', 'design']);

const RAW: Raw = {};
for (const src of [OFFICIAL as unknown as Raw, ...(EXTENSIONS as Raw[])])
  for (const [lvl, subs] of Object.entries(src)) RAW[lvl] = { ...RAW[lvl], ...subs };

const used = new Set<string>();
const build = (lvl: string, sub: SubjectId): FullTopic[] =>
  (RAW[lvl]?.[sub]?.units ?? []).flatMap((u) => u.l.map((l) => {
    // le cours propre à la leçon passe avant un cours plus général
    const id = [l.id, l.c].find((x) => x && getChapter(x));
    const idAr = id && getChapter(`${id}-ar`) ? `${id}-ar` : undefined;
    if (id) used.add(id);
    if (idAr) used.add(idAr);
    return { ar: l.t, fr: l.f, unit: u.u, id, idAr, raw: `${u.u} ${l.t} ${l.f ?? ''}` };
  }));

const BASE: Record<string, Partial<Record<SubjectId, FullTopic[]>>> = {};
for (const [lvl, subs] of Object.entries(RAW)) for (const sub of Object.keys(subs) as SubjectId[]) (BASE[lvl] ??= {})[sub] = build(lvl, sub);
for (const c of CHAPTERS) {
  if (used.has(c.id) || c.id.endsWith('-ar')) continue;
  const idAr = getChapter(`${c.id}-ar`) ? `${c.id}-ar` : undefined;
  ((BASE[c.levelId] ??= {})[c.subjectId] ??= []).push({ ar: c.title, fr: c.title, unit: 'Compléments', id: c.id, idAr, raw: c.title });
}

function full(levelId: string, sub: SubjectId, pioneer?: boolean): FullTopic[] {
  const level = LEVELS.find((l) => l.id === levelId);
  const source = level?.from?.[sub] ?? levelId;
  const list = (pioneer && BASE[source + PIONEER]?.[sub]) || BASE[source]?.[sub] || [];
  const out = level?.exclude?.[sub];
  return out ? list.filter((t) => !t.raw.includes(out) || /options? SVT et PC/.test(t.raw)) : list;
}

export function topicsFor(levelId: string, sub: SubjectId, opts: ProgrammeOptions = {}): Topic[] {
  // Une leçon n'apparaît qu'une fois son cours prêt
  return full(levelId, sub, opts.pioneer).filter((t) => t.id).map((t) => {
    const chapterId = opts.lang === 'ar' && t.idAr ? t.idAr : t.id;
    const ch = chapterId ? getChapter(chapterId) : undefined;
    const arabic = ch ? ch.lang === 'ar' : !FR_SUBJECTS.has(sub);
    return { title: arabic ? t.ar : FR_SUBJECTS.has(sub) ? (t.fr ?? ch?.title ?? t.ar) : t.ar, unit: t.unit, chapterId };
  });
}

/** Cours d'un niveau ou d'une filière, sans doublon, dans la langue choisie. */
export function levelChapters(levelId: string, sub?: SubjectId, opts: ProgrammeOptions = {}): Chapter[] {
  const level = LEVELS.find((l) => l.id === levelId);
  if (!level) return [];
  const ids = new Set((sub ? [sub] : level.subjects).flatMap((s) => topicsFor(levelId, s, opts).map((t) => t.chapterId)));
  return [...ids].flatMap((id) => (id ? [getChapter(id)!] : []));
}

export const hasPioneer = (levelId: string) => !!BASE[levelId + PIONEER];
export const hasArabicSciences = (levelId: string) => {
  const level = LEVELS.find((l) => l.id === levelId);
  return !!level?.subjects.some((s) => full(levelId, s).some((t) => t.idAr));
};

type Programme = Record<string, Partial<Record<SubjectId, Topic[]>>>;
export const PROGRAMME: Programme = Object.fromEntries(LEVELS.map((l) => [l.id, Object.fromEntries(l.subjects.map((s) => [s, topicsFor(l.id, s)]).filter(([, t]) => t.length))]));

/** Programme établi sur peu de sources concordantes : à signaler à l'élève. */
export function isIndicative(levelId: string, sub: SubjectId, pioneer?: boolean): boolean {
  const source = LEVELS.find((l) => l.id === levelId)?.from?.[sub] ?? levelId;
  return ((pioneer && RAW[source + PIONEER]?.[sub]) || RAW[source]?.[sub])?.conf === 'low';
}
