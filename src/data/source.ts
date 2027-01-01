/** Web : chaque paquet de cours est un fichier de l'application, gardé par le navigateur après la première ouverture. */
import { LOADERS } from './packs/loaders';
import type { Pack } from './packs';

export const readPack = async (key: string): Promise<Pack> => { const m = await LOADERS[key](); return (m.default ?? m) as Pack; };
