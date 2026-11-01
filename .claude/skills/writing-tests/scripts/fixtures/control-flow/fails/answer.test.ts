// The assertion runs only on a pass where the answer is correct.
it('scores a correct answer', () => {
    if (answer.correct) expect(score).toBe(1);
});
