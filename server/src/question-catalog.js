const { bankQuestions, reportedTags } = require('./domain/dist/questioners/player-questioner');
const { REGISTERED_QUESTIONER_TYPES } = require('./domain/dist/questioners/questioner-factory');
const { questionKey } = require('./domain/dist/question-key');
const { absent } = require('./absent.json');

/**
The questions of every tiered bank by key and by claim. The learning loop reads
content through this file only, so E83 has one place to move to the database.

A bank is built the first time it is asked for. A quiz with no bank, such as
Folklore, holds nothing here, so its questions can be read again and not
practiced.
*/
const banks = new Map();
const NO_BANK = { byKey: new Map(), byClaim: new Map() };

/**
The slots of a question that a player sees. Slot 2 is the right one.
*/
const ANSWER_SLOTS = [0, 1, 2, 4];
const RIGHT_SLOT = 2;

const claimOf = question => question.citations().find(citation => citation.role === 'key')?.claimId ?? absent;

function bankFor(questionerType) {
    const cached = banks.get(questionerType);
    if (cached) {return cached;}
    // Not cached: the name can come from a request, and the cache never shrinks.
    if (!REGISTERED_QUESTIONER_TYPES.includes(questionerType)) {return NO_BANK;}
    const questions = bankQuestions(questionerType) ?? [];
    const byKey = new Map();
    const byClaim = new Map();
    for (const question of questions) {
        const key = questionKey(question);
        const entry = { key, questionerType, question, claimId: claimOf(question), topic: reportedTags(questionerType, question)[0] ?? absent };
        byKey.set(key, entry);
        if (entry.claimId) {byClaim.set(entry.claimId, [...(byClaim.get(entry.claimId) ?? []), entry]);}
    }
    const bank = { byKey, byClaim };
    banks.set(questionerType, bank);
    return bank;
}

const entryFor = (questionerType, key) => bankFor(questionerType).byKey.get(key);

/**
The questions that test one item: every question on its claim, or the question
itself when it cites none. Empty once the bank holds none of them.
*/
function questionsFor({ questionerType, claimId, questionKey: key }) {
    if (claimId) {return bankFor(questionerType).byClaim.get(claimId) ?? [];}
    const entry = entryFor(questionerType, key);
    return entry ? [entry] : [];
}

module.exports = { ANSWER_SLOTS, RIGHT_SLOT, claimOf, entryFor, questionsFor };
