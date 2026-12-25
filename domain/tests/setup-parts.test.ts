import { describe, expect, it } from 'vitest';
import { setupParts } from '../src/setup-parts.js';

describe('setupParts', () => {
    it('gives the text and the blocks in their order', () => {
        const parts = setupParts('The job fails.\n```log\n02:00 start\n\n  02:01 stop\n```\nIt reads this:\n```json\n{}\n```');

        expect(parts).toEqual([
            { kind: 'text', text: 'The job fails.' },
            { kind: 'block', text: '02:00 start\n\n  02:01 stop', language: 'log' },
            { kind: 'text', text: 'It reads this:' },
            { kind: 'block', text: '{}', language: 'json' },
        ]);
    });

    it('gives a setup with no block as one text', () => {
        const parts = setupParts('Your test uses `retry`. It passes.');

        expect(parts).toEqual([{ kind: 'text', text: 'Your test uses `retry`. It passes.' }]);
    });

    it('gives no part for an empty setup', () => {
        const parts = setupParts('');

        expect(parts).toEqual([]);
    });

    it.each([
        ['never closes', '```log\n02:00 start'],
        ['names no language', '```\n02:00 start\n```'],
        ['names an unknown language', '```cobol\nSTOP RUN.\n```'],
        ['names a property of each object', '```constructor\nx\n```'],
    ])('keeps a block that %s as text, with its fence', (_, setup) => {
        const parts = setupParts(setup);

        expect(parts).toEqual([{ kind: 'text', text: setup }]);
    });
});
