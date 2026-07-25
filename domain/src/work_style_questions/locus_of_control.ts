import { WorkStyleRawQuestion } from './work-style-question.js';

const locusOfControlQuestions: WorkStyleRawQuestion[] = [
    { question: 'Whether or not I get to be a leader depends on my ability.', factor: 'locus-of-control', reverseScored: false },
    { question: 'My life is controlled by accidental happenings.', factor: 'locus-of-control', reverseScored: true },
    { question: 'When I make plans, I am almost certain I can make them work.', factor: 'locus-of-control', reverseScored: false },
    { question: 'What happens to me is mostly a matter of luck.', factor: 'locus-of-control', reverseScored: true },
    { question: 'I can largely determine what happens in my career.', factor: 'locus-of-control', reverseScored: false },
    { question: 'Getting what I want has little to do with luck.', factor: 'locus-of-control', reverseScored: false },
    { question: 'Many of the unhappy things in people\'s lives are partly due to bad luck.', factor: 'locus-of-control', reverseScored: true },
    { question: 'In the long run, people get the respect they deserve at work.', factor: 'locus-of-control', reverseScored: false },
    { question: 'There is little I can do to change the direction my team takes.', factor: 'locus-of-control', reverseScored: true },
    { question: 'When I do not get what I want, it is usually because I did not work hard enough.', factor: 'locus-of-control', reverseScored: false },
    { question: 'My success at work depends mainly on being in the right place at the right time.', factor: 'locus-of-control', reverseScored: true },
    { question: 'I can usually protect my own interests at work.', factor: 'locus-of-control', reverseScored: false },
];

export default locusOfControlQuestions;