/**
 * Responsibility: Given domain information, turns these into display information
 */
export class DisplayMessages {

    public displayRewardPlayer(playerName: string, correctAnswers: number, totalAnswered: number, mmr: number) {
        return playerName + " now has " + correctAnswers + "/" + totalAnswered + " correct answers (MMR: " + mmr + ")";
    }

    public displayPenaltyMessage(playerName: string, mmr: number, difficulty: string) {
        const penaltyAmount = difficulty === 'easy' ? 25 : difficulty === 'medium' ? 50 : difficulty === 'hard' ? 75 : 100;
        return playerName + " lost " + penaltyAmount + " MMR (Current MMR: " + mmr + ")";
    }

    public displayPlayerNumber(playerNumber: number) {
        return "They are player number " + playerNumber;
    }
}