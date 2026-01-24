"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Player = void 0;
/**
 * The current Player, able to move itself on the board (? should it be able to?) and determine if he's won
 */
class Player {
    name;
    mmr = 0;
    correctAnswers = 0;
    place = 0;
    inPenaltyBox = false;
    constructor(name) {
        this.name = name;
    }
    attemptEscapePenaltyBox(roll) {
        if (this.inPenaltyBox) {
            this.inPenaltyBox = roll % 2 === 1;
        }
    }
    movePlayer(roll) {
        this.place = this.place + roll;
        if (this.place > 12) {
            this.place = this.place - 12;
        }
    }
    hasPlayerWon() {
        return this.correctAnswers >= 10;
    }
    addCorrectAnswer(difficulty = 'easy') {
        this.correctAnswers++;
        // Award MMR based on difficulty
        // Easy: 10 MMR, Medium: 20 MMR, Hard: 30 MMR, Extreme: 40 MMR
        if (difficulty === 'easy') {
            this.mmr += 10;
        }
        else if (difficulty === 'medium') {
            this.mmr += 20;
        }
        else if (difficulty === 'hard') {
            this.mmr += 30;
        }
        else if (difficulty === 'extreme') {
            this.mmr += 40;
        }
    }
    deductPenalty(difficulty = 'easy') {
        // Deduct 25% (1/4) of what they would have earned
        // Easy: -2.5 MMR, Medium: -5 MMR, Hard: -7.5 MMR, Extreme: -10 MMR
        if (difficulty === 'easy') {
            this.mmr -= 2.5;
        }
        else if (difficulty === 'medium') {
            this.mmr -= 5;
        }
        else if (difficulty === 'hard') {
            this.mmr -= 7.5;
        }
        else if (difficulty === 'extreme') {
            this.mmr -= 10;
        }
    }
}
exports.Player = Player;
