// The same helper body in two spec files: a change can reach one copy only.
function startQuiz(page) {
    return page.click('#start');
}

it('starts the first quiz', () => {
    expect(startQuiz(firstPage)).toBe(true);
});
