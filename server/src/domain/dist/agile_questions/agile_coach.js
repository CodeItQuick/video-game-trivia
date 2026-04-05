"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
exports.default = agileCoachQuestions;
