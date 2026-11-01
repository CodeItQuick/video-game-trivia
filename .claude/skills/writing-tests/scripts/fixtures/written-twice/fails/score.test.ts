// The second test checks nothing that the first does not.
it('scores a correct answer', () => {
    expect(scoreOf(correctAnswer)).toBe(1);
});

it('gives a point for a right answer', () => {
    expect(scoreOf(correctAnswer)).toBe(1);
});
