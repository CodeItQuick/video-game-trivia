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
True for an object or an array, false for null and every primitive.
*/
const isObject = value => value !== null && typeof value === 'object';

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
        const isScript = file.endsWith('.js');
        const isSkipped = SKIPPED_MODULES.has(file);
        if (!isScript || isSkipped) {continue;}
        const modulePath = path.join(DIST, file);
        const moduleExports = require(modulePath);
        const exportedValues = Object.values(moduleExports);
        for (const exported of exportedValues) {
            const isFunction = typeof exported === 'function';
            if (isFunction && exported.prototype) {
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
    const freshQuestioner = QuestionerFactory.create(questionerType);
    const seen = new Set();
    collectQuestions(freshQuestioner, index, seen);
    questionIndexes.set(questionerType, index);
    return index;
}

/**
Walks a fresh questioner and keys every Question it holds.
*/
function collectQuestions(value, index, seen) {
    const isUnseenObject = isObject(value) && !seen.has(value);
    if (!isUnseenObject) {return;}
    seen.add(value);

    if (value instanceof CLASSES.Question) {
        const key = questionKey(value);
        index.set(key, value);
        return;
    }
    const nestedValues = Object.values(value);
    for (const nested of nestedValues) {collectQuestions(nested, index, seen);}
}

/**
Tags a class instance with its name and copies its own fields. Two values do
not travel as themselves: the game's reference to the console, which is not
data, and a Question, which travels as a key into the bank it came from.
*/
function tagValue(key, value) {
    if (key === 'console') {return;}
    const isPlainData = !isObject(value) || Array.isArray(value);
    if (isPlainData) {return value;}

    const name = Object.getPrototypeOf(value)?.constructor?.name;
    const isPlainObject = !name || name === 'Object';
    if (isPlainObject) {return value;}
    if (name === 'Question') {
        const key = questionKey(value);
        return { q: key };
    }
    return { ...value, __class: name };
}

/**
Puts back what tagValue took out. Records a key the bank no longer holds.
*/
function restoreValue(index, missing, key, value) {
    if (!isObject(value)) {return value;}

    if (value.q !== undefined) {
        const question = index.get(value.q);
        if (!question) {missing.push(value.q);}
        return question;
    }
    if (value.__class === undefined) {return value;}

    const constructor = CLASSES[value.__class];
    if (!constructor) {
        const message = `No domain class named ${value.__class}`;
        throw new Error(message);
    }
    delete value.__class;
    const restored = Object.setPrototypeOf(value, constructor.prototype);
    return restored;
}

/**
The whole session as one base64 string, small enough to write per request.
*/
function encodeSession(session) {
    const json = JSON.stringify(session, tagValue);
    const jsonBytes = Buffer.from(json);
    const compressed = gzipSync(jsonBytes);
    const encoded = compressed.toString('base64');
    return encoded;
}

/**
The session a snapshot holds, or null when the bank it was taken against has
changed underneath it. A caller treats null as a session that is gone, which
is the outcome a deploy already has.
*/
function decodeSession(encoded) {
    const compressed = Buffer.from(encoded, 'base64');
    const jsonBytes = gunzipSync(compressed);
    const text = jsonBytes.toString();

    // Parsed twice, because the reviver runs innermost first and reaches a
    // question key before it reaches the quiz that key belongs to. The text is
    // small now that questions travel as keys, so the second pass is cheap.
    const { questionerType } = JSON.parse(text);
    const index = questionIndex(questionerType);
    const missing = [];

    const session = JSON.parse(text, (key, value) => {
        const restored = restoreValue(index, missing, key, value);
        return restored;
    });
    if (missing.length > 0) {return absent;}

    session.game.console = console;
    return session;
}

module.exports = { encodeSession, decodeSession, questionIndex };
