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
    },
    {
        setup: 'Lab experiments with 167 subjects compared techniques on non-functional requirements, such as speed and security.',
        question: 'Which technique handled non-functional requirements best?',
        a: 'Paper prototypes',
        b: 'Open interviews',
        c: 'Joint workshops',
        e: 'Online questionnaires',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Non-Functional Needs'],
        explanation: 'In that family of experiments, JAD, a joint workshop of users and developers, suited non-functional requirements best. Paper prototyping elicited the most functional requirements. No field study with professional analysts repeated the ranking.'
    },
    {
        setup: 'An earlier quasi-experiment found no effect of domain familiarity. A later replicated experiment tested analyst domain knowledge directly.',
        question: 'What effect did the replicated experiment find?',
        a: 'Large positive',
        b: 'Large negative',
        c: 'Small positive',
        e: 'Moderate negative',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Domain Knowledge'],
        explanation: 'An internally replicated experiment found that analyst domain knowledge had a small but statistically significant positive effect. It used postgraduate students, four problem domains and open interviews. The earlier quasi-experiment found no effect.'
    },
    {
        setup: 'In one study, the same managers answer both the sponsor support survey and the success survey.',
        question: 'What does this do to the measured support effect?',
        a: 'Erases it',
        b: 'Reverses direction',
        c: 'Changes size',
        e: 'Proves causation',
        mmr: 400,
        tags: ['Stakeholders & Users', 'Executive Support'],
        explanation: 'Meta-analyses found a moderate positive effect of top management support on implementation success. Common method variance, where one source answers both surveys, and the choice of success measure change the effect size.'
    },
    {
        setup: 'A safety team cites late-fix cost escalation. Your client builds small business software instead.',
        question: 'Which projects showed no consistent late-fix escalation?',
        a: 'Large spacecraft systems',
        b: 'Big safety-critical systems',
        c: 'Small TSP projects',
        e: 'Large defense megaprojects',
        mmr: 400,
        tags: ['Problem Framing', 'Fix Cost'],
        explanation: 'In 171 mostly small and medium Team Software Process projects, late resolution effort was not consistently greater. Escalation was reported in large safety-critical and spacecraft-class systems. The finding measures effort, not the cost of a wrong product.'
    },
    {
        setup: 'A teammate says scientific training raises the final share of projects that founders end.',
        question: 'What did five-year data show about the training effect?',
        a: 'Higher final rate',
        b: 'Lower final rate',
        c: 'Earlier timing',
        e: 'Later timing',
        mmr: 400,
        tags: ['Validating Demand', 'Scientific Approach'],
        explanation: 'Trained founders ended projects earlier because they judged value more accurately. Over five years the control group caught up, so the effect is about timing, not the final rate. No replication outside that program returned.'
    },
    {
        setup: 'A guided interview method beat unstructured interviews for usability requirements. You now elicit security requirements.',
        question: 'What does the guided method result say about security?',
        a: 'Matched',
        b: 'Doubled',
        c: 'Untested',
        e: 'Reversed',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Transfer Limits'],
        explanation: 'One experiment found the guided method better for usability requirements of graphical interfaces, with no loss of efficiency. It was not tested on other requirement types or with real customers on site.'
    },
    {
        setup: 'A colleague cites lab findings that open questions raise both the amount and accuracy of reports.',
        question: 'Whose reports did those lab studies actually measure?',
        a: 'Software stakeholders',
        b: 'Product managers',
        c: 'Mock eyewitnesses',
        e: 'Survey respondents',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Evidence Limits'],
        explanation: 'Open questions raised the amount and accuracy of reports, while misleading questions lowered accuracy. The studies used mock eyewitnesses reporting on a video event. Stakeholders who describe their own work or needs were not tested.'
    },
    {
        setup: 'You gather requirements for an operational payroll system. A colleague says technical users give the more radical ideas.',
        question: 'How far does the radical-ideas finding extend here?',
        a: 'Fully applies',
        b: 'Reverses here',
        c: 'Untested here',
        e: 'Partly applies',
        mmr: 400,
        tags: ['Stakeholders & Users', 'Idea Sources'],
        explanation: 'The finding that technically knowledgeable users give more radical ideas comes from ideation for technology-based services and novel products. It has not been tested for operational enterprise systems.'
    },
    {
        setup: 'An analyst has strong epistemic motivation, the drive to understand deeply, but thinks only in concrete terms.',
        question: 'What else must she have for comprehensive formulation?',
        a: 'More seniority',
        b: 'Domain jargon',
        c: 'Abstract style',
        e: 'Faster pace',
        mmr: 400,
        tags: ['Problem Framing', 'Analyst Traits'],
        explanation: 'Epistemic motivation made formulation more comprehensive only together with an abstract thinking style. Neither alone carried the effect. The study was strategic management research, not requirements work.'
    },
    {
        setup: 'A field experiment found theory plus evidence beat evidence alone. A client asks about skipping validation entirely.',
        question: 'What does this experiment say about skipping validation?',
        a: 'Proven harmful',
        b: 'Proven neutral',
        c: 'Left untested',
        e: 'Proven helpful',
        mmr: 400,
        tags: ['Validating Demand', 'Theory and Evidence'],
        explanation: 'The experiment compared theory plus evidence against evidence alone. It did not compare either one against no validation, so it says nothing about skipping validation.'
    },
    {
        setup: 'Your client wants procedural analyst prompts as policy for its senior consultants.',
        question: 'What evidence backs procedural prompts for analysts?',
        a: 'Five studies',
        b: 'Ten studies',
        c: 'One study',
        e: 'Three studies',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Evidence Strength'],
        explanation: 'One study found that procedural prompts produced more meaningful requirements than simple interrogatory prompts. Its abstract does not show the effect for professional analysts on a real customer site.'
    },
    {
        setup: 'You plan interview questions about a client\'s workflow. You can frame them in future, present or past tense.',
        question: 'Which framing predicted the richest answers in studies?',
        a: 'Future tense',
        b: 'Present or past',
        c: 'Imperative mood',
        e: 'Passive voice',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Question Framing'],
        explanation: 'Open questions asked later in the interview and framed in the present or past tense predicted the richest answers. The data came from 400 questions in ten qualitative health studies, not software elicitation.'
    },
    {
        setup: 'Employee lead users beat ordinary staff in one home appliance study. You build a custom claims system.',
        question: 'How well tested is that lead-user finding for custom systems?',
        a: 'Widely tested',
        b: 'Clearly refuted',
        c: 'Still untested',
        e: 'Partly tested',
        mmr: 400,
        tags: ['Stakeholders & Users', 'Lead Users'],
        explanation: 'The study covered one industry, home appliances, and measured idea quality. It found internal lead users better than ordinary staff but worse than external lead users. It was not tested on requirements for a custom system.'
    },
    {
        setup: 'A client asks you to adopt 5 Whys for software defects, and cites a 91-case manufacturing study.',
        question: 'What did that 91-case study compare 5 Whys against?',
        a: 'A fishbone diagram',
        b: 'A fault tree',
        c: 'No other technique',
        e: 'An expert panel',
        mmr: 400,
        tags: ['Problem Framing', 'Evidence Limits'],
        explanation: 'The study described failure rates in 91 manufacturing cases. It did not compare 5 Whys with another technique, and it does not cover software defects or knowledge work.'
    },
    {
        setup: 'I-Corps studies linked lean probing to idea convergence. Some team members had business degrees.',
        question: 'How did business-educated members respond to lean probing?',
        a: 'Led it',
        b: 'Embraced it',
        c: 'Resisted it',
        e: 'Taught it',
        mmr: 400,
        tags: ['Validating Demand', 'Lean Startup'],
        explanation: 'Lean practice works as its model predicts in I-Corps teams, but business-educated members resisted hypothesis-based probing. Team composition limits the method.'
    },
    {
        setup: 'Surveys found group workshops the most used elicitation technique. Your client runs a three-person project.',
        question: 'Where does the workshop usage pattern not hold?',
        a: 'Large programs',
        b: 'Regulated work',
        c: 'Small projects',
        e: 'Remote teams',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Usage Boundary'],
        explanation: 'Interview surveys in Sweden and Pakistan found group techniques used most, except in small projects. Another survey of 21 practitioners found interviews and prototyping used most. Use still does not measure effectiveness.'
    },
    {
        setup: 'Several analysts read one fixed script to client staff. It mixes factual and attitude questions, early and late.',
        question: 'Which question carries the largest interviewer effect?',
        a: 'Early factual',
        b: 'Late factual',
        c: 'Late attitude',
        e: 'Early attitude',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Interviewer Effects'],
        explanation: 'Attitude questions were more prone to interviewer effects than factual questions, and so were questions asked later in the interview. The evidence comes from scripted face-to-face surveys in 28 European countries.'
    },
    {
        setup: 'A colleague cites the expert-influence finding to argue that expert input improves requirements quality.',
        question: 'Which outcome did the expert-influence finding measure?',
        a: 'Requirements quality',
        b: 'Delivery speed',
        c: 'System acceptance',
        e: 'Defect counts',
        mmr: 400,
        tags: ['Stakeholders & Users', 'Expert Users'],
        explanation: 'Research found that self-described functional experts reject a system without substantive influence on its design. The outcome was acceptance, measured in a lab experiment and a field survey, not requirements quality.'
    },
];
exports.default = staffQuestions;
