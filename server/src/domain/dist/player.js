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
    totalQuestionsAnswered = 0;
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
        return this.totalQuestionsAnswered >= 10;
    }
    addCorrectAnswer(questionMmr) {
        this.correctAnswers++;
        this.totalQuestionsAnswered++;
        // Award MMR based on the question's specific MMR value
        this.mmr += questionMmr;
    }
    deductPenalty(questionMmr) {
        this.totalQuestionsAnswered++;
        // Deduct 50% (1/2) of what they would have earned
        this.mmr -= questionMmr / 2;
    }
}
exports.Player = Player;
