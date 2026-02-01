"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Player = void 0;
/**
 * The current Player, able to move itself on the board (? should it be able to?) and determine if he's won
 */
class Player {
    name;
    mmr = 2000; // Start at 2000 MMR (standard starting MMR)
    correctAnswers = 0;
    totalQuestionsAnswered = 0;
    place = 0;
    consecutiveCorrect = 0;
    consecutiveWrong = 0;
    constructor(name) {
        this.name = name;
    }
    movePlayer(roll) {
        this.place = this.place + roll;
        if (this.place > 12) {
            this.place = this.place - 12;
        }
    }
    hasPlayerWon(totalQuestionsNeeded = 10) {
        return this.totalQuestionsAnswered >= totalQuestionsNeeded;
    }
    addCorrectAnswer(questionMmr) {
        this.correctAnswers++;
        this.totalQuestionsAnswered++;
        this.consecutiveCorrect++;
        this.consecutiveWrong = 0; // Reset wrong streak
        // Award MMR based on the question's specific MMR value
        this.mmr += questionMmr;
    }
    deductPenalty(questionMmr) {
        this.totalQuestionsAnswered++;
        this.consecutiveWrong++;
        this.consecutiveCorrect = 0; // Reset correct streak
        // Deduct 50% (1/2) of what they would have earned
        this.mmr -= questionMmr / 2;
    }
    addPartialCredit(partialMmr) {
        this.totalQuestionsAnswered++;
        // Don't increment correctAnswers for partial credit
        // MMR is already calculated as partial
        this.mmr += partialMmr;
    }
}
exports.Player = Player;
