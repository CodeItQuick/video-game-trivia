// Assert the condition too, so every assertion runs on every pass.
it('scores a correct answer', () => {
    expect(answer.correct).toBe(true);
    expect(score).toBe(1);
});
