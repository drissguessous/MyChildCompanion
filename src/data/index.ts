import { CYCLE_LABEL, getLevel, LEVELS, SUBJECTS } from './curriculum';
import type { Chapter, Exam, SubjectId } from './types';
import { CHAPTERS, EXAMS, getChapter, getExam, packOf } from './chapters';
import { levelChapters, PROGRAMME, type ProgrammeOptions } from './programme';

export { CHAPTERS, getChapter, getExam, levelChapters };
export type { ProgrammeOptions };

export const chaptersFor = (levelId: string, subjectId: SubjectId, opts?: ProgrammeOptions) => levelChapters(levelId, subjectId, opts);
/** Examens du niveau ou de la filière ; une filière reprend ceux des matières communes. */
export const examsFor = (levelId: string, subjectId?: SubjectId) => {
  const level = getLevel(levelId);
  return EXAMS.filter((e) => (!subjectId || e.subjectId === subjectId) && level.subjects.includes(e.subjectId)
    && (e.levelId === levelId || (level.from?.[e.subjectId] === e.levelId && !(e.tracks && !e.tracks.includes(levelId)))));
};

// ───────────── Recherche ─────────────

export type SearchKind = 'cours' | 'examen' | 'theme';

export interface SearchItem {
  key: string;
  kind: SearchKind;
  title: string;
  levelId: string;
  subjectId: SubjectId;
  available: boolean;
  chapterId?: string;
  examId?: string;
  haystack: string;
}

export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // accents latins
    .replace(/[ً-ْ]/g, '') // harakat arabes
    .replace(/[\u2066-\u2069]/g, '') // isolation des calculs
    .replace(/[’']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildIndex(): SearchItem[] {
  const items: SearchItem[] = [];
  const linked = new Set<string>();
  for (const level of LEVELS) {
    for (const subjectId of Object.keys(PROGRAMME[level.id] ?? {}) as SubjectId[]) {
      for (const topic of PROGRAMME[level.id][subjectId] ?? []) {
        const ch = topic.chapterId ? getChapter(topic.chapterId) : undefined;
        // Une leçon commune à plusieurs filières n'apparaît qu'une fois, à son niveau d'origine
        if (ch && ch.levelId !== level.id) continue;
        if (ch) linked.add(ch.id);
        items.push({
          key: `${level.id}-${subjectId}-${topic.title}`,
          kind: ch ? 'cours' : 'theme',
          title: topic.title,
          levelId: level.id,
          subjectId,
          available: !!ch,
          chapterId: ch?.id,
          haystack: normalize(
            [topic.title, SUBJECTS[subjectId].name, level.label, level.short, CYCLE_LABEL[level.cycle], ch?.title ?? ''].join(' '),
          ),
        });
      }
    }
  }
  // Chapitres non référencés dans le programme (sécurité)
  for (const ch of CHAPTERS.filter((c) => !linked.has(c.id))) {
    const level = getLevel(ch.levelId);
    items.push({
      key: ch.id, kind: 'cours', title: ch.title, levelId: ch.levelId, subjectId: ch.subjectId, available: true, chapterId: ch.id,
      haystack: normalize([ch.title, SUBJECTS[ch.subjectId].name, level.label, level.short].join(' ')),
    });
  }
  for (const ex of EXAMS) {
    const level = getLevel(ex.levelId);
    items.push({
      key: ex.id, kind: 'examen', title: ex.title, levelId: ex.levelId, subjectId: ex.subjectId, available: true, examId: ex.id,
      haystack: normalize([ex.title, 'examen blanc sujet controle', SUBJECTS[ex.subjectId].name, level.label, level.short, CYCLE_LABEL[level.cycle]].join(' ')),
    });
  }
  return items;
}

export const SEARCH_INDEX = buildIndex();

export interface SearchFilters {
  query: string;
  cycle?: 'primaire' | 'college' | 'lycee';
  levelId?: string;
  subjectId?: SubjectId;
  kind?: SearchKind | 'disponible';
}

/** Texte du cours, une fois son contenu chargé. */
const bodies = new Map<string, string>();
function bodyOf(id: string): string {
  const ch = getChapter(id);
  if (!ch?.lesson.length) return '';
  let s = bodies.get(id);
  if (s === undefined) bodies.set(id, (s = normalize([...ch.objectives, ...ch.lesson.map((b) => ('text' in b ? b.text : b.items.join(' ')))].join(' '))));
  return s;
}

/** Paquets à charger pour chercher aussi dans le texte des cours d'un niveau. */
export const levelPacks = (levelId: string, opts?: ProgrammeOptions) => [...new Set([...levelChapters(levelId, undefined, opts), ...examsFor(levelId)].map(packOf))];

export function search(f: SearchFilters): SearchItem[] {
  const terms = normalize(f.query).split(' ').filter(Boolean);
  const levelOrder = new Map(LEVELS.map((l, i) => [l.id, i]));
  return SEARCH_INDEX.filter((it) => {
    if (f.levelId && it.levelId !== f.levelId && !(getLevel(f.levelId).from?.[it.subjectId] === it.levelId)) return false;
    if (f.cycle && getLevel(it.levelId).cycle !== f.cycle) return false;
    if (f.subjectId && it.subjectId !== f.subjectId) return false;
    if (f.kind === 'disponible' && !it.available) return false;
    if (f.kind && f.kind !== 'disponible' && it.kind !== f.kind) return false;
    return terms.every((t) => it.haystack.includes(t) || (!!it.chapterId && bodyOf(it.chapterId).includes(t)));
  }).sort((a, b) => {
    if (a.available !== b.available) return a.available ? -1 : 1;
    return (levelOrder.get(a.levelId) ?? 0) - (levelOrder.get(b.levelId) ?? 0);
  });
}

export function catalogStats() {
  return {
    chapters: CHAPTERS.length,
    exams: EXAMS.length,
    topics: SEARCH_INDEX.filter((i) => i.kind !== 'examen').length,
    questions: CHAPTERS.reduce((n, c) => n + (c.count ?? 0), 0) + EXAMS.reduce((n, e) => n + (e.count ?? 0), 0),
  };
}

export type { Chapter, Exam };
