import { describe } from 'node:test';
import { check, fails, passes, spec } from './validator-cli.mjs';

describe('3. An input that the test does not control', () => {
    describe('the clock', () => {
        check('fails on Date.now(), which moves between runs', spec`
            it('keeps a fresh session', () => {
                session.createdAt = Date.now();
                expect(store.cleanup()).toEqual([]);
            });
        `, fails(1, { ambient: ['spec.test.ts:2: Date.now() inside a test body, and the file does not control it'] }));

        check('fails on new Date() with no argument', spec`
            it('keeps a fresh session', () => {
                session.createdAt = new Date();
                expect(store.cleanup()).toEqual([]);
            });
        `, fails(1, { ambient: ['spec.test.ts:2: new Date() inside a test body, and the file does not control it'] }));

        check('fails when the fake timers are only in a comment', spec`
            // vi.useFakeTimers() runs in the setup file.
            it('keeps a fresh session', () => {
                session.createdAt = Date.now();
                expect(store.cleanup()).toEqual([]);
            });
        `, fails(1, { ambient: ['spec.test.ts:3: Date.now() inside a test body, and the file does not control it'] }));

        check('passes when fake timers fix the clock, and an afterEach restores it', spec`
            beforeEach(() => vi.useFakeTimers().setSystemTime(new Date('2026-11-01')));
            afterEach(() => vi.useRealTimers());

            it('keeps a fresh session', () => {
                session.createdAt = Date.now();
                expect(store.cleanup()).toEqual([]);
            });
        `, passes(1));

        check('passes with jest fake timers, restored the same way', spec`
            beforeEach(() => jest.useFakeTimers());
            afterEach(() => jest.useRealTimers());

            it('keeps a fresh session', () => {
                session.createdAt = Date.now();
                expect(store.cleanup()).toEqual([]);
            });
        `, passes(1));

        check('passes on a fixed date, which is the same on every run', spec`
            it('keeps a fresh session', () => {
                session.createdAt = new Date('2026-11-01');
                expect(store.cleanup()).toEqual([]);
            });
        `, passes(1));
    });

    describe('the random draw', () => {
        check('fails on Math.random(), which draws again on every run', spec`
            it('picks a question', () => {
                const pick = Math.random();
                expect(questionAt(pick)).toBe(firstQuestion);
            });
        `, fails(1, { ambient: ['spec.test.ts:2: Math.random() inside a test body, and the file does not control it'] }));

        check('fails when the file fakes only the clock, which does not fix the draw', spec`
            beforeEach(() => vi.useFakeTimers());
            afterEach(() => vi.useRealTimers());

            it('picks a question', () => {
                const pick = Math.random();
                expect(questionAt(pick)).toBe(firstQuestion);
            });
        `, fails(1, { ambient: ['spec.test.ts:5: Math.random() inside a test body, and the file does not control it'] }));

        check('passes when a spy fixes the draw, and an afterEach restores it', spec`
            beforeEach(() => vi.spyOn(Math, 'random').mockReturnValue(0));
            afterEach(() => vi.restoreAllMocks());

            it('picks a question', () => {
                const pick = Math.random();
                expect(questionAt(pick)).toBe(firstQuestion);
            });
        `, passes(1));
    });
});
