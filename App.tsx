import { colors } from './src/constants/theme';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSavedStore } from './src/store/savedStore';
import { loadToken, loadJson, saveJson, saveToken, deleteToken, removeKey, fakeLogin } from './src/services/storage';
import { initDatabase } from './src/database/notesDb';
import LoginScreen from './src/screens/LoginScreen';
import EventsScreen from './src/screens/EventsScreen';
import SavedScreen from './src/screens/SavedScreen';
import NotesScreen from './src/screens/NotesScreen';
import ProfileScreen from './src/screens/ProfileScreen';

export type RootStackParamList = { Login: undefined; Main: undefined };
export type TabParamList = { Events: undefined; Saved: undefined; Notes: undefined; Profile: undefined };
const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();


function MainTabs({ onLogout, studentName }: { onLogout: () => void; studentName: string }) {
  const darkMode = useSavedStore(s => s.darkMode);
  return (
    <NavigationContainer theme={darkMode ? DarkTheme : DefaultTheme}>
      <Tab.Navigator screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.white,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { height: 62, paddingBottom: 7, paddingTop: 6 }
      }}>
        <Tab.Screen name="Events" component={EventsScreen} />
        <Tab.Screen name="Saved" component={SavedScreen} />
        <Tab.Screen name="Notes" component={NotesScreen} />
        <Tab.Screen name="Profile">
          {props => <ProfileScreen {...props} onLogout={onLogout} studentName={studentName} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  const [booting, setBooting] = useState(true);
  const [signedIn, setSignedIn] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [hydrated, setHydrated] = useState(useSavedStore.persist.hasHydrated());

  useEffect(() => {
    const unsub = useSavedStore.persist.onFinishHydration(() => setHydrated(true));
    if (useSavedStore.persist.hasHydrated()) setHydrated(true);
    return unsub;
  }, []);

  useEffect(() => {
    let active = true;
    async function bootstrap() {
      try {
        await initDatabase();
        const token = await loadToken();
        const name = await loadJson<string | null>('campus:v1:name', null);
        if (active && token && name) {
          setStudentName(name);
          setSignedIn(true);
        }
      } catch (error) {
        console.warn('App startup failed:', error);
      } finally {
        if (active) setBooting(false);
      }
    }
    bootstrap();
    return () => { active = false; };
  }, []);

 async function handleLogin(name: string) {
  try {
    console.log('STEP 1: Starting fake login');

    const result = await fakeLogin(name);

    console.log('STEP 2: Saving token');
    await saveToken(result.token);

    console.log('STEP 3: Saving username');
    await saveJson('campus:v1:name', result.name);

    console.log('STEP 4: Login successful');

    setStudentName(result.name);
    setSignedIn(true);

  } catch (error) {
    console.error('HANDLE LOGIN ERROR:', error);
    throw error;
  }
}
  

  async function handleLogout() {
    await deleteToken();
    await removeKey('campus:v1:name');
    setStudentName('');
    setSignedIn(false);
  }

  if (booting || !hydrated) {
    return <View style={{ flex: 1, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: colors.white, fontSize: 28, fontWeight: 'bold' }}>CC</Text>
      <ActivityIndicator color={colors.accent} size="large" style={{ marginTop: 22 }} />
      <Text style={{ color: colors.white, marginTop: 12 }}>Loading your data...</Text>
      <Text style={{ color: colors.muted, marginTop: 6 }}>Reading session and saved data</Text>
    </View>;
  }

  if (!signedIn) {
    return <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login">
          {() => <LoginScreen onLogin={handleLogin} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>;
  }

  return <MainTabs onLogout={handleLogout} studentName={studentName} />;
}