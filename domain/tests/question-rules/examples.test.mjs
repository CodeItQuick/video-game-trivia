import { describe, expect, it } from 'vitest';
import { issuesOf, loadRules } from '../../scripts/question-rules/engine.mjs';

const rules = await loadRules();
const CATEGORIES = [
    'factual-correctness', 'one-defensible-answer', 'sufficient-information', 'comprehension', 'practical-relevance',
    'distractor-quality', 'guess-resistance', 'brevity', 'consistent-style',
];

describe.each(rules)('$id: $title', rule => {
    it('has a defect category of precedence.md', () => {
        expect(CATEGORIES).toContain(rule.category);
    });

    it('gives no issue for the example that passes', () => {
        const issues = issuesOf(rule, ...[rule.passes].flat());

        expect(issues).toEqual([]);
    });

    it('gives an issue for the example that fails', () => {
        const issues = issuesOf(rule, ...[rule.fails].flat());

        expect(issues).not.toEqual([]);
    });
});
