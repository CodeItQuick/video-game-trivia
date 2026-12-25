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
    | { kind: 'block'; text: string; language: BlockLanguage };

export const FENCE = '```';

const BLOCK = new RegExp(String.raw`^${FENCE}(${Object.keys(BLOCK_LABELS).join('|')})\n([^]*?)\n${FENCE}$`, 'm');

/**
The text and the blocks of a setup, in their order. A block that names no known language, or that
never closes, stays in the text with its fence. The app then shows it as text, and
`domain/scripts/checks/setup-check.ts` fails the build.
*/
export function setupParts(setup: string): SetupPart[] {
    // The two groups of BLOCK put a language and a content between two texts.
    const pieces = setup.split(BLOCK);
    const parts = pieces.map((piece, index): SetupPart => index % 3 === 2
        ? { kind: 'block', text: piece, language: pieces[index - 1] as BlockLanguage }
        : { kind: 'text', text: piece.trim() });
    return parts.filter((part, index) => index % 3 !== 1 && (part.kind === 'block' || part.text !== ''));
}
