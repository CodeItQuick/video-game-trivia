"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Game = void 0;
const turn_js_1 = require("./turn.js");
const displayMessages_js_1 = require("./displayMessages.js");
const statistics_js_1 = require("./statistics.js");
/**
 * Responsibility: Keeps track of the current game state
 */
class Game {
    turn = new turn_js_1.Turn();
    questioner;
    statistics = new statistics_js_1.Statistics();
    totalQuestionsNeeded;
    console;
    _displayMessages;
    currentQuestionMmr = 100;
    lastQuestionText = '';
    lastQuestionAnswers = [];
    lastCorrectAnswerIndex = -1;
    lastAnswerOrdering = [];
    lastQuestionExplanation = '';
    lastQuestionCitations = [];
    lastQuestionSetup = '';
    constructor(questioner, consoleWrapper = console, displayMessages = new displayMessages_js_1.DisplayMessages()) {
        this.questioner = questioner;
        this.console = consoleWrapper;
        this._displayMessages = displayMessages;
        this.totalQuestionsNeeded = questioner.totalQuestionsNeeded;
    }
    add(name) {
        this.turn.addPlayer(name);
        this.console.log(name + " was added");
        this.console.log(this._displayMessages.displayPlayerNumber(this.turn.numberOfPlayers()));
    }
    answerQuestion(guess) {
        return this.questioner.answer(guess);
    }
    wrongAnswer() {
        this.console.log('Question was incorrectly answered');
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined)
            return;
        const mmrBefore = currentPlayer.mmr;
        currentPlayer.deductPenalty(this.currentQuestionMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;
        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            this.statistics.recordAttempt(currentQuestion.message(), this.questioner.getCurrentCategory(), currentQuestion.tags(), false, mmrChange);
        }
        this.console.log(this._displayMessages.displayPenaltyMessage(currentPlayer.name, currentPlayer.mmr, this.questioner.getCurrentCategory()));
        const r = this.questioner.onAnswerResult(currentPlayer.consecutiveCorrect, currentPlayer.consecutiveWrong);
        if (r.resetCorrect)
            currentPlayer.consecutiveCorrect = 0;
        if (r.resetWrong)
            currentPlayer.consecutiveWrong = 0;
    }
    partialCreditAnswer(creditPercentage) {
        this.console.log('Question was partially answered correctly');
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined)
            return;
        currentPlayer.consecutiveCorrect++;
        currentPlayer.consecutiveWrong = 0;
        const mmrBefore = currentPlayer.mmr;
        const partialMmr = Math.round(this.currentQuestionMmr * creditPercentage);
        currentPlayer.addPartialCredit(partialMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;
        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            this.statistics.recordAttempt(currentQuestion.message(), this.questioner.getCurrentCategory(), currentQuestion.tags(), true, mmrChange);
        }
        this.console.log(`${currentPlayer.name} earned ${partialMmr} MMR (${creditPercentage * 100}% credit). Total MMR: ${currentPlayer.mmr}`);
        const r = this.questioner.onAnswerResult(currentPlayer.consecutiveCorrect, currentPlayer.consecutiveWrong);
        if (r.resetCorrect)
            currentPlayer.consecutiveCorrect = 0;
        if (r.resetWrong)
            currentPlayer.consecutiveWrong = 0;
    }
    correctAnswer() {
        this.console.log("Answer was correct!!!!");
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined)
            return;
        const mmrBefore = currentPlayer.mmr;
        currentPlayer.addCorrectAnswer(this.currentQuestionMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;
        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            this.statistics.recordAttempt(currentQuestion.message(), this.questioner.getCurrentCategory(), currentQuestion.tags(), true, mmrChange);
        }
        this.console.log(this._displayMessages.displayRewardPlayer(currentPlayer.name, currentPlayer.correctAnswers, currentPlayer.totalQuestionsAnswered, currentPlayer.mmr));
        const r = this.questioner.onAnswerResult(currentPlayer.consecutiveCorrect, currentPlayer.consecutiveWrong);
        if (r.resetCorrect)
            currentPlayer.consecutiveCorrect = 0;
        if (r.resetWrong)
            currentPlayer.consecutiveWrong = 0;
    }
    askQuestion() {
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return ['', [], false];
        }
        // displayQuestionAndAnswers always answers a seven-slot tuple of
        // strings, empty ones included, so nothing here needs a fallback.
        const question = this.questioner.displayQuestionAndAnswers();
        const category = this.questioner.displayCategory();
        this.currentQuestionMmr = this.questioner.getCurrentQuestionMmr();
        this.lastQuestionText = question[0];
        this.lastQuestionAnswers = [question[1], question[2], question[3], question[4]];
        this.lastAnswerOrdering = this.questioner.getCurrentAnswerOrdering();
        this.lastCorrectAnswerIndex = this.lastAnswerOrdering.indexOf(2);
        this.lastQuestionExplanation = this.questioner.getCurrentQuestion()?.explanation() ?? '';
        this.lastQuestionCitations = this.questioner.getCurrentQuestion()?.citations() ?? [];
        this.lastQuestionSetup = this.questioner.getCurrentQuestion()?.setup() ?? '';
        this.console.log(category);
        this.console.log(question[0]);
        return [category, question, false];
    }
    // Code Smell: middleman - but moving it would be worse
    rotatePlayer() {
        this.turn.rotatePlayer();
    }
    // Code Smell: middleman - but moving it would be worse
    currentPlayerWon() {
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined)
            return false;
        return currentPlayer.hasPlayerWon(this.totalQuestionsNeeded);
    }
    currentPlayer() {
        return this.turn.retrieveCurrentPlayer();
    }
    getStatistics() {
        return this.statistics;
    }
    /** The tier or dimension the next question comes from. QUIZ-075 stores it. */
    getCurrentCategory() {
        return this.questioner.getCurrentCategory();
    }
    /**
     * Whether the category above is a tier the player climbed to. QUIZ-145.
     *
     * A questioner that draws at random says no, and QUIZ-075 stores nothing:
     * the category is where the dice landed. Anything that does not answer at
     * all adapts, which is what every questioner did before this.
     */
    adapts() {
        const questioner = this.questioner;
        return typeof questioner.adapts === 'function' ? questioner.adapts() : true;
    }
    getCurrentQuestionTags() {
        return this.questioner.getCurrentQuestionTags();
    }
    getCurrentQuestionSetup() {
        return this.questioner.getCurrentQuestion()?.setup() ?? '';
    }
    /** The question on the table, for a caller that needs the whole of it. */
    getCurrentQuestion() {
        return this.questioner.getCurrentQuestion();
    }
    getLastQuestionDetails() {
        return {
            questionText: this.lastQuestionText,
            answers: this.lastQuestionAnswers,
            correctAnswerIndex: this.lastCorrectAnswerIndex,
            explanation: this.lastQuestionExplanation,
            citations: this.lastQuestionCitations,
            setup: this.lastQuestionSetup
        };
    }
    getTotalQuestionsNeeded() {
        return this.totalQuestionsNeeded;
    }
    /**
     * The bank the question on the table came from, or null when the sitting
     * draws from one bank and the session already names it. QUIZ-133.
     *
     * Only the role-track sitting answers this, and it must: ten of its
     * questions come from ten different banks, and filing all ten under
     * `backend-developer` credits none of the branches the player just played.
     */
    getCurrentQuestionerType() {
        const questioner = this.questioner;
        return typeof questioner.currentQuestionerType === 'function'
            ? questioner.currentQuestionerType()
            : null;
    }
    getPersonalityType() {
        return this.questioner.getPersonalityType() ?? '';
    }
    getPersonalityScores() {
        return this.questioner.getPersonalityScores();
    }
}
exports.Game = Game;
