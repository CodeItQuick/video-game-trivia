// The one reader of a bank file. QUIZ-1214.
//
// The skill scripts import it with plain Node, with no build and no node_modules.
// The domain commands import it with ts-node. Its types are in read-bank.d.mts.
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { compileFunction } from 'node:vm';

/**
The folder of the banks, from the repository root. QUIZ-1166 changes this line.
*/
export const BANKS_FOLDER = 'domain/src';

const DISPLAYED = ['a', 'b', 'c', 'e'];

const QUESTION_FIELD = /(?<![\w.$])question["']?\s*:/;

function withoutTypes(text) {
    // Node prints a warning on the first use, and a gate has to keep its output clean.
    const { emitWarning } = process;
    process.emitWarning = () => {};
    try {
        return stripTypeScriptTypes(text);
    } finally {
        process.emitWarning = emitWarning;
    }
}

// The comments and the imports at the top of a file. An import line inside a template is text,
// and an import below another statement is an error.
const TOP = /^(?:\s+|\/\/.*|\/\*[^]*?\*\/|import\s[^;]*;)*/;
const EXPORT_INSIDE_TEXT = /__bankExports\.\w+ = |= __bankExports\.\w/;

/**
Runs the text of a bank, and gives what it exports. A bank is data, so it needs no import.
Each line keeps its number, because an error names it.
*/
function exportsOf(javascript) {
    const body = javascript
        .replace(TOP, top => top.replaceAll(/[^\n]/g, ' '))
        .replaceAll(/^[ \t]*export default\s/gm, '__bankExports.default = ')
        .replaceAll(/^[ \t]*export const (\w+)/gm, 'const $1 = __bankExports.$1');
    const exported = {};
    compileFunction(body, ['__bankExports'])(exported);
    return exported;
}

const isFilled = text => typeof text === 'string' && text.trim() !== '';
// One readable question, or one item with a key, makes a list a list of questions. Each other item then has to be one.
const isQuestionList = value => Array.isArray(value) && value.some(one => one?.question !== undefined || one?.c !== undefined);

/**
Adds the line to an error, when Node gives one: the type stripper starts the stack with it.
*/
function withLine(read) {
    try {
        return read();
    } catch (error) {
        const line = /(?:^:(\d+)\n)|(?:<anonymous>:(\d+):\d+)/.exec(error.stack)?.slice(1).find(Boolean);
        throw line ? new Error(`line ${line}: ${error.message}`, { cause: error }) : error;
    }
}

/**
Reads the text of a bank file.

`kind` is `none` for a file with no question, such as a category file. It is
`survey` for items that have no key. A text that holds a question and that this
module cannot read is an error, and never an empty bank.
*/
export function readBankText(text) {
    const javascript = withLine(() => withoutTypes(text.replace(/^\u{FEFF}/u, '')));
    if (!QUESTION_FIELD.test(javascript)) {return { kind: 'none', questions: [] };}
    const exported = withLine(() => exportsOf(javascript));
    const lists = new Set(Object.values(exported).filter(value => isQuestionList(value)));
    if (lists.size > 1) {throw new Error('it exports two lists of questions, and a bank file holds one');}
    const [list] = lists;
    if (!list) {throw new Error('it holds a question, but it exports no list in which each item has a question');}
    // `findIndex` visits an array hole, and `every` does not.
    const unreadable = list.findIndex(one => !isFilled(one?.question));
    if (unreadable !== -1) {throw new Error(`question #${unreadable + 1} has no text in the question`);}
    if (list.every(one => one.c === undefined)) {return { kind: 'survey', questions: [] };}
    for (const [index, one] of list.entries()) {
        const missing = DISPLAYED.filter(slot => !isFilled(one[slot]));
        if (missing.length > 0) {throw new Error(`question #${index + 1} has no text in the answer ${missing.join(', ')}`);}
    }
    if (EXPORT_INSIDE_TEXT.test(JSON.stringify(list))) {throw new Error('a question holds a line of code that starts with an export, and this reader changes it');}
    return { kind: 'bank', questions: list };
}

/**
Reads one bank file. An error names the file.
*/
export function readBankFile(file) {
    try {
        return readBankText(readFileSync(file, 'utf8'));
    } catch (error) {
        throw new Error(`cannot read ${file}: ${error.message}`, { cause: error });
    }
}

/**
The words that decide whether a question changed. A tag, an explanation or an intent is not one.
*/
export const wordsOf = raw => JSON.stringify([raw.setup ?? '', raw.question, raw.a, raw.b, raw.c, raw.e]);

/**
The question as the server reads it, for `questionKey` and `textKey` of domain/src/question-key.ts.
*/
export function asQuestion(raw) {
    const answers = [raw.a, raw.b, raw.c, '', raw.e, ''];
    return { message: () => raw.question, answer: slot => answers[slot], id: () => raw.id };
}
