"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FENCE = exports.BLOCK_LABELS = void 0;
exports.setupParts = setupParts;
/**
The languages that a block of a setup can name, with the label that a screen reader says. QUIZ-1344.
*/
exports.BLOCK_LABELS = {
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
};
exports.FENCE = '```';
const BLOCK = new RegExp(String.raw `^${exports.FENCE}(${Object.keys(exports.BLOCK_LABELS).join('|')})\n([^]*?)\n${exports.FENCE}$`, 'm');
/**
The text and the blocks of a setup, in their order. A block that names no known language, or that
never closes, stays in the text with its fence. The app then shows it as text, and
`domain/scripts/checks/setup-check.ts` fails the build.
*/
function setupParts(setup) {
    // The two groups of BLOCK put a language and a content between two texts.
    const pieces = setup.split(BLOCK);
    const parts = pieces.map((piece, index) => index % 3 === 2
        ? { kind: 'block', text: piece, language: pieces[index - 1] }
        : { kind: 'text', text: piece.trim() });
    return parts.filter((part, index) => index % 3 !== 1 && (part.kind === 'block' || part.text !== ''));
}
