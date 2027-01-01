/**
 * Tablette et téléphone : l'application ne contient que le catalogue. Les cours sont téléchargés
 * par niveau dans une base SQLite de l'appareil, puis s'ouvrent sans Internet.
 */
import { SQLiteStorage } from 'expo-sqlite/kv-store';
import type { Pack } from './packs';

const SOURCE = 'https://drissguessous.github.io/MyChildCompanion/content/';
const db = new SQLiteStorage('oustadati-cours');
const V = 'version:';
export const canStore = true;

async function download(key: string, hash: string): Promise<Pack> {
  const r = await fetch(`${SOURCE}${key}.json?v=${hash}`);
  if (!r.ok) throw new Error(`${key} : ${r.status}`);
  const text = await r.text();
  const pack = JSON.parse(text) as Pack; // un fichier incomplet n'est jamais enregistré
  await db.setItem(key, text);
  await db.setItem(V + key, hash);
  return pack;
}

export async function readPack(key: string, hash: string): Promise<Pack> {
  if ((await db.getItem(V + key)) === hash) {
    const text = await db.getItem(key);
    if (text) return JSON.parse(text) as Pack;
  }
  try { return await download(key, hash); } catch (e) {
    const old = await db.getItem(key); // sans Internet, la version déjà présente reste utilisable
    if (old) return JSON.parse(old) as Pack;
    throw e;
  }
}

/** Paquets présents sur l'appareil, avec leur version. */
export async function storedPacks(): Promise<Map<string, string>> {
  const keys = (await db.getAllKeys()).filter((k) => k.startsWith(V));
  return new Map(await Promise.all(keys.map(async (k): Promise<[string, string]> => [k.slice(V.length), (await db.getItem(k)) ?? ''])));
}

export async function removePack(key: string): Promise<void> {
  await db.removeItem(V + key);
  await db.removeItem(key);
}
