"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Game = void 0;
const turn_js_1 = require("./turn.js");
const questioner_js_1 = require("./questioner.js");
const displayMessages_js_1 = require("./displayMessages.js");
/**
 * Responsibility: Keeps track of the current game state
 */
class Game {
    turn = new turn_js_1.Turn();
    questioner = new questioner_js_1.Questioner();
    console;
    _displayMessages;
    currentQuestionDifficulty = 'easy';
    penaltyBoxEnabled;
    constructor(consoleWrapper = console, displayMessages = new displayMessages_js_1.DisplayMessages(), enablePenaltyBox = true) {
        this.console = consoleWrapper;
        this._displayMessages = displayMessages;
        this.penaltyBoxEnabled = enablePenaltyBox;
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
        // Deduct penalty MMR (25% of what they would have earned)
        currentPlayer.deductPenalty(this.currentQuestionDifficulty);
        this.console.log(this._displayMessages.displayPenaltyMessage(currentPlayer.name, currentPlayer.mmr, this.currentQuestionDifficulty));
        if (!this.penaltyBoxEnabled) {
            return;
        }
        // it seems confusing to make this a method on Player class?
        currentPlayer.inPenaltyBox = true;
        this.console.log(this._displayMessages.displayPutPlayerInBox(currentPlayer.name));
    }
    correctAnswer() {
        this.console.log("Answer was correct!!!!");
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return;
        }
        currentPlayer.addCorrectAnswer(this.currentQuestionDifficulty);
        this.console.log(this._displayMessages.displayRewardPlayer(currentPlayer.name, currentPlayer.correctAnswers, currentPlayer.mmr));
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
        const question = this.questioner.displayQuestionAndAnswers(playerBoardPosition, Math.floor(fourChoices)) || [];
        const isPenaltyBox = this.isInPenaltyBox();
        this.console.log(category);
        this.console.log(question?.[0] || '');
        return [category, question, isPenaltyBox]; // has to be moved
    }
    isInPenaltyBox() {
        if (!this.penaltyBoxEnabled) {
            return false;
        }
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        return currentPlayer?.inPenaltyBox || false;
    }
    attemptPenaltyBoxEscape(roll) {
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return false;
        }
        this.console.log(this._displayMessages.displayBeginTurn(currentPlayer.name));
        if (!this.penaltyBoxEnabled) {
            this.turn.rotatePlayer();
            return false;
        }
        const startedInPenaltyBox = currentPlayer.inPenaltyBox;
        if (startedInPenaltyBox) {
            currentPlayer.attemptEscapePenaltyBox(roll);
            this.console.log(this._displayMessages.displayPenaltyBoxMessage(currentPlayer.name, currentPlayer.inPenaltyBox));
            this.turn.rotatePlayer();
            return true;
        }
        this.turn.rotatePlayer();
        return false;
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
}
exports.Game = Game;
