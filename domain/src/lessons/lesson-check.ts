import type { Graphic, Lesson } from './lesson.js';
import { claimsById, type Citations } from './lesson-view.js';

const WORD_LIMIT = 400;

function stringsIn(value: unknown): string[] {
    if (typeof value === 'string') return [value];
    if (value && typeof value === 'object') return Object.values(value).flatMap(stringsIn);
    return [];
}

function wordCount(texts: string[]): number {
    return texts.join(' ').split(/\s+/).filter(Boolean).length;
}

function graphicsOf(lesson: Lesson): Graphic[] {
    return [lesson.show.graphic, ...lesson.evidence.flatMap(e => (e.graphic ? [e.graphic] : []))];
}

/** Every rule of the lesson design, as one message per breach. Empty means valid. */
export function lessonProblems(lessons: readonly Lesson[], citations: Citations): string[] {
    const byId = claimsById(citations);
    const stems = Object.keys(citations);
    const problems: string[] = [];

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
            if (!lesson.claimIds.includes(claimId)) problems.push(`${id}: ${claimId} is used but not in claimIds`);
        }

        if (lesson.myth) {
            const mythClaim = byId.get(lesson.myth.claimId);
            if (mythClaim && mythClaim.grade !== 'folklore') {
                problems.push(`${id}: myth ${lesson.myth.claimId} is not folklore`);
            }
        }

        for (const graphic of graphicsOf(lesson)) {
            if (graphic.kind !== 'bars') continue;
            const text = byId.get(graphic.claimId)?.claim;
            if (text === undefined) continue;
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

        const words = wordCount([
            lesson.idea,
            ...lesson.why,
            ...lesson.evidence.map(e => e.text),
            ...(lesson.myth ? [lesson.myth.text] : []),
            ...lesson.apply.map(step => step.text),
        ]);
        if (words > WORD_LIMIT) problems.push(`${id}: ${words} words, over the limit of ${WORD_LIMIT}`);

        for (const claimId of lesson.claimIds) {
            if (byId.get(claimId)?.area !== lesson.area) continue;
            const other = lessons.slice(0, index).find(o => o.area === lesson.area && o.claimIds.includes(claimId));
            if (other) problems.push(`${id}: claim ${claimId} is also in ${other.id}`);
        }
    });

    return problems;
}

/** Sorted ids of the strong and moderate claims of an area that key a question and sit in no lesson. */
export function claimsWithoutLesson(lessons: readonly Lesson[], citations: Citations, area: string): string[] {
    const taught = new Set(lessons.flatMap(l => l.claimIds));
    const missing = new Set<string>();
    for (const stemCitations of Object.values(citations)) {
        for (const c of stemCitations) {
            const teachable = c.grade === 'strong' || c.grade === 'moderate';
            if (c.area === area && c.role === 'key' && teachable && !taught.has(c.claimId)) missing.add(c.claimId);
        }
    }
    return [...missing].sort();
}
