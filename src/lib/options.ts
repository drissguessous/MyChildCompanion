import { hasArabicSciences, hasPioneer, type ProgrammeOptions } from '../data/programme';
import type { Child } from '../store/types';

/** Réglages de programme d'un enfant : langue des sciences et répartition des écoles pionnières. */
export const optionsOf = (c: Child): ProgrammeOptions => ({
  lang: c.scienceLang === 'ar' && hasArabicSciences(c.levelId) ? 'ar' : 'fr',
  pioneer: !!c.pioneer && hasPioneer(c.levelId),
});
