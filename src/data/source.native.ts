/** Tablette et téléphone : tous les cours sont des fichiers de l'application, lus un par un, sans Internet. */
import { Asset } from 'expo-asset';
import { File } from 'expo-file-system';
import { SQLiteStorage } from 'expo-sqlite/kv-store';
import { ASSETS } from './packs/assets';
import type { Pack } from './packs';

// place libérée : les versions précédentes téléchargeaient les cours dans cette base
new SQLiteStorage('oustadati-cours').clear().catch(() => undefined);

export async function readPack(key: string): Promise<Pack> {
  const asset = Asset.fromModule(ASSETS[key]);
  await asset.downloadAsync(); // copie locale du fichier embarqué
  return JSON.parse(await new File(asset.localUri ?? asset.uri).text()) as Pack;
}
