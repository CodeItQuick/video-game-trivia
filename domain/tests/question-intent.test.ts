import { readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { DIFFICULTY_OF_TIER, tierOf } from '../src/question-intent.js';
import { readBankFile } from '../scripts/read-bank.mjs';

const SRC = path.join(__dirname, '../src');

describe('the tier of a bank file', () => {
    it('maps the four tiers to the four levels', () => {
        expect(DIFFICULTY_OF_TIER).toEqual({ junior: 'Beginner', mid: 'Intermediate', senior: 'Advanced', staff: 'Expert' });
    });

    it.each([
        ['devops-questions/sre.ts', 'mid'],
        ['observability-questions/sre.ts', 'senior'],
        ['system-design-questions/staff.ts', 'senior'],
        ['vibe-coding-questions/staff.ts', 'staff'],
        ['devops-questions/unknown.ts', undefined],
    ])('gives %s the tier %s', (file, tier) => {
        expect(tierOf(file)).toBe(tier);
    });

    // A bank with file names of its own needs a line in TIER_FILES.
    const banks = readdirSync(SRC).filter(name => name.endsWith('-questions')).map(name => ({
        name, files: readdirSync(path.join(SRC, name)).filter(file => readBankFile(path.join(SRC, name, file)).kind === 'bank'),
    })).filter(({ files }) => files.length > 0);

    it.each(banks)('gives each file of $name another tier', ({ name, files }) => {
        const tiers = new Set(files.map(file => tierOf(`${name}/${file}`)));

        expect(tiers).toEqual(new Set(['junior', 'mid', 'senior', 'staff']));
    });
});
