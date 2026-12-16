"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Game = void 0;
const turn_js_1 = require("./turn.js");
const display_messages_js_1 = require("./display-messages.js");
const statistics_js_1 = require("./statistics.js");
/**
Responsibility: Keeps track of the current game state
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
    constructor(questioner, consoleWrapper = console, displayMessages = new display_messages_js_1.DisplayMessages()) {
        this.questioner = questioner;
        this.console = consoleWrapper;
        this._displayMessages = displayMessages;
        this.totalQuestionsNeeded = questioner.totalQuestionsNeeded;
    }
    add(name) {
        this.turn.addPlayer(name);
        const addedMessage = name + " was added";
        this.console.log(addedMessage);
        const playerCount = this.turn.numberOfPlayers();
        const playerNumberMessage = this._displayMessages.displayPlayerNumber(playerCount);
        this.console.log(playerNumberMessage);
    }
    answerQuestion(guess) {
        const answerResult = this.questioner.answer(guess);
        return answerResult;
    }
    wrongAnswer() {
        this.console.log('Question was incorrectly answered');
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return;
        }
        const mmrBefore = currentPlayer.mmr;
        currentPlayer.deductPenalty(this.currentQuestionMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;
        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            const questionText = currentQuestion.message();
            const questionCategory = this.questioner.getCurrentCategory();
            const questionTags = currentQuestion.tags();
            this.statistics.recordAttempt(questionText, questionCategory, questionTags, false, mmrChange, this.currentQuestionMmr);
        }
        const penaltyCategory = this.questioner.getCurrentCategory();
        const penaltyMessage = this._displayMessages.displayPenaltyMessage(currentPlayer.name, currentPlayer.mmr, penaltyCategory);
        this.console.log(penaltyMessage);
        const r = this.questioner.onAnswerResult(currentPlayer.consecutiveCorrect, currentPlayer.consecutiveWrong);
        if (r.resetCorrect) {
            currentPlayer.consecutiveCorrect = 0;
        }
        if (r.resetWrong) {
            currentPlayer.consecutiveWrong = 0;
        }
    }
    partialCreditAnswer(creditPercentage) {
        this.console.log('Question was partially answered correctly');
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return;
        }
        currentPlayer.consecutiveCorrect++;
        currentPlayer.consecutiveWrong = 0;
        const mmrBefore = currentPlayer.mmr;
        const unroundedPartialMmr = this.currentQuestionMmr * creditPercentage;
        const partialMmr = Math.round(unroundedPartialMmr);
        currentPlayer.addPartialCredit(partialMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;
        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            const questionText = currentQuestion.message();
            const questionCategory = this.questioner.getCurrentCategory();
            const questionTags = currentQuestion.tags();
            this.statistics.recordAttempt(questionText, questionCategory, questionTags, true, mmrChange, this.currentQuestionMmr);
        }
        const partialCreditMessage = `${currentPlayer.name} earned ${partialMmr} MMR (${creditPercentage * 100}% credit). Total MMR: ${currentPlayer.mmr}`;
        this.console.log(partialCreditMessage);
        const r = this.questioner.onAnswerResult(currentPlayer.consecutiveCorrect, currentPlayer.consecutiveWrong);
        if (r.resetCorrect) {
            currentPlayer.consecutiveCorrect = 0;
        }
        if (r.resetWrong) {
            currentPlayer.consecutiveWrong = 0;
        }
    }
    correctAnswer() {
        this.console.log("Answer was correct!!!!");
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return;
        }
        const mmrBefore = currentPlayer.mmr;
        currentPlayer.addCorrectAnswer(this.currentQuestionMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;
        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            const questionText = currentQuestion.message();
            const questionCategory = this.questioner.getCurrentCategory();
            const questionTags = currentQuestion.tags();
            this.statistics.recordAttempt(questionText, questionCategory, questionTags, true, mmrChange, this.currentQuestionMmr);
        }
        const rewardMessage = this._displayMessages.displayRewardPlayer(currentPlayer.name, currentPlayer.correctAnswers, currentPlayer.totalQuestionsAnswered, currentPlayer.mmr);
        this.console.log(rewardMessage);
        const r = this.questioner.onAnswerResult(currentPlayer.consecutiveCorrect, currentPlayer.consecutiveWrong);
        if (r.resetCorrect) {
            currentPlayer.consecutiveCorrect = 0;
        }
        if (r.resetWrong) {
            currentPlayer.consecutiveWrong = 0;
        }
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
        const currentQuestion = this.questioner.getCurrentQuestion();
        this.lastQuestionExplanation = currentQuestion?.explanation() ?? '';
        this.lastQuestionCitations = currentQuestion?.citations() ?? [];
        this.lastQuestionSetup = currentQuestion?.setup() ?? '';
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
        if (currentPlayer === undefined) {
            return false;
        }
        const hasWon = currentPlayer.hasPlayerWon(this.totalQuestionsNeeded);
        return hasWon;
    }
    currentPlayer() {
        const player = this.turn.retrieveCurrentPlayer();
        return player;
    }
    getStatistics() {
        return this.statistics;
    }
    /**
    The tier or dimension the next question comes from. QUIZ-075 stores it.
    */
    getCurrentCategory() {
        const category = this.questioner.getCurrentCategory();
        return category;
    }
    getCurrentQuestionTags() {
        const tags = this.questioner.getCurrentQuestionTags();
        return tags;
    }
    getCurrentQuestionSetup() {
        const currentQuestion = this.questioner.getCurrentQuestion();
        const setup = currentQuestion?.setup();
        return setup ?? '';
    }
    /**
    The question on the table, for a caller that needs the whole of it.
    */
    getCurrentQuestion() {
        const question = this.questioner.getCurrentQuestion();
        return question;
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
    The bank the question on the table came from, or undefined when the sitting
    draws from one bank and the session already names it. QUIZ-133.
    
    Only the role-track sitting answers this, and it must: ten of its
    questions come from ten different banks, and filing all ten under
    `backend-developer` credits none of the branches the player just played.
    */
    getCurrentQuestionerType() {
        const questioner = this.questioner;
        if (typeof questioner.currentQuestionerType !== 'function') {
            return undefined;
        }
        const questionerType = questioner.currentQuestionerType();
        return questionerType;
    }
    getPersonalityType() {
        const personalityType = this.questioner.getPersonalityType();
        return personalityType ?? '';
    }
    getPersonalityScores() {
        const personalityScores = this.questioner.getPersonalityScores();
        return personalityScores;
    }
}
exports.Game = Game;
