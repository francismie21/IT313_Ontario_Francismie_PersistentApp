import React, { useCallback, useState } from 'react';
import { Alert, FlatList, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { addNote, deleteNote, listNotes, Note } from '../database/notesDb';
import { AppButton, Field, Panel, styles } from '../components/UI';

export default function NotesScreen() {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const refresh = useCallback(async () => {
    try { setLoading(true); setNotes(await listNotes()); }
    catch { Alert.alert('Database error', 'Could not load notes.'); }
    finally { setLoading(false); }
  }, []);
  useFocusEffect(useCallback(() => { refresh(); }, [refresh]));
  async function add() {
    const value = title.trim();
    if (!value) return;
    try { await addNote(value); setTitle(''); await refresh(); }
    catch { Alert.alert('Could not add note', 'Please try again.'); }
  }
  async function remove(id: number) {
    try { await deleteNote(id); await refresh(); }
    catch { Alert.alert('Could not delete note', 'Please try again.'); }
  }
  return <View style={styles.page}>
    <Text style={styles.heading}>Personal Notes</Text>
    <Text style={styles.muted}>Notes are stored in the local SQLite database.</Text>
    <Field value={title} onChangeText={setTitle} placeholder="Write a new note..." returnKeyType="done" onSubmitEditing={add} />
    <AppButton title="Add Note" onPress={add} />
    <Text style={[styles.heading, { fontSize: 18, marginTop: 22 }]}>Your Notes</Text>
    {loading ? <Text style={styles.muted}>Loading notes...</Text> : notes.length === 0 ?
      <Panel><Text style={styles.muted}>No notes yet. Add your first note above.</Text></Panel> :
      <FlatList data={notes} keyExtractor={item => String(item.id)} renderItem={({ item }) => <Panel>
        <Text style={{ color: '#19164B', fontWeight: 'bold', fontSize: 16 }}>{item.title}</Text>
        <Text style={styles.muted}>{new Date(item.createdAt).toLocaleString()}</Text>
        <AppButton title="Delete" onPress={() => remove(item.id)} secondary />
      </Panel>} />}
  </View>;
}