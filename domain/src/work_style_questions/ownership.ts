import { WorkStyleRawQuestion } from './work-style-question.js';

const ownershipQuestions: WorkStyleRawQuestion[] = [
    { question: 'I see myself as someone who does a thorough job.', factor: 'ownership', reverseScored: false },
    { question: 'I see myself as someone who can be somewhat careless.', factor: 'ownership', reverseScored: true },
    { question: 'I take responsibility for a failure even when other factors contributed.', factor: 'ownership', reverseScored: false },
    { question: 'I follow through on commitments without being reminded.', factor: 'ownership', reverseScored: false },
    { question: 'I look for the cause of a problem in my own work first.', factor: 'ownership', reverseScored: false },
    { question: 'I leave a task unfinished once it turns out to be someone else\'s remit.', factor: 'ownership', reverseScored: true },
    { question: 'I keep track of what I have promised and to whom.', factor: 'ownership', reverseScored: false },
    { question: 'When something goes wrong on my watch, I tell people before they find out another way.', factor: 'ownership', reverseScored: false },
    { question: 'I consider a task done only when someone else could pick it up cleanly.', factor: 'ownership', reverseScored: false },
    { question: 'I stay with a handover until the person taking it over is working on their own.', factor: 'ownership', reverseScored: false },
    { question: 'I let a problem sit when it has not been assigned to anyone.', factor: 'ownership', reverseScored: true },
];

export default ownershipQuestions;
