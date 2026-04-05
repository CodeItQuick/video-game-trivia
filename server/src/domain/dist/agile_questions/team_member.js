"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const teamMemberQuestions = [
    {
        question: 'What is a Sprint in Scrum?',
        a: 'A long-term release cycle lasting three to six months',
        b: 'A meeting held at the end of a project to review outcomes',
        c: 'A fixed-length iteration of one to four weeks in which a team delivers a potentially shippable product increment',
        d: 'A time-boxed period during which a Scrum team works to complete a set of backlog items and produce a usable increment',
        e: 'A planning session where the team estimates all future work',
        f: 'A continuous flow of work without fixed deadlines or iterations',
        mmr: 250,
        tags: ['Scrum']
    },
    {
        question: 'What is the purpose of the Daily Scrum?',
        a: 'To report progress to management and update project status',
        b: 'To assign tasks to team members for the day',
        c: 'A short daily meeting for the development team to synchronise, inspect progress toward the sprint goal, and adapt the plan for the next 24 hours',
        d: 'A 15-minute standup where the team coordinates work, surfaces impediments, and adjusts their sprint plan for the day',
        e: 'A meeting to decide which backlog items to add to the current sprint',
        f: 'A session to demo completed work to stakeholders each morning',
        mmr: 250,
        tags: ['Scrum']
    },
    {
        question: 'What is a Product Backlog?',
        a: 'A fixed list of requirements agreed upon at project start',
        b: 'A log of bugs and defects found during testing',
        c: 'An ordered list of everything that might be needed in the product, owned by the Product Owner and continuously refined as new information emerges',
        d: 'A prioritised, living list of features, fixes, and improvements that represents the entire scope of work for a product',
        e: 'A sprint-level task board used by developers to track daily work',
        f: 'A document listing all completed features for audit purposes',
        mmr: 250,
        tags: ['Scrum']
    },
    {
        question: 'What is the primary role of a Scrum Master?',
        a: 'To manage the team, assign tasks, and report to stakeholders',
        b: 'To write user stories and prioritise the product backlog',
        c: 'To serve the team and organisation by coaching on Scrum practices, removing impediments, and facilitating events so the team can be self-organising and effective',
        d: 'A servant-leader who protects the team from distractions, facilitates Scrum ceremonies, and helps the organisation adopt agile practices',
        e: 'To estimate story points and make sprint commitments on behalf of the team',
        f: 'To deploy software to production after each sprint',
        mmr: 250,
        tags: ['Scrum']
    },
    {
        question: 'What is the purpose of a Sprint Review?',
        a: 'A private meeting for the team to critique each other\'s code',
        b: 'A session to plan the next sprint based on velocity data',
        c: 'An event at the end of a sprint where the team demonstrates the increment to stakeholders and collects feedback to inform future backlog priorities',
        d: 'A collaborative inspect-and-adapt session where the team shows working software to stakeholders and updates the product backlog based on what was learned',
        e: 'A management meeting to evaluate whether the team met its sprint commitment',
        f: 'A ceremony to formally close the sprint and sign off completed items',
        mmr: 250,
        tags: ['Scrum']
    },
    {
        question: 'What is a Definition of Done (DoD)?',
        a: 'A checklist that defines when a sprint is allowed to start',
        b: 'A document signed by the Product Owner to accept delivered features',
        c: 'A shared agreement that defines the quality criteria every product increment must meet before it can be considered complete and potentially shippable',
        d: 'A transparent, team-agreed quality standard that an increment must satisfy — covering testing, reviews, documentation, and deployment — before it can be released',
        e: 'A list of acceptance criteria written for each individual user story',
        f: 'A project management milestone that marks the end of a release',
        mmr: 250,
        tags: ['Scrum']
    },
    {
        question: 'What are story points used for in agile estimation?',
        a: 'To measure the number of hours a task will take to complete',
        b: 'To track how many lines of code are written per sprint',
        c: 'To estimate the relative size and complexity of backlog items so teams can forecast how much work can fit in a sprint without committing to exact hours',
        d: 'A relative unit of effort that captures size, complexity, and uncertainty — helping teams plan capacity without false precision on hours',
        e: 'To measure developer performance and compare output across teams',
        f: 'To calculate the exact cost of delivering each feature',
        mmr: 250,
        tags: ['Estimation']
    },
    {
        question: 'What is the goal of a Sprint Retrospective?',
        a: 'To review the product increment with customers and collect feedback',
        b: 'To plan the next sprint and select items from the backlog',
        c: 'To inspect how the team worked during the sprint and identify improvements to processes, tools, and relationships to act on in the next sprint',
        d: 'A structured team reflection on what went well, what didn\'t, and what one improvement to commit to — focused on the team\'s way of working, not the product',
        e: 'To assign blame for missed sprint goals and document lessons learned',
        f: 'To update stakeholders on team productivity and velocity trends',
        mmr: 250,
        tags: ['Retrospectives']
    },
    {
        question: 'What is the difference between a Product Owner and a Scrum Master?',
        a: 'The Product Owner writes code; the Scrum Master manages stakeholders',
        b: 'They are interchangeable roles that one person can always perform simultaneously',
        c: 'The Product Owner maximises product value by managing and prioritising the backlog; the Scrum Master maximises team effectiveness by coaching on Scrum and removing impediments',
        d: 'The Product Owner owns what is built and why (backlog, priorities, value); the Scrum Master owns how the team works (process, facilitation, impediment removal)',
        e: 'The Product Owner manages the budget; the Scrum Master manages the delivery schedule',
        f: 'The Product Owner is a business role; the Scrum Master is a technical lead role',
        mmr: 250,
        tags: ['Scrum']
    },
    {
        question: 'What is velocity in Scrum?',
        a: 'The speed at which developers write code, measured in lines per hour',
        b: 'A KPI used to compare team performance across different organisations',
        c: 'The amount of work a team completes in a sprint, measured in story points, used as a historical reference to forecast future sprint capacity',
        d: 'An average of story points completed per sprint that helps teams predict how much they can realistically commit to in upcoming sprints',
        e: 'A fixed capacity target set by management for each team',
        f: 'The number of deployments a team makes per sprint',
        mmr: 250,
        tags: ['Scrum']
    }
];
exports.default = teamMemberQuestions;
