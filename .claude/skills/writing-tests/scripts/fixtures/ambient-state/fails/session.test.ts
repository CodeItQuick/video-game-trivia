// The clock moves between runs, so the test does not control its input.
it('keeps a fresh session', () => {
    session.createdAt = Date.now();
    expect(store.cleanup()).toEqual([]);
});
