const Fastify = require('fastify');
const cors = require('@fastify/cors');
const {GameRunner} = require('./domain/dist/game-runner.js');
const FastifyStatic = require('@fastify/static');
const { Question } = require('./domain/dist/question.js');
const question_1 = require("./domain/dist/question");
const {Game} = require("./domain/dist/game");

const fastify = Fastify({
    logger: true
})
const originHost = false ? '*': 'https://video-game-trivia-codeitquicks-projects.vercel.app/'
fastify.register(cors, {
    origin: originHost
})

// Determine the absolute path to your 'dist' folder
// Assuming your server.js is in the root directory
const distPath = __dirname + '/dist';

// Register the @fastify/static plugin
fastify.register(FastifyStatic, {
    root: distPath,
    prefix: '/dist', // serve the static files from the root URL
});

let game, winner = false, running;
fastify.get('/api/', async function (request, reply) {
    game = new Game();
    winner = false;
    reply.send({gameInstanceMade: !!game})
})
fastify.get('/api/create-new-game', async function (request, reply) {
    const playerNames = ["Jeff", "Evan", "Chet"]
    for (const player of playerNames) {
        game.add(player);
    }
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
    const currentPlayer = game.currentPlayer().name;
    reply.send({ ...question, currentPlayer })
});

fastify.get('/api/answer-question', async function (request, reply) {
    let answerIdx = request.query?.answer_idx;
    console.log(answerIdx)
    if (!answerIdx || answerIdx < 1 || answerIdx > 4) {
        reply.send({ error: 'Wrong Input' });
        return;
    }

    let currentPlayer = 'No Current Player';
    if (!winner) {
        if (+answerIdx === 3) {
            game.correctAnswer();
            winner = game.currentPlayerWon();
            if (!winner) {
                game.movePlayer(Math.floor(Math.random() * 10))
            }
        } else {
            game.wrongAnswer();
        }

        winner = game.currentPlayerWon();

        if (!winner) {
            game.rotatePlayer();
        }
        currentPlayer = game.currentPlayer()?.name
    }
    const isInPenaltyBox = game.isInPenaltyBox();

    reply.send({gameOver: winner, currentPlayer, isInPenaltyBox })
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
