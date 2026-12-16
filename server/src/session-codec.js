const fs = require('node:fs');
const path = require('node:path');
const { gzipSync, gunzipSync } = require('node:zlib');

const { QuestionerFactory } = require('./domain/dist/questioners/questioner-factory');
const { questionKey } = require('./domain/dist/question-key');
const { absent } = require('./absent.json');

const DIST = path.join(__dirname, 'domain/dist');

// index.js runs a game and calls process.exit; game-runner.js opens readline.
const SKIPPED_MODULES = new Set(['index.js', 'game-runner.js']);

/**
Every domain class that can appear inside a session, by name. A snapshot
stores the name and the own fields, so restoring only has to put the
prototype back. Built by scanning the built domain rather than by a hand
written list, so a new questioner needs no edit here.

The walk is recursive, because the questioners live in their own directory.
A flat scan finds none of them, and a session then restores every questioner
as a plain object with no prototype.
*/
const CLASSES = buildClassRegistry();

function buildClassRegistry() {
    const registry = {};
    const files = fs.readdirSync(DIST, { recursive: true });
    for (const file of files) {
        if (!file.endsWith('.js') || SKIPPED_MODULES.has(file)) {continue;}
        const exportedValues = Object.values(require(path.join(DIST, file)));
        for (const exported of exportedValues) {
            if (typeof exported === 'function' && exported.prototype) {
                registry[exported.name] = exported;
            }
        }
    }
    return registry;
}

/**
Every question a quiz can ask, by a short hash of its text. A snapshot stores
that hash instead of the question, because a questioner still holds every
question it has not asked: a developer sitting is megabytes of question text
around a few hundred bytes of actual state. QUIZ-107.

The hash covers the stem and all six answers rather than the stem alone, so
two questions that share a stem stay interchangeable instead of colliding.

Hashing the text rather than numbering the bank is what lets a snapshot
survive a deploy that only adds questions. A deploy that rewords one breaks
the sittings holding it, and decodeSession reports that rather than handing
back a session with a hole in it.
*/
const questionIndexes = new Map();

function questionIndex(questionerType) {
    const cached = questionIndexes.get(questionerType);
    if (cached) {return cached;}

    const index = new Map();
    collectQuestions(QuestionerFactory.create(questionerType), index, new Set());
    questionIndexes.set(questionerType, index);
    return index;
}

/**
Walks a fresh questioner and keys every Question it holds.
*/
function collectQuestions(value, index, seen) {
    if (value === null || typeof value !== 'object' || seen.has(value)) {return;}
    seen.add(value);

    if (value instanceof CLASSES.Question) {
        index.set(questionKey(value), value);
        return;
    }
    for (const nested of Object.values(value)) {collectQuestions(nested, index, seen);}
}

/**
Tags a class instance with its name and copies its own fields. Two values do
not travel as themselves: the game's reference to the console, which is not
data, and a Question, which travels as a key into the bank it came from.
*/
function tagValue(key, value) {
    if (key === 'console') {return;}
    if (value === null || typeof value !== 'object' || Array.isArray(value)) {return value;}

    const name = Object.getPrototypeOf(value)?.constructor?.name;
    if (!name || name === 'Object') {return value;}
    if (name === 'Question') {return { q: questionKey(value) };}
    return { ...value, __class: name };
}

/**
Puts back what tagValue took out. Records a key the bank no longer holds.
*/
function restoreValue(index, missing, key, value) {
    if (value === null || typeof value !== 'object') {return value;}

    if (value.q !== undefined) {
        const question = index.get(value.q);
        if (!question) {missing.push(value.q);}
        return question;
    }
    if (value.__class === undefined) {return value;}

    const constructor = CLASSES[value.__class];
    if (!constructor) {throw new Error(`No domain class named ${value.__class}`);}
    delete value.__class;
    return Object.setPrototypeOf(value, constructor.prototype);
}

/**
The whole session as one base64 string, small enough to write per request.
*/
function encodeSession(session) {
    return gzipSync(Buffer.from(JSON.stringify(session, tagValue))).toString('base64');
}

/**
The session a snapshot holds, or null when the bank it was taken against has
changed underneath it. A caller treats null as a session that is gone, which
is the outcome a deploy already has.
*/
function decodeSession(encoded) {
    const text = gunzipSync(Buffer.from(encoded, 'base64')).toString();

    // Parsed twice, because the reviver runs innermost first and reaches a
    // question key before it reaches the quiz that key belongs to. The text is
    // small now that questions travel as keys, so the second pass is cheap.
    const index = questionIndex(JSON.parse(text).questionerType);
    const missing = [];

    const session = JSON.parse(text, (key, value) => restoreValue(index, missing, key, value));
    if (missing.length > 0) {return absent;}

    session.game.console = console;
    return session;
}

module.exports = { encodeSession, decodeSession, questionIndex };
