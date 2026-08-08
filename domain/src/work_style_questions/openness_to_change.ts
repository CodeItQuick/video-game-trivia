import { WorkStyleRawQuestion } from './work-style-question.js';

const opennessToChangeQuestions: WorkStyleRawQuestion[] = [
    { question: 'I see myself as someone who is original and comes up with new ideas.', factor: 'openness-to-change', reverseScored: false },
    { question: 'I see myself as someone who is curious about many different things.', factor: 'openness-to-change', reverseScored: false },
    { question: 'I prefer familiar ways of working to unfamiliar ones.', factor: 'openness-to-change', reverseScored: true },
    { question: 'I look forward to reorganisations and changes in direction.', factor: 'openness-to-change', reverseScored: false },
    { question: 'I try tools or methods outside what my role strictly requires.', factor: 'openness-to-change', reverseScored: false },
    { question: 'I change my opinion when the evidence goes against it.', factor: 'openness-to-change', reverseScored: false },
    { question: 'I work comfortably before a process has settled into its final shape.', factor: 'openness-to-change', reverseScored: false },
    { question: 'I adopt a teammate\'s method over my own when theirs works better.', factor: 'openness-to-change', reverseScored: false },
    { question: 'I ask for feedback even when I expect it to be unwelcome.', factor: 'openness-to-change', reverseScored: false },
    { question: 'A change of tooling costs me more than it ever gives back.', factor: 'openness-to-change', reverseScored: true },
    { question: 'I feel uneasy working in territory I have no experience with.', factor: 'openness-to-change', reverseScored: true },
];

export default opennessToChangeQuestions;