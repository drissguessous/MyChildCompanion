/**
 * Découpe l'état en une fiche par élève et une fiche commune : seules les fiches modifiées sont réécrites,
 * ce qui reste rapide avec de nombreux élèves sur une même tablette.
 */
import type { AppState } from './types';

const LISTS = ['attempts', 'moods', 'sessions'] as const;
const MAPS = ['stars', 'activeDays', 'readLessons', 'drafts', 'plans', 'counters', 'missionsDone', 'familyDone'] as const;
const OWN = new Set<string>([...LISTS, ...MAPS]);
export const BASE_KEY = 'base';
export const childKey = (id: string) => `eleve:${id}`;
type Bag = Record<string, unknown>;

/** Écritures à faire pour passer de `prev` à `next` (valeur nulle : à supprimer). */
export function changes(prev: AppState | undefined, next: AppState): [string, string | null][] {
  const out: [string, string | null][] = [];
  const n = next as unknown as Bag, p = (prev ?? {}) as unknown as Bag;
  const keys = new Set([...Object.keys(n), ...Object.keys(p)].filter((k) => !OWN.has(k)));
  if (!prev || [...keys].some((k) => n[k] !== p[k])) out.push([BASE_KEY, JSON.stringify(Object.fromEntries([...keys].map((k) => [k, n[k]])))]);
  const dirty = new Set<string>();
  for (const f of LISTS) {
    const a = (p[f] ?? []) as { childId: string }[], b = (n[f] ?? []) as { childId: string }[];
    if (a === b) continue;
    const A = new Set(a), B = new Set(b);
    for (const x of b) if (!A.has(x)) dirty.add(x.childId);
    for (const x of a) if (!B.has(x)) dirty.add(x.childId);
  }
  for (const f of MAPS) {
    const a = (p[f] ?? {}) as Bag, b = (n[f] ?? {}) as Bag;
    if (a !== b) for (const id of new Set([...Object.keys(a), ...Object.keys(b)])) if (a[id] !== b[id]) dirty.add(id);
  }
  const alive = new Set(next.children.map((c) => c.id));
  for (const c of prev?.children ?? []) if (!alive.has(c.id)) { dirty.delete(c.id); out.push([childKey(c.id), null]); }
  for (const id of dirty) {
    if (!alive.has(id)) continue;
    const slice: Bag = {};
    for (const f of LISTS) slice[f] = ((n[f] ?? []) as { childId: string }[]).filter((x) => x.childId === id);
    for (const f of MAPS) { const v = (n[f] as Bag | undefined)?.[id]; if (v !== undefined) slice[f] = v; }
    out.push([childKey(id), JSON.stringify(slice)]);
  }
  return out;
}

export async function restore(empty: AppState, get: (key: string) => Promise<string | null>): Promise<AppState | undefined> {
  const raw = await get(BASE_KEY);
  if (!raw) return undefined;
  const s = { ...empty, ...JSON.parse(raw) } as AppState;
  const bag = s as unknown as Bag;
  for (const f of LISTS) bag[f] = [];
  for (const f of MAPS) bag[f] = {};
  for (const c of s.children) {
    let slice: Bag = {};
    try { slice = JSON.parse((await get(childKey(c.id))) ?? '{}'); } catch { /* fiche illisible : le profil reste utilisable */ }
    for (const f of LISTS) (bag[f] as unknown[]).push(...((slice[f] as unknown[]) ?? []));
    for (const f of MAPS) if (slice[f] !== undefined) (bag[f] as Bag)[c.id] = slice[f];
  }
  return s;
}
