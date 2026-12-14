import { Dataset } from './contracts.ts';
import type { Dataset as SyntheticDataset } from './contracts.ts';
import { bytes, validSession, LIMITS } from './scope.ts';
import type { Session } from './scope.ts';

type Entry =
    | { kind: 'dataset'; id: string; expiresAt: number; bytes: number; owner: string; value: SyntheticDataset }
    | { kind: 'export'; id: string; expiresAt: number; bytes: number; owner: string };
type Current = () => Promise<Session>;
let database: Promise<IDBDatabase> | undefined;
function db() {
    return database ??= new Promise((resolve, reject) => {
        const request = indexedDB.open('tks-development-fixture-datasets', 1);
        request.onupgradeneeded = () => request.result.createObjectStore('entries', { keyPath: 'id' });
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => { database = undefined; reject(Error('Development database unavailable.')); };
        request.onblocked = () => reject(Error('Close the older development data workspace.'));
    });
}

async function transact<T>(authorize: Current, update: (entries: Entry[], store: IDBObjectStore, session: Session) => T,
    beforeWrite: () => boolean = () => true): Promise<T> {
    const instance = await db();
    const session = await authorize();
    return new Promise((resolve, reject) => {
        const tx = instance.transaction('entries', 'readwrite', { durability: 'strict' });
        const store = tx.objectStore('entries');
        const request = store.getAll();
        let value: T;
        let failure: Error | undefined;
        request.onsuccess = () => {
            try {
                const now = Date.now();
                if (!validSession(session, now) || !beforeWrite()) throw Error('Authorization changed before the local transaction.');
                const entries = (request.result as Entry[]).filter(entry => {
                    if (entry.expiresAt <= now) { store.delete(entry.id); return false; }
                    if (entry.owner !== session.sessionId) throw Error('Dataset belongs to another development run.');
                    return true;
                });
                value = update(entries, store, session);
            } catch (error) {
                failure = error instanceof Error ? error : Error('Development transaction rejected.');
                tx.abort();
            }
        };
        tx.onabort = () => reject(failure ?? Error('Local transaction rolled back. Check data limits and try again.'));
        tx.oncomplete = () => {
            if (!validSession(session) || !beforeWrite()) reject(Error('Development authorization ended during the local transaction.'));
            else resolve(value);
        };
    });
}

function budget(entries: Entry[], added: number) {
    if (added > LIMITS.itemBytes || entries.reduce((total, entry) => total + entry.bytes, added) > LIMITS.profileBytes)
        throw Error('Disposable data and export budget exceeded.');
}
function dataset(entries: Entry[], id: string, session: Session): SyntheticDataset {
    const entry = entries.find(item => item.kind === 'dataset' && item.id === id);
    if (!entry || entry.kind !== 'dataset') throw Error('Dataset unavailable or expired.');
    const value = Dataset.parse(entry.value);
    if (value.selection.sessionId !== session.sessionId || value.expiresAt <= Date.now())
        throw Error('Dataset provenance is not current.');
    return value;
}

export async function storeDataset(input: SyntheticDataset, authorize: Current, live: () => boolean) {
    const value = Dataset.parse(input);
    const size = bytes(JSON.stringify(value));
    await transact(authorize, (entries, store, session) => {
        if (value.selection.sessionId !== session.sessionId || value.expiresAt <= Date.now()) throw Error('Dataset scope ended.');
        budget(entries, size);
        store.add({ kind: 'dataset', id: value.id, expiresAt: value.expiresAt, bytes: size, owner: session.sessionId, value } satisfies Entry);
    }, live);
}
export function listDatasets(authorize: Current) {
    return transact(authorize, (entries, _store, session) => entries
        .filter(entry => entry.kind === 'dataset').map(entry => {
            const data = dataset(entries, entry.id, session);
            return { id: data.id, name: data.name, rows: data.rows.length, status: data.status, createdAt: data.createdAt };
        }).sort((a, b) => b.createdAt - a.createdAt));
}
export function loadDataset(id: string, authorize: Current) {
    return transact(authorize, (entries, _store, session) => dataset(entries, id, session));
}
export function deleteDataset(id: string, authorize: Current) {
    return transact(authorize, (entries, store, session) => {
        const owned = dataset(entries, id, session);
        store.delete(owned.id);
    });
}
export function reserveDownload(id: string, size: number, authorize: Current) {
    return transact(authorize, (entries, store, session) => {
        const owned = dataset(entries, id, session);
        budget(entries, size);
        // Keep the reservation for the full artifact lifetime, including after dataset deletion.
        store.add({ kind: 'export', id: crypto.randomUUID(), expiresAt: owned.expiresAt, bytes: size, owner: session.sessionId } satisfies Entry);
    });
}
