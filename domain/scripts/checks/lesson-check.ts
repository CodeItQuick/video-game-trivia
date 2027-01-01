import type { Game, GapGuesser, Graphic, Lesson, PlayedLesson, ReadLesson, StepKey } from '../../src/lessons/lesson.js';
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
const MAX_BELIEF_WORDS = 12;
const MAX_ASK_WORDS = 40;
const DECIDE_OPTIONS = 3;
const JOB_RUNS = 10;

/**
The games a writer picks for a lesson. QUIZ-607.
*/
export function pickedGames(lesson: ReadLesson): string[] {
    const graphics = graphicsOf(lesson);
    const hasLineup = graphics.some(graphic => graphic.kind === 'lineup');
    const games = [
        lesson.game && 'roulette',
        hasLineup && 'lineup',
        lesson.gapGuesser && 'gap guesser',
        lesson.detective && 'detective case',
        lesson.shipIt && 'ship it',
    ];
    const gameNames = games.filter((name): name is string => typeof name === 'string');
    return gameNames;
}

/**
Every lesson carries the core and at least two picked games. The boss fight check is in boss-fight.test.ts. QUIZ-607.
*/
function gameLessonProblems(lesson: ReadLesson): string[] {
    const { id } = lesson;
    const picked = pickedGames(lesson).length;
    const apply = lesson.apply ?? [];
    const graded = apply.filter(step => step.claimId);
    const problems: string[] = [];
    const areHeadlinesComplete = graded.every(step => step.headline);
    if (!areHeadlinesComplete) {
        const message = `${id}: game lesson has graded apply steps without headlines`;
        problems.push(message);
    }
    // With no apply page, the ship-it answer is the takeaway. QUIZ-727.
    const hasTakeaway = apply.some(step => !step.claimId) || (!lesson.apply && lesson.shipIt);
    if (!hasTakeaway) {
        const message = `${id}: game lesson has no takeaway step`;
        problems.push(message);
    }
    if (picked < MIN_PICKED_GAMES) {
        const message = `${id}: game lesson has ${picked} picked games, not ${MIN_PICKED_GAMES} or more`;
        problems.push(message);
    }
    return problems;
}

/**
The pages a lesson has. Its `order` names each of them once. A finding can carry the myth. QUIZ-725, QUIZ-726.
A lesson that is played always has the same five. QUIZ-1409.
*/
export function stepKeysOf(lesson: Lesson): StepKey[] {
    if ('decide' in lesson) {return ['bet', 'play', 'decide', 'close', 'sources'];}
    const hasMythOnFinding = lesson.findings.some(finding => finding.withMyth);
    const keys: (StepKey | false)[] = [
        'idea', Boolean(lesson.game) && 'game', 'show', Boolean(lesson.gapGuesser) && 'gapGuesser',
        'findings', Boolean(lesson.detective) && 'detective',
        Boolean(lesson.myth) && !hasMythOnFinding && 'myth', Boolean(lesson.apply) && 'apply', Boolean(lesson.shipIt) && 'shipIt', 'close', 'sources',
    ];
    const stepKeys = keys.filter((key): key is StepKey => key !== false);
    return stepKeys;
}

/**
An order names each page of the lesson once, and no page that the lesson does not have. QUIZ-725.
*/
function orderProblems(lesson: Lesson): string[] {
    const keys = stepKeysOf(lesson);
    const problems: string[] = [];
    for (const key of lesson.order) {
        if (keys.includes(key)) {continue;}
        const message = `${lesson.id}: order names ${key}, which the lesson does not have`;
        problems.push(message);
    }
    for (const key of keys) {
        if (lesson.order.includes(key)) {continue;}
        const message = `${lesson.id}: order leaves out ${key}`;
        problems.push(message);
    }
    for (const key of keys) {
        const times = lesson.order.filter(named => named === key).length;
        if (times <= 1) {continue;}
        const message = `${lesson.id}: order names ${key} twice`;
        problems.push(message);
    }
    return problems;
}

function stringsIn(value: unknown): string[] {
    if (typeof value === 'string') {return [value];}
    const isObject = typeof value === 'object' && value !== null;
    if (isObject) {
        const items = Object.values(value);
        const itemStrings = items.flatMap(item => stringsIn(item));
        return itemStrings;
    }
    return [];
}

function firstWords(paragraph: string): string {
    const allWords = paragraph.split(/\s+/);
    const words = allWords.slice(0, 6);
    const opening = words.join(' ');
    return opening;
}

function graphicsOf(lesson: ReadLesson): Graphic[] {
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

    const indexedLessons = lessons.entries();
    for (const [index, lesson] of indexedLessons) {
        // The other checks read these fields, so half of them would crash the check.
        const half = halfPlayedProblems(lesson);
        if (half.length > 0) {
            problems.push(...half);
            continue;
        }
        const claimGrade = claimGradeProblems(lesson, byId);
        const ofKind = 'decide' in lesson ? playedLessonProblems(lesson, byId) : readLessonProblems(lesson, lessons, byId);
        const quotedStems = stemProblems(lesson, stems);
        const order = orderProblems(lesson);
        const bet = betProblems(lesson);
        const boss = bossProblems(lesson);
        const earlierLessons = lessons.slice(0, index);
        const repeatedClaims = repeatedClaimProblems(lesson, earlierLessons, byId);
        problems.push(...claimGrade, ...ofKind, ...quotedStems, ...order, ...bet, ...boss, ...repeatedClaims);
    }

    const groupIssues = groupProblems(lessons, groups);
    return [...problems, ...groupIssues];
}

type ClaimsById = ReturnType<typeof claimsById>;

function readLessonProblems(lesson: ReadLesson, lessons: readonly Lesson[], byId: ClaimsById): string[] {
    return [
        ...unlistedClaimProblems(lesson),
        ...mythProblems(lesson, byId),
        ...barsProblems(lesson, byId),
        ...puzzleProblems(lesson, byId),
        ...tableRowProblems(lesson),
        ...lineupProblems(lesson),
        // Every lesson to read is a game lesson. QUIZ-607, QUIZ-620.
        ...gameLessonProblems(lesson),
        ...lengthProblems(lesson),
        ...partProblems(lesson, lessons),
        ...paragraphProblems(lesson),
        ...applyStepProblems(lesson),
        ...findingProblems(lesson),
    ];
}

const PLAYED_FIELDS = ['bet', 'play', 'decide', 'prove'];

/**
A lesson has all four fields of a played lesson, or none. QUIZ-1419.
*/
function halfPlayedProblems(lesson: Lesson): string[] {
    const fields = new Set(Object.keys(lesson));
    const present = PLAYED_FIELDS.filter(field => fields.has(field));
    const missing = PLAYED_FIELDS.filter(field => !fields.has(field));
    const isWhole = present.length === 0 || missing.length === 0;
    return isWhole ? [] : [`${lesson.id}: has ${present.join(', ')}, so it needs ${missing.join(', ')}`];
}

function playedLessonProblems(lesson: PlayedLesson, byId: ClaimsById): string[] {
    const play = playProblems(lesson, byId);
    const decide = decideProblems(lesson, byId);
    return [...play, ...decide];
}

/**
The claims of a lesson that no question uses, or whose grade a lesson cannot teach.
*/
export function claimGradeProblems(lesson: Lesson, byId: ClaimsById): string[] {
    const { id } = lesson;
    // A lesson that is played lists folklore among its sources. Its toy and its questions cannot use it. QUIZ-1419.
    const isPlayed = 'decide' in lesson;
    const mythClaimId = isPlayed ? undefined : lesson.myth?.claimId;
    const problems: string[] = [];
    for (const claimId of lesson.claimIds) {
        const claim = byId.get(claimId);
        if (!claim) {
            const message = `${id}: unknown claim ${claimId}`;
            problems.push(message);
            continue;
        }
        const isUnusable = claim.grade === 'retired' || claim.grade === 'unsupported';
        if (isUnusable) {
            const message = `${id}: claim ${claimId} is ${claim.grade}`;
            problems.push(message);
        }
        const isFolkloreOutsideMyth = !isPlayed && claim.grade === 'folklore' && claimId !== mythClaimId;
        if (!isFolkloreOutsideMyth) {continue;}
        const message = `${id}: folklore claim ${claimId} is not the myth`;
        problems.push(message);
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
        if (graphic.kind === 'bars') {bars.push(graphic.claimId);}
        else if (graphic.kind === 'table') {
            const rowClaimIds = graphic.claimIds ?? [];
            tables.push(...rowClaimIds);
        }
    }
    return [...bars, ...tables];
}

/**
The claim of each item that has one, in order.
*/
function claimIdsOf(items: readonly { claimId?: string }[]): string[] {
    const ids: string[] = [];
    for (const item of items) {
        if (item.claimId) {ids.push(item.claimId);}
    }
    return ids;
}

function unlistedClaimProblems(lesson: ReadLesson): string[] {
    const { id } = lesson;
    const problems: string[] = [];
    const graphics = graphicsOf(lesson);
    const gapRounds = lesson.gapGuesser?.rounds ?? [];
    const clues = lesson.detective?.clues ?? [];
    const shipItOptions = lesson.shipIt?.options ?? [];
    const applySteps = lesson.apply ?? [];
    const used = [
        ...graphicClaimIds(graphics),
        ...(lesson.myth ? [lesson.myth.claimId] : []),
        ...(lesson.game ? [lesson.game.claimId] : []),
        ...gapRounds.map(round => round.claimId),
        ...claimIdsOf(clues),
        ...claimIdsOf(shipItOptions),
        ...lesson.findings.map(finding => finding.claimId),
        ...claimIdsOf(applySteps),
    ];
    const usedIds = new Set(used);
    for (const claimId of usedIds) {
        if (lesson.claimIds.includes(claimId)) {continue;}
        const message = `${id}: ${claimId} is used but not in claimIds`;
        problems.push(message);
    }
    return problems;
}

function mythProblems(lesson: ReadLesson, byId: ClaimsById): string[] {
    if (!lesson.myth) {return [];}
    const mythClaim = byId.get(lesson.myth.claimId);
    const mythNotFolklore = mythClaim && mythClaim.grade !== 'folklore';
    return mythNotFolklore ? [`${lesson.id}: myth ${lesson.myth.claimId} is not folklore`] : [];
}

function barsProblems(lesson: ReadLesson, byId: ClaimsById): string[] {
    const { id } = lesson;
    const problems: string[] = [];
    const graphics = graphicsOf(lesson);
    for (const graphic of graphics) {
        if (graphic.kind !== 'bars') {continue;}
        const text = byId.get(graphic.claimId)?.claim;
        if (text === undefined) {continue;}
        for (const bar of graphic.bars) {
            if (hasValue(text, bar.value)) {continue;}
            const message = `${id}: bars value ${bar.value} is not in the text of ${graphic.claimId}`;
            problems.push(message);
        }
    }
    return problems;
}

function puzzleProblems(lesson: ReadLesson, byId: ClaimsById): string[] {
    const { id } = lesson;
    const problems: string[] = [];
    if (lesson.game) {
        const claimText = byId.get(lesson.game.claimId)?.claim;
        const gameIssues = gameProblems(id, lesson.game, claimText);
        problems.push(...gameIssues);
    }
    if (lesson.gapGuesser) {
        const gapGuesserIssues = gapGuesserProblems(id, lesson.gapGuesser, byId);
        problems.push(...gapGuesserIssues);
    }
    const detective = lesson.detective;
    const culprit = detective?.suspects[detective.culprit];
    if (detective && !culprit) {
        const message = `${id}: detective culprit ${detective.culprit} is not a suspect`;
        problems.push(message);
    }
    const answers = lesson.shipIt?.options.filter(option => !option.claimId).length;
    const hasWrongAnswerCount = answers !== undefined && answers !== 1;
    if (hasWrongAnswerCount) {
        const message = `${id}: ship it has ${answers} options with no claim, not 1`;
        problems.push(message);
    }
    return problems;
}

/**
One claim for each table row. QUIZ-729.
*/
function tableRowProblems(lesson: ReadLesson): string[] {
    const problems: string[] = [];
    const graphics = graphicsOf(lesson);
    for (const graphic of graphics) {
        if (graphic.kind !== 'table') {continue;}
        const rowClaimIds = graphic.claimIds;
        const isRowCountValid = !rowClaimIds || rowClaimIds.length === graphic.rows.length;
        if (isRowCountValid) {continue;}
        const message = `${lesson.id}: table has ${rowClaimIds.length} row claims for ${graphic.rows.length} rows`;
        problems.push(message);
    }
    return problems;
}

function lineupProblems(lesson: ReadLesson): string[] {
    const { id } = lesson;
    const problems: string[] = [];
    const graphics = graphicsOf(lesson);
    for (const graphic of graphics) {
        if (graphic.kind !== 'lineup') {continue;}
        for (const card of graphic.cards) {
            const bin = graphic.bins[card.bin];
            if (bin) {continue;}
            const message = `${id}: lineup card "${card.label}" names bin ${card.bin}, which does not exist`;
            problems.push(message);
        }
        const indexedBins = graphic.bins.entries();
        for (const [index, bin] of indexedBins) {
            const hasNoCard = graphic.cards.every(card => card.bin !== index);
            if (!hasNoCard) {continue;}
            const message = `${id}: lineup bin "${bin}" has no card`;
            problems.push(message);
        }
    }
    return problems;
}

function stemProblems(lesson: Lesson, stems: readonly string[]): string[] {
    const lessonStrings = stringsIn(lesson);
    const quoted = stems.filter(stem => {
        const isQuoted = lessonStrings.some(s => {
            const hasStem = s.includes(stem);
            return hasStem;
        });
        return isQuoted;
    });
    const stemMessages = quoted.map(stem => `${lesson.id}: text contains the question stem "${stem}"`);
    return stemMessages;
}

function lengthProblems(lesson: ReadLesson): string[] {
    const words = lessonWordCount(lesson);
    return words > MAX_WORDS ? [`${lesson.id}: ${words} words, over ${MAX_WORDS}`] : [];
}

function partProblems(lesson: ReadLesson, lessons: readonly Lesson[]): string[] {
    const { id } = lesson;
    const problems: string[] = [];
    const hasApply = Boolean(lesson.apply);
    const hasApplyIntro = lesson.applyIntro !== undefined;
    if (hasApply !== hasApplyIntro) {
        const message = `${id}: needs both or neither of apply and applyIntro`;
        problems.push(message);
    }
    const hasClose = Boolean(lesson.close);
    const hasBossFight = Boolean(lesson.bossFight);
    if (hasClose === hasBossFight) {
        const message = `${id}: needs exactly one of close and bossFight`;
        problems.push(message);
    }
    const seeLessonId = lesson.bossFight?.seeLessonId;
    const seeLessonUnknown = seeLessonId && lessons.every(other => other.id !== seeLessonId);
    if (seeLessonUnknown) {
        const message = `${id}: unknown lesson ${seeLessonId}`;
        problems.push(message);
    }
    return problems;
}

function paragraphProblems(lesson: ReadLesson): string[] {
    const problems: string[] = [];
    const paragraphs = paragraphsOf(lesson);
    for (const paragraph of paragraphs) {
        const sentences = sentenceCount(paragraph);
        const isOutsideRange = sentences < MIN_SENTENCES || sentences > MAX_SENTENCES;
        if (!isOutsideRange) {continue;}
        const message = `${lesson.id}: ${sentences} sentences, outside ${MIN_SENTENCES} to ${MAX_SENTENCES}, in "${firstWords(paragraph)}"`;
        problems.push(message);
    }
    return problems;
}

function applyStepProblems(lesson: ReadLesson): string[] {
    const { id } = lesson;
    const problems: string[] = [];
    const steps = lesson.apply ?? [];
    for (const step of steps) {
        const sentences = sentenceCount(step.text);
        if (sentences !== 1) {
            const message = `${id}: apply step "${firstWords(step.text)}" has ${sentences} sentences`;
            problems.push(message);
        }
        const headline = step.headline ?? '';
        const headlineWords = wordCount([headline]);
        if (headlineWords <= MAX_HEADLINE_WORDS) {continue;}
        const message = `${id}: headline "${firstWords(headline)}" has ${headlineWords} words`;
        problems.push(message);
    }
    return problems;
}

/**
A claim of the lesson's own area that an earlier lesson of that area also teaches.
*/
function repeatedClaimProblems(lesson: Lesson, earlier: readonly Lesson[], byId: ClaimsById): string[] {
    const problems: string[] = [];
    for (const claimId of lesson.claimIds) {
        const claimArea = byId.get(claimId)?.area;
        if (claimArea !== lesson.area) {continue;}
        const other = earlier.find(o => {
            if (o.area !== lesson.area) {
                return false;
            }
            const hasClaim = o.claimIds.includes(claimId);
            return hasClaim;
        });
        if (!other) {continue;}
        const message = `${lesson.id}: claim ${claimId} is also in ${other.id}`;
        problems.push(message);
    }
    return problems;
}

/**
Each finding has a short statement to judge at a glance and a short badge. QUIZ-599, QUIZ-602, QUIZ-726.
*/
function findingProblems(lesson: ReadLesson): string[] {
    const { id } = lesson;
    const { findings } = lesson;
    const problems: string[] = [];
    const isMythMissing = findings.some(finding => finding.withMyth) && !lesson.myth;
    if (isMythMissing) {
        const message = `${id}: a finding shows a myth that the lesson does not have`;
        problems.push(message);
    }
    for (const { check } of findings) {
        const words = wordCount([check.statement]);
        if (words <= MAX_STATEMENT_WORDS) {continue;}
        const message = `${id}: statement "${firstWords(check.statement)}" has ${words} words`;
        problems.push(message);
    }
    for (const { badge } of findings) {
        const words = wordCount([badge]);
        if (words <= MAX_BADGE_WORDS) {continue;}
        const message = `${id}: badge label "${firstWords(badge)}" has ${words} words`;
        problems.push(message);
    }
    // An aside counts toward the word limit, and it is short: at most as many sentences as a paragraph. QUIZ-730.
    const asides = asidesOf(lesson);
    for (const text of asides) {
        const sentences = sentenceCount(text);
        if (sentences <= MAX_SENTENCES) {continue;}
        const message = `${id}: aside "${firstWords(text)}" has ${sentences} sentences, over ${MAX_SENTENCES}`;
        problems.push(message);
    }
    return problems;
}

/**
A belief that somebody could say out loud, on a lesson that goes on to test it. QUIZ-1407, QUIZ-1419.
*/
function betProblems(lesson: Lesson): string[] {
    const { id } = lesson;
    if (!('decide' in lesson)) {return [];}
    const words = wordCount([lesson.bet.belief]);
    return words > MAX_BELIEF_WORDS ? [`${id}: belief has ${words} words, over ${MAX_BELIEF_WORDS}`] : [];
}

/**
The boss says the belief out loud, and says the same as the recap of Decide. QUIZ-1428.
*/
function bossProblems(lesson: Lesson): string[] {
    const { id, boss } = lesson;
    if (!boss) {return [];}
    const problems: string[] = [];
    const words = wordCount([boss.belief]);
    if (words > MAX_BELIEF_WORDS) {
        const message = `${id}: boss belief has ${words} words, over ${MAX_BELIEF_WORDS}`;
        problems.push(message);
    }
    if ('decide' in lesson) {
        const { walkedIn, leaving } = lesson.decide;
        const isSame = boss.belief === walkedIn && boss.leaving === leaving;
        if (!isSame) {
            const message = `${id}: the boss and decide say different things`;
            problems.push(message);
        }
        return problems;
    }
    if (!lesson.bossFight) {
        const message = `${id}: has a boss, so it needs bossFight`;
        problems.push(message);
    }
    return problems;
}

/**
The study of a toy is a claim of the lesson that a lesson may teach as fact. QUIZ-1408.
*/
function playProblems(lesson: PlayedLesson, byId: ClaimsById): string[] {
    const { id, play } = lesson;
    const problems: string[] = [];
    if (!lesson.claimIds.includes(play.claimId)) {
        const message = `${id}: play claim ${play.claimId} is not in claimIds`;
        problems.push(message);
    }
    const grade = byId.get(play.claimId)?.grade;
    const isTeachable = grade === undefined || grade === 'strong' || grade === 'moderate';
    if (!isTeachable) {
        const message = `${id}: play claim ${play.claimId} is ${grade}, not strong or moderate`;
        problems.push(message);
    }
    return problems;
}

/**
One right call of three on a job of ten runs, then the claims to prove it on. QUIZ-1409, QUIZ-1410.
*/
function decideProblems(lesson: PlayedLesson, byId: ClaimsById): string[] {
    const { id, decide, prove } = lesson;
    const problems: string[] = [];
    if (decide.options.length !== DECIDE_OPTIONS) {
        const message = `${id}: decide has ${decide.options.length} options, not ${DECIDE_OPTIONS}`;
        problems.push(message);
    }
    const rightOptions = decide.options.filter(option => option.right).length;
    if (rightOptions !== 1) {
        const message = `${id}: decide has ${rightOptions} right options, not 1`;
        problems.push(message);
    }
    for (const { label, good } of [decide.job.before, decide.job.after]) {
        const isCount = Number.isSafeInteger(good) && good >= 0 && good <= JOB_RUNS;
        if (isCount) {continue;}
        const message = `${id}: "${label}" counts ${good}, not a whole number from 0 to ${JOB_RUNS}`;
        problems.push(message);
    }
    const askWords = wordCount([decide.ask]);
    if (askWords > MAX_ASK_WORDS) {
        const message = `${id}: ask has ${askWords} words, over ${MAX_ASK_WORDS}`;
        problems.push(message);
    }
    if (prove.length === 0) {
        const message = `${id}: decide has no claims to prove`;
        problems.push(message);
    }
    for (const claimId of prove) {
        if (byId.get(claimId)?.grade === 'folklore') {
            const message = `${id}: prove names ${claimId}, which is folklore`;
            problems.push(message);
        }
        if (lesson.claimIds.includes(claimId)) {continue;}
        const message = `${id}: prove names ${claimId}, which is not in claimIds`;
        problems.push(message);
    }
    return problems;
}

/**
Three rounds, no tie, and a value that is not illustrative is in the claim text, as a bars value is. QUIZ-595.
*/
function gameProblems(id: string, game: Game, claimText: string | undefined): string[] {
    const problems: string[] = [];
    if (game.rounds.length !== GAME_ROUNDS) {
        const message = `${id}: game has ${game.rounds.length} rounds, not ${GAME_ROUNDS}`;
        problems.push(message);
    }
    const indexedRounds = game.rounds.entries();
    for (const [index, round] of indexedRounds) {
        const [a, b] = round.options;
        if (a.value === b.value) {
            const message = `${id}: game round ${index + 1} is a tie`;
            problems.push(message);
        }
        const shouldSkipValueCheck = claimText === undefined || game.illustrative;
        if (shouldSkipValueCheck) {continue;}
        for (const option of round.options) {
            if (hasValue(claimText, option.value)) {continue;}
            const message = `${id}: game value ${option.value} is not in the text of ${game.claimId}`;
            problems.push(message);
        }
    }
    return problems;
}

/**
The value as plain digits or with thousands commas, so 2500 matches "2,500". QUIZ-780.
*/
const hasValue = (text: string, value: number) => {
    const plain = String(value);
    if (text.includes(plain)) {return true;}
    const withCommas = value.toLocaleString('en-US');
    const hasWithCommas = text.includes(withCommas);
    return hasWithCommas;
};
/**
An answer that is a range inside the slider, with each end in the claim text. QUIZ-604.
*/
function gapGuesserProblems(id: string, guesser: GapGuesser, byId: ReturnType<typeof claimsById>): string[] {
    const roundProblems = guesser.rounds.flatMap((round, index) => {
        const name = `${id}: gap guesser round ${index + 1}`;
        const text = byId.get(round.claimId)?.claim;
        const problems: string[] = [];
        if (round.low > round.high) {
            const message = `${name} has a low above its high`;
            problems.push(message);
        }
        const isOutsideSlider = round.low < round.min || round.high > round.max;
        if (isOutsideSlider) {
            const message = `${name} has an answer outside the slider`;
            problems.push(message);
        }
        const ends = [...new Set([round.low, round.high])];
        for (const value of ends) {
            const isMissingFromText = text !== undefined && !hasValue(text, value);
            if (!isMissingFromText) {continue;}
            const message = `${name}: value ${value} is not in the text of ${round.claimId}`;
            problems.push(message);
        }
        return problems;
    });
    return roundProblems;
}

/**
A lesson of a grouped area sits in exactly one group, and a group names only lessons of its area. QUIZ-584.
*/
function groupProblems(lessons: readonly Lesson[], groups: Readonly<Record<string, readonly LessonGroup[]>>): string[] {
    const groupsByArea = Object.entries(groups);
    const areaProblems = groupsByArea.flatMap(([area, areaGroups]) => {
        const placed = areaGroups.flatMap(group => group.lessonIds);
        const areaLessons = lessons.filter(lesson => lesson.area === area);
        const ofArea = areaLessons.map(lesson => lesson.id);
        if (ofArea.length === 0) {return [];}
        const problems: string[] = [];
        for (const id of ofArea) {
            if (placed.includes(id)) {continue;}
            const message = `${id}: in no ${area} group`;
            problems.push(message);
        }
        for (const id of ofArea) {
            const times = placed.filter(p => p === id).length;
            if (times <= 1) {continue;}
            const message = `${id}: in two ${area} groups`;
            problems.push(message);
        }
        for (const id of placed) {
            if (ofArea.includes(id)) {continue;}
            const message = `${area} groups: unknown lesson ${id}`;
            problems.push(message);
        }
        return problems;
    });
    return areaProblems;
}

/**
The number of questions whose key uses a claim of the lesson, in the area of the lesson. QUIZ-1337.
*/
export function keyedQuestionCount(lesson: Lesson, citations: Citations): number {
    const questions = Object.values(citations);
    const keyed = questions.filter(ofQuestion => ofQuestion.some(c => c.role === 'key' && c.area === lesson.area && lesson.claimIds.includes(c.claimId)));
    return keyed.length;
}

/**
Sorted ids of the strong and moderate claims of an area that key a question and sit in no lesson.
*/
export function claimsWithoutLesson(lessons: readonly Lesson[], citations: Citations, area: string): string[] {
    const taughtIds = lessons.flatMap(l => l.claimIds);
    const taught = new Set(taughtIds);
    const missing = new Set<string>();
    const allStemCitations = Object.values(citations);
    for (const stemCitations of allStemCitations) {
        for (const c of stemCitations) {
            const isTeachable = c.grade === 'strong' || c.grade === 'moderate';
            const isUntaughtKey = isTeachable && c.area === area && c.role === 'key' && !taught.has(c.claimId);
            if (isUntaughtKey) {missing.add(c.claimId);}
        }
    }
    const sorted = [...missing];
    sorted.sort((left, right) => {
        const isAfter = left > right;
        const isBefore = left < right;
        const afterSign = Number(isAfter);
        const beforeSign = Number(isBefore);
        return afterSign - beforeSign;
    });
    return sorted;
}
