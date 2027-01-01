import type { AppState, Session } from '../store/types';

export const minutesOf = (s: Session) => Math.max(1, Math.round((Date.parse(s.end) - Date.parse(s.start)) / 60_000));
/** Activités terminées pendant une session. */
export const activitiesOf = (state: AppState, s: Session) =>
  state.attempts.filter((a) => a.childId === s.childId && a.date >= s.start && a.date <= s.end).length;
export const groupsOf = (state: AppState) => [...new Set(state.children.flatMap((c) => (c.group ? [c.group] : [])))].sort((a, b) => a.localeCompare(b));
/** Une ligne par élève : « Prénom Nom » ; les numéros, puces et doublons sont retirés. */
export const parseNames = (text: string) => [...new Set(text.split(/[\n;]+/).map((x) => x.replace(/^[\s\d.)•*-]+/, '').trim().slice(0, 40)).filter(Boolean))];
