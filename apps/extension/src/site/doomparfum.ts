import { columns } from './contracts.ts';
import type { Dataset, Mapping, Row } from './contracts.ts';
import { csvLines, escapeFormula } from './csv.ts';

// Names follow the DoomParfum catalogue and provenance tables. See Perfume_Data_and_Parent_Handoff_Spec, PLAN-007.
export const COLUMNS = ['brand_name', 'perfume_name', 'edition_label', 'concentration_code', 'gender_label', 'release_year',
    'external_key', 'source_url', 'retrieved_at', 'terms_url', 'brand_source', 'row_status'] as const;
const mapped = ['brand_name', 'perfume_name', 'edition_label', 'concentration_code', 'gender_label', 'release_year', 'external_key', 'link'] as const;

const shown = (row: Row, field: number | null) => {
    const cell = field === null ? undefined : row.cells[field];
    return cell?.state === 'ok' && cell.value !== null ? String(cell.value).trim() : '';
};
function keys(data: Dataset, mapping: Mapping): string[] {
    const found = data.rows.map(row => {
        if (mapping.external_key !== null) return shown(row, mapping.external_key);
        if (row.sourceRecordId) return row.sourceRecordId;
        // A trimmed link looks unique inside one file but can repeat in the next one.
        return mapping.link !== null && !row.cells[mapping.link]?.trimmed ? shown(row, mapping.link) : '';
    });
    const uses = new Map<string, number>();
    for (const key of found) uses.set(key, (uses.get(key) ?? 0) + 1);
    return found.map(key => uses.get(key) === 1 ? key : '');
}

export function doomParfum(data: Dataset, mapping: Mapping) {
    const fields = columns(data);
    const chosen = mapped.map(name => mapping[name]).filter(index => index !== null);
    if (chosen.some(index => !fields[index]) || (mapping.link !== null && fields[mapping.link]!.type !== 'link')) throw Error('Choose columns in this dataset.');
    // The year keeps its raw column too, because an unclear year is left out of release_year. A ';' would split formula_escaped.
    const extras = fields.map((field, index) => ({ index, label: `raw_${field.label.replaceAll(';', '%3B')}` }))
        .filter(extra => !chosen.includes(extra.index) || extra.index === mapping.release_year);
    const externalKeys = keys(data, mapping);
    const incomplete: { row: number; missing: string[] }[] = [];
    let unclearYears = 0, unchecked = 0, complete = 0;
    const body = data.rows.map((row, index) => {
        const pageBrand = shown(row, mapping.brand_name);
        const brand = pageBrand || mapping.brandText;
        const year = shown(row, mapping.release_year);
        const clearYear = /^[1-9]\d{3}$/.test(year);
        if (year && !clearYear) unclearYears++;
        const values: Record<string, string> = {
            brand_name: brand, perfume_name: shown(row, mapping.perfume_name), edition_label: shown(row, mapping.edition_label),
            concentration_code: shown(row, mapping.concentration_code), gender_label: shown(row, mapping.gender_label),
            release_year: clearYear ? year : '', external_key: externalKeys[index]!, source_url: data.source,
            retrieved_at: new Date(data.createdAt).toISOString(), terms_url: data.approval.termsUrl, brand_source: pageBrand ? 'page' : brand ? 'owner' : ''
        };
        const missing = ['brand_name', 'perfume_name', 'external_key'].filter(name => !values[name]);
        if (missing.length) incomplete.push({ row: index + 1, missing });
        // Values that could not be read, and values from a column marked as doubtful.
        const doubtful = (index: number | null) => {
            const cell = index === null ? undefined : row.cells[index];
            return !!cell && (cell.state === 'ambiguous' || cell.state === 'invalid' || (cell.state === 'ok' && fields[index!]!.uncertain));
        };
        const check = [...mapped.filter(name => doubtful(mapping[name])).map(name => name === 'link' ? 'external_key' : name),
            ...extras.filter(extra => !chosen.includes(extra.index) && doubtful(extra.index)).map(extra => extra.label)];
        if (check.length) unchecked++;
        if (!missing.length && !check.length) complete++;
        values.row_status = [missing.length && `missing ${missing.join(' ')}`, check.length && `check ${check.join(' ')}`].filter(Boolean).join('; ') || 'complete';
        const cells = [...COLUMNS.map(name => ({ name: name as string, value: values[name]! })), ...extras.map(extra => ({ name: extra.label, value: shown(row, extra.index) }))]
            .map(cell => ({ name: cell.name, ...escapeFormula(cell.value) }));
        return [...cells.map(cell => cell.text), cells.filter(cell => cell.escaped).map(cell => cell.name).join(';')];
    });
    return { csv: csvLines([[...COLUMNS, ...extras.map(extra => extra.label), 'formula_escaped'], ...body]), incomplete, unclearYears, unchecked, complete };
}
