/**
 * Résolution des activités (exercices de cours, examens, entraînement généré, bilan)
 * en une liste de questions, à partir de leur identifiant. Permet de recalculer
 * un corrigé à tout moment sans stocker les questions générées.
 */
import { chaptersFor, getChapter, getExam, levelChapters, type ProgrammeOptions } from '../data';
import { packOf } from '../data/chapters';
import { BASE_LEVEL_IDS, getLevel } from '../data/curriculum';
import type { Chapter, ExamSection, Lang, Question, SubjectId } from '../data/types';
import { generate, getSkill, rng, skillsFor } from './generators';

export type ActivityKind = 'exercice' | 'examen' | 'entrainement' | 'bilan';

export interface Activity {
  kind: ActivityKind;
  refId: string;
  title: string;
  levelId: string;
  subjectId?: SubjectId;
  lang: Lang;
  sections: ExamSection[];
  questions: Question[];
  durationMin?: number;
}

const LEVEL_ORDER = BASE_LEVEL_IDS;
export const UNIT_SEP = '::';

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** refId d'un entraînement : `${skillId}:${seed}:${levelId}` */
export const practiceRef = (skillId: string, levelId: string, seed = Date.now() % 1_000_000) => `${skillId}:${seed}:${levelId}`;
/** refId d'un bilan : `bilan:${levelId}:${seed}[:options]` (options : `ar`, `p`) */
export const bilanRef = (levelId: string, seed = Date.now() % 1_000_000, opts: ProgrammeOptions = {}) =>
  `bilan:${levelId}:${seed}${opts.lang === 'ar' || opts.pioneer ? `:${opts.lang === 'ar' ? 'ar' : ''}${opts.pioneer ? 'p' : ''}` : ''}`;

/** Nombre de questions de cours d'un bilan, réparties entre les matières (environ 30 minutes). */
const BILAN_COURSE_QUESTIONS = 20;

/** Cours retenus pour un bilan : se calcule sans leur contenu. */
function bilanChapters(levelId: string, seed: number, opts: ProgrammeOptions): Chapter[] {
  const r = rng(seed + 17);
  // Un cours tiré au hasard par matière, à tour de rôle, avec deux questions par cours
  const pools = getLevel(levelId).subjects
    .map((s) => levelChapters(levelId, s, opts).filter((c) => c.auto))
    .filter((p) => p.length);
  const picked: Chapter[] = [];
  while (picked.length < BILAN_COURSE_QUESTIONS / 2 && pools.some((p) => p.length))
    for (const p of pools) if (p.length && picked.length < BILAN_COURSE_QUESTIONS / 2) picked.push(p.splice(Math.floor(r() * p.length), 1)[0]);
  return picked;
}

export function bilanQuestions(levelId: string, seed: number, opts: ProgrammeOptions = {}): ExamSection[] {
  const { current, review } = skillsFor(levelId, LEVEL_ORDER);
  const fromCourses: Question[] = bilanChapters(levelId, seed, opts).flatMap((c) =>
    c.exercises.filter((q) => q.type !== 'open').slice(0, 2).map((q) => ({ ...q, id: `${c.id}${UNIT_SEP}${q.id}` })),
  );
  const fromSkills = (skills: typeof current, n: number): Question[] =>
    skills.slice(0, 4).flatMap((s) => generate(s.id, seed + hash(s.id), n).map((q) => ({ ...q, id: `${s.id}${UNIT_SEP}${q.id}` })));
  const sections: ExamSection[] = [];
  if (fromCourses.length) sections.push({ title: 'Les cours de ton année', questions: fromCourses });
  const cur = fromSkills(current, 2);
  if (cur.length) sections.push({ title: 'Automatismes de ton année', questions: cur });
  const rev = fromSkills(review, 2);
  if (rev.length) sections.push({ title: 'Les bases des années précédentes', questions: rev });
  return sections;
}

export function unitOf(questionId: string): string {
  return questionId.split(UNIT_SEP)[0];
}

export function unitTitle(unit: string): string {
  return getChapter(unit)?.title ?? getSkill(unit)?.title ?? unit;
}

function parseBilan(refId: string): [string, number, ProgrammeOptions] {
  const [, levelId, seedStr, o = ''] = refId.split(':');
  return [levelId, Number(seedStr) || 1, { lang: o.startsWith('ar') ? 'ar' : 'fr', pioneer: o.endsWith('p') }];
}

/** Paquets de contenu nécessaires avant d'ouvrir une activité. */
export function packsForActivity(kind: ActivityKind, refId: string): string[] {
  if (kind === 'entrainement') return [];
  if (kind === 'bilan') return [...new Set(bilanChapters(...parseBilan(refId)).map(packOf))];
  const x = kind === 'exercice' ? getChapter(refId) : getExam(refId);
  if (!x) return [];
  // l'aide d'un examen s'appuie sur le premier cours de la matière
  const first = kind === 'examen' ? chaptersFor(x.levelId, x.subjectId)[0] : undefined;
  return [...new Set([packOf(x), ...(first ? [packOf(first)] : [])])];
}

export function resolveActivity(kind: ActivityKind, refId: string): Activity | undefined {
  if (kind === 'exercice') {
    const c = getChapter(refId);
    if (!c) return undefined;
    return { kind, refId, title: c.title, levelId: c.levelId, subjectId: c.subjectId, lang: c.lang, sections: [{ title: '', questions: c.exercises }], questions: c.exercises };
  }
  if (kind === 'examen') {
    const e = getExam(refId);
    if (!e) return undefined;
    return { kind, refId, title: e.title, levelId: e.levelId, subjectId: e.subjectId, lang: e.lang, sections: e.sections, questions: e.sections.flatMap((s) => s.questions), durationMin: e.durationMin };
  }
  if (kind === 'entrainement') {
    const [skillId, seedStr, levelId] = refId.split(':');
    const skill = getSkill(skillId);
    if (!skill) return undefined;
    const questions = generate(skillId, Number(seedStr) || 1, 8);
    return { kind, refId, title: skill.title, levelId: levelId ?? skill.levels[0], subjectId: skill.subjectId, lang: 'fr', sections: [{ title: '', questions }], questions };
  }
  const [levelId, seed, opts] = parseBilan(refId);
  const sections = bilanQuestions(levelId, seed, opts);
  return { kind, refId, title: 'Bilan de positionnement', levelId, lang: 'fr', sections, questions: sections.flatMap((s) => s.questions), durationMin: 30 };
}
