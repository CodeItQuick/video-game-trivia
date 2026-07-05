"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameRunner = exports.prompt = void 0;
const node_readline_1 = __importDefault(require("node:readline"));
const game_js_1 = require("./game.js");
const gamePrompter = {
    async promptNames(numberOfPlayers) {
        const playerNames = [];
        let playerIdx = 0;
        while (playerNames.length < numberOfPlayers) {
            playerNames.push(await (0, exports.prompt)(`What is the name of the ${playerIdx + 1} player? `));
            playerIdx++;
        }
        return playerNames;
    },
    async promptNumber(lowerBound = 0, upperBound = 8, queryName = `players`) {
        let numberPrompt = NaN;
        while (isNaN(numberPrompt) || numberPrompt < lowerBound || numberPrompt > upperBound) {
            numberPrompt = await (0, exports.prompt)(`How many ${queryName}s in the game? Up to ${upperBound} ${queryName}s supported: `);
        }
        return numberPrompt;
    },
    async promptAnswer(lowerBound = 0, upperBound = 8, queryName = `answers`) {
        let numberPrompt = NaN;
        while (isNaN(numberPrompt) || numberPrompt < lowerBound || numberPrompt > upperBound) {
            numberPrompt = await (0, exports.prompt)(`Which ${queryName}s do you pick? from ${lowerBound} to ${upperBound} supported: `);
        }
        return numberPrompt;
    }
};
const prompt = (query) => new Promise((resolve) => {
    const rl = node_readline_1.default.createInterface({ input: process.stdin, output: process.stdout });
    rl.question(query, (ans) => { rl.close(); resolve(ans); });
});
exports.prompt = prompt;
class GameRunner {
    static async main(consoleWrapper = console, runner = gamePrompter) {
        const { Questioner } = await import('./questioner.js');
        const game = new game_js_1.Game(new Questioner(), consoleWrapper);
        return [runner, game];
    }
    static async createNewGame(runner, game) {
        const numberOfPlayers = await runner.promptNumber(0, 4, `player`);
        const playerNames = await runner.promptNames(numberOfPlayers);
        for (const player of playerNames) {
            game.add(player);
        }
        return true;
    }
    static evaluateAnswer(game, answerIdx) {
        console.log("ANSWER: ", answerIdx);
        const result = game.answerQuestion(answerIdx);
        if (result.isCorrect) {
            game.correctAnswer();
        }
        else if (result.partialCredit > 0) {
            game.partialCreditAnswer(result.partialCredit);
        }
        else {
            game.wrongAnswer();
        }
        const winner = game.currentPlayerWon();
        if (!winner) {
            game.rotatePlayer();
        }
        return winner;
    }
    static async takeTurnsIn(game, runner) {
        let winner = false;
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
    static async askQuestion(game) {
        const [category, question] = game.askQuestion();
        return [{ category, question }, undefined];
    }
    static async answerQuestion(game, runner) {
        const answerIdx = await runner.promptAnswer(0, 4, "answer");
        if (!answerIdx) {
            return false;
        }
        const winner = GameRunner.evaluateAnswer(game, answerIdx);
        const currentPlayer = game.currentPlayer();
        return [winner, currentPlayer];
    }
}
exports.GameRunner = GameRunner;
