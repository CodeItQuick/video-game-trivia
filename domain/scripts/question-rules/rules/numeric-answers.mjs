// QQ002, QQ003 and QQ004: the numbers in the answers. QUIZ-1216.
//
// The meaning of each form:
// - "Over 50 percent", "at most 5" and "5 to 10" are ranges.
// - "About 50 percent" is one point on a scale. The player picks the nearest point, so four
//   points never overlap. How far "about" reaches is not known, so it never gives an Error.
// - "Near 100 percent" is a range, because the scale stops at 100. `nearPercent` is its width.
// - "Up to 40 percent" names the largest value of a study, so it is one point also.
// - "Ten to one" is a ratio. The rule does not compare it.
// - "Nearly all" and "almost none" are magnitudes in words. They hold no number to read.
//
// QQ004 also carries each number that only a reader can judge. Such an issue has `isReview`.
import { DISPLAYED } from '../../read-bank.mjs';

const SMALL = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
    'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const PARTS = { half: 2, halves: 2, third: 3, quarter: 4, fifth: 5, tenth: 10 };
const SCALES = { hundred: 1e2, thousand: 1e3, million: 1e6, billion: 1e9, k: 1e3, m: 1e6, b: 1e9 };
const FOLDS = { double: 2, twice: 2, triple: 3 };
const UNITS = [
    [/^(percentage |percent )?points?$|^pp$/, 'points', 1],
    [/^(%|percent|per cent)$/, 'percent', 1],
    [/^(x|×|times|fold)$/, 'times', 1],
    [/^(ms|milliseconds?)$/, 'time', 1e-3],
    [/^(s|secs?|seconds?)$/, 'time', 1],
    [/^(mins?|minutes?)$/, 'time', 60],
    [/^(hrs?|hours?)$/, 'time', 3600],
    [/^days?$/, 'time', 86_400],
    [/^weeks?$/, 'time', 604_800],
    [/^months?$/, 'time', 2_629_800],
    [/^years?$/, 'time', 31_557_600],
    [/^dollars?$/, '$', 1],
    [/^cents?$/, '$', 0.01],
];

const WORD = `(?:${TENS.join('|')})(?:-(?:${SMALL.slice(1, 10).join('|')}))?|${SMALL.toReversed().join('|')}`;
const DIGITS = String.raw`(?!0\d)\d+(?:,\d{3})*(?:\.\d+)?`;
// "About an hour" is one hour. "Hundreds a day" is a rate, and "a second reviewer" is not a time.
const ONE_UNIT = String.raw`(?<=^(?:(?:about|around|roughly|approximately|over|under|above|below|beyond|near|nearly|almost|close to|at least|at most|less than|more than|no less than|no more than|a minimum of|a maximum of|up to|within|exactly|precisely|only|just|by|well|slightly|far) )*)an?(?= (?:percent|points?(?! of\b)|minute|hour|day|week|month|year|second(?=$|[,.;]| (?:or|per|each)\b))\b(?!-))`;
const VALUE = new RegExp([
    String.raw`(?<![\w.,/:^$€£]|(?<!\d)-)(?:`,
    String.raw`(?<part>half|(?:an?|one|two|three|four)[ -](?:third|quarter|fifth|tenth)s?)(?! an?\b)`,
    `|(?<fold>double|twice|triple)`,
    `|(?<count>${DIGITS}|${WORD}) (?:in|out of) (?<total>${DIGITS}|${WORD})`,
    String.raw`|(?<sign>[-−+])?(?<money>[$€£])?(?:(?<digits>${DIGITS})(?<letter>[km]\b|(?<=[$€£][\d.,]+)b\b)?|(?<word>(?:${WORD})(?![a-eg-z])|a(?= (?:hundred|thousand|million|billion)\b)|${ONE_UNIT}))`,
    '(?: (?<scale>hundred|thousand|million|billion))?',
    String.raw`(?:[ -]?(?<unit>%|×|(?:percentage points?|percent points?|points?|pp|per ?cent|x|times|fold|ms|milliseconds?|s|secs?|seconds?|mins?|minutes?|hrs?|hours?|days?|weeks?|months?|years?|dollars?|cents?)\b))?`,
    String.raw`)(?![\w^]|[.,/:]\d|-[a-z])`,
].join(''), 'gi');

function numberOf(text) {
    if (/^\d/.test(text)) {return Number(text.replaceAll(',', ''));}
    if (text === 'a' || text === 'an') {return 1;}
    if (SMALL.includes(text)) {return SMALL.indexOf(text);}
    const [tens, ones = 'zero'] = text.split('-', 2);
    return (TENS.indexOf(tens) + 2) * 10 + SMALL.indexOf(ones);
}

function valueOf(match) {
    const at = { start: match.index, end: match.index + match[0].length, text: match[0] };
    const groups = Object.fromEntries(Object.entries(match.groups).map(([name, text]) => [name, text?.toLowerCase()]));
    if (groups.fold) {return { ...at, number: FOLDS[groups.fold], factor: 1, scale: 1, unit: 'times' };}
    if (groups.part) {
        const [count, name] = groups.part === 'half' ? ['one', 'half'] : groups.part.split(/[ -]/);
        return { ...at, number: 100 * numberOf(count) / PARTS[name.replace(/s$/, '')], factor: 1, scale: 1, unit: 'percent', isPart: true };
    }
    if (groups.count) {return { ...at, number: 100 * numberOf(groups.count) / numberOf(groups.total), factor: 1, scale: 1, unit: 'percent', isCount: true };}
    const [, unit, factor] = UNITS.find(([name]) => name.test(groups.unit)) ?? [undefined, groups.money, 1];
    const sign = /[-−]/.test(groups.sign) ? -1 : 1;
    return { ...at, number: sign * numberOf(groups.digits ?? groups.word), factor, scale: SCALES[groups.scale ?? groups.letter] ?? 1, unit };
}

// 3 * 0.1 and 0.3 are one number for a reader, so the last digits of a double do not count.
const amount = ({ number, factor, scale }) => Number((number * factor * scale).toPrecision(12));

const escaped = words => words.map(word => word.replaceAll(/[+<>|]/g, String.raw`\$&`)).join('|');

/**
The operator before a number, and where it starts. "By up to about 97 percent" has three
words, and the one that sets a limit decides.
*/
function operatorBefore(text, settings) {
    let rest = text;
    const names = [];
    const kinds = ['atLeast', 'atMost', 'above', 'below', 'maximum', 'near', 'about', 'exact', 'fillers'];
    for (;;) {
        const name = kinds.find(kind => new RegExp(`(?:^|[^a-z<>])(?:${escaped(settings[kind])}) ?$`, 'i').test(rest));
        if (!name) {break;}
        names.push(name);
        rest = rest.replace(new RegExp(`(?:${escaped(settings[name])}) ?$`, 'i'), '');
    }
    return { name: kinds.find(kind => names.includes(kind)), start: rest.length, isApproximate: names.includes('about') || names.includes('near') };
}

const LIMITS = {
    above: number => ({ low: number, high: Infinity, isLowOpen: true }),
    below: number => ({ low: -Infinity, high: number, isHighOpen: true }),
    atLeast: number => ({ low: number, high: Infinity }),
    atMost: number => ({ low: -Infinity, high: number }),
};

function single(value, before, after, settings) {
    const number = amount(value);
    const suffix = ['orMore', 'orLess'].find(name => new RegExp(`^ ?(?:${escaped(settings[name])})(?![a-z])`, 'i').test(after));
    const limit = LIMITS[{ orMore: 'atLeast', orLess: 'atMost' }[suffix] ?? before.name];
    const suffixLength = suffix ? new RegExp(`^ ?(?:${escaped(settings[suffix])})`, 'i').exec(after)[0].length : 0;
    const end = value.end + suffixLength;
    if (limit) {return { ...limit(number), kind: 'range', end };}
    if (number === 100 && before.name === 'near' && value.unit === 'percent') {return { low: 100 - settings.nearPercent, high: 100, kind: 'range', end };}
    const kind = { near: 'about', about: 'about', maximum: 'maximum' }[before.name] ?? 'exact';
    return { low: number, high: number, kind, end };
}

/**
The range that two values make together. "From 50 to 20 percent" is a change and not a
range, and "2016-18" is a short form of two years.
*/
function pairOf(value, next, answer, settings) {
    const before = answer.slice(0, value.start);
    const gap = answer.slice(value.end, next.start);
    const between = /\bbetween $/i.exec(before);
    const isJoined = /^(?: to | or | ?[-–—] ?)$/.test(gap) || (gap === ' and ' && between);
    const isChange = /\bfrom (?:about |around |roughly )?$/i.test(before);
    const isShortYear = /^\d{4}$/.test(value.text) && /^\d\d$/.test(next.text);
    if (!isJoined || isChange || isShortYear) {return;}
    // The second number names the unit and the scale of the two: "5 to 10 million dollars" and
    // "$5 to 10 million". "900,000 to 1 million" has a full first number.
    const isShort = value.scale === 1 && value.number < 1000 && !(value.unit && next.unit);
    const scaled = isShort ? { ...value, scale: next.scale } : value;
    const first = value.unit ? scaled : { ...scaled, factor: next.factor, unit: next.unit };
    const second = next.unit ? next : { ...next, factor: value.factor, unit: value.unit };
    if (first.unit !== second.unit) {return;}
    const { start, isApproximate } = operatorBefore(before.slice(0, between?.index), settings);
    return { kind: 'range', low: amount(first), high: amount(second), unit: first.unit, isApproximate, isPair: true, start, end: next.end };
}

/**
Each quantity of an answer: one number, or a range of two. QQ033 reads a claim with it also.
*/
export function quantitiesOf(answer, settings) {
    const values = answer.matchAll(VALUE).map(match => valueOf(match)).toArray();
    const quantities = [];
    while (values.length > 0) {
        const value = values.shift();
        const pair = values.length > 0 ? pairOf(value, values[0], answer, settings) : undefined;
        if (pair) {values.shift();}
        const operator = operatorBefore(answer.slice(0, value.start), settings);
        quantities.push(pair ?? { unit: value.unit, isPart: value.isPart, isCount: value.isCount, start: operator.start, ...single(value, operator, answer.slice(value.end), settings) });
    }
    return quantities.map(one => ({ ...one, text: answer.slice(one.start, one.end).trim() }));
}

/**
The digits of an answer that no quantity holds. A name such as GPT-4, HTTP/2 or "version
3.2.1" is not a number.
*/
function unreadOf(answer, quantities) {
    const rest = quantities.reduceRight((text, one) => text.slice(0, one.start) + ' '.repeat(one.end - one.start) + text.slice(one.end), answer);
    return rest.matchAll(/(?<=^|[\s(])[<>~$€£+−-]*\d[\d.,/:^*×–-]*(?:%|e\d+)?(?=$|[\s),.;])/g)
        .filter(match => !/(?:\bversion|\b[A-Z][\w-]*) $/.test(rest.slice(0, match.index)))
        .map(match => match[0])
        .toArray();
}

function read(answer, settings) {
    const quantities = quantitiesOf(answer, settings);
    const [only] = quantities;
    const words = only ? `${answer.slice(0, only.start)} ${answer.slice(only.end)}` : '';
    // The words beside the number say what it counts: "faster", "of the calls".
    const counted = words.toLowerCase().replaceAll(/[^a-z\d]+/g, ' ').trim();
    return { quantities, unread: unreadOf(answer, quantities), only: quantities.length === 1 ? { ...only, counted } : undefined };
}

// "One to ten" is a ratio when another answer is "ten to one".
const isRatio = ({ only }) => only?.isPair === true && only.unit === undefined && only.high === 1 && only.low > 1;

function readAll(options, settings) {
    const answers = DISPLAYED.map(slot => ({ slot, answer: options[slot], ...read(options[slot], settings) }));
    return answers.every(one => !isRatio(one)) ? answers : answers.map(one => one.only?.isPair && one.only.unit === undefined ? { ...one, quantities: [], only: { ...one.only, kind: 'ratio' } } : one);
}

const isPlain = ({ only }) => only !== undefined && /^(?:of\b.*)?$/.test(only.counted);

// "Ten percent slower" is on a scale. In a longer answer the number can measure a different thing.
const isShortWithUnit = ({ only }) => only?.unit !== undefined && only.counted.split(' ').length <= 4;

// "Over 50 percent faster" and "over 40 percent slower" count two things, so no number of
// the one is a number of the other.
function countSame({ only: one }, { only: two }) {
    return one && two && one.unit === two.unit ? one.counted === two.counted || (one.counted === '' && two.counted.startsWith('of ')) || (two.counted === '' && one.counted.startsWith('of ')) : false;
}

function overlap(one, two) {
    const [left, right] = one.low <= two.low ? [one, two] : [two, one];
    const low = right.low;
    const isLowOpen = right.isLowOpen || (left.low === low && left.isLowOpen);
    const [end] = [left, right].toSorted((first, second) => first.high - second.high || Number(second.isHighOpen ?? false) - Number(first.isHighOpen ?? false));
    return low < end.high || (low === end.high && !isLowOpen && !end.isHighOpen);
}

const pairsOf = answers => answers.flatMap((two, index) => answers.slice(0, index).map(one => [one, two]));
const isBackward = quantity => quantity.low > quantity.high;

function overlapping({ question, options }, settings) {
    // "Over which years were the studies published?" asks for the two ends, so a span inside
    // another span is a different answer.
    const isSpanAsked = new RegExp(settings.asksForSpan, 'i').test(question);
    const answers = readAll(options, settings).filter(({ only }) => only && !isBackward(only));
    return pairsOf(answers).flatMap(([one, two]) => {
        const kinds = [one.only.kind, two.only.kind];
        const exactKey = [one, two].find(({ slot, only }) => slot === 'c' && only.kind === 'exact');
        if (isSpanAsked && one.only.isPair && two.only.isPair) {return [];}
        const isCompared = kinds.every(kind => kind === 'range') || (exactKey && kinds.includes('range'));
        return isCompared && countSame(one, two) && overlap(one.only, two.only)
            ? { field: two.slot, message: `the answer '${two.answer}' overlaps the answer ${one.slot}, '${one.answer}'` }
            : [];
    });
}

function backward({ options }, settings) {
    return readAll(options, settings).flatMap(({ slot, quantities }) => quantities
        .filter(one => isBackward(one))
        .map(one => ({ field: slot, message: `the range '${one.text}' starts above its end` })));
}

const NAMES = { points: 'percentage points', times: 'a multiple', time: 'a duration' };
const unitName = unit => NAMES[unit] ?? unit ?? 'a plain number';

function mixedUnits(answers) {
    // Zero fits each unit. "Half" fits a percentage, a multiple and a count. A number with a
    // noun, such as "20 projects", is not on a scale.
    const scaled = answers.filter(one => (isPlain(one) || isShortWithUnit(one)) && !one.only.isPart && !(one.only.unit === undefined && one.only.low === 0));
    const byUnit = Map.groupBy(scaled, one => one.only.unit);
    if (byUnit.size < 2) {return [];}
    const parts = [...byUnit].map(([unit, all]) => `${unitName(unit)} ('${all[0].answer}')`);
    return [{ field: 'c', message: `the answers mix units: ${parts.join(', ')}` }];
}

function sameNumber(answers) {
    return pairsOf(answers)
        .filter(([one, two]) => countSame(one, two) && one.only.kind === two.only.kind && ['exact', 'about', 'maximum'].includes(one.only.kind))
        .filter(([one, two]) => one.only.low === two.only.low && one.only.text.toLowerCase() !== two.only.text.toLowerCase())
        .map(([one, two]) => ({ field: two.slot, message: `the answer '${two.answer}' is the same number as the answer ${one.slot}, '${one.answer}'` }));
}

// A key of "about 75 percent" is true, and then "over half" is true also.
function keyInRange(answers) {
    const key = answers.find(one => one.slot === 'c');
    return key.only?.kind === 'about' ? answers
        .filter(one => one.only?.kind === 'range' && !isBackward(one.only) && countSame(key, one) && overlap(key.only, one.only))
        .map(one => ({ field: one.slot, message: `the answer '${one.answer}' holds the number of the key, '${key.answer}'`, isReview: true })) : [];
}

const CHANCE = /\b(?:at|near|above|below|than|beyond|to|about|beat|around) (?:random )?(?:chance|guess(?:ing|es)?)\b(?! (?:to|that|of)\b)/i;

function forReview({ setup, question }, answers, settings) {
    const vague = new RegExp(String.raw`\b(?:(?:${escaped(settings.vagueCounts)}) (?:hundred |thousand |million )?(?:${escaped(settings.vagueUnits)})|(?:${escaped(settings.vagueAmounts)}))\b`, 'i');
    const plain = answers.filter(one => isPlain(one)).length;
    const isChanceKnown = `${setup} ${question}`.split(/(?<=[.?!])\s/).some(one => /\b(?:chance|guess\w*)\b/i.test(one) && /\d|\bhalf\b/.test(one));
    return answers.flatMap(({ slot, answer, quantities, unread, only }) => {
        const loose = quantities.find(one => one.isApproximate && one.isPair)?.text ?? (plain > 0 ? vague.exec(answer)?.[0] : undefined);
        const isUnread = unread.length > 0 || (plain >= 2 && !only && /\d|percent/.test(answer) && !loose);
        return [
            loose && `the range '${loose}' has no clear ends`,
            isUnread && `the rule cannot read the number in '${answer}'`,
            CHANCE.test(answer) && quantities.length === 0 && !isChanceKnown && `the answer '${answer}' names chance, and no number says what chance is`,
        ].filter(Boolean).map(message => ({ field: slot, message, isReview: true }));
    });
}

function unitsAndReview(question, settings) {
    const answers = readAll(question.options, settings);
    return [...mixedUnits(answers), ...sameNumber(answers), ...keyInRange(answers), ...forReview(question, answers, settings)];
}

const base = { question: 'How many of the alerts were real?', a: 'About 40 percent', b: 'About 60 percent' };

export const rules = [
    {
        id: 'QQ002',
        title: 'Two numeric answers overlap',
        passes: { ...base, c: 'Under 10 percent', e: 'Over 90 percent' },
        fails: { ...base, c: 'Over 80 percent', e: 'Over 90 percent' },
        checkQuestion: overlapping,
    },
    {
        id: 'QQ003',
        title: 'A range starts above its end',
        passes: { ...base, c: '10 to 20 percent', e: 'Over 90 percent' },
        fails: { ...base, c: '20 to 10 percent', e: 'Over 90 percent' },
        checkQuestion: backward,
    },
    {
        id: 'QQ004',
        title: 'The numeric answers mix units, or a number needs a review',
        passes: { ...base, c: 'About a quarter', e: 'Over 90 percent' },
        fails: { ...base, c: 'About 20 percentage points', e: 'Over 90 percent' },
        checkQuestion: unitsAndReview,
    },
];
