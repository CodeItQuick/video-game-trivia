/**
A text table. The first column is on the left, and each other column is on the right.
*/
export function table(rows) {
    const widths = rows[0].map((_, column) => Math.max(...rows.map(row => String(row[column]).length)));
    return rows.map(row => row.map((cell, column) => column === 0 ? String(cell).padEnd(widths[column]) : String(cell).padStart(widths[column])).join('  ')).join('\n');
}
