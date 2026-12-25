import { columns } from './contracts.ts';
import type { Dataset, ExportRequest } from './contracts.ts';
import { csvLines, escapeFormula, forExcel } from './csv.ts';
import { doomParfum } from './doomparfum.ts';
import { summarize } from './summary.ts';

const text = (value: string | number | null) => escapeFormula(value).text;
export function serialize(data: Dataset, request: ExportRequest): string {
    const fields = columns(data);
    if (request.format === 'doomparfum') return doomParfum(data, request.mapping).csv;
    if (request.format === 'summary') {
        const rows = summarize(data, request.field);
        return forExcel(csvLines([[text(fields[request.field]!.label), 'Records', 'State'], ...rows.map(row => [text(row.value), String(row.count), row.state])]));
    }
    const ids = request.selected && new Set(request.selected);
    const rows = ids ? data.rows.filter(row => ids.has(row.id)) : data.rows;
    if (!rows.length || (ids && rows.length !== ids.size)) throw Error('The selected rows changed. Select them again.');
    if (request.format === 'json') return JSON.stringify({ schema: 'tks.owner-site-export.v1', dataset: { ...data, rows }, totalRows: data.rows.length }, null, 2) + '\n';
    // An empty cell means the page shows nothing. A value that is there but could not be read is named in its own column.
    const unread = rows.map(row => row.cells.flatMap((cell, i) => cell.state === 'ambiguous' || cell.state === 'invalid' ? [fields[i]!.label] : []).join('; '));
    const extra = unread.some(Boolean);
    return forExcel(csvLines([[...fields.map(field => text(field.label)), ...(extra ? ['Needs checking'] : [])],
        ...rows.map((row, n) => [...row.cells.map(cell => text(cell.value)), ...(extra ? [text(unread[n]!)] : [])])]));
}
