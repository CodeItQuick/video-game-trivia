// Counts what the questions of one bank cover, and what is unknown. QUIZ-1329.
import path from 'node:path';
import { flagsOf } from './flags.mjs';

const NEEDS_WORK = new Set(['revision', 'replacement', 'person']);

/**
The count of each value. A known value with no question counts 0, and a question with no value is missing.
*/
function dimension(questions, known, valueOf) {
    const values = questions.map(one => valueOf(one)).filter(value => value !== undefined);
    const names = new Set([...known, ...values]).values().toArray().toSorted((one, two) => one.localeCompare(two));
    const counts = Object.fromEntries(names.map(name => [name, values.filter(value => value === name).length]));
    return { of: questions.length, missing: questions.length - values.length, counts };
}

const keysOf = questions => questions.map(one => one.questionKey);

/**
The coverage of one bank. Each question has its `questionKey` and its `version`. A list of questions holds keys, and
`places` gives the place of each key, so a later run can compare two results. A part of a bank gives no
`unusedScenarios`, because another file can hold the question of a scenario.
*/
export function coverageOf(questions, { area, categories, assessmentTypes, catalogue, mapping, isWholeBank }) {
    const mapped = new Map((mapping ?? []).map(one => [one.questionKey, one]));
    const joined = questions.map(one => ({ ...one, mapping: mapped.get(one.questionKey), fileName: path.basename(one.file) }));
    const patternOf = new Map((catalogue?.scenarios ?? []).map(one => [one.id, one.pattern]));
    const files = new Set(joined.map(one => one.fileName));
    const keys = new Set(keysOf(joined));
    const used = new Set(joined.map(one => one.mapping?.scenarioId));
    const flags = Object.entries(flagsOf(joined)).map(([name, all]) => [name, all.map(one => ({ message: one.message, questions: keysOf(one.questions) }))]);
    return {
        area,
        questions: joined.length,
        hasCatalogue: catalogue !== undefined,
        hasMapping: mapping !== undefined,
        dimensions: {
            objective: dimension(joined, catalogue?.objectiveIds ?? [], one => one.mapping?.objectiveId),
            category: dimension(joined, categories, one => one.tags.find(tag => categories.includes(tag))),
            tier: dimension(joined, [], one => path.basename(one.fileName, '.ts')),
            assessmentType: dimension(joined, assessmentTypes, one => one.intent?.assessmentType),
            scenarioPattern: dimension(joined, patternOf.values(), one => patternOf.get(one.mapping?.scenarioId)),
        },
        withoutIntent: keysOf(joined.filter(one => !one.intent)),
        unmapped: keysOf(joined.filter(one => !one.mapping)),
        // The words of these questions changed after the author mapped them.
        changedAfterMapping: keysOf(joined.filter(one => one.mapping && one.mapping.version !== one.version)),
        // Only an entry of a file that this run reads can be without a question.
        mappedWithoutQuestion: (mapping ?? []).filter(one => files.has(one.file) && !keys.has(one.questionKey)).map(one => one.questionKey),
        unusedScenarios: isWholeBank ? (catalogue?.scenarios ?? []).map(one => one.id).filter(id => !used.has(id)) : undefined,
        warnings: Object.fromEntries(flags),
        places: Object.fromEntries(joined.map(one => [one.questionKey, `${one.fileName}#${one.index}`])),
    };
}

/**
The findings of the stored reviews. `rows` is the status of each question of the bank, as review-questions.mjs gives it.
*/
export function reviewOf(rows) {
    const findings = rows.filter(one => NEEDS_WORK.has(one.status)).map(({ question, status, why, critical }) => ({ question, status, why, critical }));
    return { questions: rows.length, reviewed: rows.filter(one => one.isReviewed).length, pending: rows.filter(one => one.status === 'pending').length, findings };
}
