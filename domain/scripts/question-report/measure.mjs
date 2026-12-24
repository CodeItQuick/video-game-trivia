// Joins the results of the question checks to one measure for each bank. QUIZ-1242 and QUIZ-1248.
//
// Each value of a measure is a count, so the measure of all banks is the sum of the banks, and a
// comparison with the baseline needs no rounding.
const DISPLAYED = ['a', 'b', 'c', 'e'];

const words = (text = '') => text.split(/\s+/).filter(Boolean).length;
const countBy = (all, nameOf) => Object.fromEntries([...Map.groupBy(all, one => nameOf(one))].map(([name, own]) => [name, own.length]).toSorted(([one], [two]) => one.localeCompare(two)));
const sum = (all, valueOf) => all.reduce((total, one) => total + valueOf(one), 0);

/**
The measure of one bank. `issues`, `rows` and `guesses` are the parts of the three checks that belong
to the bank: the open issues of the rules, the review status of each question, and each strategy.
*/
export function measureOf({ questions, issues, rows, guesses }) {
    return {
        questions: questions.length,
        withoutIntent: questions.filter(one => !one.intent).length,
        withEvidence: rows.filter(one => one.hasEvidence).length,
        withBlindReview: rows.filter(one => one.isReviewed).length,
        statuses: countBy(rows, one => one.status),
        types: countBy(questions, one => one.intent?.assessmentType ?? 'unclassified'),
        rules: countBy(issues, one => `${one.rule} ${one.severity}`),
        words: {
            setup: sum(questions, one => words(one.setup)),
            question: sum(questions, one => words(one.question)),
            answers: sum(questions, one => sum(DISPLAYED, slot => words(one.options[slot]))),
            explanation: sum(questions, one => words(one.explanation)),
        },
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

/**
The mean points of each dimension of the rubric. A dimension that no review measured on a question
is left out, because the score gives it 0 points there.
*/
export function dimensionsOf(rows) {
    const all = rows.flatMap(one => one.dimensions ?? []).filter(one => !one.isUnmeasured);
    return [...Map.groupBy(all, one => one.name)].map(([name, own]) => ({ name, questions: own.length, points: sum(own, one => one.points) / own.length, of: own[0].of }));
}
