/** Base SQLite de l'appareil pour les profils et le travail des élèves. */
import { SQLiteStorage } from 'expo-sqlite/kv-store';

const db = new SQLiteStorage('oustadati-eleves');
export const storage = {
  get: (key: string): Promise<string | null> => db.getItem(key),
  set: (key: string, value: string): Promise<void> => db.setItem(key, value),
  remove: (key: string): Promise<void> => db.removeItem(key),
};
