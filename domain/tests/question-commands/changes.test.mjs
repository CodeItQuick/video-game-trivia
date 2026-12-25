import { describe, expect, it } from 'vitest';
import { changedTargets, isRuleChanged, skillsToCheck } from '../../scripts/changes.mjs';

describe('skillsToCheck', () => {
    it('names the question skill of a changed file, and no other skill', () => {
        const files = ['.claude/skills/reviewing-question-clarity/references/brief.md', '.claude/skills/adding-a-quiz/SKILL.md'];

        expect(skillsToCheck(files)).toEqual(['reviewing-question-clarity']);
    });

    it('names each question skill when the list of assessment types changed', () => {
        expect(skillsToCheck(['domain/src/question-intent.ts'])).toEqual([
            'sharpening-quiz-questions', 'evidence-based-practice-questions', 'keying-a-bank-to-its-ledger',
            'converting-a-bank-to-categories', 'research-backed-questions', 'reviewing-question-clarity', 'designing-learning-objectives',
        ]);
    });
});

describe('changedTargets', () => {
    it('leaves out a question skill that did not change, and keeps a name that the check must refuse', () => {
        const targets = ['/skills/reviewing-question-clarity', '/skills/sharpening-quiz-questions/SKILL.md', '/skills/adding-a-quiz'];

        expect(changedTargets(targets, ['sharpening-quiz-questions'])).toEqual(['/skills/sharpening-quiz-questions/SKILL.md', '/skills/adding-a-quiz']);
    });
});

describe('isRuleChanged', () => {
    it.each([
        ['the code of a rule', 'domain/scripts/question-rules/rules/qq001.mjs', true],
        ['the settings of a rule', 'domain/scripts/question-rules/rules/qq001.json', true],
        ['a script of a skill that a rule imports', '.claude/skills/sharpening-quiz-questions/scripts/word-budgets.json', true],
        ['a fixture', 'docs/question-quality/fixtures/tuning-questions.ts', true],
        ['the guide of the rules', 'domain/scripts/question-rules/README.md', false],
        ['a bank', 'domain/src/devops-questions/rookie.ts', false],
    ])('%s: %s gives %s', (_, file, expected) => {
        expect(isRuleChanged([file])).toBe(expected);
    });
});
