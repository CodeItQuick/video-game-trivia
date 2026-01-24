/**
 * The current Player, able to move itself on the board (? should it be able to?) and determine if he's won
 */
export class Player {
    public name: string;
    public mmr: number = 0;
    public correctAnswers: number = 0;
    public place: number = 0;
    public inPenaltyBox: boolean = false;

    constructor(name: string) {
        this.name = name;
    }

    public attemptEscapePenaltyBox(roll: number) {
        if (this.inPenaltyBox) {
            this.inPenaltyBox = roll % 2 === 1;
        }
    }

    public movePlayer(roll: number): void {
        this.place = this.place + roll;
        if (this.place > 12) {
            this.place = this.place - 12;
        }
    }

    public hasPlayerWon(): boolean {
        return this.correctAnswers >= 10;
    }

    public addCorrectAnswer(difficulty: 'easy' | 'medium' | 'hard' | 'extreme' = 'easy'): void {
        this.correctAnswers++;
        // Award MMR based on difficulty
        // Easy: 10 MMR, Medium: 20 MMR, Hard: 30 MMR, Extreme: 40 MMR
        if (difficulty === 'easy') {
            this.mmr += 10;
        } else if (difficulty === 'medium') {
            this.mmr += 20;
        } else if (difficulty === 'hard') {
            this.mmr += 30;
        } else if (difficulty === 'extreme') {
            this.mmr += 40;
        }
    }

    public deductPenalty(difficulty: 'easy' | 'medium' | 'hard' | 'extreme' = 'easy'): void {
        // Deduct 25% (1/4) of what they would have earned
        // Easy: -2.5 MMR, Medium: -5 MMR, Hard: -7.5 MMR, Extreme: -10 MMR
        if (difficulty === 'easy') {
            this.mmr -= 2.5;
        } else if (difficulty === 'medium') {
            this.mmr -= 5;
        } else if (difficulty === 'hard') {
            this.mmr -= 7.5;
        } else if (difficulty === 'extreme') {
            this.mmr -= 10;
        }
    }
}