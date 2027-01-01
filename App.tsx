import { NotoSansTifinagh_400Regular, useFonts } from '@expo-google-fonts/noto-sans-tifinagh';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { syncReminders } from './src/lib/reminders';
import { loadVoices, setVoicePrefs } from './src/lib/voice';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ChildEditor, Personalize } from './src/screens/ChildEditor';
import { Correction } from './src/screens/Correction';
import { Breathing, Home, Profiles } from './src/screens/Home';
import { Badges, Family, PlanScreen, Practice } from './src/screens/Growth';
import { Exams, Lesson, SubjectScreen } from './src/screens/Learn';
import { ParentSetup, Welcome } from './src/screens/Onboarding';
import { About, Grades, ParentChild, ParentHome, ParentSettings } from './src/screens/Parent';
import { Quiz, Result } from './src/screens/Quiz';
import { Search } from './src/screens/Search';
import { AppProvider, useApp } from './src/store/AppContext';
import { NavProvider, useNav, type Route } from './src/ui/nav';
import { IllustratedAvatar } from './src/ui/Illustrated';
import { C } from './src/ui/theme';
import { hasPioneer } from './src/data/programme';
import { Screen } from './src/ui/kit';
import { SchoolChoice } from './src/ui/SchoolChoice';
import { BulkAdd, Sessions } from './src/screens/Center';
import { Offline } from './src/screens/Offline';
import { NeedContent } from './src/ui/NeedContent';
import { levelPacks, getChapter } from './src/data';
import { loadPacks, packOf } from './src/data/chapters';
import { packsForActivity } from './src/lib/activities';
import { optionsOf } from './src/lib/options';

function Router() {
  const { route } = useNav();
  const { child, state, saveChild } = useApp();
  const ofAttempt = (id?: string) => { const a = state.attempts.find((x) => x.id === id); return a ? packsForActivity(a.kind, a.refId) : []; };
  // un bilan ou un examen commencé peut porter sur d'autres cours que celui qui s'ouvre
  const ofDrafts = (mode: string) => Object.entries((child && state.drafts?.[child.id]) ?? {}).flatMap(([k, d]) => (mode === 'bilan' && k.startsWith('bilan:') ? packsForActivity('bilan', d.refId) : []));
  const needsChild = ['Home', 'Subject', 'Lesson', 'Quiz', 'Result', 'Exams', 'Search', 'Personalize', 'Breathing', 'Practice', 'Plan', 'Badges', 'Family'];
  if (needsChild.includes(route.name) && !child) return <Profiles />;
  // Profil créé avant cette question : le type d'école se choisit d'abord
  if (needsChild.includes(route.name) && child && child.pioneer === undefined && hasPioneer(child.levelId)) return (
    <Screen title={child.name} back={false}><SchoolChoice onChange={(pioneer) => saveChild({ ...child, pioneer })} /></Screen>
  );
  switch (route.name) {
    case 'Welcome': return <Welcome />;
    case 'ParentSetup': return <ParentSetup />;
    case 'Profiles': return <Profiles />;
    case 'ChildEditor': return <ChildEditor childId={route.childId} onboarding={route.onboarding} />;
    case 'Personalize': return <Personalize />;
    case 'Home': return <Home />;
    case 'Subject': return <SubjectScreen subjectId={route.subjectId} />;
    case 'Lesson': {
      const ch = getChapter(route.chapterId);
      return <NeedContent packs={ch ? [packOf(ch)] : []}><Lesson key={route.chapterId} chapterId={route.chapterId} /></NeedContent>;
    }
    case 'Quiz': return (
      <NeedContent packs={[...packsForActivity(route.mode, route.refId), ...ofDrafts(route.mode)]}>
        <Quiz key={`${route.mode}-${route.refId}`} mode={route.mode} refId={route.refId} resume={route.resume} />
      </NeedContent>
    );
    case 'Result': return <NeedContent packs={ofAttempt(route.attemptId)}><Result attemptId={route.attemptId} /></NeedContent>;
    case 'Correction': return <NeedContent packs={ofAttempt(route.attemptId)}><Correction attemptId={route.attemptId} /></NeedContent>;
    case 'Exams': return <Exams />;
    case 'Search': return <Search />;
    case 'Grades': return <Grades childId={route.childId} />;
    case 'Breathing': return <Breathing />;
    case 'ParentHome': return <ParentHome />;
    case 'ParentChild': return <ParentChild childId={route.childId} />;
    case 'ParentSettings': return <ParentSettings />;
    case 'About': return <About />;
    case 'Practice': return <Practice />;
    case 'Plan': return <NeedContent packs={ofAttempt(route.fromAttempt)}><PlanScreen fromAttempt={route.fromAttempt} /></NeedContent>;
    case 'Badges': return <Badges />;
    case 'Family': return <Family />;
    case 'BulkAdd': return <BulkAdd />;
    case 'Sessions': return <Sessions />;
    case 'Offline': return <Offline />;
  }
}

/** Reprogramme les rappels quand les profils, les plans ou la langue changent. */
function ReminderSync() {
  const { ready, state } = useApp();
  const key = JSON.stringify([state.lang, state.children.map((c) => [c.id, c.name, c.reminder, c.teacher.name]), Object.values(state.plans).map((p) => p.id)]);
  useEffect(() => {
    if (!ready) return;
    const id = setTimeout(() => { syncReminders(state).catch(() => undefined); }, 800);
    return () => clearTimeout(id);
  }, [ready, key]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/** Récupère en arrière-plan les cours du niveau de l'élève pour qu'ils restent disponibles sans connexion. */
function ContentPrefetch() {
  const { child } = useApp();
  const packs = child ? levelPacks(child.levelId, optionsOf(child)).join('|') : '';
  useEffect(() => {
    if (!packs) return;
    let on = true;
    const id = setTimeout(async () => { for (const k of packs.split('|')) { if (!on) return; await loadPacks([k]).catch(() => undefined); } }, 3000);
    return () => { on = false; clearTimeout(id); };
  }, [packs]);
  return null;
}

/** Applique les voix choisies et précharge le catalogue des voix. */
function VoiceSync() {
  const { state } = useApp();
  useEffect(() => { void loadVoices(); }, []);
  useEffect(() => { setVoicePrefs({ voices: state.voices, rate: state.voiceRate }); }, [state.voices, state.voiceRate]);
  return null;
}

function Root() {
  const { ready, state } = useApp();
  const [fontsLoaded, fontError] = useFonts({ NotoSansTifinagh_400Regular });
  if (!ready || (!fontsLoaded && !fontError)) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: C.bg }}>
        <IllustratedAvatar id="t3" bg="#ECE9FF" size={88} />
        <ActivityIndicator color={C.primary} style={{ marginTop: 12 }} />
      </View>
    );
  }
  const initial: Route = state.children.length > 0 ? { name: 'Profiles' } : !state.parent ? { name: 'Welcome' } : state.center ? { name: 'ParentHome' } : { name: 'ChildEditor', onboarding: true };
  return (
    <NavProvider initial={initial}>
      <Router />
    </NavProvider>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <StatusBar style="dark" />
        <ReminderSync />
        <VoiceSync />
        <ContentPrefetch />
        <Root />
      </AppProvider>
    </SafeAreaProvider>
  );
}
