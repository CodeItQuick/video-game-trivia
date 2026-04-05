# Agile & Team Practices Quiz (QUIZ-012) — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add 40 Agile & Team Practices domain questions across four difficulty tiers, an `AgileQuestioner` class, and factory wiring — following the exact pattern established by QUIZ-011.

**Architecture:** Four question data files feed `AgileQuestioner extends TieredQuestioner`. `QuestionerFactory` gains an `'agile'` branch. No frontend changes — that is QUIZ-020.

**Tech Stack:** TypeScript 5, Vitest 4 (domain tests)

---

## File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Create | `domain/src/agile_questions/team_member.ts` | 10 easy-tier questions (MMR 250) |
| Create | `domain/src/agile_questions/scrum_master.ts` | 10 medium-tier questions (MMR 300) |
| Create | `domain/src/agile_questions/agile_coach.ts` | 10 hard-tier questions (MMR 350) |
| Create | `domain/src/agile_questions/enterprise_coach.ts` | 10 extreme-tier questions (MMR 400) |
| Create | `domain/src/agile-questioner.ts` | Thin subclass of `TieredQuestioner` |
| Modify | `domain/src/questioner-factory.ts` | Add `'agile'` branch |
| Modify | `domain/tests/questioner-factory.test.ts` | Two new agile factory tests |

> **Build note:** Domain tests run directly against TypeScript via vitest — no build needed for tests. After all domain tasks pass, run `npm run build` in `domain/` to update `server/src/domain/dist/`.

---

## Task 1: Create the four Agile question data files

**Files:**
- Create: `domain/src/agile_questions/team_member.ts`
- Create: `domain/src/agile_questions/scrum_master.ts`
- Create: `domain/src/agile_questions/agile_coach.ts`
- Create: `domain/src/agile_questions/enterprise_coach.ts`

No new tests — these are data files exercised indirectly by the questioner in Task 2.

- [ ] **Step 1: Create `domain/src/agile_questions/team_member.ts`**

```typescript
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

export default teamMemberQuestions;
```

- [ ] **Step 2: Create `domain/src/agile_questions/scrum_master.ts`**

```typescript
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

export default scrumMasterQuestions;
```

- [ ] **Step 3: Create `domain/src/agile_questions/agile_coach.ts`**

```typescript
const agileCoachQuestions = [
    {
        question: 'What is deployment frequency in the DORA framework and why does it matter?',
        a: 'The number of developers who deploy code in a given month',
        b: 'A measure of how often the codebase is merged to the main branch',
        c: 'How often an organisation successfully releases to production — a key throughput metric that elite teams achieve on-demand (multiple times per day), indicating high automation and low batch size',
        d: 'The rate at which production deployments happen; high-performing teams deploy frequently because small batches reduce risk, accelerate feedback, and make rollback easier',
        e: 'The total number of features shipped per quarter across all teams',
        f: 'A metric for measuring CI/CD pipeline efficiency, not delivery performance',
        mmr: 350,
        tags: ['DORA']
    },
    {
        question: 'What is the difference between DORA\'s "lead time for changes" and "cycle time" in Kanban?',
        a: 'They are identical metrics just named differently across frameworks',
        b: 'Lead time for changes only measures deployment time; cycle time measures all work phases',
        c: 'DORA\'s lead time for changes measures from code commit to production deployment; Kanban cycle time measures from when work is actively started to when it is done — DORA\'s metric focuses on the delivery pipeline, Kanban\'s on workflow efficiency',
        d: 'Lead time for changes is a delivery pipeline metric (commit → deploy); Kanban cycle time is a flow metric (work started → work done) — they measure different parts of the value stream and serve different improvement purposes',
        e: 'Cycle time is always shorter than lead time for changes in all teams',
        f: 'Lead time for changes includes customer wait time; cycle time does not',
        mmr: 350,
        tags: ['DORA', 'Kanban']
    },
    {
        question: 'What is psychological safety in a team context and why does it matter for agile delivery?',
        a: 'A HR policy that ensures team members are protected from workplace harassment',
        b: 'The confidence that team members will not be punished for raising concerns',
        c: 'The shared belief that the team is safe for interpersonal risk-taking — speaking up, challenging ideas, admitting mistakes, and asking questions without fear of punishment or humiliation',
        d: 'Amy Edmondson\'s concept: teams where members feel safe to take risks produce better outcomes — they surface problems earlier, experiment more freely, and learn faster, which are prerequisites for agile inspect-and-adapt cycles',
        e: 'A team agreement to keep all retrospective discussions confidential',
        f: 'The absence of conflict in a high-performing agile team',
        mmr: 350,
        tags: ['Team Health']
    },
    {
        question: 'What is the Cone of Uncertainty in agile planning?',
        a: 'A risk management model that maps probability of project failure over time',
        b: 'A diagram showing that sprint velocity becomes less predictable at large team sizes',
        c: 'A model showing that estimates are highly uncertain at the start of a project and narrow progressively as development proceeds and more is learned — justifying iterative refinement over upfront planning',
        d: 'The observation that early estimates can be off by 4x or more in either direction; as the team learns through delivery, uncertainty reduces — supporting agile\'s emphasis on short iterations, feedback, and deferred commitment',
        e: 'A project management tool for calculating contingency reserves at each project phase',
        f: 'A technique for visualising team capacity uncertainty during sprint planning',
        mmr: 350,
        tags: ['Estimation']
    },
    {
        question: 'What is the difference between an impediment and a team dysfunction in Scrum?',
        a: 'They are the same thing — both should be removed by the Scrum Master immediately',
        b: 'Impediments are technical issues; dysfunctions are people problems',
        c: 'An impediment is an external blocker preventing the team from working effectively; a dysfunction is a systemic pattern in team behaviour (e.g. lack of trust, fear of conflict) that undermines effectiveness and requires coaching rather than removal',
        d: 'Impediments are immediate external blockers the Scrum Master removes; dysfunctions are deeper behavioural patterns (Lencioni\'s five dysfunctions) that require sustained coaching to address — both limit team performance but require different responses',
        e: 'Only impediments are the Scrum Master\'s responsibility; dysfunctions belong to HR',
        f: 'Dysfunctions are escalated to management; impediments are resolved in retrospectives',
        mmr: 350,
        tags: ['Scrum', 'Team Health']
    },
    {
        question: 'What is a cumulative flow diagram (CFD) and what can it reveal about a team\'s workflow?',
        a: 'A chart that shows the total number of bugs introduced and fixed over time',
        b: 'A capacity planning tool that forecasts sprint completion dates',
        c: 'A chart that shows the count of items in each workflow stage over time — the width of each band reveals WIP levels, and narrowing or widening bands identify bottlenecks, blockers, and flow efficiency problems',
        d: 'A visualisation of work items across workflow stages over time; a widening band in a stage indicates accumulation (a bottleneck); a flat or thin band shows smooth flow — used to diagnose where work gets stuck',
        e: 'A burndown chart variant that tracks cumulative story points completed over a release',
        f: 'A tool for comparing planned versus actual delivery dates across multiple sprints',
        mmr: 350,
        tags: ['Kanban']
    },
    {
        question: 'What is the difference between change failure rate and MTTR in DORA?',
        a: 'Change failure rate measures deployment errors; MTTR measures developer response time',
        b: 'They are both stability metrics but measure the same underlying phenomenon',
        c: 'Change failure rate is the percentage of deployments that cause a production incident; MTTR (mean time to restore) is how long it takes to recover from a failure — together they measure deployment risk and organisational resilience',
        d: 'Change failure rate tells you how often deployments break production; MTTR tells you how quickly you recover when they do — elite teams aim for <5% failure rate and <1 hour MTTR',
        e: 'MTTR only applies to infrastructure failures; change failure rate applies to application bugs',
        f: 'Change failure rate is tracked by security teams; MTTR is an SRE responsibility',
        mmr: 350,
        tags: ['DORA']
    },
    {
        question: 'What are the five dysfunctions of a team (Lencioni) and how do they affect agile delivery?',
        a: 'Technical debt, poor tooling, unclear requirements, slow feedback, and weak leadership',
        b: 'Communication failures, missed deadlines, scope creep, budget overruns, and low morale',
        c: 'Absence of trust, fear of conflict, lack of commitment, avoidance of accountability, and inattention to results — each dysfunction undermines the layer above it, making agile inspect-and-adapt cycles ineffective',
        d: 'Lencioni\'s pyramid: without trust, teams avoid conflict; without conflict, decisions lack buy-in (commitment); without commitment, accountability breaks down; without accountability, results suffer — agile teams need all five to self-organise effectively',
        e: 'Five anti-patterns specific to distributed teams that prevent effective remote collaboration',
        f: 'A model for diagnosing individual performance issues in agile teams',
        mmr: 350,
        tags: ['Team Health']
    },
    {
        question: 'What is the purpose of a Definition of Ready (DoR) and how does it differ from the Definition of Done?',
        a: 'DoR and DoD are the same concept applied at different points in the sprint',
        b: 'DoR is set by the Product Owner; DoD is set by the development team',
        c: 'The Definition of Ready defines the criteria a backlog item must meet before the team pulls it into a sprint (clear, estimated, testable); the Definition of Done defines what complete means for a delivered increment',
        d: 'DoR is an entry gate for sprint planning — ensuring items are understood and sized before commitment; DoD is an exit gate for delivery — ensuring quality criteria are met before calling something done',
        e: 'DoR applies to epics; DoD applies to user stories',
        f: 'DoR is optional in Scrum; DoD is mandatory',
        mmr: 350,
        tags: ['Scrum']
    },
    {
        question: 'What is T-shirt sizing as an estimation technique and when is it useful?',
        a: 'A velocity-based method for calculating sprint capacity based on team size',
        b: 'A technique for measuring developer performance relative to peers',
        c: 'A relative estimation approach using XS/S/M/L/XL labels to size backlog items quickly when story points feel too precise — useful for roadmap-level planning where rough relative sizing is more valuable than detailed estimation',
        d: 'A quick relative sizing technique for high-level backlog items where the goal is ordering and rough grouping rather than precision — reduces estimation overhead during early discovery or PI planning',
        e: 'A method used only in Kanban for sizing work items that cannot be broken into user stories',
        f: 'A technique where team size determines estimation accuracy for large backlog items',
        mmr: 350,
        tags: ['Estimation']
    }
];

export default agileCoachQuestions;
```

- [ ] **Step 4: Create `domain/src/agile_questions/enterprise_coach.ts`**

```typescript
const enterpriseCoachQuestions = [
    {
        question: 'What is SAFe (Scaled Agile Framework) and what problem does it address?',
        a: 'A competitor to Scrum designed to replace it at enterprise scale',
        b: 'A project management certification that extends PMP principles to agile delivery',
        c: 'A framework for applying lean and agile principles across large organisations with many teams — coordinating alignment, collaboration, and delivery at programme and portfolio level while preserving team-level agility',
        d: 'SAFe addresses the coordination problem when dozens of teams need to deliver a coherent product increment together — providing structures (ARTs, PI Planning, portfolio Kanbans) to align strategy and execution across the enterprise',
        e: 'A waterfall replacement that adds sprint ceremonies to traditional project phases',
        f: 'A government-mandated framework for agile procurement in large public sector contracts',
        mmr: 400,
        tags: ['Scaling']
    },
    {
        question: 'What is PI Planning in SAFe and why is it considered critical?',
        a: 'A quarterly performance review meeting for Agile Release Train engineers',
        b: 'A tool for aligning individual team sprint plans with portfolio-level OKRs',
        c: 'A two-day event where all teams on an Agile Release Train plan together, identifying cross-team dependencies, risks, and committing to a shared set of objectives for the next programme increment (8-12 weeks)',
        d: 'Face-to-face planning where every ART team comes together to align on goals, surface inter-team dependencies, negotiate commitments, and build a shared programme board — creating social contracts and reducing asynchronous coordination overhead for the quarter',
        e: 'A weekly alignment call that replaces Scrum of Scrums for large programmes',
        f: 'A portfolio budgeting session that allocates story points across value streams',
        mmr: 400,
        tags: ['Scaling']
    },
    {
        question: 'What is Conway\'s Law and how does it affect agile team design?',
        a: 'A law stating that agile teams must not exceed nine members to remain effective',
        b: 'A principle that software complexity grows proportionally with team size',
        c: 'The observation that organisations design systems that mirror their own communication structures — so team boundaries, reporting lines, and collaboration patterns are reflected in the architecture of the software they produce',
        d: 'Conway\'s Law predicts that if you want a particular software architecture, you must first design your team structure to mirror it — the "inverse Conway manoeuvre" deliberately shapes teams to produce the target architecture',
        e: 'A rule requiring agile teams to be co-located to avoid architectural fragmentation',
        f: 'A theorem stating that distributed teams always produce more coupled codebases than co-located teams',
        mmr: 400,
        tags: ['Scaling', 'Agile Principles']
    },
    {
        question: 'What is the difference between a feature team and a component team in large-scale agile?',
        a: 'Feature teams build UI; component teams build backend services',
        b: 'Feature teams are cross-functional; component teams are always siloed and should be eliminated',
        c: 'A feature team is cross-functional and can deliver end-to-end customer value independently; a component team owns a technical layer or shared service and delivers enabling work — feature teams reduce handoffs, component teams protect specialised assets',
        d: 'Feature teams own vertical slices of customer value (cross-stack, end-to-end); component teams own horizontal technical layers — feature teams reduce coordination cost for customer features but may duplicate skills; component teams optimise technical quality but create queues and handoffs',
        e: 'Feature teams only exist in SAFe; component teams only exist in LeSS',
        f: 'Component teams are always preferred because they produce higher-quality technical components',
        mmr: 400,
        tags: ['Scaling']
    },
    {
        question: 'What are OKRs and how do they connect portfolio strategy to team-level agile delivery?',
        a: 'Operational Key Results — a variant of KPIs used specifically in SAFe portfolio management',
        b: 'A performance review framework that replaces annual appraisals with quarterly goal-setting',
        c: 'Objectives and Key Results: a goal-setting framework where qualitative objectives define direction and measurable key results define success — used to align team backlogs with organisational strategy without prescribing how teams deliver',
        d: 'OKRs provide strategic intent (what matters and how we\'ll measure it) without dictating solutions — teams use them to evaluate backlog priorities, ensuring work creates measurable outcomes rather than just shipping output',
        e: 'A financial reporting tool used by CFOs to track agile programme ROI',
        f: 'A Scrum ceremony replacement that eliminates the need for sprint goals',
        mmr: 400,
        tags: ['Scaling', 'Agile Principles']
    },
    {
        question: 'What is the difference between LeSS and SAFe as large-scale agile frameworks?',
        a: 'LeSS is for software teams; SAFe is for hardware and embedded systems',
        b: 'SAFe and LeSS are identical frameworks with different marketing',
        c: 'LeSS (Large-Scale Scrum) scales Scrum with minimal additional structure — one product backlog, one Product Owner, multiple teams sharing sprint cadence; SAFe adds significantly more structure, roles, and ceremonies to coordinate at programme and portfolio level',
        d: 'LeSS takes a lean/minimalist approach — extend Scrum to multiple teams without adding layers; SAFe takes a prescriptive approach — adds ARTs, PIs, portfolio Kanbans, and more roles. LeSS requires more organisational change; SAFe is easier to adopt incrementally in large enterprises',
        e: 'LeSS requires co-located teams; SAFe is designed for fully distributed organisations',
        f: 'SAFe is open-source; LeSS requires an expensive enterprise licence',
        mmr: 400,
        tags: ['Scaling']
    },
    {
        question: 'What is an agile transformation anti-pattern and can you give examples?',
        a: 'A failed sprint that indicates the team needs more training',
        b: 'Any deviation from the Scrum Guide that must be corrected immediately',
        c: 'A recurring, counterproductive pattern in agile adoption that undermines the values and goals agile is meant to achieve — such as Scrum-but, cargo-cult agile, or treating agile as a delivery acceleration tool without changing culture',
        d: 'Common failure modes: "Scrum-but" (doing Scrum but skipping inconvenient parts), "dark Scrum" (using ceremonies to micromanage), "wagile" (waterfall phases with agile vocabulary), or adopting scaling frameworks as a top-down mandate without team-level agility as a foundation',
        e: 'A technical anti-pattern where test automation is skipped to increase sprint velocity',
        f: 'A pattern where teams adopt continuous deployment before completing agile training',
        mmr: 400,
        tags: ['Agile Principles']
    },
    {
        question: 'How do you measure team health in an agile context and what are the limitations of common metrics?',
        a: 'By tracking velocity week over week and flagging teams whose velocity drops',
        b: 'Using story point accuracy — teams that estimate correctly are healthier',
        c: 'Through a mix of qualitative (team surveys, retrospective sentiment, psychological safety assessments) and quantitative (cycle time, deployment frequency, defect rate) signals — velocity alone is a poor health indicator because teams can game it',
        d: 'Team health combines flow metrics (cycle time, WIP), quality signals (defect rate, escaped bugs), and human signals (survey data on safety, morale, clarity) — no single metric is reliable; velocity is particularly misleading because it measures output not outcomes',
        e: 'Only 360-degree peer reviews provide an accurate measure of agile team health',
        f: 'Team health is best measured by comparing sprint commitment accuracy to industry benchmarks',
        mmr: 400,
        tags: ['Team Health', 'DORA']
    },
    {
        question: 'What is the empirical process control model in Scrum and why does it matter?',
        a: 'A statistical model for forecasting sprint completion dates based on historical data',
        b: 'A management approach that uses defined processes to produce predictable outcomes',
        c: 'A model based on transparency, inspection, and adaptation — asserting that complex work cannot be fully planned upfront, so teams must make their work visible, inspect frequently, and adapt quickly based on what they learn',
        d: 'Scrum\'s theoretical foundation: complex product development is unpredictable, so instead of following a defined process, teams rely on empiricism — making work transparent, inspecting outcomes frequently, and adapting plan and process based on evidence',
        e: 'A compliance framework requiring teams to document every decision made during a sprint',
        f: 'A scientific approach to agile that requires all team decisions to be backed by A/B testing',
        mmr: 400,
        tags: ['Agile Principles', 'Scrum']
    },
    {
        question: 'What is the relationship between technical excellence and business agility, and what happens when teams neglect it?',
        a: 'Technical excellence is a separate concern that engineers manage independently of agile delivery',
        b: 'Business agility can be achieved without technical excellence if teams have good processes',
        c: 'Technical practices (TDD, CI/CD, refactoring, clean architecture) are the foundation that enables sustained delivery speed — teams that neglect them accumulate technical debt that progressively slows delivery and erodes the ability to respond to change',
        d: 'Agility at scale is only possible on a foundation of technical excellence — without it, teams trade short-term speed for long-term slowdown; XP practices (pair programming, TDD, continuous integration, simple design) are what make high deployment frequency and low change failure rate achievable',
        e: 'Technical excellence always conflicts with agile delivery speed and must be balanced quarterly',
        f: 'Technical debt is acceptable indefinitely as long as the team maintains a fast delivery pace',
        mmr: 400,
        tags: ['Agile Principles', 'Team Health']
    }
];

export default enterpriseCoachQuestions;
```

- [ ] **Step 5: Run domain tests to verify nothing broke**

```bash
cd domain && npx vitest run tests/questioner-factory.test.ts --reporter=verbose
```

Expected: 9 existing tests PASS (question files are data only — no new tests here)

- [ ] **Step 6: Commit**

```bash
git add domain/src/agile_questions/
git commit -m "feat: add 40 Agile & Team Practices questions across four tiers (QUIZ-012)"
```

---

## Task 2: Create `AgileQuestioner`, update factory and factory tests

**Files:**
- Create: `domain/src/agile-questioner.ts`
- Modify: `domain/src/questioner-factory.ts`
- Modify: `domain/tests/questioner-factory.test.ts`

- [ ] **Step 1: Add two failing factory tests**

In `domain/tests/questioner-factory.test.ts`, add the import at the top (after existing imports):

```typescript
import { AgileQuestioner } from '../src/agile-questioner.js';
```

Add these two tests inside the `describe` block (after the devops tests):

```typescript
    it('creates an AgileQuestioner for agile type', () => {
        const q = QuestionerFactory.create('agile');
        expect(q).toBeInstanceOf(AgileQuestioner);
    });

    it('agile questioner has totalQuestionsNeeded of 10', () => {
        const q = QuestionerFactory.create('agile');
        expect(q.totalQuestionsNeeded).toBe(10);
    });
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
cd domain && npx vitest run tests/questioner-factory.test.ts --reporter=verbose
```

Expected: FAIL — `Cannot find module '../src/agile-questioner.js'`

- [ ] **Step 3: Create `domain/src/agile-questioner.ts`**

```typescript
import { TieredQuestioner } from './tiered-questioner.js';
import teamMemberQuestions from './agile_questions/team_member.js';
import scrumMasterQuestions from './agile_questions/scrum_master.js';
import agileCoachQuestions from './agile_questions/agile_coach.js';
import enterpriseCoachQuestions from './agile_questions/enterprise_coach.js';

export class AgileQuestioner extends TieredQuestioner {
    constructor() {
        super(teamMemberQuestions, scrumMasterQuestions, agileCoachQuestions, enterpriseCoachQuestions, {
            easy:    'The category is Agile & Team Practices (Team Member)',
            medium:  'The category is Agile & Team Practices (Scrum Master)',
            hard:    'The category is Agile & Team Practices (Agile Coach)',
            extreme: 'The category is Agile & Team Practices (Enterprise Coach)'
        });
    }
}
```

- [ ] **Step 4: Update `domain/src/questioner-factory.ts`**

```typescript
import { IQuestioner } from './questioner-interface.js';
import { Questioner } from './questioner.js';
import { MBTIQuestioner } from './mbti-questioner.js';
import { SystemDesignQuestioner } from './system-design-questioner.js';
import { DevOpsQuestioner } from './devops-questioner.js';
import { AgileQuestioner } from './agile-questioner.js';

export type QuestionerType = string;

export class QuestionerFactory {
    static create(questionerType: QuestionerType): IQuestioner {
        if (questionerType === 'mbti') return new MBTIQuestioner();
        if (questionerType === 'system-design') return new SystemDesignQuestioner();
        if (questionerType === 'devops') return new DevOpsQuestioner();
        if (questionerType === 'agile') return new AgileQuestioner();
        return new Questioner();
    }
}
```

- [ ] **Step 5: Run all domain tests**

```bash
cd domain && npx vitest run tests/questioner-factory.test.ts --reporter=verbose
```

Expected: 11 tests PASS (9 existing + 2 new agile tests)

- [ ] **Step 6: Build domain**

```bash
cd domain && npm run build
```

Expected: exits 0, no TypeScript errors

- [ ] **Step 7: Commit**

```bash
git add domain/src/agile-questioner.ts domain/src/questioner-factory.ts domain/tests/questioner-factory.test.ts
git commit -m "feat: add AgileQuestioner and wire into QuestionerFactory (QUIZ-012)"
```

Also stage the built dist files if present:
```bash
git add server/src/domain/dist/ 2>/dev/null || true
git commit --amend --no-edit
```
