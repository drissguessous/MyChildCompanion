/** Généré par scripts/wire-generated.mjs : ne pas modifier à la main. */
import { GEN_X_1BAC_REGIONAL } from './content/gen-x-1bac-regional';
import { GEN_X_3AC_LOCAL } from './content/gen-x-3ac-local';
import { GEN_X_3AC_REGIONAL } from './content/gen-x-3ac-regional';
import type { Exam } from './types';

export const GENERATED_EXAMS: Exam[] = [...GEN_X_1BAC_REGIONAL, ...GEN_X_3AC_LOCAL, ...GEN_X_3AC_REGIONAL];
