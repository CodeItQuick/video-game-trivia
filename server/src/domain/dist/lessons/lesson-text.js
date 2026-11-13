"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.wordCount = wordCount;
exports.sentencesOf = sentencesOf;
exports.sentenceCount = sentenceCount;
exports.paragraphsOf = paragraphsOf;
exports.asidesOf = asidesOf;
exports.lessonWordCount = lessonWordCount;
exports.readMinutes = readMinutes;
/** A sentence ending that is not one: the period of a known abbreviation. */
const ABBREVIATION_END = /\b(?:et al|e\.g|i\.e|vs)\.$/;
/** The rate of the read time on a lesson card. QUIZ-583. */
const WORDS_PER_MINUTE = 200;
function wordCount(texts) {
    return texts.join(' ').split(/\s+/).filter(Boolean).length;
}
/**
 * The rule: a sentence ends at `.`, `?` or `!`, with any closing quote or
 * bracket, followed by whitespace or the end. So `13.62` and `Llama-3.1-8B`
 * stay whole, and a period after `et al`, `e.g`, `i.e` or `vs` ends nothing.
 */
function sentencesOf(paragraph) {
    const pieces = paragraph.trim().split(/(?<=[.?!]['"’”)]*)\s+/).filter(Boolean);
    const sentences = [];
    let open = '';
    for (const piece of pieces) {
        open = open ? `${open} ${piece}` : piece;
        if (!ABBREVIATION_END.test(piece)) {
            sentences.push(open);
            open = '';
        }
    }
    return open ? [...sentences, open] : sentences;
}
function sentenceCount(paragraph) {
    return sentencesOf(paragraph).length;
}
/** The prose paragraphs of a lesson. The `apply` steps are a list, so they are not paragraphs. */
function paragraphsOf(lesson) {
    return [
        lesson.idea,
        ...lesson.why,
        ...(lesson.findings ?? []).map(finding => finding.text),
        ...lesson.evidence.map(e => e.text),
        ...(lesson.myth ? [lesson.myth.text] : []),
        ...(lesson.applyIntro === undefined ? [] : [lesson.applyIntro]),
        ...(lesson.close ? [lesson.close] : []),
    ];
}
/** The text of each aside on a finding. A box, so it is not a paragraph of 3 to 5 sentences. QUIZ-730. */
function asidesOf(lesson) {
    return (lesson.findings ?? []).flatMap(finding => (finding.aside ? [finding.aside.text] : []));
}
/** The words that the length rule counts: the paragraphs and the apply steps, not headings, alt text or graphics. QUIZ-550. */
function lessonWordCount(lesson) {
    return wordCount([...paragraphsOf(lesson), ...asidesOf(lesson), ...(lesson.apply ?? []).map(step => step.text)]);
}
function readMinutes(lesson) {
    return Math.ceil(lessonWordCount(lesson) / WORDS_PER_MINUTE);
}
