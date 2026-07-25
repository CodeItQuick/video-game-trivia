import { WorkStyleRawQuestion } from './work-style-question.js';

const communicationQuestions: WorkStyleRawQuestion[] = [
    { question: 'I show genuine interest when people are talking to me, whatever the subject may be.', factor: 'communication', reverseScored: false },
    { question: 'I look for the feeling behind the words people are using.', factor: 'communication', reverseScored: false },
    { question: 'I avoid judging the other person while they are still speaking.', factor: 'communication', reverseScored: false },
    { question: 'I check my understanding by summarising back what the other person said.', factor: 'communication', reverseScored: false },
    { question: 'I adjust how much technical detail I give based on who I am talking to.', factor: 'communication', reverseScored: false },
    { question: 'I ask questions before offering my own opinion.', factor: 'communication', reverseScored: false },
    { question: 'I interrupt once I can already tell where someone is going.', factor: 'communication', reverseScored: true },
    { question: 'I find it hard to admit when I have not understood something.', factor: 'communication', reverseScored: true },
    { question: 'I put effort into making my written updates easy to skim.', factor: 'communication', reverseScored: false },
    { question: 'I tell people bad news early rather than waiting until I have a solution.', factor: 'communication', reverseScored: false },
    { question: 'I notice when someone in a meeting has not had a chance to speak.', factor: 'communication', reverseScored: false },
    { question: 'I let disagreements pass rather than raising them.', factor: 'communication', reverseScored: true },
    { question: 'I can explain a decision I personally disagree with fairly to someone else.', factor: 'communication', reverseScored: false },
    { question: 'I follow up in writing after an important verbal conversation.', factor: 'communication', reverseScored: false },
    { question: 'People often tell me they were unclear on what I meant.', factor: 'communication', reverseScored: true },
];

export default communicationQuestions;