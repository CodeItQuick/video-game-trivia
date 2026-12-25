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

    // QUIZ-1345.
    it('gives a table and a list between the texts', () => {
        const parts = setupParts('Two caches:\n| Cache | Hit rate |\n| --- | --- |\n| Local | 90% |\n| Shared | 60% |\nThen this happens:\n1. A deploy starts.\n2. Version 2. 1 fails.\nThe site is down.');

        expect(parts).toEqual([
            { kind: 'text', text: 'Two caches:' },
            { kind: 'table', header: ['Cache', 'Hit rate'], rows: [['Local', '90%'], ['Shared', '60%']] },
            { kind: 'text', text: 'Then this happens:' },
            { kind: 'list', items: ['A deploy starts.', 'Version 2. 1 fails.'] },
            { kind: 'text', text: 'The site is down.' },
        ]);
    });

    it('keeps the rows and the steps inside a block as its lines', () => {
        const parts = setupParts('```log\n| a | b |\n| --- | --- |\n| 1 | 2 |\n1. one\n2. two\n```');

        expect(parts).toEqual([{ kind: 'block', text: '| a | b |\n| --- | --- |\n| 1 | 2 |\n1. one\n2. two', language: 'log' }]);
    });

    it('reads a list of ten steps', () => {
        const parts = setupParts('1. a\n2. b\n3. c\n4. d\n5. e\n6. f\n7. g\n8. h\n9. i\n10. j');

        expect(parts).toEqual([{ kind: 'list', items: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'] }]);
    });

    it('gives no part for an empty setup', () => {
        const parts = setupParts('');

        expect(parts).toEqual([]);
    });

    it.each([
        ['a block that never closes', '```log\n02:00 start'],
        ['a block that names no language', '```\n02:00 start\n```'],
        ['a block that names an unknown language', '```cobol\nSTOP RUN.\n```'],
        ['a block that names a property of each object', '```constructor\nx\n```'],
        ['a table with a short row', '| a | b |\n| --- | --- |\n| 1 | 2 |\n| 3 |'],
        ['a table with a short line below the header', '| a | b |\n| --- |\n| 1 | 2 |'],
        ['a table with no line below the header', '| a | b |\n| 1 | 2 |'],
        ['a table with no row', '| a | b |\n| --- | --- |'],
        ['a list with a gap', '1. one\n2. two\n4. four'],
        ['a list of one item', '1. one'],
        ['a list that starts at 2', '2. two\n3. three'],
    ])('keeps %s as text', (_, setup) => {
        const parts = setupParts(setup);

        expect(parts).toEqual([{ kind: 'text', text: setup }]);
    });
});
