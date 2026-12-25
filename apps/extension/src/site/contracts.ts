import { z } from 'zod';
import { ApprovalForm, Basis, bytes, blockedReason, LIMITS, PROFILE, uuid } from './policy.ts';

const id = z.string().regex(uuid);
const count = z.number().int().nonnegative();
const fieldKey = z.string().regex(/^[a-z][a-z0-9-]{0,79}$/);
const name = z.string().trim().min(1).max(80);
const Text = z.string().refine(value => bytes(value) <= LIMITS.fieldBytes);
const address = z.string().max(4000).refine(value => !blockedReason(value));

export const fieldTypes = ['text', 'number', 'link'] as const;
/** `uncertain` marks a column whose values may belong to different things. The page reader sets it and a save must repeat it. */
export const Field = z.strictObject({ id: fieldKey, sourceId: fieldKey, label: name, type: z.enum(fieldTypes),
    required: z.boolean(), included: z.boolean(), keepQuery: z.boolean(), uncertain: z.boolean() });
export type Field = z.infer<typeof Field>;
export const Recipe = z.strictObject({ id, revision: count, fields: z.array(Field).min(1).max(LIMITS.fields) })
    .refine(recipe => {
        const used = recipe.fields.filter(field => field.included);
        return used.length > 0 && new Set(recipe.fields.map(field => field.id)).size === recipe.fields.length &&
            new Set(used.map(field => field.label.toLowerCase())).size === used.length;
    }, 'Include a column and give every column its own name.');
export type Recipe = z.infer<typeof Recipe>;
export const Suggestion = z.strictObject({ id: fieldKey, label: name, path: z.string().min(1).max(600), type: z.enum(fieldTypes), image: z.boolean(),
    available: count, missing: count, ambiguous: count, trimmed: count, doubt: z.enum(['', 'position', 'repeated', 'optional', 'mixed']) });
export type Suggestion = z.infer<typeof Suggestion>;
/** `trimmed` records that a query or fragment was removed, so no key may be derived from the link. */
export const Cell = z.strictObject({ raw: Text.nullable(), value: z.union([Text, z.number(), z.null()]),
    state: z.enum(['ok', 'missing', 'ambiguous', 'invalid']), trimmed: z.boolean() });
export type Cell = z.infer<typeof Cell>;
export const Row = z.strictObject({ id, sourceRecordId: z.string().min(1).max(128).nullable(), cells: z.array(Cell).max(LIMITS.fields) });
export type Row = z.infer<typeof Row>;
export const SelectionRef = z.strictObject({ id, leaseId: id, tabId: count, documentId: z.string().min(1).max(128), generation: count,
    candidateRevision: count, count: z.number().int().min(1).max(LIMITS.rows) });
export type SelectionRef = z.infer<typeof SelectionRef>;
export const Preview = z.strictObject({ selection: SelectionRef, recipeId: id, suggestions: z.array(Suggestion).min(1).max(LIMITS.fields), rows: z.array(Row).max(5),
    dropped: count, limited: z.boolean().default(false) });
export type Preview = z.infer<typeof Preview>;
export const Dataset = z.strictObject({
    schema: z.literal(1), id, name: z.string().min(1).max(400), createdAt: count, profile: z.literal(PROFILE),
    approval: z.strictObject({ id, siteId: id, revision: z.number().int().positive(), origin: address, termsUrl: z.string().max(1000), basis: Basis }),
    source: address, recipe: Recipe, rows: z.array(Row).min(1).max(LIMITS.rows), status: z.enum(['complete', 'partial'])
}).refine(data => {
    const width = data.recipe.fields.filter(field => field.included).length;
    return data.rows.every(row => row.cells.length === width) && new Set(data.rows.map(row => row.id)).size === data.rows.length;
});
export type Dataset = z.infer<typeof Dataset>;
export const columns = (data: Pick<Dataset, 'recipe'>) => data.recipe.fields.filter(field => field.included);

/** What the content script needs to recheck the approval on its own. */
export const Permit = z.strictObject({ leaseId: id, approvalId: id, origin: address, pathPrefix: z.string().max(400), url: address,
    extract: z.boolean(), issuedAt: count, expiresAt: count });
export type Permit = z.infer<typeof Permit>;
const tab = { tabId: count, documentId: z.string().min(1).max(128) };
export const ContentRequest = z.discriminatedUnion('op', [
    z.strictObject({ op: z.literal('preview'), ...tab }),
    z.strictObject({ op: z.literal('extract'), selection: SelectionRef, recipe: Recipe, deadline: count }),
    z.strictObject({ op: z.literal('validate'), selection: SelectionRef, recipe: Recipe, deadline: count })
]);
export const PanelRequest = z.discriminatedUnion('op', [
    z.strictObject({ op: z.literal('site'), tabId: count }),
    z.strictObject({ op: z.literal('review'), tabId: count }),
    z.strictObject({ op: z.literal('preview'), ...tab }),
    z.strictObject({ op: z.literal('extract'), selection: SelectionRef, recipe: Recipe }),
    z.strictObject({ op: z.literal('workspace') })
]);
export const ApprovalRequest = z.discriminatedUnion('op', [
    z.strictObject({ op: z.literal('list') }),
    z.strictObject({ op: z.literal('create'), form: ApprovalForm }),
    z.strictObject({ op: z.literal('revoke'), id })
]);
const column = z.number().int().min(0).max(LIMITS.fields - 1);
export const Mapping = z.strictObject({ brand_name: column.nullable(), perfume_name: column.nullable(), edition_label: column.nullable(),
    concentration_code: column.nullable(), gender_label: column.nullable(), release_year: column.nullable(),
    external_key: column.nullable(), link: column.nullable(), brandText: z.string().trim().max(200) });
export type Mapping = z.infer<typeof Mapping>;
const selected = z.array(id).min(1).max(LIMITS.rows).optional();
export const ExportRequest = z.discriminatedUnion('format', [
    z.strictObject({ format: z.literal('csv'), selected }),
    z.strictObject({ format: z.literal('json'), selected }),
    z.strictObject({ format: z.literal('summary'), field: column }),
    z.strictObject({ format: z.literal('doomparfum'), mapping: Mapping })
]);
export type ExportRequest = z.infer<typeof ExportRequest>;
export const WorkspaceRequest = z.discriminatedUnion('op', [
    z.strictObject({ op: z.literal('list') }),
    z.strictObject({ op: z.literal('load'), id }),
    z.strictObject({ op: z.literal('delete'), id }),
    z.strictObject({ op: z.literal('export'), id, request: ExportRequest })
]);
