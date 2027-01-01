/** Base IndexedDB du navigateur pour les profils et le travail des élèves. */
let open: Promise<IDBDatabase> | undefined;
const db = () => (open ??= new Promise((ok, ko) => {
  const r = indexedDB.open('oustadati-eleves', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('kv');
  r.onsuccess = () => ok(r.result);
  r.onerror = () => ko(r.error);
}));
async function run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const d = await db();
  return new Promise((ok, ko) => { const tx = d.transaction('kv', mode); const r = fn(tx.objectStore('kv')); tx.oncomplete = () => ok(r.result); tx.onerror = tx.onabort = () => ko(tx.error); });
}
export const storage = {
  get: async (key: string): Promise<string | null> => ((await run('readonly', (s) => s.get(key))) as string | undefined) ?? null,
  set: async (key: string, value: string): Promise<void> => { await run('readwrite', (s) => s.put(value, key)); },
  remove: async (key: string): Promise<void> => { await run('readwrite', (s) => s.delete(key)); },
};
