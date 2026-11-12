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
    branchId: string | null;
    trackId: string | null;
};

/** The first citation seen for each claim id. */
export function claimsById(citations: Citations): Map<string, PracticeCitation> {
    const byId = new Map<string, PracticeCitation>();
    for (const stemCitations of Object.values(citations)) {
        for (const citation of stemCitations) {
            if (!byId.has(citation.claimId)) byId.set(citation.claimId, citation);
        }
    }
    return byId;
}

/** A branch id uses '-', a ledger area uses '_'. */
export function areaOf(branchId: string): string {
    return branchId.replaceAll('-', '_');
}

export function buildLessonView(lesson: Lesson, citations: Citations, tracks: readonly RoleTrack[]): LessonView {
    const byId = claimsById(citations);
    const claims = lesson.claimIds.flatMap(claimId => {
        const found = byId.get(claimId);
        return found
            ? [{ claimId, claim: found.claim, grade: found.grade, boundary: found.boundary, sources: found.sources }]
            : [];
    });

    // A stem counts once, and only when a listed claim carries the lesson's area.
    const questionCount = Object.values(citations).filter(stemCitations =>
        stemCitations.some(c => lesson.claimIds.includes(c.claimId) && c.area === lesson.area)
    ).length;

    let branchId: string | null = null;
    let trackId: string | null = null;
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
 * `opening` is the first sentence of the idea (QUIZ-582), and `minutes` the read time (QUIZ-583).
 * `group` is the heading the lesson sits under, or null for an area with no groups (QUIZ-584).
 */
export type LessonSummary = { id: string; title: string; questionCount: number; opening: string; minutes: number; group: string | null };

/**
 * The lessons of one area in reading order, each with its group. QUIZ-657: the
 * list and the next-lesson link both read this, so they cannot disagree.
 */
export function readingOrder(
    lessons: readonly Lesson[], area: string, groups: readonly LessonGroup[] = lessonGroups[area] ?? [],
): { lesson: Lesson; group: string | null }[] {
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
export function nextLessonOf(
    lessons: readonly Lesson[], lesson: Lesson, groups: readonly LessonGroup[] = lessonGroups[lesson.area] ?? [],
    completed: ReadonlySet<string> = new Set(),
): { id: string; title: string } | null {
    const ordered = readingOrder(lessons, lesson.area, groups).map(placed => placed.lesson);
    const position = ordered.findIndex(candidate => candidate.id === lesson.id);
    // A lesson no group lists is off the path, so it leads nowhere.
    if (position === -1) return null;
    const unread = (candidate: Lesson) => candidate.id !== lesson.id && !completed.has(candidate.id);
    const next = ordered.slice(position + 1).find(unread) ?? ordered.slice(0, position).find(unread);
    return next ? { id: next.id, title: next.title } : null;
}

/** The lessons of one area, as list rows in group order. Reuses the view's question count. */
export function lessonSummaries(
    lessons: readonly Lesson[], area: string, citations: Citations, groups: readonly LessonGroup[] = lessonGroups[area] ?? [],
): LessonSummary[] {
    return readingOrder(lessons, area, groups).map(({ lesson, group }) => ({
        id: lesson.id,
        title: lesson.title,
        questionCount: buildLessonView(lesson, citations, []).questionCount,
        opening: sentencesOf(lesson.idea)[0],
        minutes: readMinutes(lesson),
        group,
    }));
}

/** The lessons that teach each claim, in lesson order. */
export function lessonIndex(lessons: readonly Lesson[]): Record<string, { id: string; title: string }[]> {
    const index: Record<string, { id: string; title: string }[]> = {};
    for (const lesson of lessons) {
        for (const claimId of lesson.claimIds) {
            (index[claimId] ??= []).push({ id: lesson.id, title: lesson.title });
        }
    }
    return index;
}

export function lessonCountFor(lessons: readonly Lesson[], area: string): number {
    return lessons.filter(lesson => lesson.area === area).length;
}
