import React from 'react';
import { Text, View, TouchableOpacity, TextInput, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '../constants/theme';

export function AppButton({ title, onPress, secondary = false }: { title: string; onPress: () => void; secondary?: boolean }) {
  return <TouchableOpacity onPress={onPress} style={[styles.button, secondary && styles.secondary]}>
    <Text style={[styles.buttonText, secondary && { color: colors.primary }]}>{title}</Text>
  </TouchableOpacity>;
}
export function Panel({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.panel, style]}>{children}</View>;
}
export function Field(props: React.ComponentProps<typeof TextInput>) {
  return <TextInput placeholderTextColor="#9292A0" style={styles.input} {...props} />;
}
export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background, padding: 18 },
  heading: { fontSize: 24, fontWeight: 'bold', color: colors.primary, marginBottom: 8 },
  muted: { color: colors.muted, fontSize: 13 },
  panel: { backgroundColor: colors.white, borderRadius: 14, padding: 16, marginVertical: 8, elevation: 2 },
  button: { backgroundColor: colors.accent, borderRadius: 10, paddingVertical: 13, paddingHorizontal: 16, alignItems: 'center', marginTop: 10 },
  secondary: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.primary },
  buttonText: { color: colors.primary, fontWeight: 'bold' },
  input: { backgroundColor: colors.white, borderWidth: 1, borderColor: '#D8D8E2', borderRadius: 10, padding: 13, marginVertical: 8, color: colors.primary }
});