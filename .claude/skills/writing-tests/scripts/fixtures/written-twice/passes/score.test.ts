// Each test checks a different behavior.
it('scores a correct answer', () => {
    expect(scoreOf(correctAnswer)).toBe(1);
});

it('scores a wrong answer as zero', () => {
    expect(scoreOf(wrongAnswer)).toBe(0);
});
