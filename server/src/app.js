const Fastify = require('fastify');
const cors = require('@fastify/cors');
const FastifyStatic = require('@fastify/static');
const {Game} = require("./domain/dist/game");
const crypto = require('node:crypto');

const fastify = Fastify({
    logger: true
})
const originHost = process.env.NETLIFY_ENV ? 'https://video-game-trivia.vercel.app/': '*';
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

// Session management
const sessions = new Map();

function generateSessionId() {
    return crypto.randomUUID();
}

function getSession(sessionId) {
    return sessions.get(sessionId);
}

function createSession(sessionId, questionerType = 'developer') {
    const session = {
        game: new Game(undefined, undefined, questionerType),
        winner: false,
        correctAnswer: null,
        questionerType: questionerType
    };
    sessions.set(sessionId, session);
    return session;
}
function requireSession(request, reply) {
    const sessionId = request.query?.session_id;
    if (!sessionId) {
        reply.code(400).send({ error: 'session_id is required' });
        return null;
    }
    const session = getSession(sessionId);
    if (!session) {
        reply.code(404).send({ error: 'Session not found' });
        return null;
    }
    return session;
}

fastify.get('/api/', async function (request, reply) {
    const sessionId = generateSessionId();
    const questionerType = request.query?.questioner_type || 'developer'; // 'developer' or 'mbti'
    createSession(sessionId, questionerType);
    reply.send({
        gameInstanceMade: true,
        sessionId,
        questionerType
    })
})
fastify.get('/api/end-turn', async function (request, reply) {
    const session = requireSession(request, reply);
    if (!session) return;

    session.winner = session.game.currentPlayerWon();

    if (!session.winner) {
        console.log('rotated')
        session.game.rotatePlayer();
    }

    const currentPlayer = session.game.currentPlayer();

    reply.send({
        currentPlayer: currentPlayer?.name,
        correctAnswer: session.correctAnswer,
        totalQuestionsAnswered: currentPlayer?.totalQuestionsAnswered || 0,
        currentPlayerCoins: currentPlayer?.correctAnswers || 0,
        currentPlayerMMR: currentPlayer?.mmr || 2000
    })
})
fastify.get('/api/create-new-game', async function (request, reply) {
    const playerOne = request.query?.playerOne || "Jeff";
    const session = requireSession(request, reply);
    if (!session) return;

    session.game.add(playerOne);
    reply.send({newGameCreated: true})
})
fastify.get('/api/ask-question', async function (request, reply) {
    const session = requireSession(request, reply);
    if (!session) return;

    let question = { category: '', question: '', tags: [] };
    if (!session.winner) {
        const [askCategory, askQuestion] = session.game.askQuestion();
        const currentQuestionTags = session.game.getCurrentQuestionTags();
        question.category = askCategory
        question.question = askQuestion;
        question.tags = currentQuestionTags || [];
    }
    const currentPlayer = session.game.currentPlayer();
    reply.send({
        ...question,
        currentPlayer: currentPlayer?.name,
        totalQuestionsAnswered: currentPlayer?.totalQuestionsAnswered || 0,
        totalQuestionsNeeded: session.game.getTotalQuestionsNeeded(),
        currentPlayerCoins: currentPlayer?.correctAnswers || 0,
        currentPlayerMMR: currentPlayer?.mmr || 2000,
    })
});

fastify.get('/api/answer-question', async function (request, reply) {
    const session = requireSession(request, reply);
    if (!session) return;
    let answerIdx = request.query?.answer_idx - 1;

    console.log(answerIdx)
    if (answerIdx === undefined || answerIdx === null || answerIdx < 0 || answerIdx > 5) {
        reply.send({ error: 'Wrong Input' });
        return;
    }

    let wrongAnswerDetails = null;

    if (!session.winner) {
        const result = session.game.answerQuestion(answerIdx);

        if (result.isCorrect) {
            session.correctAnswer = true;
            session.game.correctAnswer();
        } else if (result.partialCredit > 0) {
            session.correctAnswer = 'partial';
            session.game.partialCreditAnswer(result.partialCredit);
        } else {
            session.correctAnswer = false;
            session.game.wrongAnswer();
        }

        session.winner = session.game.currentPlayerWon();
        if (!result.isCorrect) {
            const questionDetails = session.game.getLastQuestionDetails();
            wrongAnswerDetails = {
                questionText: questionDetails.questionText,
                answers: questionDetails.answers,
                userAnswerIndex: answerIdx,
                correctAnswerIndex: questionDetails.correctAnswerIndex,
                partialCredit: result.partialCredit
            };
        }
    }

    const currentPlayer = session.game.currentPlayer()

    reply.send({
        gameOver: session.winner,
        currentPlayer: currentPlayer?.name,
        currentPlayerCoins: currentPlayer?.correctAnswers,
        totalQuestionsAnswered: currentPlayer?.totalQuestionsAnswered,
        currentPlayerMMR: currentPlayer?.mmr,
        correctAnswer: session.correctAnswer,
        wrongAnswerDetails,
        mbtiPersonalityType: session.questionerType === 'mbti' ? session.game.getMBTIPersonalityType() : undefined
    })
});

fastify.get('/api/statistics', async function (request, reply) {
    const session = requireSession(request, reply);
    if (!session) return;

    const stats = session.game.getStatistics();
    const isMbti = session.questionerType === 'mbti';

    reply.send({
        totalAttempts: stats.getTotalAttempts(),
        correctAnswers: stats.getCorrectAnswers(),
        incorrectAnswers: stats.getIncorrectAnswers(),
        accuracyRate: stats.getAccuracyRate(),
        totalMmrGained: stats.getTotalMmrGained(),
        tagPerformance: stats.getTagPerformance(),
        strongestTopics: stats.getStrongestTopics(5),
        weakestTopics: stats.getWeakestTopics(5),
        difficultyBreakdown: stats.getDifficultyBreakdown(),
        categoryBreakdown: stats.getCategoryBreakdown(),
        questionerType: session.questionerType,
        mbtiPersonalityType: isMbti ? session.game.getMBTIPersonalityType() : undefined,
        mbtiScores: isMbti ? session.game.getMBTIScores() : undefined,
        attempts: stats.getAttempts()
    });
});

const handler = async function handler(req, res) {
    await fastify.ready();
    fastify.server.emit('request', req, res);
};
handler.fastify = fastify;
module.exports = handler;

// called directly i.e. "node app"
if (require.main === module) {
    fastify.listen({port: 3000}, function (err, address) {
        if (err) {
            fastify.log.error(err)
            process.exit(1)
        }
    });
}
