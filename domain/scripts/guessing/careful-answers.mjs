#!/usr/bin/env node
// Asks fresh agents for the most careful of four answers, and stores what they chose. QUIZ-1343.
//
//     node domain/scripts/guessing/careful-answers.mjs prepare <target ...> --out <folder> [--sample 100] [--size 25] [--seed <text>]
//     node domain/scripts/guessing/careful-answers.mjs collect <folder> [--store <file>]
//
// `prepare` writes prompt-<n>.md for each batch, and batches.json with the same items. No file names a
// question, a slot or a key. A person starts one fresh agent for each prompt. The agent writes
// replies/reply-<n>.json. `collect` checks each reply, and adds the choices to careful-choices.json, which
// guess-keys.mjs reads. With one bad or missing reply, it stores nothing and exits 1.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { parseArgs } from 'node:util';
import { readBanks } from '../read-bank.mjs';
import { choicesOf, itemBatches, promptOf, replyProblems } from './careful.mjs';

const USAGE = 'usage: careful-answers.mjs prepare <target ...> --out <folder> [--sample 100] [--size 25] [--seed <text>], or collect <folder> [--store <file>]';
const STORE = path.join(import.meta.dirname, 'careful-choices.json');
const readJson = file => JSON.parse(readFileSync(file, 'utf8'));
const replyFile = (folder, at) => path.resolve(folder, 'replies', `reply-${at + 1}.json`).replaceAll('\\', '/');

function prepare(targets, { out, sample, size, seed }) {
    const [count, perBatch] = [Number(sample), Number(size)];
    const areCounts = [count, perBatch].every(one => Number.isSafeInteger(one) && one > 0);
    if (!areCounts || !out || targets.length === 0) {throw new Error(USAGE);}
    // An old reply next to a new prompt gives its labels to other answers.
    if (existsSync(out) && readdirSync(out).length > 0) {throw new Error(`${out} is not empty. Name a new folder`);}
    const files = new Map(targets.flatMap(target => readBanks(target).banks).map(one => [path.resolve(one.file), one.questions]));
    const batches = itemBatches(files.values().toArray().flat(), { seed, count, size: perBatch });
    if (batches.length === 0) {throw new Error('the targets hold no question with a key');}
    mkdirSync(path.join(out, 'replies'), { recursive: true });
    writeFileSync(path.join(out, 'batches.json'), `${JSON.stringify({ seed, batches }, undefined, 1)}\n`);
    for (const [at, items] of batches.entries()) {
        const file = path.resolve(out, `prompt-${at + 1}.md`);
        writeFileSync(file, promptOf(items, replyFile(out, at)));
        console.log(`${file.replaceAll('\\', '/')}  ${items.length} item(s)`);
    }
}

function readReply(file, items) {
    try {
        const reply = readJson(file);
        return { reply, problems: replyProblems(reply, items).map(one => `${file}: ${one}`) };
    } catch (error) {
        return { problems: [`${file}: ${error.message}`] };
    }
}

function collect([folder], store) {
    if (!folder) {throw new Error(USAGE);}
    const { batches } = readJson(path.join(folder, 'batches.json'));
    const read = batches.map((items, at) => ({ items, ...readReply(replyFile(folder, at), items) }));
    const problems = read.flatMap(one => one.problems);
    if (problems.length > 0) {
        console.error([...problems, 'Nothing was stored.'].join('\n'));
        process.exitCode = 1;
        return;
    }
    const added = Object.assign({}, ...read.map(({ reply, items }) => choicesOf(reply, items)));
    const all = Object.entries({ ...readJson(store), ...added }).toSorted(([one], [two]) => one.localeCompare(two));
    writeFileSync(store, `${JSON.stringify(Object.fromEntries(all), undefined, 2)}\n`);
    console.log(`${Object.keys(added).length} choice(s) stored in ${store}, ${Object.values(added).filter(one => one === '').length} of them "none"`);
}

try {
    const { values, positionals } = parseArgs({
        allowPositionals: true,
        options: {
            out: { type: 'string' }, sample: { type: 'string', default: '100' }, size: { type: 'string', default: '25' },
            seed: { type: 'string', default: 'careful-1' }, store: { type: 'string', default: STORE },
        },
    });
    const [command, ...given] = positionals;
    if (command === 'prepare') {
        prepare(given, values);
    } else if (command === 'collect') {
        collect(given, values.store);
    } else {
        throw new Error(USAGE);
    }
} catch (error) {
    console.error(error.message);
    process.exitCode = 2;
}
