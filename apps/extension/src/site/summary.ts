import { columns } from './contracts.ts';
import type { Cell, Dataset } from './contracts.ts';

export type SummaryRow = { value: string; state: Cell['state']; count: number };
/** Each distinct value of one column with its record count. Values without text stay in their own rows. */
export function summarize(data: Dataset, field: number): SummaryRow[] {
    if (!columns(data)[field]) throw Error('Choose a column in this dataset.');
    const counts = new Map<string, SummaryRow>();
    for (const row of data.rows) {
        const cell = row.cells[field]!;
        const value = cell.state === 'ok' ? String(cell.value) : '';
        const key = `${cell.state}\n${value}`;
        const entry = counts.get(key) ?? { value, state: cell.state, count: 0 };
        entry.count++;
        counts.set(key, entry);
    }
    return [...counts.values()].sort((a, b) => b.count - a.count || a.value.localeCompare(b.value) || a.state.localeCompare(b.state));
}
