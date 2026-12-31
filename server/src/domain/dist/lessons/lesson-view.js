"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.claimsById = claimsById;
exports.areaOf = areaOf;
exports.buildLessonView = buildLessonView;
exports.readingOrder = readingOrder;
exports.nextLessonOf = nextLessonOf;
exports.lessonSummaries = lessonSummaries;
exports.lessonIndex = lessonIndex;
exports.branchTopics = branchTopics;
exports.areAllLessonsCompleted = areAllLessonsCompleted;
exports.lessonCountFor = lessonCountFor;
const lesson_text_js_1 = require("./lesson-text.js");
const groups_js_1 = require("./groups.js");
/**
The first citation seen for each claim id.
*/
function claimsById(citations) {
    const byId = new Map();
    const citationLists = Object.values(citations);
    for (const stemCitations of citationLists) {
        for (const citation of stemCitations) {
            if (!byId.has(citation.claimId)) {
                byId.set(citation.claimId, citation);
            }
        }
    }
    return byId;
}
/**
A branch id uses '-', a ledger area uses '_'.
*/
function areaOf(branchId) {
    const area = branchId.replaceAll('-', '_');
    return area;
}
function buildLessonView(lesson, citations, tracks) {
    const byId = claimsById(citations);
    const claims = [];
    for (const claimId of lesson.claimIds) {
        const found = byId.get(claimId);
        if (found) {
            claims.push({ claimId, claim: found.claim, grade: found.grade, boundary: found.boundary, sources: found.sources });
        }
    }
    // A stem counts once, and only when a listed claim carries the lesson's area.
    const citationLists = Object.values(citations);
    const citedStems = citationLists.filter(stemCitations => {
        const isCited = stemCitations.some(c => {
            const isListed = lesson.claimIds.includes(c.claimId);
            return isListed && c.area === lesson.area;
        });
        return isCited;
    });
    const questionCount = citedStems.length;
    let branchId;
    let branchLabel;
    let trackId;
    for (const track of tracks) {
        const branch = track.branches.find(b => {
            const isLessonArea = areaOf(b.id) === lesson.area;
            return isLessonArea;
        });
        if (branch) {
            branchId = branch.id;
            branchLabel = branch.label;
            trackId = track.id;
            break;
        }
    }
    return { ...lesson, claims, questionCount, branchId, branchLabel, trackId };
}
/**
The lessons of one area in reading order, each with its group. QUIZ-657: the
list and the next-lesson link both read this, so they cannot disagree.
*/
function readingOrder(lessons, area, groups = groups_js_1.lessonGroups[area] ?? []) {
    const ofArea = lessons.filter(lesson => lesson.area === area);
    if (groups.length === 0) {
        const ungroupedLessons = ofArea.map(lesson => ({ lesson }));
        return ungroupedLessons;
    }
    const groupedLessons = groups.flatMap(group => {
        const inGroup = group.lessonIds.flatMap(id => {
            const withId = lessonsWithId(ofArea, id);
            return withId;
        });
        const placedLessons = inGroup.map(lesson => ({ lesson, group: group.title }));
        return placedLessons;
    });
    return groupedLessons;
}
function lessonsWithId(lessons, id) {
    const withId = lessons.filter(lesson => lesson.id === id);
    return withId;
}
/**
The lesson after this one in its area's reading order, or undefined for the last.
QUIZ-657. QUIZ-676: the last lesson ends the branch, so it never wraps.
*/
function nextLessonOf(lessons, lesson, groups = groups_js_1.lessonGroups[lesson.area] ?? []) {
    const placedLessons = readingOrder(lessons, lesson.area, groups);
    const ordered = placedLessons.map(placed => placed.lesson);
    const position = ordered.findIndex(candidate => candidate.id === lesson.id);
    // A lesson no group lists is off the path, so it leads nowhere.
    if (position === -1) {
        return undefined;
    }
    const next = ordered[position + 1];
    return next ? { id: next.id, title: next.title } : undefined;
}
/**
The lessons of one area, as list rows in group order. Reuses the view's question count.
*/
function lessonSummaries(lessons, area, citations, groups = groups_js_1.lessonGroups[area] ?? []) {
    const ordered = readingOrder(lessons, area, groups);
    const summaries = ordered.map(({ lesson, group }) => {
        const { questionCount } = buildLessonView(lesson, citations, []);
        const ideaSentences = (0, lesson_text_js_1.sentencesOf)(lesson.idea);
        const opening = lesson.bet ? `“${lesson.bet.belief}”` : ideaSentences[0];
        const minutes = (0, lesson_text_js_1.readMinutes)(lesson);
        return {
            id: lesson.id,
            title: lesson.title,
            questionCount,
            opening,
            minutes,
            group,
        };
    });
    return summaries;
}
/**
The lessons that teach each claim, in lesson order.
*/
function lessonIndex(lessons) {
    const index = {};
    for (const lesson of lessons) {
        for (const claimId of lesson.claimIds) {
            const teaching = index[claimId] ?? [];
            teaching.push({ id: lesson.id, title: lesson.title });
            index[claimId] = teaching;
        }
    }
    return index;
}
/**
The topics of a branch, in reading order, with the lessons of each. QUIZ-889.

A topic is a lesson group, and each group takes a bank category as its title.
A category with no group still is a topic, with no lessons, so a branch whose
lessons are not written yet (AI Security, Responsible AI) still lists its topics.
*/
function branchTopics(lessons, area, categories, groups = groups_js_1.lessonGroups[area] ?? []) {
    const areaLessons = lessons.filter(lesson => lesson.area === area);
    const areaLessonIds = areaLessons.map(lesson => lesson.id);
    const ofArea = new Set(areaLessonIds);
    const grouped = groups.map(group => {
        const lessonIds = group.lessonIds.filter(id => ofArea.has(id));
        return { title: group.title, lessonIds };
    });
    const titles = groups.map(group => group.title);
    const groupTitles = new Set(titles);
    const unclaimed = categories.filter(category => {
        const isClaimed = groupTitles.has(category);
        return !isClaimed;
    });
    const ungrouped = unclaimed.map(title => ({ title, lessonIds: [] }));
    return [...grouped, ...ungrouped];
}
/**
Whether a player completed every lesson of an area. QUIZ-891: the second gate on
a complete branch. True for an area with no lessons, which keeps the quiz rule alone.
*/
function areAllLessonsCompleted(lessons, area, statuses) {
    const ofArea = lessons.filter(lesson => lesson.area === area);
    const isEveryCompleted = ofArea.every(lesson => statuses[lesson.id] === 'completed');
    return isEveryCompleted;
}
function lessonCountFor(lessons, area) {
    const ofArea = lessons.filter(lesson => lesson.area === area);
    return ofArea.length;
}
