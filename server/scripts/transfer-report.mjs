// QUIZ-1330. Prints as JSON if a player can use an idea on a different problem, from a mapping of the
// questions to objectives and a history of answers. The output names no player and no sitting, and it
// holds no text of a player. docs/question-quality/transfer-report.md says what each number means.
//
//     node server/scripts/transfer-report.mjs --mapping <mapping.json> --history <history.json>
//     node --env-file=server/.env server/scripts/transfer-report.mjs --mapping <mapping.json> --database
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';

const require = createRequire(import.meta.url);
const { transferReport } = require('../src/domain/dist/transfer-metrics.js');

const USAGE = 'usage: transfer-report.mjs --mapping <mapping.json> (--history <history.json> | --database)';
const SOURCES = new Set(['quiz', 'practice', 'review', 'earlier']);

const isAbsent = value => value === undefined || value === null;
const isText = value => typeof value === 'string';
const isName = value => isText(value) && value !== '';

const MAPPING_FIELDS = { questionKey: isName, version: isName, objectiveId: isName, scenarioId: isName };
const ANSWER_FIELDS = {
    playerId: isName,
    sessionId: isName,
    questionKey: isName,
    questionText: isText,
    correctAnswer: isText,
    chosenAnswer: value => value === null || isText(value),
    isCorrect: value => typeof value === 'boolean',
    source: value => SOURCES.has(value),
    answeredAt: value => isText(value) && !Number.isNaN(Date.parse(value)),
    answerOrder: value => isAbsent(value) || (Array.isArray(value) && value.every(answer => isText(answer))),
    activeMs: value => isAbsent(value) || (Number.isFinite(value) && value >= 0),
};
const DISPLAY_FIELDS = { playerId: isName, sessionId: isName, questionKey: isName };
const REPORT_FIELDS = { questionKey: isName, reason: isName };

function fail(message) {
    throw new Error(message);
}

function readJson(file) {
    let text;
    try {
        text = readFileSync(file, 'utf8');
    } catch (error) {
        fail(`cannot read ${file}: ${error.code}`);
    }
    try {
        return JSON.parse(text);
    } catch {
        // The message of the parser quotes the file, and a history names players.
        return fail(`${file} is not JSON`);
    }
}

/**
The rows of one list of a file. The message of a bad row names the field and never the value,
because a history names players.
*/
function rowsOf(file, content, list, fields) {
    const rows = content?.[list];
    if (!Array.isArray(rows)) {fail(`${file}: "${list}" is not a list`);}
    for (const [index, row] of rows.entries()) {
        const bad = Object.keys(fields).find(field => !fields[field](row?.[field]));
        if (bad) {fail(`${file}: ${list}[${index}] has a missing or bad "${bad}"`);}
    }
    return rows;
}

function readMapping(file) {
    const rows = rowsOf(file, readJson(file), 'questions', MAPPING_FIELDS);
    const names = rows.map(({ questionKey, version }) => `${questionKey} at version ${version}`);
    const twice = names.find((name, index) => names.indexOf(name) !== index);
    if (twice) {fail(`${file}: the question ${twice} is there twice`);}
    return rows;
}

function readHistory(file) {
    const content = readJson(file);
    // A history with no such list did not record it, and that is not the same as an empty list.
    const optional = (list, fields) => content?.[list] === undefined ? undefined : rowsOf(file, content, list, fields);
    const answers = rowsOf(file, content, 'answers', ANSWER_FIELDS);
    // The report counts a second copy of a row as a repeat of the question.
    const names = answers.map(({ playerId, sessionId, questionKey, answeredAt }) => JSON.stringify([playerId, sessionId, questionKey, answeredAt]));
    const seen = new Set();
    const twice = names.findIndex(name => seen.has(name) || !seen.add(name));
    if (twice !== -1) {fail(`${file}: answers[${twice}] is there twice`);}
    return {
        answers,
        displays: optional('displays', DISPLAY_FIELDS),
        reports: optional('reports', REPORT_FIELDS),
    };
}

async function readDatabase() {
    if (!process.env.DATABASE_URL) {fail('DATABASE_URL is not set. Run `vercel env pull` first.');}
    const { createAnswerHistory } = require('../src/answer-history.js');
    const { createLearnerStore } = require('../src/learner-store.js');
    const [history, reports] = await Promise.all([createAnswerHistory().everyone(), createLearnerStore().reports()]);
    return { ...history, reports };
}

function readOptions() {
    try {
        const { values } = parseArgs({ options: { mapping: { type: 'string' }, history: { type: 'string' }, database: { type: 'boolean' } } });
        const hasOneSource = (values.history === undefined) === (values.database === true);
        return hasOneSource && values.mapping ? values : fail('give one mapping and one source');
    } catch (error) {
        return fail(`${error.message}\n${USAGE}`);
    }
}

try {
    const options = readOptions();
    const mapping = readMapping(options.mapping);
    const history = options.database ? await readDatabase() : readHistory(options.history);
    const report = transferReport(mapping, history);
    // JSON drops an undefined value, and a reader can then take the gap for a 0.
    console.log(JSON.stringify(report, (_, value) => value === undefined ? 'unknown' : value, 2));
} catch (error) {
    console.error(error.message);
    process.exitCode = 1;
}
