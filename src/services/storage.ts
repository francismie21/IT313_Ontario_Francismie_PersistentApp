
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

// Simulated login: any non-empty name returns a fake session token.
export async function fakeLogin(
  name: string
): Promise<{ name: string; token: string }> {
  await new Promise(resolve => setTimeout(resolve, 800));

  return {
    name,
    token: 'token-' + Math.random().toString(36).slice(2)
  };
}

// Save small, non-secret data using AsyncStorage.
export async function saveJson<T>(
  key: string,
  value: T
): Promise<void> {
  // AsyncStorage stores small key-value data as JSON strings.
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

// Load JSON data and return fallback if missing or invalid.
export async function loadJson<T>(
  key: string,
  fallback: T
): Promise<T> {
  // JSON.parse restores the original data type.
  try {
    const raw = await AsyncStorage.getItem(key);

    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

// Remove a specific AsyncStorage item.
export async function removeKey(key: string): Promise<void> {
  await AsyncStorage.removeItem(key);
}

// Save session token securely.
export async function saveToken(token: string): Promise<void> {
  // SecureStore protects sensitive session information.
  await SecureStore.setItemAsync('campus-v1-session-token', token);
}

// Read session token from SecureStore.
export async function loadToken(): Promise<string | null> {
  return SecureStore.getItemAsync('campus-v1-session-token');
}

// Delete session token during logout or reset.
export async function deleteToken(): Promise<void> {
  await SecureStore.deleteItemAsync('campus-v1-session-token');
}
