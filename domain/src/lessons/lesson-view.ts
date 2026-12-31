import type { PracticeCitation } from '../generated/practice-citations.js';
import type { RoleTrack } from '../role-track.js';
import type { Lesson } from './lesson.js';
import { readMinutes, sentencesOf } from './lesson-text.js';
import { lessonGroups, type LessonGroup } from './groups.js';

export type Citations = Readonly<Record<string, PracticeCitation[]>>;

export type LessonClaim = {
    claimId: string;
    claim: string;
    grade: PracticeCitation['grade'];
    boundary: string;
    sources: PracticeCitation['sources'];
};

export type LessonView = Lesson & {
    claims: LessonClaim[];
    questionCount: number;
    branchId?: string;
    branchLabel?: string;
    trackId?: string;
};

/**
The first citation seen for each claim id.
*/
export function claimsById(citations: Citations): Map<string, PracticeCitation> {
    const byId = new Map<string, PracticeCitation>();
    const citationLists = Object.values(citations);
    for (const stemCitations of citationLists) {
        for (const citation of stemCitations) {
            if (!byId.has(citation.claimId)) {byId.set(citation.claimId, citation);}
        }
    }
    return byId;
}

/**
A branch id uses '-', a ledger area uses '_'.
*/
export function areaOf(branchId: string): string {
    const area = branchId.replaceAll('-', '_');
    return area;
}

export function buildLessonView(lesson: Lesson, citations: Citations, tracks: readonly RoleTrack[]): LessonView {
    const byId = claimsById(citations);
    const claims = [];
    for (const claimId of lesson.claimIds) {
        const found = byId.get(claimId);
        if (found) {claims.push({ claimId, claim: found.claim, grade: found.grade, boundary: found.boundary, sources: found.sources });}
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

    let branchId: string | undefined;
    let branchLabel: string | undefined;
    let trackId: string | undefined;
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
`opening` is the belief of a lesson with a bet (QUIZ-1411), or the first sentence of the idea (QUIZ-582), and `minutes` the read time (QUIZ-583).
`group` is the heading the lesson sits under, or undefined for an area with no groups (QUIZ-584).
*/
export type LessonSummary = { id: string; title: string; questionCount: number; opening: string; minutes: number; group?: string };

/**
The lessons of one area in reading order, each with its group. QUIZ-657: the
list and the next-lesson link both read this, so they cannot disagree.
*/
export function readingOrder(
    lessons: readonly Lesson[], area: string, groups: readonly LessonGroup[] = lessonGroups[area] ?? [],
): { lesson: Lesson; group?: string }[] {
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

function lessonsWithId(lessons: readonly Lesson[], id: string): Lesson[] {
    const withId = lessons.filter(lesson => lesson.id === id);
    return withId;
}

/**
The lesson after this one in its area's reading order, or undefined for the last.
QUIZ-657. QUIZ-676: the last lesson ends the branch, so it never wraps.
*/
export function nextLessonOf(
    lessons: readonly Lesson[], lesson: Lesson, groups: readonly LessonGroup[] = lessonGroups[lesson.area] ?? [],
): { id: string; title: string } | undefined {
    const placedLessons = readingOrder(lessons, lesson.area, groups);
    const ordered = placedLessons.map(placed => placed.lesson);
    const position = ordered.findIndex(candidate => candidate.id === lesson.id);
    // A lesson no group lists is off the path, so it leads nowhere.
    if (position === -1) {return undefined;}
    const next = ordered[position + 1];
    return next ? { id: next.id, title: next.title } : undefined;
}

/**
The lessons of one area, as list rows in group order. Reuses the view's question count.
*/
export function lessonSummaries(
    lessons: readonly Lesson[], area: string, citations: Citations, groups: readonly LessonGroup[] = lessonGroups[area] ?? [],
): LessonSummary[] {
    const ordered = readingOrder(lessons, area, groups);
    const summaries = ordered.map(({ lesson, group }) => {
        const { questionCount } = buildLessonView(lesson, citations, []);
        const ideaSentences = sentencesOf(lesson.idea);
        const opening = lesson.bet ? `“${lesson.bet.belief}”` : ideaSentences[0];
        const minutes = readMinutes(lesson);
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
export function lessonIndex(lessons: readonly Lesson[]): Record<string, { id: string; title: string }[]> {
    const index: Record<string, { id: string; title: string }[]> = {};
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
export function branchTopics(
    lessons: readonly Lesson[], area: string, categories: readonly string[],
    groups: readonly LessonGroup[] = lessonGroups[area] ?? [],
): { title: string; lessonIds: string[] }[] {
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
export function areAllLessonsCompleted(
    lessons: readonly Lesson[], area: string, statuses: Readonly<Record<string, string | undefined>>,
): boolean {
    const ofArea = lessons.filter(lesson => lesson.area === area);
    const isEveryCompleted = ofArea.every(lesson => statuses[lesson.id] === 'completed');
    return isEveryCompleted;
}

export function lessonCountFor(lessons: readonly Lesson[], area: string): number {
    const ofArea = lessons.filter(lesson => lesson.area === area);
    return ofArea.length;
}
