import type { RawQuestion } from '../questioners/tiered-questioner.js';

const juniorQuestions: RawQuestion[] = [
    {
        setup: 'Your team adds an AI assistant to code review. A manager asks if review quality changes.',
        question: 'What do studies report?',
        a: 'Harms, broadly',
        b: 'Neutral, largely',
        c: 'Helps, partially',
        e: 'Solves, fully',
        mmr: 250,
        tags: ['Review Assistants', 'Evidence'],
        explanation: 'Studies of AI review assistants report that the assistants find some defects that a human reviewer ' +
            'misses. The same studies report that the assistants miss other defects and raise false alarms. The help is ' +
            'real, and it is partial.'
    },
    {
        setup: 'A test fails on one run in ten. Your team wants to trust the suite again.',
        question: 'Which step would not be unhelpful?',
        a: 'Delete the test',
        b: 'Ignore the failure',
        c: 'Quarantine the test',
        e: 'Rerun until green',
        mmr: 250,
        tags: ['Flaky Tests', 'First Response'],
        explanation: 'A quarantine takes the flaky test out of the blocking suite and keeps it visible, so the team can ' +
            'find the cause. A deleted test loses its coverage. An ignored failure and a rerun both hide the defect.'
    },
    {
        setup: 'The LB sends requests to the BE, and it drops one in five under load.',
        question: 'What do you check first?',
        a: 'BE query plans',
        b: 'Client retry code',
        c: 'LB connection limits',
        e: 'DNS cache times',
        mmr: 250,
        tags: ['Load Balancing', 'Diagnosis'],
        explanation: 'The load balancer drops the requests before they reach the backend. Its connection limits and its ' +
            'health checks are the first place to look. The backend never receives the dropped requests, so its query ' +
            'plans cannot be the cause.'
    },
    {
        setup: 'You inherit a module with no tests. A release is due this week.',
        question: 'What do you test first, and how?',
        a: 'Getters, with mocks',
        b: 'Everything, by hand',
        c: 'Risky paths, end-to-end',
        e: 'Helpers, with snapshots',
        mmr: 250,
        tags: ['Test Strategy', 'Legacy Code'],
        explanation: 'With one week, the tests go where a failure costs the most. The paths with the highest risk get ' +
            'tests first. Getters and helpers rarely fail in a way that a customer sees.'
    },
    {
        setup: 'Your test passes when you run it alone. In the suite it runs right after test_create_user, and there it fails.',
        question: 'What is the most likely cause?',
        a: 'Runner bug',
        b: 'Timing jitter',
        c: 'Leftover data',
        e: 'Duplicate coverage',
        mmr: 250,
        tags: ['Test Isolation', 'Diagnosis'],
        explanation: 'The test passes alone and fails after one specific test, so the earlier test leaves data behind ' +
            'that this test reads.'
    },
    {
        setup: 'After a prompt change, the model shows lower stability.',
        question: 'What do you measure first?',
        a: 'Token cost',
        b: 'Response latency',
        c: 'Repeat-run agreement',
        e: 'Context length',
        mmr: 250,
        tags: ['Prompt Changes', 'Measurement'],
        explanation: 'Here, lower stability means that the model gives different answers when the same prompt runs ' +
            'again. The first measurement is how often two runs of one prompt agree.'
    },
];

export default juniorQuestions;
