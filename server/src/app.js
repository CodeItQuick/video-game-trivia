const Fastify = require('fastify');
const cors = require('@fastify/cors');
const FastifyStatic = require('@fastify/static');
const {Game} = require("./domain/dist/game");

const fastify = Fastify({
    logger: true
})
const originHost = process.env.NETLIFY_ENV ? 'https://video-game-trivia.vercel.app/': '*'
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
    game = new Game();
    winner = false;
    reply.send({gameInstanceMade: !!game})
})
fastify.get('/api/end-turn', async function (request, reply) {

    winner = game.currentPlayerWon();

    if (!winner) {
        console.log('rotated')
        game.rotatePlayer();
    }

    const currentPlayer = game.currentPlayer();

    reply.send({
        currentPlayer: currentPlayer?.name,
        correctAnswer,
        totalQuestionsAnswered: currentPlayer?.totalQuestionsAnswered || 0,
        currentPlayerCoins: currentPlayer?.correctAnswers || 0,
        currentPlayerMMR: currentPlayer?.mmr || 2000
    })
})
fastify.get('/api/create-new-game', async function (request, reply) {
    const playerOne = request.query?.playerOne || "Jeff";
    game.add(playerOne);
    reply.send({newGameCreated: !!game})
})
fastify.get('/api/ask-question', async function (request, reply) {
    let question = { category: '', question: '' };
    if (!winner) {
        const [askCategory, askQuestion] = game.askQuestion();
        question.category = askCategory
        question.question = askQuestion;
    }
    const currentPlayer = game.currentPlayer();
    reply.send({
        ...question,
        currentPlayer: currentPlayer?.name,
        totalQuestionsAnswered: currentPlayer?.totalQuestionsAnswered || 0,
        currentPlayerCoins: currentPlayer?.correctAnswers || 0,
        currentPlayerMMR: currentPlayer?.mmr || 2000
    })
});

fastify.get('/api/answer-question', async function (request, reply) {
    let answerIdx = request.query?.answer_idx - 1;
    console.log(answerIdx)
    if (answerIdx === undefined || answerIdx === null || answerIdx < 0 || answerIdx > 3) {
        reply.send({ error: 'Wrong Input' });
        return;
    }
    if (!winner) {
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
            winner = game.currentPlayerWon(); // Check winner after wrong answer too
        }

    }
    const currentPlayer = game.currentPlayer()

    reply.send({
        gameOver: winner,
        currentPlayer: currentPlayer?.name,
        currentPlayerCoins: currentPlayer?.correctAnswers,
        totalQuestionsAnswered: currentPlayer?.totalQuestionsAnswered,
        currentPlayerMMR: currentPlayer?.mmr,
        correctAnswer
    })
});

fastify.get('/api/statistics', async function (request, reply) {
    if (!game) {
        reply.send({ error: 'No active game' });
        return;
    }

    const stats = game.getStatistics();
    const tagPerformance = stats.getTagPerformance();
    const strongestTopics = stats.getStrongestTopics(5);
    const weakestTopics = stats.getWeakestTopics(5);
    const difficultyBreakdown = stats.getDifficultyBreakdown();

    reply.send({
        totalAttempts: stats.getTotalAttempts(),
        correctAnswers: stats.getCorrectAnswers(),
        incorrectAnswers: stats.getIncorrectAnswers(),
        accuracyRate: stats.getAccuracyRate(),
        totalMmrGained: stats.getTotalMmrGained(),
        tagPerformance,
        strongestTopics,
        weakestTopics,
        difficultyBreakdown,
        attempts: stats.getAttempts()
    });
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
