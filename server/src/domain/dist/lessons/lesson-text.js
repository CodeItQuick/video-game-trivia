"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.wordCount = wordCount;
exports.sentencesOf = sentencesOf;
exports.sentenceCount = sentenceCount;
exports.paragraphsOf = paragraphsOf;
exports.asidesOf = asidesOf;
exports.lessonWordCount = lessonWordCount;
exports.readMinutes = readMinutes;
/**
A sentence ending that is not one: the period of a known abbreviation.
*/
const ABBREVIATION_END = /\b(?:et al|e\.g|i\.e|vs)\.$/;
/**
The rate of the read time on a lesson card. QUIZ-583.
*/
const WORDS_PER_MINUTE = 200;
/**
The time of a lesson that the player plays. An estimate, until QUIZ-1412 times it. QUIZ-1411.
*/
const PLAYED_MINUTES = 4;
function wordCount(texts) {
    const joined = texts.join(' ');
    const tokens = joined.split(/\s+/);
    const words = tokens.filter(Boolean);
    return words.length;
}
/**
The rule: a sentence ends at `.`, `?` or `!`, with up to four closing quotes
or brackets, followed by whitespace or the end. So `13.62` and `Llama-3.1-8B`
stay whole, and a period after `et al`, `e.g`, `i.e` or `vs` ends nothing.
The bound of four keeps the look-behind linear.
*/
function sentencesOf(paragraph) {
    const trimmed = paragraph.trim();
    const splitPieces = trimmed.split(/(?<=[.?!]['"’”)]{0,4})\s+/);
    const pieces = splitPieces.filter(Boolean);
    const sentences = [];
    let open = '';
    for (const piece of pieces) {
        open = open ? `${open} ${piece}` : piece;
        if (ABBREVIATION_END.test(piece)) {
            continue;
        }
        sentences.push(open);
        open = '';
    }
    return open ? [...sentences, open] : sentences;
}
function sentenceCount(paragraph) {
    const sentences = sentencesOf(paragraph);
    return sentences.length;
}
/**
The prose paragraphs of a lesson. The `apply` steps are a list, so they are not paragraphs.
*/
function paragraphsOf(lesson) {
    const findingTexts = lesson.findings.map(finding => finding.text);
    return [
        lesson.idea,
        ...findingTexts,
        ...(lesson.myth ? [lesson.myth.text] : []),
        ...(lesson.applyIntro === undefined ? [] : [lesson.applyIntro]),
        ...(lesson.close ? [lesson.close] : []),
    ];
}
/**
The text of each aside on a finding. A box, so it is not a paragraph of 3 to 5 sentences. QUIZ-730.
*/
function asidesOf(lesson) {
    const asideTexts = lesson.findings.flatMap(finding => (finding.aside ? finding.aside.text : []));
    return asideTexts;
}
/**
The words that the length rule counts: the paragraphs and the apply steps, not headings, alt text or graphics. QUIZ-550.
*/
function lessonWordCount(lesson) {
    const paragraphs = paragraphsOf(lesson);
    const asides = asidesOf(lesson);
    const apply = lesson.apply ?? [];
    const applySteps = apply.map(step => step.text);
    const countedTexts = [...paragraphs, ...asides, ...applySteps];
    const count = wordCount(countedTexts);
    return count;
}
function readMinutes(lesson) {
    if ('decide' in lesson) {
        return PLAYED_MINUTES;
    }
    const minutes = lessonWordCount(lesson) / WORDS_PER_MINUTE;
    const roundedMinutes = Math.ceil(minutes);
    return roundedMinutes;
}
