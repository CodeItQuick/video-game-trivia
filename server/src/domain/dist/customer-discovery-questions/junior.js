"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorQuestions = [
    {
        setup: 'A teammate says an open, unplanned chat is the best way to learn what a customer needs.',
        question: 'Which technique did reviews of elicitation studies rank higher?',
        a: 'Card sorting',
        b: 'Free conversation',
        c: 'Structured interviews',
        e: 'Thinking aloud',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Interviews'],
        explanation: 'Systematic reviews of elicitation experiments found interviews among the most effective ' +
            'techniques, and structured interviews did best. Card sorting, ranking and thinking aloud tended to do ' +
            'worse than interviews. Most of these studies used students and a role-played customer.'
    },
    {
        setup: 'You plan to ask each user what they want, and write their answers down as the requirements.',
        question: 'What common problem does this plan miss?',
        a: 'Too many requirements',
        b: 'Deliberate lies',
        c: 'Unspoken needs',
        e: 'Interview fatigue',
        mmr: 100,
        tags: ['Stakeholders & Users', 'Interviews'],
        explanation: 'In one interview study, 42 percent of practitioners named stakeholders who cannot put their ' +
            'needs into words as a challenge. It is among the elicitation issues that practitioners discuss most. ' +
            'Asking alone does not bring out what people do without thinking about it.'
    },
    {
        setup: 'Ten prospective users tell you that they would definitely use the new tool every week.',
        question: 'How well do statements like this predict behavior?',
        a: 'Perfectly well',
        b: 'Not at all',
        c: 'Only partly',
        e: 'Very closely',
        mmr: 100,
        tags: ['Validating Demand', 'Stated Intentions'],
        explanation: 'Three meta-analyses agree that stated intentions only partly predict behavior. A ' +
            'medium-to-large change in intention produces only a small-to-medium change in what people do. These ' +
            'studies cover the general population, not software buyers in particular.'
    },
    {
        setup: 'The manager who commissioned the system offers to speak for the warehouse staff who will use it.',
        question: 'What does research show about stand-ins like this?',
        a: 'Accurate picture',
        b: 'Identical results',
        c: 'Misjudged needs',
        e: 'Better than users',
        mmr: 100,
        tags: ['Stakeholders & Users', 'User Proxies'],
        explanation: 'Studies found that business representatives and developers who stand in for end users ' +
            'misjudge what end users need. When end users take part early, the software fits their daily routine ' +
            'better. The person who pays for a system is often not the person who uses it.'
    },
    {
        setup: 'Users describe their process in a meeting. You could also watch them do the work at their desks.',
        question: 'What does watching the work in place usually reveal?',
        a: 'Identical process',
        b: 'Faster workers',
        c: 'Different practice',
        e: 'Fewer users',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Tacit Knowledge'],
        explanation: 'Observation studies found that work in place often differs from how people describe it. ' +
            'What analysts saw changed designs that interviews and meetings had already produced. People leave out ' +
            'steps that they no longer notice.'
    },
    {
        setup: 'You are new to customer interviews. A colleague says that you will improve just by running more of them.',
        question: 'Where do novice interviewers make the most mistakes?',
        a: 'Note taking',
        b: 'Time keeping',
        c: 'Question wording',
        e: 'Room setup',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Interviews'],
        explanation: 'Studies of student analysts found the most mistakes in how they worded questions, which ' +
            'questions they left out, and the order of the interview. They did not improve over three interviews ' +
            'without targeted feedback. Practice alone did not fix the mistakes.'
    },
    {
        setup: 'After a customer interview, you can listen to the recording again, or trust what you noticed live.',
        question: 'Where were most ambiguities found in one study?',
        a: 'Live interview',
        b: 'Later testing',
        c: 'Playback review',
        e: 'Customer email',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Interview Review'],
        explanation: 'In a study of elicitation interviews, reviewers of the recordings found 68 percent of all ' +
            'ambiguities discovered. Only 32 percent came up during the interviews. Listening again catches what ' +
            'the interviewer missed in the moment.'
    },
    {
        setup: 'After a site visit, an analyst writes a short report of what they learned about the domain.',
        question: 'Compared with direct questions, how much does the report show?',
        a: 'Same amount',
        b: 'Slightly more',
        c: 'Much less',
        e: 'Much more',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Interview Review'],
        explanation: 'A study found that analysts recall much more than they write down. Domain elements became ' +
            'much more visible when researchers asked the analysts directly than when the analysts wrote a report. ' +
            'Ask the analyst, not only the document.'
    },
    {
        setup: 'A teammate says the stakeholders are obvious: the direct users and the development team.',
        question: 'What happens when a project misses a stakeholder?',
        a: 'Nothing measurable',
        b: 'Faster delivery',
        c: 'Missing requirements',
        e: 'Lower costs',
        mmr: 100,
        tags: ['Stakeholders & Users', 'Identification'],
        explanation: 'Studies link missing stakeholders to missing requirements, to late requirements from ' +
            'critical stakeholders, and to rising project costs. Research also reports the belief that direct users ' +
            'and the development team are the only stakeholders. That belief is how people get missed.'
    },
    {
        setup: 'Your team asks "why" five times about a customer complaint, and stops at the fifth answer.',
        question: 'How reliably does this remove the real root cause?',
        a: 'Almost always',
        b: 'About 90 percent',
        c: 'Under half',
        e: 'Almost never',
        mmr: 100,
        tags: ['Problem Framing', '5 Whys'],
        explanation: 'In 91 industrial cases of 5 Whys, 22 percent failed to identify a root cause, 48 percent ' +
            'lacked a proper cause-and-effect chain, and only 40 percent removed the root cause. The cases were ' +
            'manufacturing defects. The method is popular, but not because evidence shows that it works.'
    },
    {
        setup: 'You have one week on a client site to learn what a new scheduling tool must do.',
        question: 'Which technique should lead your elicitation week?',
        a: 'Card sorting sessions',
        b: 'Ranking exercises',
        c: 'Structured interviews',
        e: 'Thinking-aloud sessions',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Interview Format'],
        explanation: 'Reviews of elicitation experiments found interviews among the most effective techniques, and structured interviews did best. Card sorting, ranking and thinking aloud tended to elicit less. Most of these experiments used students in a lab.'
    },
    {
        setup: 'In lab studies, people who watched a filmed event answered either open questions or misleading questions.',
        question: 'How did open questions change the accuracy of reports?',
        a: 'Lowered it',
        b: 'Left it unchanged',
        c: 'Raised it',
        e: 'Halved it',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Question Types'],
        explanation: 'Open questions raised both the amount and the accuracy of what people reported, while misleading questions lowered the accuracy. These were lab studies of mock eyewitnesses. Stakeholders who describe their own work were not tested.'
    },
    {
        setup: 'Your client plans a product with no equivalent yet. A teammate says asking typical users for features is enough.',
        question: 'How well can typical users state these needs?',
        a: 'Precisely',
        b: 'Expertly',
        c: 'Poorly',
        e: 'Perfectly',
        mmr: 100,
        tags: ['Stakeholders & Users', 'Unstated Needs'],
        explanation: 'Practitioners often report that stakeholders cannot put their own needs into words. The problem is strongest for novel products and tacit work, where typical users lack the experience to state what they will need. Asking alone does not close this gap.'
    },
    {
        setup: 'A teammate says that asking why five times always finds the root cause. You check a study of 91 cases.',
        question: 'How often did 5 Whys find no root cause?',
        a: 'About 1 percent',
        b: 'About 5 percent',
        c: 'About 22 percent',
        e: 'About 70 percent',
        mmr: 100,
        tags: ['Problem Framing', '5 Whys'],
        explanation: 'In 91 industrial 5 Whys cases, 22 percent failed to identify a root cause, and only 40 percent eliminated it. The cases were manufacturing defects, so the study does not cover software or problem framing with a customer.'
    },
    {
        setup: 'A client\'s operations lead says her team will surely adopt the new dashboard, because they told her so.',
        question: 'How far do stated intentions predict actual use?',
        a: 'Fully',
        b: 'Never',
        c: 'Partly',
        e: 'Inversely',
        mmr: 100,
        tags: ['Validating Demand', 'Stated Intentions'],
        explanation: 'Meta-analyses found that stated intentions only partly predict behavior. A large change in intention gives a small-to-medium change in behavior. The studies cover consumers and health, not enterprise buyers.'
    },
    {
        setup: 'You start work for a new client. A teammate says the technique that worked on the last client will work here too.',
        question: 'How should you pick techniques for this client?',
        a: 'Repeat last technique',
        b: 'Script everything',
        c: 'Match the situation',
        e: 'Survey everyone',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Technique Choice'],
        explanation: 'Reviews and practitioner surveys found that no single technique suits every situation. The best choice depends on the product, the stakeholders and the type of information, and practitioners mix several techniques. This rests on expert judgment, not on a controlled comparison.'
    },
    {
        setup: 'Your interview question mentions a delay that the user never described. A week later, the user recalls that delay.',
        question: 'How often do adults accept suggested details like this?',
        a: 'Almost never',
        b: 'Nearly always',
        c: 'About half',
        e: 'About a tenth',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Suggestive Questions'],
        explanation: 'A question that suggests a detail can change what a person later reports, and adults accepted about half of such suggestions. The studies tested memory for witnessed events after a delay of a week or more, not stated preferences.'
    },
    {
        setup: 'A business analyst offers to answer every question on behalf of the call center staff who will use the system.',
        question: 'How well do proxies like this judge user needs?',
        a: 'Well',
        b: 'Brilliantly',
        c: 'Poorly',
        e: 'Equally',
        mmr: 100,
        tags: ['Stakeholders & Users', 'User Proxies'],
        explanation: 'Studies found that business representatives and developers who stand in for end users misjudge what end users need. End users who take part early improve the fit of the software to their routine. The gap is largest where the buyer is not the user.'
    },
    {
        setup: 'In a client workshop, the lead proposes a fix in the first five minutes, before anyone lists causes.',
        question: 'What does research link solution jumping to?',
        a: 'Better formulation',
        b: 'Clearer goals',
        c: 'Worse formulation',
        e: 'Vaguer goals',
        mmr: 100,
        tags: ['Problem Framing', 'Solution Jumping'],
        explanation: 'Survey studies of managers found that solution jumping relates negatively to problem formulation performance. The problems were early innovation and strategy problems, and the bias was self-reported.'
    },
    {
        setup: 'A pilot team writes each belief about the customer as a hypothesis, then tests it before it builds anything.',
        question: 'What did trials of hypothesis training find for performance?',
        a: 'Lower',
        b: 'Unchanged',
        c: 'Higher',
        e: 'Unmeasured',
        mmr: 100,
        tags: ['Validating Demand', 'Scientific Approach'],
        explanation: 'Randomized trials with 116 and 759 startups found that founders trained to state and test hypotheses performed better. The firms tested their own ideas in European training programs, not a solution for one paying client.'
    },
    {
        setup: 'You ask practitioners at a large client which elicitation techniques they use most.',
        question: 'Which kind of technique tops most practitioner lists?',
        a: 'Questionnaires',
        b: 'Ethnography',
        c: 'Workshops',
        e: 'Protocols',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Common Practice'],
        explanation: 'Interview surveys in Sweden and Pakistan found meetings and workshops the most used techniques, except in small projects. One smaller survey found interviews and prototyping used most instead. Use is not the same as effectiveness.'
    },
    {
        setup: 'A cognitive interview asks a witness to recreate the context and report every detail, even small ones.',
        question: 'Compared with a standard interview, what does it yield?',
        a: 'Fewer details',
        b: 'The same details',
        c: 'More details',
        e: 'Vaguer details',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Cognitive Interview'],
        explanation: 'The cognitive interview drew out many more correct details than a standard interview. Errors rose only a little, so the accuracy rate stayed about the same. The evidence comes from lab studies of witnesses to staged or filmed events.'
    },
    {
        setup: 'A teammate says involving users in a system project rarely makes any difference to the result.',
        question: 'What did most studies of user involvement find?',
        a: 'Neutral effect',
        b: 'Negative effect',
        c: 'Positive effect',
        e: 'Unmeasurable effect',
        mmr: 100,
        tags: ['Stakeholders & Users', 'User Involvement'],
        explanation: 'Across 87 studies, 52 found that user involvement contributed positively to system success, 12 found a negative effect and 23 were uncertain. Most studies cover organizational information systems, and the effect depends on task and system complexity.'
    },
    {
        setup: 'Your client asks what goes wrong most often when teams elicit requirements.',
        question: 'Which elicitation problem did practitioners report as common?',
        a: 'Many users',
        b: 'Excess paperwork',
        c: 'Moving targets',
        e: 'Long meetings',
        mmr: 100,
        tags: ['Problem Framing', 'Project Risk'],
        explanation: 'Practitioners report incomplete requirements, communication flaws and moving targets as common elicitation problems. The reports come from surveys and interviews, so the consequences are perceived, not measured.'
    },
    {
        setup: 'A client survey says that buyers would pay 50 dollars for your add-on.',
        question: 'How does stated payment usually compare with real payment?',
        a: 'Lower',
        b: 'Equal',
        c: 'Higher',
        e: 'Unrelated',
        mmr: 100,
        tags: ['Validating Demand', 'Hypothetical Bias'],
        explanation: 'Meta-analyses found that hypothetical willingness to pay is higher than real willingness to pay on average. The studies cover consumer, environmental and health goods, not business buyers.'
    },
    {
        setup: 'A client lead says interviews are enough and that watching users at work wastes time.',
        question: 'What does watching the work in place often reveal?',
        a: 'Identical practice',
        b: 'Fewer needs',
        c: 'Different practice',
        e: 'Faster work',
        mmr: 100,
        tags: ['Elicitation Techniques', 'Observation'],
        explanation: 'Experience reports found that work in place often differs from how people describe it. What analysts observed changed designs that interviews and meetings had produced. Observation costs time and helps most where developers and users are far apart.'
    },
    {
        setup: 'In a second interview, a stakeholder adds details she left out before. A teammate says those new details are probably wrong.',
        question: 'How accurate were new details in repeat-interview studies?',
        a: 'Half as accurate',
        b: 'Barely accurate',
        c: 'Almost as accurate',
        e: 'Twice as accurate',
        mmr: 100,
        tags: ['Interviewing & Analyst Skill', 'Repeat Interviews'],
        explanation: 'A second interview recovered new details that the first one missed. Those new details were almost as accurate as the details given twice. The studies used adult mock witnesses interviewed twice within nine days, not requirements interviews.'
    },
    {
        setup: 'Your pilot has no executive sponsor. A teammate says leadership backing does not matter for a system rollout.',
        question: 'How does executive backing affect implementation success?',
        a: 'Slight harm',
        b: 'Moderate harm',
        c: 'Moderate help',
        e: 'Guaranteed success',
        mmr: 100,
        tags: ['Stakeholders & Users', 'Executive Support'],
        explanation: 'Meta-analyses found that top management support has a significant, moderate positive effect on the success of information system implementations. Success here means use, satisfaction and net benefits. The size of the effect changes with how success is measured.'
    },
];
exports.default = juniorQuestions;
