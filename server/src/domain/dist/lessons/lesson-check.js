"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sentenceCount = void 0;
exports.pickedGames = pickedGames;
exports.stepKeysOf = stepKeysOf;
exports.lessonProblems = lessonProblems;
exports.oldFormatProblems = oldFormatProblems;
exports.claimsWithoutLesson = claimsWithoutLesson;
const lesson_view_js_1 = require("./lesson-view.js");
const groups_js_1 = require("./groups.js");
const lesson_text_js_1 = require("./lesson-text.js");
Object.defineProperty(exports, "sentenceCount", { enumerable: true, get: function () { return lesson_text_js_1.sentenceCount; } });
const old_format_lessons_js_1 = require("./old-format-lessons.js");
/** At most 4 minutes at about 220 words a minute. The count reads the paragraphs and the apply steps, not headings, alt text or graphics. QUIZ-550. Every lesson is a game, so it has no floor. QUIZ-620. */
const MAX_WORDS = 900;
const MIN_SENTENCES = 3;
const MAX_SENTENCES = 5;
const GAME_ROUNDS = 3;
const MAX_HEADLINE_WORDS = 10;
const MAX_STATEMENT_WORDS = 20;
const MAX_BADGE_WORDS = 8;
const MIN_PICKED_GAMES = 2;
/** The games a writer picks for a lesson. QUIZ-607. */
function pickedGames(lesson) {
    return [
        lesson.game && 'roulette',
        graphicsOf(lesson).some(graphic => graphic.kind === 'lineup') && 'lineup',
        lesson.gapGuesser && 'gap guesser',
        lesson.detective && 'detective case',
        lesson.shipIt && 'ship it',
    ].filter((name) => typeof name === 'string');
}
/** Every lesson carries the core and at least two picked games. The boss fight check is in boss-fight.test.ts. QUIZ-607. */
function gameLessonProblems(lesson) {
    const { id } = lesson;
    const picked = pickedGames(lesson).length;
    const apply = lesson.apply ?? [];
    const graded = apply.filter(step => step.claimId);
    return [
        // Each finding carries its own statement and badge. QUIZ-726.
        ...(lesson.truthCheck || lesson.findings ? [] : [`${id}: game lesson has no truth check`]),
        ...(lesson.evidenceBadges || lesson.findings ? [] : [`${id}: game lesson has no evidence badges`]),
        ...(graded.every(step => step.headline) ? [] : [`${id}: game lesson has graded apply steps without headlines`]),
        // With no apply page, the ship-it answer is the takeaway. QUIZ-727.
        ...(apply.some(step => !step.claimId) || (!lesson.apply && lesson.shipIt) ? [] : [`${id}: game lesson has no takeaway step`]),
        ...(picked >= MIN_PICKED_GAMES ? [] : [`${id}: game lesson has ${picked} picked games, not ${MIN_PICKED_GAMES} or more`]),
    ];
}
/**
 * The pages a lesson has, in the default order. `lessonSteps` in the frontend builds the same list. QUIZ-725.
 * Findings take the place of the why and evidence pages, and a finding can carry the myth. QUIZ-726.
 */
function stepKeysOf(lesson) {
    const findings = Boolean(lesson.findings);
    const mythOnFinding = Boolean(lesson.findings?.some(finding => finding.withMyth));
    const keys = [
        'idea', Boolean(lesson.game) && 'game', 'show', Boolean(lesson.gapGuesser) && 'gapGuesser',
        findings ? 'findings' : 'why', !findings && 'evidence', Boolean(lesson.detective) && 'detective',
        Boolean(lesson.myth) && !mythOnFinding && 'myth', Boolean(lesson.apply) && 'apply', Boolean(lesson.shipIt) && 'shipIt', 'close', 'sources',
    ];
    return keys.filter((key) => key !== false);
}
/** An order names each page of the lesson once, and no page that the lesson does not have. QUIZ-725. */
function orderProblems(lesson) {
    if (!lesson.order)
        return [];
    const keys = stepKeysOf(lesson);
    return [
        ...lesson.order.filter(key => !keys.includes(key)).map(key => `${lesson.id}: order names ${key}, which the lesson does not have`),
        ...keys.filter(key => !lesson.order?.includes(key)).map(key => `${lesson.id}: order leaves out ${key}`),
        ...keys.filter(key => lesson.order.filter(named => named === key).length > 1).map(key => `${lesson.id}: order names ${key} twice`),
    ];
}
function stringsIn(value) {
    if (typeof value === 'string')
        return [value];
    if (value && typeof value === 'object')
        return Object.values(value).flatMap(stringsIn);
    return [];
}
function firstWords(paragraph) {
    return paragraph.split(/\s+/).slice(0, 6).join(' ');
}
function graphicsOf(lesson) {
    return [lesson.show.graphic, ...lesson.evidence.flatMap(e => (e.graphic ? [e.graphic] : []))];
}
/** Every rule of the lesson design, as one message per breach. Empty means valid. */
function lessonProblems(lessons, citations, groups = groups_js_1.lessonGroups) {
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
            ...graphicsOf(lesson).flatMap(g => (g.kind === 'table' ? g.claimIds ?? [] : [])),
            ...(lesson.myth ? [lesson.myth.claimId] : []),
            ...(lesson.game ? [lesson.game.claimId] : []),
            ...(lesson.gapGuesser?.rounds ?? []).map(round => round.claimId),
            ...(lesson.detective?.clues ?? []).flatMap(clue => (clue.claimId ? [clue.claimId] : [])),
            ...(lesson.shipIt?.options ?? []).flatMap(option => (option.claimId ? [option.claimId] : [])),
            ...(lesson.evidenceBadges ?? []).map(badge => badge.claimId),
            ...(lesson.findings ?? []).map(finding => finding.claimId),
            ...(lesson.apply ?? []).flatMap(step => (step.claimId ? [step.claimId] : [])),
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
        if (lesson.game)
            problems.push(...gameProblems(id, lesson.game, byId.get(lesson.game.claimId)?.claim));
        if (lesson.gapGuesser)
            problems.push(...gapGuesserProblems(id, lesson.gapGuesser, byId));
        const detective = lesson.detective;
        if (detective && !detective.suspects[detective.culprit])
            problems.push(`${id}: detective culprit ${detective.culprit} is not a suspect`);
        const answers = lesson.shipIt?.options.filter(option => !option.claimId).length;
        if (answers !== undefined && answers !== 1)
            problems.push(`${id}: ship it has ${answers} options with no claim, not 1`);
        // Badges stand in for the evidence paragraphs, so a lesson has one or the other. QUIZ-602.
        if (lesson.evidenceBadges) {
            if (lesson.evidence.length > 0)
                problems.push(`${id}: has both evidence badges and evidence paragraphs`);
            for (const { label } of lesson.evidenceBadges) {
                const words = (0, lesson_text_js_1.wordCount)([label]);
                if (words > MAX_BADGE_WORDS)
                    problems.push(`${id}: badge label "${firstWords(label)}" has ${words} words`);
            }
        }
        // One claim for each table row. QUIZ-729.
        for (const graphic of graphicsOf(lesson)) {
            if (graphic.kind !== 'table' || !graphic.claimIds)
                continue;
            if (graphic.claimIds.length !== graphic.rows.length)
                problems.push(`${id}: table has ${graphic.claimIds.length} row claims for ${graphic.rows.length} rows`);
        }
        for (const graphic of graphicsOf(lesson)) {
            if (graphic.kind !== 'lineup')
                continue;
            for (const card of graphic.cards) {
                if (!graphic.bins[card.bin])
                    problems.push(`${id}: lineup card "${card.label}" names bin ${card.bin}, which does not exist`);
            }
            graphic.bins.forEach((bin, index) => {
                if (!graphic.cards.some(card => card.bin === index))
                    problems.push(`${id}: lineup bin "${bin}" has no card`);
            });
        }
        const lessonStrings = stringsIn(lesson);
        for (const stem of stems) {
            if (lessonStrings.some(s => s.includes(stem))) {
                problems.push(`${id}: text contains the question stem "${stem}"`);
            }
        }
        // Every lesson is a game lesson. QUIZ-607, QUIZ-620.
        problems.push(...gameLessonProblems(lesson));
        problems.push(...orderProblems(lesson));
        const words = (0, lesson_text_js_1.lessonWordCount)(lesson);
        if (words > MAX_WORDS) {
            problems.push(`${id}: ${words} words, over ${MAX_WORDS}`);
        }
        if (Boolean(lesson.apply) !== (lesson.applyIntro !== undefined))
            problems.push(`${id}: needs both or neither of apply and applyIntro`);
        if (Boolean(lesson.close) === Boolean(lesson.bossFight))
            problems.push(`${id}: needs exactly one of close and bossFight`);
        const seeLessonId = lesson.bossFight?.seeLessonId;
        if (seeLessonId && !lessons.some(other => other.id === seeLessonId))
            problems.push(`${id}: unknown lesson ${seeLessonId}`);
        for (const paragraph of (0, lesson_text_js_1.paragraphsOf)(lesson)) {
            const sentences = (0, lesson_text_js_1.sentenceCount)(paragraph);
            if (sentences < MIN_SENTENCES || sentences > MAX_SENTENCES) {
                problems.push(`${id}: ${sentences} sentences, outside ${MIN_SENTENCES} to ${MAX_SENTENCES}, in "${firstWords(paragraph)}"`);
            }
        }
        for (const step of lesson.apply ?? []) {
            const sentences = (0, lesson_text_js_1.sentenceCount)(step.text);
            if (sentences !== 1)
                problems.push(`${id}: apply step "${firstWords(step.text)}" has ${sentences} sentences`);
            const headlineWords = (0, lesson_text_js_1.wordCount)([step.headline ?? '']);
            if (headlineWords > MAX_HEADLINE_WORDS) {
                problems.push(`${id}: headline "${firstWords(step.headline ?? '')}" has ${headlineWords} words`);
            }
        }
        if (lesson.findings)
            problems.push(...findingProblems(lesson));
        // One statement for each why paragraph, short enough to judge at a glance. QUIZ-599.
        if (lesson.truthCheck) {
            if (lesson.truthCheck.length !== lesson.why.length) {
                problems.push(`${id}: ${lesson.truthCheck.length} truth check statements for ${lesson.why.length} why paragraphs`);
            }
            for (const { statement } of lesson.truthCheck) {
                const words = (0, lesson_text_js_1.wordCount)([statement]);
                if (words > MAX_STATEMENT_WORDS)
                    problems.push(`${id}: statement "${firstWords(statement)}" has ${words} words`);
            }
        }
        for (const claimId of lesson.claimIds) {
            if (byId.get(claimId)?.area !== lesson.area)
                continue;
            const other = lessons.slice(0, index).find(o => o.area === lesson.area && o.claimIds.includes(claimId));
            if (other)
                problems.push(`${id}: claim ${claimId} is also in ${other.id}`);
        }
    });
    return [...problems, ...groupProblems(lessons, groups)];
}
/** A lesson has findings or the why paragraphs with their check and badges. Each finding keeps the limits of those. QUIZ-726. */
function findingProblems(lesson) {
    const { id } = lesson;
    const findings = lesson.findings ?? [];
    const statementWords = findings.map(({ check }) => [check.statement, (0, lesson_text_js_1.wordCount)([check.statement])]);
    const badgeWords = findings.map(({ badge }) => [badge, (0, lesson_text_js_1.wordCount)([badge])]);
    return [
        ...(lesson.why.length || lesson.truthCheck || lesson.evidenceBadges ? [`${id}: has both findings and why, truth check or evidence badges`] : []),
        ...(findings.some(finding => finding.withMyth) && !lesson.myth ? [`${id}: a finding shows a myth that the lesson does not have`] : []),
        ...statementWords.filter(([, words]) => words > MAX_STATEMENT_WORDS).map(([text, words]) => `${id}: statement "${firstWords(text)}" has ${words} words`),
        ...badgeWords.filter(([, words]) => words > MAX_BADGE_WORDS).map(([text, words]) => `${id}: badge label "${firstWords(text)}" has ${words} words`),
        // An aside counts toward the word limit, and it is short: at most as many sentences as a paragraph. QUIZ-730.
        ...(0, lesson_text_js_1.asidesOf)(lesson).filter(text => (0, lesson_text_js_1.sentenceCount)(text) > MAX_SENTENCES)
            .map(text => `${id}: aside "${firstWords(text)}" has ${(0, lesson_text_js_1.sentenceCount)(text)} sentences, over ${MAX_SENTENCES}`),
    ];
}
/** Three rounds, no tie, and a value that is not illustrative is in the claim text, as a bars value is. QUIZ-595. */
function gameProblems(id, game, claimText) {
    const problems = [];
    if (game.rounds.length !== GAME_ROUNDS)
        problems.push(`${id}: game has ${game.rounds.length} rounds, not ${GAME_ROUNDS}`);
    game.rounds.forEach((round, index) => {
        const [a, b] = round.options;
        if (a.value === b.value)
            problems.push(`${id}: game round ${index + 1} is a tie`);
        if (game.illustrative || claimText === undefined)
            return;
        for (const option of round.options) {
            if (!claimText.includes(String(option.value))) {
                problems.push(`${id}: game value ${option.value} is not in the text of ${game.claimId}`);
            }
        }
    });
    return problems;
}
/** An answer that is a range inside the slider, with each end in the claim text. QUIZ-604. */
function gapGuesserProblems(id, guesser, byId) {
    return guesser.rounds.flatMap((round, index) => {
        const name = `${id}: gap guesser round ${index + 1}`;
        const text = byId.get(round.claimId)?.claim;
        return [
            ...(round.low > round.high ? [`${name} has a low above its high`] : []),
            ...(round.low < round.min || round.high > round.max ? [`${name} has an answer outside the slider`] : []),
            ...[...new Set([round.low, round.high])]
                .filter(value => text !== undefined && !text.includes(String(value)))
                .map(value => `${name}: value ${value} is not in the text of ${round.claimId}`),
        ];
    });
}
/**
 * A new lesson is in the build order, and a listed lesson is not, so the list only shrinks. The build runs this
 * beside `lessonProblems`, whose tests build lessons in the old format. QUIZ-732.
 */
function oldFormatProblems(lessons, oldIds = old_format_lessons_js_1.OLD_FORMAT_LESSON_IDS) {
    return lessons.flatMap(lesson => {
        const byBuild = Boolean(lesson.findings && lesson.order);
        if (oldIds.includes(lesson.id))
            return byBuild ? [`${lesson.id}: is in the build order, so delete it from OLD_FORMAT_LESSON_IDS`] : [];
        return byBuild ? [] : [`${lesson.id}: not in the build order. See "Write every lesson in the build order" in writing-a-lesson`];
    });
}
/** A lesson of a grouped area sits in exactly one group, and a group names only lessons of its area. QUIZ-584. */
function groupProblems(lessons, groups) {
    return Object.entries(groups).flatMap(([area, areaGroups]) => {
        const placed = areaGroups.flatMap(group => group.lessonIds);
        const ofArea = lessons.filter(lesson => lesson.area === area).map(lesson => lesson.id);
        if (ofArea.length === 0)
            return [];
        return [
            ...ofArea.filter(id => !placed.includes(id)).map(id => `${id}: in no ${area} group`),
            ...ofArea.filter(id => placed.filter(p => p === id).length > 1).map(id => `${id}: in two ${area} groups`),
            ...placed.filter(id => !ofArea.includes(id)).map(id => `${area} groups: unknown lesson ${id}`),
        ];
    });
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
