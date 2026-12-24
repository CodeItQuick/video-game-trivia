// Compares the assessment types of a group of questions with a target. QUIZ-1236.
//
// targets.json holds the targets, in percent. `default` is for each group with no target of its own.
// `roles`, `branches` and `quizTypes` take the id of a role or a branch of role-track.ts, or a
// questioner type, and each holds a complete target. The target of a role is for all banks of that
// role together. For one bank, the target of its quiz type comes before the target of its branch.
import { readFileSync } from 'node:fs';
import { URL } from 'node:url';

export const targets = JSON.parse(readFileSync(new URL('targets.json', import.meta.url), 'utf8'));

function checkTarget(name, target, types) {
    const wrong = [...types.filter(type => !Object.hasOwn(target, type)), ...Object.keys(target).filter(type => !types.includes(type))];
    if (wrong.length > 0) {throw new Error(`the target of ${name} and the list of assessment types differ in: ${wrong.join(', ')}`);}
    const values = Object.values(target);
    if (values.some(value => !(Number.isSafeInteger(value) && value >= 0))) {throw new Error(`the target of ${name} holds a value that is not a whole percentage`);}
    const sum = values.reduce((total, value) => total + value, 0);
    if (sum !== 100) {throw new Error(`the target of ${name} adds up to ${sum}% and not to 100%`);}
}

/**
Stops on a target that the report cannot use. A name that nothing has is an error, because its target
is silently unused.
*/
export function checkTargets(config, types, known) {
    checkTarget('default', config.default, types);
    for (const [kind, names] of Object.entries(known)) {
        const own = Object.entries(config[kind]);
        for (const [name, target] of own) {
            if (!names.includes(name)) {throw new Error(`${kind} of the targets names '${name}', which does not exist`);}
            checkTarget(`${kind} ${name}`, target, types);
        }
    }
}

/**
The first own target of a group, or the default. `places` is a list such as `[['quizTypes', 'security']]`.
*/
export function targetFor(places, config) {
    const [kind, name] = places.find(([kind, name]) => Object.hasOwn(config[kind], name)) ?? [];
    return kind ? { source: `${kind} ${name}`, target: config[kind][name] } : { source: 'default', target: config.default };
}

const shortBy = ({ share = 0, target }) => target - 100 * share;

function stateOf(difference) {
    if (difference <= -100) {return 'under';}
    return difference >= 100 ? 'over' : 'on target';
}

/**
The count, the share and the state of each type. A share is of the questions that have a type.

A type is under or over only when a whole question or more is missing or too many. Two of nine
questions cannot be 25%, so a smaller difference is the effect of whole numbers.
*/
export function compareWithTarget(assessmentTypes, target) {
    const typed = assessmentTypes.filter(type => type !== undefined);
    const rows = Object.entries(target).map(([type, percent]) => {
        const count = typed.filter(one => one === type).length;
        // Hundredths of a question, so that no decimal fraction is compared.
        const difference = 100 * count - percent * typed.length;
        return { type, count, share: typed.length === 0 ? undefined : count / typed.length, target: percent, state: stateOf(difference) };
    });
    return {
        questions: assessmentTypes.length,
        unclassified: assessmentTypes.length - typed.length,
        types: rows,
        writeFirst: rows.filter(one => shortBy(one) > 0).toSorted((one, two) => shortBy(two) - shortBy(one)).map(one => one.type),
    };
}
