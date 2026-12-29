import { describe, expect, it } from 'vitest';
import { isRuleChanged } from '../../scripts/changes.mjs';

describe('isRuleChanged', () => {
    it.each([
        ['the code of a rule', 'domain/scripts/question-rules/rules/qq001.mjs', true],
        ['the settings of a rule', 'domain/scripts/question-rules/rules/qq001.json', true],
        ['a helper that a rule imports', 'domain/scripts/question-text.mjs', true],
        ['a script of a skill that a rule imports', '.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs', true],
        ['a fixture', 'domain/tests/fixtures/questions/tuning-questions.ts', true],
        ['the guide of the rules', 'domain/scripts/question-rules/README.md', false],
        ['a bank', 'domain/src/devops-questions/rookie.ts', false],
    ])('%s: %s gives %s', (_, file, expected) => {
        expect(isRuleChanged([file])).toBe(expected);
    });
});
