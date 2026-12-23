// Counts what the rules find on questions with a known verdict. QUIZ-1200.
//
// A flag is right when the question has a defect of the category of the rule. The flag is wrong for
// that category when the question has another defect only, or none. The set holds no minor defect,
// so a flag on a small, real defect counts as wrong.
import { hash } from 'node:crypto';
import { checkBanks } from './engine.mjs';

const everything = { isAsked: () => true, pathInRepository: file => file };
const categoriesOf = ({ raw }) => new Set(raw.defects.map(one => one.category));
const isGood = ({ raw }) => raw.verdict === 'good';
const share = (part, whole) => whole === 0 ? undefined : part / whole;

/**
A rule on a whole bank has no meaning on a sample of many banks.
*/
export const isMeasured = rule => rule.checkQuestion !== undefined;

/**
The ids of the rules that flag each question. `nameOf` gives the name of a question.
*/
export function flagsOf(rules, questions, nameOf) {
    const { issues } = checkBanks(rules.filter(rule => isMeasured(rule)), questions, everything);
    const byPlace = Map.groupBy(issues.filter(one => !one.accepted), one => `${one.file}#${one.index}`);
    const flagged = questions.map(one => [nameOf(one), [...new Set((byPlace.get(`${one.file}#${one.index}`) ?? []).map(issue => issue.rule))]]);
    return Object.fromEntries(flagged.filter(([, ids]) => ids.length > 0));
}

/**
The right and the wrong flags of each rule, and of all rules of each defect category.
*/
export function measured(rules, questions, flags) {
    const flagged = questions.map(question => ({ question, categories: categoriesOf(question), ids: flags[question.raw.source] ?? [] }));
    const byRule = rules.filter(rule => isMeasured(rule)).map(({ id, severity, category }) => {
        const own = flagged.filter(one => one.ids.includes(id));
        const right = own.filter(one => one.categories.has(category)).length;
        const good = own.filter(one => isGood(one.question)).length;
        return { rule: id, severity, category, flags: own.length, right, otherDefect: own.length - right - good, good, precision: share(right, own.length) };
    });
    const names = new Set([...rules.filter(rule => isMeasured(rule)).map(rule => rule.category), ...flagged.flatMap(one => [...one.categories])]);
    const byCategory = [...names].toSorted((one, two) => one.localeCompare(two)).map(category => {
        const ids = new Set(rules.filter(rule => rule.category === category).map(rule => rule.id));
        const isFound = one => one.ids.some(id => ids.has(id));
        const truePositives = flagged.filter(one => isFound(one) && one.categories.has(category)).length;
        const falsePositives = flagged.filter(one => isFound(one) && !one.categories.has(category)).length;
        const falseNegatives = flagged.filter(one => !isFound(one) && one.categories.has(category)).length;
        return {
            category, truePositives, falsePositives, falseNegatives,
            precision: share(truePositives, truePositives + falsePositives),
            recall: share(truePositives, truePositives + falseNegatives),
        };
    });
    return { questions: questions.length, good: questions.filter(one => isGood(one)).length, byRule, byCategory };
}

/**
What decides the result of each rule: its severity, its category, and a short hash of its settings and
its accepted questions. The code is not in it, because the comparison shows what new code does.
*/
export const configOf = rules => Object.fromEntries(rules.map(({ id, severity, category, settings, accepted }) => [
    id, { severity, category, settings: hash('sha256', JSON.stringify([settings, accepted]), 'hex').slice(0, 12) },
]));

/**
Each corrected version that still has a flag for a defect of its original, by the name of the original.
*/
export function uncorrected(rules, corrected, originals, flags) {
    const categoryOf = new Map(rules.map(rule => [rule.id, rule.category]));
    const failing = corrected.map(({ raw }) => {
        const defects = categoriesOf(originals.find(one => one.raw.fixture === raw.corrects));
        return [raw.corrects, (flags[raw.corrects] ?? []).filter(id => defects.has(categoryOf.get(id)))];
    });
    return Object.fromEntries(failing.filter(([, ids]) => ids.length > 0));
}

const pairsOf = flags => Object.entries(flags).flatMap(([name, ids]) => ids.map(rule => ({ name, rule })));
const isMissing = (flags, { name, rule }) => !flags[name]?.includes(rule);

/**
The changes since the baseline. `lost`, `newOnGood` and `newUncorrected` are regressions.
*/
export function compared(before, now, questions, rules) {
    const bySource = new Map(questions.map(one => [one.raw.source, one]));
    const categoryOf = new Map(rules.map(rule => [rule.id, rule.category]));
    const isRight = ({ name, rule }) => bySource.has(name) && categoriesOf(bySource.get(name)).has(categoryOf.get(rule) ?? before.configuration[rule]?.category);
    const added = pairsOf(now.flags).filter(one => isMissing(before.flags, one));
    const ids = [...new Set([...Object.keys(before.configuration), ...Object.keys(now.configuration)])];
    return {
        lost: pairsOf(before.flags).filter(one => isMissing(now.flags, one) && isRight(one)),
        newOnGood: added.filter(({ name }) => isGood(bySource.get(name))),
        newUncorrected: pairsOf(now.uncorrected).filter(one => isMissing(before.uncorrected, one)),
        newRight: added.filter(one => isRight(one)),
        changedConfiguration: ids.filter(id => JSON.stringify(before.configuration[id]) !== JSON.stringify(now.configuration[id])),
    };
}
