// The test checks what create() stored.
it('stores a session', () => {
    const created = store.create('abc', 'developer');
    expect(store.get('abc')).toBe(created);
});
