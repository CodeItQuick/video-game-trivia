// Ranks questions by how much each one needs a fix. QUIZ-1249. QUIZ-1346 added the depth.
//
// The level comes first, and a player report, the first role test, the displays and the number of
// findings order the questions of one level. A category is the requirement that
// a defect breaks, such as correctness.
//
// `shallow` is a question with a low depth. It breaks no rule alone, because the target for the depth is a share of the bank.
export const LEVELS = ['critical', 'defect', 'shallow', 'cosmetic'];
// The groups with no known defect. `unproven` has no known depth, so nobody can say that it is good.
export const GROUPS = [...LEVELS, 'unproven', 'keep'];

const COSMETIC = new Set(['brevity', 'consistent-style']);

const BLOCKING = 'blocking';
const ADVISORY = 'advisory';

/**
The level of an issue of a rule, or undefined for a Review, which asks a reader and breaks no rule.
*/
function levelOfIssue({ severity, category }) {
    if (severity === 'Review') {return;}
    if (severity === 'Error' && category === 'one-defensible-answer') {return 'critical';}
    return COSMETIC.has(category) ? 'cosmetic' : 'defect';
}

/**
Each finding with its level and its severity. An Error of a rule blocks. The depth never blocks.
*/
function findingsOf({ issues, reports, depth }) {
    const ofRules = issues
        .map(one => ({ level: levelOfIssue(one), severity: one.severity === 'Error' ? BLOCKING : ADVISORY, text: `${one.rule} ${one.message}` }))
        .filter(one => one.level);
    return [
        ...ofRules,
        ...(reports > 0 ? [{ level: 'defect', severity: ADVISORY, text: `${reports} player report(s)` }] : []),
        ...(depth.level === 'low' ? [{ level: 'shallow', severity: ADVISORY, text: `the technical depth is low: ${depth.reasons.join('. ')}` }] : []),
    ];
}

/**
The level of a question. A question to keep has no finding, and a known depth that is not low.
*/
function levelOf(findings, depth) {
    const worst = LEVELS.find(level => findings.some(one => one.level === level));
    if (worst) {return worst;}
    return depth.level === 'enough' ? 'keep' : 'unproven';
}

/**
One question with its level and its findings. `issues` holds the open issues of the rules with their category, and
`record` holds the metrics of record.mjs.
*/
export function judged({ place, file, questionKey, lessons, issues, record, isFirst, reports = 0, displays = 0 }) {
    const findings = findingsOf({ issues, reports, ...record });
    return { place, file, questionKey, lessons, level: levelOf(findings, record.depth), findings, isFirst, reports, displays, ...record };
}

function firstDifference(...differences) {
    return differences.find(one => one !== 0) ?? 0;
}

/**
The questions, with the one that needs a fix most first. Those with no known defect come last.
*/
export function ranked(questions) {
    return questions.toSorted((one, two) => firstDifference(
        GROUPS.indexOf(one.level) - GROUPS.indexOf(two.level),
        two.reports - one.reports,
        Number(two.isFirst) - Number(one.isFirst),
        two.displays - one.displays,
        two.findings.length - one.findings.length,
    ));
}

/**
Each bank file with the count of each level, and the file that needs the work most first.
*/
export function rankedFiles(questions) {
    const files = [...Map.groupBy(questions, one => one.file)].map(([file, own]) => {
        const count = level => own.filter(one => one.level === level).length;
        const sum = name => own.reduce((total, one) => total + one[name], 0);
        const levels = Object.fromEntries(GROUPS.map(level => [level, count(level)]));
        return { file, questions: own.length, isFirst: own[0].isFirst, ...levels, reports: sum('reports'), displays: sum('displays') };
    });
    return files.toSorted((one, two) => firstDifference(
        two.critical - one.critical,
        two.reports - one.reports,
        Number(two.isFirst) - Number(one.isFirst),
        two.defect - one.defect,
        two.displays - one.displays,
        two.shallow - one.shallow,
        two.cosmetic - one.cosmetic,
    ));
}
