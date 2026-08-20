import { WorkStyleRawQuestion } from './work-style-question.js';

const patienceQuestions: WorkStyleRawQuestion[] = [
    { question: 'I stay calm when a colleague takes a long time explaining something I already understand.', factor: 'patience', reverseScored: false },
    { question: 'I can wait for a slow process to finish without repeatedly checking on it.', factor: 'patience', reverseScored: false },
    { question: 'I lose my temper when plans change at the last minute.', factor: 'patience', reverseScored: true },
    { question: 'I am comfortable sharing space or resources with someone I did not choose to work with.', factor: 'patience', reverseScored: false },
    { question: 'When someone is late without warning, I let it go rather than dwell on it.', factor: 'patience', reverseScored: false },
    { question: 'Repeating the same explanation to different people frustrates me.', factor: 'patience', reverseScored: true },
    { question: 'I work at someone else\'s pace when the task belongs to them.', factor: 'patience', reverseScored: false },
    { question: 'I would rather act on incomplete information than sit with an unresolved problem.', factor: 'patience', reverseScored: true },
    { question: 'I stay even-tempered on a day full of interruptions.', factor: 'patience', reverseScored: false },
    { question: 'I raise it with someone above them the first time a colleague misses a date.', factor: 'patience', reverseScored: true },
    { question: 'I am comfortable waiting for a decision that is not mine to make.', factor: 'patience', reverseScored: false },
];

export default patienceQuestions;