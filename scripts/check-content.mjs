// Vérifie la cohérence du contenu et la logique (correction, générateurs, plan, démo).
// Exécuté avec tsx : npx tsx scripts/check-content.mjs
import { changes, restore, EMPTY_STATE, parseNames, ALL_PACKS, loadPacks, hintFor, SKILL_HINTS, wordsToNumber, matchChoice, matchTrueFalse, CHAPTERS, EXAMS_LIST, PROGRAMME, SKILLS, generate, gradeAll, buildDemoState, resolveActivity, buildPlan, masteryFromBilan, bilanRef, plannedReminders, translate } from './check-entry.ts';

await loadPacks(ALL_PACKS);
let errors = 0;
const fail = (m) => { console.error('✗ ' + m); errors++; };
const right = (q) => q.type === 'qcm' || q.type === 'tf' ? q.answer : q.type === 'number' ? String(q.answer).replace('.', ',') : q.type === 'text' ? q.accept[0] : 'x';

const ids = new Set();
for (const c of CHAPTERS) if (!c.lesson.length || !c.exercises.length || c.exercises.length !== c.count) fail(`${c.id}: contenu non chargé`);
for (const c of CHAPTERS) {
  if (ids.has(c.id)) fail(`chapitre en double ${c.id}`); ids.add(c.id);
  const qids = new Set();
  for (const q of c.exercises) {
    if (qids.has(q.id)) fail(`${c.id}: question en double ${q.id}`); qids.add(q.id);
    if (q.type === 'qcm' && (q.answer < 0 || q.answer >= q.choices.length)) fail(`${c.id}/${q.id}: réponse QCM hors limites`);
  }
  const g = gradeAll(c.exercises, Object.fromEntries(c.exercises.map((q) => [q.id, right(q)])));
  if (g.autoEarned !== g.autoTotal) fail(`${c.id}: les bonnes réponses ne donnent pas la note maximale`);
}
for (const e of EXAMS_LIST) {
  const qs = e.sections.flatMap((s) => s.questions);
  const g = gradeAll(qs, Object.fromEntries(qs.map((q) => [q.id, right(q)])));
  if (g.autoEarned !== g.autoTotal) fail(`${e.id}: correction incohérente`);
}
for (const [lvl, subjects] of Object.entries(PROGRAMME))
  for (const topics of Object.values(subjects))
    for (const t of topics) if (t.chapterId && !CHAPTERS.some((c) => c.id === t.chapterId)) fail(`${lvl}: thème relié à un chapitre absent ${t.chapterId}`);
for (const s of SKILLS) for (let seed = 1; seed < 40; seed++) {
  const qs = generate(s.id, seed, 8);
  if (qs.length < 4) fail(`${s.id}: trop peu de questions générées`);
  const g = gradeAll(qs, Object.fromEntries(qs.map((q) => [q.id, right(q)])));
  if (g.autoEarned !== g.autoTotal) fail(`${s.id} (graine ${seed}): réponse générée mal corrigée — ${qs.map((q) => q.prompt).join(' | ')}`);
}
for (const lvl of Object.keys(PROGRAMME)) {
  const act = resolveActivity('bilan', bilanRef(lvl, 7));
  if (act && act.questions.length > 45) fail(`${lvl}: bilan trop long (${act.questions.length})`);
  if (!act || act.questions.length < 4) fail(`${lvl}: bilan trop court (${act?.questions.length ?? 0})`);
  const ans = Object.fromEntries(act.questions.map((q, i) => [q.id, i % 2 ? right(q) : '']));
  const plan = buildPlan('x', lvl, masteryFromBilan(act.refId, ans));
  if (!plan.days.some((d) => d.tasks.length)) fail(`${lvl}: plan vide`);
}
const demo = buildDemoState(undefined);
if (demo.children.length !== 3 || !Object.keys(demo.plans).length) fail('démo incomplète');
if (demo.attempts.length > 400) fail('démo trop lourde');
for (const a of demo.attempts) if (!resolveActivity(a.kind, a.refId)) fail(`démo : activité introuvable ${a.kind} ${a.refId}`);
const rem = plannedReminders(demo);
if (!rem.length) fail('aucun rappel planifié pour la démo');
if (translate('ar', 'Commencer') === 'Commencer') fail('traduction arabe absente');
for (const s of SKILLS) if (!SKILL_HINTS[s.id]) fail(`explication manquante pour ${s.id}`);
for (const c of CHAPTERS) { const act = resolveActivity('exercice', c.id); for (const q of c.exercises) { const h = hintFor(q, act); if (!h.tip || (!h.rules.length && !h.method)) fail(`${c.id}/${q.id}: explication vide`); } }
const nums = { 'vingt-quatre': '24', 'moins trois': '-3', 'deux virgule cinq': '2,5', 'quatre-vingt-dix': '90', 'cent vingt': '120', '42': '42', 'اثنا عشر': undefined, 'ثلاثة': '3' };
for (const [k, v] of Object.entries(nums)) if (v !== undefined && wordsToNumber(k) !== v) fail(`dictée nombre « ${k} » → ${wordsToNumber(k)} (attendu ${v})`);
if (matchChoice('réponse B', ['x', 'y', 'z']) !== 1 || matchChoice('la troisième', ['x', 'y', 'z']) !== 2) fail('dictée QCM');
if (matchTrueFalse('c’est vrai') !== true || matchTrueFalse('faux') !== false) fail('dictée vrai/faux');

// Centre : sessions, enregistrement par fiche élève
const centre = buildDemoState(undefined, true);
if (centre.children.length < 15 || !centre.sessions.length || !centre.center) fail('démo du centre incomplète');
const base = new Map();
const write = (a, b) => { const l = changes(a, b); for (const [k, v] of l) v === null ? base.delete(k) : base.set(k, v); return l.length; };
const same = async (s) => { const r = await restore(EMPTY_STATE, async (k) => base.get(k) ?? null); const n = (x) => JSON.stringify(['children', 'attempts', 'moods', 'sessions', 'plans', 'stars', 'drafts', 'readLessons', 'center'].map((f) => Array.isArray(x[f]) ? x[f].map((y) => JSON.stringify(y)).sort() : Object.entries(x[f] ?? {}).sort())); return n(r) === n({ drafts: {}, ...s }); };
write(undefined, centre);
if (!(await same(centre))) fail('enregistrement : état non restitué');
const c1 = { ...centre, attempts: [...centre.attempts, { ...centre.attempts[0], id: 'neuf' }] };
if (write(centre, c1) !== 1 || !(await same(c1))) fail('enregistrement : une activité doit réécrire une seule fiche');
const gone = c1.children[1].id, keep = (l) => l.filter((x) => x.childId !== gone), drop = (o) => Object.fromEntries(Object.entries(o).filter(([k]) => k !== gone));
const c2 = { ...c1, children: c1.children.filter((c) => c.id !== gone), attempts: keep(c1.attempts), moods: keep(c1.moods), sessions: keep(c1.sessions), plans: drop(c1.plans), stars: drop(c1.stars), readLessons: drop(c1.readLessons) };
write(c1, c2);
if (base.has(`eleve:${gone}`) || !(await same(c2))) fail('enregistrement : suppression d’un élève');
if (parseNames('1. Aya\n- Omar\n\nAya\n').join() !== 'Aya,Omar') fail('liste de noms');

if (errors) { console.error(`\n${errors} erreur(s).`); process.exit(1); }
console.log(`✓ Contenu et logique vérifiés : ${CHAPTERS.length} cours, ${EXAMS_LIST.length} examens, ${SKILLS.length} générateurs × 39 graines, bilans et plans de ${Object.keys(PROGRAMME).length} niveaux et filières, démo (${demo.attempts.length} tentatives, ${rem.length} rappels).`);
