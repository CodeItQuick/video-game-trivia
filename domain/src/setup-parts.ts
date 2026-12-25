/**
The languages that a block of a setup can name, with the label that a screen reader says. QUIZ-1344.
*/
export const BLOCK_LABELS = {
    javascript: 'Code, JavaScript',
    typescript: 'Code, TypeScript',
    python: 'Code, Python',
    java: 'Code, Java',
    c: 'Code, C',
    sql: 'Code, SQL',
    html: 'Code, HTML',
    css: 'Code, CSS',
    bash: 'Commands, Bash',
    dockerfile: 'Dockerfile',
    json: 'JSON',
    yaml: 'YAML',
    diff: 'Diff',
    log: 'Log',
} as const;

export type BlockLanguage = keyof typeof BLOCK_LABELS;

export type SetupPart =
    | { kind: 'text'; text: string }
    | { kind: 'block'; text: string; language: BlockLanguage }
    | { kind: 'table'; header: string[]; rows: string[][] }
    | { kind: 'list'; items: string[] };

export const FENCE = '```';

const BLOCK = String.raw`${FENCE}(?<language>${Object.keys(BLOCK_LABELS).join('|')})\n(?<block>[^]*?)\n${FENCE}`;
// The header, the line `| --- | --- |` and one row or more. QUIZ-1345.
const TABLE = String.raw`(?<table>\|.*\|\n\|(?: *-+ *\|)+(?:\n\|.*\|)+)`;
const LIST = String.raw`(?<list>1\. .+(?:\n\d+\. .+)+)`;
const STRUCTURE = new RegExp(`^(?:${BLOCK}|${TABLE}|${LIST})$`, 'gm');

// ponytail: a cell cannot hold a `|`. Read `\|` when a question needs one.
const cellsOf = (row: string) => row.slice(1, -1).split('|').map(cell => cell.trim());

function tableOf(text: string): SetupPart {
    const [header = [], ...others] = text.split('\n').map(row => cellsOf(row));
    const isEven = others.every(row => row.length === header.length);
    return isEven ? { kind: 'table', header, rows: others.slice(1) } : { kind: 'text', text };
}

function listOf(text: string): SetupPart {
    const lines = text.split('\n');
    const isInOrder = lines.every((line, index) => line.startsWith(`${index + 1}. `));
    return isInOrder ? { kind: 'list', items: lines.map(line => line.slice(line.indexOf(' ') + 1)) } : { kind: 'text', text };
}

function structureOf({ language, block, table, list }: Record<string, string | undefined>): SetupPart {
    if (table !== undefined) {return tableOf(table);}
    if (list !== undefined) {return listOf(list);}
    return { kind: 'block', text: block!, language: language as BlockLanguage };
}

/**
The text, the blocks, the tables and the lists of a setup, in their order. One that this function
cannot read stays in the text: a block with no known language or no end, a table with an uneven row,
a list with a wrong number. The app then shows it as text, and
`domain/scripts/checks/setup-check.ts` fails the build.
*/
export function setupParts(setup: string): SetupPart[] {
    const parts: SetupPart[] = [];
    let end = 0;
    for (const match of setup.matchAll(STRUCTURE)) {
        parts.push({ kind: 'text', text: setup.slice(end, match.index).trim() }, structureOf(match.groups!));
        end = match.index + match[0].length;
    }
    parts.push({ kind: 'text', text: setup.slice(end).trim() });
    return parts.filter(part => part.kind !== 'text' || part.text !== '');
}
