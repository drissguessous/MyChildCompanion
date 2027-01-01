import React from 'react';
import { View } from 'react-native';
import { useI18n } from '../i18n';
import { useApp } from '../store/AppContext';
import { Chip, Field, Muted, Row } from './kit';

/** Famille, ou centre et association (élèves, groupes et sessions). */
export function UsageChoice() {
  const { t } = useI18n();
  const { state, update } = useApp();
  const center = state.center;
  return (
    <View style={{ marginBottom: 8 }}>
      <Row style={{ marginBottom: 8 }}>
        <Chip label={`🏠 ${t('Une famille')}`} active={!center} onPress={() => update((s) => ({ ...s, center: undefined, sessionId: undefined }))} />
        <Chip label={`🏫 ${t('Un centre ou une association')}`} active={!!center} onPress={() => update((s) => ({ ...s, center: s.center ?? { name: '' } }))} />
      </Row>
      {center && <Field label={t('Nom du centre ou de l’association')} value={center.name} onChangeText={(name) => update((s) => ({ ...s, center: { name } }))} maxLength={50} />}
      <Muted>{center ? t('Chaque élève ouvre sa propre session sur la tablette. Vous suivez les niveaux, les groupes et les sessions.') : t('Quelques enfants, suivis par leurs parents.')}</Muted>
    </View>
  );
}
