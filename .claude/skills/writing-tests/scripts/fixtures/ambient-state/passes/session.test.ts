// Fake timers fix the clock, so Date.now() returns the same value on every run.
beforeEach(() => vi.useFakeTimers().setSystemTime(new Date('2026-11-01')));

it('keeps a fresh session', () => {
    session.createdAt = Date.now();
    expect(store.cleanup()).toEqual([]);
});
