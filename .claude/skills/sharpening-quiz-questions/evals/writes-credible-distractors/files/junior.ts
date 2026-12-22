const juniorQuestions = [
    {
        setup: 'Your team starts to run the tests in a random order. On some days three tests fail. Each of the three passes when it runs first.',
        question: 'What is the most likely cause?',
        a: 'A CSS color',
        b: 'A typing error in the wiki',
        c: 'State that an earlier test changed',
        e: 'The office network password',
        mmr: 100,
        tags: ['Flaky Tests', 'Test Isolation'],
    },
    {
        setup: 'Your suite runs 95% of the lines of the code. A defect still reaches production, in a line that the suite runs.',
        question: 'Why did the suite miss the defect?',
        a: 'The tests were written on a Friday',
        b: 'The code has too many comments',
        c: 'The tests run the line and do not check its result',
        e: 'The database is too large',
        mmr: 110,
        tags: ['Coverage', 'Assertions'],
    },
    {
        setup: 'Of the 900 tests in your suite, 40 fail at random. The code does not change between the runs. Your team has one day for this problem.',
        question: 'What do you do first?',
        a: 'Buy a faster laptop',
        b: 'Rename the tests',
        c: 'Group the failures by their cause, and fix the most common cause',
        e: 'Write a blog post',
        mmr: 120,
        tags: ['Flaky Tests', 'Continuous Integration'],
    },
];

export default juniorQuestions;
