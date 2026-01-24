"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Player = void 0;
/**
 * The current Player, able to move itself on the board (? should it be able to?) and determine if he's won
 */
class Player {
    name;
    mmr = 2000; // Start at 2000 MMR (standard Dota 2 starting MMR)
    correctAnswers = 0;
    place = 0;
    constructor(name) {
        this.name = name;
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
        // Easy: 100 MMR, Medium: 200 MMR, Hard: 300 MMR, Extreme: 400 MMR
        if (difficulty === 'easy') {
            this.mmr += 100;
        }
        else if (difficulty === 'medium') {
            this.mmr += 200;
        }
        else if (difficulty === 'hard') {
            this.mmr += 300;
        }
        else if (difficulty === 'extreme') {
            this.mmr += 400;
        }
    }
    deductPenalty(difficulty = 'easy') {
        // Deduct 25% (1/4) of what they would have earned
        // Easy: -25 MMR, Medium: -50 MMR, Hard: -75 MMR, Extreme: -100 MMR
        if (difficulty === 'easy') {
            this.mmr -= 25;
        }
        else if (difficulty === 'medium') {
            this.mmr -= 50;
        }
        else if (difficulty === 'hard') {
            this.mmr -= 75;
        }
        else if (difficulty === 'extreme') {
            this.mmr -= 100;
        }
    }
}
exports.Player = Player;
