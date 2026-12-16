"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.questionKey = questionKey;
const node_crypto_1 = require("node:crypto");
const ANSWER_SLOTS = [0, 1, 2, 3, 4, 5];
/**
A short, stable name for one question, from its stem and its six answers.

Content rather than position, for two readers that both need the same thing:
a session snapshot naming the questions it holds (QUIZ-107), and a player's
record of what they have already answered (QUIZ-074). Both must survive a
deploy that adds questions to a bank, and neither can key on a bank index,
because an insert renumbers everything after it.

The answers are part of the key because two questions can share a stem.
QUIZ-883 moved it from the server into the domain.
*/
function questionKey(question) {
    const message = question.message();
    const answers = ANSWER_SLOTS.map(slot => question.answer(slot));
    const parts = [message, ...answers];
    const text = parts.join(' ');
    const digest = (0, node_crypto_1.createHash)('sha1').update(text).digest('base64');
    const shortDigest = digest.slice(0, 12);
    return shortDigest;
}
