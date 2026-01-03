const Fastify = require('fastify');
const cors = require('@fastify/cors');
const {GameRunner} = require('./domain/dist/game-runner.js');
const FastifyStatic = require('@fastify/static');
const { Question } = require('./domain/dist/question.js');
const question_1 = require("./domain/dist/question");

const fastify = Fastify({
    logger: true
})
const originHost = true ? '*': 'https://video-game-trivia-codeitquicks-projects.vercel.app/'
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

let gameRunner, game, winner = false, running;
const runner = () => ({
    names: [],
    numPlayers: [],
    answers: [],
    rockQuestions: [],
    scienceQuestions: [],
    sportsQuestions: [],
    popQuestions: [],
    promptNames(_numberOfPlayers) {
        return this.names;
    },
    promptNumber(_lowerBound, _upperBound, _queryName) {
        return this.numPlayers.shift() || 1;
    },
    promptAnswer(_lowerBound, _upperBound, _queryName) {
        return this.answers.shift();
    },
    promptQuestion(category) {
        if (category === 'pop') {
            return this.popQuestions.shift() || new Question('');
        }
        if (category === 'science') {
            return this.scienceQuestions.shift() || new Question('');
        }
        if (category === 'sports') {
            return this.sportsQuestions.shift() || new Question('');
        }
        if (category === 'rock') {
            return this.rockQuestions.shift() || new Question('');
        }

        return new Question('');
    }
});
fastify.get('/api/', async function (request, reply) {
    [gameRunner, game] = await GameRunner.main(console, runner());

    for (let i = 0; i < 500; i++) {
        gameRunner.popQuestions.push(new question_1.Question("Pop Question \n(a) \n(b) \n(c) \n(d)" + i));
        gameRunner.scienceQuestions.push(new question_1.Question("Science Question \n(a) \n(b) \n(c) \n(d) " + i));
        gameRunner.sportsQuestions.push(new question_1.Question("Sports Question \n(a) \n(b) \n(c) \n(d) " + i));
        gameRunner.rockQuestions.push(new question_1.Question("Rock Question \n(a) \n(b) \n(c) \n(d) " + i));
    }

    gameRunner.names = [];
    gameRunner.numPlayers = 0;
    gameRunner.answers = [];
    winner = false;
    reply.send({gameInstanceMade: !!(gameRunner && game)})
})
// Declare a route
fastify.get('/api/create-new-game', async function (request, reply) {

    gameRunner.names = ["Jeff", "Evan", "Chet"]
    gameRunner.numPlayers = [3];

    const gameCreated = await GameRunner.createNewGame(gameRunner, game);
    reply.send({newGameCreated: !!gameCreated})
})
// Declare a route
fastify.get('/api/take-turn-in', async function (request, reply) {
    gameRunner.answers = [3];
    if (!winner) {
        winner = await GameRunner.takeTurnsIn(game, gameRunner);
    }
    reply.send({gameOver: winner})

});
fastify.get('/api/ask-question', async function (request, reply) {
    let question = { category: '', question: '' };
    let penaltyBox = undefined;
    if (!winner) {
        [question, penaltyBoxMessage] = await GameRunner.askQuestion(game, gameRunner);
        penaltyBox = penaltyBoxMessage;
    }
    reply.send({ ...question, penaltyBox })

});

fastify.get('/api/answer-question', async function (request, reply) {
    let answerIdx = request.query?.answer_idx;
    console.log(answerIdx)
    if (!answerIdx || answerIdx < 1 || answerIdx > 4) {
        reply.send({ error: 'Wrong Input' });
    }

    gameRunner.answers = [answerIdx];

    let currentPlayer = 'No Current Player';
    let penaltyBox = undefined;
    if (!winner) {
        const [gameWinner, gameCurrentPlayer, penaltyBoxMessage] = await GameRunner.answerQuestion(game, gameRunner);
        winner = gameWinner;
        currentPlayer = gameCurrentPlayer?.name
        penaltyBox = penaltyBoxMessage;
    }
    reply.send({gameOver: winner, currentPlayer, penaltyBox })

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
