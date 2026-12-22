// The defects of QUIZ-1198 that a rule must find. Each one was in a bank, and a person confirmed it.
import path from 'node:path';
import { expect, it } from 'vitest';
import { issuesOf, loadRules } from '../../scripts/question-rules/engine.mjs';
import { readBankFile } from '../../scripts/read-bank.mjs';

const FIXTURES = path.join(import.meta.dirname, '../../../docs/question-quality/fixtures');
const reviewed = readBankFile(path.join(FIXTURES, 'reviewed-questions.ts')).questions;
const corrected = readBankFile(path.join(FIXTURES, 'corrected-questions.ts')).questions;

it.each([
    ['LiveBench', 'QQ002', 'e'],
    ['Model stability', 'QQ005', 'c'],
    ['Privacy policies', 'QQ006', 'c'],
])('%s has a %s issue, and its corrected version has none', async (name, id, field) => {
    const [rule] = await loadRules([id]);

    const before = issuesOf(rule, reviewed.find(one => one.fixture === name));
    const after = issuesOf(rule, corrected.find(one => one.corrects === name));

    expect(before.map(issue => issue.field)).toEqual([field]);
    expect(after).toEqual([]);
});
