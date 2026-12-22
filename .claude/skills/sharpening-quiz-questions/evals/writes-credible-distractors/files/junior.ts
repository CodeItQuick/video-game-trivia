const juniorQuestions = [
    {
        setup: 'Your test passes when you run it alone. In the suite it runs right after test_create_user, and there it fails.',
        question: 'What is the most likely cause?',
        a: 'A CSS color',
        b: 'A typing error in the wiki',
        c: 'Data that the earlier test left behind',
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
        setup: 'A test fails about one run in twenty. The code does not change between the runs. The test blocks each merge of the team when it fails.',
        question: 'What do you do with the test first?',
        a: 'Buy a faster laptop',
        b: 'Rename the test',
        c: 'Move it out of the blocking suite, and open a ticket for its cause',
        e: 'Write a blog post',
        mmr: 120,
        tags: ['Flaky Tests', 'Continuous Integration'],
    },
];

export default juniorQuestions;
