import { z } from 'zod';
z.config({ jitless: true }); // MV3 CSP forbids generated JavaScript validators.
export const Actions = z.enum(['STATUS', 'START', 'CANCEL', 'PARENT', 'CHILD', 'CONFIRM', 'RESELECT', 'MANUAL', 'UNDO', 'EXCLUDE', 'INCLUDE']);
export const Request = z.strictObject({
    v: z.literal(1), requestId: z.string().min(8).max(80), action: Actions,
    tabId: z.number().int().nonnegative(), documentId: z.string().max(128), generation: z.number().int().nonnegative(),
    recordId: z.string().max(80).optional(), candidateRevision: z.number().int().nonnegative().optional()
});
export type RequestMessage = z.infer<typeof Request>;
export const View = z.strictObject({
    tabId: z.number().int(), documentId: z.string(), generation: z.number().int(), candidateRevision: z.number().int().nonnegative(), manualAvailable: z.boolean(),
    state: z.enum(['idle', 'selecting', 'locked', 'error']), count: z.number().int().nonnegative(),
    scope: z.string().max(256), confidence: z.enum(['none', 'manual', 'ambiguous', 'medium', 'high']),
    candidateIndex: z.number().int(), candidateTotal: z.number().int(), confirmed: z.boolean(),
    message: z.string().max(400), recordIds: z.array(z.string().max(80)).max(1200),
    excludedIds: z.array(z.string().max(80)).max(1200)
});
export type PickerView = z.infer<typeof View>;
export const Reply = z.strictObject({
    requestId: z.string(), ok: z.boolean(), view: View.optional(),
    error: z.strictObject({ code: z.enum(['DENIED', 'STALE_DOCUMENT', 'INVALID_MESSAGE', 'TIMEOUT', 'UNAVAILABLE', 'INVALID_SELECTION']), message: z.string().max(400), retryable: z.boolean() }).optional()
});
export type ReplyMessage = z.infer<typeof Reply>;
export const emptyView = (tabId = -1): PickerView => ({ tabId, documentId: '', generation: 0, candidateRevision: 0, manualAvailable: false, state: 'idle', count: 0, scope: 'No group selected', confidence: 'none', candidateIndex: 0, candidateTotal: 0, confirmed: false, message: 'Click the toolbar on an owned fixture, then Start Selection.', recordIds: [], excludedIds: [] });
export function timeout<T>(operation: Promise<T>, ms = 4000): Promise<T> {
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('TIMEOUT')), ms);
        operation.then(value => { clearTimeout(timer); resolve(value); }, error => { clearTimeout(timer); reject(error); });
    });
}
