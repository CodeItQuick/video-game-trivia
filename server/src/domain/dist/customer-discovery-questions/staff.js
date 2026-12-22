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
        a: 'Future tense only',
        b: 'Imperative mood only',
        c: 'Present or past',
        e: 'Passive voice only',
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
    {
        setup: 'Mechanical engineering faculty and students both fixated on one example in a lab study.',
        question: 'Which population did that fixation study not test?',
        a: 'US faculty',
        b: 'US students',
        c: 'Software engineers',
        e: 'Mechanical engineers',
        mmr: 400,
        tags: ['Problem Framing', 'Evidence Limits'],
        explanation: 'The study tested US mechanical engineering faculty and students on lab idea-generation tasks with one example. It did not test software engineers or requirements work.'
    },
    {
        setup: 'Incentive-aligned conjoint, a trade-off survey with a real purchase at stake, beat hypothetical conjoint on hit rate.',
        question: 'By roughly how much did hit rate improve?',
        a: 'About 1 percent',
        b: 'About 50 percent',
        c: 'About 12 percent',
        e: 'About 90 percent',
        mmr: 400,
        tags: ['Validating Demand', 'Incentive Alignment'],
        explanation: 'Incentive-aligned conjoint predicted actual choices better by about 12 percent in hit rate. The gain was larger for durable goods and services. The studies cover consumers, not business buyers.'
    },
    {
        setup: 'A study found 30 to 38 percent of requirements traced fully to customer ideas. A client wants that ratio as a target.',
        question: 'What did the trace ratio depend on?',
        a: 'The customer',
        b: 'The domain',
        c: 'The analyst',
        e: 'The tooling',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Trace Ratio'],
        explanation: 'The 30 to 38 percent figure came from 30 subjects acting as analysts with a fictional customer. The percentages depend on the analyst and were not measured with paying customers.'
    },
    {
        setup: 'A police study found that only 6 to 18 percent of untrained interviewers\' questions were open.',
        question: 'Which group did that police sample not measure?',
        a: 'Police officers',
        b: 'Untrained officers',
        c: 'Software analysts',
        e: 'Child protection staff',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Evidence Limits'],
        explanation: 'Without training, interviewers asked few open questions. The samples were police and child protection interviewers. Software analysts were not measured, although novice student analysts also make many question mistakes.'
    },
    {
        setup: 'A colleague applies a 19-month field finding on user influence to the surgeons at your client.',
        question: 'Which users did that field experiment study?',
        a: 'Surgeons',
        b: 'Executives',
        c: 'Clerks',
        e: 'Developers',
        mmr: 400,
        tags: ['Stakeholders & Users', 'User Influence'],
        explanation: 'The field experiment followed 516 clerical users of one accounting application for 19 months. Real influence raised attitude and performance, while voice alone raised attitude only. It did not study professionals or executives.'
    },
    {
        setup: 'Across 43 design studies, examples traded one idea measure against another.',
        question: 'What did examples cost in exchange for novelty?',
        a: 'Idea speed',
        b: 'Idea cost',
        c: 'Idea variety',
        e: 'Idea length',
        mmr: 400,
        tags: ['Problem Framing', 'Trade-offs'],
        explanation: 'Examples made designers produce fewer categories of ideas, but the ideas were more novel. The benefit grew with fewer and less common examples. Most participants were students.'
    },
    {
        setup: 'Real-consequence choices beat hypothetical ones for grocery purchases. Your client sells enterprise software.',
        question: 'What evidence covers business purchases for this finding?',
        a: 'Strong evidence',
        b: 'Mixed evidence',
        c: 'Absent evidence',
        e: 'Negative evidence',
        mmr: 400,
        tags: ['Validating Demand', 'Real Consequences'],
        explanation: 'Preference questions with real consequences predicted purchases better for grocery products and in a consumer field experiment. No study of a business purchase returned.'
    },
    {
        setup: 'You will observe client dispatchers for a week. Your lead warns about a cost beyond time.',
        question: 'What can observation change in those dispatchers?',
        a: 'Their schedules',
        b: 'Their tools',
        c: 'Their behavior',
        e: 'Their roles',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Observation Costs'],
        explanation: 'Observation reveals practice that differs from description, but it costs time and depends on luck. It can also change behavior through the Hawthorne effect. It helps most where developers and users are far apart.'
    },
    {
        setup: 'A manager says that a low share of open questions is a student trait that professionals outgrow.',
        question: 'What did samples of police interviewers show?',
        a: 'Mostly open questions',
        b: 'About half open',
        c: 'Few open questions',
        e: 'Only open questions',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Open Questions'],
        explanation: 'Untrained police interviewers asked few open questions, only 6 to 18 percent in one sample. The low baseline is not only a student trait. Training with practice and feedback, not years on the job, raised it.'
    },
    {
        setup: 'The champions chosen by the project manager give glowing usability feedback on your pilot.',
        question: 'How much usability variation did personal traits explain?',
        a: 'Up to 2%',
        b: 'Up to 90%',
        c: 'Up to 31%',
        e: 'Up to 60%',
        mmr: 400,
        tags: ['Stakeholders & Users', 'Participant Selection'],
        explanation: 'Project managers tend to select champions, not a representative cross-section. Personal traits explained up to 31 percent of the variation in how users experienced usability, so a champion panel can miss a large share of user experience.'
    },
    {
        setup: 'Your client CFO wants failure rates for software projects surveyed from 1994 to 2007.',
        question: 'Which source overstated failure rates through sampling bias?',
        a: 'Independent surveys',
        b: 'Academic audits',
        c: 'CHAOS reports',
        e: 'Vendor case studies',
        mmr: 400,
        tags: ['Problem Framing', 'Failure Rates'],
        explanation: 'Critics showed that the CHAOS sample was biased toward failed projects, and independent surveys found lower failure rates. This row grades only the failure rate and its method.'
    },
    {
        setup: 'Lab and online studies found that hypothetical price questions understate price sensitivity. You set a launch price from such a survey.',
        question: 'Which way will your launch price tend to err?',
        a: 'Too low',
        b: 'Exactly right',
        c: 'Too high',
        e: 'Unpredictably',
        mmr: 400,
        tags: ['Validating Demand', 'Price Sensitivity'],
        explanation: 'Hypothetical questions understate price sensitivity, so a survey makes buyers look more tolerant of a high price than they are. The evidence covers consumer products in lab and online settings.'
    },
    {
        setup: 'A review lists project types where ethnography helps most. Your client asks how outcomes were measured.',
        question: 'What does that ethnography guidance rest on?',
        a: 'Controlled trials',
        b: 'Cost audits',
        c: 'Reported factors',
        e: 'Field metrics',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Ethnography Evidence'],
        explanation: 'The guidance comes from a literature review of reported factors, not from measured outcomes. Practitioners seldom know or use ethnography, so field data stays thin.'
    },
    {
        setup: 'A stakeholder rates your listening poorly after you disagree with her plan in a workshop.',
        question: 'What does her low rating most likely reflect?',
        a: 'Your listening',
        b: 'Her fatigue',
        c: 'Her disagreement',
        e: 'Room acoustics',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Listening'],
        explanation: 'Speakers judged a listener who disagreed with them as a worse listener, even when the listening behavior was the same. The evidence comes from adults in lab and online conversations.'
    },
    {
        setup: 'Your client wants a firm rule on who designs report screens, based on the presentation-input finding.',
        question: 'How many studies back the presentation-input finding?',
        a: 'Dozens',
        b: 'A meta-analysis',
        c: 'One study',
        e: 'Five replications',
        mmr: 400,
        tags: ['Stakeholders & Users', 'Participation Scope'],
        explanation: 'The finding that general business users harm outcomes through presentation requirements, unless they are experienced middle managers, comes from one US cross-industry survey. It is a single study.'
    },
    {
        setup: 'Your client builds business software with an on-site customer. A team cites the Bosch 61 percent share.',
        question: 'How far does the Bosch 61 percent share generalize?',
        a: 'All software projects',
        b: 'All automotive software',
        c: 'One project only',
        e: 'Most embedded projects',
        mmr: 400,
        tags: ['Problem Framing', 'Evidence Limits'],
        explanation: 'The 61 percent share came from one embedded automotive project at one company. The share can differ in business software or with an on-site customer.'
    },
    {
        setup: 'Two consumer experiments, each with a survey and a field study, found closed payment questions beat open ones.',
        question: 'Which markets does the closed-question advantage cover?',
        a: 'All markets',
        b: 'Enterprise proven',
        c: 'Consumer tested',
        e: 'Services only',
        mmr: 400,
        tags: ['Validating Demand', 'Question Format'],
        explanation: 'Closed questions estimated real willingness to pay for a new innovation more accurately than open questions. The evidence is two consumer experiments, and open questions worked for category experts.'
    },
    {
        setup: 'You compare one focus group of eight with one individual interview on the same topic.',
        question: 'How do unique items compare per single session?',
        a: 'Group far ahead',
        b: 'Interview far ahead',
        c: 'Neither far ahead',
        e: 'Neither produced',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Session Counts'],
        explanation: 'Per person, interviews give more distinct ideas than focus groups. At the session level, one focus group and one interview produced similar numbers of unique items. The sources are health and market research.'
    },
    {
        setup: 'To save time, you swap past-behavior questions for hypothetical ones on the same topic.',
        question: 'How interchangeable are the two question types?',
        a: 'Fully interchangeable',
        b: 'Completely unrelated',
        c: 'Loosely related',
        e: 'Inversely related',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Question Types'],
        explanation: 'Hypothetical and past-behavior questions written for the same attribute correlated only about 0.40, so they are not interchangeable. The evidence comes from structured employment interviews, not elicitation.'
    },
    {
        setup: 'A colleague cites participation studies from the 1980s to plan a modern cloud rollout.',
        question: 'What decided whether participation helped in those studies?',
        a: 'Budget',
        b: 'Seniority',
        c: 'Complexity',
        e: 'Branding',
        mmr: 400,
        tags: ['Stakeholders & Users', 'Contingency'],
        explanation: 'The studies found that the benefit of participation depends on task complexity and system complexity. Specific behaviors improved satisfaction only in some contexts. They cover organizational projects from the 1980s and 1990s.'
    },
    {
        setup: 'A teammate claims that most software failures trace back to requirements and other early work.',
        question: 'What did two large systems show about requirement faults?',
        a: 'Most faults',
        b: 'Almost none',
        c: 'Top three',
        e: 'Exactly half',
        mmr: 400,
        tags: ['Problem Framing', 'Fault Types'],
        explanation: 'In two large systems, requirement faults were one of the three most common types, with coding faults and data problems. That does not make them the source of most failures, and it is not a general census.'
    },
    {
        setup: 'At 3M, lead user projects, which draw on users ahead of the market, were compared with traditional projects.',
        question: 'What did 3M lead user projects show eight times higher?',
        a: 'Realized profit',
        b: 'Actual sales',
        c: 'Forecast sales',
        e: 'Customer count',
        mmr: 400,
        tags: ['Validating Demand', 'Lead Users'],
        explanation: 'At 3M, lead user projects had forecast sales more than eight times those of traditional projects. That is a forecast, not realized sales.'
    },
    {
        setup: 'Lab work shows pooled solo ideas beat interacting groups. You plan a requirements workshop with a paying customer.',
        question: 'What evidence covers customer requirements workshops directly?',
        a: 'Many direct trials',
        b: 'Mixed field trials',
        c: 'Untested directly',
        e: 'Reversed field results',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Evidence Gap'],
        explanation: 'Nominal groups outproduce interacting groups in lab research, mostly with students. No returned study measured the effect in a requirements workshop with a customer. The direction is likely, but the size there is unknown.'
    },
    {
        setup: 'A client\'s senior finance experts estimate a budget right after you mention a starting figure.',
        question: 'How large is the experts\' anchoring effect?',
        a: 'No effect',
        b: 'Fully reversed',
        c: 'Still significant',
        e: 'Larger than novices',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Anchoring'],
        explanation: 'Respondents with more topic knowledge were less affected by a suggested number, but experts still showed a significant anchoring effect. The evidence comes from numeric judgments by students and finance professionals.'
    },
    {
        setup: 'A colleague cites the functional-resistance cases to plan discovery interviews before anything is built.',
        question: 'Which project stage did the resistance cases describe?',
        a: 'Early elicitation',
        b: 'Vendor selection',
        c: 'Post-build implementation',
        e: 'Contract signing',
        mmr: 400,
        tags: ['Stakeholders & Users', 'User Resistance'],
        explanation: 'The finding that resistance often signals real problems comes from published case descriptions of IT implementation after the build. It does not cover elicitation before a system exists.'
    },
    {
        setup: 'A vendor says that goal modeling methods are well validated. You count controlled experiments in the top-cited literature.',
        question: 'How common were controlled goal modeling experiments?',
        a: 'Dominant',
        b: 'Half',
        c: 'Rare',
        e: 'Universal',
        mmr: 400,
        tags: ['Problem Framing', 'Goal Modeling'],
        explanation: 'Of 246 top-cited goal-oriented papers up to 2015, most proposed new methods, and controlled experiments were rare. Later work can change the count.'
    },
    {
        setup: 'Pivot studies used Kauffman survey ventures and counted a change of industry code as a pivot.',
        question: 'What limits how far these pivot findings reach?',
        a: 'Huge samples',
        b: 'Random assignment',
        c: 'Proxy measure',
        e: 'Many replications',
        mmr: 400,
        tags: ['Validating Demand', 'Pivots'],
        explanation: 'The inverted-U link between pivots and revenue comes from Kauffman survey ventures, with a change of industry code as the proxy for a pivot. Both papers come from the same authors and data.'
    },
    {
        setup: 'Your eight-person workshop lost ideas. You can change one thing before the next session.',
        question: 'Which change targets the largest source of loss?',
        a: 'Anonymous scoring',
        b: 'Individual quotas',
        c: 'Parallel writing',
        e: 'Smaller rewards',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Blocking Remedy'],
        explanation: 'Most of the loss comes from production blocking, because only one member can speak at a time. Parallel writing removes it. Free riding and fear of judgment, which quotas and anonymity target, explained less.'
    },
    {
        setup: 'No recording of the interview exists, so you plan a playback review from your detailed notes instead.',
        question: 'Why can notes not stand in for the recording?',
        a: 'Excess detail',
        b: 'Legal risk',
        c: 'Lost details',
        e: 'Reviewer bias',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Interview Review'],
        explanation: 'A review of the recording found 68 percent of all ambiguities discovered. Notes cannot replace the recording, because trained investigators\' notes omitted 39 percent of key details.'
    },
    {
        setup: 'Use of your system is voluntary, unlike the mandatory HR systems in the switching-cost studies.',
        question: 'How directly does the switching-cost finding transfer?',
        a: 'Fully transfers',
        b: 'Reverses',
        c: 'Unclear',
        e: 'Doubles',
        mmr: 400,
        tags: ['Stakeholders & Users', 'User Resistance'],
        explanation: 'Studies found that perceived switching costs raise resistance before go-live, and that value and support reduce it. They studied enterprise and HR systems with mandatory use in single organizations, so voluntary use is outside their range.'
    },
    {
        setup: 'A client picks KAOS over i* because a paper ranked it higher. The experiments used students.',
        question: 'What did goal model quality depend on there?',
        a: 'Popularity',
        b: 'Tool price',
        c: 'Context',
        e: 'Seniority',
        mmr: 400,
        tags: ['Problem Framing', 'Goal Modeling'],
        explanation: 'In the i* and KAOS experiments, neither language won in general. Model quality depended on the language characteristics and the context. The experiments used students, not practitioners.'
    },
    {
        setup: 'After negative feedback, two founders must rework their value proposition. One leads a large team, and one works alone.',
        question: 'Which founder will change the value proposition more readily?',
        a: 'Solo founder',
        b: 'Neither one',
        c: 'Large team',
        e: 'Newer founder',
        mmr: 400,
        tags: ['Validating Demand', 'Value Proposition'],
        explanation: 'Entrepreneurs resisted changes to the value proposition, and experience, mentoring and team size helped them change it. The studies cover early-stage ventures in business model experiments.'
    },
    {
        setup: 'A corporate study found group brainstorming halved idea output. Your client asks if it covers software workshops.',
        question: 'What did the out-of-lab brainstorm studies test?',
        a: 'Software workshops',
        b: 'Student labs',
        c: 'Workplace issues',
        e: 'Code reviews',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Field Scope'],
        explanation: 'Outside the lab, trained employees brainstormed a job-relevant issue, and a marketing study used customer service ideas. Both found the group loss. Neither was a software requirements workshop, and the samples were small.'
    },
    {
        setup: 'A colleague cites a 26 percent overlap between the ambiguities that an analyst and a reviewer found.',
        question: 'What evidence base supports that overlap figure?',
        a: 'Repeated field trials',
        b: 'A large meta-analysis',
        c: 'One exploratory study',
        e: 'Industry surveys',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Evidence Limits'],
        explanation: 'The analyst and a second reviewer found different ambiguities, with only 26 percent overlap. This comes from one exploratory study with a small number of student pairs, so the figure is a first estimate.'
    },
    {
        setup: 'A client says requirement conflicts on your project are purely technical disputes.',
        question: 'Which causes did the conflict studies also find?',
        a: 'Hardware faults',
        b: 'Network outages',
        c: 'Social causes',
        e: 'License fees',
        mmr: 400,
        tags: ['Stakeholders & Users', 'Stakeholder Conflict'],
        explanation: 'A synthesis of cases and practitioner interviews found that requirement conflicts arise from social as well as technical causes, and from scope left too undefined. Many conflicts shifted type over time. The samples are small.'
    },
    {
        setup: 'You hire for problem construction ability, and you expect the same payoff on every client problem.',
        question: 'What did the size of the ability link depend on?',
        a: 'Fixed everywhere',
        b: 'Team size',
        c: 'Problem type',
        e: 'Seniority',
        mmr: 400,
        tags: ['Problem Framing', 'Problem Construction'],
        explanation: 'Higher problem construction ability predicted better and more original solutions, but the size of the link depended on the problem. The participants were university students.'
    },
    {
        setup: 'An incubator study of 142 Israeli tech ventures from the 1990s linked early sales to long survival.',
        question: 'How far ahead did early sales predict survival?',
        a: 'One year',
        b: 'Five years',
        c: 'Two decades',
        e: 'Six months',
        mmr: 400,
        tags: ['Validating Demand', 'Early Traction'],
        explanation: 'Early sales traction in the first years strongly predicted survival one and two decades later. The ventures came from one government incubator program.'
    },
    {
        setup: 'Groups overrate their brainstorm output. Your client asks about tasks with one right answer, such as rule finding.',
        question: 'Did the group overrating extend to that task?',
        a: 'No, it reversed',
        b: 'Not yet studied',
        c: 'Yes, one study',
        e: 'Yes, every study',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Illusion Scope'],
        explanation: 'Interacting groups rate their own output above solo workers despite fewer ideas. One study extended the effect to a convergent rule induction task. That is a single result, not a general pattern.'
    },
    {
        setup: 'Your course for analysts relies on peers to review each other\'s practice interviews. No expert reviews them.',
        question: 'What do you add to catch missed faults?',
        a: 'More peer review',
        b: 'Longer role-play',
        c: 'Expert review',
        e: 'Self-ratings',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Peer Review'],
        explanation: 'Training with role-play, peer review and self-assessment reduced student analysts\' mistakes. Peer reviewers rate an interview higher than experts do, so peer review alone misses faults.'
    },
    {
        setup: 'A colleague says frequent user contact causes stable requirements, and cites the volatility surveys.',
        question: 'What kind of link did the volatility surveys show?',
        a: 'Proven cause',
        b: 'No link',
        c: 'Correlation only',
        e: 'Reverse cause',
        mmr: 400,
        tags: ['Stakeholders & Users', 'Requirements Volatility'],
        explanation: 'Survey data found that frequent user-developer communication goes with more stable requirements, and that volatility increases overruns. The data come from before 2010 and show correlation, not cause.'
    },
    {
        setup: 'You compare problem finding tasks with divergent thinking tasks across 10 studies of originality.',
        question: 'How large was the problem finding originality effect?',
        a: 'Negligible',
        b: 'Small',
        c: 'Large',
        e: 'Reversed',
        mmr: 400,
        tags: ['Problem Framing', 'Effect Size'],
        explanation: 'Problem finding tasks produced more original responses than divergent thinking tasks, with a large effect across 10 studies. The tasks were psychometric tasks in general populations, not engineering work.'
    },
    {
        setup: 'A study measured early scaling through a startup\'s first manager and sales job postings.',
        question: 'What does that hiring measure not directly capture?',
        a: 'Hiring timing',
        b: 'Job counts',
        c: 'Validated demand',
        e: 'Posting dates',
        mmr: 400,
        tags: ['Validating Demand', 'Premature Scaling'],
        explanation: 'Startups that scaled early by this measure were more likely to fail, with no gain in exits. The measure is hiring, not a direct measure of validated demand.'
    },
    {
        setup: 'In one study, group work after solo writing raised one outcome but not the number of ideas.',
        question: 'What did the later group phase raise there?',
        a: 'Volume',
        b: 'Speed',
        c: 'Originality',
        e: 'Consensus',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Hybrid Boundary'],
        explanation: 'Hybrid processes produced more ideas and better best ideas in lab experiments. One related study found that group work after individual work raised originality but not the number of ideas.'
    },
    {
        setup: 'In a familiar domain, the client insists that analysts with more professional years elicit better.',
        question: 'What effect did professional experience show in experiments?',
        a: 'Strong positive',
        b: 'No effect',
        c: 'Moderate negative',
        e: 'Small positive',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Experience'],
        explanation: 'In a familiar domain, interview experience helped, while professional experience had a moderate negative effect. In an unfamiliar domain, no type of experience related to effectiveness. These were lab quasi-experiments with open interviews.'
    },
    {
        format: 'standard',
        setup: 'Your colleague builds a model that forecasts requirements change from three causes: customer needs, developer learning and company policy. In industrial case studies, most changes came from these causes. A 2012 review found five papers with data on the causes of change. Your colleague weights each cause by the number of papers that name it.',
        question: 'Which parts of the model does this research support?',
        a: 'The causes as a first list, and also their weights',
        b: 'The causes as a complete list, but not their weights',
        c: 'The causes as a first list, but not their weights',
        e: 'The causes as a first list, and the order of their weights',
        mmr: 400,
        tags: ['Stakeholders & Users', 'Requirements Change'],
        explanation: 'Industrial case studies found that requirements change comes mostly from customer needs, the growing ' +
            'understanding of the developers and changes in organization policy. So these causes are a good first ' +
            'list. The list is not complete, because "mostly" leaves other causes, and a review of 2012 found only ' +
            'five papers with empirical data. The number of papers that name a cause shows what researchers looked ' +
            'at. It does not show how much change the cause brings, so it gives no weight and also no order of the ' +
            'weights. The studies did not test a forecast model, so this judgment of the model is our conclusion. ' +
            'Newer papers can also exist. Before you put published numbers into a model, ask what each number counts.',
        intent: {
            learningObjective: 'Decide what a small set of published studies can give a forecast model of requirements change.',
            assessmentType: 'evidence-interpretation',
            intendedAudience: 'a staff product person',
            requiredKnowledge: ['a count of papers does not measure the size of an effect'],
            essentialContext: ['most changes in the case studies came from three causes', 'five papers have data on the causes', 'each weight is the number of papers that name the cause'],
            misconceptionTested: 'a cause that more papers name causes more change',
            evidenceClaimIds: ['customer_discovery-117'],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'The number of papers that name a cause shows how much the cause matters.',
                    whyPlausible: 'Agreement between papers does make it more certain that a cause exists.',
                    whyIncorrect: 'The number counts papers and not changes, so it does not measure the effect of a cause.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'The main causes in the research are all the causes.',
                    whyPlausible: 'Most changes came from these causes, so the list looks finished.',
                    whyIncorrect: 'Most changes are not all changes, and five papers are too few to exclude another cause.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'A count of papers is too rough for a size, but it does rank the causes.',
                    whyPlausible: 'A rank needs less precise data than a size, so this looks like a careful middle way.',
                    whyIncorrect: 'The count shows what researchers studied. A cause in few papers can still bring the most change.',
                    isInvented: true,
                },
            ],
        },
    },
    {
        setup: 'Your Six Sigma client tracks definition time across 1,558 projects. Complexity and team experience vary.',
        question: 'What weakened the U-shaped definition time effect?',
        a: 'Project complexity',
        b: 'Larger budgets',
        c: 'Prior experience',
        e: 'Senior sponsors',
        mmr: 400,
        tags: ['Problem Framing', 'Definition Time'],
        explanation: 'Prior project experience weakened the U-shaped effect of definition time on duration, and project complexity strengthened it. The projects came from one company.'
    },
    {
        setup: 'A teammate says a few dedicated backers giving large sums prove a market. Another campaign has many small backers.',
        question: 'Which campaign feature predicted reaching market?',
        a: 'Average pledge',
        b: 'Campaign length',
        c: 'Backer count',
        e: 'Video quality',
        mmr: 400,
        tags: ['Validating Demand', 'Crowdfunding'],
        explanation: 'The number of backers predicted market entry, and the average contribution did not. Backers and mainstream buyers are distinct markets, so a large crowd raised adoption but lowered satisfaction.'
    },
    {
        setup: 'You compare online and face-to-face client focus groups on transcripts and idea counts.',
        question: 'What do face-to-face focus groups produce more of?',
        a: 'Ideas',
        b: 'Unique ideas',
        c: 'Words',
        e: 'Participants',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Online Trade-off'],
        explanation: 'Online and face-to-face focus groups produced about the same number of ideas, but face-to-face groups produced more words. Half of the reviewed studies also reported less interaction online.'
    },
    {
        setup: 'Studies show that domain knowledge both eases talk with customers and causes skipped issues.',
        question: 'What does the domain knowledge evidence leave unknown?',
        a: 'Either direction',
        b: 'The benefit',
        c: 'Their sizes',
        e: 'The harm',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Evidence Limits'],
        explanation: 'Domain knowledge helps communication but also leads to tacit assumptions and skipped issues. The exploratory studies with small samples show the two directions, not their size.'
    },
    {
        setup: 'A colleague uses the nonlinear customer involvement finding to predict the success of your system.',
        question: 'What outcome did the 339-firm study measure?',
        a: 'System success',
        b: 'User satisfaction',
        c: 'Innovation performance',
        e: 'Defect rates',
        mmr: 400,
        tags: ['Stakeholders & Users', 'Customer Dependence'],
        explanation: 'The study of 339 Italian knowledge-intensive service firms found a nonlinear link between customer involvement and innovation performance. It measured innovation performance, not system success.'
    },
    {
        setup: 'A manager reads that experts spend more time on scoping, and mandates double scoping time.',
        question: 'What is scoping time in the expertise evidence?',
        a: 'Proven cause',
        b: 'Wasted effort',
        c: 'Expertise marker',
        e: 'Novice habit',
        mmr: 400,
        tags: ['Problem Framing', 'Evidence Limits'],
        explanation: 'Experts spend more time scoping a problem than novices. That time marks expertise, but it does not prove that more time alone causes better results.'
    },
    {
        setup: 'Your pilot moves from a routine reorder to a novel, high-stakes platform purchase.',
        question: 'What happens to your champion\'s share of influence?',
        a: 'Rises',
        b: 'Unchanged',
        c: 'Falls',
        e: 'Peaks',
        mmr: 400,
        tags: ['Validating Demand', 'Buying Center'],
        explanation: 'As a purchase becomes more complex, novel or important, the buying center grows and the influence of any one buyer falls. Some cumulative findings are mixed, and most data predate 2000.'
    },
    {
        setup: 'One case study ranked interviews, a survey and focus groups on explainability needs for one HR system.',
        question: 'Which method ranked least efficient in that case?',
        a: 'Interviews',
        b: 'Online survey',
        c: 'Focus groups',
        e: 'None differed',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Focus Group Cost'],
        explanation: 'Focus groups were the least efficient in that case study. Interviews gave the most distinct needs per participant per hour, and the survey gave the most needs in total. It covered one system with 18 interviews and two groups.'
    },
    {
        setup: 'Your survey of client staff starts each value question with a suggested default figure.',
        question: 'Which change reduces the bias from that figure?',
        a: 'Bigger defaults',
        b: 'Repeated defaults',
        c: 'Remove defaults',
        e: 'Rounded defaults',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Anchoring'],
        explanation: 'A starting value suggested during elicitation biases the stated preferences, and counter-anchors or no anchors reduce the bias. The evidence comes from value function elicitation with lay respondents.'
    },
    {
        setup: 'A survey found that coproduction raised project success, as judged by the users in the teams.',
        question: 'What kind of success did the coproduction survey measure?',
        a: 'Audited cost',
        b: 'Defect counts',
        c: 'Perceived success',
        e: 'Market share',
        mmr: 400,
        tags: ['Stakeholders & Users', 'Coproduction'],
        explanation: 'A survey of 128 users in development teams across industries found that coproduction improves outcomes. The outcome was perceived success, not an audited or objective measure.'
    },
    {
        setup: 'Software design participants got the same client wishes, framed either as requirements or as ideas.',
        question: 'What did requirement framing cost the designs?',
        a: 'Practicality',
        b: 'Feasibility',
        c: 'Originality',
        e: 'Readability',
        mmr: 400,
        tags: ['Problem Framing', 'Requirement Framing'],
        explanation: 'Requirement framing produced less original but more practical designs than idea framing. The evidence is three randomized experiments of 34 to 42 participants, not professional teams.'
    },
    {
        setup: 'In one study of 251 purchase decisions, expert power ranked strongest. Buying group size and time pressure varied.',
        question: 'What changed the effect of each power base?',
        a: 'Vendor brand',
        b: 'Product color',
        c: 'Team size',
        e: 'Meeting room',
        mmr: 400,
        tags: ['Validating Demand', 'Buyer Influence'],
        explanation: 'Expert power was the strongest source of influence in one field study. The effect of each power base varied with buying center size and time pressure.'
    },
    {
        setup: 'Your client negotiates requirements. Stakeholders can post in a written thread at any time, and also meet live.',
        question: 'Which order worked better for requirements negotiation?',
        a: 'Meeting first',
        b: 'Meeting only',
        c: 'Thread first',
        e: 'Thread only',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Negotiation Order'],
        explanation: 'A related study found that negotiation worked better when an asynchronous structured discussion came before the synchronous meeting. Combined groups also produced more creative requirements. The teams were graduate students.'
    },
    {
        setup: 'Two analysts both expect the client to want automation. One is skilled at open questions and one is not.',
        question: 'In one study, who showed the assumption effect?',
        a: 'The skilled one',
        b: 'Both equally',
        c: 'The unskilled one',
        e: 'Neither one',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Interviewer Bias'],
        explanation: 'Interviewers with a prior assumption asked more non-recommended questions and reached fewer correct conclusions. In one study, only interviewers who were poor at open questions showed the effect.'
    },
    {
        setup: 'A colleague cites the aged care survey on developer and user judgment gaps as settled evidence.',
        question: 'What is the status of that aged care survey?',
        a: 'Meta-analysis',
        b: 'Trial',
        c: 'Preprint',
        e: 'Retraction',
        mmr: 400,
        tags: ['Stakeholders & Users', 'Perception Gap'],
        explanation: 'Developers tend to overestimate user satisfaction, per organizational studies and a single-project case. The aged care survey that also supports it is a preprint, so it has not passed peer review.'
    },
    {
        setup: 'You frame the same pilot risk as hours saved or as hours lost when you brief the client engineers.',
        question: 'Whose risk choices did gain or loss framing change?',
        a: 'Only students',
        b: 'Only managers',
        c: 'Engineers too',
        e: 'Nobody',
        mmr: 400,
        tags: ['Problem Framing', 'Risk Framing'],
        explanation: 'Gain or loss framing of equivalent options changed the risk choices of software engineers and design engineers. The effect in engineers was not identical to the general one.'
    },
    {
        setup: 'A survey of 120 entrepreneurs linked preorders and customer talks to performance.',
        question: 'What study design limits a causal reading here?',
        a: 'Randomized trial',
        b: 'Long panel',
        c: 'Cross-sectional survey',
        e: 'Field experiment',
        mmr: 400,
        tags: ['Validating Demand', 'Preorders'],
        explanation: 'The link between customer talks, preorders and performance comes from one cross-sectional survey of 120 US entrepreneurs. It shows correlation, not cause, and planning correlated too.'
    },
    {
        setup: 'After a JAD project, a joint user and developer workshop, you survey designers and users separately.',
        question: 'Who rated the JAD outcome more favorably?',
        a: 'Users',
        b: 'Sponsors',
        c: 'Designers',
        e: 'Neither group',
        mmr: 400,
        tags: ['Elicitation Techniques', 'JAD Ratings'],
        explanation: 'A survey of 94 designer and user pairs from 57 projects found that designers rated JAD better than users did. Field studies found modest gains, best on small, focused projects. The data is from the 1990s.'
    },
    {
        setup: 'A teammate cites research that closed questions make respondents stick to the offered answers.',
        question: 'In which format was that restriction measured?',
        a: 'Live interviews',
        b: 'Focus groups',
        c: 'Web surveys',
        e: 'Field observation',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Evidence Limits'],
        explanation: 'Closed questions led respondents to restrict themselves to the offered answers, while open questions gave more diverse but more missing answers. The evidence comes from web surveys and management surveys, not live elicitation interviews.'
    },
    {
        setup: 'A colleague wants to apply the participation and scope change finding to every kind of firm.',
        question: 'What sample did the scope change finding come from?',
        a: 'Many industries',
        b: 'Startups worldwide',
        c: 'One manufacturer',
        e: 'Public agencies',
        mmr: 400,
        tags: ['Stakeholders & Users', 'Scope Change'],
        explanation: 'The finding comes from 117 complex projects at one Fortune 100 manufacturing firm over four years. The two sources report the same data set, so the base is narrow.'
    },
    {
        setup: 'Under loss framing, most people seek risk. One study tested design engineers in the same way.',
        question: 'How did those engineers behave under loss framing?',
        a: 'Risk seeking',
        b: 'Risk averse',
        c: 'Risk neutral',
        e: 'Indecisive',
        mmr: 400,
        tags: ['Problem Framing', 'Risk Framing'],
        explanation: 'Framing changed engineers\' risk choices, but in one study engineers were risk neutral under loss framing, unlike other populations. The evidence comes from survey experiments and design scenarios.'
    },
    {
        setup: 'Your client has no expert facilitator for its JAD workshop. You add silent solo idea writing first.',
        question: 'What did solo writing in JAD reduce in experiments?',
        a: 'Session count',
        b: 'Attendance rate',
        c: 'Facilitator need',
        e: 'Requirement quality',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Facilitator Need'],
        explanation: 'A lab experiment found that adding the nominal group technique to JAD improved requirement quality and reduced the need for an expert facilitator. The problem was simulated, and the same authors reported both papers.'
    },
    {
        setup: 'A study found that novice interviewers did not improve over three interviews without feedback.',
        question: 'Which group did the novice study leave untested?',
        a: 'Students',
        b: 'Novices',
        c: 'Professionals',
        e: 'Role-players',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Evidence Limits'],
        explanation: 'Novice interviewers made many mistakes in wording, omission and order, and did not improve without feedback. The study used students with a fictional customer. Professionals were not tested, although police interviewers also start with few open questions.'
    },
    {
        setup: 'Across 136 papers with about 30,000 participants, researchers pooled gain and loss framing of risky choices.',
        question: 'How large was the pooled risky-choice framing effect?',
        a: 'Negligible',
        b: 'Overwhelming',
        c: 'Modest',
        e: 'Total',
        mmr: 400,
        tags: ['Problem Framing', 'Effect Size'],
        explanation: 'Framing a risky choice as a gain or a loss had a small to moderate effect across 136 papers. The size depended on the research design and the response mode.'
    },
    {
        setup: 'Studies show analysts pick open interviews by habit. Your client asks how much a poor choice costs.',
        question: 'What do technique choice studies measure about cost?',
        a: 'Savings',
        b: 'Overruns',
        c: 'Unmeasured',
        e: 'Losses',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Choice Cost'],
        explanation: 'The studies describe how analysts choose techniques, by habit and familiarity. They do not measure the cost of a poor choice. Any figure for that cost goes past the evidence.'
    },
    {
        setup: 'A client lead asks how often interview ambiguities reveal tacit knowledge, the know-how people do not say aloud.',
        question: 'How often does ambiguity help, per the evidence?',
        a: 'Nearly always',
        b: 'About half',
        c: 'Unknown share',
        e: 'Almost never',
        mmr: 400,
        tags: ['Interviewing & Analyst Skill', 'Evidence Limits'],
        explanation: 'Qualitative and exploratory studies show that an ambiguity can disclose tacit knowledge. They describe how ambiguity can work, not how often it helps.'
    },
    {
        setup: 'Surveys say practitioners rarely build formal goal models. A researcher asks how the data was gathered.',
        question: 'What kind of data backs the goal model finding?',
        a: 'Logs',
        b: 'Audits',
        c: 'Self-report',
        e: 'Metrics',
        mmr: 400,
        tags: ['Elicitation Techniques', 'Goal Evidence'],
        explanation: 'The finding rests on a questionnaire of experienced practitioners and a survey of 84 practitioners in Turkey. Both are self-report, so actual modeling practice was not observed.'
    },
];
exports.default = staffQuestions;
