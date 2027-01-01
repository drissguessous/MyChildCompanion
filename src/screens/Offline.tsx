import React, { useEffect, useRef, useState } from 'react';
import { Text, View } from 'react-native';
import { levelPacks } from '../data';
import { forgetPack, loadPacks, packSize, packVersion } from '../data/chapters';
import { LEVELS } from '../data/curriculum';
import { removePack, storedPacks } from '../data/source';
import { useI18n } from '../i18n';
import { useApp } from '../store/AppContext';
import { Badge, Btn, Card, Muted, P, Row, Screen } from '../ui/kit';
import { ParentGate } from '../ui/ParentGate';
import { C } from '../ui/theme';

const mb = (n: number) => `${(n / 1_000_000).toFixed(1).replace('.', ',')} Mo`;
const sum = (keys: string[]) => keys.reduce((n, k) => n + packSize(k), 0);

/** Cours gardés sur la tablette : téléchargement et suppression par niveau. */
function OfflineBody() {
  const { t, level } = useI18n();
  const { state } = useApp();
  const [stored, setStored] = useState(new Map<string, string>());
  const [busy, setBusy] = useState<string>();
  const [done, setDone] = useState(0);
  const [err, setErr] = useState(false);
  const alive = useRef(true);
  const refresh = () => storedPacks().then((m) => alive.current && setStored(m), () => undefined);
  useEffect(() => { alive.current = true; void refresh(); return () => { alive.current = false; }; }, []);
  const ok = (k: string) => stored.get(k) === packVersion(k);
  const levels = LEVELS.map((l) => ({ l, packs: levelPacks(l.id), used: state.children.some((c) => c.levelId === l.id) })).sort((a, b) => Number(b.used) - Number(a.used));

  async function get(id: string, packs: string[]) {
    setBusy(id); setDone(0); setErr(false);
    try {
      let n = 0;
      for (const k of packs.filter((x) => !ok(x))) { forgetPack(k); await loadPacks([k]); if (!alive.current) return; setDone((n += packSize(k))); }
    } catch { setErr(true); }
    await refresh();
    setBusy(undefined);
  }
  async function drop(id: string, packs: string[]) {
    // un cours commun à un autre niveau utilisé est gardé
    const keep = new Set(levels.filter((x) => x.l.id !== id && x.used).flatMap((x) => x.packs));
    for (const k of packs) if (!keep.has(k)) await removePack(k);
    await refresh();
  }
  const all = [...new Set(levels.flatMap((x) => x.packs))];
  const missing = all.filter((k) => !ok(k));
  return (
    <>
      <P style={{ marginBottom: 8 }}>{t('Téléchargez les niveaux utiles avec une connexion Internet. Ensuite, tout fonctionne sans connexion.')}</P>
      <Muted style={{ marginBottom: 12 }}>{t('Sur cette tablette : {n}', { n: mb(sum(all.filter((k) => stored.has(k)))) })}</Muted>
      {err && <Card style={{ borderColor: C.review }}><P>{t('Le téléchargement s’est arrêté. Vérifiez la connexion puis recommencez : il reprendra où il en était.')}</P></Card>}
      {levels.map(({ l, packs, used }) => {
        const miss = packs.filter((k) => !ok(k));
        const old = miss.some((k) => stored.has(k));
        return (
          <Card key={l.id} color={used ? C.primary : undefined}>
            <Row style={{ justifyContent: 'space-between' }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: '700', color: C.ink }}>{level(l)}</Text>
                <Muted>{busy === l.id ? `${mb(done)} / ${mb(sum(miss))}` : mb(sum(packs))}</Muted>
              </View>
              {!miss.length && <Badge tone="ok" label={`✓ ${t('Sur la tablette')}`} />}
            </Row>
            <Row gap={10} style={{ marginTop: 8 }}>
              {miss.length > 0 && <Btn small kind={used ? 'primary' : 'soft'} icon="⬇️" loading={busy === l.id} disabled={!!busy} label={old ? t('Mettre à jour') : t('Télécharger')} onPress={() => get(l.id, packs)} />}
              {packs.some((k) => stored.has(k)) && <Btn small kind="ghost" disabled={!!busy} label={t('Retirer')} onPress={() => drop(l.id, packs)} />}
            </Row>
          </Card>
        );
      })}
      {missing.length > 0 && <Btn kind="soft" icon="⬇️" loading={busy === '*'} disabled={!!busy} label={busy === '*' ? `${mb(done)} / ${mb(sum(missing))}` : t('Tout télécharger ({n})', { n: mb(sum(missing)) })} onPress={() => get('*', all)} />}
    </>
  );
}
export function Offline() {
  const { t } = useI18n();
  return <Screen title={t('Cours sans connexion')}><ParentGate><OfflineBody /></ParentGate></Screen>;
}
