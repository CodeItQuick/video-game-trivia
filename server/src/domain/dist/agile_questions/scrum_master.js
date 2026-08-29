"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const scrumMasterQuestions = [
    {
        question: 'Your board shows fourteen items in progress across five developers. What would a WIP limit do?',
        a: 'Set a deadline by which all fourteen must be finished this sprint',
        b: 'Block every new item until all fourteen currently open are complete',
        c: 'Cap what each stage may hold, so the queue becomes visible',
        d: 'Force the team to finish work before pulling anything new',
        e: 'Cap the story points the team may pull into the next sprint',
        f: 'Stop the Product Owner adding further items to the backlog',
        mmr: 300,
        tags: ['Kanban', 'Flow']
    },
    {
        question: 'In estimation the most senior engineer speaks first and everyone lands on their number. Fix?',
        a: 'Play a card game in the retrospective to loosen the group up',
        b: 'Have the Product Owner rank the items privately beforehand',
        c: 'Planning Poker — reveal simultaneously so nobody anchors the group',
        d: 'Everyone commits to a number before any of them are spoken aloud',
        e: 'Let the project manager assign the points without consulting the team',
        f: 'Compare each person\'s past estimates against actuals and weight them',
        mmr: 300,
        tags: ['Estimation', 'Facilitation']
    },
    {
        question: 'Your cycle time looks healthy but customers still wait weeks. Which metric exposes that?',
        a: 'Cycle time already covers the wait, so the customers must be mistaken',
        b: 'They are one metric, described from two different points of view',
        c: 'Lead time — it starts at the request, not at the moment work begins',
        d: 'The gap between the two is how long the request sat queued',
        e: 'Cycle time covers planning and review, so it should have shown this',
        f: 'Lead time belongs to Scrum whereas cycle time belongs only to Kanban',
        mmr: 300,
        tags: ['Kanban', 'DORA']
    },
    {
        question: 'What are the four DORA metrics?',
        a: 'Velocity, defect rate, test coverage, and how often the team deploys',
        b: 'Sprint capacity, release frequency, incident count and customer satisfaction',
        c: 'Deployment frequency, lead time for changes, time to restore, change failure rate',
        d: 'Two measuring how fast you deliver and two measuring how safely',
        e: 'Active users, deployment size, rollback rate and measured uptime percentage',
        f: 'Points per sprint, review turnaround, pull request age and release cadence',
        mmr: 300,
        tags: ['DORA', 'Fundamentals']
    },
    {
        question: 'Your burndown is flat for eight days then drops vertically on the last. What does that say?',
        a: 'The team\'s morale collapsed mid-sprint and recovered at the end',
        b: 'More bugs were found than fixed until the final day of the sprint',
        c: 'Nothing finished until the end — work was in progress, not done',
        d: 'The team batched its completions rather than delivering steadily',
        e: 'Velocity across recent sprints has been trending steadily downward',
        f: 'The chart is plotting completed work rather than remaining work',
        mmr: 300,
        tags: ['Scrum', 'Flow']
    },
    {
        question: 'A support team asks whether to run Scrum. Their work is unplanned and arrives constantly.',
        a: 'Yes — Scrum suits software teams and support teams equally well',
        b: 'No, because Kanban mandates a daily standup that they cannot sustain',
        c: 'Kanban likely fits better: continuous flow rather than a fixed sprint commitment',
        d: 'Sprints assume you can plan the sprint, which they cannot',
        e: 'Yes, since Scrum outperforms Kanban for essentially all product work',
        f: 'No, because Kanban requires the story point estimation they lack',
        mmr: 300,
        tags: ['Scrum', 'Kanban']
    },
    {
        question: 'Your retrospectives generate long lists of actions that nobody ever completes. What changes?',
        a: 'Invite managers so that the agreed actions are properly enforced',
        b: 'Spend more of the session on what went wrong to find more actions',
        c: 'Commit to one or two improvements with owners, and revisit them next time',
        d: 'Fewer actions, each with a name against it, tracked to completion',
        e: 'Use the identical format every sprint so the team knows what to expect',
        f: 'Make attendance optional so only the genuinely motivated turn up',
        mmr: 300,
        tags: ['Retrospectives', 'Facilitation']
    },
    {
        question: 'A story reads "As a user, I want the system to be faster." What is missing?',
        a: 'The technical detail a developer needs to implement it without questions',
        b: 'A business analyst\'s sign-off confirming the requirement is approved',
        c: 'A concrete user, a real goal, and criteria that make it testable',
        d: 'There is no way to tell when this story would be finished',
        e: 'An estimate in days so it can be placed on the sprint board',
        f: 'A transcript of the user interview that prompted the request',
        mmr: 300,
        tags: ['Scrum', 'Fundamentals']
    },
    {
        question: 'Sprint planning overruns every time because items are unclear. What is under-invested?',
        a: 'The ceremony that formally closes and archives completed backlog items',
        b: 'The Scrum Master prioritising ahead of the Product Owner',
        c: 'Refinement — clarifying, sizing and ordering items before planning needs them',
        d: 'Ongoing work to get items ready in advance of the sprint',
        e: 'A quarterly session laying out a roadmap for the next three months',
        f: 'A tidy-up removing duplicated and out-of-date items from the backlog',
        mmr: 300,
        tags: ['Scrum', 'Facilitation']
    },
    {
        question: 'What are the four values of the Agile Manifesto?',
        a: 'Speed, quality, collaboration and continuous delivery of working software',
        b: 'Planning, execution, review and retrospection, repeated every iteration',
        c: 'People, working software, customer collaboration and responding to change',
        d: 'Four statements preferring one thing over another, without dismissing either',
        e: 'Scrum, Kanban, XP and Lean — the four frameworks that define agile',
        f: 'Transparency, inspection, adaptation and empiricism as guiding principles',
        mmr: 300,
        tags: ['Agile Principles', 'Fundamentals']
    }
];
exports.default = scrumMasterQuestions;
