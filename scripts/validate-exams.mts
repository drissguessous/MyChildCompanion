/** Valide un lot d'examens blancs : npx tsx scripts/validate-exams.mts src/data/content/gen-x-….ts */
import { resolve } from 'node:path';
import { getLevel } from '../src/data/curriculum.ts';
import type { Exam, Question } from '../src/data/types.ts';
import { gradeAll } from '../src/lib/grading.ts';
const exams = Object.values(await import(resolve(process.argv[2]))).filter(Array.isArray).flat() as Exam[];
const errs: string[] = [];
const right = (q: Question) => (q.type === 'qcm' || q.type === 'tf' ? q.answer : q.type === 'number' ? String(q.answer).replace('.', ',') : q.type === 'text' ? q.accept[0] : 'x');
for (const e of exams) {
  const fail = (m: string) => errs.push(`${e.id}: ${m}`);
  const qs = e.sections.flatMap((s) => s.questions);
  const scale = getLevel(e.levelId).gradeScale;
  const total = qs.reduce((n, q) => n + (q.points ?? 1), 0);
  if (Math.abs(total - scale) > 0.001) fail(`barème ${total}, attendu ${scale}`);
  if (qs.length < 8) fail('moins de 8 questions');
  if (new Set(qs.map((q) => q.id)).size !== qs.length) fail('id de question en double');
  if (!getLevel(e.levelId).subjects.includes(e.subjectId)) fail('matière absente du niveau');
  for (const q of qs) {
    if (!q.prompt || !q.explanation) fail(`${q.id} incomplet`);
    if (q.type === 'qcm' && !(q.answer >= 0 && q.answer < q.choices.length)) fail(`${q.id} QCM invalide`);
    if (q.type === 'open' && !q.modelAnswer) fail(`${q.id} corrigé manquant`);
  }
  const g = gradeAll(qs, Object.fromEntries(qs.map((q) => [q.id, right(q)])));
  if (g.autoEarned !== g.autoTotal) fail('corrigé incohérent');
}
if (!exams.length) errs.push('aucun examen');
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(`✓ ${exams.length} examens valides.`);
