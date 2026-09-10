"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffQuestions = [
    {
        setup: 'Cloud spend is up sixty percent and no team can say which of their services caused it.',
        question: 'What discipline addresses that?',
        a: 'Capacity planning',
        b: 'Budget freezing',
        c: 'Cost accountability',
        e: 'Instance rightsizing',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Cost'],
        explanation: 'The gap here is not that the bill is large, it is that nobody can attribute it. Joining engineering, ' +
            'finance and business so that spend is visible per service and owned by the team creating it is what turns a ' +
            'number into a decision. Rightsizing and negotiation reduce this month\'s figure and leave the same blindness ' +
            'in place for next quarter.'
    },
    {
        setup: 'One pod is repeatedly killed for memory while a neighbour under CPU pressure merely runs slowly.',
        question: 'Why do the outcomes differ?',
        a: 'Memory is cheaper',
        b: 'CPU has priority',
        c: 'Memory cannot throttle',
        e: 'Memory is shared',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Kubernetes'],
        explanation: 'CPU is a compressible resource: exceed the limit and the process is slowed, which degrades and does ' +
            'not kill. Memory already allocated cannot be taken back, so exceeding the limit leaves the kernel one option. ' +
            'That asymmetry is why a memory limit is a much sharper decision than a CPU limit, and why setting them from ' +
            'the same instinct produces surprises.'
    },
    {
        setup: 'Your failover has never been exercised outside a planning document.',
        question: 'What discipline would change that?',
        a: 'Load testing',
        b: 'Disaster planning',
        c: 'Failure injection',
        e: 'Penetration testing',
        mmr: 400,
        tags: ['Release & Change Control', 'Reliability'],
        explanation: 'Injecting failure under controlled conditions turns an assumption into an observation, and it is the ' +
            'only entry here that tests whether the failover actually works. Load and capacity testing answer how much ' +
            'traffic the healthy system takes. Reviewing the runbook checks that the document is coherent, which is ' +
            'valuable and is not evidence that the mechanism it describes functions.'
    },
    {
        setup: 'A node drain has hung for an hour and your disruption budget requires every replica to stay available.',
        question: 'Why does the drain never finish?',
        a: 'Node unreachable',
        b: 'Scheduler idle',
        c: 'Eviction blocked',
        e: 'Image missing',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Kubernetes'],
        explanation: 'A budget demanding that all replicas remain available leaves no room to evict even one, so the drain ' +
            'waits for a condition that cannot arrive. The budget is doing exactly what it was configured to do. This is ' +
            'the common shape of a safety control set to its strictest value: it does not fail loudly, it blocks quietly ' +
            'and looks like something else is broken.'
    },
    {
        setup: 'A team proposes long-lived feature branches so that mainline always stays releasable.',
        question: 'What does the evidence favour?',
        a: 'Longer branches',
        b: 'Branch per team',
        c: 'Developing on mainline',
        e: 'Branch per environment',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Branching'],
        explanation: 'Developing on mainline, using feature toggles or branch by abstraction for larger changes, suits ' +
            'continuous delivery better than branch-by-feature workflows. The cost of the alternative is measurable: merge ' +
            'conflicts are frequent, the code involved in them is substantially more defect-prone, and branch isolation ' +
            'time is the factor practitioners most associate with conflicts. Longer branches buy calm now and defects later.'
    },
    {
        setup: 'No privileged container may ever be admitted cluster-wide, and you cannot trust every team to comply.',
        question: 'What enforces that?',
        a: 'A linting step',
        b: 'A code review',
        c: 'An admission controller',
        e: 'A written policy',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Policy'],
        explanation: 'An admission controller intercepts the API request and rejects the object before it is ever stored, ' +
            'which is the only option here that makes the state impossible rather than detectable. Linting and review ' +
            'depend on the path everyone is supposed to use. Auditing finds the privileged container after it has been ' +
            'running, and the requirement was that it never runs.'
    },
    {
        setup: 'Product teams keep filing tickets asking your platform team to deploy for them.',
        question: 'What does self-service buy them?',
        a: 'Lower cost',
        b: 'Faster tickets',
        c: 'Autonomy',
        e: 'Fewer meetings',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Platform Engineering'],
        explanation: 'Building paths teams can walk themselves removes your queue from their critical path, and the gain is ' +
            'larger than the time saved. In software teams autonomy increases psychological safety, and psychological ' +
            'safety has a positive effect on both team reflexivity and team performance. Answering the tickets faster ' +
            'optimises the queue and leaves the dependency, which is the thing costing them.'
    },
    {
        setup: 'Every incident this year had a cause nobody had written an alert for.',
        question: 'How should you instrument?',
        a: 'More alerts',
        b: 'More dashboards',
        c: 'High-cardinality telemetry',
        e: 'Tighter thresholds',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Reliability'],
        explanation: 'Every alert encodes a failure somebody predicted, and by definition none of this year\'s incidents ' +
            'was in that set. Capturing rich, high-cardinality telemetry lets you ask a question you had not thought of ' +
            'when the next unfamiliar failure arrives. Writing an alert per past incident is the reflex and it prepares ' +
            'you precisely for the failures that already happened.'
    },
    {
        setup: 'The business says four hours down is survivable but losing a day of orders is not.',
        question: 'Which two numbers are those?',
        a: 'SLO and SLA',
        b: 'MTTR and MTBF',
        c: 'RTO and RPO',
        e: 'MTTD and MTTR',
        mmr: 400,
        tags: ['Release & Change Control', 'Reliability'],
        explanation: 'Four hours is how long recovery may take, the recovery time objective. A day of orders is how much ' +
            'data you may lose, the recovery point objective. They are independent: a system can restore in minutes and ' +
            'still lose a day of writes, or lose nothing and take a week to come back. Backup frequency sets one and ' +
            'failover design sets the other.'
    },
    {
        setup: 'A team proposes self-hosting a message broker to halve the managed-service bill.',
        question: 'What should you ask first?',
        a: 'Which version',
        b: 'Which cloud',
        c: 'Who operates it',
        e: 'What throughput',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Cost'],
        explanation: 'The licence saving is the visible half. The other half is upgrades, capacity planning, backups and ' +
            'somebody carrying a pager for it, and that cost lands on people rather than on the invoice, which is why it ' +
            'is easy to leave out of the comparison. The technical questions all matter and none of them changes whether ' +
            'the saving is real.'
    }
];
exports.default = staffQuestions;
