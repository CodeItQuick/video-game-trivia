const Fastify = require('fastify');
const cors = require('@fastify/cors');
const FastifyStatic = require('@fastify/static');
const {Game} = require("./domain/dist/game");
const crypto = require('node:crypto');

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
    const sessionId = request.query?.session_id;
    if (!sessionId) {
        reply.code(400).send({ error: 'session_id is required' });
        return;
    }

    const session = getSession(sessionId);
    if (!session) {
        reply.code(404).send({ error: 'Session not found' });
        return;
    }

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
    const sessionId = request.query?.session_id;
    const playerOne = request.query?.playerOne || "Jeff";

    if (!sessionId) {
        reply.code(400).send({ error: 'session_id is required' });
        return;
    }

    const session = getSession(sessionId);
    if (!session) {
        reply.code(404).send({ error: 'Session not found' });
        return;
    }

    session.game.add(playerOne);
    reply.send({newGameCreated: true})
})
fastify.get('/api/ask-question', async function (request, reply) {
    const sessionId = request.query?.session_id;

    if (!sessionId) {
        reply.code(400).send({ error: 'session_id is required' });
        return;
    }

    const session = getSession(sessionId);
    if (!session) {
        reply.code(404).send({ error: 'Session not found' });
        return;
    }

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
    const sessionId = request.query?.session_id;
    let answerIdx = request.query?.answer_idx - 1;

    if (!sessionId) {
        reply.code(400).send({ error: 'session_id is required' });
        return;
    }

    const session = getSession(sessionId);
    if (!session) {
        reply.code(404).send({ error: 'Session not found' });
        return;
    }

    console.log(answerIdx)
    if (answerIdx === undefined || answerIdx === null || answerIdx < 0 || answerIdx > 3) {
        reply.send({ error: 'Wrong Input' });
        return;
    }

    let wrongAnswerDetails = null;

    if (!session.winner) {
        const result = session.game.answerQuestion(answerIdx);

        if (result.isCorrect) {
            // Fully correct answer
            session.correctAnswer = true;
            session.game.correctAnswer();
            session.winner = session.game.currentPlayerWon();
            if (!session.winner) {
                session.game.movePlayer(Math.floor(Math.random() * 10))
            }
            console.log('correct')
        } else if (result.partialCredit > 0) {
            // Partial credit (50% for answer 'd')
            session.correctAnswer = 'partial';
            session.game.partialCreditAnswer(result.partialCredit);
            session.winner = session.game.currentPlayerWon();
            if (!session.winner) {
                session.game.movePlayer(Math.floor(Math.random() * 10))
            }
            console.log('partial credit')

            // Get question details for partial credit
            const questionDetails = session.game.getLastQuestionDetails();
            wrongAnswerDetails = {
                questionText: questionDetails.questionText,
                answers: questionDetails.answers,
                userAnswerIndex: answerIdx,
                correctAnswerIndex: questionDetails.correctAnswerIndex,
                partialCredit: result.partialCredit
            };
        } else {
            // Completely wrong
            session.correctAnswer = false;
            session.game.wrongAnswer();
            session.winner = session.game.currentPlayerWon();

            // Get question details for wrong answer
            const questionDetails = session.game.getLastQuestionDetails();
            wrongAnswerDetails = {
                questionText: questionDetails.questionText,
                answers: questionDetails.answers,
                userAnswerIndex: answerIdx,
                correctAnswerIndex: questionDetails.correctAnswerIndex,
                partialCredit: 0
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
    const sessionId = request.query?.session_id;

    if (!sessionId) {
        reply.code(400).send({ error: 'session_id is required' });
        return;
    }

    const session = getSession(sessionId);
    if (!session) {
        reply.code(404).send({ error: 'Session not found' });
        return;
    }

    const stats = session.game.getStatistics();
    const tagPerformance = stats.getTagPerformance();
    const strongestTopics = stats.getStrongestTopics(5);
    const weakestTopics = stats.getWeakestTopics(5);
    const difficultyBreakdown = stats.getDifficultyBreakdown();
    const categoryBreakdown = stats.getCategoryBreakdown();

    // Get MBTI-specific data if it's an MBTI quiz
    const mbtiPersonalityType = session.questionerType === 'mbti' ? session.game.getMBTIPersonalityType() : undefined;
    const mbtiCategoryScores = session.questionerType === 'mbti' ? Object.fromEntries(session.game.getMBTICategoryScores()) : undefined;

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
        categoryBreakdown,
        questionerType: session.questionerType,
        mbtiPersonalityType,
        mbtiCategoryScores,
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
