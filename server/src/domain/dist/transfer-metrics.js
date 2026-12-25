"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DELAYED_AFTER_MS = void 0;
exports.possibleVersions = possibleVersions;
exports.transferReport = transferReport;
const answer_history_js_1 = require("./answer-history.js");
const question_key_js_1 = require("./question-key.js");
const question_metrics_js_1 = require("./question-metrics.js");
const review_schedule_js_1 = require("./review-schedule.js");
/**
An answer is delayed when the last answer of the player on the same objective is this old
or older. It is the first interval of the review schedule, which is one day.
*/
exports.DELAYED_AFTER_MS = review_schedule_js_1.SUCCESS_INTERVALS[0];
/**
The versions that the texts of an answer can have. The history keeps the four answers in the
order on the screen, and the version is a hash in the order of the author. So this gives one
hash for each order of the three wrong answers. Empty when the row does not hold four answers.
*/
function possibleVersions({ questionText, correctAnswer, answerOrder }) {
    const wrong = (answerOrder ?? []).filter(answer => answer !== correctAnswer);
    if (answerOrder?.length !== 4 || wrong.length !== 3) {
        return [];
    }
    const [one, two, three] = wrong;
    const orders = [[one, two, three], [one, three, two], [two, one, three], [two, three, one], [three, one, two], [three, two, one]];
    return orders.map(([first, second, last]) => {
        const slots = [first, second, correctAnswer, '', last, ''];
        return (0, question_key_js_1.textKey)({ message: () => questionText, answer: slot => slots[slot] });
    });
}
function placesOf(mapping) {
    const places = new Map();
    for (const { questionKey, version, objectiveId, scenarioId } of mapping) {
        const place = places.get(questionKey) ?? { objectiveId, scenarioId, versions: new Set() };
        if (place.objectiveId !== objectiveId || place.scenarioId !== scenarioId) {
            throw new Error(`the mapping gives two objectives or two scenarios to the question ${questionKey}`);
        }
        place.versions.add(version);
        places.set(questionKey, place);
    }
    return places;
}
/**
The mapped version that the player answered, `other` when the words are not those of a mapped
version, or undefined when the row does not say.
*/
function versionOf(event, { versions }) {
    const possible = possibleVersions(event);
    if (possible.length > 0) {
        return possible.find(version => versions.has(version)) ?? 'other';
    }
    // A row from before QUIZ-1244 holds no order. Its key proves its words when the key is the hash of the mapped words.
    return versions.has(event.questionKey) ? event.questionKey : undefined;
}
function problemOf({ source, chosenAnswer }, version) {
    if (source === 'earlier' || chosenAnswer === null) {
        return 'no-answer';
    }
    if (version === undefined) {
        return 'version-unknown';
    }
    return version === 'other' ? 'incompatible-revision' : undefined;
}
/**
The answers of one player, oldest first, each with what came before it. An answer that no
measure can use still shows the player the question, so it counts as met. It is no miss.
*/
function attemptsOf(events, places) {
    const questions = new Map();
    const objectives = new Map();
    const misses = new Map();
    return events.map(event => {
        const at = (0, answer_history_js_1.timeOf)(event);
        const since = (time) => time === undefined ? undefined : at - time;
        const place = places.get(event.questionKey);
        const objectiveId = place?.objectiveId;
        const met = questions.get(event.questionKey);
        // A row from before the history holds no text, so its version is not known.
        const version = place && event.source !== 'earlier' ? versionOf(event, place) : undefined;
        const problem = place ? problemOf(event, version) : 'unmapped';
        const attempt = {
            event,
            objectiveId,
            problem,
            isReworded: met?.version !== undefined && met.version !== version,
            sinceQuestion: since(met?.at),
            sinceObjective: since(objectives.get(objectiveId ?? '')),
            sinceMiss: since(misses.get(objectiveId ?? '')),
        };
        if (objectiveId !== undefined) {
            questions.set(event.questionKey, { at, version });
            objectives.set(objectiveId, at);
            if (!problem && !event.isCorrect) {
                misses.set(objectiveId, at);
            }
        }
        return attempt;
    });
}
/**
Why the answer is not on a question that is new to the player, or undefined when it is.
Another question of the same scenario is new, because a scenario holds one question in each
tier, with other facts and another key.
*/
function notNew({ problem, isReworded, sinceQuestion }) {
    if (problem) {
        return problem;
    }
    if (sinceQuestion === undefined) {
        return undefined;
    }
    return isReworded ? 'cosmetic-duplicate' : 'repeat';
}
const notRepeat = ({ problem, sinceQuestion }) => problem ?? (sinceQuestion === undefined ? 'not-a-repeat' : undefined);
function delayed(exclusion, { sinceObjective }) {
    if (exclusion) {
        return { exclusion };
    }
    if (sinceObjective === undefined) {
        return { exclusion: 'no-earlier-answer' };
    }
    return sinceObjective < exports.DELAYED_AFTER_MS ? { exclusion: 'too-soon' } : { elapsedMs: sinceObjective };
}
function firstAttempt(attempt) {
    const exclusion = notNew(attempt);
    return exclusion ? { exclusion } : { elapsedMs: attempt.sinceObjective };
}
// A new question is never the one that was missed, so each earlier miss is on a different question.
function transfer(attempt) {
    const exclusion = notNew(attempt) ?? (attempt.sinceMiss === undefined ? 'no-earlier-miss' : undefined);
    return exclusion ? { exclusion } : { elapsedMs: attempt.sinceMiss };
}
function repeat(attempt) {
    const exclusion = notRepeat(attempt);
    return exclusion ? { exclusion } : { elapsedMs: attempt.sinceQuestion };
}
function intervalOf(times) {
    times.sort((one, two) => one - two);
    const middle = Math.ceil(times.length / 2) - 1;
    return { shortestMs: times[0], medianMs: times[middle], longestMs: times.at(-1), sample: times.length };
}
function measure(attempts, judge) {
    const counted = [];
    const times = [];
    const exclusions = {};
    for (const attempt of attempts) {
        const judgment = judge(attempt);
        if ('exclusion' in judgment) {
            exclusions[judgment.exclusion] = (exclusions[judgment.exclusion] ?? 0) + 1;
            continue;
        }
        counted.push(attempt.event);
        if (judgment.elapsedMs !== undefined) {
            times.push(judgment.elapsedMs);
        }
    }
    return { accuracy: (0, question_metrics_js_1.accuracyOf)(counted), elapsed: intervalOf(times), exclusions };
}
const measuresOf = (attempts) => ({
    firstAttempts: measure(attempts, firstAttempt),
    transferAfterMiss: measure(attempts, transfer),
    sameQuestionRepeats: measure(attempts, repeat),
    delayedOnNewQuestion: measure(attempts, attempt => delayed(notNew(attempt), attempt)),
    delayedOnSameQuestion: measure(attempts, attempt => delayed(notRepeat(attempt), attempt)),
});
// One question is one row, in whatever quiz a player met it.
const inOneQuiz = (rows = []) => rows.map(row => ({ ...row, questionerType: '' }));
/**
What the players did with each mapped question. A mapped question with no answer is in the
list too, with no value. The time and the wrong answers come from the mapped versions only.
A display and a report name no version, so those two numbers cover each version of the key.
*/
function questionsOf(attempts, places, { answers, displays, reports }) {
    const metrics = (0, question_metrics_js_1.questionMetrics)({ answers: inOneQuiz(answers), displays: inOneQuiz(displays), reports: inOneQuiz(reports) });
    const metricsOf = new Map(metrics.map(one => [one.questionKey, one]));
    const unknown = { value: undefined, sample: 0, isEnough: false };
    return Array.from(places, ([questionKey, { objectiveId, scenarioId }]) => {
        const own = attempts.filter(attempt => !attempt.problem && attempt.event.questionKey === questionKey).map(attempt => attempt.event);
        // Only a row with the four answers proves what the choices were.
        const withChoices = own.filter(event => possibleVersions(event).length > 0);
        const known = metricsOf.get(questionKey);
        return {
            questionKey,
            objectiveId,
            scenarioId,
            answers: own.length,
            medianActiveMs: (0, question_metrics_js_1.activeMsAt)(0.5, own),
            confusionPer100: reports ? known?.confusionPer100 ?? unknown : 'unavailable',
            abandonRate: displays ? known?.abandonRate ?? unknown : 'unavailable',
            distractors: withChoices.length > 0 ? (0, question_metrics_js_1.distractorsOf)(withChoices) : undefined,
        };
    });
}
/**
The report on a history in any order. It names no player and no sitting.
*/
function transferReport(mapping, history) {
    const places = placesOf(mapping);
    const answers = [...history.answers];
    answers.sort((one, two) => (0, answer_history_js_1.timeOf)(one) - (0, answer_history_js_1.timeOf)(two));
    const byPlayer = new Map();
    for (const event of answers) {
        const own = byPlayer.get(event.playerId);
        if (own) {
            own.push(event);
        }
        else {
            byPlayer.set(event.playerId, [event]);
        }
    }
    const attempts = Array.from(byPlayer.values(), events => attemptsOf(events, places)).flat();
    // The wrong answers of a question are those of its last answer, so the players must not stay one after the other.
    attempts.sort((one, two) => (0, answer_history_js_1.timeOf)(one.event) - (0, answer_history_js_1.timeOf)(two.event));
    const objectiveIds = [...new Set(mapping.map(question => question.objectiveId))];
    return {
        delayedAfterMs: exports.DELAYED_AFTER_MS,
        enoughAnswers: question_metrics_js_1.ENOUGH,
        answers: answers.length,
        all: measuresOf(attempts),
        objectives: objectiveIds.map(objectiveId => ({ objectiveId, ...measuresOf(attempts.filter(attempt => attempt.objectiveId === objectiveId)) })),
        questions: questionsOf(attempts, places, { ...history, answers }),
        // No store says why a player played a question again.
        voluntaryReplay: 'unavailable',
    };
}
