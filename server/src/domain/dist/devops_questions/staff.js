"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffQuestions = [
    {
        setup: 'Cloud spend is up sixty percent and no team can say which of their services caused it.',
        question: 'What discipline addresses that?',
        a: 'Capacity planning',
        b: 'Budget freezing',
        c: 'Cost accountability',
        d: 'Vendor negotiation',
        e: 'Instance rightsizing',
        f: 'Spend forecasting',
        mmr: 400,
        tags: ['Cost', 'DevOps Culture'],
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
        d: 'CPU is reserved',
        e: 'Memory is shared',
        f: 'CPU is burstable',
        mmr: 400,
        tags: ['Kubernetes', 'Reliability'],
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
        d: 'Capacity testing',
        e: 'Penetration testing',
        f: 'Runbook review',
        mmr: 400,
        tags: ['Reliability', 'SRE'],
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
        d: 'Replicas pending',
        e: 'Image missing',
        f: 'Quota exceeded',
        mmr: 400,
        tags: ['Kubernetes', 'Reliability'],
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
        d: 'Branch per release',
        e: 'Branch per environment',
        f: 'Mixed approaches',
        mmr: 400,
        tags: ['CI/CD', 'Delivery'],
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
        d: 'A nightly audit',
        e: 'A written policy',
        f: 'A namespace quota',
        mmr: 400,
        tags: ['Kubernetes', 'Network Security'],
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
        d: 'Better tooling',
        e: 'Fewer meetings',
        f: 'More headcount',
        mmr: 400,
        tags: ['DevOps Culture', 'Delivery'],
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
        d: 'Longer retention',
        e: 'Tighter thresholds',
        f: 'More log volume',
        mmr: 400,
        tags: ['Observability', 'Reliability'],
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
        d: 'SLI and SLO',
        e: 'MTTD and MTTR',
        f: 'RPO and SLA',
        mmr: 400,
        tags: ['Reliability', 'SRE'],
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
        d: 'How many brokers',
        e: 'What throughput',
        f: 'Which client library',
        mmr: 400,
        tags: ['Cost', 'Reliability'],
        explanation: 'The licence saving is the visible half. The other half is upgrades, capacity planning, backups and ' +
            'somebody carrying a pager for it, and that cost lands on people rather than on the invoice, which is why it ' +
            'is easy to leave out of the comparison. The technical questions all matter and none of them changes whether ' +
            'the saving is real.'
    }
];
exports.default = staffQuestions;
