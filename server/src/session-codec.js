const fs = require('node:fs');
const { join } = require('node:path');
const { gzipSync, gunzipSync } = require('node:zlib');

const DIST = join(__dirname, 'domain/dist');

// index.js runs a game and calls process.exit; game-runner.js opens readline.
const SKIPPED_MODULES = new Set(['index.js', 'game-runner.js']);

/**
 * Every domain class that can appear inside a session, by name. A snapshot
 * stores the name and the own fields, so restoring only has to put the
 * prototype back. Built by scanning the built domain rather than by a hand
 * written list, so a new questioner needs no edit here.
 */
const CLASSES = buildClassRegistry();

function buildClassRegistry() {
    const registry = {};
    for (const file of fs.readdirSync(DIST)) {
        if (!file.endsWith('.js') || SKIPPED_MODULES.has(file)) continue;
        for (const exported of Object.values(require(join(DIST, file)))) {
            if (typeof exported === 'function' && exported.prototype) {
                registry[exported.name] = exported;
            }
        }
    }
    return registry;
}

/**
 * Tags a class instance with its name and copies its own fields. The game holds
 * a reference to the console, which is not data, so that key is dropped and put
 * back on restore.
 */
function tagClass(key, value) {
    if (key === 'console') return undefined;
    if (value === null || typeof value !== 'object' || Array.isArray(value)) return value;

    const name = Object.getPrototypeOf(value)?.constructor?.name;
    if (!name || name === 'Object') return value;
    return { ...value, __class: name };
}

function restoreClass(key, value) {
    if (value === null || typeof value !== 'object' || !value.__class) return value;

    const constructor = CLASSES[value.__class];
    if (!constructor) throw new Error(`No domain class named ${value.__class}`);
    delete value.__class;
    return Object.setPrototypeOf(value, constructor.prototype);
}

/**
 * The whole session as one base64 string. Gzip is worth the milliseconds: the
 * questioner still holds every unasked question, so a developer sitting is
 * hundreds of kilobytes of question text before compression.
 *
 * ponytail: whole-graph snapshot on every mutating request. Snapshot only the
 * asked stems if the payload or the round trip starts to show.
 */
function encodeSession(session) {
    return gzipSync(Buffer.from(JSON.stringify(session, tagClass))).toString('base64');
}

function decodeSession(encoded) {
    const session = JSON.parse(gunzipSync(Buffer.from(encoded, 'base64')).toString(), restoreClass);
    session.game.console = console;
    return session;
}

module.exports = { encodeSession, decodeSession };
