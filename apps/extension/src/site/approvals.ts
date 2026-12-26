import { z } from 'zod';
import { createApproval, currentApproval, newest } from './policy.ts';
import type { Approval, Revocations } from './policy.ts';

const KEY = 'tks-site-approvals';
const MAX_RECORDS = 2000;
const State = z.strictObject({ approvals: z.array(z.unknown()).max(MAX_RECORDS), revoked: z.record(z.string(), z.number()) });
type State = { approvals: unknown[]; revoked: Revocations };

// Content scripts run beside page code, so they must never read or write approvals.
let guarded: Promise<void> | undefined;
const guard = () => guarded ??= chrome.storage.local.setAccessLevel({ accessLevel: 'TRUSTED_CONTEXTS' })
    .catch(error => { guarded = undefined; throw error; });

/** Rejects when storage cannot be read or is malformed; callers must treat that as a denial. */
export async function readState(): Promise<State> {
    await guard();
    const stored = (await chrome.storage.local.get(KEY))[KEY];
    return stored === undefined ? { approvals: [], revoked: {} } : State.parse(stored);
}
export async function approvalFor(url: string): Promise<Approval | undefined> {
    const { approvals, revoked } = await readState();
    return currentApproval(approvals, revoked, url);
}

let writes: Promise<unknown> = Promise.resolve();
function update<T>(change: (state: State) => T): Promise<T> {
    const next = writes.catch(() => undefined).then(async () => {
        const state = await readState();
        const result = change(state);
        await chrome.storage.local.set({ [KEY]: state });
        return result;
    });
    writes = next;
    return next;
}
export const approve = (form: unknown) => update(state => {
    const approval = createApproval(form, state.approvals);
    // One record more would make the stored state unreadable and block revocation too.
    if (state.approvals.length >= MAX_RECORDS) throw Error('The approval list is full.');
    state.approvals.push(approval);
    return approval;
});
export const revoke = (id: string) => update(state => {
    if (!state.approvals.some(record => (record as Partial<Approval> | null)?.id === id)) throw Error('Approval not found.');
    state.revoked[id] ??= Date.now();
});
/** The newest approval of every site, for the approval page. */
export async function listApprovals() {
    const { approvals, revoked } = await readState();
    const origins = new Set(approvals.map(record => (record as Partial<Approval> | null)?.origin).filter(origin => typeof origin === 'string'));
    return [...origins].flatMap(origin => {
        const approval = newest(approvals, origin);
        return approval ? [{ approval, revokedAt: revoked[approval.id] ?? null }] : [];
    });
}
