import READY from './programme/ready.json';
import type { Level, Subject, SubjectId } from './types';

export const SUBJECTS: Record<SubjectId, Subject> = {
  math: { id: 'math', name: 'Mathématiques', icon: '🔢', color: '#3B82F6' },
  francais: { id: 'francais', name: 'Français', icon: '📖', color: '#8B5CF6' },
  arabe: { id: 'arabe', name: 'اللغة العربية', icon: '✍️', color: '#10B981' },
  anglais: { id: 'anglais', name: 'Anglais', icon: '🇬🇧', color: '#EC4899' },
  eveil: { id: 'eveil', name: 'Éveil scientifique', icon: '🌱', color: '#22C55E' },
  svt: { id: 'svt', name: 'SVT', icon: '🧬', color: '#16A34A' },
  pc: { id: 'pc', name: 'Physique-Chimie', icon: '⚗️', color: '#F59E0B' },
  hg: { id: 'hg', name: 'Histoire-Géographie', icon: '🌍', color: '#0EA5E9' },
  islamique: { id: 'islamique', name: 'Éducation islamique', icon: '🕌', color: '#14B8A6' },
  philo: { id: 'philo', name: 'Philosophie', icon: '💭', color: '#6366F1' },
  amazigh: { id: 'amazigh', name: 'Amazigh', icon: 'ⵣ', color: '#CA8A04' },
  informatique: { id: 'informatique', name: 'Informatique', icon: '💻', color: '#0891B2' },
  techno: { id: 'techno', name: 'Technologie', icon: '🔧', color: '#64748B' },
  famille: { id: 'famille', name: 'Éducation familiale', icon: '🏠', color: '#F97316' },
  arts: { id: 'arts', name: 'Éducation artistique', icon: '🎨', color: '#DB2777' },
  eps: { id: 'eps', name: 'Éducation physique', icon: '🏃', color: '#65A30D' },
  traduction: { id: 'traduction', name: 'Traduction', icon: '🔁', color: '#7C3AED' },
  si: { id: 'si', name: 'Sciences de l’ingénieur', icon: '⚙️', color: '#475569' },
  agro: { id: 'agro', name: 'Sciences végétales et animales', icon: '🌾', color: '#4D7C0F' },
  eco: { id: 'eco', name: 'Économie générale et statistiques', icon: '📈', color: '#2563EB' },
  compta: { id: 'compta', name: 'Comptabilité et mathématiques financières', icon: '🧾', color: '#0D9488' },
  orga: { id: 'orga', name: 'Économie et organisation des entreprises', icon: '🏢', color: '#9333EA' },
  droit: { id: 'droit', name: 'Droit', icon: '⚖️', color: '#B45309' },
  infogestion: { id: 'infogestion', name: 'Informatique de gestion', icon: '🗃️', color: '#0369A1' },
  langue: { id: 'langue', name: 'Sciences de la langue', icon: '🖋️', color: '#047857' },
  adab: { id: 'adab', name: 'Littérature arabe', icon: '📜', color: '#15803D' },
  tafsir: { id: 'tafsir', name: 'Exégèse et hadith', icon: '📗', color: '#0F766E' },
  fiqh: { id: 'fiqh', name: 'Jurisprudence et fondements', icon: '📘', color: '#115E59' },
  faraid: { id: 'faraid', name: 'Successions et calendrier', icon: '🌙', color: '#134E4A' },
  design: { id: 'design', name: 'Design et culture plastique', icon: '✏️', color: '#BE185D' },
};

const PRIMAIRE: SubjectId[] = ['math', 'francais', 'arabe', 'eveil', 'islamique', 'amazigh', 'arts', 'eps'];
const PRIMAIRE_SUP: SubjectId[] = ['math', 'francais', 'arabe', 'eveil', 'hg', 'islamique', 'amazigh', 'arts', 'eps'];
const COLLEGE: SubjectId[] = ['math', 'francais', 'arabe', 'anglais', 'svt', 'pc', 'hg', 'islamique', 'informatique', 'techno', 'famille', 'arts', 'eps'];
const TC_SCI: SubjectId[] = ['math', 'francais', 'arabe', 'anglais', 'svt', 'pc', 'hg', 'philo', 'islamique', 'informatique', 'eps'];
const BAC1_SCI: SubjectId[] = ['math', 'francais', 'arabe', 'anglais', 'svt', 'pc', 'hg', 'philo', 'islamique', 'traduction', 'eps'];
const BAC2_SCI: SubjectId[] = ['math', 'francais', 'arabe', 'anglais', 'svt', 'pc', 'philo', 'islamique', 'traduction', 'eps'];

/** Toutes les matières indiquées sont reprises du niveau `l`. */
const same = (l: string, ...subs: SubjectId[]) => Object.fromEntries(subs.map((x) => [x, l])) as Partial<Record<SubjectId, string>>;
const massar = { system: 'massar' } as const;
const REG = 'Examen régional';
const NAT = 'Examen national';

/** Une filière n'apparaît dans l'application qu'une fois ses matières propres rédigées (voir LEVELS). */
const ALL_LEVELS: Level[] = [
  { ...massar, id: '1AP', cycle: 'primaire', label: '1re année primaire', short: 'CP', gradeScale: 10, subjects: PRIMAIRE },
  { ...massar, id: '2AP', cycle: 'primaire', label: '2e année primaire', short: 'CE1', gradeScale: 10, subjects: PRIMAIRE },
  { ...massar, id: '3AP', cycle: 'primaire', label: '3e année primaire', short: 'CE2', gradeScale: 10, subjects: PRIMAIRE },
  { ...massar, id: '4AP', cycle: 'primaire', label: '4e année primaire', short: 'CM1', gradeScale: 10, subjects: PRIMAIRE_SUP },
  { ...massar, id: '5AP', cycle: 'primaire', label: '5e année primaire', short: 'CM2', gradeScale: 10, subjects: PRIMAIRE_SUP },
  { ...massar, id: '6AP', cycle: 'primaire', label: '6e année primaire', short: '6AP', gradeScale: 10, subjects: PRIMAIRE_SUP, certifyingExam: 'Examen provincial (certificat d’études primaires)' },
  { ...massar, id: '1AC', cycle: 'college', label: '1re année collège', short: '1AC', gradeScale: 20, subjects: COLLEGE },
  { ...massar, id: '2AC', cycle: 'college', label: '2e année collège', short: '2AC', gradeScale: 20, subjects: COLLEGE },
  { ...massar, id: '3AC', cycle: 'college', label: '3e année collège', short: '3AC', gradeScale: 20, subjects: COLLEGE, certifyingExam: REG },

  { ...massar, id: 'TC', cycle: 'lycee', label: 'Tronc commun scientifique', short: 'Sciences', gradeScale: 20, subjects: TC_SCI },
  { ...massar, id: 'TCL', cycle: 'lycee', label: 'Tronc commun lettres et sciences humaines', short: 'Lettres', gradeScale: 20, base: 'TC', subjects: ['arabe', 'francais', 'anglais', 'hg', 'philo', 'islamique', 'math', 'svt', 'informatique', 'eps'], from: same('TC', 'francais', 'anglais', 'hg', 'philo', 'islamique', 'informatique', 'eps') },
  { ...massar, id: 'TCT', cycle: 'lycee', label: 'Tronc commun technologique', short: 'Techno', gradeScale: 20, base: 'TC', subjects: ['math', 'pc', 'si', 'francais', 'arabe', 'anglais', 'hg', 'philo', 'islamique', 'informatique', 'eps'], from: same('TC', 'math', 'pc', 'francais', 'arabe', 'anglais', 'hg', 'philo', 'islamique', 'informatique', 'eps') },
  { ...massar, id: 'TCO', cycle: 'lycee', label: 'Tronc commun enseignement originel', short: 'Originel', gradeScale: 20, base: 'TC', subjects: ['tafsir', 'fiqh', 'langue', 'adab', 'francais', 'anglais', 'hg', 'philo', 'math', 'informatique', 'eps'], from: { ...same('TC', 'francais', 'anglais', 'hg', 'philo', 'informatique', 'eps'), math: 'TCL' } },

  { ...massar, id: '1BAC', cycle: 'lycee', label: '1re année bac (Sciences expérimentales)', short: 'Sc. exp.', gradeScale: 20, subjects: BAC1_SCI, certifyingExam: REG },
  { ...massar, id: '1BACSM', cycle: 'lycee', label: '1re année bac (Sciences mathématiques)', short: 'Sc. maths', gradeScale: 20, base: '1BAC', subjects: BAC1_SCI, from: same('1BAC', 'francais', 'arabe', 'anglais', 'svt', 'pc', 'hg', 'philo', 'islamique', 'traduction', 'eps'), certifyingExam: REG },
  { ...massar, id: '1BACE', cycle: 'lycee', label: '1re année bac (Sciences économiques et gestion)', short: 'Éco-gestion', gradeScale: 20, base: '1BAC', subjects: ['eco', 'compta', 'orga', 'droit', 'infogestion', 'math', 'francais', 'arabe', 'anglais', 'hg', 'philo', 'islamique', 'eps'], from: same('1BAC', 'francais', 'arabe', 'anglais', 'hg', 'philo', 'islamique', 'eps'), certifyingExam: REG },
  { ...massar, id: '1BACL', cycle: 'lycee', label: '1re année bac (Lettres et sciences humaines)', short: 'Lettres', gradeScale: 20, base: '1BAC', subjects: ['arabe', 'francais', 'anglais', 'hg', 'philo', 'islamique', 'math', 'svt', 'eps'], from: same('1BAC', 'francais', 'anglais', 'hg', 'philo', 'islamique', 'eps'), certifyingExam: REG },
  { ...massar, id: '1BACT', cycle: 'lycee', label: '1re année bac (Technologies électriques et mécaniques)', short: 'STE · STM', gradeScale: 20, base: '1BAC', subjects: ['si', 'math', 'pc', 'francais', 'arabe', 'anglais', 'hg', 'philo', 'islamique', 'eps'], from: same('1BAC', 'math', 'pc', 'francais', 'arabe', 'anglais', 'hg', 'philo', 'islamique', 'eps'), certifyingExam: REG },
  { ...massar, id: '1BACA', cycle: 'lycee', label: '1re année bac (Arts appliqués)', short: 'Arts', gradeScale: 20, base: '1BAC', subjects: ['design', 'francais', 'arabe', 'anglais', 'hg', 'philo', 'islamique', 'math', 'eps'], from: { ...same('1BAC', 'francais', 'arabe', 'anglais', 'hg', 'philo', 'islamique', 'eps'), math: '1BACL' }, certifyingExam: REG },
  { ...massar, id: '1BACO', cycle: 'lycee', label: '1re année bac (Enseignement originel)', short: 'Originel', gradeScale: 20, base: '1BAC', subjects: ['tafsir', 'fiqh', 'langue', 'adab', 'faraid', 'francais', 'anglais', 'hg', 'philo', 'math', 'eps'], from: { ...same('1BAC', 'francais', 'anglais', 'hg', 'philo', 'eps'), math: '1BACL' }, certifyingExam: REG },

  { ...massar, id: '2BAC', cycle: 'lycee', label: '2e année bac (Sciences physiques)', short: 'PC', gradeScale: 20, subjects: BAC2_SCI, exclude: { svt: 'option SVT' }, certifyingExam: NAT },
  { ...massar, id: '2BACSVT', cycle: 'lycee', label: '2e année bac (Sciences de la vie et de la Terre)', short: 'SVT', gradeScale: 20, base: '2BAC', subjects: BAC2_SCI, from: same('2BAC', ...BAC2_SCI), exclude: { svt: 'option PC' }, certifyingExam: NAT },
  { ...massar, id: '2BACSMA', cycle: 'lycee', label: '2e année bac (Sciences mathématiques A)', short: 'Maths A', gradeScale: 20, base: '2BAC', subjects: BAC2_SCI, from: same('2BAC', 'francais', 'arabe', 'anglais', 'svt', 'pc', 'philo', 'islamique', 'traduction', 'eps'), exclude: { svt: 'option SVT' }, certifyingExam: NAT },
  { ...massar, id: '2BACSMB', cycle: 'lycee', label: '2e année bac (Sciences mathématiques B)', short: 'Maths B', gradeScale: 20, base: '2BAC', subjects: ['math', 'pc', 'si', 'francais', 'arabe', 'anglais', 'philo', 'islamique', 'traduction', 'eps'], from: { ...same('2BAC', 'francais', 'arabe', 'anglais', 'pc', 'philo', 'islamique', 'traduction', 'eps'), math: '2BACSMA' }, certifyingExam: NAT },
  { ...massar, id: '2BACAG', cycle: 'lycee', label: '2e année bac (Sciences agronomiques)', short: 'Agronomie', gradeScale: 20, base: '2BAC', subjects: ['agro', ...BAC2_SCI], from: same('2BAC', ...BAC2_SCI), exclude: { svt: 'option PC' }, certifyingExam: NAT },
  { ...massar, id: '2BACECO', cycle: 'lycee', label: '2e année bac (Sciences économiques)', short: 'Économie', gradeScale: 20, base: '2BAC', subjects: ['eco', 'compta', 'orga', 'droit', 'infogestion', 'math', 'francais', 'arabe', 'anglais', 'philo', 'islamique', 'eps'], from: same('2BAC', 'francais', 'arabe', 'anglais', 'philo', 'islamique', 'eps'), certifyingExam: NAT },
  { ...massar, id: '2BACSGC', cycle: 'lycee', label: '2e année bac (Sciences de gestion comptable)', short: 'Gestion', gradeScale: 20, base: '2BAC', subjects: ['compta', 'orga', 'eco', 'droit', 'infogestion', 'math', 'francais', 'arabe', 'anglais', 'philo', 'islamique', 'eps'], from: { ...same('2BAC', 'francais', 'arabe', 'anglais', 'philo', 'islamique', 'eps'), ...same('2BACECO', 'eco', 'droit', 'infogestion', 'math') }, certifyingExam: NAT },
  { ...massar, id: '2BACL', cycle: 'lycee', label: '2e année bac (Lettres)', short: 'Lettres', gradeScale: 20, base: '2BAC', subjects: ['arabe', 'anglais', 'hg', 'philo', 'francais', 'islamique', 'math', 'eps'], from: same('2BAC', 'anglais', 'francais', 'islamique', 'eps'), certifyingExam: NAT },
  { ...massar, id: '2BACSH', cycle: 'lycee', label: '2e année bac (Sciences humaines)', short: 'Sc. humaines', gradeScale: 20, base: '2BAC', subjects: ['hg', 'philo', 'arabe', 'anglais', 'francais', 'islamique', 'math', 'eps'], from: { ...same('2BAC', 'anglais', 'francais', 'islamique', 'eps'), ...same('2BACL', 'hg', 'philo', 'arabe', 'math') }, certifyingExam: NAT },
  { ...massar, id: '2BACSTE', cycle: 'lycee', label: '2e année bac (Technologies électriques)', short: 'STE', gradeScale: 20, base: '2BAC', subjects: ['si', 'math', 'pc', 'francais', 'arabe', 'anglais', 'philo', 'islamique', 'eps'], from: same('2BAC', 'math', 'pc', 'francais', 'arabe', 'anglais', 'philo', 'islamique', 'eps'), certifyingExam: NAT },
  { ...massar, id: '2BACSTM', cycle: 'lycee', label: '2e année bac (Technologies mécaniques)', short: 'STM', gradeScale: 20, base: '2BAC', subjects: ['si', 'math', 'pc', 'francais', 'arabe', 'anglais', 'philo', 'islamique', 'eps'], from: same('2BAC', 'math', 'pc', 'francais', 'arabe', 'anglais', 'philo', 'islamique', 'eps'), certifyingExam: NAT },
  { ...massar, id: '2BACA', cycle: 'lycee', label: '2e année bac (Arts appliqués)', short: 'Arts', gradeScale: 20, base: '2BAC', subjects: ['design', 'francais', 'arabe', 'anglais', 'philo', 'islamique', 'math', 'eps'], from: { ...same('2BAC', 'francais', 'arabe', 'anglais', 'philo', 'islamique', 'eps'), math: '2BACL' }, certifyingExam: NAT },
  { ...massar, id: '2BACLA', cycle: 'lycee', label: '2e année bac (Langue arabe, originel)', short: 'Langue arabe', gradeScale: 20, base: '2BAC', subjects: ['langue', 'adab', 'tafsir', 'francais', 'anglais', 'hg', 'philo', 'math', 'eps'], from: { ...same('2BAC', 'francais', 'anglais', 'philo', 'eps'), ...same('2BACL', 'hg', 'math') }, certifyingExam: NAT },
  { ...massar, id: '2BACCH', cycle: 'lycee', label: '2e année bac (Sciences charaïques)', short: 'Charaïques', gradeScale: 20, base: '2BAC', subjects: ['tafsir', 'fiqh', 'adab', 'langue', 'faraid', 'francais', 'anglais', 'hg', 'philo', 'math', 'eps'], from: { ...same('2BAC', 'francais', 'anglais', 'philo', 'eps'), ...same('2BACL', 'hg', 'math'), ...same('2BACLA', 'adab', 'langue') }, certifyingExam: NAT },
];

/** Filières ouvertes dans l'application : niveaux de base, puis filières listées dans programme/ready.json. */
export const LEVELS: Level[] = ALL_LEVELS.filter((l) => !l.base || (READY as string[]).includes(l.id));

export const CYCLE_LABEL = { primaire: 'Primaire', college: 'Collège', lycee: 'Lycée' } as const;

export function getLevel(id: string): Level {
  return ALL_LEVELS.find((l) => l.id === id) ?? ALL_LEVELS[0];
}

export const baseLevel = (id: string) => getLevel(id).base ?? id;
export const BASE_LEVEL_IDS = ALL_LEVELS.filter((l) => !l.base).map((l) => l.id);
export const ALL_LEVEL_IDS = ALL_LEVELS.map((l) => l.id);
