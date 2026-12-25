import ts from 'typescript';
import { BLOCK_LABELS, FENCE, setupParts, type SetupPart } from '../../src/setup-parts.js';
import type { BankFile } from './question-check.js';
import type { RawQuestion } from '../../src/questioners/tiered-questioner.js';

type Block = Extract<SetupPart, { kind: 'block' }>;

// A line that starts or ends with `|` is a row, and one that starts with `1. ` is a step. QUIZ-1345.
const ROW = /^[ \t]*\||\|[ \t]*$/m;
const STEP = /^[ \t]*\d+\.[ \t]/m;

function scriptError(code: string, fileName: string): string | undefined {
    const { diagnostics = [] } = ts.transpileModule(code, { fileName, reportDiagnostics: true, compilerOptions: { allowJs: true, jsx: ts.JsxEmit.Preserve, target: ts.ScriptTarget.ESNext } });
    const [first] = diagnostics;
    return first && ts.flattenDiagnosticMessageText(first.messageText, ' ');
}

/**
The syntax error of a block, or undefined. The build has a parser for these three languages only.
*/
function syntaxError({ language, text }: Block): string | undefined {
    if (language === 'javascript') {return scriptError(text, 'block.jsx');}
    if (language === 'typescript') {return scriptError(text, 'block.ts');}
    if (language !== 'json') {return undefined;}
    try {
        JSON.parse(text);
        return undefined;
    } catch (error) {
        return (error as Error).message;
    }
}

function problemsOfSetup(raw: RawQuestion): string[] {
    const parts = setupParts(raw.setup ?? '');
    const blocks = parts.filter(part => part.kind === 'block');
    // What `setupParts` could not read stays in a text.
    const texts = parts.filter(part => part.kind === 'text').map(part => part.text);
    const cells = parts.filter(part => part.kind === 'table').flatMap(({ header, rows }) => [header, ...rows].flat());
    const errors = blocks
        .map(block => ({ language: block.language, error: syntaxError(block) }))
        .filter(({ error }) => error !== undefined)
        .map(({ language, error }) => `the ${language} block of the setup has a syntax error: ${error}`);
    const isOnPurpose = raw.intent?.hasSyntaxErrorOnPurpose === true;
    const checks: [boolean, string][] = [
        // An unread fence can also be in the block before it.
        [[...texts, ...blocks.map(block => block.text)].some(text => text.includes(FENCE)), `a block of the setup does not close, or it names no known language. The languages are ${Object.keys(BLOCK_LABELS).join(', ')}`],
        [blocks.some(block => block.text.trim() === ''), 'a block of the setup is empty'],
        [texts.some(text => ROW.test(text)), 'a table of the setup is malformed. It needs a header, a line such as | --- | --- |, and one row or more. Each line starts and ends with |, and has the same number of cells'],
        [cells.includes(''), 'a cell of a table is empty. Write a word such as none'],
        [texts.some(text => STEP.test(text)), 'a list of the setup is malformed. It needs two items or more, with the numbers 1., 2., 3. and no gap'],
        [[raw.question, raw.a, raw.b, raw.c, raw.e].some(text => text.includes(FENCE) || ROW.test(text) || STEP.test(text)), 'the question or an answer holds a block, a table or a list, and only the setup can hold one'],
        [isOnPurpose && errors.length === 0, 'the intent has hasSyntaxErrorOnPurpose, and no block of the setup has a syntax error that the build can find'],
    ];
    const problems = checks.filter(([failed]) => failed).map(([, text]) => text);
    return isOnPurpose ? problems : [...problems, ...errors];
}

/**
The blocks, the tables and the lists that the app cannot show, and the code that does not parse. QUIZ-1344.
*/
export function setupProblems(files: BankFile[]): string[] {
    const problems = files.flatMap(({ file, questions }) => questions.flatMap((raw, index) =>
        problemsOfSetup(raw).map(problem => `${file} #${index + 1}: ${problem}`)));
    return problems;
}
