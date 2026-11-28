import { WorkStyleRawQuestion } from './work-style-question.js';

const attentionToDetailQuestions: WorkStyleRawQuestion[] = [
    { question: 'I can describe myself as a person who goes into every detail of a project.', factor: 'attention-to-detail', reverseScored: false },
    { question: 'I can describe myself as a person who is short and precise.', factor: 'attention-to-detail', reverseScored: false },
    { question: 'I just do not notice the little things that other people do.', factor: 'attention-to-detail', reverseScored: true },
    { question: 'I re-read my work before sending it.', factor: 'attention-to-detail', reverseScored: false },
    { question: 'I notice inconsistencies in formatting, naming, or wording.', factor: 'attention-to-detail', reverseScored: false },
    { question: 'I skim documents rather than reading them closely.', factor: 'attention-to-detail', reverseScored: true },
    { question: 'I check edge cases before considering something complete.', factor: 'attention-to-detail', reverseScored: false },
    { question: 'Small errors in someone else\'s work jump out at me.', factor: 'attention-to-detail', reverseScored: false },
    { question: 'I lose the overall picture once I start focusing on details.', factor: 'attention-to-detail', reverseScored: true },
    { question: 'I keep notes precise enough that they are still useful weeks later.', factor: 'attention-to-detail', reverseScored: false },
    { question: 'I verify numbers rather than trusting them at a glance.', factor: 'attention-to-detail', reverseScored: false },
];

export default attentionToDetailQuestions;