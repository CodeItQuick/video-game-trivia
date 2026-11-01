import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkFile, definitionsIn, duplicatedHelpers, sameNameHelpers } from './validate-tests.mjs';

const filesOf = sources => new Map(Object.entries(sources).map(([file, source]) => [file, definitionsIn(source)]));

test('a helper renamed in its second spec file is still a copy', () => {
    const files = filesOf({
        'a.test.ts': 'function startQuiz(page) {\n    return page.click("#start");\n}\n',
        'b.test.ts': 'function beginQuiz(page) {\n    // the same, renamed\n    return page.click("#start");\n}\n',
    });

    assert.deepEqual(duplicatedHelpers(files), [
        'startQuiz / beginQuiz: same body in 2 spec files — a.test.ts, b.test.ts',
    ]);
});

test('a constant that differs only in its string is not a copy', () => {
    const files = filesOf({
        'a.test.ts': "const HOST = 'http://a';\n",
        'b.test.ts': "const HOST = 'http://b';\n",
    });

    assert.deepEqual(duplicatedHelpers(files), []);
});

test('a constant computed from imports is not compared', () => {
    const files = filesOf({
        'a.test.js': 'const require = createRequire(import.meta.url);\nconst bank = [...juniorQuestions];\n',
        'b.test.js': 'const require = createRequire(import.meta.url);\nconst bank = [...juniorQuestions];\n',
    });

    assert.deepEqual(duplicatedHelpers(files), []);
});

test('one helper name with two bodies is a warning, not a copy', () => {
    const files = filesOf({
        'a.test.js': 'async function sit(count) {\n    return count;\n}\n',
        'b.test.js': 'async function sit(playerId, count) {\n    return [playerId, count];\n}\n',
    });

    assert.deepEqual(duplicatedHelpers(files), []);
    assert.deepEqual(sameNameHelpers(files), ['sit: different bodies in 2 spec files — a.test.js, b.test.js']);
});

test('a weak assertion inside a test is reported on its line', () => {
    const source = "it('stores a session', () => {\n    expect(store.get('abc')).toBeDefined();\n    expect(typeof session.createdAt).toBe('number');\n});\n";

    assert.deepEqual(checkFile('s.test.js', source).weak, [
        's.test.js:2: toBeDefined()',
        's.test.js:3: expect(typeof …)',
    ]);
});
