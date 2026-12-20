"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorQuestions = [
    {
        setup: 'Your team plans to draw models and diagrams with stakeholders during elicitation to improve the results.',
        question: 'What effect did aggregated studies find from these drawings?',
        a: 'Large gain',
        b: 'Moderate gain',
        c: 'Negligible effect',
        e: 'Large harm',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Representations'],
        explanation: 'A systematic review that aggregated elicitation experiments found no significant positive ' +
            'effect from intermediate representations, such as models or diagrams, used during elicitation. The ' +
            'drawing feels productive, but the studies did not show a gain.'
    },
    {
        setup: 'A new hire asks which single elicitation technique your team uses for every client.',
        question: 'What does the research recommend?',
        a: 'Interviews only',
        b: 'Workshops only',
        c: 'Mix by situation',
        e: 'Prototypes only',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Technique Choice'],
        explanation: 'Reviews found that no single technique suits every situation. Effectiveness depends on the ' +
            'product, the stakeholders and the type of information. Practitioners use several techniques in one ' +
            'project.'
    },
    {
        setup: 'Your interview guide can use plain who, what and why questions, or procedural prompts that counter an analyst\'s cognitive limits.',
        question: 'Which produced more meaningful requirements in studies?',
        a: 'Plain questions',
        b: 'Equal results',
        c: 'Procedural prompts',
        e: 'Fewer questions',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Prompts'],
        explanation: 'Research on elicitation prompts found that procedural prompts, which work around the limits ' +
            'of human thinking, produce more meaningful requirements than simple interrogatory prompts such as who, ' +
            'what and why.'
    },
    {
        setup: 'You staff an elicitation project, and you can choose an analyst who knows the client\'s domain.',
        question: 'How large is the effect of that domain knowledge?',
        a: 'Very large',
        b: 'Clearly negative',
        c: 'Small but positive',
        e: 'Exactly zero',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Domain Knowledge'],
        explanation: 'Experiments found that analyst domain knowledge has a small but statistically significant ' +
            'positive effect on elicitation effectiveness. It is not the main factor: the interviewee had a larger ' +
            'influence.'
    },
    {
        setup: 'Two interviews used analysts with the same domain knowledge. One interview yielded far more requirements.',
        question: 'Which factor had the larger influence in experiments?',
        a: 'Analyst seniority',
        b: 'Meeting time',
        c: 'Interviewee',
        e: 'Interview length',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Analyst Knowledge'],
        explanation: 'An experiment found that the interviewee had a larger influence on elicitation effectiveness ' +
            'than the analyst\'s domain knowledge. General requirements training and interview experience also ' +
            'helped. Who you talk to matters more than what the analyst already knows.'
    },
    {
        setup: 'Your analyst knows the client\'s industry well and moves through the interview quickly.',
        question: 'What risk does that domain knowledge bring?',
        a: 'Zero risk',
        b: 'Slower rapport',
        c: 'Unchecked assumptions',
        e: 'Too many questions',
        mmr: 300,
        tags: ['Interviewing & Analyst Skill', 'Domain Knowledge'],
        explanation: 'Studies found that domain knowledge works in both directions. It helps communication with ' +
            'the customer. It also leads the analyst to tacit assumptions, and to skip issues that seem obvious.'
    },
    {
        setup: 'You can choose the stakeholders to interview by role, knowledge and communication skill, or take whoever is free.',
        question: 'How much did that choice matter in one study?',
        a: 'Zero effect',
        b: 'Tiny effect',
        c: 'Significant effect',
        e: 'Harmful effect',
        mmr: 300,
        tags: ['Stakeholders & Users', 'Selection'],
        explanation: 'A study found that a choice of stakeholders by role, knowledge and communication skill has a ' +
            'significant effect on the elicitation phase. The elicitation phase in turn has a significant effect on ' +
            'requirements quality.'
    },
    {
        setup: 'You have budget for one ethnographic study, where an analyst observes users at work for days.',
        question: 'Which project fits ethnography best?',
        a: 'Simple form tool',
        b: 'Familiar domain app',
        c: 'Collaborative critical system',
        e: 'Solo utility script',
        mmr: 300,
        tags: ['Elicitation Techniques', 'Technique Choice'],
        explanation: 'A study found ethnography most useful for collaborative systems, critical systems, ' +
            'cross-domain projects, high-budget projects, and projects where the analyst lacks domain expertise. A ' +
            'small, familiar, single-user tool is the weakest case for it.'
    },
    {
        setup: 'A manager says the cause is obvious, and that the team must start to build the fix today.',
        question: 'What does research link to this habit?',
        a: 'Faster success',
        b: 'Better framing',
        c: 'Poorer problem formulation',
        e: 'Zero effect',
        mmr: 300,
        tags: ['Problem Framing', 'Solution Jumping'],
        explanation: 'Studies of problem formulation found that solution jumping and dominance bias relate ' +
            'negatively to performance. Managers routinely overlook relevant causes when they formulate a problem. ' +
            'The belief that the cause is clear before any investigation is not supported.'
    },
    {
        setup: 'A large international survey asked practitioners what goes wrong in requirements engineering.',
        question: 'Which problems were common, with critical consequences?',
        a: 'Overly long specs',
        b: 'Too many testers',
        c: 'Incomplete requirements',
        e: 'Excess budget',
        mmr: 300,
        tags: ['Problem Framing', 'Project Risk'],
        explanation: 'A large international survey found incomplete requirements, communication flaws and moving ' +
            'targets among the common elicitation problems. Their consequences were critical, and project failure ' +
            'was among them.'
    }
];
exports.default = seniorQuestions;
