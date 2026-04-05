"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const scrumMasterQuestions = [
    {
        question: 'What is a WIP limit in Kanban?',
        a: 'A deadline for completing work items before the end of a sprint',
        b: 'A rule that prevents the team from starting new work until all current work is done',
        c: 'A constraint on the maximum number of items allowed in a workflow stage at any one time, designed to expose bottlenecks and improve flow',
        d: 'A cap on concurrent work in progress that forces the team to finish before starting new items — surfacing bottlenecks and reducing multitasking overhead',
        e: 'A velocity target that limits how many story points a team can take per sprint',
        f: 'A backlog size limit that prevents Product Owners from adding too many items',
        mmr: 300,
        tags: ['Kanban']
    },
    {
        question: 'What is Planning Poker and why is it used?',
        a: 'A card game played during retrospectives to make them more engaging',
        b: 'A tool for the Product Owner to secretly rank backlog items by priority',
        c: 'A collaborative estimation technique where each team member simultaneously reveals a card with their estimate, then discusses differences to reach a shared understanding of complexity',
        d: 'A consensus-based estimation game that prevents anchoring — all estimates are revealed at once so early opinions don\'t bias the group, driving discussion about assumptions and risks',
        e: 'A method for project managers to assign story points to tasks without team input',
        f: 'A technique for measuring developer performance by comparing individual estimates to actuals',
        mmr: 300,
        tags: ['Estimation']
    },
    {
        question: 'What is the difference between lead time and cycle time?',
        a: 'Lead time measures team speed; cycle time measures customer satisfaction',
        b: 'They are two names for the same metric measured from different perspectives',
        c: 'Lead time is measured from when a request is made to when it is delivered; cycle time is measured from when work actively begins to when it is complete',
        d: 'Lead time starts when the customer requests something; cycle time starts when the team begins working on it — the gap between them is queue wait time',
        e: 'Cycle time includes all planning and review time; lead time only measures active development',
        f: 'Lead time is used in Scrum; cycle time is used only in Kanban',
        mmr: 300,
        tags: ['Kanban', 'DORA']
    },
    {
        question: 'What are the four DORA metrics?',
        a: 'Velocity, bug rate, test coverage, and deployment frequency',
        b: 'Sprint capacity, release frequency, incident count, and customer NPS',
        c: 'Deployment frequency, lead time for changes, mean time to restore (MTTR), and change failure rate — measuring delivery throughput and stability',
        d: 'Four research-backed metrics from the DevOps Research and Assessment programme: how often you deploy, how fast changes reach production, how quickly you recover from incidents, and what percentage of deployments cause failures',
        e: 'Daily active users, deployment size, rollback rate, and uptime percentage',
        f: 'Story points per sprint, PR cycle time, code review time, and release cadence',
        mmr: 300,
        tags: ['DORA']
    },
    {
        question: 'What is a burndown chart and what does it show?',
        a: 'A chart showing team morale over the course of a project',
        b: 'A graph of cumulative bugs found versus bugs fixed during a sprint',
        c: 'A chart that tracks remaining work (story points or tasks) against time remaining in a sprint or release, showing whether the team is on track to meet their goal',
        d: 'A visualisation of remaining sprint backlog over time — the ideal line shows linear burn; deviation reveals whether the team is ahead, behind, or scope-creeping',
        e: 'A historical chart of velocity over multiple sprints used for long-term forecasting',
        f: 'A burnup chart variant that shows completed work rather than remaining work',
        mmr: 300,
        tags: ['Scrum']
    },
    {
        question: 'What is the key difference between Scrum and Kanban?',
        a: 'Scrum is for software teams; Kanban is only for operations and support teams',
        b: 'Kanban requires daily standups; Scrum does not have prescribed ceremonies',
        c: 'Scrum uses time-boxed iterations (sprints) with defined roles and ceremonies; Kanban uses a continuous flow model with WIP limits, no prescribed cadence, and no mandatory roles',
        d: 'Scrum is a framework with fixed-length sprints, roles (PO, SM, team), and ceremonies; Kanban is a method focused on visualising and optimising flow with no sprints or roles prescribed',
        e: 'Scrum is always more effective than Kanban for product development',
        f: 'Kanban requires story point estimation; Scrum uses only time-based estimates',
        mmr: 300,
        tags: ['Scrum', 'Kanban']
    },
    {
        question: 'What makes a retrospective effective?',
        a: 'Having management attend to ensure action items are enforced',
        b: 'Spending most of the time discussing what went wrong rather than celebrating wins',
        c: 'Psychological safety, a clear structure, specific actionable improvements with owners, and following up on previous action items to build trust that change actually happens',
        d: 'An environment where the team can speak honestly (safety), a format that surfaces real issues, and a commitment to one or two improvements with clear owners — not a long list of wishes',
        e: 'Using a fixed agenda with the same format every sprint to maintain consistency',
        f: 'Making retrospectives optional so only motivated team members attend',
        mmr: 300,
        tags: ['Retrospectives']
    },
    {
        question: 'What is a well-formed user story?',
        a: 'A detailed technical specification that developers can implement without asking questions',
        b: 'A requirements document written by a business analyst and approved by a stakeholder',
        c: 'A short description of a feature from the perspective of the person who wants it, following the format "As a [user], I want [goal] so that [reason]", with acceptance criteria that define done',
        d: 'A value-focused description of a capability — who needs it, what they want, and why — small enough to complete in a sprint, with testable acceptance criteria',
        e: 'A task on a sprint board that represents one day of development work',
        f: 'A user interview transcript converted into a list of functional requirements',
        mmr: 300,
        tags: ['Scrum']
    },
    {
        question: 'What is the purpose of backlog refinement?',
        a: 'A ceremony to formally close and archive completed backlog items',
        b: 'A meeting for the Scrum Master to prioritise items on behalf of the Product Owner',
        c: 'An ongoing activity where the team and Product Owner review, clarify, estimate, and order backlog items so they are ready for future sprints without excessive last-minute prep',
        d: 'Keeping the backlog healthy — breaking down large items, adding acceptance criteria, estimating, and reprioritising — so sprint planning is efficient and the team understands upcoming work',
        e: 'A quarterly planning session to roadmap the next three months of development',
        f: 'A process for removing duplicate and outdated items from the backlog',
        mmr: 300,
        tags: ['Scrum']
    },
    {
        question: 'What are the four values of the Agile Manifesto?',
        a: 'Speed, quality, collaboration, and continuous delivery',
        b: 'Planning, execution, review, and retrospection',
        c: 'Individuals and interactions over processes and tools; working software over comprehensive documentation; customer collaboration over contract negotiation; responding to change over following a plan',
        d: 'Four priority statements that place people, working product, customer partnership, and adaptability above their respective counterparts — without dismissing the value of the right side',
        e: 'Scrum, Kanban, XP, and Lean — four frameworks that define agile delivery',
        f: 'Transparency, inspection, adaptation, and empiricism',
        mmr: 300,
        tags: ['Agile Principles']
    }
];
exports.default = scrumMasterQuestions;
