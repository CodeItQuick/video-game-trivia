const { absent } = require('./absent.json');

/**
The quiz attempts of one player, read from the finished sittings in `results`.
QUIZ-1115.

A sitting reaches `results` only when it reaches its last question, so a quiz
left early is no attempt. A sitting stores the topics it was drafted to: one
topic is a topic quiz, none is a whole-branch quiz (QUIZ-1118), and a role test
is a role test whatever it was sent (QUIZ-1125). A sitting drafted to two topics
is neither, and a sitting stored before QUIZ-1115 holds no drafted topics, so it
cannot say which quiz it was. Both are left out.

Records arrive newest first, as `results.findAll` returns them, and every list
here keeps that order.
*/
function attemptOf(record) {
    const attempt = {
        correct: record.statistics.correctAnswers,
        total: record.statistics.totalAttempts,
        finishedAt: record.completedAt
    };
    return attempt;
}

const appendTo = (lists, key, attempt) => {
    const list = lists[key] ?? [];
    list.push(attempt);
    lists[key] = list;
};

/**
`{ topics: { <type>: { <topic>: attempts } }, branches: { <type>: attempts },
roles: { <type>: attempts } }`.
*/
function groupAttempts(records, isRoleTest) {
    const grouped = { topics: {}, branches: {}, roles: {} };
    for (const record of records) {
        const type = record.questionerType;
        const attempt = attemptOf(record);
        const drafted = record.statistics.draftedTags;
        if (isRoleTest(type)) {
            appendTo(grouped.roles, type, attempt);
        } else if (drafted === undefined || drafted.length === 0) {
            // QUIZ-1140. A sitting stored before drafted tags were kept counts as
            // a whole-branch attempt, so a branch completed before stays complete.
            appendTo(grouped.branches, type, attempt);
        } else if (drafted.length === 1) {
            const topicsOfType = grouped.topics[type] ?? {};
            appendTo(topicsOfType, drafted[0], attempt);
            grouped.topics[type] = topicsOfType;
        }
    }
    return grouped;
}

/**
True when `candidate` scored a larger share than `best`. Cross-multiplied, so
a sitting of a different length compares fairly and nothing divides.
*/
const isBetter = (candidate, best) => candidate.correct * best.total > best.correct * candidate.total;

/**
The latest attempt, the best one and every attempt, newest first. Null when
there is none. Of two attempts with the same share, the later one is best.
*/
function quizSummary(attempts) {
    if (!attempts?.length) {return absent;}
    const [latest] = attempts;
    let best = latest;
    for (const attempt of attempts) {
        if (isBetter(attempt, best)) {best = attempt;}
    }
    const summary = { attempts: attempts.length, latest, best, history: attempts };
    return summary;
}

module.exports = { groupAttempts, quizSummary };
