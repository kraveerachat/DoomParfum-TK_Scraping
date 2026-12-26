import type { Dataset } from './contracts.ts';

function csvCell(input: string | number | boolean | null) {
    let value = input === null ? '' : String(input);
    if (typeof input === 'string' && (/^[\s\u200b\u200c\u200d\ufeff]*[=+\-@]/u.test(value) || /^[\t\r\n]/.test(value)))
        value = "'" + value;
    return '"' + value.replaceAll('"', '""') + '"';
}

export function serializeDataset(dataset: Dataset, format: 'csv' | 'json', selected?: string[]) {
    const ids = selected ? new Set(selected) : null;
    const rows = ids ? dataset.rows.filter(row => ids.has(row.id)) : dataset.rows;
    if (!rows.length || (selected && rows.length !== selected.length)) throw Error('Export selection changed.');
    if (format === 'json') {
        const { rows: sourceRows, ...metadata } = dataset;
        return JSON.stringify({ schema: 'tks.synthetic-export.v1', dataset: metadata, sourceRowCount: sourceRows.length,
            exportedRowCount: rows.length, rows }, null, 2) + '\n';
    }
    const fields = dataset.recipe.fields.filter(field => field.included);
    return [fields.map(field => csvCell(field.label)).join(','),
        ...rows.map(row => row.cells.map(cell => csvCell(cell.value)).join(','))].join('\r\n') + '\r\n';
}
