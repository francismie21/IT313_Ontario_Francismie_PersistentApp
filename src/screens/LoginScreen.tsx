import React, { useState } from 'react';
import { Alert, Text, View, KeyboardAvoidingView, Platform } from 'react-native';
import { AppButton, Field, styles } from '../components/UI';
import { colors } from '../constants/theme';

export default function LoginScreen({ onLogin }: { onLogin: (name: string) => Promise<void> }) {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  async function submit() {
    if (!name.trim()) { Alert.alert('Name required', 'Please enter your name to continue.'); return; }
    try { setLoading(true); await onLogin(name.trim()); }
   
    catch (error) {
  console.error('LOGIN ERROR:', error);
  Alert.alert(
    'Sign in failed',
    error instanceof Error ? error.message : String(error)
  );
}
    finally { setLoading(false); }
  }
  return <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, justifyContent: 'center', backgroundColor: colors.primary, padding: 24 }}>
    <View style={{ alignItems: 'center', marginBottom: 30 }}>
      <Text style={{ color: colors.accent, fontSize: 42, fontWeight: 'bold' }}>CC</Text>
      <Text style={{ color: colors.white, fontSize: 27, fontWeight: 'bold', marginTop: 8 }}>Campus Connect</Text>
      <Text style={{ color: '#DAD9E9', marginTop: 6 }}>Your campus life, in one place.</Text>
    </View>
    <View style={{ backgroundColor: colors.white, padding: 20, borderRadius: 18 }}>
      <Text style={styles.heading}>Welcome!</Text>
      <Text style={styles.muted}>Enter any name to simulate signing in.</Text>
      <Field value={name} onChangeText={setName} placeholder="Your name" autoCapitalize="words" />
      <AppButton title={loading ? 'Signing in...' : 'Sign In'} onPress={submit} />
    </View>
  </KeyboardAvoidingView>;
}