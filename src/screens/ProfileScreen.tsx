import React, { useCallback, useState } from 'react';
import { Alert, Switch, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { clearNotes, listNotes } from '../database/notesDb';
import { removeKey, deleteToken } from '../services/storage';
import { useSavedStore } from '../store/savedStore';
import { AppButton, Panel, styles } from '../components/UI';
import { colors } from '../constants/theme';

export default function ProfileScreen({ onLogout, studentName }: { onLogout: () => Promise<void>; studentName: string }) {
  const [noteCount, setNoteCount] = useState(0);
  const savedCount = useSavedStore(s => s.savedEvents.length);
  const darkMode = useSavedStore(s => s.darkMode);
  const setDarkMode = useSavedStore(s => s.setDarkMode);
  const clearPersistedData = useSavedStore(s => s.clearPersistedData);

  useFocusEffect(useCallback(() => {
    let active = true;
    listNotes().then(rows => { if (active) setNoteCount(rows.length); }).catch(() => {});
    return () => { active = false; };
  }, []));

  async function reset() {
    Alert.alert('Reset app data', 'This will permanently clear saved events, theme, notes, name, and session.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: async () => {
        try {
          clearPersistedData();
          await clearNotes();
          await removeKey('campus:v1:name');
          await deleteToken();
          await onLogout();
        } catch { Alert.alert('Reset failed', 'Please try again.'); }
      }}
    ]);
  }
  async function logout() {
    try { await onLogout(); } catch { Alert.alert('Logout failed', 'Please try again.'); }
  }
  return <View style={styles.page}>
    <Text style={styles.heading}>My Profile</Text>
    <Panel>
      <View style={{ alignItems: 'center', paddingVertical: 12 }}>
        <View style={{ width: 76, height: 76, borderRadius: 38, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: colors.accent, fontSize: 28, fontWeight: 'bold' }}>CC</Text>
        </View>
        <Text style={{ color: colors.primary, fontWeight: 'bold', fontSize: 20, marginTop: 10 }}>{studentName || 'Campus Student'}</Text>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12 }}>
        <Text style={{ color: colors.primary }}>Dark mode</Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10 }}>
        <Text style={styles.muted}>Saved events</Text><Text style={{ color: colors.primary, fontWeight: 'bold' }}>{savedCount}</Text>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10 }}>
        <Text style={styles.muted}>Notes</Text><Text style={{ color: colors.primary, fontWeight: 'bold' }}>{noteCount}</Text>
      </View>
      <Text style={[styles.muted, { marginTop: 8 }]}>Stored on this device</Text>
    </Panel>
    <AppButton title="Log Out" onPress={logout} secondary />
    <AppButton title="Reset App Data" onPress={reset} />
  </View>;
}