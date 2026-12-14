import { z } from 'zod';
import { LIMITS, PROFILE, OWNER_DECISION_SHA256, SCOPE_REVISION, bytes, uuid, fixturePath } from './scope.ts';

z.config({ jitless: true });
const id = z.string().regex(uuid);
const clock = z.number().int().nonnegative();
const revision = z.number().int().nonnegative();
const key = z.string().regex(/^[a-z][a-z0-9-]{0,79}$/);
const name = z.string().trim().min(1).max(80);
const selectionFields = {
    id, sessionId: id, tabId: revision, documentId: z.string().min(1).max(128),
    generation: revision, candidateRevision: revision, count: z.number().int().min(1).max(LIMITS.rows)
};
export const SelectionRef = z.strictObject({ ...selectionFields, source: z.string().refine(s => !!fixturePath(s)) });
export type SelectionRef = z.infer<typeof SelectionRef>;
export const fieldTypes = ['text', 'number', 'boolean', 'link'] as const;
export const Field = z.strictObject({
    id: key, sourceId: key, label: name, type: z.enum(fieldTypes), required: z.boolean(), included: z.boolean()
});
export type Field = z.infer<typeof Field>;
export const Recipe = z.strictObject({
    id, revision, fields: z.array(Field).min(1).max(LIMITS.fields)
}).refine(recipe => new Set(recipe.fields.map(f => f.id)).size === recipe.fields.length &&
    new Set(recipe.fields.filter(f => f.included).map(f => f.label.toLowerCase())).size === recipe.fields.filter(f => f.included).length &&
    recipe.fields.some(f => f.included), 'Include a field and use distinct column names.');
export type Recipe = z.infer<typeof Recipe>;
export const Suggestion = z.strictObject({
    id: key, label: name, path: z.string().min(1).max(96), type: z.enum(fieldTypes),
    available: clock, missing: clock, ambiguous: clock, cardinality: z.strictObject({ min: clock, max: clock })
});
export type Suggestion = z.infer<typeof Suggestion>;
const CellText = z.string().refine(value => bytes(value) <= LIMITS.fieldBytes);
export const Cell = z.strictObject({
    raw: CellText.nullable(), value: z.union([CellText, z.number(), z.boolean(), z.null()]),
    state: z.enum(['ok', 'missing', 'ambiguous', 'invalid'])
});
export type Cell = z.infer<typeof Cell>;
export const Row = z.strictObject({ id, sourceRecordId: key.nullable(), cells: z.array(Cell).max(LIMITS.fields) });
export type Row = z.infer<typeof Row>;
export const Preview = z.strictObject({
    selection: SelectionRef, recipeId: id, suggestions: z.array(Suggestion).min(1).max(LIMITS.fields),
    rows: z.array(Row).max(5)
});
export type Preview = z.infer<typeof Preview>;
export const Dataset = z.strictObject({
    schema: z.literal(1), id, name, createdAt: clock, expiresAt: clock, profile: z.literal(PROFILE),
    scopeRevision: z.literal(SCOPE_REVISION), ownerDecisionSha256: z.literal(OWNER_DECISION_SHA256),
    modality: z.enum(['fixture-browser', 'isolated-memory-integration']),
    selection: SelectionRef.or(z.strictObject({ ...selectionFields, source: z.literal('memory:repository-authored') })),
    recipe: Recipe, fieldEvidence: z.array(Suggestion).min(1).max(LIMITS.fields), rows: z.array(Row).min(1).max(LIMITS.rows),
    status: z.enum(['complete', 'partial'])
}).refine(d => {
    const fields = d.recipe.fields.filter(f => f.included);
    return (d.modality === 'fixture-browser' ? !!fixturePath(d.selection.source) : d.selection.source === 'memory:repository-authored') &&
        fields.every(f => d.fieldEvidence.some(source => source.id === f.sourceId)) &&
        d.rows.length === d.selection.count && new Set(d.rows.map(r => r.id)).size === d.rows.length &&
        d.rows.every(row => row.cells.length === fields.length) && d.createdAt < d.expiresAt &&
        d.expiresAt <= d.createdAt + LIMITS.retention;
});
export type Dataset = z.infer<typeof Dataset>;
export const ContentRequest = z.discriminatedUnion('op', [
    z.strictObject({ op: z.literal('preview'), tabId: revision, documentId: z.string().min(1) }),
    z.strictObject({ op: z.literal('extract'), selection: SelectionRef, recipe: Recipe, deadline: clock }),
    z.strictObject({ op: z.literal('validate'), selection: SelectionRef, recipe: Recipe, deadline: clock })
]);
export const PanelRequest = z.discriminatedUnion('op', [
    z.strictObject({ op: z.literal('preview'), tabId: revision, documentId: z.string().min(1) }),
    z.strictObject({ op: z.literal('extract'), selection: SelectionRef, recipe: Recipe }),
    z.strictObject({ op: z.literal('workspace') })
]);
export const WorkspaceRequest = z.discriminatedUnion('op', [
    z.strictObject({ op: z.literal('list') }),
    z.strictObject({ op: z.literal('load'), id }),
    z.strictObject({ op: z.literal('delete'), id }),
    z.strictObject({ op: z.literal('export'), id, format: z.enum(['csv', 'json']), selected: z.array(id).min(1).max(LIMITS.rows).optional() })
]);
