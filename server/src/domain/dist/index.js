#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const game_runner_1 = require("./game-runner");
// The domain builds to CommonJS, which has no top-level await.
async function play() {
    try {
        const [runner, game] = await game_runner_1.GameRunner.main();
        await game_runner_1.GameRunner.createNewGame(runner, game);
        process.exit(0);
    }
    catch (error) {
        console.error(error);
    }
}
void play();
