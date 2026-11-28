"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DisplayMessages = void 0;
const PENALTY_BY_DIFFICULTY = new Map([['easy', 25], ['medium', 50], ['hard', 75]]);
/**
Responsibility: Given domain information, turns these into display information
*/
class DisplayMessages {
    displayRewardPlayer(playerName, correctAnswers, totalAnswered, mmr) {
        return playerName + " now has " + correctAnswers + "/" + totalAnswered + " correct answers (MMR: " + mmr + ")";
    }
    displayPenaltyMessage(playerName, mmr, difficulty) {
        const penaltyAmount = PENALTY_BY_DIFFICULTY.get(difficulty) ?? 100;
        return playerName + " lost " + penaltyAmount + " MMR (Current MMR: " + mmr + ")";
    }
    displayPlayerNumber(playerNumber) {
        return "They are player number " + playerNumber;
    }
}
exports.DisplayMessages = DisplayMessages;
