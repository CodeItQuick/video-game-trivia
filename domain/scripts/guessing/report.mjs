// Decides whether a count of the guesses is a pattern or chance. QUIZ-1230.
//
// Fourteen strategies on a small bank give one high number by chance. So each interval is wide
// enough for all of them together (Bonferroni), and a high accuracy gives an action only when
// the whole interval is above chance.
import { readFileSync } from 'node:fs';
import { URL } from 'node:url';

export const CHANCE = 1 / 4;
export const thresholds = JSON.parse(readFileSync(new URL('thresholds.json', import.meta.url), 'utf8'));

/**
The folder of the questions of one branch of a role.
*/
export const bankOfBranch = ({ questionerType }) => questionerType === 'developer' ? 'dev-questions' : `${questionerType}-questions`;

const NOT_MEASURED = 'Not measured';
const TOO_FEW = 'Too few choices';
const NOT_PROVEN = 'Not proven';

/**
The distance from the middle of the normal curve that leaves `tail` above it. The error is below
0.00045 (Abramowitz and Stegun, formula 26.2.23).
*/
function deviationOf(tail) {
    const t = Math.sqrt(-2 * Math.log(tail));
    return t - (2.515517 + 0.802853 * t + 0.010328 * t ** 2) / (1 + 1.432788 * t + 0.189269 * t ** 2 + 0.001308 * t ** 3);
}

/**
The Wilson interval of a share. `comparisons` is the number of strategies that were tried.
*/
export function intervalOf({ correct, choices }, comparisons, { confidence } = thresholds) {
    if (choices === 0) {return { low: 0, high: 1 };}
    const z = deviationOf((1 - confidence) / 2 / comparisons);
    const share = correct / choices;
    const middle = share + z ** 2 / (2 * choices);
    const half = z * Math.sqrt(share * (1 - share) / choices + z ** 2 / (4 * choices ** 2));
    const scale = 1 + z ** 2 / choices;
    return { low: Math.max((middle - half) / scale, 0), high: Math.min((middle + half) / scale, 1) };
}

/**
A count with its accuracy, its interval and the action. Two labels mean that the sample is too
small for a conclusion: too few choices, or a high accuracy that chance can give. A strategy that read
no question is not measured, and it has no accuracy.
*/
export function judged(count, comparisons, settings = thresholds) {
    const { correct, choices, questions } = count;
    const accuracy = choices === 0 ? undefined : correct / choices;
    const interval = intervalOf(count, comparisons, settings);
    const [lowest] = settings.actions;
    let action = settings.actions.find(one => accuracy <= one.upTo)?.name;
    if (questions === 0) {
        action = NOT_MEASURED;
    } else if (choices < settings.minimumChoices) {
        action = TOO_FEW;
    } else if (accuracy > lowest.upTo && interval.low <= CHANCE) {
        action = NOT_PROVEN;
    }
    return { ...count, coverage: questions === 0 ? undefined : choices / questions, accuracy, difference: accuracy === undefined ? undefined : accuracy - CHANCE, ...interval, action };
}

function orderOf({ actions }) {
    const [lowest, ...others] = actions.map(one => one.name);
    return [NOT_MEASURED, TOO_FEW, lowest, NOT_PROVEN, ...others];
}

/**
Whether the action asks a person to open questions.
*/
export const isPattern = ({ action }, { actions } = thresholds) => actions.slice(1).some(one => one.name === action);

// The correct choices above chance. 2 correct choices of 2 are not the strongest pattern of a bank.
const gain = ({ correct, choices }) => correct - choices * CHANCE;

/**
The result that decides the action of a group: the most serious action, and then the most correct
choices above chance.
*/
export function strongest(results, settings = thresholds) {
    const order = orderOf(settings);
    return results.toSorted((one, two) => order.indexOf(two.action) - order.indexOf(one.action) || gain(two) - gain(one))[0];
}

/**
The groups, with the most serious one first.
*/
export function bySeriousness(groups, settings = thresholds) {
    const order = orderOf(settings);
    return groups.toSorted((one, two) => order.indexOf(two.strongest.action) - order.indexOf(one.strongest.action) || two.strongest.low - one.strongest.low);
}
