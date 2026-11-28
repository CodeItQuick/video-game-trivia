#!/usr/bin/env node
import {GameRunner} from "./game-runner";

// The domain builds to CommonJS, which has no top-level await.
async function play() {
    try {
        const [runner, game] = await GameRunner.main();
        await GameRunner.createNewGame(runner, game);
        process.exit(0)
    } catch (error) {
        console.error(error)
    }
}

void play()
