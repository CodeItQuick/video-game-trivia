"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const teamMemberQuestions = [
    {
        setup: 'A teammate says Kanban has overtaken Scrum as the method teams actually use.',
        question: 'What do adoption surveys show?',
        a: 'Kanban leads',
        b: 'Lean leads',
        c: 'Scrum leads',
        d: 'Extreme Programming leads',
        e: 'SAFe leads',
        f: 'Waterfall leads',
        mmr: 250,
        tags: ['Scrum', 'Fundamentals'],
        explanation: 'Scrum remains the most frequently adopted agile method in industry, ahead of both Extreme Programming ' +
            'and Kanban. Kanban gets a great deal of attention relative to how often it is the method a team actually runs. ' +
            'Worth separating what is discussed from what is practised: the two diverge, and adoption surveys are the only ' +
            'thing that tells you which you are looking at.'
    },
    {
        setup: 'Your daily standup has become each person reporting status to the lead.',
        question: 'What does that cost the team?',
        a: 'Meeting time',
        b: 'Manager visibility',
        c: 'Team autonomy',
        d: 'Story accuracy',
        e: 'Backlog clarity',
        f: 'Release cadence',
        mmr: 250,
        tags: ['Scrum', 'Facilitation'],
        explanation: 'The event belongs to the developers, for replanning their own route to the sprint goal. Turning it ' +
            'into upward reporting removes the autonomy it exists to exercise, and that matters beyond principle: team ' +
            'autonomy and agile communication feed psychological empowerment, empowerment produces innovative team ' +
            'behaviour, and that behaviour is what shows up in project performance. The chain starts at the standup.'
    },
    {
        setup: 'Your backlog is well ordered and refined, and the team follows every agile requirements practice.',
        question: 'Which risk does that not address?',
        a: 'Estimation error',
        b: 'Technical debt',
        c: 'Customer disagreement',
        d: 'Team turnover',
        e: 'Tooling gaps',
        f: 'Release timing',
        mmr: 250,
        tags: ['Agile Principles', 'Requirements'],
        explanation: 'Two requirements risks stay intractable to agile practices however well they are run: customers who ' +
            'cannot articulate what they need or who do not agree among themselves, and the neglect of non-functional ' +
            'requirements such as security and scalability. Refinement improves the backlog you can write down. It does ' +
            'nothing about the stakeholders who disagree with each other, and nothing about the requirements nobody raised.'
    },
    {
        setup: 'A new Scrum Master starts assigning tasks and chasing individuals for updates.',
        question: 'Which factor most affects team productivity?',
        a: 'Tool choice',
        b: 'Team size',
        c: 'Team management',
        d: 'Office layout',
        e: 'Story format',
        f: 'Sprint length',
        mmr: 250,
        tags: ['Scrum', 'Facilitation'],
        explanation: 'Agile team management is the single most influential factor on agile team productivity, ahead of team ' +
            'design, which is itself a major one. That is why this matters more than a role technicality: the Scrum Master ' +
            'serves the team\'s ability to organise itself rather than directing it, and getting the management style wrong ' +
            'moves the variable with the largest effect. Member turnover works against productivity for the same reason.'
    },
    {
        setup: 'Stakeholders only see your work at release, months after the sprint that built it.',
        question: 'Which effectiveness factor is missing?',
        a: 'Team autonomy',
        b: 'Continuous improvement',
        c: 'Stakeholder concern',
        d: 'Management support',
        e: 'Responsiveness',
        f: 'Technical skill',
        mmr: 250,
        tags: ['Scrum', 'Agile Principles'],
        explanation: 'Scrum team effectiveness rests on five factors: responsiveness, stakeholder concern, continuous ' +
            'improvement, team autonomy and management support. Four of the options here are the other four, which is the ' +
            'point: they are all real and only one is what a release-only feedback loop removes. The sprint review exists ' +
            'to close that loop, so that feedback on the increment can still reshape the backlog.'
    },
    {
        setup: 'Two developers disagree about whether a story is finished.',
        question: 'What should settle it?',
        a: 'Reviewer seniority',
        b: 'Acceptance criteria',
        c: 'Definition of Done',
        d: 'Product Owner',
        e: 'Sprint goal',
        f: 'Team vote',
        mmr: 250,
        tags: ['Scrum', 'Fundamentals'],
        explanation: 'The Definition of Done is the shared standard every increment must meet, agreed in advance precisely ' +
            'so that this argument is settled before it happens rather than during it. Acceptance criteria are the closest ' +
            'wrong answer and are genuinely different: they are written per story and say whether this story does what was ' +
            'asked, while the Definition of Done applies to all work alike and says whether it is releasable.'
    },
    {
        setup: 'A manager asks why the team estimates in points rather than hours.',
        question: 'What do agile teams mostly use?',
        a: 'Elapsed hours',
        b: 'Function points',
        c: 'Story points',
        d: 'T-shirt sizes',
        e: 'Ideal days',
        f: 'Lines of code',
        mmr: 250,
        tags: ['Estimation', 'Measurement'],
        explanation: 'Expert-based estimation, meaning planning poker, analogy and expert judgement, remains the most ' +
            'frequently used approach in agile, and story points are the dominant size metric within it. Points size work ' +
            'relatively and carry uncertainty without implying an hour-level precision nobody has. The manager\'s question ' +
            'is reasonable; the answer is that the industry converged here, not that hours were forbidden.'
    },
    {
        setup: 'Your team holds a retrospective every sprint without fail and nothing seems to improve.',
        question: 'What does holding them not guarantee?',
        a: 'Attendance',
        b: 'Action items',
        c: 'Real reflection',
        d: 'Team morale',
        e: 'Meeting length',
        f: 'Sprint velocity',
        mmr: 250,
        tags: ['Retrospectives', 'Fundamentals'],
        explanation: 'Holding the meeting does not by itself produce the deeper reflection the practice exists for. The ' +
            'ceremony is the easy part and the reflection is the point, which is why the retrospective is also the agile ' +
            'practice most likely to be run improperly or dropped first under delivery pressure. Teams routinely collect ' +
            'project data and then run the session on memory and anecdote instead of looking at it.'
    },
    {
        setup: 'One person is doing both Product Owner and Scrum Master on your team.',
        question: 'What does Scrum success depend on?',
        a: 'Two roles',
        b: 'One role',
        c: 'All three roles',
        d: 'Four roles',
        e: 'Five roles',
        f: 'No fixed roles',
        mmr: 250,
        tags: ['Scrum', 'Facilitation'],
        explanation: 'Success at Scrum is reported to depend on team maturity, on team composition, on the Scrum values, on ' +
            'holding all the events, and on all three roles being filled. Combining two of them is not a staffing detail: ' +
            'the person deciding what to build ends up refereeing how the team works, and the two pull against each other ' +
            'by design. One pushes for more value delivered, the other protects the way the team delivers it.'
    },
    {
        setup: 'Management wants to set each team a velocity target and track it monthly.',
        question: 'What happens to the estimates?',
        a: 'They stay stable',
        b: 'They get smaller',
        c: 'They get larger',
        d: 'They stop entirely',
        e: 'They become hourly',
        f: 'They become exact',
        mmr: 250,
        tags: ['Scrum', 'Measurement'],
        explanation: 'Velocity is a forecasting aid derived from a team\'s own past work, and it is not comparable between ' +
            'teams because the point scale is local to each one. Turned into a target it measures the thing the team ' +
            'controls directly, which is how large it sizes the work, so the number rises without any more being ' +
            'delivered. The research base does not speak to this directly; the mechanism is the well-known one for any ' +
            'measure that becomes a goal.'
    }
];
exports.default = teamMemberQuestions;
