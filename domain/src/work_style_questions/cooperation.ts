import { WorkStyleRawQuestion } from './work-style-question.js';

const cooperationQuestions: WorkStyleRawQuestion[] = [
    { question: 'I participate in teams, but I avoid them when I can.', factor: 'cooperation', reverseScored: true },
    { question: 'When working in a team, I prefer to take up individual assignments.', factor: 'cooperation', reverseScored: true },
    { question: 'I prefer shorter meetings and often feel drained after them.', factor: 'cooperation', reverseScored: true },
    { question: 'I offer help to a teammate before they ask for it.', factor: 'cooperation', reverseScored: false },
    { question: 'I share credit for work that went well.', factor: 'cooperation', reverseScored: false },
    { question: 'I am willing to drop my preferred approach when the team picks another.', factor: 'cooperation', reverseScored: false },
    { question: 'I keep teammates informed of changes that affect their work.', factor: 'cooperation', reverseScored: false },
    { question: 'I find it easier to do a task myself than to explain it to someone else.', factor: 'cooperation', reverseScored: true },
    { question: 'I make an effort to understand what other roles on the team actually do.', factor: 'cooperation', reverseScored: false },
    { question: 'I raise concerns with the team rather than quietly working around them.', factor: 'cooperation', reverseScored: false },
    { question: 'I am comfortable being the person who does the unglamorous part of a shared task.', factor: 'cooperation', reverseScored: false },
    { question: 'I get impatient when a group decision takes longer than my own would have.', factor: 'cooperation', reverseScored: true },
    { question: 'I check whether my work creates extra work for someone downstream.', factor: 'cooperation', reverseScored: false },
    { question: 'I would rather a teammate learn a task than keep owning it myself.', factor: 'cooperation', reverseScored: false },
    { question: 'I contribute in meetings even when the topic sits outside my area.', factor: 'cooperation', reverseScored: false },
    { question: 'I avoid asking colleagues for help because I do not want to bother them.', factor: 'cooperation', reverseScored: true },
];

export default cooperationQuestions;