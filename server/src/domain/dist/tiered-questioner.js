"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TieredQuestioner = void 0;
const question_js_1 = require("./question.js");
const practice_citations_js_1 = require("./generated/practice-citations.js");
class TieredQuestioner {
    easy = [];
    medium = [];
    hard = [];
    extreme = [];
    currentQuestionIdxOrdering = 0;
    // QUIZ-079. Questions this player got wrong before, drawn ahead of the
    // random pick when the tier holding them comes up. An array rather than a
    // Set because a session snapshot travels as JSON, where a Set encodes as
    // nothing at all and an array of questions travels as their keys.
    prioritised = [];
    currentQuestion;
    currentQuestionDifficulty = 'easy';
    // QUIZ-145. False is the adaptive draw this class has always done. True
    // draws a tier at random and never moves it. Adaptive is the default, so a
    // caller that says nothing keeps the behaviour it had.
    randomDraw = false;
    categoryLabels;
    totalQuestionsNeeded = 10;
    // Original answer positions that reach the player: a, b, c, e. Position 2
    // (c) is the correct answer. Slots 3 and 5 are empty in a tiered bank.
    static DISPLAYED_ANSWER_INDEXES = [0, 1, 2, 4];
    // Every ordering of the four displayed answers, so c lands in each slot equally often.
    randIdx = [
        [0, 1, 2, 4],
        [0, 1, 4, 2],
        [0, 2, 1, 4],
        [0, 2, 4, 1],
        [0, 4, 1, 2],
        [0, 4, 2, 1],
        [1, 0, 2, 4],
        [1, 0, 4, 2],
        [1, 2, 0, 4],
        [1, 2, 4, 0],
        [1, 4, 0, 2],
        [1, 4, 2, 0],
        [2, 0, 1, 4],
        [2, 0, 4, 1],
        [2, 1, 0, 4],
        [2, 1, 4, 0],
        [2, 4, 0, 1],
        [2, 4, 1, 0],
        [4, 0, 1, 2],
        [4, 0, 2, 1],
        [4, 1, 0, 2],
        [4, 1, 2, 0],
        [4, 2, 0, 1],
        [4, 2, 1, 0]
    ];
    constructor(easyRaw, mediumRaw, hardRaw, extremeRaw, categoryLabels) {
        this.categoryLabels = categoryLabels;
        // Every tier loads whole. Tiers are drawn from independently and a
        // sitting asks 10 questions, so an uneven bank costs nothing; the
        // previous Math.min across all four truncated every tier to the
        // smallest, which hid 349 of dev_questions' 552 from every player.
        this.easy = this.loadQuestions(easyRaw, 100);
        this.medium = this.loadQuestions(mediumRaw, 200);
        this.hard = this.loadQuestions(hardRaw, 300);
        this.extreme = this.loadQuestions(extremeRaw, 400);
    }
    loadQuestions(rawList, defaultMmr) {
        return rawList.map(raw => new question_js_1.Question(raw.question, 
        // Slots 3 and 5 stay empty. Question holds a six-tuple because the
        // Likert questioners fill all six; a tiered bank offers four.
        [raw.a, raw.b, raw.c, '', raw.e, ''], raw.mmr ?? defaultMmr, raw.tags ?? [], raw.explanation ?? '', 
        // Keyed by stem, since a bank array carries no file identity here.
        // scripts/generate-citations.mjs fails the build if a ledger
        // reference stops resolving, so a miss here means "not researched",
        // never "stem was reworded".
        practice_citations_js_1.citationsByStem[raw.question] ?? [], raw.setup ?? ''));
    }
    displayQuestionAndAnswers() {
        this.currentQuestionIdxOrdering = Math.floor(Math.random() * this.randIdx.length);
        const arr = this.poolToDrawFrom();
        if (arr.length === 0)
            return ['', '', '', '', '', '', ''];
        // A requeued question is asked before the tier's unseen ones, so it is
        // a second attempt at something explained rather than a lottery.
        const requeuedIdx = arr.findIndex(question => this.prioritised.includes(question));
        const questionIdx = requeuedIdx >= 0 ? requeuedIdx : Math.floor(Math.random() * arr.length);
        this.currentQuestion = arr[questionIdx];
        arr.splice(questionIdx, 1);
        const idxs = this.randIdx[this.currentQuestionIdxOrdering];
        const q = this.currentQuestion;
        return [
            q.message(),
            q.answer(idxs[0]),
            q.answer(idxs[1]),
            q.answer(idxs[2]),
            q.answer(idxs[3]),
            '',
            ''
        ];
    }
    /**
     * Draws at random difficulty instead of adapting. QUIZ-145.
     *
     * A test measures a player and has to converge, so it climbs. A bank is the
     * thing a player works through, and the climb hides the extreme tier from
     * anyone who never strings two correct answers together. Both draws stay
     * available; this is the opt-in.
     */
    drawAtRandom() {
        this.randomDraw = true;
    }
    /**
     * False once the draw is random. QUIZ-145.
     *
     * A random draw's category is where the dice landed, not where the player
     * reached, so storing it as a tier would file noise and QUIZ-123 would rank
     * a cohort against it.
     */
    adapts() {
        return !this.randomDraw;
    }
    /**
     * The tier this question comes from: the player's own, or the nearest one
     * that still holds a question. Under the random draw, any stocked tier.
     *
     * A tier can empty inside one sitting, and QUIZ-074 lets a returning player
     * arrive with it already empty. Without the walk, the pool answers a tuple
     * of empty strings and the player is shown a blank question. The difficulty
     * moves with the draw, so the category and the statistics say where the
     * question actually came from.
     */
    poolToDrawFrom() {
        const tiers = [
            ['easy', this.easy],
            ['medium', this.medium],
            ['hard', this.hard],
            ['extreme', this.extreme],
        ];
        if (this.randomDraw)
            return this.randomPool(tiers);
        const start = tiers.findIndex(([tier]) => tier === this.currentQuestionDifficulty);
        const byDistance = [...tiers].sort((left, right) => Math.abs(tiers.indexOf(left) - start) - Math.abs(tiers.indexOf(right) - start));
        const found = byDistance.find(([, questions]) => questions.length > 0);
        if (!found)
            return [];
        this.currentQuestionDifficulty = found[0];
        return found[1];
    }
    /**
     * One of the stocked tiers, chosen uniformly. QUIZ-145.
     *
     * Empty tiers are dropped before the draw rather than retried, so a bank
     * with three questions left in one tier still answers a question instead of
     * a blank one three times out of four.
     */
    randomPool(tiers) {
        const stocked = tiers.filter(([, questions]) => questions.length > 0);
        if (stocked.length === 0)
            return [];
        const [tier, questions] = stocked[Math.floor(Math.random() * stocked.length)];
        this.currentQuestionDifficulty = tier;
        return questions;
    }
    /**
     * Starts this sitting at the tier a returning player reached. QUIZ-075.
     *
     * `onAnswerResult` already climbs and drops; only the memory was missing,
     * so this stores its result rather than re-tuning it. A new player is
     * never told a tier and starts at easy.
     */
    resumeAt(tier) {
        this.currentQuestionDifficulty = tier;
    }
    /**
     * The questions to ask before the unseen ones. QUIZ-079.
     *
     * They stay in the tier they came from, so the category and the statistics
     * still say where a question belongs, and a player who has not climbed to
     * that tier does not meet it early.
     */
    prioritise(questions) {
        this.prioritised = [...questions];
    }
    displayCategory() {
        return this.categoryLabels[this.currentQuestionDifficulty];
    }
    getCurrentCategory() {
        return this.currentQuestionDifficulty;
    }
    getAnswerCount() {
        return TieredQuestioner.DISPLAYED_ANSWER_INDEXES.length;
    }
    onAnswerResult(consecutiveCorrect, consecutiveWrong) {
        // QUIZ-145. A random draw picks its own tier every question, so there
        // is nothing here to move and nothing to reset.
        if (this.randomDraw)
            return { resetCorrect: false, resetWrong: false };
        let resetCorrect = false;
        let resetWrong = false;
        if (consecutiveCorrect >= 2) {
            if (this.currentQuestionDifficulty === 'easy')
                this.currentQuestionDifficulty = 'medium';
            else if (this.currentQuestionDifficulty === 'medium')
                this.currentQuestionDifficulty = 'hard';
            else if (this.currentQuestionDifficulty === 'hard')
                this.currentQuestionDifficulty = 'extreme';
            resetCorrect = true;
        }
        else if (consecutiveWrong >= 3) {
            if (this.currentQuestionDifficulty === 'extreme')
                this.currentQuestionDifficulty = 'hard';
            else if (this.currentQuestionDifficulty === 'hard')
                this.currentQuestionDifficulty = 'medium';
            else if (this.currentQuestionDifficulty === 'medium')
                this.currentQuestionDifficulty = 'easy';
            resetWrong = true;
        }
        return { resetCorrect, resetWrong };
    }
    answer(guess) {
        const guessedOriginalIndex = this.randIdx[this.currentQuestionIdxOrdering][guess];
        const isCorrect = guessedOriginalIndex === 2;
        return { isCorrect, partialCredit: isCorrect ? 1.0 : 0 };
    }
    getCurrentQuestionMmr() { return this.currentQuestion?.mmr?.() ?? 100; }
    getCurrentQuestionTags() { return this.currentQuestion?.tags?.() ?? []; }
    getCurrentQuestion() { return this.currentQuestion; }
    getCurrentAnswerOrdering() { return this.randIdx[this.currentQuestionIdxOrdering]; }
    getPersonalityType() { return null; }
    getPersonalityScores() { return null; }
}
exports.TieredQuestioner = TieredQuestioner;
