// Point d'entrée Node (sans React Native) pour les vérifications.
export { ALL_PACKS, CHAPTERS, EXAMS as EXAMS_LIST, loadPacks } from '../src/data/chapters';
export { PROGRAMME } from '../src/data/programme';
export { SKILLS, generate } from '../src/lib/generators';
export { gradeAll } from '../src/lib/grading';
export { buildDemoState } from '../src/data/simulation';
export { resolveActivity, bilanRef } from '../src/lib/activities';
export { buildPlan, masteryFromBilan } from '../src/lib/plan';
export { plannedReminders } from '../src/lib/reminders-core';
export { translate } from '../src/i18n/translate';
export { hintFor, SKILL_HINTS } from '../src/lib/hints';
export { wordsToNumber, matchChoice, matchTrueFalse } from '../src/lib/voice-core';
export { changes, restore } from '../src/store/persist';
export { EMPTY_STATE } from '../src/store/types';
export { parseNames } from '../src/lib/sessions';
