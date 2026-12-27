import React from 'react';
import { FlatList, Text, View } from 'react-native';
import { campusEvents, useSavedStore } from '../store/savedStore';
import { AppButton, Panel, styles } from '../components/UI';

export default function EventsScreen() {
  const saved = useSavedStore(s => s.savedEvents);
  const toggle = useSavedStore(s => s.toggleSaved);
  return <View style={styles.page}>
    <Text style={styles.heading}>Campus Events</Text>
    <Text style={styles.muted}>Discover activities happening around campus.</Text>
    <FlatList data={campusEvents} keyExtractor={item => item.id} contentContainerStyle={{ paddingBottom: 20 }}
      renderItem={({ item }) => {
        const isSaved = saved.some(event => event.id === item.id);
        return <Panel>
          <Text style={{ color: '#19164B', fontSize: 18, fontWeight: 'bold' }}>{item.title}</Text>
          <Text style={[styles.muted, { marginTop: 5 }]}>{item.description}</Text>
          <Text style={{ color: '#77778A', marginTop: 8, fontSize: 12 }}>{item.date}</Text>
          <AppButton title={isSaved ? 'Unsave Event' : 'Save Event'} onPress={() => toggle(item)} secondary={isSaved} />
        </Panel>;
      }} />
  </View>;
}