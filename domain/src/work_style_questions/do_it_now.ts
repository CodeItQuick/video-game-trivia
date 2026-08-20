import { WorkStyleRawQuestion } from './work-style-question.js';

const doItNowQuestions: WorkStyleRawQuestion[] = [
    { question: 'I love starting new projects, especially seemingly impossible ones.', factor: 'do-it-now', reverseScored: false },
    { question: 'I quickly lose interest in a project once it is up and running.', factor: 'do-it-now', reverseScored: true },
    { question: 'I start a task the day it lands rather than the day it is due.', factor: 'do-it-now', reverseScored: false },
    { question: 'I put off tasks I find unpleasant until they become urgent.', factor: 'do-it-now', reverseScored: true },
    { question: 'I would rather ship something imperfect this week than something polished next month.', factor: 'do-it-now', reverseScored: false },
    { question: 'When I notice a small problem, I fix it immediately rather than noting it for later.', factor: 'do-it-now', reverseScored: false },
    { question: 'I need a deadline close by before I can make myself start.', factor: 'do-it-now', reverseScored: true },
    { question: 'I clear small items the same day rather than letting them collect.', factor: 'do-it-now', reverseScored: false },
    { question: 'I hold a decision back until I have gathered more information.', factor: 'do-it-now', reverseScored: true },
    { question: 'I act on a request while it is still fresh rather than adding it to a list.', factor: 'do-it-now', reverseScored: false },
    { question: 'I get a rough first version down before I work out the right approach.', factor: 'do-it-now', reverseScored: false },
];

export default doItNowQuestions;