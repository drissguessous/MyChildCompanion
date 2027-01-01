import React, { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { getLevel, LEVELS } from '../data/curriculum';
import { useI18n } from '../i18n';
import { formatGrade } from '../lib/grading';
import { printHtml, tablePage } from '../lib/print';
import { hashSecret } from '../lib/security';
import { activitiesOf, groupsOf, minutesOf, parseNames } from '../lib/sessions';
import { today, useApp } from '../store/AppContext';
import type { Child } from '../store/types';
import { AvatarView, Badge, Btn, Card, Chip, Field, H, Muted, P, Row, Screen } from '../ui/kit';
import { LanguagePicker } from '../ui/LanguagePicker';
import { useNav } from '../ui/nav';
import { ParentGate } from '../ui/ParentGate';
import { SchoolChoice } from '../ui/SchoolChoice';
import { C } from '../ui/theme';
import { newChild } from './ChildEditor';

const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652]/g, '');

/** Recherche et filtres communs à l'accueil des élèves et à la gestion. */
function useFilter() {
  const { state } = useApp();
  const { t } = useI18n();
  const [q, setQ] = useState('');
  const [group, setGroup] = useState<string>();
  const [levelId, setLevel] = useState<string>();
  const groups = groupsOf(state);
  const levels = LEVELS.filter((l) => state.children.some((c) => c.levelId === l.id));
  const list = state.children
    .filter((c) => (!group || c.group === group) && (!levelId || c.levelId === levelId) && plain(c.name).includes(plain(q.trim())))
    .sort((a, b) => a.name.localeCompare(b.name));
  const ui = (
    <View>
      {state.children.length > 8 && <Field label={t('Chercher un élève')} value={q} onChangeText={setQ} autoCorrect={false} />}
      {groups.length > 1 && <Row style={{ marginBottom: 8 }}><Chip label={t('Tous les groupes')} active={!group} onPress={() => setGroup(undefined)} />{groups.map((g) => <Chip key={g} label={g} active={group === g} onPress={() => setGroup(g)} />)}</Row>}
      {levels.length > 1 && <Row style={{ marginBottom: 10 }}><Chip label={t('Tous les niveaux')} active={!levelId} onPress={() => setLevel(undefined)} />{levels.map((l) => <Chip key={l.id} label={`${l.base ?? l.id}${l.cycle === 'lycee' ? ` · ${l.short}` : ''}`} active={levelId === l.id} onPress={() => setLevel(l.id)} />)}</Row>}
    </View>
  );
  return { list, ui };
}

/** Accueil d'une tablette partagée : l'élève ouvre sa session. */
export function OpenSession() {
  const nav = useNav();
  const { t, level } = useI18n();
  const { state, selectChild, endSession } = useApp();
  const { list, ui } = useFilter();
  const [asked, setAsked] = useState<Child>();
  const [pin, setPin] = useState('');
  const [err, setErr] = useState('');
  useEffect(() => { endSession(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const open = (c: Child) => { selectChild(c.id); nav.reset({ name: 'Home' }); };
  async function check() {
    if (asked?.pin && (await hashSecret(pin, asked.pin.salt)) === asked.pin.hash) open(asked);
    else { setErr(t('Ce n’est pas le bon code. Essaie encore ou demande à ton encadrant.')); setPin(''); }
  }
  if (asked) return (
    <Screen back={false} title={state.center?.name}>
      <View style={{ alignItems: 'center', marginVertical: 16 }}><AvatarView avatar={asked.avatar} size={96} /><H style={{ marginTop: 8 }}>{asked.name}</H></View>
      <Field label={t('Ton code')} value={pin} onChangeText={setPin} keyboardType="number-pad" secureTextEntry maxLength={4} autoFocus onSubmitEditing={check} />
      {!!err && <Muted style={{ color: C.review, marginBottom: 8 }}>{err}</Muted>}
      <Btn label={t('Ouvrir ma session')} icon="🚀" onPress={check} disabled={pin.length < 4} />
      <View style={{ height: 8 }} />
      <Btn kind="ghost" small label={t('Ce n’est pas moi')} onPress={() => { setAsked(undefined); setPin(''); setErr(''); }} />
    </Screen>
  );
  return (
    <Screen back={false} title={state.center?.name || 'Oustadati'}>
      <LanguagePicker />
      <H style={{ textAlign: 'center', marginVertical: 8 }}>{t('Choisis ton nom pour ouvrir ta session')}</H>
      {ui}
      {list.map((c) => (
        <Card key={c.id} onPress={() => (c.pin ? setAsked(c) : open(c))}>
          <Row gap={12}>
            <AvatarView avatar={c.avatar} size={46} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 17, fontWeight: '800', color: C.ink }}>{c.name}</Text>
              <Muted>{level(getLevel(c.levelId))}{c.group ? ` · ${c.group}` : ''}</Muted>
            </View>
            {c.pin && <Text style={{ fontSize: 18 }}>🔑</Text>}
          </Row>
        </Card>
      ))}
      {list.length === 0 && <P style={{ textAlign: 'center', marginBottom: 12 }}>{t('Aucun élève à afficher.')}</P>}
      <Btn kind="ghost" icon="🔒" label={t('Espace parent')} onPress={() => nav.push({ name: 'ParentHome' })} />
    </Screen>
  );
}

/** Gestion des élèves, pour l'encadrant. */
export function CenterBody() {
  const nav = useNav();
  const { t, level } = useI18n();
  const { state, lockParent } = useApp();
  const { list, ui } = useFilter();
  const sessions = state.sessions ?? [];
  const now = today();
  const last = (id: string) => sessions.filter((s) => s.childId === id).reduce<string | undefined>((m, s) => (!m || s.start > m ? s.start : m), undefined);
  return (
    <>
      <Row gap={8} style={{ marginBottom: 12 }}>
        <Badge tone="primary" label={t('{n} élève(s)', { n: state.children.length })} />
        <Badge tone="ok" label={t('{n} présent(s) aujourd’hui', { n: new Set(sessions.filter((s) => s.start.slice(0, 10) === now).map((s) => s.childId)).size })} />
      </Row>
      <Row gap={10} style={{ marginBottom: 12 }}>
        <Btn small style={{ flexGrow: 1 }} icon="➕" label={t('Ajouter un élève')} onPress={() => nav.push({ name: 'ChildEditor' })} />
        <Btn small style={{ flexGrow: 1 }} kind="soft" icon="📋" label={t('Ajouter une liste')} onPress={() => nav.push({ name: 'BulkAdd' })} />
        <Btn small style={{ flexGrow: 1 }} kind="soft" icon="🕒" label={t('Sessions')} onPress={() => nav.push({ name: 'Sessions' })} />
      </Row>
      {ui}
      {list.map((c) => {
        const seen = last(c.id);
        const pending = state.attempts.filter((a) => a.childId === c.id && a.provisional).length;
        return (
          <Card key={c.id} onPress={() => nav.push({ name: 'ParentChild', childId: c.id })}>
            <Row gap={12}>
              <AvatarView avatar={c.avatar} size={42} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: '800', color: C.ink }}>{c.name}</Text>
                <Muted>{level(getLevel(c.levelId))}{c.group ? ` · ${c.group}` : ''}</Muted>
                <Muted>{seen ? t('Dernière session : {d}', { d: new Date(seen).toLocaleDateString('fr-FR') }) : t('Pas encore de session')}</Muted>
              </View>
              <Btn small kind="ghost" icon="✏️" label={t('Modifier')} onPress={() => nav.push({ name: 'ChildEditor', childId: c.id })} />
            </Row>
            {pending > 0 && <Row style={{ marginTop: 8 }}><Badge tone="sun" label={`✍️ ${t('{n} copie(s) à noter', { n: pending })}`} /></Row>}
          </Card>
        );
      })}
      {state.children.length === 0 && <P style={{ marginBottom: 12 }}>{t('Ajoutez vos élèves un par un, ou collez une liste de noms.')}</P>}
      <Row gap={10} style={{ marginTop: 8 }}>
        <Btn style={{ flexGrow: 1 }} kind="ghost" icon="⚙️" label={t('Réglages')} onPress={() => nav.push({ name: 'ParentSettings' })} />
        <Btn style={{ flexGrow: 1 }} kind="ghost" icon="🔒" label={t('Verrouiller')} onPress={() => { lockParent(); nav.reset({ name: 'Profiles' }); }} />
      </Row>
    </>
  );
}

function BulkAddBody() {
  const nav = useNav();
  const { t } = useI18n();
  const { addChildren, state } = useApp();
  const [pioneer, setPioneer] = useState<boolean>();
  const [levelId, setLevel] = useState<string>();
  const [group, setGroup] = useState('');
  const [text, setText] = useState('');
  if (pioneer === undefined) return <SchoolChoice onChange={setPioneer} />;
  const names = parseNames(text);
  const known = new Set(state.children.filter((c) => c.levelId === levelId).map((c) => c.name));
  const fresh = names.filter((n) => !known.has(n));
  return (
    <>
      <SchoolChoice value={pioneer} onChange={setPioneer} />
      <Card>
        <P style={{ fontWeight: '700', marginBottom: 8 }}>{t('Niveau (système Massar)')}</P>
        <Row style={{ marginBottom: 14 }}>{LEVELS.map((l) => <Chip key={l.id} label={l.cycle === 'lycee' ? `${l.base ?? l.id} · ${l.short}` : l.id} active={levelId === l.id} onPress={() => setLevel(l.id)} />)}</Row>
        <Field label={t('Groupe (facultatif)')} value={group} onChangeText={setGroup} placeholder="Samedi matin" maxLength={30} />
        <Field label={t('Un nom par ligne')} value={text} onChangeText={setText} multiline style={{ minHeight: 160, textAlignVertical: 'top' }} placeholder={'Yasmine A.\nAdam B.'} autoCorrect={false} />
        {fresh.length < names.length && <Muted style={{ marginBottom: 8 }}>{t('{n} élève(s) déjà inscrit(s) à ce niveau ne seront pas ajoutés.', { n: names.length - fresh.length })}</Muted>}
        <Btn icon="✅" label={t('Ajouter {n} élève(s)', { n: fresh.length })} disabled={!levelId || !fresh.length}
          onPress={() => { addChildren(fresh.map((name, i) => newChild({ id: `c-${Date.now()}-${i}`, name, levelId, pioneer, group: group.trim() || undefined }, i))); nav.back(); }} />
      </Card>
    </>
  );
}
export function BulkAdd() {
  const { t } = useI18n();
  return <Screen title={t('Ajouter une liste')}><ParentGate><BulkAddBody /></ParentGate></Screen>;
}

function SessionsBody() {
  const { t } = useI18n();
  const { state } = useApp();
  const { list, ui } = useFilter();
  const byId = new Map(list.map((c) => [c.id, c]));
  const mine = [...(state.sessions ?? [])].filter((s) => byId.has(s.childId)).sort((a, b) => b.start.localeCompare(a.start)).slice(0, 300);
  const days = [...new Set(mine.map((s) => s.start.slice(0, 10)))];
  const hour = (d: string) => new Date(d).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const date = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  const print = () => printHtml(tablePage(t('Suivi des sessions'), state.center?.name ?? '', [t('Date'), t('Élève'), t('Niveau'), t('Groupe'), t('Durée'), t('Activités')],
    mine.map((s) => { const c = byId.get(s.childId)!; return [`${new Date(s.start).toLocaleDateString('fr-FR')} ${hour(s.start)}`, c.name, getLevel(c.levelId).short, c.group ?? '', `${minutesOf(s)} min`, String(activitiesOf(state, s))]; })));
  return (
    <>
      {ui}
      {days.map((d) => (
        <View key={d}>
          <H style={{ fontSize: 16, marginTop: 8 }}>{date(d)}</H>
          {mine.filter((s) => s.start.slice(0, 10) === d).map((s) => {
            const c = byId.get(s.childId)!;
            const notes = state.attempts.filter((a) => a.childId === c.id && a.date >= s.start && a.date <= s.end);
            const avg = notes.length ? notes.reduce((x, a) => x + a.grade / a.scale, 0) / notes.length : undefined;
            const scale = getLevel(c.levelId).gradeScale;
            return (
              <Card key={s.id}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 15, fontWeight: '700', color: C.ink }}>{c.name}</Text>
                    <Muted>{hour(s.start)} · {t('{n} min', { n: minutesOf(s) })} · {t('{n} activité(s)', { n: notes.length })}</Muted>
                  </View>
                  {avg !== undefined && <Badge tone="primary" label={`${formatGrade(Math.round(avg * scale * 4) / 4)}/${scale}`} />}
                </Row>
              </Card>
            );
          })}
        </View>
      ))}
      {mine.length === 0 ? <P>{t('Pas encore de session.')}</P> : <Btn kind="soft" icon="🖨️" label={t('Imprimer le suivi (PDF)')} onPress={print} />}
    </>
  );
}
export function Sessions() {
  const { t } = useI18n();
  return <Screen title={t('Sessions')}><ParentGate><SessionsBody /></ParentGate></Screen>;
}
