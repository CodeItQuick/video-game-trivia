const Fastify = require('fastify');
const cors = require('@fastify/cors');
const FastifyStatic = require('@fastify/static');
const {Game} = require("./domain/dist/game");

const fastify = Fastify({
    logger: true
})
const originHost = true ? '*': 'https://video-game-trivia.vercel.app/'
fastify.register(cors, {
    origin: originHost
})

// Determine the absolute path to your 'dist' folder
// Assuming your server.js is in the root directory
const distPath = __dirname + '/dist';

// Register the @fastify/static plugin
fastify.register(FastifyStatic, {
    root: distPath,
    prefix: '/', // serve the static files from the root URL
});

let game, winner = false, correctAnswer;
fastify.get('/api/', async function (request, reply) {
    game = new Game(undefined,  undefined, false); // no penalty box for now
    winner = false;
    reply.send({gameInstanceMade: !!game})
})
fastify.get('/api/end-turn', async function (request, reply) {

    winner = game.currentPlayerWon();

    if (!winner) {
        console.log('rotated')
        game.rotatePlayer();
    }

    const currentPlayer = game.currentPlayer()?.name;

    reply.send({ currentPlayer, correctAnswer })
})
fastify.get('/api/create-new-game', async function (request, reply) {
    const playerOne = request.query?.playerOne || "Jeff";
    const difficulty = request.query?.difficulty || "easy";
    const playerNames = [playerOne, "computer"]
    for (const player of playerNames) {
        game.add(player);
    }
    game.setComputerDifficulty(difficulty)
    reply.send({newGameCreated: !!game})
})
fastify.get('/api/is-current-player-in-penalty-box', async function (request, reply) {
    reply.send({ answers: game.isInPenaltyBox() });
});
fastify.get('/api/attempt-escape-penalty-box', async function (request, reply) {
    const answers = game.attemptPenaltyBoxEscape(Math.floor(Math.random() * 10));
    const currentPlayer = game.currentPlayer()?.name;
    reply.send({ answers, currentPlayer });
});
fastify.get('/api/ask-question', async function (request, reply) {
    let question = { category: '', question: '', inPenaltyBox: false };
    if (!winner) {
        const [askCategory, askQuestion, inPenaltyBox] = game.askQuestion();
        question.category = askCategory
        question.question = askQuestion;
        question.inPenaltyBox = inPenaltyBox;
    }
    const currentPlayer = game.currentPlayer()?.name;
    reply.send({ ...question, currentPlayer })
});

fastify.get('/api/answer-question', async function (request, reply) {
    let answerIdx = request.query?.answer_idx - 1;
    console.log(answerIdx)
    if (answerIdx === undefined || answerIdx === null || answerIdx < 0 || answerIdx > 3) {
        reply.send({ error: 'Wrong Input' });
        return;
    }
    if (!winner) {
        if (game.currentPlayer()?.name === 'computer') {
            if (game.computerAnswer()) {
                correctAnswer = true;
                game.correctAnswer();
                winner = game.currentPlayerWon();
                if (!winner) {
                    game.movePlayer(Math.floor(Math.random() * 10))
                }
                console.log('correct')
            } else {
                correctAnswer = false;
                game.wrongAnswer();
            }
        } else {
            if (game.answerQuestion(answerIdx)) {
                correctAnswer = true;
                game.correctAnswer();
                winner = game.currentPlayerWon();
                if (!winner) {
                    game.movePlayer(Math.floor(Math.random() * 10))
                }
                console.log('correct')
            } else {
                correctAnswer = false;
                game.wrongAnswer();
            }
        }

    }
    const currentPlayer = game.currentPlayer()
    const isInPenaltyBox = game.isInPenaltyBox();

    reply.send({
        gameOver: winner,
        currentPlayer: currentPlayer?.name,
        currentPlayerCoins: currentPlayer?.correctAnswers,
        currentPlayerMMR: currentPlayer?.mmr,
        penaltyBox: isInPenaltyBox,
        correctAnswer
    })
});
// Declare a route
// called directly i.e. "node app"
fastify.listen({port: 3000}, function (err, address) {
    if (err) {
        fastify.log.error(err)
        process.exit(1)
    }
    // Server is now listening on ${address}
});
