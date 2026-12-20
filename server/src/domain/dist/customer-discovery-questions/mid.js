"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midQuestions = [
    {
        setup: 'You must elicit the functional requirements for a new booking screen, and you can pick one technique.',
        question: 'Which technique elicited the most functional requirements in experiments?',
        a: 'Unstructured interviews',
        b: 'JAD workshops',
        c: 'Paper prototyping',
        e: 'Email surveys',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Prototyping'],
        explanation: 'In a family of experiments with 167 subjects, paper prototyping elicited the most functional ' +
            'requirements. JAD, a structured group workshop, suited non-functional requirements best. Unstructured ' +
            'interviews were fastest, but gave the poorest quality.'
    },
    {
        setup: 'You need usability requirements from users. A colleague prefers an open chat with no plan.',
        question: 'Which interview style did better in a controlled study?',
        a: 'Open chat',
        b: 'Email survey',
        c: 'Guided structure',
        e: 'Team vote',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Interviews'],
        explanation: 'A structured, guided interview method elicited usability requirements more effectively than ' +
            'unstructured interviews. It cost no extra time and did not change user satisfaction. An open chat feels ' +
            'natural, but it was not the better method.'
    },
    {
        setup: 'Researchers interviewed practitioners about the elicitation techniques that they use most.',
        question: 'Which kind came out on top, outside small projects?',
        a: 'Online surveys',
        b: 'Card sorting',
        c: 'Team workshops',
        e: 'Ethnography',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Practice'],
        explanation: 'An interview study found that group techniques, such as meetings and workshops, are the ' +
            'techniques that practitioners use most. Small projects were the exception. Use is not the same as ' +
            'effectiveness: other studies rank structured interviews among the most effective.'
    },
    {
        setup: 'After the customer interviews, your team writes the requirements document.',
        question: 'How many requirements trace fully to the customer\'s initial ideas?',
        a: 'Nearly all',
        b: 'About 90 percent',
        c: 'About a third',
        e: 'None at all',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Requirements'],
        explanation: 'In one study, only 30 to 38 percent of the requirements written after interviews traced ' +
            'fully to the customer\'s initial ideas. The rest took shape in the conversation. Requirements are ' +
            'co-created, not collected.'
    },
    {
        setup: 'Your interviews are done. A colleague suggests a review of similar apps in the app store.',
        question: 'What did this kind of review add in one study?',
        a: 'Nothing new',
        b: 'Only bugs',
        c: 'Many new features',
        e: 'Fewer requirements',
        mmr: 200,
        tags: ['Elicitation Techniques', 'Product Review'],
        explanation: 'In one study, up to 42 percent of the requirements that app-store analysis inspired were new ' +
            'compared with the interview results. Similar products show options that customers did not think to ' +
            'mention.'
    },
    {
        setup: 'Your junior analysts keep making the same mistakes in customer interviews.',
        question: 'Which approach reduced such mistakes in studies?',
        a: 'More interviews alone',
        b: 'Longer interviews',
        c: 'Role-play with feedback',
        e: 'Reading a textbook',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Training'],
        explanation: 'Training that combined role-play, peer review and self-assessment significantly reduced the ' +
            'mistakes that student analysts made in elicitation interviews. Without targeted feedback, students did ' +
            'not improve over three interviews. Practice alone was not enough.'
    },
    {
        setup: 'You and a colleague each review the same interview recording for ambiguities.',
        question: 'How much will your two lists overlap?',
        a: 'Almost entirely',
        b: 'About 90 percent',
        c: 'About a quarter',
        e: 'No overlap',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Interview Review'],
        explanation: 'In an exploratory study, the analyst and a second reviewer found different ambiguities in ' +
            'the same interview, with only 26 percent overlap. A second reviewer adds new findings rather than ' +
            'repeating yours.'
    },
    {
        setup: 'During an interview, the customer uses a term that means two different things to two people.',
        question: 'How does research suggest you treat this ambiguity?',
        a: 'Let it pass',
        b: 'Pick one meaning',
        c: 'Explore it further',
        e: 'End the interview',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Tacit Knowledge'],
        explanation: 'Studies of elicitation interviews found that an ambiguity is often a resource, not only an ' +
            'obstacle. A follow-up can disclose tacit knowledge, the things a person knows but does not think to ' +
            'say. If you pick one meaning, you hide what the ambiguity could reveal.'
    },
    {
        setup: 'Your project lead asks how the team will decide who the stakeholders are.',
        question: 'How do most practitioners identify stakeholders?',
        a: 'Validated checklist',
        b: 'Industry standard',
        c: 'Intuition',
        e: 'Automated tools',
        mmr: 200,
        tags: ['Stakeholders & Users', 'Identification'],
        explanation: 'Research reports that stakeholder identification gets little attention in practice. No ' +
            'validated baseline method exists, and practitioners rely on intuition. Many treat it as a self-evident ' +
            'task, and that is how stakeholders get missed.'
    },
    {
        setup: 'You ask a stakeholder, "Would a response time of five seconds be acceptable?"',
        question: 'What does the number that you suggest do?',
        a: 'Nothing measurable',
        b: 'Speeds agreement',
        c: 'Biases the answer',
        e: 'Improves accuracy',
        mmr: 200,
        tags: ['Interviewing & Analyst Skill', 'Interviews'],
        explanation: 'Studies found that a starting value the analyst suggests during elicitation biases the ' +
            'preferences that a stakeholder states. This is anchoring. A question with no number, or a ' +
            'counter-anchor, reduced the bias.'
    }
];
exports.default = midQuestions;
