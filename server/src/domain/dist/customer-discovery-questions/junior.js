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
    }
];
exports.default = juniorQuestions;
