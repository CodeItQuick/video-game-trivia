import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { changedQuestions } from '../../scripts/bank-history.mjs';
import { bankFolders, readBanks } from '../../scripts/read-bank.mjs';
import { Repository } from './repository.mjs';

const ROOKIE = 'domain/src/area-questions/rookie.ts';
const STAFF = 'domain/src/area-questions/staff.ts';
const OTHER_BANK = 'domain/src/other-questions/staff.ts';
const answers = { a: 'one', b: 'two', c: 'three', e: 'four' };
const stays = { ...answers, question: 'Which one stays?' };
const moves = { ...answers, question: 'Which one moves?' };
const old = { ...answers, question: 'Which one is old?' };

describe('changedQuestions', { timeout: 60_000 }, () => {
    let repository;

    beforeEach(() => {
        repository = new Repository();
        repository.writeBank([stays, moves], ROOKIE);
        repository.writeBank([old], STAFF);
        repository.writeBank([old], OTHER_BANK);
        repository.commit();
        repository.writeBank([stays], ROOKIE);
    });

    afterEach(() => {
        repository.remove();
    });

    const changedNow = () => {
        const files = bankFolders(repository.root).flatMap(folder => readBanks(folder).banks);
        const questions = files.flatMap(one => one.questions);
        return [...changedQuestions(repository.root, 'main', questions)].map(one => `${one.bank} ${one.question}`);
    };

    it('leaves out a question that moved to another file of its bank', () => {
        repository.writeBank([old, moves], STAFF);

        expect(changedNow()).toEqual([]);
    });

    it('leaves out a question that moved to a new file of its bank', () => {
        repository.writeBank([moves], 'domain/src/area-questions/senior.ts');

        expect(changedNow()).toEqual([]);
    });

    it('holds a question that moved and changed', () => {
        repository.writeBank([old, { ...moves, c: 'five' }], STAFF);

        expect(changedNow()).toEqual(['area-questions Which one moves?']);
    });

    it('holds a question that moved to another bank, because its evidence is in another ledger', () => {
        repository.writeBank([old, moves], OTHER_BANK);

        expect(changedNow()).toEqual(['other-questions Which one moves?']);
    });
});
