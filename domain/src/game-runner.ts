import readline from 'node:readline';

import {Game} from './game.js';
import {ConsoleWrapper} from "./consoleWrapper";

const gamePrompter = {
    async promptNames(numberOfPlayers: number) {
        const playerNames: string[] = [];
        let playerIdx = 0;
        while (playerNames.length < numberOfPlayers) {
            playerNames.push(await prompt(`What is the name of the ${playerIdx + 1} player? `) as string);
            playerIdx++;
        }
        return playerNames;
    },
    async promptNumber(lowerBound: number = 0, upperBound: number = 8, queryName: string = `players`) {
        let numberPrompt: number = NaN;
        while (isNaN(numberPrompt) || numberPrompt < lowerBound || numberPrompt > upperBound) {
            numberPrompt = await prompt(`How many ${queryName}s in the game? Up to ${upperBound} ${queryName}s supported: `) as number;
        }
        return numberPrompt;
    },
    async promptAnswer(lowerBound: number = 0, upperBound: number = 8, queryName: string = `answers`) {
        let numberPrompt: number = NaN;
        while (isNaN(numberPrompt) || numberPrompt < lowerBound || numberPrompt > upperBound) {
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
    public static async main(consoleWrapper: ConsoleWrapper | typeof console = console,
                             runner: typeof gamePrompter = gamePrompter): Promise<[any, Game]> {
        const { Questioner } = await import('./questioner.js');
        const game = new Game(new Questioner(), consoleWrapper);
        return [runner, game];
    }

    static async createNewGame(runner: any, game: Game) {
        const numberOfPlayers = await runner.promptNumber(0, 4, `player`);
        const playerNames = await runner.promptNames(numberOfPlayers);
        for (const player of playerNames) {
            game.add(player);
        }
        return true;
    }

    private static evaluateAnswer(game: Game, answerIdx: number): boolean {
        console.log("ANSWER: ", answerIdx);
        const result = game.answerQuestion(answerIdx);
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
        let winner: boolean = false;
        while (!winner) {
            const answerIdx = await runner.promptAnswer(0, 4, "answer");
            if (!answerIdx) {
                break;
            }
            game.askQuestion();
            winner = GameRunner.evaluateAnswer(game, answerIdx);
        }
        return winner;
    }

    public static async askQuestion(game: Game) {
        const [category, question] = game.askQuestion();
        return [{ category, question }, undefined];
    }

    public static async answerQuestion(game: Game, runner: any) {
        const answerIdx = await runner.promptAnswer(0, 4, "answer");
        if (!answerIdx) {
            return false;
        }
        const winner = GameRunner.evaluateAnswer(game, answerIdx);
        const currentPlayer = game.currentPlayer();
        return [winner, currentPlayer];
    }
}
