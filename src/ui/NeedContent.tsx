import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, View } from 'react-native';
import { loadPacks, packsLoaded } from '../data/chapters';
import { useI18n } from '../i18n';
import { Btn, P, Screen } from './kit';
import { C } from './theme';

/** Charge le contenu nécessaire avant d'afficher un écran. */
export function NeedContent({ packs, children }: { packs: string[]; children: React.ReactNode }) {
  const { t } = useI18n();
  const [, refresh] = useState(0);
  const [failed, setFailed] = useState(false);
  const key = packs.join('|');
  const ready = packsLoaded(packs);
  useEffect(() => {
    if (ready || failed) return;
    let on = true;
    loadPacks(packs).then(() => on && refresh((n) => n + 1), () => on && setFailed(true));
    return () => { on = false; };
  }, [key, ready, failed]); // eslint-disable-line react-hooks/exhaustive-deps
  if (ready) return <>{children}</>;
  if (failed) return (
    <Screen title="">
      <P style={{ marginBottom: 12 }}>{t('Ce contenu n’a pas pu être chargé. Vérifie la connexion Internet puis réessaie.')}</P>
      <Btn icon="🔄" label={t('Réessayer')} onPress={() => (Platform.OS === 'web' ? window.location.reload() : setFailed(false))} />
    </Screen>
  );
  return <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: C.bg }}><ActivityIndicator size="large" color={C.primary} /></View>;
}
