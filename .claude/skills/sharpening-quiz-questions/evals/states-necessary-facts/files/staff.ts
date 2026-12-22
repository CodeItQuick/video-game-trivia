import type { RawQuestion } from '../questioners/tiered-questioner.js';

const staffQuestions: RawQuestion[] = [
    {
        setup: 'Your test passes when you run it alone. In the suite it runs right after test_create_user, and there it fails.',
        question: 'What is the most likely cause?',
        a: 'Runner bug',
        b: 'Timing jitter',
        c: 'Leftover data',
        e: 'Duplicate coverage',
        mmr: 1000,
        tags: ['Test Isolation', 'Diagnosis'],
        explanation: 'The test passes alone and fails after one specific test, so the earlier test leaves data behind ' +
            'that this test reads.'
    },
    {
        setup: 'Your team believes it spends about half of its working time on testing.',
        question: 'What did measurement of real developers show?',
        a: 'About half',
        b: 'About three quarters',
        c: 'About a quarter',
        e: 'Nearly all',
        mmr: 1000,
        tags: ['Test Effort', 'Calibration'],
        explanation: 'Measured developers spent about a quarter of their time on testing, and estimated about half.'
    },
];

export default staffQuestions;
