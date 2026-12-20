"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffQuestions = [
    {
        setup: 'You staff an interview in a domain that is new to every candidate. One candidate has fifteen years of experience.',
        question: 'How does experience relate to effectiveness here?',
        a: 'Strongly positive',
        b: 'Moderately positive',
        c: 'Unrelated',
        e: 'Strongly negative',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Experience'],
        explanation: 'An experiment found that in an unfamiliar domain, no type of experience related to ' +
            'elicitation effectiveness. In a familiar domain, interview experience helped, while professional ' +
            'experience had a moderate negative effect. More years do not reliably make a better elicitor.'
    },
    {
        setup: 'Reviews pooled 87 studies on whether user involvement contributes to system success.',
        question: 'What did most of those studies find?',
        a: 'Mostly negative',
        b: 'Zero effect',
        c: 'Mostly positive',
        e: 'Always positive',
        mmr: 400,
        tags: ['Stakeholders & Users', 'Evidence Base'],
        explanation: 'Of the 87 studies, 52 were positive, 12 were negative and 23 were uncertain. User ' +
            'involvement helps in most studies, but not in all, and it causes problems when nobody manages it. The ' +
            'studies cover information systems from 1980 to 2012.'
    },
    {
        setup: 'Your client asks what benefit user participation gives a system project.',
        question: 'How large is the measured benefit?',
        a: 'Very large',
        b: 'Zero benefit',
        c: 'Minimal to moderate',
        e: 'Doubled productivity',
        mmr: 400,
        tags: ['Stakeholders & Users', 'Effect Size'],
        explanation: 'Meta-analyses found the benefit of user participation minimal to moderate. It was stronger ' +
            'on user attitudes and satisfaction than on productivity. Participation alone was not sufficient.'
    },
    {
        setup: 'Users can attend formal sessions, or they can come to care about the system as their own.',
        question: 'Which correlates more strongly with system success?',
        a: 'Formal attendance',
        b: 'Neither one',
        c: 'Psychological involvement',
        e: 'Session count',
        mmr: 400,
        tags: ['Stakeholders & Users', 'Engagement'],
        explanation: 'Research found that psychological involvement, where users see the system as important and ' +
            'personally relevant, correlates with system success more strongly than formal participation does. ' +
            'Attendance at meetings is not the same as care about the result.'
    },
    {
        setup: 'A slide says that a requirements defect costs 100 times more to fix in production.',
        question: 'What did data from 171 projects show?',
        a: 'About 100 times',
        b: 'About 1000 times',
        c: 'Roughly flat',
        e: 'About 50 times',
        mmr: 400,
        tags: ['Problem Framing', 'Evidence Base'],
        explanation: 'Across 171 software projects, the effort to resolve an issue in a later phase was not ' +
            'consistently or substantially greater than soon after it was introduced. The 100-times figure traces ' +
            'to old reports, and no study found by the research measured it. In some project types, such as ' +
            'spacecraft systems, late fixes do cost more.'
    },
    {
        setup: 'You must pick an analyst to frame a vague customer problem.',
        question: 'Which traits made problem formulation more comprehensive?',
        a: 'Speed and decisiveness',
        b: 'Seniority alone',
        c: 'Curiosity and abstraction',
        e: 'Domain jargon',
        mmr: 400,
        tags: ['Problem Framing', 'Analyst Traits'],
        explanation: 'A study found that epistemic motivation, the drive to understand a situation thoroughly, ' +
            'together with an abstract thinking style, made problem formulation more comprehensive. A jump to a ' +
            'solution relates to worse formulation.'
    },
    {
        setup: 'Randomized trials trained startup founders to state hypotheses and test them rigorously.',
        question: 'What happened to performance and pivots?',
        a: 'Both fell',
        b: 'Unchanged',
        c: 'Both rose',
        e: 'Costs rose',
        mmr: 400,
        tags: ['Validating Demand', 'Scientific Approach'],
        explanation: 'Two randomized trials with 116 and 759 firms found that the trained founders performed ' +
            'better, and also ended or changed more ideas. The firms were startups in Italy and Europe, not ' +
            'engineers on a customer site.'
    },
    {
        setup: 'Founders trained in a scientific approach ended more projects than the control group.',
        question: 'Why did they end those projects?',
        a: 'Lost motivation',
        b: 'Money ran out',
        c: 'Judged value accurately',
        e: 'Investor orders',
        mmr: 400,
        tags: ['Validating Demand', 'Scientific Approach'],
        explanation: 'A follow-up study found that the trained founders ended projects because they recognized ' +
            'project value more accurately. Over five years, the control group caught up on the number of ' +
            'terminations.'
    },
    {
        setup: 'One group of firms tested ideas with evidence only. Another first built a theory, then tested it with evidence.',
        question: 'Which group earned more in a field experiment?',
        a: 'Evidence only',
        b: 'Equal earnings',
        c: 'Theory and evidence',
        e: 'Control group',
        mmr: 400,
        tags: ['Validating Demand', 'Theory and Evidence'],
        explanation: 'A field experiment found higher economic performance for firms that used a ' +
            'theory-and-evidence approach than for firms that used evidence alone. More evidence without a theory ' +
            'to test did not give the same result.'
    },
    {
        setup: 'A founder says lean startup is a fad, with no evidence that its steps work.',
        question: 'How does lean startup capability relate to performance?',
        a: 'Negatively',
        b: 'Unrelated',
        c: 'Positively',
        e: 'Randomly',
        mmr: 400,
        tags: ['Validating Demand', 'Lean Startup'],
        explanation: 'Studies found that lean startup practice works as its model predicts. Hypothesis ' +
            'formulation, probing and idea convergence link up, and lean startup capability relates to ' +
            'performance. These studies measured a relation, not a cause.'
    }
];
exports.default = staffQuestions;
