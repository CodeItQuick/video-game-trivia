#!/usr/bin/env node
// Guesses the key of each question from the answers alone, with fifteen strategies, and says
// where a guess is better than chance. QUIZ-1229, QUIZ-1230 and QUIZ-1343.
//
//     node domain/scripts/guess-keys.mjs [target ...] [--since <git ref>] [--seed <text>] [--json]
//
// A target is a bank file or a folder. With no target, the command plays all banks. The same
// seed gives the same result. With `--since`, it plays only the questions that are new or changed
// since the branch left that ref. For one bank, the report names the questions to open.
// guessing/thresholds.json holds the actions, and guessing/report.mjs says when a high number
// is not chance. A script decides each strategy but "most careful". Agents decide that one, and
// guessing/careful-answers.mjs prepares their work. It exits 0 for each action, because the action is work for a person. It
// exits 2 when it cannot run.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
// The roles come from the build output in Git, because plain Node cannot load role-track.ts.
import { roleTracks } from '../../server/src/domain/dist/role-track.js';
import { changedQuestions } from './bank-history.mjs';
import { counted, outcomesOf } from './guessing/harness.mjs';
import { bankOfBranch, bySeriousness, isPattern, judged, strongest, thresholds } from './guessing/report.mjs';
import { strategies } from './guessing/strategies.mjs';
import { table } from './table.mjs';
import { bankFolders, readBanks } from './read-bank.mjs';

const REPOSITORY = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
// The random strategy is the control, and not a try to find a pattern.
const COMPARISONS = strategies.filter(one => !one.isRandom).length;
const RANDOM = strategies.find(one => one.isRandom).name;
// The strategies that choose an advice, and not a form. Each bank shows both.
const ADVICE = ['generic advice', 'most careful'];
const deciders = new Map(strategies.map(one => [one.name, one.decidedBy ?? 'script']));
const resultsOf = (all, positions) => counted(all, positions).map(one => ({ ...judged(one, COMPARISONS), decidedBy: deciders.get(one.strategy) }));

const rolesOf = ({ bank }) => roleTracks.filter(track => track.branches.some(branch => bankOfBranch(branch) === bank)).map(track => track.id);

const GROUPINGS = {
    roles: rolesOf,
    banks: ({ bank }) => [bank],
    tiers: ({ file }) => [path.basename(file, '.ts')],
    // The first tag of a question is its category.
    topics: ({ bank, tags }) => [`${bank.replace(/-questions$/, '')}: ${tags[0] ?? 'no tag'}`],
};

function groupsOf(questions, all, namesOf) {
    const positions = new Map();
    for (const [at, question] of questions.entries()) {
        for (const name of namesOf(question)) {positions.set(name, [...(positions.get(name) ?? []), at]);}
    }
    const groups = [...positions].map(([name, own]) => {
        const results = resultsOf(all, own);
        return { name, questions: own.length, results, strongest: strongest(results.filter(one => one.strategy !== RANDOM)) };
    });
    return bySeriousness(groups);
}

/**
Each question whose key a pattern of its bank finds, with the most patterns first.
*/
function carriersOf(questions, all, banks) {
    const patterns = new Map(banks.map(({ name, results }) => [name, new Set(results.filter(one => one.strategy !== RANDOM && isPattern(one)).map(one => one.strategy))]));
    return questions
        .map(({ bank, file, index }, at) => ({
            question: `${path.relative('.', file).replaceAll('\\', '/')}#${index}`,
            patterns: all.filter(({ strategy, outcomes }) => outcomes[at] && patterns.get(bank).has(strategy)).map(one => one.strategy),
        }))
        .filter(one => one.patterns.length > 0)
        .toSorted((one, two) => two.patterns.length - one.patterns.length);
}

const percent = share => share === undefined ? '-' : `${(100 * share).toFixed(1)}%`;
function points(share) {
    if (share === undefined) {return '-';}
    const sign = share < 0 ? '' : '+';
    return `${sign}${(100 * share).toFixed(1)}`;
}
const interval = ({ choices, low, high }) => choices === 0 ? '-' : `${percent(low)} to ${percent(high)}`;

const MEASURES = ['choices', 'coverage', 'accuracy', 'interval', 'over chance', 'action'];
const measuresOf = one => [one.choices, percent(one.coverage), percent(one.accuracy), interval(one), points(one.difference), one.action];

const strategyTable = results => table([
    ['strategy', 'decided by', 'questions', 'correct', ...MEASURES],
    ...results.map(one => [one.strategy, one.decidedBy, one.questions, one.correct, ...measuresOf(one)]),
]);
const groupTable = (title, groups) => table([
    [title, 'questions', 'strongest strategy', ...MEASURES],
    ...groups.map(one => [one.name, one.questions, one.strongest.strategy, ...measuresOf(one.strongest)]),
]);

const adviceTable = (strategy, banks) => table([
    [`${strategy} (${deciders.get(strategy)})`, 'questions', 'correct', ...MEASURES],
    ...banks.map(({ name, results }) => [name, results.find(one => one.strategy === strategy)]).map(([name, one]) => [name, one.questions, one.correct, ...measuresOf(one)]),
]);

function textOf({ seed, surveys, total, roles, banks, tiers, topics, questions }) {
    const parts = [];
    if (surveys > 0) {parts.push(`Not played, because a survey has no key: ${surveys} file(s)`);}
    parts.push(
        `Seed: ${seed}. Chance: 25%. The accuracy is of the choices only, and the coverage is the part of the questions with a choice.`,
        `Each interval holds for all ${COMPARISONS} strategies together, with a confidence of ${percent(thresholds.confidence)}. It does not correct for the number of groups in a table.`,
        '"Too few choices" and "Not proven" mean that the sample is too small for a conclusion. "Not measured" means that no agent read a question.',
        strategyTable(total),
    );
    if (roles.length > 0) {parts.push(groupTable('role', roles));}
    parts.push(groupTable('bank', banks), ...ADVICE.map(name => adviceTable(name, banks)), groupTable('tier', tiers));
    const serious = topics.filter(one => isPattern(one.strongest));
    if (serious.length > 0) {parts.push(groupTable('topic', serious));}
    const counts = Map.groupBy(topics.filter(one => !isPattern(one.strongest)), one => one.strongest.action);
    parts.push([`${topics.length} topic(s): ${serious.length} with a pattern`, ...counts.entries().map(([action, all]) => `${all.length} "${action}"`)].join(', '));
    if (banks.length > 1) {
        parts.push(`${questions.length} question(s) carry a pattern of their bank. Give one bank to see them, or use --json.`);
    } else if (questions.length > 0) {
        parts.push(['The questions whose key a pattern finds:', ...questions.map(one => `  ${one.question}  ${one.patterns.join(', ')}`)].join('\n'));
    } else {
        parts.push('No question carries a pattern of this bank.');
    }
    return parts.join('\n\n');
}

function main() {
    const { values, positionals } = parseArgs({
        allowPositionals: true,
        options: { seed: { type: 'string', default: 'guess-1' }, json: { type: 'boolean' }, since: { type: 'string' } },
    });
    const targets = positionals.length > 0 ? positionals : bankFolders(REPOSITORY);
    const read = targets.map(target => readBanks(target));
    // Two targets can hold the same file, such as a file and its folder.
    const files = new Map(read.flatMap(one => one.banks).map(one => [path.resolve(one.file), one.questions]));
    const every = files.values().toArray().flat();
    if (every.length === 0) {throw new Error('the targets hold no question with a key');}
    const changed = values.since === undefined ? undefined : changedQuestions(REPOSITORY, values.since, every);
    const questions = changed ? every.filter(one => changed.has(one)) : every;
    const all = outcomesOf(strategies, questions, values.seed);
    const groups = Object.fromEntries(Object.entries(GROUPINGS).map(([name, namesOf]) => [name, groupsOf(questions, all, namesOf)]));
    const result = {
        seed: values.seed,
        surveys: read.flatMap(one => one.surveys).length,
        thresholds,
        total: resultsOf(all, questions.keys().toArray()),
        ...groups,
        questions: carriersOf(questions, all, groups.banks),
    };
    console.log(values.json ? JSON.stringify(result, undefined, 2) : textOf(result));
}

try {
    main();
} catch (error) {
    console.error(error.message);
    process.exitCode = 2;
}
