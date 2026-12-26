// Joins the results of the question checks to one measure for each bank. QUIZ-1242 and QUIZ-1248.
//
// Each value of a measure is a count, so the measure of all banks is the sum of the banks, and a
// comparison with the baseline needs no rounding.
const countBy = (all, nameOf) => Object.fromEntries([...Map.groupBy(all, one => nameOf(one))].map(([name, own]) => [name, own.length]).toSorted(([one], [two]) => one.localeCompare(two)));

const hasDepth = ({ intent }) => intent?.needsSoftwareKnowledge !== undefined && intent.reasoning !== undefined;

/**
The technical depth that the intents state. A question with a written exception is in `withException`
and in no other count. A question that does not state both fields is in no count.
*/
function depthOf(questions) {
    const all = questions.filter(one => hasDepth(one));
    const counted = all.filter(one => one.intent.depthException === undefined);
    return {
        stated: counted.length,
        withException: all.length - counted.length,
        needsSoftwareKnowledge: counted.filter(one => one.intent.needsSoftwareKnowledge).length,
        recall: counted.filter(one => one.intent.reasoning === 'recall').length,
    };
}

/**
The measure of one bank. `issues` and `guesses` are the parts of the two checks that belong to the bank:
the open issues of the rules, and each strategy. `hasEvidence` says if a claim stands behind a question.
*/
export function measureOf({ questions, issues, hasEvidence, guesses }) {
    return {
        questions: questions.length,
        withoutIntent: questions.filter(one => !one.intent).length,
        withEvidence: questions.filter(one => hasEvidence(one)).length,
        types: countBy(questions, one => one.intent?.assessmentType ?? 'unclassified'),
        rules: countBy(issues, one => `${one.rule} ${one.severity}`),
        depth: depthOf(questions),
        guesses: Object.fromEntries(guesses.map(({ strategy, choices, correct }) => [strategy, { choices, correct }])),
    };
}

/**
Adds measures, value by value. A value that one measure does not have counts as 0.
*/
export function added(measures) {
    const total = {};
    const entries = measures.flatMap(one => Object.entries(one));
    for (const [name, value] of entries) {
        total[name] = typeof value === 'number' ? (total[name] ?? 0) + value : added([total[name] ?? {}, value]);
    }
    return total;
}

function flat(measure, prefix = '') {
    return Object.entries(measure).flatMap(([name, value]) => typeof value === 'number' ? [[`${prefix}${name}`, value]] : flat(value, `${prefix}${name}, `));
}

/**
Each value that differs, with its number before and now.
*/
export function changesBetween(before, now) {
    const old = new Map(flat(before));
    const present = new Map(flat(now));
    return [...new Set([...old.keys(), ...present.keys()])]
        .map(name => ({ name, before: old.get(name) ?? 0, now: present.get(name) ?? 0 }))
        .filter(one => one.before !== one.now);
}

const mean = (part, whole) => whole ? Number((part / whole).toFixed(1)) : undefined;

/**
The technical depth of a measure: each share of E106 with its target. A share is a percent of the
questions that state their depth and have no exception, and it has no value when no question does. A
measure with no such counts, such as an old baseline, gives nothing. `isMissed` compares the exact share,
so 69.96% is below 70% also when it prints as 70.
*/
export function depthSharesOf({ questions = 0, depth }) {
    if (!questions || !depth) {return [];}
    const { stated, withException, needsSoftwareKnowledge, recall } = depth;
    const share = part => mean(100 * part, stated);
    return [
        { name: '% that needs software knowledge', target: '70 or more', value: share(needsSoftwareKnowledge), isMissed: 100 * needsSoftwareKnowledge < 70 * stated },
        { name: '% that applies, analyzes or evaluates', target: '60 or more', value: share(stated - recall), isMissed: 100 * (stated - recall) < 60 * stated },
        { name: '% that asks only for recall', target: '20 or less', value: share(recall), isMissed: 100 * recall > 20 * stated },
        { name: 'questions in these shares', target: '', value: stated },
        { name: 'questions with a written exception', target: '', value: withException },
        { name: 'questions that do not state their depth', target: '', value: questions - stated - withException },
    ];
}

/**
One warning for each share that a bank misses. `banks` holds the measure of each bank by its name.
*/
export function shareWarnings(banks) {
    return Object.entries(banks).flatMap(([bank, measure]) => depthSharesOf(measure)
        .filter(one => one.isMissed)
        .map(({ name, target, value }) => ({ bank, name, target, value, questions: measure.depth.stated })));
}
