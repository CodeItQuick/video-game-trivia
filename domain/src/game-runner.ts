import readline from 'node:readline';

import {Game} from './game.js';
import {ConsoleWrapper} from "./console-wrapper";

// prompt resolves a string, so this coerces it as the global isNaN did (QUIZ-874).
const isNotANumber = (value: unknown) => Number.isNaN(Number(value));

const gamePrompter = {
    async promptNames(numberOfPlayers: number) {
        const playerNames: string[] = [];
        let playerIndex = 0;
        while (playerNames.length < numberOfPlayers) {
            playerNames.push(await prompt(`What is the name of the ${playerIndex + 1} player? `) as string);
            playerIndex++;
        }
        return playerNames;
    },
    async promptNumber(lowerBound: number = 0, upperBound: number = 8, queryName: string = `players`) {
        let numberPrompt: number = NaN;
        while (isNotANumber(numberPrompt) || numberPrompt < lowerBound || numberPrompt > upperBound) {
            numberPrompt = await prompt(`How many ${queryName}s in the game? Up to ${upperBound} ${queryName}s supported: `) as number;
        }
        return numberPrompt;
    },
    async promptAnswer(lowerBound: number = 0, upperBound: number = 8, queryName: string = `answers`) {
        let numberPrompt: number = NaN;
        while (isNotANumber(numberPrompt) || numberPrompt < lowerBound || numberPrompt > upperBound) {
            numberPrompt = await prompt(`Which ${queryName}s do you pick? from ${lowerBound} to ${upperBound} supported: `) as number;
        }
        return numberPrompt;
    }
}

export const prompt = (query: string) =>
    new Promise((resolve) => {
        const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
        rl.question(query, (ans) => { rl.close(); resolve(ans); });
    });

export class GameRunner {
    public static async main({ consoleWrapper = console, runner = gamePrompter }: {
        consoleWrapper?: ConsoleWrapper | typeof console,
        runner?: typeof gamePrompter,
    } = {}): Promise<[any, Game]> {
        const { Questioner } = await import('./questioners/questioner.js');
        const game = new Game(new Questioner(), consoleWrapper);
        return [runner, game];
    }

    static async createNewGame(runner: any, game: Game) {
        const numberOfPlayers = await runner.promptNumber(0, 4, `player`);
        const playerNames = await runner.promptNames(numberOfPlayers);
        for (const player of playerNames) {
            game.add(player);
        }
    }

    private static evaluateAnswer(game: Game, answerIndex: number): boolean {
        console.log(`ANSWER:  ${answerIndex}`);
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

    public static async takeTurnsIn(game: Game, runner: any) {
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
