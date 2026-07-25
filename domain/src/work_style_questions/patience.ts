import { WorkStyleRawQuestion } from './work-style-question.js';

const patienceQuestions: WorkStyleRawQuestion[] = [
    { question: 'I stay calm when a colleague takes a long time explaining something I already understand.', factor: 'patience', reverseScored: false },
    { question: 'I can wait for a slow process to finish without repeatedly checking on it.', factor: 'patience', reverseScored: false },
    { question: 'I lose my temper when plans change at the last minute.', factor: 'patience', reverseScored: true },
    { question: 'I am comfortable sharing space or resources with someone I did not choose to work with.', factor: 'patience', reverseScored: false },
    { question: 'When someone is late without warning, I let it go rather than dwell on it.', factor: 'patience', reverseScored: false },
    { question: 'Repeating the same explanation to different people frustrates me.', factor: 'patience', reverseScored: true },
];

export default patienceQuestions;