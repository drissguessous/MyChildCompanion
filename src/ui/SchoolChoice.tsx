import React from 'react';
import { Text, View } from 'react-native';
import { useI18n } from '../i18n';
import { Card, H, Muted } from './kit';
import { C } from './theme';

/** Première question d'un profil : école pionnière (nouvelle génération) ou école classique. */
export function SchoolChoice({ value, onChange }: { value?: boolean; onChange: (pioneer: boolean) => void }) {
  const { t } = useI18n();
  const option = (v: boolean, icon: string, title: string, text: string) => (
    <Card color={value === v ? C.primary : undefined} style={value === v ? { backgroundColor: C.primarySoft } : undefined} onPress={() => onChange(v)}>
      <Text style={{ fontSize: 17, fontWeight: '800', color: C.ink }}>{icon} {title}{value === v ? '  ✓' : ''}</Text>
      <Muted style={{ marginTop: 4 }}>{text}</Muted>
    </Card>
  );
  return (
    <View style={{ marginBottom: 8 }}>
      <H style={{ fontSize: 18 }}>🏫 {t('Quel type d’école ?')}</H>
      {option(true, '🚀', t('École nouvelle génération'), t('École pionnière : programme réorganisé, leçons dans l’ordre de ces écoles.'))}
      {option(false, '📘', t('École ancienne génération'), t('École classique : programme national habituel.'))}
      <Muted>{t('Pas sûr ? Demandez à l’école. Ce choix reste modifiable dans le profil.')}</Muted>
    </View>
  );
}
