import React from 'react';
import { FlatList, Text, View } from 'react-native';
import { useSavedStore } from '../store/savedStore';
import { AppButton, Panel, styles } from '../components/UI';

export default function SavedScreen() {
  const saved = useSavedStore(s => s.savedEvents);
  const toggle = useSavedStore(s => s.toggleSaved);
  return <View style={styles.page}>
    <Text style={styles.heading}>Saved Events</Text>
    <Text style={styles.muted}>Your saved events stay on this device.</Text>
    {saved.length === 0 ? <Panel><Text style={styles.muted}>No saved events yet. Visit Events to save one.</Text></Panel> :
      <FlatList data={saved} keyExtractor={item => item.id} renderItem={({ item }) => <Panel>
        <Text style={{ color: '#19164B', fontSize: 17, fontWeight: 'bold' }}>{item.title}</Text>
        <Text style={styles.muted}>{item.date}</Text>
        <AppButton title="Unsave" onPress={() => toggle(item)} secondary />
      </Panel>} />}
  </View>;
}