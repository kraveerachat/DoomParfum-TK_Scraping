import { Dataset } from './contracts.ts';
import type { Dataset as SiteDataset } from './contracts.ts';
import { bytes, LIMITS } from './policy.ts';

export type Header = { id: string; name: string; rows: number; status: 'complete' | 'partial'; createdAt: number; source: string; bytes: number };
const TOTAL_BYTES = 256 * 1024 * 1024;
let database: Promise<IDBDatabase> | undefined;
function db() {
    return database ??= new Promise((resolve, reject) => {
        const request = indexedDB.open('tks-owner-site-datasets', 1);
        request.onupgradeneeded = () => {
            request.result.createObjectStore('headers', { keyPath: 'id' });
            request.result.createObjectStore('datasets', { keyPath: 'id' });
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => { database = undefined; reject(Error('Saved data is unavailable.')); };
    });
}
async function transact<T>(mode: IDBTransactionMode, run: (tx: IDBTransaction, done: (value: T) => void) => void): Promise<T> {
    const instance = await db();
    return new Promise((resolve, reject) => {
        const tx = instance.transaction(['headers', 'datasets'], mode, { durability: 'strict' });
        let value: T;
        tx.onabort = () => reject(Error('Nothing was changed. Check the free disk space and try again.'));
        tx.oncomplete = () => resolve(value);
        run(tx, result => { value = result; });
    });
}
/** `live` runs inside the transaction, immediately before the write. */
export async function storeDataset(input: SiteDataset, authorize: () => Promise<unknown>, live: () => boolean) {
    const value = Dataset.parse(input);
    const size = bytes(JSON.stringify(value));
    if (size > LIMITS.itemBytes) throw Error('This selection is larger than 8 MB. Choose fewer columns or records.');
    await db();
    await authorize();
    let problem = '';
    await transact<void>('readwrite', tx => {
        const headers = tx.objectStore('headers');
        const request = headers.getAll();
        request.onsuccess = () => {
            const used = (request.result as Header[]).reduce((total, header) => total + header.bytes, size);
            if (!live()) problem = 'Access ended before saving. Nothing was saved.';
            else if (used > TOTAL_BYTES) problem = 'Saved data is full. Delete older datasets first.';
            if (problem) { tx.abort(); return; }
            headers.add({ id: value.id, name: value.name, rows: value.rows.length, status: value.status, createdAt: value.createdAt, source: value.source, bytes: size } satisfies Header);
            tx.objectStore('datasets').add(value);
        };
    }).catch(error => { throw problem ? Error(problem) : error; });
}
export function listDatasets() {
    return transact<Header[]>('readonly', (tx, done) => {
        const request = tx.objectStore('headers').getAll();
        request.onsuccess = () => done((request.result as Header[]).sort((a, b) => b.createdAt - a.createdAt));
    });
}
export async function loadDataset(id: string) {
    const found = await transact<unknown>('readonly', (tx, done) => {
        const request = tx.objectStore('datasets').get(id);
        request.onsuccess = () => done(request.result);
    });
    if (!found) throw Error('This dataset no longer exists.');
    return Dataset.parse(found);
}
export function deleteDataset(id: string) {
    return transact<void>('readwrite', tx => {
        tx.objectStore('headers').delete(id);
        tx.objectStore('datasets').delete(id);
    });
}
