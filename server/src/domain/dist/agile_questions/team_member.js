"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const teamMemberQuestions = [
    {
        setup: 'A teammate says Kanban has overtaken Scrum as the method teams actually use.',
        question: 'What do adoption surveys show?',
        a: 'Kanban leads',
        b: 'Lean leads',
        c: 'Scrum leads',
        e: 'SAFe leads',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Fundamentals'],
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
        e: 'Backlog clarity',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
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
        e: 'Tooling gaps',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Requirements'],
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
        e: 'Story format',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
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
        e: 'Responsiveness',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Agile Principles'],
        explanation: 'Scrum team effectiveness rests on five factors: responsiveness, stakeholder concern, continuous ' +
            'improvement, team autonomy and management support. Four of the options here are the other four, which is the ' +
            'point: they are all real and only one is what a release-only feedback loop removes. The sprint review exists ' +
            'to close that loop, so that feedback on the increment can still reshape the backlog.'
    },
    {
        setup: 'Your team put up a Kanban board last week and expects it to run itself from here.',
        question: 'What do adopters report?',
        a: 'It runs itself',
        b: 'Tooling gaps',
        c: 'Training gaps',
        e: 'Slower delivery',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Practitioners rate Kanban as easy to learn and useful, and the challenges they report are organisational ' +
            'support and culture, implementation difficulty, lack of training and misunderstanding of key concepts. ' +
            'The board is the easy part. What adopters struggle with is the ideas behind it, such as what a limit is ' +
            'for.'
    },
    {
        setup: 'A manager asks why the team estimates in points rather than hours.',
        question: 'What do agile teams mostly use?',
        a: 'Elapsed hours',
        b: 'Function points',
        c: 'Story points',
        e: 'Ideal days',
        mmr: 250,
        tags: ['Estimation & Planning', 'Measurement'],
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
        e: 'Meeting length',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Fundamentals'],
        explanation: 'Holding the meeting does not by itself produce the deeper reflection the practice exists for. The ' +
            'ceremony is the easy part and the reflection is the point, which is why the retrospective is also the agile ' +
            'practice most likely to be run improperly or dropped first under delivery pressure. Teams routinely collect ' +
            'project data and then run the session on memory and anecdote instead of looking at it.'
    },
    {
        setup: 'One person is doing both Product Owner and Scrum Master on your team.',
        question: 'What does Scrum success depend on?',
        a: 'Only two roles',
        b: 'Only one role',
        c: 'All three roles',
        e: 'Five separate roles',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'Success at Scrum is reported to depend on team maturity, on team composition, on the Scrum values, on ' +
            'holding all the events, and on all three roles being filled. Combining two of them is not a staffing detail: ' +
            'the person deciding what to build ends up refereeing how the team works, and the two pull against each other ' +
            'by design. One pushes for more value delivered, the other protects the way the team delivers it.'
    },
    {
        setup: 'Your company has grown to twelve teams and is choosing a framework to coordinate them.',
        question: 'Which is most adopted?',
        a: 'LeSS',
        b: 'Nexus',
        c: 'SAFe',
        e: 'DAD',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Fundamentals'],
        explanation: 'SAFe is the most widely adopted agile scaling framework. Adoption says nothing about fit: the comparison ' +
            'evidence finds the choice among SAFe, LeSS, Scrum of Scrums, a custom method or none makes little ' +
            'measurable difference to team effectiveness, and SAFe is demanding in effort and cost.'
    },
    {
        setup: 'You join your first sprint planning and the team holds up cards with numbers on them.',
        question: 'What are they doing?',
        a: 'Voting on priority',
        b: 'Bidding for tasks',
        c: 'Estimating in points',
        e: 'Rating the sprint',
        mmr: 250,
        tags: ['Estimation & Planning', 'Fundamentals'],
        explanation: 'Expert-based estimation, meaning planning poker, analogy and expert judgement, remains the most ' +
            'frequently used approach in agile teams, and story points are the dominant size metric. The cards are ' +
            'planning poker: each person commits to a size before anyone speaks, then the room discusses the spread.'
    },
    {
        setup: 'A stakeholder converts your five-point story into five days on the project plan.',
        question: 'How well do points track time?',
        a: 'Very closely',
        b: 'Exactly',
        c: 'Weakly, mostly',
        e: 'Not at all',
        mmr: 250,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Across 37,440 user stories in 37 open-source projects, human-estimated story points correlated strongly ' +
            'with development time in only 7 percent of projects, moderately in 58 percent and weakly in 35 percent, ' +
            'and estimators misestimated in 78 percent of cases. Points are a relative size, and the day count is a ' +
            'guess dressed as a conversion.'
    },
    {
        setup: 'Your team averages every individual estimate in a spreadsheet instead of discussing them.',
        question: 'What does discussion add?',
        a: 'Nothing measurable',
        b: 'More optimism',
        c: 'Less optimism',
        e: 'Longer meetings',
        mmr: 250,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'When the same professionals discussed their estimates in groups, the group estimates were less optimistic ' +
            'and closer to the actual effort than the mechanical average of their individual estimates. The discussion ' +
            'surfaces activities that individuals left out, which is where the optimism came from.'
    },
    {
        setup: 'Just before estimating, a manager mentions that the last similar project took about two weeks.',
        question: 'What does that number do?',
        a: 'Nothing at all',
        b: 'Helps calibration',
        c: 'Anchors the estimate',
        e: 'Speeds up consensus',
        mmr: 250,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Numerical anchors had a large effect on the estimates of 381 software professionals across three ' +
            'experiments, and neither a less precise number nor a less credible source reduced it. Even an implausible ' +
            'figure from someone with no standing pulls the estimate toward it, so a number said aloud before ' +
            'estimating is not neutral.'
    },
    {
        setup: 'The sprint is running late and the Scrum Master proposes skipping this retrospective to save time.',
        question: 'How often is the retro cut?',
        a: 'Quite rare',
        b: 'Strictly forbidden',
        c: 'The most common',
        e: 'Only in startups',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Fundamentals'],
        explanation: 'The sprint retrospective is the agile practice most likely to be implemented improperly or sacrificed ' +
            'when a team is under delivery pressure. It is the meeting with no immediate output, so it is the first to ' +
            'go, and the improvement it was meant to buy goes with it.'
    },
    {
        setup: 'Your retrospectives are silent, and a coach proposes running the next one as a structured game.',
        question: 'What do retro games change?',
        a: 'Games trivialise it',
        b: 'No difference',
        c: 'Participation rises',
        e: 'Only for juniors',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Facilitation'],
        explanation: 'Structured retrospective formats, including games and scaffolding that prompts people to justify and ' +
            'critique what they say, raise participation and the measured depth of reflection. Six Scrum teams with ' +
            'common retrospective problems found games cut dullness, complaint lists and unequal participation.'
    },
    {
        setup: 'A retrospective note reads "stop doing code review on Fridays" and nothing else.',
        question: 'What does the note lack?',
        a: 'An owner',
        b: 'A date',
        c: 'A justification',
        e: 'A vote',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Fundamentals'],
        explanation: 'In a corpus of 963 retrospective statements from 32 teams, only 13 percent gave a justification for a ' +
            'strategy to be stopped, continued or started. A note with no reason cannot be argued with, cannot be ' +
            'checked later, and teaches the team nothing about why.'
    },
    {
        setup: 'Your team holds every retrospective without fail and the process never changes.',
        question: 'What does attendance guarantee?',
        a: 'Deep team reflection',
        b: 'Steady process improvement',
        c: 'Nothing by itself',
        e: 'Fewer shipped defects',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Facilitation'],
        explanation: 'Holding a retrospective does not by itself produce the deeper levels of reflection the practice is meant ' +
            'to achieve. Teams report and respond; fewer relate and reason; fewer still reconstruct how they work. The ' +
            'meeting is the occasion, and the reflection has to be done on purpose.'
    },
    {
        setup: 'Your board shows every developer working on three items at once, and delivery feels slow.',
        question: 'What shortens lead time?',
        a: 'More parallel items',
        b: 'Longer sprint length',
        c: 'Less in progress',
        e: 'More team members',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Across more than 8,000 work items over four years, lower work-in-progress correlated with shorter lead ' +
            'time, which is the claim the Kanban literature makes. Three items each means every one of them waits two ' +
            'thirds of the time.'
    },
    {
        setup: 'A manager asks what Kanban is actually known to deliver, beyond the sales pitch.',
        question: 'Which benefit is best supported?',
        a: 'Fewer meetings',
        b: 'Cheaper tooling',
        c: 'Work visibility',
        e: 'Smaller teams',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'A synthesis of twenty primary studies found the benefits with the most empirical confidence to be work ' +
            'visibility, control of project activities, flow of work and time-to-market. Organisational culture was ' +
            'the most reported challenge. The rest of the pitch has less behind it.'
    },
    {
        setup: 'Your team keeps rebuilding features nobody asked for and calls it iteration.',
        question: 'What is rebuilding the unwanted?',
        a: 'Refinement',
        b: 'Slack time',
        c: 'Waste',
        e: 'Discovery',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'Two years of participant observation at one consultancy produced a taxonomy of nine software wastes, and ' +
            'building the wrong feature or product heads it, alongside a mismanaged backlog, rework, needless ' +
            'complexity, cognitive load, distress, waiting, knowledge loss and poor communication. Iteration is a ' +
            'method; rebuilding the unwanted is waste under any name.'
    },
    {
        setup: 'Your team agreed to try Kanban and cannot agree what the WIP limit should be.',
        question: 'How normal is the argument?',
        a: 'Very unusual',
        b: 'A sign of failure',
        c: 'Among the hardest parts',
        e: 'Only at scale',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Setting effective work-in-progress limits is among the hardest parts of adopting Kanban, and it is a ' +
            'named challenge again when Kanban is scaled across sites. No published case offers a rule for the right ' +
            'limit, so a team arguing about it is doing the normal work.'
    },
    {
        setup: 'A new hire asks which agile method they are most likely to meet at their next job.',
        question: 'Which is most common?',
        a: 'Kanban',
        b: 'XP',
        c: 'Scrum',
        e: 'Crystal',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Fundamentals'],
        explanation: 'Scrum is the most frequently adopted agile method in industry, ahead of Extreme Programming and Kanban, ' +
            'in survey after survey. Adoption says nothing about fit: the practices a team picks affect its agility ' +
            'more than which method it names.'
    },
    {
        setup: 'Leadership announces an agile transformation and promises it will succeed where past changes failed.',
        question: 'How do most change efforts end?',
        a: 'Most succeed',
        b: 'Half succeed',
        c: 'Two thirds fail',
        e: 'Nobody measures it',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'About two thirds of organisational change efforts are judged unsuccessful regardless of the change method ' +
            'used. An agile transformation is a change effort and starts from that base rate, which is why the success ' +
            'factors are about the organisation rather than the framework.'
    },
    {
        setup: 'After the transformation, every developer is expected to work on any team\'s code.',
        question: 'What does the research say?',
        a: 'It works',
        b: 'Only with pairing',
        c: 'Specialists still needed',
        e: 'Only for seniors',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Team Dynamics'],
        explanation: 'In a large-scale transformation, team interchangeability can be limited and specialisation may still be ' +
            'required. Without a common framework and enough training and coaching, the expectation that anyone can ' +
            'work anywhere produces a slower organisation, not a more flexible one.'
    },
    {
        setup: 'A developer hides a bug they introduced, because the last person who admitted one was blamed.',
        question: 'What lets bugs be admitted?',
        a: 'A test suite',
        b: 'Code review',
        c: 'Psychological safety',
        e: 'A ticket system',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Psychological safety in agile teams promotes software quality by making developers more willing to admit ' +
            'mistakes and to take initiative on quality issues. A team that punishes the admission loses the report, ' +
            'and the bug stays in the code.'
    },
    {
        setup: 'A sceptical executive asks whether agile has any measured effect on project success at all.',
        question: 'What did the large study show?',
        a: 'No effect',
        b: 'Worse on efficiency',
        c: 'Positive on both',
        e: 'Only on satisfaction',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'Across 1,002 projects in multiple industries and countries, agile use had a positive effect on both ' +
            'dimensions of project success measured: efficiency and overall stakeholder satisfaction against ' +
            'organisational goals. The quality of the vision was a marginal moderator.'
    },
    {
        setup: 'Your team adopted daily stand-ups and nothing else, and calls itself agile.',
        question: 'What predicts better outcomes?',
        a: 'One practice, done well',
        b: 'The right tool',
        c: 'More practices combined',
        e: 'A certified coach',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Agile Principles'],
        explanation: 'Adopting more agile practices in combination correlates with better project outcomes than adopting few. ' +
            'The effect holds within the range studied and depends on project size and culture, and a large ' +
            'traditional organisation can adopt many practices and still not benefit.'
    }
];
exports.default = teamMemberQuestions;
