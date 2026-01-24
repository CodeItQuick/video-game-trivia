/**
 * Responsibility: Given domain information, turns these into display information
 */
export class DisplayMessages {

    public displayPlayerLocation(playerName: string, playerPlace: number) {
        return playerName + "'s new location is " + playerPlace;
    }


    public displayRewardPlayer(playerName: string, correctAnswers: number, mmr: number) {
        return playerName + " now has " + correctAnswers + " correct answers (MMR: " + mmr + ")";
    }

    public displayPenaltyMessage(playerName: string, mmr: number, difficulty: string) {
        const penaltyAmount = difficulty === 'easy' ? 2.5 : difficulty === 'medium' ? 5 : difficulty === 'hard' ? 7.5 : 10;
        return playerName + " lost " + penaltyAmount + " MMR (Current MMR: " + mmr + ")";
    }

    public displayBeginTurn(playerName: string) {
        return playerName + " is the current player";
    }

    public displayRollPlayerMessage(roll: number) {
        return "They have rolled a " + roll;
    }

    public displayPlayerNumber(playerNumber: number) {
        return "They are player number " + playerNumber;
    }
}