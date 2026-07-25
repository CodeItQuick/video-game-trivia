import { WorkStyleRawQuestion } from './work-style-question.js';

const perseveranceQuestions: WorkStyleRawQuestion[] = [
    { question: 'Whether I work for myself or someone else, my level of effort does not change.', factor: 'perseverance', reverseScored: false },
    { question: 'I do not compromise on the quality of whatever work I do.', factor: 'perseverance', reverseScored: false },
    { question: 'I usually find myself cramming at the last minute.', factor: 'perseverance', reverseScored: true },
    { question: 'I keep working on a hard problem after the initial interest has worn off.', factor: 'perseverance', reverseScored: false },
    { question: 'I give up on a problem once I have tried my usual approaches.', factor: 'perseverance', reverseScored: true },
    { question: 'I finish what I start even when no one is checking.', factor: 'perseverance', reverseScored: false },
    { question: 'Setbacks make me more determined rather than less.', factor: 'perseverance', reverseScored: false },
    { question: 'I hold the same standard on work nobody will review.', factor: 'perseverance', reverseScored: false },
    { question: 'I lose motivation when progress is slow and invisible.', factor: 'perseverance', reverseScored: true },
    { question: 'I return to a difficult task the next day rather than avoiding it.', factor: 'perseverance', reverseScored: false },
    { question: 'I see long projects through to the end.', factor: 'perseverance', reverseScored: false },
    { question: 'I would rather move on to something new than push through the last ten percent.', factor: 'perseverance', reverseScored: true },
    { question: 'I keep going when I cannot yet tell whether the approach will work.', factor: 'perseverance', reverseScored: false },
    { question: 'I hold my standard even when the deadline is tight.', factor: 'perseverance', reverseScored: false },
];

export default perseveranceQuestions;