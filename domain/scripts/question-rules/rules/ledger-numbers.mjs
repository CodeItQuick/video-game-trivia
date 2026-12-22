// QQ033: a numeric key against the number of the claim that keys it. QUIZ-1228.
//
// The claim is a claim of `evidenceClaimIds`, or else the ledger row that names the question
// with the role `key`. The rule reads the numbers of the claim and of its boundary with the
// reader of QQ002 to QQ004, and compares the key with each number in the unit of the key.
//
// - The key holds the measured number, and no other answer with the same words holds it.
// - A number in an answer is rounded. "About 60 percent" and "sixty percent" hold 61 percent
//   when the two are `tolerance` apart at most: 20 percent of the measured number, and for a
//   percentage at least 0.5 and at most 7.5 points. Only "exactly" makes a number exact.
// - "From 28 to 89 percent" also measures a change: about 3.2 times, 218 percent and 61 points.
// - A percentage and percentage points are two units. A relative change ("55 percent
//   faster") and a share ("61 percent of the prompts") are two kinds of one percentage.
// - A share counts a whole, such as "of students' prompts", and the question names it.
// - A claim about models that names a year was measured then. A question with no date or
//   version goes to review, because only a reader knows if the year changes the result.
// - A count with no unit, such as "nine studies", is not compared.
// - The rule gives a Warning only when the claim column holds one number in the unit of the key,
//   with no "no" or "not" before it. Every other case that it cannot decide goes to review.
// - It gives no Error: the one number of a claim can measure something else than the key does,
//   such as the top two against the middle four, and only a reader sees that.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { URL } from 'node:url';
import { parseLedger } from '../../../../.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs';
import { quantitiesOf } from './numeric-answers.mjs';

const LEDGERS = new URL('../../../../docs/research/practice/', import.meta.url);
const READER = JSON.parse(readFileSync(new URL('numeric-answers.json', import.meta.url), 'utf8')).settings;
const COMPARED = new Set(['percent', 'points', 'times', 'time', '$']);
const SHARES = new Set(['percent', 'points']);
const NAMES = { percent: 'percent', points: 'percentage points', times: 'a multiple', time: 'a duration', $: 'money' };
const WRONG = ['a', 'b', 'e'];
const RELATIVE = 'relative change';

const ledgers = new Map();

function claimsOfArea(area) {
    if (!ledgers.has(area)) {
        const file = new URL(`${area}.md`, LEDGERS);
        ledgers.set(area, existsSync(file) ? parseLedger(readFileSync(file, 'utf8')).claims : []);
    }
    return ledgers.get(area);
}

/**
The claims that key a question. A fixture names the place of its original in `source`.
*/
export function keyClaims({ raw, bank, file, index }, claimsOf) {
    const named = raw.intent?.evidenceClaimIds ?? [];
    if (named.length > 0) {return named.map(id => claimsOf(id.replace(/-\d+$/, '')).find(claim => claim.id === id)).filter(Boolean);}
    const [place, at] = (raw.source ?? `${bank}/${path.basename(file)}#${index}`).split('#', 2);
    const [name, folder = ''] = place.split('/').toReversed();
    const isKey = claim => claim.questions.some(one => one.file === name && one.index === Number(at) && one.role === 'key');
    return folder.endsWith('-questions') ? claimsOf(folder.replace(/-questions$/, '').replaceAll('-', '_')).filter(claim => isKey(claim)) : [];
}

// "60 of the 100 prompts", and not "pass@200 of 77.0 percent", whose 77.0 is the measure.
const COUNT_OF = /(?<![\w@.])(\d+) of (?:the )?(\d+)(?!\.?\d| ?(?:%|percent|points)\b)/g;
const JOINS = [', and', ',', ' and', ' or', ' to', ' against', ' vs.', ' vs', ' versus'].map(join => join.replace('.', String.raw`\.`));
const UNITS_AFTER = ['percentage points', 'percent', 'points', 'ms', 'seconds', 'minutes', 'hours', 'days', 'weeks', 'times', 'x'];
// A bare number, not a year, that a joined number with a unit follows.
const UNIT_AFTER = new RegExp(String.raw`(?<![\d.])((?!(?:19|20)\d\d\b)\d+(?:\.\d+)?)(?=(?:${JOINS.join('|')}) (?:about |around )?\d+(?:\.\d+)? ?(%|(?:${UNITS_AFTER.join('|')})\b))`, 'g');

/**
The text with the forms the reader does not know. "60 of the 100 prompts" is a share, as "60
out of 100" is. In "49 against 74 percent" and "85, 55 and 40 percent", each number is a percentage.
*/
function normalized(text) {
    let result = text.replaceAll(COUNT_OF, '$1 out of $2').replaceAll(/\bnear-(?=\d)/g, 'near ');
    for (let pass = 0; pass < 5; pass += 1) {
        const next = result.replaceAll(UNIT_AFTER, (_, number, unit) => (unit === '%' ? `${number}%` : `${number} ${unit}`));
        if (next === result) {break;}
        result = next;
    }
    return result;
}

// "Differed by 20 percent" is a change, and "used by 61 percent of the teams" is a share.
function changeOf(text, { start, end, isCount }, settings) {
    const before = text.slice(0, start);
    const after = text.slice(end);
    if (new RegExp(settings.relativeAfter, 'i').test(after) || new RegExp(settings.relativeBefore, 'i').test(before)) {return RELATIVE;}
    if (isCount || /^ of\b/i.test(after)) {return 'share';}
    return /^by\b/i.test(text.slice(start, end)) ? RELATIVE : undefined;
}

const stem = word => word.toLowerCase().replace(/['’]s?$/, '').replace(/s$/, '');

// "61 percent of the prompts" and "60 out of 100 prompts" count prompts.
function wholeOf(text, { end, isCount }, settings) {
    const phrase = (isCount ? /^ (?:of )?((?:[\w'’-]+ ?){1,4})/i : /^ of ((?:[\w'’-]+ ?){1,4})/i).exec(text.slice(end))?.[1] ?? '';
    const words = phrase.replace(new RegExp(settings.wholeEnds, 'i'), '').split(' ').filter(Boolean);
    const content = words.filter(word => !settings.notWhole.includes(word.toLowerCase()));
    return content.slice(0, 2);
}

// A number in words or digits is rounded, so it is approximate. Only "exactly" makes it exact.
const kindOf = (one, text) => (one.kind === 'exact' && !/\b(?:exactly|precisely)\b/i.test(text) ? 'about' : one.kind);

function readNumbers(text, settings) {
    const reader = { ...READER, above: [...READER.above, ...settings.claimAbove] };
    return quantitiesOf(text, reader).map(one => ({ ...one, kind: kindOf(one, text), change: changeOf(text, one, settings) }));
}

const point = (number, fields) => ({ low: number, high: number, kind: 'exact', change: RELATIVE, isDerived: true, ...fields });

/**
The changes that "from 28 to 89 percent" measures: a multiple, a relative change and, for a
percentage, the difference in points. Each one is a size, with no sign.
*/
function derivedOf(text, quantities) {
    return quantities.slice(1).flatMap((to, index) => {
        const from = quantities[index];
        const isChange = /\bfrom $/i.test(text.slice(0, from.start)) && /^ to $/.test(text.slice(from.end, to.start));
        if (!isChange || from.unit !== to.unit || !isPoint(from) || !isPoint(to) || from.low === 0) {return [];}
        const ratio = to.low / from.low;
        const fields = { text: text.slice(from.start, to.end) };
        const points = from.unit === 'percent' ? [point(Math.abs(to.low - from.low), { ...fields, unit: 'points' })] : [];
        return [point(Math.max(ratio, 1 / ratio), { ...fields, unit: 'times' }), point(Math.abs(ratio - 1) * 100, { ...fields, unit: 'percent' }), ...points];
    });
}

const NEGATED = /\b(?:no|not|never|none|neither|nor|without|cannot|\w+n['’]t)\b(?:\W+\w+){0,5}\W*$/i;

function numbersOf(claim, settings) {
    return [['claim', claim.claim], ['boundary', claim.boundary]].flatMap(([column, original]) => {
        const text = normalized(original);
        const quantities = readNumbers(text, settings).filter(one => one.low <= one.high);
        const plain = quantities.filter(one => one.unit === undefined && !/^(?:19|20)\d\d$/.test(one.text));
        const read = [...quantities.filter(one => COMPARED.has(one.unit)), ...derivedOf(text, quantities)];
        const numbers = read.map(one => ({
            ...one, claimId: claim.id, column, isNegated: NEGATED.test(text.slice(0, one.start)), whole: wholeOf(text, one, settings),
        }));
        return [...numbers, ...plain.map(one => ({ ...one, claimId: claim.id, column, isPlain: true }))];
    });
}

/**
The number of an answer, when the answer is a number. "Neither half" and "the non-functional
half" name a half and are no number. `words` are the words beside the number, such as "faster".
*/
function answerOf(answer, settings) {
    const text = normalized(answer);
    const quantities = readNumbers(text, settings);
    if (quantities.length !== 1) {return { answer, quantities };}
    const [only] = quantities;
    const rest = `${text.slice(0, only.start)} ${text.slice(only.end)}`.toLowerCase().split(/[^a-z]+/).filter(Boolean);
    const words = rest.filter(word => !settings.fillers.includes(word)).toSorted((one, two) => one.localeCompare(two));
    const other = words.filter(word => !settings.directions.includes(word));
    const isNumber = other.length <= 2 && other.every(word => !settings.negations.includes(word));
    const isApproximate = Boolean(only.isApproximate) || new RegExp(String.raw`^(?:${READER.about.join('|')})\b`, 'i').test(text);
    return isNumber ? { answer, quantities, only: { ...only, words, isApproximate } } : { answer, quantities: [] };
}

const isPoint = one => one.low === one.high && ['exact', 'about', 'maximum'].includes(one.kind);
const decimalsOf = number => String(number).split('.', 2)[1]?.length ?? 0;
const rounded = (number, decimals) => Number(number.toFixed(decimals));

/**
How far a rounded answer can be from a measured number: `fraction` of the measured number, and
for a percentage at least `floor` and at most `cap` points. An answer to 4 percent is within 0.8
points, and an answer to 61 percent within 7.5.
*/
function toleranceOf({ unit, low, high }, { tolerance }) {
    const share = tolerance.fraction * Math.max(Math.abs(Number.isFinite(low) ? low : 0), Math.abs(Number.isFinite(high) ? high : 0));
    return SHARES.has(unit) ? Math.min(tolerance.cap, Math.max(tolerance.floor, share)) : share;
}

// 3 - 2.4 is more than 0.6 in a double, so a limit has room for the last digits.
const isNear = (answer, measured, settings) => Math.abs(measured.low - answer.low) <= toleranceOf(measured, settings) + 1e-9;

function inside(measured, range) {
    const isLowIn = measured.low > range.low || (measured.low === range.low && (!range.isLowOpen || Boolean(measured.isLowOpen)));
    const isHighIn = measured.high < range.high || (measured.high === range.high && (!range.isHighOpen || Boolean(measured.isHighOpen)));
    return isLowIn && isHighIn;
}

function meets(measured, range) {
    const isBelow = measured.high < range.low || (measured.high === range.low && (range.isLowOpen || measured.isHighOpen));
    const isAbove = measured.low > range.high || (measured.low === range.high && (range.isHighOpen || measured.isLowOpen));
    return !isBelow && !isAbove;
}

// "About 5 to 6 percent" reaches past its ends. A limit in a claim, such as "no more than 5
// percent", is met by "under 5 percent".
function keyRange(key, measured, settings) {
    const reach = key.isApproximate ? toleranceOf(measured, settings) : 0;
    const range = { ...key, low: key.low - reach, high: key.high + reach };
    return isPoint(measured) ? range : { ...range, isLowOpen: false, isHighOpen: false };
}

/**
True when the key holds the measured number, false when it does not, and undefined when the
rule cannot say: a measured range against one point.
*/
function holds(key, measured, settings) {
    if (key.kind === 'range') {return inside(measured, keyRange(key, measured, settings));}
    if (!isPoint(measured)) {return;}
    if (key.kind === 'exact') {return rounded(measured.low, decimalsOf(key.low)) === key.low;}
    return isNear(key, measured, settings);
}

/**
True when a wrong answer can also be read as the measured number. A point answer that is
farther from it than the key is loses to the key.
*/
function alsoHolds(wrong, key, measured, settings) {
    // "Over 33 percent" in a claim is the least that a study found, and not a range of results.
    if (!isPoint(measured)) {return wrong.kind === 'range' && inside(measured, wrong);}
    if (wrong.kind === 'range') {return meets(measured, wrong);}
    if (wrong.kind === 'exact') {return rounded(measured.low, decimalsOf(wrong.low)) === wrong.low;}
    const isNoFarther = !isPoint(key) || Math.abs(measured.low - wrong.low) <= Math.abs(measured.low - key.low);
    return isNear(wrong, measured, settings) && isNoFarther;
}

/**
The one number of the claim column, read and not derived, with no negation before it. In `unit`
when it is given. Only this number can make a Warning.
*/
function soleOf(measured, unit) {
    const inClaim = measured.filter(one => !one.isPlain && !one.isDerived && one.column === 'claim' && (unit === undefined || one.unit === unit));
    return inClaim.length === 1 && !inClaim[0].isNegated ? inClaim[0] : undefined;
}

const listed = numbers => numbers.slice(0, 3).map(one => `'${one.text}' (${one.claimId})`).join(', ');
const isSame = (one, two) => Math.abs(one.low - two.low) < 1e-9 && Math.abs(one.high - two.high) < 1e-9;

function keyChangeOf(question, key, settings) {
    if (key.change) {return key.change;}
    if (new RegExp(settings.relativeQuestion, 'i').test(question.question)) {return RELATIVE;}
    return new RegExp(settings.shareQuestion, 'i').test(question.question) ? 'share' : undefined;
}

/**
The measured numbers that the key can be compared with, or the one issue that stops the comparison.
*/
function comparable(question, key, measured, settings) {
    const c = question.options.c;
    const read = measured.filter(one => !one.isPlain);
    const sameUnit = read.filter(one => one.unit === key.unit);
    if (sameUnit.length === 0) {
        const confused = read.find(one => SHARES.has(one.unit) && SHARES.has(key.unit) && !one.isDerived && isSame(one, key));
        if (confused) {return { issue: { message: `the key '${c}' is in ${NAMES[key.unit]}, and the claim reports '${confused.text}' in ${NAMES[confused.unit]}`, isReview: soleOf(measured) !== confused } };}
        const given = read.length > 0 ? `it gives ${listed(read)}` : 'it gives no number with a unit';
        return { issue: { message: `the claim gives no number in ${NAMES[key.unit]} for the key '${c}': ${given}`, isReview: true } };
    }
    const change = keyChangeOf(question, key, settings);
    const sameKind = sameUnit.filter(one => !one.change || !change || one.change === change);
    if (sameKind.length > 0) {return { numbers: sameKind };}
    const confused = sameUnit.find(one => isSame(one, key));
    const message = confused
        ? `the key '${c}' reads as a ${change}, and the claim reports '${confused.text}' as a ${confused.change}`
        : `the key '${c}' reads as a ${change}, and the claim gives only ${listed(sameUnit)}`;
    return { issue: { message, isReview: !confused || soleOf(measured, key.unit) !== confused } };
}

/**
True when no reading of the claim can hold the key: the sole number of the claim column in the
unit of the key, before any filter by kind, and no plain number that the key would hold in its own unit.
*/
function isClearMiss(key, numbers, measured, settings) {
    const only = soleOf(measured, key.unit);
    const plainHeld = measured.some(one => one.isPlain && holds(key, { ...one, kind: 'exact' }, settings));
    return numbers.length === 1 && numbers[0] === only && !plainHeld && holds(key, only, settings) === false;
}

// "About 59 percent of prompts" and "about 60 percent" count the same. "Slower" and "faster" do not,
// and two answers that each name a different noun do not.
function countSame(one, two, { directions }) {
    const directionsOf = words => words.filter(word => directions.includes(word)).join(',');
    const nounsOf = words => words.filter(word => !directions.includes(word)).join(',');
    const nouns = [nounsOf(one.words), nounsOf(two.words)];
    return directionsOf(one.words) === directionsOf(two.words) && (nouns[0] === nouns[1] || nouns.includes(''));
}

function heldIssues(question, key, held, settings) {
    // A key that holds two numbers of the claim does not say which one it means.
    if (held.length !== 1) {return [];}
    const [measured] = held;
    const comparableAnswers = WRONG.map(slot => ({ slot, ...answerOf(question.options[slot], settings) }))
        .filter(one => one.only?.unit === key.unit && countSame(one.only, key, settings));
    return comparableAnswers
        .filter(wrong => alsoHolds(wrong.only, key, measured, settings))
        .map(wrong => ({ field: wrong.slot, message: `the answer '${wrong.answer}' holds '${measured.text}' of the claim ${measured.claimId}, as the key does` }));
}

function wholeIssues(question, held) {
    const said = new Set(`${question.setup} ${question.question} ${question.options.c}`.split(/[^\w'’]+/).map(word => stem(word)));
    const missing = held.find(one => one.change === 'share' && one.whole.length > 0 && one.whole.every(word => !said.has(stem(word))));
    return missing ? [{ field: 'question', message: `the claim counts '${missing.text}' of '${missing.whole.join(' ')}', and the question does not name it`, isReview: true }] : [];
}

// A result of a model changes with the model, so it names the year or the version.
function dateIssues(question, claims, settings) {
    const ofModels = claims.filter(claim => new RegExp(settings.models, 'i').test(`${claim.claim} ${claim.boundary}`));
    const years = [...new Set(ofModels.flatMap(claim => `${claim.claim} ${claim.boundary}`.match(/\b(?:19|20)\d\d\b/g) ?? []))];
    const asked = [question.setup, question.question, ...Object.values(question.options)].join(' ');
    return years.length === 0 || /\b(?:19|20)\d\d\b/.test(asked) || new RegExp(settings.version, 'i').test(asked) ? [] : [{ field: 'question', message: `the claim was measured in ${years.join(', ')}, and the question names no date or version`, isReview: true }];
}

/**
The issues of one question against the claims that key it.
*/
export function numberIssues(question, claims, settings) {
    const key = answerOf(question.options.c, settings);
    // A count with no unit, such as "nine" or "one study", is not compared.
    if (claims.length === 0 || key.quantities.every(one => !COMPARED.has(one.unit))) {return [];}
    const c = question.options.c;
    if (!key.only) {return [{ field: 'c', message: `the rule cannot read one number with a unit in the key '${c}'`, isReview: true }];}
    const measured = claims.flatMap(claim => numbersOf(claim, settings));
    if (measured.every(one => one.isPlain)) {
        const ids = claims.map(claim => claim.id).join(', ');
        return [{ field: 'c', message: `the claim ${ids} has no number with a unit that the rule can read, so a reader compares it with the key '${c}'`, isReview: true }];
    }
    const { issue, numbers } = comparable(question, key.only, measured, settings);
    if (issue) {return [{ field: 'c', ...issue }];}
    const held = numbers.filter(one => holds(key.only, one, settings) === true);
    if (held.length === 0) {
        const isClear = isClearMiss(key.only, numbers, measured, settings);
        const message = isClear
            ? `the key '${c}' does not hold '${numbers[0].text}' of the claim ${numbers[0].claimId}`
            : `the rule cannot find the number of the key '${c}' among ${listed(numbers)}`;
        return [{ field: 'c', message, isReview: !isClear }];
    }
    return [...heldIssues(question, key.only, held, settings), ...wholeIssues(question, held), ...dateIssues(question, claims, settings)];
}

const base = {
    source: 'domain/src/vibe-coding-questions/staff.ts#57',
    setup: 'A 2025 study counted the prompts of students who built apps on Replit.',
    question: 'What share of the student prompts were debugging?',
    a: 'About 5 percent',
    b: 'About 25 percent',
    e: 'About 90 percent',
};

export const rules = [{
    id: 'QQ033',
    title: 'A numeric key does not hold the number of its claim',
    passes: { ...base, c: 'About 60 percent' },
    fails: { ...base, c: 'About 40 percent' },
    checkQuestion: (question, settings) => numberIssues(question, keyClaims(question, claimsOfArea), settings),
}];
