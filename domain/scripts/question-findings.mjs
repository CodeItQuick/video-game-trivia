// Joins the failures of the question checks by question, with the key and a repair for each one. QUIZ-1332.
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { asQuestion, BANKS_FOLDER, readBankFile } from './read-bank.mjs';
import { REPOSITORY } from './run-script.mjs';

const { questionKey } = createRequire(import.meta.url)('../../server/src/domain/dist/question-key.js');

// A failure of the schema of an `id` or an `intent` has no number, so it gets this name.
const SCHEMA = 'question-schema';
// A problem of a catalogue or of a mapping names a file and no question, so it has a name too. E105, finding H2.
const OBJECTIVES = 'objective-schema';

/**
What to do for each rule that can fail `questions:check`. docs/question-quality/commands.md names the owner of each one.
*/
export const REPAIRS = {
    [SCHEMA]: 'Correct the id or the intent, as references/intent-and-identity.md of sharpening-quiz-questions says',
    [OBJECTIVES]: 'Correct the entry that the message names, as docs/learning-objectives/README.md says',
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

const LINE = /^(?:(QQ\d+) )?(?:(Error|Warning|Review) {2})?(\S.*?\.ts) #(\d+)(?: [a-z]+)?: (.+)$/gm;
const isAccepted = ([line]) => / \(accepted: .+\)$/.test(line);
const severityOf = level => level === 'Warning' || level === 'Review' ? 'advisory' : 'blocking';

/**
The file of a place. The rules name it from the repository root, and the other checks from the folder of the banks.
*/
function fileOf(name) {
    const fromRoot = path.resolve(REPOSITORY, name);
    return existsSync(fromRoot) ? fromRoot : path.join(REPOSITORY, BANKS_FOLDER, name);
}

/**
One finding for each problem of a catalogue or a mapping. A problem that names no such file, such as an absent ledger, keeps its whole text.
*/
function objectiveFindings({ check, output, errors = '' }) {
    const named = `${output}\n${errors}`.matchAll(/^(?:cannot read )?(docs\/learning-objectives\/\S+\.json): (.+)$/gm).toArray();
    const problems = named.length > 0 ? named.map(([, file, message]) => ({ file, message })) : [{ file: 'docs/learning-objectives', message: errors.trim() }];
    return problems.map(({ file, message }) => ({ severity: 'blocking', rule: OBJECTIVES, question: file, check, message, repair: REPAIRS[OBJECTIVES] }));
}

/**
One finding for each failure that names a question, and for each problem of the objectives. `blocking` fails the command.
With `withAdvice`, each open Warning and Review of a rule is an `advisory` finding too, and it fails nothing.
*/
export function findingsOf(results, { withAdvice = false } = {}) {
    const banks = new Map();
    const keyAt = (file, index) => {
        // The name of a bank outside this repository gives no file, so its finding has no key.
        if (!banks.has(file)) {banks.set(file, existsSync(file) ? readBankFile(file).questions : []);}
        const raw = banks.get(file)[index - 1];
        return raw && questionKey(asQuestion(raw));
    };
    const failed = results.filter(one => one.exitCode === 1);
    // The advice is in the output of a check that passed too, and a blocking line there is no failure.
    const isAsked = ({ exitCode }, level) => severityOf(level) === 'blocking' ? exitCode === 1 : withAdvice;
    const ofQuestions = results.flatMap(({ check, exitCode, output, errors = '' }) =>
        `${output}\n${errors}`.matchAll(LINE).filter(one => !isAccepted(one) && isAsked({ exitCode }, one[2])).map(([, rule = SCHEMA, level, name, index, message]) => {
            const file = fileOf(name);
            const question = `${path.basename(path.dirname(file))}/${path.basename(file)} #${index}`;
            const severity = severityOf(level);
            const other = severity === 'blocking' ? 'Correct what the message names' : 'Revise the question, or keep it when the advice does not fit';
            return { severity, rule, questionKey: keyAt(file, Number(index)), question, check, message: message.trim(), repair: REPAIRS[rule] ?? other };
        }).toArray());
    return [...ofQuestions, ...failed.filter(one => one.check === 'objectives').flatMap(one => objectiveFindings(one))];
}

/**
The findings as text, with each question one time.
*/
export function findingsText(findings) {
    const groups = Map.groupBy(findings, one => one.questionKey ? `${one.question}  key ${one.questionKey}` : one.question);
    return [...groups].flatMap(([question, all]) => [question, ...all.flatMap(one => [`  ${one.rule}: ${one.message}`, `    Repair: ${one.repair}`])]).join('\n');
}
