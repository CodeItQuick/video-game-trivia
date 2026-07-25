import { describe, it, expect } from 'vitest';
import { drawThreePerFactor, interleaveByFactor } from '../src/work-style-questioner.js';
import { workStyleBank } from '../src/work_style_questions/index.js';
import { WORK_STYLE_FACTORS } from '../src/work_style_questions/work-style-question.js';

describe('drawThreePerFactor', () => {
    it('draws exactly 27 questions', () => {
        expect(drawThreePerFactor(workStyleBank)).toHaveLength(27);
    });

    it('draws exactly 3 from each of the nine factors', () => {
        const drawn = drawThreePerFactor(workStyleBank);
        for (const factor of WORK_STYLE_FACTORS) {
            const count = drawn.filter(q => q.factor === factor).length;
            expect(count, `factor ${factor}`).toBe(3);
        }
    });

    it('never repeats a question within a draw', () => {
        const drawn = drawThreePerFactor(workStyleBank);
        const texts = drawn.map(q => q.question);
        expect(new Set(texts).size).toBe(27);
    });

    it('draws only questions that exist in the bank', () => {
        const drawn = drawThreePerFactor(workStyleBank);
        const bankTexts = new Set(workStyleBank.map(q => q.question));
        for (const question of drawn) {
            expect(bankTexts.has(question.question)).toBe(true);
        }
    });

    it('leaves the bank untouched', () => {
        const before = workStyleBank.length;
        drawThreePerFactor(workStyleBank);
        expect(workStyleBank).toHaveLength(before);
    });

    it('varies the draw across calls', () => {
        // Communication has 15 questions; 20 draws landing on an identical
        // trio every time would mean the shuffle is not working.
        const signatures = new Set<string>();
        for (let i = 0; i < 20; i++) {
            const drawn = drawThreePerFactor(workStyleBank);
            signatures.add(
                drawn.filter(q => q.factor === 'communication').map(q => q.question).sort().join('|')
            );
        }
        expect(signatures.size).toBeGreaterThan(1);
    });
});
describe('interleaveByFactor', () => {
    it('preserves all 27 drawn questions', () => {
        const drawn = drawThreePerFactor(workStyleBank);
        const ordered = interleaveByFactor(drawn);
        expect(ordered).toHaveLength(27);
        expect(new Set(ordered.map(q => q.question)).size).toBe(27);
    });

    it('puts all nine factors in each window of nine', () => {
        const ordered = interleaveByFactor(drawThreePerFactor(workStyleBank));
        for (const start of [0, 9, 18]) {
            const window = ordered.slice(start, start + 9);
            expect(new Set(window.map(q => q.factor)).size, `window at ${start}`).toBe(9);
        }
    });

    it('never places two questions of the same factor back to back', () => {
        // Run repeatedly: the round boundary is the only place a collision can
        // occur, and the factor order is reshuffled each round.
        for (let attempt = 0; attempt < 50; attempt++) {
            const ordered = interleaveByFactor(drawThreePerFactor(workStyleBank));
            for (let i = 1; i < ordered.length; i++) {
                expect(ordered[i]?.factor, `attempt ${attempt}, index ${i}`).not.toBe(ordered[i - 1]?.factor);
            }
        }
    });
});
