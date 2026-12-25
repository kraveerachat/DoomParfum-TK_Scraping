/** Text a spreadsheet could run as a formula gets one leading apostrophe. */
export function escapeFormula(value: string | number | null): { text: string; escaped: boolean } {
    if (value === null) return { text: '', escaped: false };
    if (typeof value === 'number') return { text: String(value), escaped: false };
    const escaped = /^[\s\u200b-\u200d\ufeff]*[=+\-@\uff1d\uff0b\uff0d\uff20]/u.test(value) || /^[\t\r\n]/.test(value);
    return { text: escaped ? "'" + value : value, escaped };
}
const quote = (text: string) => '"' + text.replaceAll('"', '""') + '"';
export const csvLines = (rows: string[][]) => rows.map(row => row.map(quote).join(',') + '\r\n').join('');
/** Excel needs the mark to read Thai text as UTF-8. */
export const forExcel = (csv: string) => '\ufeff' + csv;
