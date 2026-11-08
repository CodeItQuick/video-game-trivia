"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sentenceCount = sentenceCount;
exports.lessonProblems = lessonProblems;
exports.claimsWithoutLesson = claimsWithoutLesson;
const lesson_view_js_1 = require("./lesson-view.js");
/** 3 to 4 minutes at about 220 words a minute. The count reads the paragraphs and the apply steps, not headings, alt text or graphics. QUIZ-550. */
const MIN_WORDS = 600;
const MAX_WORDS = 900;
const MIN_SENTENCES = 3;
const MAX_SENTENCES = 5;
/** A sentence ending that is not one: the period of a known abbreviation. */
const ABBREVIATION_END = /\b(?:et al|e\.g|i\.e|vs)\.$/;
function stringsIn(value) {
    if (typeof value === 'string')
        return [value];
    if (value && typeof value === 'object')
        return Object.values(value).flatMap(stringsIn);
    return [];
}
function wordCount(texts) {
    return texts.join(' ').split(/\s+/).filter(Boolean).length;
}
/**
 * The rule: a sentence ends at `.`, `?` or `!`, with any closing quote or
 * bracket, followed by whitespace or the end. So `13.62` and `Llama-3.1-8B`
 * stay whole, and a period after `et al`, `e.g`, `i.e` or `vs` ends nothing.
 */
function sentenceCount(paragraph) {
    const pieces = paragraph.trim().split(/(?<=[.?!]['"’”)]*)\s+/).filter(Boolean);
    const falseEnds = pieces.slice(0, -1).filter(piece => ABBREVIATION_END.test(piece)).length;
    return pieces.length - falseEnds;
}
/** The prose paragraphs of a lesson. The `apply` steps are a list, so they are not paragraphs. */
function paragraphsOf(lesson) {
    return [
        lesson.idea,
        ...lesson.why,
        ...lesson.evidence.map(e => e.text),
        ...(lesson.myth ? [lesson.myth.text] : []),
        lesson.applyIntro,
        lesson.close,
    ];
}
function firstWords(paragraph) {
    return paragraph.split(/\s+/).slice(0, 6).join(' ');
}
function graphicsOf(lesson) {
    return [lesson.show.graphic, ...lesson.evidence.flatMap(e => (e.graphic ? [e.graphic] : []))];
}
/** Every rule of the lesson design, as one message per breach. Empty means valid. */
function lessonProblems(lessons, citations) {
    const byId = (0, lesson_view_js_1.claimsById)(citations);
    const stems = Object.keys(citations);
    const problems = [];
    lessons.forEach((lesson, index) => {
        const { id } = lesson;
        for (const claimId of lesson.claimIds) {
            const claim = byId.get(claimId);
            if (!claim) {
                problems.push(`${id}: unknown claim ${claimId}`);
                continue;
            }
            if (claim.grade === 'retired' || claim.grade === 'unsupported') {
                problems.push(`${id}: claim ${claimId} is ${claim.grade}`);
            }
            if (claim.grade === 'folklore' && claimId !== lesson.myth?.claimId) {
                problems.push(`${id}: folklore claim ${claimId} is not the myth`);
            }
        }
        const used = [
            ...graphicsOf(lesson).flatMap(g => (g.kind === 'bars' ? [g.claimId] : [])),
            ...(lesson.myth ? [lesson.myth.claimId] : []),
            ...lesson.apply.flatMap(step => (step.claimId ? [step.claimId] : [])),
        ];
        for (const claimId of new Set(used)) {
            if (!lesson.claimIds.includes(claimId))
                problems.push(`${id}: ${claimId} is used but not in claimIds`);
        }
        if (lesson.myth) {
            const mythClaim = byId.get(lesson.myth.claimId);
            if (mythClaim && mythClaim.grade !== 'folklore') {
                problems.push(`${id}: myth ${lesson.myth.claimId} is not folklore`);
            }
        }
        for (const graphic of graphicsOf(lesson)) {
            if (graphic.kind !== 'bars')
                continue;
            const text = byId.get(graphic.claimId)?.claim;
            if (text === undefined)
                continue;
            for (const bar of graphic.bars) {
                if (!text.includes(String(bar.value))) {
                    problems.push(`${id}: bars value ${bar.value} is not in the text of ${graphic.claimId}`);
                }
            }
        }
        const lessonStrings = stringsIn(lesson);
        for (const stem of stems) {
            if (lessonStrings.some(s => s.includes(stem))) {
                problems.push(`${id}: text contains the question stem "${stem}"`);
            }
        }
        const words = wordCount([...paragraphsOf(lesson), ...lesson.apply.map(step => step.text)]);
        if (words < MIN_WORDS || words > MAX_WORDS) {
            problems.push(`${id}: ${words} words, outside ${MIN_WORDS} to ${MAX_WORDS}`);
        }
        for (const paragraph of paragraphsOf(lesson)) {
            const sentences = sentenceCount(paragraph);
            if (sentences < MIN_SENTENCES || sentences > MAX_SENTENCES) {
                problems.push(`${id}: ${sentences} sentences, outside ${MIN_SENTENCES} to ${MAX_SENTENCES}, in "${firstWords(paragraph)}"`);
            }
        }
        for (const step of lesson.apply) {
            const sentences = sentenceCount(step.text);
            if (sentences !== 1)
                problems.push(`${id}: apply step "${firstWords(step.text)}" has ${sentences} sentences`);
        }
        for (const claimId of lesson.claimIds) {
            if (byId.get(claimId)?.area !== lesson.area)
                continue;
            const other = lessons.slice(0, index).find(o => o.area === lesson.area && o.claimIds.includes(claimId));
            if (other)
                problems.push(`${id}: claim ${claimId} is also in ${other.id}`);
        }
    });
    return problems;
}
/** Sorted ids of the strong and moderate claims of an area that key a question and sit in no lesson. */
function claimsWithoutLesson(lessons, citations, area) {
    const taught = new Set(lessons.flatMap(l => l.claimIds));
    const missing = new Set();
    for (const stemCitations of Object.values(citations)) {
        for (const c of stemCitations) {
            const teachable = c.grade === 'strong' || c.grade === 'moderate';
            if (c.area === area && c.role === 'key' && teachable && !taught.has(c.claimId))
                missing.add(c.claimId);
        }
    }
    return [...missing].sort();
}
