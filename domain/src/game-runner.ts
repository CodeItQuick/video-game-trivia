import readline from 'node:readline';

import {Game} from './game.js';
import {ConsoleWrapper} from "./console-wrapper";

// prompt resolves a string, so this coerces it as the global isNaN did (QUIZ-874).
const isNotANumber = (value: unknown) => {
    const number = Number(value);
    const isNotNumeric = Number.isNaN(number);
    return isNotNumeric;
};

const isOutOfRange = (value: number, lowerBound: number, upperBound: number) =>
    isNotANumber(value) || value < lowerBound || value > upperBound;

const gamePrompter = {
    async promptNames(numberOfPlayers: number) {
        const playerNames: string[] = [];
        let playerIndex = 0;
        while (playerNames.length < numberOfPlayers) {
            const question = `What is the name of the ${playerIndex + 1} player? `;
            const playerName = await prompt(question) as string;
            playerNames.push(playerName);
            playerIndex++;
        }
        return playerNames;
    },
    async promptNumber(lowerBound: number = 0, upperBound: number = 8, queryName: string = `players`) {
        let numberPrompt: number = NaN;
        while (isOutOfRange(numberPrompt, lowerBound, upperBound)) {
            const question = `How many ${queryName}s in the game? Up to ${upperBound} ${queryName}s supported: `;
            numberPrompt = await prompt(question) as number;
        }
        return numberPrompt;
    },
    async promptAnswer(lowerBound: number = 0, upperBound: number = 8, queryName: string = `answers`) {
        let numberPrompt: number = NaN;
        while (isOutOfRange(numberPrompt, lowerBound, upperBound)) {
            const question = `Which ${queryName}s do you pick? from ${lowerBound} to ${upperBound} supported: `;
            numberPrompt = await prompt(question) as number;
        }
        return numberPrompt;
    }
}

export const prompt = (query: string) =>
    new Promise((resolve) => {
        const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
        rl.question(query, (ans) => { rl.close(); resolve(ans); });
    });

/**
What GameRunner reads from a prompter. A test prompter can answer with no promise.
*/
interface Prompter {
    promptNames(numberOfPlayers: number): string[] | Promise<string[]>;
    promptNumber(lowerBound: number, upperBound: number, queryName: string): number | Promise<number>;
    promptAnswer(lowerBound: number, upperBound: number, queryName: string): number | Promise<number>;
}

export class GameRunner {
    public static async main({ consoleWrapper = console, runner = gamePrompter }: {
        consoleWrapper?: ConsoleWrapper | typeof console,
        runner?: typeof gamePrompter,
    } = {}): Promise<[Prompter, Game]> {
        const { Questioner } = await import('./questioners/questioner.js');
        const questioner = new Questioner();
        const game = new Game(questioner, consoleWrapper);
        return [runner, game];
    }

    static async createNewGame(runner: Prompter, game: Game) {
        const numberOfPlayers = await runner.promptNumber(0, 4, `player`);
        const playerNames = await runner.promptNames(numberOfPlayers);
        for (const player of playerNames) {
            game.add(player);
        }
    }

    private static evaluateAnswer(game: Game, answerIndex: number): boolean {
        const answerLine = `ANSWER:  ${answerIndex}`;
        console.log(answerLine);
        const result = game.answerQuestion(answerIndex);
        if (result.isCorrect) {
            game.correctAnswer();
        } else if (result.partialCredit > 0) {
            game.partialCreditAnswer(result.partialCredit);
        } else {
            game.wrongAnswer();
        }
        const winner = game.currentPlayerWon();
        if (!winner) {
            game.rotatePlayer();
        }
        return winner;
    }

    public static async takeTurnsIn(game: Game, runner: Pick<Prompter, 'promptAnswer'>) {
        let isWinner: boolean = false;
        while (!isWinner) {
            const answerIndex = await runner.promptAnswer(0, 4, "answer");
            if (!answerIndex) {
                break;
            }
            game.askQuestion();
            isWinner = this.evaluateAnswer(game, answerIndex);
        }
        return isWinner;
    }
}
