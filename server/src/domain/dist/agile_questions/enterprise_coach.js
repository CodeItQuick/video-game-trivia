"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
exports.default = enterpriseCoachQuestions;
