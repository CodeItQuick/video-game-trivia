import type { RawQuestion } from '../questioners/tiered-questioner.js';

const midQuestions: RawQuestion[] = [
    {
        format: 'standard',
        setup: 'You add an expense on your laptop, and it is still there after you restart the laptop. On your phone, ' +
            'with the same login, the list stays empty.',
        question: 'When you look for the fault, where does the app most likely keep the expense that you added?',
        a: 'In the memory of the open page',
        b: 'In your account on the server',
        c: 'In the storage of the laptop browser',
        e: 'In the login that both devices share',
        mmr: 500,
        tags: ['Data Storage', 'Diagnosis'],
        explanation: 'The expense survives a restart, so it is not only in the open page. The phone uses the same ' +
            'account and never gets it, so it is not on the server. The laptop browser holds it.'
    },
    {
        format: 'standard',
        setup: 'A new version of your booking app stores each booking in a new way. You tested it with ten invented ' +
            'bookings. The clinics want it this week, but a lost booking is worse than a delay.',
        question: 'Which release plan do you choose?',
        a: 'Release it to all clinics tonight, and check tomorrow',
        b: 'Release it to all clinics now, and fix what they report',
        c: 'Release it to one clinic, and switch back after a problem',
        e: 'Test a copy of the real bookings, and release it next week',
        mmr: 500,
        tags: ['Release Plans', 'Risk'],
        explanation: 'The old version can open each new booking, so a switch back loses nothing. One clinic shows a ' +
            'problem early, and the clinics get the change this week.'
    },
];

export default midQuestions;
