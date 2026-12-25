import ts from 'typescript';
import { BLOCK_LABELS, FENCE, setupParts, type SetupPart } from '../../src/setup-parts.js';
import type { BankFile } from './question-check.js';
import type { RawQuestion } from '../../src/questioners/tiered-questioner.js';

type Block = Extract<SetupPart, { kind: 'block' }>;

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
    const errors = blocks
        .map(block => ({ language: block.language, error: syntaxError(block) }))
        .filter(({ error }) => error !== undefined)
        .map(({ language, error }) => `the ${language} block of the setup has a syntax error: ${error}`);
    const isOnPurpose = raw.intent?.hasSyntaxErrorOnPurpose === true;
    const checks: [boolean, string][] = [
        // A fence that `setupParts` did not read stays in a text, or in the block before it.
        [parts.some(part => part.text.includes(FENCE)), `a block of the setup does not close, or it names no known language. The languages are ${Object.keys(BLOCK_LABELS).join(', ')}`],
        [blocks.some(block => block.text.trim() === ''), 'a block of the setup is empty'],
        [[raw.question, raw.a, raw.b, raw.c, raw.e].some(text => text.includes(FENCE)), 'the question or an answer holds a block, and only the setup can hold one'],
        [isOnPurpose && errors.length === 0, 'the intent has hasSyntaxErrorOnPurpose, and no block of the setup has a syntax error that the build can find'],
    ];
    const problems = checks.filter(([failed]) => failed).map(([, text]) => text);
    return isOnPurpose ? problems : [...problems, ...errors];
}

/**
The blocks of code, logs and configuration that the app cannot show, and the code that does not parse. QUIZ-1344.
*/
export function setupProblems(files: BankFile[]): string[] {
    const problems = files.flatMap(({ file, questions }) => questions.flatMap((raw, index) =>
        problemsOfSetup(raw).map(problem => `${file} #${index + 1}: ${problem}`)));
    return problems;
}
