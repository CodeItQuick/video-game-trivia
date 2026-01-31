"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Game = void 0;
const turn_1 = require("./turn");
const questioner_1 = require("./questioner");
const displayMessages_1 = require("./displayMessages");
const statistics_1 = require("./statistics");
/**
 * Responsibility: Keeps track of the current game state
 */
class Game {
    turn = new turn_1.Turn();
    questioner = new questioner_1.Questioner();
    statistics = new statistics_1.Statistics();
    console;
    _displayMessages;
    currentQuestionDifficulty = 'easy';
    currentQuestionMmr = 100;
    constructor(consoleWrapper = console, displayMessages = new displayMessages_1.DisplayMessages()) {
        this.console = consoleWrapper;
        this._displayMessages = displayMessages;
    }
    add(name) {
        this.turn.addPlayer(name);
        this.console.log(name + " was added");
        this.console.log(this._displayMessages.displayPlayerNumber(this.turn.numberOfPlayers()));
    }
    movePlayer(roll) {
        this.console.log(this._displayMessages.displayRollPlayerMessage(roll));
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return;
        }
        currentPlayer?.movePlayer(roll);
        this.console.log(this._displayMessages.displayPlayerLocation(currentPlayer.name, currentPlayer.place));
    }
    answerQuestion(guess) {
        return this.questioner.answer(guess);
    }
    wrongAnswer() {
        this.console.log('Question was incorrectly answered');
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return;
        }
        const mmrBefore = currentPlayer.mmr;
        // Deduct penalty MMR (50% of what they would have earned)
        currentPlayer.deductPenalty(this.currentQuestionMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;
        // Record statistics
        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            this.statistics.recordAttempt(currentQuestion.message(), this.currentQuestionDifficulty, currentQuestion.tags(), false, mmrChange);
        }
        this.console.log(this._displayMessages.displayPenaltyMessage(currentPlayer.name, currentPlayer.mmr, this.currentQuestionDifficulty));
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
        // Record statistics
        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            this.statistics.recordAttempt(currentQuestion.message(), this.currentQuestionDifficulty, currentQuestion.tags(), true, mmrChange);
        }
        this.console.log(this._displayMessages.displayRewardPlayer(currentPlayer.name, currentPlayer.correctAnswers, currentPlayer.totalQuestionsAnswered, currentPlayer.mmr));
    }
    askQuestion() {
        let currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return ['', [], false];
        }
        const playerBoardPosition = currentPlayer.place;
        // Set current question difficulty based on board position
        if (playerBoardPosition % 4 === 0) {
            this.currentQuestionDifficulty = 'easy';
        }
        else if (playerBoardPosition % 4 === 1) {
            this.currentQuestionDifficulty = 'medium';
        }
        else if (playerBoardPosition % 4 === 2) {
            this.currentQuestionDifficulty = 'hard';
        }
        else if (playerBoardPosition % 4 === 3) {
            this.currentQuestionDifficulty = 'extreme';
        }
        const category = this.questioner.displayCategory(playerBoardPosition);
        let fourChoices = Math.floor(Math.random() * 24);
        const question = this.questioner.displayQuestionAndAnswers(playerBoardPosition, fourChoices) || [];
        // Get the current question's MMR
        this.currentQuestionMmr = this.questioner.getCurrentQuestionMmr();
        this.console.log(category);
        this.console.log(question?.[0] || '');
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
        return currentPlayer.hasPlayerWon();
    }
    currentPlayer() {
        return this.turn.retrieveCurrentPlayer();
    }
    getStatistics() {
        return this.statistics;
    }
}
exports.Game = Game;
