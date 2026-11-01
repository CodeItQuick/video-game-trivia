// A rename does not clear the copy: the validator compares bodies.
function beginQuiz(page) {
    return page.click('#start');
}

it('starts the second quiz', () => {
    expect(beginQuiz(secondPage)).toBe(true);
});
