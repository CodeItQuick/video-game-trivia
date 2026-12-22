import type { RawQuestion } from '../questioners/tiered-questioner.js';

const midQuestions: RawQuestion[] = [
    {
        question: 'Your team\'s end-to-end suite takes 50 minutes and fails about once a day for reasons nobody can reproduce, so developers have started to merge without waiting for it. What should the team do first?',
        a: 'Buy faster build machines so the suite finishes sooner and developers wait for it',
        b: 'Make the suite a required check so that nobody is able to merge without it',
        c: 'Find the tests that fail without a code change, and move them out of the blocking suite',
        e: 'Rewrite the end-to-end suite as unit tests so that it cannot fail at random',
        mmr: 500,
        tags: ['Flaky Tests', 'CI'],
        explanation: 'Developers stopped trusting the suite because it fails at random. The first step is to find the ' +
            'flaky tests and take them out of the blocking path, so that a red build means a real defect again.'
    },
    {
        question: 'A teammate proposes a rule that every pull request must raise line coverage, and argues that this will make the product more reliable. What does the evidence on coverage say about that argument?',
        a: 'Coverage is a strong predictor of reliability, so the rule will work as proposed',
        b: 'Coverage has no relation to defects at all, so the number should not be tracked',
        c: 'Coverage is only weakly related to how many defects a suite finds, so the rule can raise the number without the reliability',
        e: 'Coverage matters only above 90 percent, so the rule should start there',
        mmr: 500,
        tags: ['Coverage', 'Evidence'],
        explanation: 'Studies find a weak to moderate relation between coverage and the defects that a suite finds, ' +
            'once the size of the suite is controlled. A rule on the number can be met with tests that assert little.'
    },
];

export default midQuestions;
