import { describe, expect, it } from 'vitest';
import { issuesOf, loadRules } from '../../scripts/question-rules/engine.mjs';

const rules = await loadRules();

describe.each(rules)('$id: $title', rule => {
    it('gives no issue for the example that passes', () => {
        const issues = issuesOf(rule, ...[rule.passes].flat());

        expect(issues).toEqual([]);
    });

    it('gives an issue for the example that fails', () => {
        const issues = issuesOf(rule, ...[rule.fails].flat());

        expect(issues).not.toEqual([]);
    });
});
