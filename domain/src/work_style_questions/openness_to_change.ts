import { WorkStyleRawQuestion } from './work-style-question.js';

const opennessToChangeQuestions: WorkStyleRawQuestion[] = [
    { question: 'I see myself as someone who is original and comes up with new ideas.', factor: 'openness-to-change', reverseScored: false },
    { question: 'I see myself as someone who is curious about many different things.', factor: 'openness-to-change', reverseScored: false },
    { question: 'I prefer familiar ways of working to unfamiliar ones.', factor: 'openness-to-change', reverseScored: true },
    { question: 'I look forward to reorganisations and changes in direction.', factor: 'openness-to-change', reverseScored: false },
    { question: 'I try tools or methods outside what my role strictly requires.', factor: 'openness-to-change', reverseScored: false },
];

export default opennessToChangeQuestions;