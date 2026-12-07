import type { Game, GapGuesser, Graphic, Lesson, StepKey } from '../../src/lessons/lesson.js';
import { claimsById, type Citations } from '../../src/lessons/lesson-view.js';
import { lessonGroups, type LessonGroup } from '../../src/lessons/groups.js';
import { asidesOf, lessonWordCount, paragraphsOf, sentenceCount, wordCount } from '../../src/lessons/lesson-text.js';

export { sentenceCount } from '../../src/lessons/lesson-text.js';

/**
At most 4 minutes at about 220 words a minute. The count reads the paragraphs and the apply steps, not headings, alt text or graphics. QUIZ-550. Every lesson is a game, so it has no floor. QUIZ-620.
*/
const MAX_WORDS = 900;
const MIN_SENTENCES = 3;
const MAX_SENTENCES = 5;
const GAME_ROUNDS = 3;
const MAX_HEADLINE_WORDS = 10;
const MAX_STATEMENT_WORDS = 20;
const MAX_BADGE_WORDS = 8;
const MIN_PICKED_GAMES = 2;

/**
The games a writer picks for a lesson. QUIZ-607.
*/
export function pickedGames(lesson: Lesson): string[] {
    const hasLineup = graphicsOf(lesson).some(graphic => graphic.kind === 'lineup');
    const games = [
        lesson.game && 'roulette',
        hasLineup && 'lineup',
        lesson.gapGuesser && 'gap guesser',
        lesson.detective && 'detective case',
        lesson.shipIt && 'ship it',
    ];
    return games.filter((name): name is string => typeof name === 'string');
}

/**
Every lesson carries the core and at least two picked games. The boss fight check is in boss-fight.test.ts. QUIZ-607.
*/
function gameLessonProblems(lesson: Lesson): string[] {
    const { id } = lesson;
    const picked = pickedGames(lesson).length;
    const apply = lesson.apply ?? [];
    const graded = apply.filter(step => step.claimId);
    const problems: string[] = [];
    const headlinesComplete = graded.every(step => step.headline);
    if (!headlinesComplete) problems.push(`${id}: game lesson has graded apply steps without headlines`);
    // With no apply page, the ship-it answer is the takeaway. QUIZ-727.
    const hasTakeaway = apply.some(step => !step.claimId) || (!lesson.apply && lesson.shipIt);
    if (!hasTakeaway) problems.push(`${id}: game lesson has no takeaway step`);
    if (picked < MIN_PICKED_GAMES) problems.push(`${id}: game lesson has ${picked} picked games, not ${MIN_PICKED_GAMES} or more`);
    return problems;
}

/**
The pages a lesson has. Its `order` names each of them once. A finding can carry the myth. QUIZ-725, QUIZ-726.
*/
export function stepKeysOf(lesson: Lesson): StepKey[] {
    const mythOnFinding = lesson.findings.some(finding => finding.withMyth);
    const keys: (StepKey | false)[] = [
        'idea', Boolean(lesson.game) && 'game', 'show', Boolean(lesson.gapGuesser) && 'gapGuesser',
        'findings', Boolean(lesson.detective) && 'detective',
        Boolean(lesson.myth) && !mythOnFinding && 'myth', Boolean(lesson.apply) && 'apply', Boolean(lesson.shipIt) && 'shipIt', 'close', 'sources',
    ];
    return keys.filter((key): key is StepKey => key !== false);
}

/**
An order names each page of the lesson once, and no page that the lesson does not have. QUIZ-725.
*/
function orderProblems(lesson: Lesson): string[] {
    const keys = stepKeysOf(lesson);
    const problems: string[] = [];
    for (const key of lesson.order) {
        if (!keys.includes(key)) problems.push(`${lesson.id}: order names ${key}, which the lesson does not have`);
    }
    for (const key of keys) {
        if (!lesson.order.includes(key)) problems.push(`${lesson.id}: order leaves out ${key}`);
    }
    for (const key of keys) {
        const times = lesson.order.filter(named => named === key).length;
        if (times > 1) problems.push(`${lesson.id}: order names ${key} twice`);
    }
    return problems;
}

function stringsIn(value: unknown): string[] {
    if (typeof value === 'string') return [value];
    if (value && typeof value === 'object') return Object.values(value).flatMap(item => stringsIn(item));
    return [];
}

function firstWords(paragraph: string): string {
    const words = paragraph.split(/\s+/).slice(0, 6);
    return words.join(' ');
}

function graphicsOf(lesson: Lesson): Graphic[] {
    return [lesson.show.graphic];
}

/**
Every rule of the lesson design, as one message per breach. Empty means valid.
*/
export function lessonProblems(
    lessons: readonly Lesson[], citations: Citations, groups: Readonly<Record<string, readonly LessonGroup[]>> = lessonGroups,
): string[] {
    const byId = claimsById(citations);
    const stems = Object.keys(citations);
    const problems: string[] = [];

    for (const [index, lesson] of lessons.entries()) {
        problems.push(
            ...claimGradeProblems(lesson, byId),
            ...unlistedClaimProblems(lesson),
            ...mythProblems(lesson, byId),
            ...barsProblems(lesson, byId),
            ...puzzleProblems(lesson, byId),
            ...tableRowProblems(lesson),
            ...lineupProblems(lesson),
            ...stemProblems(lesson, stems),
            // Every lesson is a game lesson. QUIZ-607, QUIZ-620.
            ...gameLessonProblems(lesson),
            ...orderProblems(lesson),
            ...lengthProblems(lesson),
            ...partProblems(lesson, lessons),
            ...paragraphProblems(lesson),
            ...applyStepProblems(lesson),
            ...findingProblems(lesson),
            ...repeatedClaimProblems(lesson, lessons.slice(0, index), byId),
        );
    }

    return [...problems, ...groupProblems(lessons, groups)];
}

type ClaimsById = ReturnType<typeof claimsById>;

function claimGradeProblems(lesson: Lesson, byId: ClaimsById): string[] {
    const { id } = lesson;
    const problems: string[] = [];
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
    return problems;
}

/**
The claims of the bars graphics, then the claims of the table graphics.
*/
function graphicClaimIds(graphics: readonly Graphic[]): string[] {
    const bars: string[] = [];
    const tables: string[] = [];
    for (const graphic of graphics) {
        if (graphic.kind === 'bars') bars.push(graphic.claimId);
        else if (graphic.kind === 'table') tables.push(...(graphic.claimIds ?? []));
    }
    return [...bars, ...tables];
}

/**
The claim of each item that has one, in order.
*/
function claimIdsOf(items: readonly { claimId?: string }[]): string[] {
    const ids: string[] = [];
    for (const item of items) {
        if (item.claimId) ids.push(item.claimId);
    }
    return ids;
}

function unlistedClaimProblems(lesson: Lesson): string[] {
    const { id } = lesson;
    const problems: string[] = [];
    const used = [
        ...graphicClaimIds(graphicsOf(lesson)),
        ...(lesson.myth ? [lesson.myth.claimId] : []),
        ...(lesson.game ? [lesson.game.claimId] : []),
        ...(lesson.gapGuesser?.rounds ?? []).map(round => round.claimId),
        ...claimIdsOf(lesson.detective?.clues ?? []),
        ...claimIdsOf(lesson.shipIt?.options ?? []),
        ...lesson.findings.map(finding => finding.claimId),
        ...claimIdsOf(lesson.apply ?? []),
    ];
    const usedIds = new Set(used);
    for (const claimId of usedIds) {
        if (!lesson.claimIds.includes(claimId)) problems.push(`${id}: ${claimId} is used but not in claimIds`);
    }
    return problems;
}

function mythProblems(lesson: Lesson, byId: ClaimsById): string[] {
    if (!lesson.myth) return [];
    const mythClaim = byId.get(lesson.myth.claimId);
    return mythClaim && mythClaim.grade !== 'folklore' ? [`${lesson.id}: myth ${lesson.myth.claimId} is not folklore`] : [];
}

function barsProblems(lesson: Lesson, byId: ClaimsById): string[] {
    const { id } = lesson;
    const problems: string[] = [];
    for (const graphic of graphicsOf(lesson)) {
        if (graphic.kind !== 'bars') continue;
        const text = byId.get(graphic.claimId)?.claim;
        if (text === undefined) continue;
        for (const bar of graphic.bars) {
            if (!hasValue(text, bar.value)) {
                problems.push(`${id}: bars value ${bar.value} is not in the text of ${graphic.claimId}`);
            }
        }
    }
    return problems;
}

function puzzleProblems(lesson: Lesson, byId: ClaimsById): string[] {
    const { id } = lesson;
    const problems: string[] = [];
    if (lesson.game) problems.push(...gameProblems(id, lesson.game, byId.get(lesson.game.claimId)?.claim));
    if (lesson.gapGuesser) problems.push(...gapGuesserProblems(id, lesson.gapGuesser, byId));
    const detective = lesson.detective;
    const culprit = detective?.suspects[detective.culprit];
    if (detective && !culprit) problems.push(`${id}: detective culprit ${detective.culprit} is not a suspect`);
    const answers = lesson.shipIt?.options.filter(option => !option.claimId).length;
    if (answers !== undefined && answers !== 1) problems.push(`${id}: ship it has ${answers} options with no claim, not 1`);
    return problems;
}

/**
One claim for each table row. QUIZ-729.
*/
function tableRowProblems(lesson: Lesson): string[] {
    const problems: string[] = [];
    for (const graphic of graphicsOf(lesson)) {
        if (graphic.kind !== 'table' || !graphic.claimIds) continue;
        if (graphic.claimIds.length !== graphic.rows.length) problems.push(`${lesson.id}: table has ${graphic.claimIds.length} row claims for ${graphic.rows.length} rows`);
    }
    return problems;
}

function lineupProblems(lesson: Lesson): string[] {
    const { id } = lesson;
    const problems: string[] = [];
    for (const graphic of graphicsOf(lesson)) {
        if (graphic.kind !== 'lineup') continue;
        for (const card of graphic.cards) {
            const bin = graphic.bins[card.bin];
            if (!bin) problems.push(`${id}: lineup card "${card.label}" names bin ${card.bin}, which does not exist`);
        }
        for (const [index, bin] of graphic.bins.entries()) {
            if (graphic.cards.every(card => card.bin !== index)) problems.push(`${id}: lineup bin "${bin}" has no card`);
        }
    }
    return problems;
}

function stemProblems(lesson: Lesson, stems: readonly string[]): string[] {
    const lessonStrings = stringsIn(lesson);
    const quoted = stems.filter(stem => {
        return lessonStrings.some(s => s.includes(stem));
    });
    return quoted.map(stem => `${lesson.id}: text contains the question stem "${stem}"`);
}

function lengthProblems(lesson: Lesson): string[] {
    const words = lessonWordCount(lesson);
    return words > MAX_WORDS ? [`${lesson.id}: ${words} words, over ${MAX_WORDS}`] : [];
}

function partProblems(lesson: Lesson, lessons: readonly Lesson[]): string[] {
    const { id } = lesson;
    const problems: string[] = [];
    if (Boolean(lesson.apply) !== (lesson.applyIntro !== undefined)) problems.push(`${id}: needs both or neither of apply and applyIntro`);
    if (Boolean(lesson.close) === Boolean(lesson.bossFight)) problems.push(`${id}: needs exactly one of close and bossFight`);
    const seeLessonId = lesson.bossFight?.seeLessonId;
    if (seeLessonId && lessons.every(other => other.id !== seeLessonId)) problems.push(`${id}: unknown lesson ${seeLessonId}`);
    return problems;
}

function paragraphProblems(lesson: Lesson): string[] {
    const problems: string[] = [];
    for (const paragraph of paragraphsOf(lesson)) {
        const sentences = sentenceCount(paragraph);
        if (sentences < MIN_SENTENCES || sentences > MAX_SENTENCES) {
            problems.push(`${lesson.id}: ${sentences} sentences, outside ${MIN_SENTENCES} to ${MAX_SENTENCES}, in "${firstWords(paragraph)}"`);
        }
    }
    return problems;
}

function applyStepProblems(lesson: Lesson): string[] {
    const { id } = lesson;
    const problems: string[] = [];
    const steps = lesson.apply ?? [];
    for (const step of steps) {
        const sentences = sentenceCount(step.text);
        if (sentences !== 1) problems.push(`${id}: apply step "${firstWords(step.text)}" has ${sentences} sentences`);
        const headlineWords = wordCount([step.headline ?? '']);
        if (headlineWords > MAX_HEADLINE_WORDS) {
            problems.push(`${id}: headline "${firstWords(step.headline ?? '')}" has ${headlineWords} words`);
        }
    }
    return problems;
}

/**
A claim of the lesson's own area that an earlier lesson of that area also teaches.
*/
function repeatedClaimProblems(lesson: Lesson, earlier: readonly Lesson[], byId: ClaimsById): string[] {
    const problems: string[] = [];
    for (const claimId of lesson.claimIds) {
        if (byId.get(claimId)?.area !== lesson.area) continue;
        const other = earlier.find(o => o.area === lesson.area && o.claimIds.includes(claimId));
        if (other) problems.push(`${lesson.id}: claim ${claimId} is also in ${other.id}`);
    }
    return problems;
}

/**
Each finding has a short statement to judge at a glance and a short badge. QUIZ-599, QUIZ-602, QUIZ-726.
*/
function findingProblems(lesson: Lesson): string[] {
    const { id } = lesson;
    const { findings } = lesson;
    const problems: string[] = [];
    const mythMissing = findings.some(finding => finding.withMyth) && !lesson.myth;
    if (mythMissing) problems.push(`${id}: a finding shows a myth that the lesson does not have`);
    for (const { check } of findings) {
        const words = wordCount([check.statement]);
        if (words > MAX_STATEMENT_WORDS) problems.push(`${id}: statement "${firstWords(check.statement)}" has ${words} words`);
    }
    for (const { badge } of findings) {
        const words = wordCount([badge]);
        if (words > MAX_BADGE_WORDS) problems.push(`${id}: badge label "${firstWords(badge)}" has ${words} words`);
    }
    // An aside counts toward the word limit, and it is short: at most as many sentences as a paragraph. QUIZ-730.
    for (const text of asidesOf(lesson)) {
        const sentences = sentenceCount(text);
        if (sentences > MAX_SENTENCES) problems.push(`${id}: aside "${firstWords(text)}" has ${sentences} sentences, over ${MAX_SENTENCES}`);
    }
    return problems;
}

/**
Three rounds, no tie, and a value that is not illustrative is in the claim text, as a bars value is. QUIZ-595.
*/
function gameProblems(id: string, game: Game, claimText: string | undefined): string[] {
    const problems: string[] = [];
    if (game.rounds.length !== GAME_ROUNDS) problems.push(`${id}: game has ${game.rounds.length} rounds, not ${GAME_ROUNDS}`);
    for (const [index, round] of game.rounds.entries()) {
        const [a, b] = round.options;
        if (a.value === b.value) problems.push(`${id}: game round ${index + 1} is a tie`);
        if (claimText === undefined || game.illustrative) continue;
        for (const option of round.options) {
            if (!hasValue(claimText, option.value)) {
                problems.push(`${id}: game value ${option.value} is not in the text of ${game.claimId}`);
            }
        }
    }
    return problems;
}

/**
The value as plain digits or with thousands commas, so 2500 matches "2,500". QUIZ-780.
*/
const hasValue = (text: string, value: number) => text.includes(String(value)) || text.includes(value.toLocaleString('en-US'));
/**
An answer that is a range inside the slider, with each end in the claim text. QUIZ-604.
*/
function gapGuesserProblems(id: string, guesser: GapGuesser, byId: ReturnType<typeof claimsById>): string[] {
    return guesser.rounds.flatMap((round, index) => {
        const name = `${id}: gap guesser round ${index + 1}`;
        const text = byId.get(round.claimId)?.claim;
        const problems: string[] = [];
        if (round.low > round.high) problems.push(`${name} has a low above its high`);
        if (round.low < round.min || round.high > round.max) problems.push(`${name} has an answer outside the slider`);
        const ends = [...new Set([round.low, round.high])];
        for (const value of ends) {
            if (text !== undefined && !hasValue(text, value)) problems.push(`${name}: value ${value} is not in the text of ${round.claimId}`);
        }
        return problems;
    });
}

/**
A lesson of a grouped area sits in exactly one group, and a group names only lessons of its area. QUIZ-584.
*/
function groupProblems(lessons: readonly Lesson[], groups: Readonly<Record<string, readonly LessonGroup[]>>): string[] {
    return Object.entries(groups).flatMap(([area, areaGroups]) => {
        const placed = areaGroups.flatMap(group => group.lessonIds);
        const areaLessons = lessons.filter(lesson => lesson.area === area);
        const ofArea = areaLessons.map(lesson => lesson.id);
        if (ofArea.length === 0) return [];
        const problems: string[] = [];
        for (const id of ofArea) {
            if (!placed.includes(id)) problems.push(`${id}: in no ${area} group`);
        }
        for (const id of ofArea) {
            const times = placed.filter(p => p === id).length;
            if (times > 1) problems.push(`${id}: in two ${area} groups`);
        }
        for (const id of placed) {
            if (!ofArea.includes(id)) problems.push(`${area} groups: unknown lesson ${id}`);
        }
        return problems;
    });
}

/**
Sorted ids of the strong and moderate claims of an area that key a question and sit in no lesson.
*/
export function claimsWithoutLesson(lessons: readonly Lesson[], citations: Citations, area: string): string[] {
    const taught = new Set(lessons.flatMap(l => l.claimIds));
    const missing = new Set<string>();
    for (const stemCitations of Object.values(citations)) {
        for (const c of stemCitations) {
            const isTeachable = c.grade === 'strong' || c.grade === 'moderate';
            if (isTeachable && c.area === area && c.role === 'key' && !taught.has(c.claimId)) missing.add(c.claimId);
        }
    }
    const sorted = [...missing];
    sorted.sort((left, right) => Number(left > right) - Number(left < right));
    return sorted;
}
