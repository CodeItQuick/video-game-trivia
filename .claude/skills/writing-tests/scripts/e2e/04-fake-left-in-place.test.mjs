import { describe } from 'node:test';
import { check, fails, passes, spec } from './validator-cli.mjs';

describe('4. A fake, spy or stub left in place after the test', () => {
    describe('fake timers', () => {
        check('fails when nothing restores the real timers', spec`
            beforeEach(() => vi.useFakeTimers());

            it('expires the session', () => {
                vi.advanceTimersByTime(EIGHT_HOURS);
                expect(store.size).toBe(0);
            });
        `, fails(1, { leak: ['spec.test.ts:1: useFakeTimers() with no useRealTimers() in an afterEach or afterAll'] }));

        check('fails when the restore is at the end of the test, where a failed assertion skips it', spec`
            it('expires the session', () => {
                vi.useFakeTimers();
                vi.advanceTimersByTime(EIGHT_HOURS);
                expect(store.size).toBe(0);
                vi.useRealTimers();
            });
        `, fails(1, { leak: ['spec.test.ts:2: useFakeTimers() with no useRealTimers() in an afterEach or afterAll'] }));

        check('fails when a try/finally restores them, which is also control flow', spec`
            it('expires the session', () => {
                vi.useFakeTimers();
                try {
                    vi.advanceTimersByTime(EIGHT_HOURS);
                    expect(store.size).toBe(0);
                } finally {
                    vi.useRealTimers();
                }
            });
        `, fails(1, {
            controlFlow: ['spec.test.ts:3: try/catch inside a test body (test starts line 1)'],
            leak: ['spec.test.ts:2: useFakeTimers() with no useRealTimers() in an afterEach or afterAll'],
        }));

        check('passes when an afterEach restores them', spec`
            beforeEach(() => vi.useFakeTimers());
            afterEach(() => vi.useRealTimers());

            it('expires the session', () => {
                vi.advanceTimersByTime(EIGHT_HOURS);
                expect(store.size).toBe(0);
            });
        `, passes(1));

        check('passes when an afterAll restores timers that a beforeAll faked', spec`
            beforeAll(() => vi.useFakeTimers());
            afterAll(() => vi.useRealTimers());

            it('expires the session', () => {
                vi.advanceTimersByTime(EIGHT_HOURS);
                expect(store.size).toBe(0);
            });
        `, passes(1));
    });

    describe('spies', () => {
        check('fails when nothing restores the spy', spec`
            it('logs a failed save', () => {
                const log = vi.spyOn(console, 'error');
                save(brokenSession);
                expect(log).toHaveBeenCalledWith('save failed');
            });
        `, fails(1, { leak: ['spec.test.ts:2: spyOn() with no restoreAllMocks() or mockRestore() in an afterEach or afterAll'] }));

        check('fails when mockRestore is at the end of the test', spec`
            it('logs a failed save', () => {
                const log = vi.spyOn(console, 'error');
                save(brokenSession);
                expect(log).toHaveBeenCalledWith('save failed');
                log.mockRestore();
            });
        `, fails(1, { leak: ['spec.test.ts:2: spyOn() with no restoreAllMocks() or mockRestore() in an afterEach or afterAll'] }));

        check('passes when an afterEach restores all mocks', spec`
            afterEach(() => vi.restoreAllMocks());

            it('logs a failed save', () => {
                const log = vi.spyOn(console, 'error');
                save(brokenSession);
                expect(log).toHaveBeenCalledWith('save failed');
            });
        `, passes(1));

        check('passes when an afterEach restores the one spy', spec`
            let log;
            beforeEach(() => {
                log = vi.spyOn(console, 'error');
            });
            afterEach(() => log.mockRestore());

            it('logs a failed save', () => {
                save(brokenSession);
                expect(log).toHaveBeenCalledWith('save failed');
            });
        `, passes(1));
    });

    describe('stubbed globals', () => {
        check('fails when nothing unstubs the global', spec`
            it('shows the score', async () => {
                vi.stubGlobal('fetch', vi.fn().mockResolvedValue(scoreResponse));
                expect(await loadScore()).toBe(3);
            });
        `, fails(1, { leak: ['spec.test.ts:2: stubGlobal() with no unstubAllGlobals() in an afterEach or afterAll'] }));

        check('fails when the afterEach only restores mocks, which leaves globals stubbed', spec`
            afterEach(() => vi.restoreAllMocks());

            it('shows the score', async () => {
                vi.stubGlobal('fetch', vi.fn().mockResolvedValue(scoreResponse));
                expect(await loadScore()).toBe(3);
            });
        `, fails(1, { leak: ['spec.test.ts:4: stubGlobal() with no unstubAllGlobals() in an afterEach or afterAll'] }));

        check('passes when an afterEach unstubs all globals', spec`
            afterEach(() => vi.unstubAllGlobals());

            it('shows the score', async () => {
                vi.stubGlobal('fetch', vi.fn().mockResolvedValue(scoreResponse));
                expect(await loadScore()).toBe(3);
            });
        `, passes(1));
    });

    describe('stubbed environment', () => {
        check('fails when nothing unstubs the environment', spec`
            it('reads the database URL', () => {
                vi.stubEnv('DATABASE_URL', 'postgres://test');
                expect(databaseUrl()).toBe('postgres://test');
            });
        `, fails(1, { leak: ['spec.test.ts:2: stubEnv() with no unstubAllEnvs() in an afterEach or afterAll'] }));

        check('passes when an afterEach unstubs all environment variables', spec`
            afterEach(() => vi.unstubAllEnvs());

            it('reads the database URL', () => {
                vi.stubEnv('DATABASE_URL', 'postgres://test');
                expect(databaseUrl()).toBe('postgres://test');
            });
        `, passes(1));
    });
});
