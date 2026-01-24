"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DisplayMessages = void 0;
/**
 * Responsibility: Given domain information, turns these into display information
 */
class DisplayMessages {
    displayPlayerLocation(playerName, playerPlace) {
        return playerName + "'s new location is " + playerPlace;
    }
    displayRewardPlayer(playerName, correctAnswers, mmr) {
        return playerName + " now has " + correctAnswers + " correct answers (MMR: " + mmr + ")";
    }
    displayPenaltyMessage(playerName, mmr, difficulty) {
        const penaltyAmount = difficulty === 'easy' ? 2.5 : difficulty === 'medium' ? 5 : difficulty === 'hard' ? 7.5 : 10;
        return playerName + " lost " + penaltyAmount + " MMR (Current MMR: " + mmr + ")";
    }
    displayBeginTurn(playerName) {
        return playerName + " is the current player";
    }
    displayRollPlayerMessage(roll) {
        return "They have rolled a " + roll;
    }
    displayPlayerNumber(playerNumber) {
        return "They are player number " + playerNumber;
    }
}
exports.DisplayMessages = DisplayMessages;
