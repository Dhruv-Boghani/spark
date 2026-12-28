import AsyncStorage from '@react-native-async-storage/async-storage';
import { Entry } from '../types/entry';

const STORAGE_KEY = '@thought_app_entries_v1';

/**
 * Loads all saved entries from local device storage.
 */
export async function loadEntries(): Promise<Entry[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Entry[]) : [];
  } catch {
    return [];
  }
}

/**
 * Persists the full entries list to local device storage.
 */
export async function saveEntries(entries: Entry[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore write failures silently for MVP; state remains in memory.
  }
}
