/**
 * The current Player, able to move itself on the board (? should it be able to?) and determine if he's won
 */
export class Player {
    public name: string;
    public mmr: number = 2000;  // Start at 2000 MMR (standard Dota 2 starting MMR)
    public correctAnswers: number = 0;
    public place: number = 0;

    constructor(name: string) {
        this.name = name;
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
        // Easy: 100 MMR, Medium: 200 MMR, Hard: 300 MMR, Extreme: 400 MMR
        if (difficulty === 'easy') {
            this.mmr += 100;
        } else if (difficulty === 'medium') {
            this.mmr += 200;
        } else if (difficulty === 'hard') {
            this.mmr += 300;
        } else if (difficulty === 'extreme') {
            this.mmr += 400;
        }
    }

    public deductPenalty(difficulty: 'easy' | 'medium' | 'hard' | 'extreme' = 'easy'): void {
        // Deduct 25% (1/4) of what they would have earned
        // Easy: -25 MMR, Medium: -50 MMR, Hard: -75 MMR, Extreme: -100 MMR
        if (difficulty === 'easy') {
            this.mmr -= 25;
        } else if (difficulty === 'medium') {
            this.mmr -= 50;
        } else if (difficulty === 'hard') {
            this.mmr -= 75;
        } else if (difficulty === 'extreme') {
            this.mmr -= 100;
        }
    }
}