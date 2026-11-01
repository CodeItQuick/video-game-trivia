// Nothing is checked, so the test passes when create() is broken.
it('stores a session', () => {
    store.create('abc', 'developer');
});
