import readline from 'node:readline';

import {Game} from './game.js';
import {ConsoleWrapper} from "./consoleWrapper";
import {Question} from "./question";

const gamePrompter = {
    popQuestions: [] as Question[],
    scienceQuestions: [] as Question[],
    sportsQuestions: [] as Question[],
    rockQuestions: [] as Question[],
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
    },
    async promptQuestion(category: string) {
        let question: Question = new Question('', ['a', 'b', 'c', 'd', 'e', 'f']);
        if (category === 'pop') {
            question = this.popQuestions.shift() || new Question('', ['a', 'b', 'c', 'd', 'e', 'f']);
        }
        if (category === 'science') {
            question = this.scienceQuestions.shift() || new Question('', ['a', 'b', 'c', 'd', 'e', 'f']);
        }
        if (category === 'sports') {
            question = this.sportsQuestions.shift() || new Question('', ['a', 'b', 'c', 'd', 'e', 'f']);
        }
        if (category === 'rock') {
            question = this.rockQuestions.shift() || new Question('', ['a', 'b', 'c', 'd', 'e', 'f']);
        }
        return question;
    }
}

const rl = readline.createInterface({input: process.stdin, output: process.stdout})
export const prompt = (query: string) =>
    new Promise((resolve) => rl.question(query, resolve));

export class GameRunner {
    public static async main(consoleWrapper: ConsoleWrapper | typeof console = console,
                             runner: typeof gamePrompter = gamePrompter): Promise<[any, Game]> {
        const game = new Game(consoleWrapper);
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

    public static async takeTurnsIn(game: Game, runner: any) {
        let winner: boolean = false;
        while (!winner) {
            const answerIdx = await runner.promptAnswer(0, 4, "answer");
            if (!answerIdx) {
                break;
            }
            runner.promptQuestion(game.askQuestion()[0]);
            console.log("ANSWER: ", answerIdx)
            if (+answerIdx === 3) {
                game.correctAnswer()
                winner = game.currentPlayerWon();
                if (!winner) {
                    game.movePlayer(Math.floor(Math.random() * 10))
                }
            } else {
                game.wrongAnswer();
            }
            winner = game.currentPlayerWon();
            if (!winner) {
                game.rotatePlayer()
            }
        }
        return winner;
    }

    public static async askQuestion(game: Game) {
        const [category, question] = game.askQuestion();
        return [{ category, question }, undefined];
    }

    public static async answerQuestion(game: Game, runner: any) {
        let winner: boolean = false;
        const answerIdx = await runner.promptAnswer(0, 4, "answer");
        if (!answerIdx) {
            return winner;
        }
        console.log("ANSWER: ", answerIdx)
        if (+answerIdx === 3) {
            game.correctAnswer()
            winner = game.currentPlayerWon();
            if (!winner) {
                game.movePlayer(Math.floor(Math.random() * 10))
            }
        } else {
            game.wrongAnswer();
        }
        winner = game.currentPlayerWon();
        if (!winner) {
            game.rotatePlayer()
        }
        const currentPlayer = game.currentPlayer();
        return [winner, currentPlayer];
    }
}
