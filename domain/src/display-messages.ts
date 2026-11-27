const PENALTY_BY_DIFFICULTY: ReadonlyMap<string, number> = new Map([['easy', 25], ['medium', 50], ['hard', 75]]);

/**
Responsibility: Given domain information, turns these into display information
*/
export class DisplayMessages {

    public displayRewardPlayer(playerName: string, correctAnswers: number, totalAnswered: number, mmr: number) {
        return playerName + " now has " + correctAnswers + "/" + totalAnswered + " correct answers (MMR: " + mmr + ")";
    }

    public displayPenaltyMessage(playerName: string, mmr: number, difficulty: string) {
        const penaltyAmount = PENALTY_BY_DIFFICULTY.get(difficulty) ?? 100;
        return playerName + " lost " + penaltyAmount + " MMR (Current MMR: " + mmr + ")";
    }

    public displayPlayerNumber(playerNumber: number) {
        return "They are player number " + playerNumber;
    }
}