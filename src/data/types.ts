export type SchoolSystem = 'massar'; // V2 : 'mission-fr' | 'american' | 'british'
export type Cycle = 'primaire' | 'college' | 'lycee';
export type Lang = 'fr' | 'ar' | 'en';

export type SubjectId =
  | 'math'
  | 'francais'
  | 'arabe'
  | 'anglais'
  | 'eveil'
  | 'svt'
  | 'pc'
  | 'hg'
  | 'islamique'
  | 'philo'
  | 'amazigh'
  | 'informatique'
  | 'techno'
  | 'famille'
  | 'arts'
  | 'eps'
  | 'traduction'
  | 'si'
  | 'agro'
  | 'eco'
  | 'compta'
  | 'orga'
  | 'droit'
  | 'infogestion'
  | 'langue'
  | 'adab'
  | 'tafsir'
  | 'fiqh'
  | 'faraid'
  | 'design';

export interface Subject {
  id: SubjectId;
  name: string;
  icon: string;
  color: string;
}

export interface Level {
  id: string; // '1AP' … '2BAC'
  system: SchoolSystem;
  cycle: Cycle;
  label: string;
  short: string;
  gradeScale: 10 | 20;
  subjects: SubjectId[];
  certifyingExam?: string;
  /** Filière : niveau général de référence (automatismes, rappels des années précédentes). */
  base?: string;
  /** Matières dont le programme est celui d'un autre niveau ou d'une autre filière. */
  from?: Partial<Record<SubjectId, string>>;
  /** Unités d'une matière réservées à une autre option (texte recherché dans le nom de l'unité ou de la leçon). */
  exclude?: Partial<Record<SubjectId, string>>;
}

export type Block =
  | { type: 'h'; text: string }
  | { type: 'p'; text: string }
  | { type: 'rule'; text: string } // encadré « à retenir »
  | { type: 'example'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'tip'; text: string }; // astuce bienveillante

interface QBase {
  id: string;
  prompt: string;
  points?: number; // 1 par défaut
  explanation: string; // corrigé détaillé (accès parent)
}

export type Question =
  | (QBase & { type: 'qcm'; choices: string[]; answer: number })
  | (QBase & { type: 'tf'; answer: boolean })
  | (QBase & { type: 'number'; answer: number; tolerance?: number; unit?: string })
  | (QBase & { type: 'text'; accept: string[] })
  | (QBase & { type: 'open'; modelAnswer: string });

export interface Chapter {
  id: string;
  levelId: string;
  subjectId: SubjectId;
  title: string;
  lang: Lang;
  objectives: string[];
  lesson: Block[];
  exercises: Question[];
  /** Nombre d'exercices, connu avant le chargement du contenu. */
  count?: number;
  /** Au moins un exercice corrigé automatiquement. */
  auto?: boolean;
}

export interface ExamSection {
  title: string;
  questions: Question[];
}

export interface Exam {
  id: string;
  levelId: string;
  subjectId: SubjectId;
  title: string;
  lang: Lang;
  durationMin: number;
  kind: 'controle' | 'examen-blanc';
  instructions: string;
  /** Si présent : seules filières concernées par ce sujet. */
  tracks?: string[];
  sections: ExamSection[];
  count?: number;
}
