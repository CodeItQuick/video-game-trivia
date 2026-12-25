// Finds what a person looks at in a bank: one exercise in many questions, and figures that only a study
// gives. QUIZ-1329.
//
// A flag is no defect. A number in a question is often necessary, so no flag stops a check.
import { loadRules } from '../question-rules/engine.mjs';

const [TEMPLATE_RULE] = await loadRules(['QQ024']);

// QQ024 asks if one template fills a bank, at 5 percent of it. An author looks earlier, at five questions.
const TEMPLATE_SETTINGS = { templateWords: 4, templateShare: 0.01, templateMinimum: 4 };
// The Vibe Coding bank has 8 groups of setups with this share of common words, and each group tells one story. A
// share of 0.3 also joins different stories. A setup of few words shares them by chance.
const SAME_SCENARIO = 0.4;
const FEWEST_WORDS = 6;

const FILLERS = new Set(['a', 'an', 'the', 'and', 'or', 'of', 'to', 'in', 'on', 'at', 'for', 'with', 'from', 'by', 'as', 'it', 'its', 'is', 'are', 'was', 'that', 'this', 'your', 'you', 'they', 'their', 'one', 'two', 'each']);
// A whole token such as "2025", "99.4" or "1,000", and not "GPT-4o" or "24-hour".
const FIGURE = /^\d[\d.,]*$/;
const LABEL = /\b(?:bug|group|level|part|phase|round|set|step|task|trial|version) \d+\b/gi;
const YEAR = /^(?:19|20)\d\d$/;
// "In a trial" and "a 2025 review" name a source. A free trial, a code review and paper receipts do not.
const SOURCE = /\b(?:study|studies|surveys?|experiments?|(?<!free )trials?|benchmarks?|meta-analysis|researchers)\b/i;
const REVIEW_OF_SOURCES = /\b\d{4} (?:review|analysis|audit|paper)\b|\breview of \d/i;

const contentWords = text => new Set((text.toLowerCase().match(/[a-z]+/g) ?? []).filter(word => !FILLERS.has(word)));
const figuresOf = text => text.replaceAll(LABEL, '').split(/[^\w.,-]+/).map(token => token.replace(/[.,]$/, '')).filter(token => FIGURE.test(token));

/**
The questions that start with the same words, and the setups that do. A longer group comes first.
*/
function repeatedTemplates(questions) {
    return ['question', 'setup'].flatMap(field => {
        const asked = questions.filter(one => one[field].trim() !== '').map(one => ({ original: one, question: one[field] }));
        const issues = TEMPLATE_RULE.checkBank(asked, TEMPLATE_SETTINGS);
        const groups = Map.groupBy(issues, one => one.message).values().toArray();
        return groups.map(group => ({
            field,
            message: group[0].message.replace('questions start', () => `${field}s start`),
            questions: group.map(one => one.question.original),
        }));
    }).toSorted((one, two) => two.questions.length - one.questions.length);
}

function isSameScenario(one, two) {
    const shared = one.intersection(two).size;
    return shared / (one.size + two.size - shared) >= SAME_SCENARIO;
}

/**
The questions whose setups tell one story. A question joins a group when its setup is close to one of the group.
*/
function similarScenarios(questions) {
    let groups = [];
    for (const question of questions) {
        const words = contentWords(question.setup);
        if (words.size < FEWEST_WORDS) {continue;}
        const { near = [], far = [] } = Object.groupBy(groups, group => group.some(one => isSameScenario(one.words, words)) ? 'near' : 'far');
        groups = [...far, [...near.flat(), { question, words }]];
    }
    return groups.filter(group => group.length > 1).map(group => ({
        message: `${group.length} setups share at least ${100 * SAME_SCENARIO}% of their words with another setup of the group`,
        questions: group.map(one => one.question).toSorted((one, two) => questions.indexOf(one) - questions.indexOf(two)),
    }));
}

/**
The questions of one tier with the same scenario. Each tier uses a scenario one time, so a question in another tier is no repeat.
*/
function mappedScenarios(questions) {
    const tiers = Map.groupBy(questions.filter(one => one.mapping), one => one.file).values().toArray();
    return tiers.flatMap(tier => [...Map.groupBy(tier, one => one.mapping.scenarioId)])
        .filter(([, group]) => group.length > 1)
        .map(([scenarioId, group]) => ({ message: `${group.length} questions of one tier have the scenario ${scenarioId}`, questions: group }));
}

/**
Why the figures of one question can point to recall of a study, or undefined. A figure that an answer, the question
or the essential context uses is part of the task. A question that names no study supplies its own figures. A year is no figure here, because it
dates the result.
*/
function figureMessage({ setup, question, options, intent }) {
    const stem = `${setup} ${question}`;
    if (!SOURCE.test(stem) && !REVIEW_OF_SOURCES.test(stem)) {return;}
    const given = figuresOf(stem).filter(figure => !YEAR.test(figure));
    const answers = Object.values(options);
    if (given.length === 0 && answers.every(answer => figuresOf(answer).length > 0)) {
        return `the key '${options.c}' is a figure of a study, and the setup gives no figure to work it out`;
    }
    const context = intent?.essentialContext ?? [];
    const used = new Set(figuresOf([question, ...answers, ...context].join(' ')));
    const unused = new Set(given).difference(used);
    return unused.size > 0 ? `the setup names a study and gives ${[...unused].join(', ')}, and nothing says that the answer needs it` : undefined;
}

const incidentalFigures = questions => questions
    .map(question => ({ message: figureMessage(question), questions: [question] }))
    .filter(one => one.message);

/**
The flags of one bank. Each one holds a message and the questions to look at.
*/
export function flagsOf(questions) {
    return {
        repeatedTemplates: repeatedTemplates(questions),
        repeatedScenarios: [...mappedScenarios(questions), ...similarScenarios(questions)],
        incidentalFigures: incidentalFigures(questions),
    };
}
