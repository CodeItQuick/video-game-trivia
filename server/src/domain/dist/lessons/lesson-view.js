"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.claimsById = claimsById;
exports.areaOf = areaOf;
exports.buildLessonView = buildLessonView;
exports.readingOrder = readingOrder;
exports.nextLessonOf = nextLessonOf;
exports.lessonSummaries = lessonSummaries;
exports.lessonIndex = lessonIndex;
exports.lessonCountFor = lessonCountFor;
const lesson_text_js_1 = require("./lesson-text.js");
const groups_js_1 = require("./groups.js");
/** The first citation seen for each claim id. */
function claimsById(citations) {
    const byId = new Map();
    for (const stemCitations of Object.values(citations)) {
        for (const citation of stemCitations) {
            if (!byId.has(citation.claimId))
                byId.set(citation.claimId, citation);
        }
    }
    return byId;
}
/** A branch id uses '-', a ledger area uses '_'. */
function areaOf(branchId) {
    return branchId.replaceAll('-', '_');
}
function buildLessonView(lesson, citations, tracks) {
    const byId = claimsById(citations);
    const claims = lesson.claimIds.flatMap(claimId => {
        const found = byId.get(claimId);
        return found
            ? [{ claimId, claim: found.claim, grade: found.grade, boundary: found.boundary, sources: found.sources }]
            : [];
    });
    // A stem counts once, and only when a listed claim carries the lesson's area.
    const questionCount = Object.values(citations).filter(stemCitations => stemCitations.some(c => lesson.claimIds.includes(c.claimId) && c.area === lesson.area)).length;
    let branchId = null;
    let trackId = null;
    for (const track of tracks) {
        const branch = track.branches.find(b => areaOf(b.id) === lesson.area);
        if (branch) {
            branchId = branch.id;
            trackId = track.id;
            break;
        }
    }
    return { ...lesson, claims, questionCount, branchId, trackId };
}
/**
 * The lessons of one area in reading order, each with its group. QUIZ-657: the
 * list and the next-lesson link both read this, so they cannot disagree.
 */
function readingOrder(lessons, area, groups = groups_js_1.lessonGroups[area] ?? []) {
    const ofArea = lessons.filter(lesson => lesson.area === area);
    return groups.length === 0
        ? ofArea.map(lesson => ({ lesson, group: null }))
        : groups.flatMap(group => group.lessonIds.flatMap(id => ofArea.filter(lesson => lesson.id === id).map(lesson => ({ lesson, group: group.title }))));
}
/**
 * The lesson after this one in its area's reading order, or null for the last.
 * QUIZ-657. QUIZ-663: a lesson in `completed` is passed over, and with every
 * later lesson completed the path goes back to the earliest one that is not.
 */
function nextLessonOf(lessons, lesson, groups = groups_js_1.lessonGroups[lesson.area] ?? [], completed = new Set()) {
    const ordered = readingOrder(lessons, lesson.area, groups).map(placed => placed.lesson);
    const position = ordered.findIndex(candidate => candidate.id === lesson.id);
    // A lesson no group lists is off the path, so it leads nowhere.
    if (position === -1)
        return null;
    const unread = (candidate) => candidate.id !== lesson.id && !completed.has(candidate.id);
    const next = ordered.slice(position + 1).find(unread) ?? ordered.slice(0, position).find(unread);
    return next ? { id: next.id, title: next.title } : null;
}
/** The lessons of one area, as list rows in group order. Reuses the view's question count. */
function lessonSummaries(lessons, area, citations, groups = groups_js_1.lessonGroups[area] ?? []) {
    return readingOrder(lessons, area, groups).map(({ lesson, group }) => ({
        id: lesson.id,
        title: lesson.title,
        questionCount: buildLessonView(lesson, citations, []).questionCount,
        opening: (0, lesson_text_js_1.sentencesOf)(lesson.idea)[0],
        minutes: (0, lesson_text_js_1.readMinutes)(lesson),
        group,
    }));
}
/** The lessons that teach each claim, in lesson order. */
function lessonIndex(lessons) {
    const index = {};
    for (const lesson of lessons) {
        for (const claimId of lesson.claimIds) {
            (index[claimId] ??= []).push({ id: lesson.id, title: lesson.title });
        }
    }
    return index;
}
function lessonCountFor(lessons, area) {
    return lessons.filter(lesson => lesson.area === area).length;
}
