"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.customerDiscoveryLessons = exports.whatAnElicitationMissCosts = exports.testingTheIdeaLikeAScientist = exports.framingTheProblem = exports.requirementsAreMadeNotCollected = exports.findingTheAmbiguities = exports.experienceAndDomainKnowledge = exports.interviewMistakesAndTraining = exports.structureInTheInterview = exports.whichElicitationTechnique = exports.howMuchUserInvolvementHelps = exports.whatUsersSayAndWhatTheyDo = exports.findingTheStakeholders = void 0;
// The lessons of Customer Discovery, in one batch (QUIZ-989). Each lesson teaches the
// key claims of docs/research/practice/customer_discovery.md that share one mechanism.
// The bank keys each claim once, so each lesson holds three or four claims to fill its boss fight.
exports.findingTheStakeholders = {
    id: 'finding-the-stakeholders',
    area: 'customer_discovery',
    title: 'Finding the stakeholders',
    claimIds: ['customer_discovery-22', 'customer_discovery-24', 'customer_discovery-26', 'customer_discovery-25'],
    headings: {
        idea: 'Who Is on Your Interview List?',
        show: 'Who You Ask and What It Changes',
        apply: 'Building the List',
        close: 'Boss fight',
    },
    idea: 'Suppose that you arrive at a customer site on Monday with one week to learn what they need. Someone hands you a list of five people to talk to, and the list looks sensible enough. You could start the interviews right away, or you could ask how the list was made. This lesson looks at what the research says about finding the stakeholders.',
    show: {
        illustrative: false,
        alt: 'Stakeholder identification gets little attention in practice: no validated baseline method exists, and practitioners rely on intuition. The choice of stakeholders by role, knowledge and communication skill has a significant effect on the elicitation phase, and the elicitation phase has a significant effect on requirements quality. Business representatives and developers who stand in for end users misjudge end-user needs, and end users present early improve the fit of the software to their routine.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result'],
            // QUIZ-989. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Intuition against a method, for finding stakeholders', 'Little attention in practice, no validated baseline method, and practitioners rely on intuition'],
                ['Who you pick against what you get', 'The choice by role, knowledge and communication skill affects elicitation, and elicitation affects requirements quality'],
                ['Stand-ins against end users', 'Stand-ins misjudge end-user needs, and end users present early improve the fit to their routine'],
            ],
            claimIds: ['customer_discovery-22', 'customer_discovery-24', 'customer_discovery-26'],
        },
    },
    // QUIZ-989. From the reader's own case (how the list was made), to what the choice changes, to who speaks for the users.
    findings: [
        {
            heading: 'Intuition against a method, for finding stakeholders',
            text: 'How did anyone decide who goes on the list? Stakeholder identification gets little attention in practice. No validated baseline method exists, and practitioners rely on intuition. If your list came from a hunch, you did what the practitioners in the row do.',
            claimId: 'customer_discovery-22',
            check: { statement: 'Practitioners identify stakeholders with a validated baseline method.', verdict: 'False' },
            badge: 'Little attention, no validated method',
            withMyth: true,
        },
        {
            heading: 'Who you pick against what you get',
            text: 'Does the choice of people change the result? The choice of stakeholders by role, knowledge and communication skill has a significant effect on the elicitation phase. The elicitation phase, in turn, has a significant effect on requirements quality. The row describes a chain from the people you pick to the quality of the requirements.',
            claimId: 'customer_discovery-24',
            check: { statement: 'The choice of stakeholders by role, knowledge and communication skill significantly affects the elicitation phase.', verdict: 'True' },
            badge: 'Stakeholder choice affects elicitation, then quality',
        },
        {
            heading: 'Stand-ins against end users',
            text: 'Can someone else speak for the people who will use the system? Business representatives and developers who stand in for end users misjudge end-user needs. End users who are present early improve the fit of the software to their routine. The row covers both kinds of stand-in, the business side and the developers.',
            claimId: 'customer_discovery-26',
            check: { statement: 'Developers who stand in for end users judge end-user needs well.', verdict: 'False' },
            badge: 'Stand-ins misjudge end-user needs',
        },
    ],
    myth: {
        claimId: 'customer_discovery-25',
        heading: 'The myth of the obvious stakeholders',
        text: 'The belief goes like this: the stakeholders are obvious, and they are the direct users and the development team. We searched the research for this belief and found it contradicted. The finding on this page says that stakeholder identification gets little attention and rests on intuition.',
    },
    detective: {
        heading: 'Detective case',
        case: 'A team delivered a scheduling tool to a clinic. Two weeks after launch, the night-shift nurses report that the tool cannot handle a shift handover. Find why the requirements missed it.',
        illustrative: true,
        clues: [
            { label: 'The analyst', text: 'The same analyst ran discovery on two earlier projects, and those requirements held up after launch.' },
            { label: 'The process', text: 'The handover process at the clinic did not change between the interviews and the launch.' },
            { label: 'The interview list', text: 'The team interviewed the clinic manager who commissioned the tool, and the developers filled in the rest. No nurse was interviewed.' },
            {
                label: 'The stand-in studies', claimId: 'customer_discovery-26',
                text: 'Business representatives and developers who stand in for end users misjudge end-user needs.',
            },
        ],
        suspects: ['The skill of the analyst', 'A process that changed after the interviews', 'No end user among the people interviewed'],
        culprit: 2,
        solution: 'No end user among the people interviewed. The analyst did well on two earlier projects, which rules out skill, and the handover process did not change, which rules out a moving target. The manager and the developers stood in for the nurses, and stand-ins misjudge end-user needs.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You start discovery at a new customer. The plan takes the interview list from a quick guess, picks whoever is free because the choice of people will not change the result, and lets the business lead speak for the staff who will use the system. What do you do?',
        hook: true,
        options: [
            {
                text: 'Take the interview list from a quick guess, because who to ask is obvious.',
                claimId: 'customer_discovery-22',
                feedback: 'The finding "Intuition against a method, for finding stakeholders" rules this out.',
            },
            {
                text: 'Interview whoever is free, because the choice of people does not change the requirements.',
                claimId: 'customer_discovery-24',
                feedback: 'The finding "Who you pick against what you get" rules this out.',
            },
            {
                text: 'Let the business lead speak for the staff, because the lead commissioned the system.',
                claimId: 'customer_discovery-26',
                feedback: 'The finding "Stand-ins against end users" rules this out.',
            },
            {
                text: 'Build the list on purpose by role, knowledge and communication skill, and bring end users in early.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to lead, persuade or negotiate with stakeholders, which the leadership bank measures.',
        seeLessonId: 'what-users-say-and-what-they-do',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatUsersSayAndWhatTheyDo = {
    id: 'what-users-say-and-what-they-do',
    area: 'customer_discovery',
    title: 'What users say and what they do',
    claimIds: ['customer_discovery-28', 'customer_discovery-43', 'customer_discovery-34', 'customer_discovery-35', 'customer_discovery-29'],
    headings: {
        idea: 'Is the Interview Enough?',
        show: 'Saying, Doing and Watching',
        apply: 'Going Past the Interview',
        close: 'Boss fight',
    },
    idea: 'Suppose that you spend a morning with a claims team, and they tell you exactly what they need. They are friendly and clear, and they say that they would use the new tool every day. It is tempting to write it all down and call the discovery done. This lesson looks at the gap between what users say and what they do.',
    show: {
        illustrative: false,
        alt: 'Stakeholders often cannot articulate their own needs: 42 percent of practitioners in one interview study named it as a challenge. Stated intentions only partly predict behavior: a medium-to-large change in intention produces a small-to-medium change in behavior. Observation of work in place reveals practice that differs from how people describe it, and it changed designs that interviews and meetings had produced. Ethnography is most useful for collaborative systems, critical systems, cross-domain projects, high-budget projects, and projects where the analyst lacks domain expertise.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result'],
            // QUIZ-989. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['What users can say against what they need', 'Often cannot articulate their needs: 42 percent of practitioners in one interview study named it'],
                ['What users say they will do against what they do', 'A medium-to-large change in intention gives a small-to-medium change in behavior'],
                ['Watching the work against hearing it described', 'Observed practice differs from described practice, and observation changed designs'],
                ['Projects where ethnography pays most', 'Collaborative, critical, cross-domain and high-budget projects, and an analyst new to the domain'],
            ],
            claimIds: ['customer_discovery-28', 'customer_discovery-43', 'customer_discovery-34', 'customer_discovery-35'],
        },
    },
    // QUIZ-989. From the reader's own case (what users can say), to what their plans predict, to watching, to when watching pays.
    findings: [
        {
            heading: 'What users can say against what they need',
            text: 'Can users simply tell you what they need? Stakeholders often cannot articulate their own needs. In one interview study, 42 percent of practitioners named it as a challenge. It is also among the issues that practitioners discuss most.',
            claimId: 'customer_discovery-28',
            check: { statement: 'In one interview study, 42 percent of practitioners named stakeholders who cannot articulate their needs as a challenge.', verdict: 'True' },
            badge: '42 percent of practitioners, one study',
            withMyth: true,
        },
        {
            heading: 'What users say they will do against what they do',
            text: 'What about a user who says they will use the tool? Stated intentions only partly predict behavior. A medium-to-large change in intention produces a small-to-medium change in behavior. So a yes in an interview tells you only part of what the user will do.',
            claimId: 'customer_discovery-43',
            check: { statement: 'A medium-to-large change in intention produces a medium-to-large change in behavior.', verdict: 'False' },
            badge: 'Intentions only partly predict behavior',
            aside: {
                heading: 'Where these studies come from',
                text: 'The ledger notes that the intention rows come from psychology. Their populations are general, not software buyers. Read the finding as a general limit on what a stated plan predicts.',
            },
        },
        {
            heading: 'Watching the work against hearing it described',
            text: 'So how do you see what people do not say? Observation of work in place reveals practice that differs from how people describe it. It also changed designs that interviews and meetings had produced. In the row, the observation came after the interviews and meetings, and it changed their result.',
            claimId: 'customer_discovery-34',
            check: { statement: 'Observation of work in place changed designs that interviews and meetings had produced.', verdict: 'True' },
            badge: 'Observed practice differs from described practice',
        },
        {
            heading: 'Projects where ethnography pays most',
            text: 'Is watching worth it on every project? Ethnography is most useful for collaborative systems, critical systems, cross-domain projects and high-budget projects. It is also most useful where the analyst lacks domain expertise. The row names where it helps most, and it does not say that it is useless elsewhere.',
            claimId: 'customer_discovery-35',
            check: { statement: 'Ethnography is most useful where the analyst already has deep domain expertise.', verdict: 'False' },
            badge: 'Most useful in five kinds of project',
        },
    ],
    myth: {
        claimId: 'customer_discovery-29',
        heading: 'The myth of just asking',
        text: 'The belief goes like this: asking users what they want is enough to get the requirements. We searched the research for this belief and found it contradicted. The finding on this page says that stakeholders often cannot articulate their own needs.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Stakeholders who cannot articulate their own needs: in one interview study, how many percent of practitioners named it as a challenge?',
                min: 0, max: 100, low: 42, high: 42, unit: '%', claimId: 'customer_discovery-28',
                reveal: '42 percent of practitioners named it as a challenge.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You have two days at a customer site to learn what a claims team needs from a new tool. The system is critical, and you are new to the domain. The plan takes what the team says as the full list of needs, counts each "we would use that" as a commitment, skips any look at the work itself, and rules out ethnography as never worth it. What do you do?',
        hook: true,
        options: [
            {
                text: 'Take what the team says as the full list of needs.',
                claimId: 'customer_discovery-28',
                feedback: 'The finding "What users can say against what they need" rules this out.',
            },
            {
                text: 'Count each "we would use that" as a commitment to use the feature.',
                claimId: 'customer_discovery-43',
                feedback: 'The finding "What users say they will do against what they do" rules this out.',
            },
            {
                text: 'Skip watching the work, because the team already described it.',
                claimId: 'customer_discovery-34',
                feedback: 'The finding "Watching the work against hearing it described" rules this out.',
            },
            {
                text: 'Rule out ethnography, because watching never pays on a project like this one.',
                claimId: 'customer_discovery-35',
                feedback: 'The finding "Projects where ethnography pays most" rules this out.',
            },
            {
                text: 'Ask, then watch the work in place, and treat each stated plan to use the tool as a partial signal.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how much it helps to involve users in the project as a whole.',
        seeLessonId: 'how-much-user-involvement-helps',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.howMuchUserInvolvementHelps = {
    id: 'how-much-user-involvement-helps',
    area: 'customer_discovery',
    title: 'How much user involvement helps',
    claimIds: ['customer_discovery-30', 'customer_discovery-31', 'customer_discovery-32', 'customer_discovery-33'],
    headings: {
        idea: 'Should Users Sit in the Room?',
        show: 'What Involvement Buys',
        apply: 'Involving Users',
        close: 'Boss fight',
    },
    idea: 'Suppose that a customer offers you a panel of five users for the whole project. That sounds like a gift, and maybe it is. But a panel costs their time and yours, and someone has to decide what it is for. This lesson looks at what decades of studies say about user involvement and system success.',
    show: {
        illustrative: false,
        alt: 'User involvement contributes positively to system success in most studies: 52 of 87 studies were positive, 12 negative and 23 uncertain. The benefit of user participation is minimal to moderate, and it is stronger on attitudes and satisfaction than on productivity. Psychological involvement of users correlates with system success more strongly than their formal participation does.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result'],
            // QUIZ-989. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Involved users against system success', '52 of 87 studies positive, 12 negative and 23 uncertain'],
                ['Attitudes against productivity', 'A minimal to moderate benefit, stronger on attitudes and satisfaction than on productivity'],
                ['Psychological involvement against formal participation', 'Psychological involvement correlates with success more strongly'],
            ],
            claimIds: ['customer_discovery-30', 'customer_discovery-31', 'customer_discovery-32'],
        },
    },
    // QUIZ-989. From the reader's own case (does it help at all), to how much, to which kind of involvement.
    findings: [
        {
            heading: 'Involved users against system success',
            text: 'Does it help to involve users at all? User involvement contributes positively to system success in most studies. Of 87 studies, 52 were positive, 12 negative and 23 uncertain. The direction is mostly positive, but not in every study.',
            claimId: 'customer_discovery-30',
            check: { statement: 'Of 87 studies, 52 found that user involvement contributed positively to system success.', verdict: 'True' },
            badge: '52 of 87 studies positive',
        },
        {
            heading: 'Attitudes against productivity',
            text: 'How big is the benefit? The benefit of user participation is minimal to moderate. It is stronger on attitudes and satisfaction than on productivity. Users who take part tend to feel better about the result, and the row shows no large gain in output.',
            claimId: 'customer_discovery-31',
            check: { statement: 'The benefit of user participation is stronger on productivity than on satisfaction.', verdict: 'False' },
            badge: 'Minimal to moderate, stronger on satisfaction',
            withMyth: true,
        },
        {
            heading: 'Psychological involvement against formal participation',
            text: 'Does a seat at the meeting count as involvement? Psychological involvement of users correlates with system success more strongly than their formal participation does. The row sets the two apart: taking part in the formal process is one thing, and being involved in the mind is another. The row gives a correlation, not a cause.',
            claimId: 'customer_discovery-32',
            check: { statement: 'Formal participation correlates with system success more strongly than psychological involvement does.', verdict: 'False' },
            badge: 'Psychological involvement beats formal participation',
        },
    ],
    myth: {
        claimId: 'customer_discovery-33',
        heading: 'The myth of more is always better',
        text: 'The belief goes like this: more user involvement always gives a better system. We searched the research for this belief and found it contradicted. The finding on this page says that the benefit is minimal to moderate.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'User involvement and system success: of 87 studies, how many found a positive contribution?',
                min: 0, max: 87, low: 52, high: 52, unit: 'studies', claimId: 'customer_discovery-30',
                reveal: '52 of 87 studies were positive, 12 negative and 23 uncertain.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A customer offers you a panel of users for a new reporting tool. The plan declines the panel because involvement does not help, or else expects the panel to raise team output by a large margin, and it measures involvement by how many meetings the users attend. What do you do?',
        hook: true,
        options: [
            {
                text: 'Decline the panel, because user involvement does not help system success.',
                claimId: 'customer_discovery-30',
                feedback: 'The finding "Involved users against system success" rules this out.',
            },
            {
                text: 'Take the panel mainly to raise productivity by a large margin.',
                claimId: 'customer_discovery-31',
                feedback: 'The finding "Attitudes against productivity" rules this out.',
            },
            {
                text: 'Measure involvement by how many meetings the users attend.',
                claimId: 'customer_discovery-32',
                feedback: 'The finding "Psychological involvement against formal participation" rules this out.',
            },
            {
                text: 'Take the panel, expect a modest gain that shows most in satisfaction, and care whether the system matters to them, not only whether they attend.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover early and frequent user feedback during delivery iterations, which the agile ledger grades.',
        seeLessonId: 'which-elicitation-technique',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whichElicitationTechnique = {
    id: 'which-elicitation-technique',
    area: 'customer_discovery',
    title: 'Which elicitation technique',
    claimIds: ['customer_discovery-01', 'customer_discovery-03', 'customer_discovery-07'],
    headings: {
        idea: 'Interview, Workshop or Card Sort?',
        show: 'How the Techniques Compare',
        apply: 'Choosing the Techniques',
        close: 'Boss fight',
    },
    idea: 'Suppose that you plan the first week of discovery for a customer. You could book interviews, run a workshop, or hand out cards for people to sort. Each one has fans, and each one fills a calendar. This lesson looks at what the research says about which elicitation technique to use.',
    show: {
        illustrative: false,
        alt: 'Interviews, preferably structured ones, are among the most effective elicitation techniques, and card sorting, ranking and thinking aloud tend to be less effective than interviews. No single elicitation technique suits every situation: effectiveness depends on the product, the stakeholders and the type of information, and practitioners use several techniques in one project. Group techniques such as meetings and workshops are the elicitation techniques that practitioners use most, except in small projects.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result'],
            // QUIZ-989. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Interviews against card sorting and thinking aloud', 'Structured interviews among the most effective, and card sorting, ranking and thinking aloud tend to do worse'],
                ['One technique against several', 'No single technique suits every situation, and practitioners use several in one project'],
                ['Group sessions in practice', 'Meetings and workshops are used most, except in small projects'],
            ],
            claimIds: ['customer_discovery-01', 'customer_discovery-03', 'customer_discovery-07'],
        },
    },
    // QUIZ-989. From the reader's own case (the first technique to reach for), to mixing techniques, to what practitioners use.
    findings: [
        {
            heading: 'Interviews against card sorting and thinking aloud',
            text: 'Which technique do you reach for first? Interviews, preferably structured ones, are among the most effective elicitation techniques. Card sorting, ranking and thinking aloud tend to be less effective than interviews. The row says "tend to", so these techniques are not always worse.',
            claimId: 'customer_discovery-01',
            check: { statement: 'Card sorting and thinking aloud tend to be more effective than interviews.', verdict: 'False' },
            badge: 'Structured interviews among the most effective',
        },
        {
            heading: 'One technique against several',
            text: 'Is there one technique for every job? No single elicitation technique suits every situation. Effectiveness depends on the product, the stakeholders and the type of information. Practitioners use several techniques in one project.',
            claimId: 'customer_discovery-03',
            check: { statement: 'One elicitation technique suits every situation.', verdict: 'False' },
            badge: 'No one technique suits every situation',
        },
        {
            heading: 'Group sessions in practice',
            text: 'What do practitioners use most? Group techniques such as meetings and workshops are the elicitation techniques that practitioners use most. Small projects are the exception. The row counts use, not effectiveness, so it does not grade the most common technique as the best one.',
            claimId: 'customer_discovery-07',
            check: { statement: 'Practitioners use group techniques most, small projects included.', verdict: 'False' },
            badge: 'Most used, except in small projects',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'A team ran discovery for a payments tool with one method: a card-sorting session with each group of users. The requirements came back thin. Find the most likely cause.',
        illustrative: true,
        clues: [
            { label: 'The people', text: 'Each group of users came in full, and the right roles were in the room.' },
            { label: 'The facilitator', text: 'The facilitator ran card sorts well on earlier projects and followed the plan step by step.' },
            { label: 'The plan', text: 'The plan used card sorting alone, with no interview at any point.' },
            {
                label: 'The technique studies', claimId: 'customer_discovery-01',
                text: 'Interviews, preferably structured ones, are among the most effective elicitation techniques, and card sorting, ranking and thinking aloud tend to be less effective than interviews.',
            },
        ],
        suspects: ['The wrong people in the room', 'A weak facilitator', 'One technique alone, and one that tends to do worse than interviews'],
        culprit: 2,
        solution: 'One technique alone, and one that tends to do worse than interviews. The right roles were in the room, which rules out the people, and the facilitator did well before, which rules out the facilitator. The plan used card sorting with no interview, and card sorting tends to be less effective than interviews.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You plan discovery for a mid-sized integration project. The plan runs card sorting in place of interviews, uses that one technique for every kind of information, and picks workshops as the best technique because practitioners use them most. What do you do?',
        hook: true,
        options: [
            {
                text: 'Run card sorting in place of interviews.',
                claimId: 'customer_discovery-01',
                feedback: 'The finding "Interviews against card sorting and thinking aloud" rules this out.',
            },
            {
                text: 'Use one technique for every product, stakeholder and type of information.',
                claimId: 'customer_discovery-03',
                feedback: 'The finding "One technique against several" rules this out.',
            },
            {
                text: 'Take the popularity of workshops as proof that they work best.',
                claimId: 'customer_discovery-07',
                feedback: 'The finding "Group sessions in practice" rules this out.',
            },
            {
                text: 'Start from structured interviews, and add other techniques to fit the product, the stakeholders and the information you need.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to run an interview once you chose it.',
        seeLessonId: 'structure-in-the-interview',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.structureInTheInterview = {
    id: 'structure-in-the-interview',
    area: 'customer_discovery',
    title: 'Structure in the interview',
    claimIds: ['customer_discovery-05', 'customer_discovery-04', 'customer_discovery-06', 'customer_discovery-02', 'customer_discovery-52'],
    headings: {
        idea: 'A Script or a Chat?',
        show: 'What Structure Changed',
        apply: 'Shaping the Interview',
        close: 'Boss fight',
    },
    idea: 'Suppose that you sit down with a customer for an hour. You could follow a guide, or you could just talk and see where the conversation goes. A chat feels warmer and faster, and a script can feel stiff. This lesson looks at what structure does to an elicitation interview.',
    show: {
        illustrative: false,
        alt: 'A structured, guided interview method elicited usability requirements more effectively than unstructured interviews, with no loss of efficiency and no change in user satisfaction. In a family of experiments with 167 subjects, paper prototyping elicited the most functional requirements, JAD suited non-functional requirements best, and unstructured interviews were fastest but gave the poorest quality. Procedural prompts that counter an analyst\'s cognitive limits produce more meaningful requirements than simple interrogatory prompts. The studies aggregated found no significant positive effect from intermediate representations, such as models or diagrams, used during elicitation.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result'],
            // QUIZ-989. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A guided interview against an open one', 'Guided beat unstructured on usability requirements, with no loss of efficiency or satisfaction'],
                ['Paper prototypes, JAD and unstructured interviews', 'Prototypes most functional requirements, JAD best for non-functional, unstructured fastest with the poorest quality'],
                ['Procedural prompts against simple questions', 'Procedural prompts gave more meaningful requirements'],
                ['Diagrams in the session', 'No significant positive effect found'],
            ],
            claimIds: ['customer_discovery-05', 'customer_discovery-04', 'customer_discovery-06', 'customer_discovery-02'],
        },
    },
    // QUIZ-989. From the reader's own case (script or chat), to the method for each kind of requirement, to the prompts, to diagrams.
    findings: [
        {
            heading: 'A guided interview against an open one',
            text: 'Does a script slow the interview down? A structured, guided interview method elicited usability requirements more effectively than unstructured interviews. It did so with no loss of efficiency and no change in user satisfaction. The row covers usability requirements, so it does not grade every kind of requirement.',
            claimId: 'customer_discovery-05',
            check: { statement: 'A guided interview method elicited usability requirements more effectively than unstructured interviews, with no loss of efficiency.', verdict: 'True' },
            badge: 'Guided beat unstructured, no efficiency lost',
            withMyth: true,
        },
        {
            heading: 'Paper prototypes, JAD and unstructured interviews',
            text: 'Which method gives which kind of requirement? In a family of experiments with 167 subjects, paper prototyping elicited the most functional requirements. JAD suited non-functional requirements best. Unstructured interviews were fastest, but they gave the poorest quality.',
            claimId: 'customer_discovery-04',
            check: { statement: 'In experiments with 167 subjects, unstructured interviews gave the best quality.', verdict: 'False' },
            badge: '167 subjects, a family of experiments',
        },
        {
            heading: 'Procedural prompts against simple questions',
            text: 'What should your prompts look like? Procedural prompts that counter an analyst\'s cognitive limits produce more meaningful requirements than simple interrogatory prompts. The row compares two kinds of prompt, and the ones built against the limits of the analyst did better. It does not list the prompts themselves.',
            claimId: 'customer_discovery-06',
            check: { statement: 'Simple interrogatory prompts produce more meaningful requirements than procedural prompts.', verdict: 'False' },
            badge: 'Procedural prompts gave more meaningful requirements',
        },
        {
            heading: 'Diagrams in the session',
            text: 'Do models or diagrams help during the session? The studies aggregated found no significant positive effect from intermediate representations, such as models or diagrams, used during elicitation. No significant positive effect is not the same as harm. The row does not say that diagrams hurt the session.',
            claimId: 'customer_discovery-02',
            check: { statement: 'The aggregated studies found a significant positive effect from diagrams used during elicitation.', verdict: 'False' },
            badge: 'No significant positive effect found',
        },
    ],
    myth: {
        claimId: 'customer_discovery-52',
        heading: 'The myth of the open conversation',
        text: 'The belief goes like this: unstructured open conversation is the most effective way to elicit requirements. We searched the research for this belief and found it contradicted. The finding on this page says that a guided interview method did better than unstructured interviews.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Two analysts ran discovery for the same usability redesign. Analyst A held open, unscripted chats, and analyst B used a guided interview method. B came back with better usability requirements. Find the most likely cause.',
        illustrative: true,
        clues: [
            { label: 'The users', text: 'Both analysts interviewed the same users, in the same week.' },
            { label: 'The diagrams', text: 'Both analysts drew the same models during their sessions.' },
            { label: 'The time', text: 'Both analysts took the same time, so B did not simply spend longer.' },
            {
                label: 'The guided interview study', claimId: 'customer_discovery-05',
                text: 'A structured, guided interview method elicited usability requirements more effectively than unstructured interviews, with no loss of efficiency and no change in user satisfaction.',
            },
        ],
        suspects: ['Different users', 'The diagrams', 'More time', 'The guided method'],
        culprit: 3,
        solution: 'The guided method. The users, the diagrams and the time were the same for both analysts, which rules out the other suspects. A guided interview method elicited usability requirements more effectively than unstructured interviews, with no loss of efficiency.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You prepare interviews for a customer project with both functional and non-functional needs. The plan uses unscripted chats only because they are fastest, asks only plain questions, drops the guided method for usability needs because it costs time, and counts on diagrams in the session to raise quality. What do you do?',
        hook: true,
        options: [
            {
                text: 'Drop the guided method for usability needs, because it costs time.',
                claimId: 'customer_discovery-05',
                feedback: 'The finding "A guided interview against an open one" rules this out.',
            },
            {
                text: 'Use unscripted chats only, because they are fastest.',
                claimId: 'customer_discovery-04',
                feedback: 'The finding "Paper prototypes, JAD and unstructured interviews" rules this out.',
            },
            {
                text: 'Ask only plain, simple questions.',
                claimId: 'customer_discovery-06',
                feedback: 'The finding "Procedural prompts against simple questions" rules this out.',
            },
            {
                text: 'Count on diagrams in the session to raise the quality of the requirements.',
                claimId: 'customer_discovery-02',
                feedback: 'The finding "Diagrams in the session" rules this out.',
            },
            {
                text: 'Use guided interviews and prompts built against your own blind spots, fit the method to the kind of requirement, and do not count on diagrams to lift quality.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the mistakes that interviewers make, or how they learn to avoid them.',
        seeLessonId: 'interview-mistakes-and-training',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.interviewMistakesAndTraining = {
    id: 'interview-mistakes-and-training',
    area: 'customer_discovery',
    title: 'Interview mistakes and training',
    claimIds: ['customer_discovery-10', 'customer_discovery-11', 'customer_discovery-15', 'customer_discovery-53'],
    headings: {
        idea: 'Does Practice Make Perfect?',
        show: 'Mistakes, Training and the Report',
        apply: 'Training the Interviewer',
        close: 'Boss fight',
    },
    idea: 'Suppose that a new engineer joins your team and runs their first customer interviews. You plan to let them learn on the job, the way most of us did. Practice makes perfect, or so the saying goes. This lesson looks at where new interviewers go wrong, and what helps them improve.',
    show: {
        illustrative: false,
        alt: 'Novice interviewers make the most mistakes in question formulation, question omission and interview order, and they did not improve over three interviews without targeted feedback. Training that combines role-play, peer review and self-assessment significantly reduces the mistakes that student analysts make in elicitation interviews. Analysts recall much more than they write down: domain elements become substantially more visible when analysts are asked directly than when they write a report.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result'],
            // QUIZ-989. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Novice interviewers over three interviews', 'Most mistakes in question formulation, omission and order, and no improvement without targeted feedback'],
                ['Role-play, peer review and self-assessment', 'Training that combines the three significantly reduces the mistakes of student analysts'],
                ['What analysts recall against what they write', 'Domain elements substantially more visible when analysts are asked directly'],
            ],
            claimIds: ['customer_discovery-10', 'customer_discovery-11', 'customer_discovery-15'],
        },
    },
    // QUIZ-989. From the reader's own case (the novice's mistakes), to the training that reduces them, to what the report leaves out.
    findings: [
        {
            heading: 'Novice interviewers over three interviews',
            text: 'Where does a new interviewer go wrong? Novice interviewers make the most mistakes in question formulation, question omission and interview order. They did not improve over three interviews without targeted feedback. In the row, practice alone did not fix the mistakes.',
            claimId: 'customer_discovery-10',
            check: { statement: 'Novice interviewers improved over three interviews without targeted feedback.', verdict: 'False' },
            badge: 'No improvement over three interviews alone',
            withMyth: true,
        },
        {
            heading: 'Role-play, peer review and self-assessment',
            text: 'So what reduces the mistakes? Training that combines role-play, peer review and self-assessment significantly reduces the mistakes that student analysts make in elicitation interviews. The row tested student analysts, not experienced ones. It grades the three parts as one combination, not one by one.',
            claimId: 'customer_discovery-11',
            check: { statement: 'Training with role-play, peer review and self-assessment significantly reduces the interview mistakes of student analysts.', verdict: 'True' },
            badge: 'Combined training cut student analysts\' mistakes',
        },
        {
            heading: 'What analysts recall against what they write',
            text: 'Does the report hold everything the analyst learned? Analysts recall much more than they write down. Domain elements become substantially more visible when analysts are asked directly than when they write a report. A written report can leave out much of what the interview found.',
            claimId: 'customer_discovery-15',
            check: { statement: 'Domain elements are more visible in a written report than when analysts are asked directly.', verdict: 'False' },
            badge: 'Analysts recall more than they write',
        },
    ],
    myth: {
        claimId: 'customer_discovery-53',
        heading: 'The myth of practice alone',
        text: 'The belief goes like this: a novice interviewer improves with practice alone. We searched the research for this belief and found it contradicted. The finding on this page says that novices did not improve over three interviews without targeted feedback.',
    },
    detective: {
        heading: 'Detective case',
        case: 'A junior engineer ran three customer interviews this month. A read of the recordings finds the same mistakes in all three: vague questions, skipped topics and a jumbled order. Find why the third interview was no better than the first.',
        illustrative: true,
        clues: [
            { label: 'The customers', text: 'The three customers were in different teams, and each was open and helpful.' },
            { label: 'The time', text: 'Each interview ran its full hour, with no interruption.' },
            { label: 'The feedback', text: 'No one reviewed the interviews or gave the engineer feedback between them.' },
            {
                label: 'The novice studies', claimId: 'customer_discovery-10',
                text: 'Novice interviewers make the most mistakes in question formulation, question omission and interview order, and they did not improve over three interviews without targeted feedback.',
            },
        ],
        suspects: ['Difficult customers', 'Interviews cut short', 'Practice with no targeted feedback'],
        culprit: 2,
        solution: 'Practice with no targeted feedback. The customers were helpful, which rules out the customers, and each interview ran its full hour, which rules out time. No one gave feedback, and novices did not improve over three interviews without targeted feedback.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A new engineer joins your discovery team. The plan lets the engineer improve by running interviews alone, skips role-play and peer review as a waste of time, and takes the written report as the full record of what each interview found. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let the engineer improve through practice alone.',
                claimId: 'customer_discovery-10',
                feedback: 'The finding "Novice interviewers over three interviews" rules this out.',
            },
            {
                text: 'Skip role-play, peer review and self-assessment, because they do not change the mistakes.',
                claimId: 'customer_discovery-11',
                feedback: 'The finding "Role-play, peer review and self-assessment" rules this out.',
            },
            {
                text: 'Take the written report as the full record of the interview.',
                claimId: 'customer_discovery-15',
                feedback: 'The finding "What analysts recall against what they write" rules this out.',
            },
            {
                text: 'Give targeted feedback through role-play, peer review and self-assessment, and ask the engineer directly what each interview found.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how years of experience and domain knowledge change elicitation.',
        seeLessonId: 'experience-and-domain-knowledge',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.experienceAndDomainKnowledge = {
    id: 'experience-and-domain-knowledge',
    area: 'customer_discovery',
    title: 'Experience and domain knowledge',
    claimIds: ['customer_discovery-16', 'customer_discovery-18', 'customer_discovery-19', 'customer_discovery-20', 'customer_discovery-17'],
    headings: {
        idea: 'Should You Send the Veteran?',
        show: 'What the Analyst Brings',
        apply: 'Staffing the Discovery',
        close: 'Boss fight',
    },
    idea: 'Suppose that you staff discovery for a new customer in banking. You can send the analyst with fifteen years in the job, or the one who once worked at a bank. Both choices feel safe, and both are easy to defend. This lesson looks at what experience and domain knowledge do to elicitation.',
    show: {
        illustrative: false,
        alt: 'In an unfamiliar domain, no type of experience relates to elicitation effectiveness, and in a familiar domain interview experience helps while professional experience has a moderate negative effect. Analyst domain knowledge has a small but statistically significant positive effect on elicitation effectiveness. The interviewee has a larger influence on elicitation effectiveness than the analyst\'s domain knowledge, and general requirements training and interview experience also help. Domain knowledge works in both directions: it helps communication with the customer, but it also leads the analyst to tacit assumptions and to skip issues that seem obvious.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result'],
            // QUIZ-989. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Experience in a familiar domain against an unfamiliar one', 'Unfamiliar: no type relates to effectiveness. Familiar: interview experience helps, professional experience has a moderate negative effect'],
                ['Analysts who know the domain against those who do not', 'A small but statistically significant positive effect'],
                ['The interviewee against the analyst\'s knowledge', 'The interviewee has the larger influence, and training and interview experience also help'],
                ['Domain knowledge as help against domain knowledge as a trap', 'Helps communication, and also leads to tacit assumptions and skipped issues'],
            ],
            claimIds: ['customer_discovery-16', 'customer_discovery-18', 'customer_discovery-19', 'customer_discovery-20'],
        },
    },
    // QUIZ-989. From the reader's own case (years in the job), to domain knowledge, to the interviewee, to the trap in knowing the domain.
    findings: [
        {
            heading: 'Experience in a familiar domain against an unfamiliar one',
            text: 'Does a seasoned analyst elicit better? In an unfamiliar domain, no type of experience relates to elicitation effectiveness. In a familiar domain, interview experience helps, while professional experience has a moderate negative effect. The row splits experience into types, and the types do not all point one way.',
            claimId: 'customer_discovery-16',
            check: { statement: 'In an unfamiliar domain, more professional experience made analysts more effective at elicitation.', verdict: 'False' },
            badge: 'Depends on the domain and the type',
            withMyth: true,
        },
        {
            heading: 'Analysts who know the domain against those who do not',
            text: 'What about knowing the domain? Analyst domain knowledge has a small but statistically significant positive effect on elicitation effectiveness. The effect is real in the row, and the row calls it small.',
            claimId: 'customer_discovery-18',
            check: { statement: 'Analyst domain knowledge has a large effect on elicitation effectiveness.', verdict: 'False' },
            badge: 'Small but significant positive effect',
        },
        {
            heading: 'The interviewee against the analyst\'s knowledge',
            text: 'Who in the room matters most? The interviewee has a larger influence on elicitation effectiveness than the analyst\'s domain knowledge. General requirements training and interview experience also help. So the choice of who you interview can weigh more than what you know of the domain.',
            claimId: 'customer_discovery-19',
            check: { statement: 'The analyst\'s domain knowledge influences elicitation effectiveness more than the interviewee does.', verdict: 'False' },
            badge: 'Interviewee outweighs analyst domain knowledge',
        },
        {
            heading: 'Domain knowledge as help against domain knowledge as a trap',
            text: 'Can domain knowledge get in the way? Domain knowledge works in both directions. It helps communication with the customer. It also leads the analyst to tacit assumptions and to skip issues that seem obvious.',
            claimId: 'customer_discovery-20',
            check: { statement: 'Domain knowledge can lead an analyst to skip issues that seem obvious.', verdict: 'True' },
            badge: 'Helps communication, also hides assumptions',
        },
    ],
    myth: {
        claimId: 'customer_discovery-17',
        heading: 'The myth of the years',
        text: 'The belief goes like this: more years of experience make an analyst a more effective elicitor. We searched the research for this belief and found it contradicted. The finding on this page says that, in an unfamiliar domain, no type of experience relates to elicitation effectiveness.',
    },
    detective: {
        heading: 'Detective case',
        case: 'An analyst with years in banking ran discovery for a bank\'s loan tool. The approval steps at this bank were unusual, and the requirements missed them. Find the most likely cause.',
        illustrative: true,
        clues: [
            { label: 'The interviewees', text: 'The loan officers answered every question they were asked, in detail.' },
            { label: 'The technique', text: 'A peer review of the recordings rated the analyst\'s interview technique as good.' },
            { label: 'The gaps', text: 'Each gap sits on a topic that the analyst thought too obvious to ask about, because every bank does it the same way.' },
            {
                label: 'The domain knowledge studies', claimId: 'customer_discovery-20',
                text: 'Domain knowledge works in both directions: it helps communication with the customer, but it also leads the analyst to tacit assumptions and to skip issues that seem obvious.',
            },
        ],
        suspects: ['Unhelpful interviewees', 'Weak interview technique', 'Tacit assumptions from domain knowledge'],
        culprit: 2,
        solution: 'Tacit assumptions from domain knowledge. The loan officers answered in detail, which rules out the interviewees, and the technique was rated good, which rules out technique. Each gap sits on a topic that seemed obvious, and domain knowledge leads an analyst to skip issues that seem obvious.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You staff discovery for a customer in a domain that is new to your team. The plan picks the analyst with the most years, expects a large gain from adding a domain expert, spends no effort on choosing the interviewees, and lets the domain expert skip the questions that seem obvious. What do you do?',
        hook: true,
        options: [
            {
                text: 'Pick the analyst with the most years, because years make an analyst effective.',
                claimId: 'customer_discovery-16',
                feedback: 'The finding "Experience in a familiar domain against an unfamiliar one" rules this out.',
            },
            {
                text: 'Expect a large gain from domain knowledge.',
                claimId: 'customer_discovery-18',
                feedback: 'The finding "Analysts who know the domain against those who do not" rules this out.',
            },
            {
                text: 'Spend no effort on who you interview, because the analyst\'s knowledge matters more.',
                claimId: 'customer_discovery-19',
                feedback: 'The finding "The interviewee against the analyst\'s knowledge" rules this out.',
            },
            {
                text: 'Let the domain expert skip the questions that seem obvious.',
                claimId: 'customer_discovery-20',
                feedback: 'The finding "Domain knowledge as help against domain knowledge as a trap" rules this out.',
            },
            {
                text: 'Choose the interviewees with care, value training and interview experience over years, and ask the obvious questions anyway.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover mixed teams of analysts who know the domain and analysts who do not, which the ledger grades as contested.',
        seeLessonId: 'finding-the-ambiguities',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.findingTheAmbiguities = {
    id: 'finding-the-ambiguities',
    area: 'customer_discovery',
    title: 'Finding the ambiguities',
    claimIds: ['customer_discovery-12', 'customer_discovery-13', 'customer_discovery-14'],
    headings: {
        idea: 'Did You Catch What Was Unclear?',
        show: 'Where the Ambiguities Turn Up',
        apply: 'Reviewing the Interview',
        close: 'Boss fight',
    },
    idea: 'Suppose that you just finished a good interview. The customer talked for an hour, you took notes, and you feel that you understood it all. The recording sits on your laptop, and you are not sure that you will ever play it. This lesson looks at the ambiguities that an interview leaves behind, and where they turn up.',
    show: {
        illustrative: false,
        alt: 'A review of the interview recording finds most ambiguities: reviewers found 68 percent of all ambiguities discovered, against 32 percent found during the interviews. The analyst and a second reviewer find different ambiguities in the same interview, with only 26 percent overlap in an exploratory study. An ambiguity that appears in an elicitation interview is often a resource that discloses tacit knowledge, not only an obstacle.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result'],
            // QUIZ-989. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Ambiguities found in review against during the interview', '68 percent found in the review of the recording, 32 percent during the interviews'],
                ['The analyst against a second reviewer', 'Different ambiguities, with only 26 percent overlap in an exploratory study'],
                ['Ambiguity as an obstacle against ambiguity as a resource', 'Often a resource that discloses tacit knowledge'],
            ],
            claimIds: ['customer_discovery-12', 'customer_discovery-13', 'customer_discovery-14'],
        },
    },
    // QUIZ-989. From the reader's own case (what the interview caught), to who reviews, to what an ambiguity is worth.
    findings: [
        {
            heading: 'Ambiguities found in review against during the interview',
            text: 'When do you catch what the customer left unclear? A review of the interview recording finds most ambiguities. Reviewers found 68 percent of all ambiguities discovered, against 32 percent found during the interviews. The interview itself caught the smaller share.',
            claimId: 'customer_discovery-12',
            check: { statement: 'Reviewers of the recording found 68 percent of all ambiguities discovered.', verdict: 'True' },
            badge: '68 percent found in the review',
        },
        {
            heading: 'The analyst against a second reviewer',
            text: 'Does it matter who reviews? The analyst and a second reviewer find different ambiguities in the same interview. In an exploratory study, their finds overlapped by only 26 percent. Two readers of one interview saw mostly different gaps.',
            claimId: 'customer_discovery-13',
            check: { statement: 'The analyst and a second reviewer found nearly the same ambiguities in one interview.', verdict: 'False' },
            badge: '26 percent overlap, an exploratory study',
        },
        {
            heading: 'Ambiguity as an obstacle against ambiguity as a resource',
            text: 'Is an ambiguity just a problem to clear up? An ambiguity that appears in an elicitation interview is often a resource that discloses tacit knowledge. It is not only an obstacle. A point where the customer is unclear can lead you to what the customer knows but did not say.',
            claimId: 'customer_discovery-14',
            check: { statement: 'An ambiguity in an elicitation interview is often a resource that discloses tacit knowledge.', verdict: 'True' },
            badge: 'Often discloses tacit knowledge',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Of all the ambiguities discovered in elicitation interviews, how many percent did reviewers of the recording find?',
                min: 0, max: 100, low: 68, high: 68, unit: '%', claimId: 'customer_discovery-12',
                reveal: 'Reviewers found 68 percent, against 32 percent found during the interviews.',
            },
            {
                question: 'The analyst and a second reviewer read the same interview. How many percent of the ambiguities that they found overlapped?',
                min: 0, max: 100, low: 26, high: 26, unit: '%', claimId: 'customer_discovery-13',
                reveal: 'Only 26 percent overlapped, in an exploratory study.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You recorded three customer interviews. The plan deletes the recordings and trusts what you caught during the sessions, has only you check the notes, and treats each unclear answer as noise to remove. What do you do?',
        hook: true,
        options: [
            {
                text: 'Delete the recordings, and trust what you caught during the interviews.',
                claimId: 'customer_discovery-12',
                feedback: 'The finding "Ambiguities found in review against during the interview" rules this out.',
            },
            {
                text: 'Have only the analyst who ran the interviews review them.',
                claimId: 'customer_discovery-13',
                feedback: 'The finding "The analyst against a second reviewer" rules this out.',
            },
            {
                text: 'Treat each unclear answer as noise, and remove it.',
                claimId: 'customer_discovery-14',
                feedback: 'The finding "Ambiguity as an obstacle against ambiguity as a resource" rules this out.',
            },
            {
                text: 'Review the recordings with a second reviewer, and follow each ambiguity up as a lead to what the customer did not say.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how the requirements take shape between the customer and the analyst.',
        seeLessonId: 'requirements-are-made-not-collected',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.requirementsAreMadeNotCollected = {
    id: 'requirements-are-made-not-collected',
    area: 'customer_discovery',
    title: 'Requirements are made, not collected',
    claimIds: ['customer_discovery-08', 'customer_discovery-09', 'customer_discovery-49'],
    headings: {
        idea: 'Whose Requirements Are These?',
        show: 'Where the Requirements Came From',
        apply: 'Building the Requirements',
        close: 'Boss fight',
    },
    idea: 'Suppose that you picture discovery as a harvest. The customer has the requirements in their head, and your job is to pick them and carry them back. It is a tidy picture, and it makes the analyst a courier. This lesson looks at where the requirements come from.',
    show: {
        illustrative: false,
        alt: 'Requirements are co-created rather than collected: only 30 to 38 percent of the requirements written after interviews trace fully to the customer\'s initial ideas. A review of similar products after the interviews adds features: up to 42 percent of the requirements that app-store analysis inspired were new compared with the interview results. A starting value that the analyst suggests during elicitation biases the preferences that a stakeholder states, and counter-anchors or no anchors reduce the bias.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result'],
            // QUIZ-989. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The customer\'s first ideas against the written requirements', 'Only 30 to 38 percent trace fully to the initial ideas'],
                ['Interview results against a review of similar products', 'Up to 42 percent of the requirements it inspired were new'],
                ['A suggested starting value against no anchor', 'The suggested value biases stated preferences, and counter-anchors or no anchors reduce the bias'],
            ],
            claimIds: ['customer_discovery-08', 'customer_discovery-09', 'customer_discovery-49'],
        },
    },
    // QUIZ-989. From the reader's own case (whose ideas end up written), to what a product review adds, to what the analyst's own number does.
    findings: [
        {
            heading: 'The customer\'s first ideas against the written requirements',
            text: 'Where do the requirements come from? Requirements are co-created rather than collected. Only 30 to 38 percent of the requirements written after interviews trace fully to the customer\'s initial ideas. The row calls the rest co-created, not taken down as the customer first said it.',
            claimId: 'customer_discovery-08',
            check: { statement: 'Most requirements written after interviews trace fully to the customer\'s initial ideas.', verdict: 'False' },
            badge: '30 to 38 percent trace fully',
        },
        {
            heading: 'Interview results against a review of similar products',
            text: 'Do the interviews give you the full list? A review of similar products after the interviews adds features. Up to 42 percent of the requirements that app-store analysis inspired were new compared with the interview results. The review came after the interviews in the row, so it added to them.',
            claimId: 'customer_discovery-09',
            check: { statement: 'Up to 42 percent of the requirements that app-store analysis inspired were new against the interview results.', verdict: 'True' },
            badge: 'Up to 42 percent new',
        },
        {
            heading: 'A suggested starting value against no anchor',
            text: 'What happens when you offer a number first? A starting value that the analyst suggests during elicitation biases the preferences that a stakeholder states. Counter-anchors or no anchors reduce the bias. The number in your question can become part of the answer.',
            claimId: 'customer_discovery-49',
            check: { statement: 'Counter-anchors or no anchors reduce the bias from a starting value that the analyst suggests.', verdict: 'True' },
            badge: 'Suggested values bias stated preferences',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Requirements written after interviews: how many percent trace fully to the customer\'s initial ideas?',
                min: 0, max: 100, low: 30, high: 38, unit: '%', claimId: 'customer_discovery-08',
                reveal: 'Only 30 to 38 percent trace fully to the customer\'s initial ideas.',
            },
            {
                question: 'After the interviews, a review of similar products in an app store: up to how many percent of the requirements that it inspired were new?',
                min: 0, max: 100, low: 42, high: 42, unit: '%', claimId: 'customer_discovery-09',
                reveal: 'Up to 42 percent were new compared with the interview results.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You run discovery for a customer\'s ordering portal. The plan writes the requirements as a record of what the customer said at the start, skips any look at similar products, and opens each question about a limit with your own suggested number. What do you do?',
        hook: true,
        options: [
            {
                text: 'Write the requirements as a record of the customer\'s first ideas.',
                claimId: 'customer_discovery-08',
                feedback: 'The finding "The customer\'s first ideas against the written requirements" rules this out.',
            },
            {
                text: 'Skip any review of similar products, because the interviews cover it.',
                claimId: 'customer_discovery-09',
                feedback: 'The finding "Interview results against a review of similar products" rules this out.',
            },
            {
                text: 'Open each question about a limit with your own suggested number.',
                claimId: 'customer_discovery-49',
                feedback: 'The finding "A suggested starting value against no anchor" rules this out.',
            },
            {
                text: 'Treat the requirements as work you build with the customer, review similar products after the interviews, and ask about limits with no starting value.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover anchoring in effort estimates, which the agile ledger grades.',
        seeLessonId: 'framing-the-problem',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.framingTheProblem = {
    id: 'framing-the-problem',
    area: 'customer_discovery',
    title: 'Framing the problem',
    claimIds: ['customer_discovery-39', 'customer_discovery-40', 'customer_discovery-51', 'customer_discovery-41'],
    headings: {
        idea: 'Is It the Right Problem?',
        show: 'How Problems Get Framed',
        apply: 'Framing Before Solving',
        close: 'Boss fight',
    },
    idea: 'Suppose that a customer meets you at the door and tells you what the problem is. They also tell you the cause, and they have a fix in mind. It would be rude, and slow, to question all of that on day one. This lesson looks at how people frame a problem, and how often the frame is wrong.',
    show: {
        illustrative: false,
        alt: 'Solution jumping and dominance bias relate negatively to problem formulation performance, and managers routinely overlook relevant causes when they formulate a problem. Epistemic motivation together with an abstract thinking style makes problem formulation more comprehensive. In 91 industrial 5 Whys cases, 22 percent failed to identify a root cause, 48 percent lacked a proper cause-and-effect chain, and only 40 percent eliminated the root cause.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result'],
            // QUIZ-989. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Jumping to a solution against formulating the problem', 'Solution jumping and dominance bias relate to weaker formulation, and managers overlook relevant causes'],
                ['Epistemic motivation with abstract thinking', 'Together they make problem formulation more comprehensive'],
                ['5 Whys cases that found the cause against those that did not', '22 percent found no root cause, 48 percent lacked a proper chain, 40 percent eliminated the root cause'],
            ],
            claimIds: ['customer_discovery-39', 'customer_discovery-40', 'customer_discovery-51'],
        },
    },
    // QUIZ-989. From the reader's own case (the cause that seems clear), to what helps the framing, to a quick root cause technique.
    findings: [
        {
            heading: 'Jumping to a solution against formulating the problem',
            text: 'Do you know the cause before you look? Solution jumping and dominance bias relate negatively to problem formulation performance. Managers routinely overlook relevant causes when they formulate a problem. The row relates the biases to performance, and it does not measure a cause.',
            claimId: 'customer_discovery-39',
            check: { statement: 'Managers routinely overlook relevant causes when they formulate a problem.', verdict: 'True' },
            badge: 'Biases relate to weaker problem formulation',
            withMyth: true,
            aside: {
                heading: 'Where these studies come from',
                text: 'The ledger notes that the problem formulation rows come from strategy research. The people in the row are managers.',
            },
        },
        {
            heading: 'Epistemic motivation with abstract thinking',
            text: 'What helps a person frame the problem well? Epistemic motivation together with an abstract thinking style makes problem formulation more comprehensive. The row names the two together, so it does not grade either one alone. It grades how comprehensive the formulation is.',
            claimId: 'customer_discovery-40',
            check: { statement: 'Epistemic motivation with an abstract thinking style makes problem formulation more comprehensive.', verdict: 'True' },
            badge: 'Motivation with abstraction, more comprehensive',
        },
        {
            heading: '5 Whys cases that found the cause against those that did not',
            text: 'What about a quick root cause technique? In 91 industrial 5 Whys cases, 22 percent failed to identify a root cause. In 48 percent, the case lacked a proper cause-and-effect chain. Only 40 percent eliminated the root cause.',
            claimId: 'customer_discovery-51',
            check: { statement: 'In 91 industrial 5 Whys cases, only 40 percent eliminated the root cause.', verdict: 'True' },
            badge: '91 industrial cases, 40 percent eliminated',
            aside: {
                heading: 'Industrial cases, not software',
                text: 'The ledger notes that these cases are manufacturing defects. It grades the technique as a way to frame a problem, not as a tool for software incidents.',
            },
        },
    ],
    myth: {
        claimId: 'customer_discovery-41',
        heading: 'The myth of the obvious cause',
        text: 'The belief goes like this: the cause of a problem is usually clear before it is formally investigated. We searched the research for this belief and found it contradicted. The finding on this page says that managers routinely overlook relevant causes when they formulate a problem.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'In 91 industrial 5 Whys cases, how many percent failed to identify a root cause?',
                min: 0, max: 100, low: 22, high: 22, unit: '%', claimId: 'customer_discovery-51',
                reveal: '22 percent failed to identify a root cause.',
            },
            {
                question: 'In the same 91 cases, how many percent eliminated the root cause?',
                min: 0, max: 100, low: 40, high: 40, unit: '%', claimId: 'customer_discovery-51',
                reveal: 'Only 40 percent eliminated the root cause.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A customer says that their support backlog is the problem, and the manager already names the cause. The plan accepts that cause and starts on a solution, keeps the framing concrete and quick, and runs one 5 Whys session to settle the root cause. What do you do?',
        hook: true,
        options: [
            {
                text: 'Accept the manager\'s cause, and start on the solution.',
                claimId: 'customer_discovery-39',
                feedback: 'The finding "Jumping to a solution against formulating the problem" rules this out.',
            },
            {
                text: 'Keep the framing concrete and quick, with no time for the wider picture.',
                claimId: 'customer_discovery-40',
                feedback: 'The finding "Epistemic motivation with abstract thinking" rules this out.',
            },
            {
                text: 'Run one 5 Whys session, and treat its answer as the root cause.',
                claimId: 'customer_discovery-51',
                feedback: 'The finding "5 Whys cases that found the cause against those that did not" rules this out.',
            },
            {
                text: 'Formulate the problem before the solution, look for the causes that you would overlook, and check any root cause that a quick technique gives you.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover root cause analysis of an outage, which the observability ledger grades.',
        seeLessonId: 'testing-the-idea-like-a-scientist',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.testingTheIdeaLikeAScientist = {
    id: 'testing-the-idea-like-a-scientist',
    area: 'customer_discovery',
    title: 'Testing the idea like a scientist',
    claimIds: ['customer_discovery-45', 'customer_discovery-46', 'customer_discovery-47', 'customer_discovery-48'],
    headings: {
        idea: 'A Hunch or a Hypothesis?',
        show: 'What Testing the Idea Did',
        apply: 'Testing the Idea',
        close: 'Boss fight',
    },
    idea: 'Suppose that you and a customer have an idea for a new service. You could build it and see, or you could write down what must be true for it to work and test that first. The second path sounds slow and a little academic. This lesson looks at trials that put the second path to the test.',
    show: {
        illustrative: false,
        alt: 'Training entrepreneurs to state hypotheses and test them rigorously improved performance and raised idea termination and pivots, in randomized trials with 116 and 759 firms. Scientifically trained entrepreneurs terminate projects because they recognize project value more accurately, and over five years the control group catches up on terminations. A theory-and-evidence approach gave higher economic performance than an evidence-only approach in a field experiment. Lean startup practice works as its model predicts: hypothesis formulation, probing and idea convergence link up, and lean startup capability relates to performance.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result'],
            // QUIZ-989. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Founders trained to test hypotheses against untrained founders', 'Better performance, and more terminations and pivots, in trials with 116 and 759 firms'],
                ['Why trained founders stop projects', 'They recognize project value more accurately, and the control group catches up over five years'],
                ['Theory and evidence against evidence alone', 'Higher economic performance in a field experiment'],
                ['Lean startup practice against its model', 'Hypotheses, probing and convergence link up, and capability relates to performance'],
            ],
            claimIds: ['customer_discovery-45', 'customer_discovery-46', 'customer_discovery-47', 'customer_discovery-48'],
        },
    },
    // QUIZ-989. From the reader's own case (test the idea or not), to why tested ideas stop, to theory against evidence alone, to the lean model.
    findings: [
        {
            heading: 'Founders trained to test hypotheses against untrained founders',
            text: 'What if you treat a business idea as a hypothesis? Training entrepreneurs to state hypotheses and test them rigorously improved performance. It also raised idea termination and pivots. The evidence is randomized trials with 116 and 759 firms.',
            claimId: 'customer_discovery-45',
            check: { statement: 'In randomized trials, training entrepreneurs to test hypotheses improved performance and raised terminations and pivots.', verdict: 'True' },
            badge: 'Randomized trials, 116 and 759 firms',
            aside: {
                heading: 'Startups, not customer sites',
                text: 'The ledger notes that the scientific-approach rows come from entrepreneurship trials. The firms are startups in Italy and Europe, not engineers on a customer site.',
            },
        },
        {
            heading: 'Why trained founders stop projects',
            text: 'Is stopping a project a failure? Scientifically trained entrepreneurs terminate projects because they recognize project value more accurately. Over five years, the control group catches up on terminations. So the trained group stops sooner, and the others stop later.',
            claimId: 'customer_discovery-46',
            check: { statement: 'Over five years, the control group never catches up on project terminations.', verdict: 'False' },
            badge: 'More accurate value judgment, control catches up',
        },
        {
            heading: 'Theory and evidence against evidence alone',
            text: 'Is evidence enough without a theory? A theory-and-evidence approach gave higher economic performance than an evidence-only approach in a field experiment. The row compares the two approaches in that one experiment.',
            claimId: 'customer_discovery-47',
            check: { statement: 'In a field experiment, an evidence-only approach gave higher economic performance than theory and evidence.', verdict: 'False' },
            badge: 'Field experiment, theory and evidence ahead',
        },
        {
            heading: 'Lean startup practice against its model',
            text: 'Does lean startup practice work the way its model says? Lean startup practice works as its model predicts. Hypothesis formulation, probing and idea convergence link up. Lean startup capability relates to performance.',
            claimId: 'customer_discovery-48',
            check: { statement: 'Lean startup capability relates to performance.', verdict: 'True' },
            badge: 'Works as its model predicts',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Two pilot teams spent a quarter on new service ideas. Team A wrote down a theory of value and tested it with evidence. Team B gathered evidence with no stated theory. A ended the quarter with the better result. Find the most likely cause.',
        illustrative: true,
        clues: [
            { label: 'The market', text: 'Both teams sold to the same kind of customer in the same quarter.' },
            { label: 'The budget', text: 'Both teams had the same budget and the same headcount.' },
            { label: 'The method', text: 'Only Team A wrote down a theory of value before it gathered evidence.' },
            {
                label: 'The field experiment', claimId: 'customer_discovery-47',
                text: 'A theory-and-evidence approach gave higher economic performance than an evidence-only approach in a field experiment.',
            },
        ],
        suspects: ['A better market', 'A larger budget', 'Testing a theory with evidence'],
        culprit: 2,
        solution: 'Testing a theory with evidence. Both teams had the same market and the same budget, which rules out the first two suspects. Only Team A wrote down a theory first, and a theory-and-evidence approach gave higher economic performance than evidence alone in a field experiment.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You plan how your team will test a new service idea with a pilot customer. The plan gathers impressions without stated hypotheses, treats any dropped idea as poor judgment, collects evidence with no theory of value, and skips hypothesis probing because it calls the lean model unproven. What do you do?',
        hook: true,
        options: [
            {
                text: 'Gather impressions without stating hypotheses to test.',
                claimId: 'customer_discovery-45',
                feedback: 'The finding "Founders trained to test hypotheses against untrained founders" rules this out.',
            },
            {
                text: 'Treat each terminated idea as a sign of poor judgment.',
                claimId: 'customer_discovery-46',
                feedback: 'The finding "Why trained founders stop projects" rules this out.',
            },
            {
                text: 'Collect evidence with no theory of value behind it.',
                claimId: 'customer_discovery-47',
                feedback: 'The finding "Theory and evidence against evidence alone" rules this out.',
            },
            {
                text: 'Skip hypothesis probing, because lean startup practice does not work as its model predicts.',
                claimId: 'customer_discovery-48',
                feedback: 'The finding "Lean startup practice against its model" rules this out.',
            },
            {
                text: 'State a theory of value and its hypotheses, test them with evidence, and stop an idea when the evidence says so.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how many validation interviews a startup needs, which the ledger cannot grade from one small study.',
        seeLessonId: 'what-an-elicitation-miss-costs',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatAnElicitationMissCosts = {
    id: 'what-an-elicitation-miss-costs',
    area: 'customer_discovery',
    title: 'What an elicitation miss costs',
    claimIds: ['customer_discovery-42', 'customer_discovery-23', 'customer_discovery-38', 'customer_discovery-37'],
    headings: {
        idea: 'What Happens When Discovery Misses?',
        show: 'The Cost of a Miss',
        apply: 'Planning for Misses',
        close: 'Boss fight',
    },
    idea: 'Suppose that the discovery is done and the build has started. Then a new group at the customer turns up with needs that nobody heard about. Everyone knows that a late requirement is expensive, or at least everyone says so. This lesson looks at how often discovery misses, and what a miss costs.',
    show: {
        illustrative: false,
        alt: 'Incomplete requirements, communication flaws and moving targets are common elicitation problems with critical consequences, project failure included. Missing stakeholders produce missing requirements, late requirements from critical stakeholders, and rising project costs. Across 171 software projects, the effort to resolve an issue in a later phase was not consistently or substantially greater than soon after its introduction.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result'],
            // QUIZ-989. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Common elicitation problems and what they lead to', 'Incomplete requirements, communication flaws and moving targets are common, with critical consequences'],
                ['Missing stakeholders and what goes missing', 'Missing requirements, late requirements from critical stakeholders, and rising costs'],
                ['Fixing an issue late against fixing it early', 'Across 171 projects, later effort not consistently or substantially greater'],
            ],
            claimIds: ['customer_discovery-42', 'customer_discovery-23', 'customer_discovery-38'],
        },
    },
    // QUIZ-989. From the reader's own case (how often discovery misses), to a missing stakeholder, to what a late fix costs.
    findings: [
        {
            heading: 'Common elicitation problems and what they lead to',
            text: 'How often does discovery go wrong? Incomplete requirements, communication flaws and moving targets are common elicitation problems. Their consequences are critical, and project failure is among them. The row names the problems as common, and it gives no rate.',
            claimId: 'customer_discovery-42',
            check: { statement: 'Incomplete requirements, communication flaws and moving targets are rare elicitation problems.', verdict: 'False' },
            badge: 'Common problems, critical consequences',
        },
        {
            heading: 'Missing stakeholders and what goes missing',
            text: 'What does a missing stakeholder cost? Missing stakeholders produce missing requirements. They also produce late requirements from critical stakeholders, and rising project costs. The row ties all three to the gap in who was asked.',
            claimId: 'customer_discovery-23',
            check: { statement: 'Missing stakeholders produce missing requirements and late requirements from critical stakeholders.', verdict: 'True' },
            badge: 'Missing and late requirements, rising costs',
        },
        {
            heading: 'Fixing an issue late against fixing it early',
            text: 'Does a late fix always cost far more? Across 171 software projects, the effort to resolve an issue in a later phase was not consistently or substantially greater than soon after its introduction. The row measured the effort to resolve issues, not every cost of a late requirement. So a late fix is not always the expensive one, and a missed requirement still has the costs of the finding before this one.',
            claimId: 'customer_discovery-38',
            check: { statement: 'Across 171 projects, later issues always took far more effort to resolve.', verdict: 'False' },
            badge: '171 projects, no consistent late penalty',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'customer_discovery-37',
        heading: 'The myth of the hundredfold fix',
        text: 'The belief goes like this: a requirements defect costs about 100 times more to correct once the system is in production. We searched the research for this belief and found it contradicted. The finding on this page says that, across 171 software projects, later effort was not consistently or substantially greater.',
    },
    detective: {
        heading: 'Detective case',
        case: 'A customer project shipped late and over budget. In the last month, the finance team asked for three reporting features. Find the most likely cause of the overrun.',
        illustrative: true,
        clues: [
            { label: 'The team', text: 'The developers delivered the features they had been given on time, sprint by sprint.' },
            { label: 'The scope', text: 'The original scope did not change, apart from the late finance requests.' },
            { label: 'The interview list', text: 'The interview list named the users and the development team, and no one from finance.' },
            {
                label: 'The stakeholder studies', claimId: 'customer_discovery-23',
                text: 'Missing stakeholders produce missing requirements, late requirements from critical stakeholders, and rising project costs.',
            },
        ],
        suspects: ['Slow developers', 'A customer who changed the original scope', 'A stakeholder group left out of discovery'],
        culprit: 2,
        solution: 'A stakeholder group left out of discovery. The developers delivered on time, which rules out the team, and the original scope did not change, which rules out the customer. No one from finance was interviewed, and missing stakeholders produce late requirements and rising project costs.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You plan discovery for a customer\'s billing project on a short timeline. The plan treats elicitation problems as rare, skips the stakeholders outside the main user group, and budgets on the rule that a late fix costs a hundred times more than an early one. What do you do?',
        hook: true,
        options: [
            {
                text: 'Treat elicitation problems as rare, and plan no time for them.',
                claimId: 'customer_discovery-42',
                feedback: 'The finding "Common elicitation problems and what they lead to" rules this out.',
            },
            {
                text: 'Skip the stakeholders outside the main user group.',
                claimId: 'customer_discovery-23',
                feedback: 'The finding "Missing stakeholders and what goes missing" rules this out.',
            },
            {
                text: 'Budget on the rule that a late fix costs a hundred times more than an early one.',
                claimId: 'customer_discovery-38',
                feedback: 'The finding "Fixing an issue late against fixing it early" rules this out.',
            },
            {
                text: 'Plan for incomplete requirements and moving targets, find the stakeholders early, and judge the cost of a late fix by your own project, not a rule of thumb.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the agile requirements risks that the agile ledger grades, or whether a defect costs more the later it is found, which the ledger grades as contested.',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.customerDiscoveryLessons = [
    exports.findingTheStakeholders, exports.whatUsersSayAndWhatTheyDo, exports.howMuchUserInvolvementHelps, exports.whichElicitationTechnique,
    exports.structureInTheInterview, exports.interviewMistakesAndTraining, exports.experienceAndDomainKnowledge, exports.findingTheAmbiguities,
    exports.requirementsAreMadeNotCollected, exports.framingTheProblem, exports.testingTheIdeaLikeAScientist, exports.whatAnElicitationMissCosts,
];
