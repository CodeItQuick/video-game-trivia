// Joins the failures of the question checks by question, with the key and a repair for each one. QUIZ-1332.
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { asQuestion, BANKS_FOLDER, readBankFile } from './read-bank.mjs';
import { REPOSITORY } from './run-script.mjs';

const { questionKey } = createRequire(import.meta.url)('../../server/src/domain/dist/question-key.js');

// A failure of the schema of an `id` or an `intent` has no number, so it gets this name.
const SCHEMA = 'question-schema';

/**
What to do for each rule that can fail `questions:check`. docs/question-quality/commands.md names the owner of each one.
*/
export const REPAIRS = {
    [SCHEMA]: 'Correct the id or the intent, as references/intent-and-identity.md of sharpening-quiz-questions says',
    QQ001: 'Write a different wrong answer',
    QQ002: 'Change the numbers so that no two answers overlap',
    QQ003: 'Put the smaller number of the range first',
    QQ025: 'Name the other answer by its content, and not by its position',
    QQ027: 'Write the learningObjective of the intent',
    QQ028: 'Write the rationale of each wrong answer in the intent',
    QQ029: 'Name a strong or moderate claim of the ledger of the area',
    QQ031: 'Write or correct the explanation, and run the explanation review of reviewing-question-clarity',
    QQ034: 'Add the question to docs/learning-objectives/mappings/<area>.json with its present version',
    QQ035: 'Run `npm run questions:review:blind -- <bank file> --changed --again`, and finish the review with reviewing-question-clarity',
    QQ036: 'Read the findings of the review, then revise or replace the question and review it again. Ask the user if the review needs a person',
    QQ037: 'State needsSoftwareKnowledge and reasoning in the intent, as docs/question-quality/difficulty.md says. Ask a recall question only in the junior or mid tier',
};

const LINE = /^(?:(QQ\d+) )?(?:Error {2})?(\S.*?\.ts) #(\d+)(?: [a-z]+)?: (.+)$/gm;
const isBlocking = ([line]) => !/^QQ\d+ (?:Warning|Review) {2}/.test(line) && !/ \(accepted: .+\)$/.test(line);

/**
The file of a place. The rules name it from the repository root, and the other checks from the folder of the banks.
*/
function fileOf(name) {
    const fromRoot = path.resolve(REPOSITORY, name);
    return existsSync(fromRoot) ? fromRoot : path.join(REPOSITORY, BANKS_FOLDER, name);
}

/**
One finding for each failure that names a question.
*/
export function findingsOf(results) {
    const banks = new Map();
    const keyAt = (file, index) => {
        // The name of a bank outside this repository gives no file, so its finding has no key.
        if (!banks.has(file)) {banks.set(file, existsSync(file) ? readBankFile(file).questions : []);}
        const raw = banks.get(file)[index - 1];
        return raw && questionKey(asQuestion(raw));
    };
    return results.filter(one => one.exitCode === 1).flatMap(({ check, output, errors = '' }) =>
        `${output}\n${errors}`.matchAll(LINE).filter(one => isBlocking(one)).map(([, rule = SCHEMA, name, index, message]) => {
            const file = fileOf(name);
            const question = `${path.basename(path.dirname(file))}/${path.basename(file)} #${index}`;
            return { rule, questionKey: keyAt(file, Number(index)), question, check, message: message.trim(), repair: REPAIRS[rule] ?? 'Correct what the message names' };
        }).toArray());
}

/**
The findings as text, with each question one time.
*/
export function findingsText(findings) {
    const groups = Map.groupBy(findings, one => one.questionKey ? `${one.question}  key ${one.questionKey}` : one.question);
    return [...groups].flatMap(([question, all]) => [question, ...all.flatMap(one => [`  ${one.rule}: ${one.message}`, `    Repair: ${one.repair}`])]).join('\n');
}
