// QQ010, QQ013 and QQ017: a text that is hard to read on the first try. QUIZ-1219.
//
// Each rule reads prose. A block of code or a formula has no sentence, so its symbols
// do not count as words or acronyms.
import { sentencesOf, STEP, STRUCTURED, wordCount } from '../../question-text.mjs';
import { DISPLAYED } from '../../read-bank.mjs';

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
    id: 'QQ017',
    title: 'A very short answer leaves out how its two parts connect',
    passes: { ...base, a: 'It gets worse', b: 'It becomes perfect', c: 'It improves', e: 'It stays the same' },
    fails: { ...base, a: 'It gets worse', b: 'It becomes perfect', c: 'It improves, imperfectly', e: 'It stays the same' },
    checkQuestion: compressedAnswers,
    report: shortReport,
}];
