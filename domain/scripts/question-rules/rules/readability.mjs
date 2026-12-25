// QQ010, QQ013, QQ015, QQ016 and QQ017: a text that is hard to read on the first try. QUIZ-1219.
//
// Each rule reads prose. A block of code or a formula has no sentence, so its symbols
// do not count as words, clauses or acronyms.
import { countsOf, sentencesOf } from '../../../../.claude/skills/sharpening-quiz-questions/scripts/stem-stats.mjs';
import {
    answerReasons, exceptionFor, formatOf, loadBudgets, setupReasons, STEP, STRUCTURED, totalReasons, wordCount,
} from '../../../../.claude/skills/sharpening-quiz-questions/scripts/word-budgets.mjs';
import { DISPLAYED } from '../../read-bank.mjs';

const budgets = loadBudgets();
const base = {
    setup: 'Your service reads each order from a cache.',
    question: 'What does the cache return first?',
    a: 'The old value of the order',
    b: 'An error for each order',
    c: 'The new value of the order',
    e: 'An empty list of orders',
};

const NOT_PROSE = [
    STRUCTURED,
    /`[^`]*`/g,
    /\$\$[^$]*\$\$/g,
    /\\\([^]*?\\\)/g,
    /\\\[[^]*?\\\]/g,
    // A space inside a `$`, or a digit after the second one, is an amount of money, as in `$5-$10`.
    /\$(?!\s)[^$\n]*(?<!\s)\$(?!\d)/g,
];

function proseOf(text) {
    let prose = text;
    // A block on its own lines ends the sentence before it. A word such as `retry` is inside a sentence.
    for (const pattern of NOT_PROSE) {prose = prose.replaceAll(pattern, match => match.includes('\n') ? ' . ' : ' ');}
    // Each step of a list is a sentence, with a period or without one.
    prose = prose.replaceAll(STEP, ' . $1 . ');
    return prose.replaceAll(/\s([.,;:?!)])/g, '$1').replace(/^[\s.]+(?=\s)/, '').trim();
}

/**
The prose of each field. An empty field has no entry.
*/
function fieldsOf({ setup, question, options, explanation }) {
    const texts = [['setup', setup], ['question', question], ...DISPLAYED.map(slot => [slot, options[slot]]), ['explanation', explanation]];
    return texts.map(([field, text]) => ({ field, text: proseOf(text) })).filter(({ text }) => /[\p{L}\p{N}]/u.test(text));
}

const partOf = field => DISPLAYED.includes(field) ? 'answer' : field;

// --- QQ010 ---

// Two capitals or more. A name with small letters, such as GitHub, is not an acronym, and
// .NET, SWE-bench, SWE-agent and LR-Miner are names too.
const TOKEN = /(?<![\w.-])[A-Z][\w-]*/g;
const ACRONYM = /^[A-Z0-9]+(?:-[A-Z0-9]+)*(?=s?(?:-[a-z]|$))/;
const NAME = /-(?:bench|BENCH|agent|[A-Z][a-z])/;

function acronymsIn(text) {
    const tokens = (text.match(TOKEN) ?? []).filter(token => !NAME.test(token));
    return tokens.map(token => ACRONYM.exec(token)?.[0] ?? '').filter(one => /^[A-Z0-9]*[A-Z]\d*[A-Z]/.test(one));
}

function isKnown(acronym, known) {
    return known.has(acronym) || acronym.split('-').every(piece => known.has(piece) || /^\d+$/.test(piece));
}

// "After an SLO breach, a page wakes you" starts with a phrase, and its comma starts no gloss.
const INTRODUCTION = String.raw`(?:^|[.?!] )(?:After|At|Before|During|For|If|In|On|Once|Under|When|While|With)\b`;

/**
A text defines an acronym with a gloss next to it, or with the words that its letters come from.
*/
function isDefined(acronym, text, kinds) {
    const name = `${acronym}s?`;
    const kind = String.raw`(?:${kinds.join('|')})s?\b`;
    const gloss = new RegExp([
        String.raw`\w["”]? \(${name}\)`,
        String.raw`\b${name} \((?!\d)`,
        String.raw`\b${name}, (?:which|short|or|meaning)\b`,
        String.raw`(?<!${INTRODUCTION}[^,.?!]*)\b${name}(?: \w+)?, an?\b`,
        String.raw`\b${name}(?: \w+)?, an? [^,.?!]*,(?! (?:and|but|or|so|then)\b)`,
        // One gloss for a list, as in "CTL and ATL, two temporal logics".
        String.raw`(?<!${INTRODUCTION}[^,.?!]*)\b${name}(?:, [\w-]+)*,? and [\w-]+, (?:two|three|four) `,
        String.raw`(?<!${INTRODUCTION}[^,.?!]*)\b[\w-]+ and ${name}, (?:two|three|four) `,
        String.raw`\b${name}, the (?:\w+ ){0,3}${kind}`,
        String.raw`\b(?:or|called|named|abbreviated) ${name}\b`,
        String.raw`\b${name} (?:is|are) (?:an?|the)\b`,
        String.raw`\b${name} (?:means|stands for)\b`,
        String.raw`\b${name}(?: (?!(?:an?|and|at|by|for|from|in|of|on|or|the|to|with)\b)\w+){0,2} ${kind}`,
        String.raw`\b${kind} ${name}\b`,
    ].join('|'));
    const initials = text.split(/[\s-]+/).map(word => word.replace(/^\W+/, '').charAt(0)).join('').toUpperCase();
    return gloss.test(text) || (acronym.length > 2 && initials.includes(acronym.replaceAll('-', '')));
}

/**
A question that asks for the meaning of an acronym tests it, so a definition gives the key.
*/
const isTested = (acronym, question) =>
    new RegExp(String.raw`\bwhat (?:is|are) (?:an? |the )?${acronym}s?\?|\b(?:mean|stand for|distinguish\w*|difference between)\b.*\b${acronym}|\b${acronym}s? (?:mean|stand for)\b`, 'i').test(question);

/**
A player reads the explanation after the answer, so the rule does not read it.
*/
function undefinedAcronyms(question, { knownAcronyms, knownNames, codeWords, kinds }) {
    // `knownNames` holds software products, protocols and web standards. Their users say the
    // letters and not the words, so a definition does not help. A method, a metric or a benchmark is no such name.
    const known = new Set([...knownAcronyms, ...knownNames, ...codeWords]);
    const fields = fieldsOf(question).filter(({ field }) => field !== 'explanation');
    const whole = fields.map(({ text }) => text).join(' . ');
    const seen = new Set();
    return fields.flatMap(({ field, text }) => acronymsIn(text).flatMap(acronym => {
        if (seen.has(acronym)) {return [];}
        seen.add(acronym);
        const isClear = isKnown(acronym, known) || isDefined(acronym, whole, kinds) || isTested(acronym, question.question);
        return isClear ? [] : { field, message: `'${acronym}' has no definition in the question, and it is not a known acronym` };
    }));
}

// --- QQ013 ---

function doubleNegatives(question, { doubleNegatives: sources, negativeQuestion, negativeAnswer }) {
    const patterns = sources.map(source => new RegExp(source, 'i'));
    const inOneSentence = fieldsOf(question).flatMap(({ field, text }) => sentencesOf(text).flatMap(sentence => {
        const match = patterns.map(pattern => pattern.exec(sentence)).find(Boolean);
        return match ? { field, message: `'${match[0]}' has two negatives in '${sentence}'` } : [];
    }));
    const isNegative = new RegExp(negativeQuestion, 'i').test(sentencesOf(proseOf(question.question)).at(-1));
    const answer = new RegExp(negativeAnswer, 'i');
    const slots = DISPLAYED.filter(slot => isNegative && answer.test(question.options[slot]));
    return [...inOneSentence, ...slots.map(slot => ({ field: slot, message: `the negative answer '${question.options[slot]}' replies to the negative question '${question.question}'` }))];
}

// --- QQ015 ---

/**
The subordinate clauses of a sentence. `stem-stats.mjs` counts the word that asks the
question too, as in "Which change helps?", and that word starts no subordinate clause.
*/
function clausesOf(sentence) {
    const isAsking = /\?["'”)]?$/.test(sentence) && /(?:^|[,:] )(?:\w+ )?(?:which|who|whose|when (?:is|are|was|were|do|does|did|can|will|must|has|have))\b/i.test(sentence);
    return countsOf(sentence).clauses - (isAsking ? 1 : 0);
}

// The brackets of a call such as `all()` or `O(n)` and of a gloss such as `(SLO)` add no thought.
const parenthesesOf = sentence => (sentence.match(/(?<!\w)\((?!\)|[A-Z][A-Z0-9-]*s?\))/g) ?? []).length;

function isTechnicalTerm(word, { terms, codeWords }) {
    const plain = /\w[\w-]*/.exec(word)?.[0] ?? '';
    return (/^[A-Z][A-Z0-9]+s?$/.test(plain) && !codeWords.has(plain)) || terms.has(plain.toLowerCase()) || terms.has(plain.toLowerCase().replace(/s$/, ''));
}

/**
The part of a sentence that has the most technical terms, over `span` words.
*/
function densestSpan(sentence, { terms, codeWords, span }) {
    const words = sentence.split(/\s+/);
    const isTerm = words.map(word => isTechnicalTerm(word, { terms, codeWords }));
    const counts = words.map((_, start) => isTerm.slice(start, start + span).filter(Boolean).length);
    const count = Math.max(...counts);
    const start = counts.indexOf(count);
    return { count, text: words.slice(start, start + span).join(' ') };
}

function heavySentences(question, settings) {
    // A list of SQL words or HTTP methods is one term to a developer, and not a dense run.
    const technical = { terms: new Set(settings.technicalTerms), codeWords: new Set(settings.codeWords), span: settings.denseSpan };
    return fieldsOf(question).flatMap(({ field, text }) => sentencesOf(text).flatMap(sentence => {
        const maxWords = settings.maxSentenceWords[partOf(field)];
        const { words } = countsOf(sentence);
        const clauses = clausesOf(sentence);
        const parentheses = parenthesesOf(sentence);
        const dense = densestSpan(sentence, technical);
        const reasons = [
            words > maxWords && `${words} words (limit ${maxWords})`,
            clauses > settings.maxClauses && `${clauses} subordinate clauses (limit ${settings.maxClauses})`,
            parentheses > settings.maxParentheses && `${parentheses} parentheses (limit ${settings.maxParentheses})`,
            dense.count > settings.denseTerms && `${dense.count} technical terms in '${dense.text}' (limit ${settings.denseTerms})`,
        ].filter(Boolean);
        return reasons.length > 0 ? { field, message: `${reasons.join(', ')} in '${sentence}'` } : [];
    }));
}

// All banks together have too many sentences to spread them into `Math.max`.
function sumAndLongest(lengths) {
    let sum = 0;
    let longest = 0;
    for (const one of lengths) {
        sum += one;
        longest = Math.max(longest, one);
    }
    return { sum, longest };
}

/**
The automated readability index. It needs letters, words and sentences only, and no count of syllables.
*/
export const gradeOf = ({ letters, words, sentences }) => 4.71 * letters / words + 0.5 * words / sentences - 21.43;

function countsForGrade(sentences) {
    const text = sentences.join(' ');
    return { letters: (text.match(/[\p{L}\p{N}]/gu) ?? []).length, words: wordCount(text), sentences: sentences.length };
}

/**
The counts of the setup and the question for a reading grade, with no technical term, acronym or
code. An established term is not hard for a developer, so it must not raise the grade. QUIZ-1338.
Counts add up over questions, and grades do not.
*/
export function plainCounts(question, settings) {
    // Here a word of SQL is a term too, so `codeWords` excludes nothing.
    const technical = { terms: new Set([...settings.technicalTerms, ...settings.codeWords.map(word => word.toLowerCase())]), codeWords: new Set() };
    const sentences = fieldsOf(question)
        .filter(({ field }) => field === 'setup' || field === 'question')
        .flatMap(({ text }) => sentencesOf(text))
        .map(sentence => sentence.split(/\s+/).filter(word => /[\p{L}\p{N}]/u.test(word) && !isTechnicalTerm(word, technical)).join(' '))
        .filter(Boolean);
    return countsForGrade(sentences);
}

function readingReport(questions, settings) {
    const byPart = Map.groupBy(questions.flatMap(one => fieldsOf(one)), ({ field }) => partOf(field));
    return Object.fromEntries([...byPart].map(([part, fields]) => {
        const sentences = fields.flatMap(({ text }) => sentencesOf(text));
        const lengths = sentences.map(sentence => wordCount(sentence));
        const { sum, longest } = sumAndLongest(lengths);
        const long = lengths.filter(one => one > settings.reportedLongSentence).length;
        // A grade needs whole sentences, and most answers are a phrase.
        const grade = part === 'answer' ? '' : `, reading grade ${gradeOf(countsForGrade(sentences)).toFixed(1)} (information only)`;
        return [part, `${(sum / lengths.length).toFixed(1)} words in a sentence on average, longest ${longest}, ${long} of ${sentences.length} over ${settings.reportedLongSentence}${grade}`];
    }));
}

// --- QQ016 ---

const isPastLimit = reason => reason.pastLimit === true;

function inProse(question) {
    const options = Object.fromEntries(DISPLAYED.map(slot => [slot, proseOf(question.options[slot])]));
    return { ...question, setup: proseOf(question.setup), question: proseOf(question.question), options };
}

/**
Only a value past a limit is an issue. `question-friction.mjs` and `short-form-stats.mjs`
print a value past a target, and the report gives its count.
*/
function budgetReasons(question) {
    const prose = inProse(question);
    const format = formatOf(question, budgets);
    const { max } = budgets.formats[format].questionWords;
    const words = wordCount(prose.question);
    const ofQuestion = words > max ? [{ pastLimit: true, text: `question is ${words}w (limit ${max} for the format '${format}')` }] : [];
    return [
        ...setupReasons(prose, budgets).map(reason => ({ field: 'setup', ...reason })),
        ...ofQuestion.map(reason => ({ field: 'question', ...reason })),
        ...answerReasons(prose, budgets).map(reason => ({ field: /: ([abce]) \(/.exec(reason.text)[1], ...reason })),
        ...totalReasons(prose, budgets).map(reason => ({ field: 'question', ...reason })),
    ];
}

function pastBudget(question) {
    const isExcepted = exceptionFor(question.file, question, budgets) !== undefined;
    const past = budgetReasons(question).filter(reason => isPastLimit(reason));
    return isExcepted ? [] : past.map(({ field, text }) => ({ field, message: text }));
}

function budgetReport(questions) {
    const within = questions.filter(one => pastBudget(one).length === 0);
    return {
        'questions past a limit': questions.length - within.length,
        'questions past a target only': within.filter(one => budgetReasons(one).some(reason => !isPastLimit(reason))).length,
    };
}

// --- QQ017 ---

const shortAnswers = (question, { shortAnswerWords }) => DISPLAYED
    .map(slot => ({ slot, text: proseOf(question.options[slot]) }))
    .filter(({ text }) => text !== '' && wordCount(text) <= shortAnswerWords);

/**
A short noun phrase such as "Leftover data" has one meaning, so length alone sends no
answer to review. The sign of a compressed answer is a joint with no joining word: a
comma, a dash or a semicolon stands where "but", "because" or "in" was. When most
answers of the question have the joint, it is the shape of the answers, as in "Faster,
less accurate", and the reader learns it from the set.
*/
function compressedAnswers(question, settings) {
    const joint = new RegExp(settings.joint);
    const clear = new RegExp(settings.clearJoint, 'i');
    const jointed = DISPLAYED.filter(slot => joint.test(proseOf(question.options[slot])));
    const isShape = jointed.length > settings.jointedAnswers;
    return shortAnswers(question, settings)
        .filter(({ slot, text }) => !isShape && jointed.includes(slot) && !clear.test(text))
        .map(({ slot, text }) => ({ field: slot, message: `the answer '${text}' has ${wordCount(text)} words and leaves out how its two parts connect` }));
}

const shortReport = (questions, settings) => ({
    [`answers of ${settings.shortAnswerWords} words or fewer`]: questions.flatMap(one => shortAnswers(one, settings)).length,
    'sent to review': questions.flatMap(one => compressedAnswers(one, settings)).length,
});

export const rules = [{
    id: 'QQ010',
    title: 'An acronym has no definition, and a developer does not know it',
    passes: { ...base, setup: 'Your service has a service level objective (SLO) for the cache.' },
    fails: { ...base, setup: 'Your service has an SLO for the cache.' },
    checkQuestion: undefinedAcronyms,
}, {
    id: 'QQ013',
    title: 'Two negatives make the reader invert the sentence',
    passes: { ...base, question: 'Which change makes the test reliable?' },
    fails: { ...base, question: 'Which change does not fail to make the test less unreliable?' },
    checkQuestion: doubleNegatives,
}, {
    id: 'QQ015',
    title: 'A sentence is too long, or has too many clauses, parentheses or technical terms',
    passes: { ...base, setup: 'The cache keeps a value after the order changes.' },
    fails: { ...base, setup: 'The cache keeps a value after the order changes because the job which clears it fails.' },
    checkQuestion: heavySentences,
    report: readingReport,
}, {
    id: 'QQ016',
    title: 'The question is past a length limit, and no written reason accepts it',
    passes: { ...base, format: 'standard' },
    fails: { ...base, c: 'The new value of the order, after the job that clears the cache ran one more time' },
    checkQuestion: pastBudget,
    report: budgetReport,
}, {
    id: 'QQ017',
    title: 'A very short answer leaves out how its two parts connect',
    passes: { ...base, a: 'It gets worse', b: 'It becomes perfect', c: 'It improves', e: 'It stays the same' },
    fails: { ...base, a: 'It gets worse', b: 'It becomes perfect', c: 'It improves, imperfectly', e: 'It stays the same' },
    checkQuestion: compressedAnswers,
    report: shortReport,
}];
