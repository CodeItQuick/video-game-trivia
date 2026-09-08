"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalSreQuestions = [
    {
        question: 'What does it mean to say observability is a property of the system, not of the tooling?',
        a: 'Tools do not matter',
        b: 'Only open-source tools qualify',
        c: 'It is how much you can infer about internal state from output, which the code decides',
        e: 'It is measured by dashboard count',
        mmr: 400,
        tags: ['Debuggability & Unknown Unknowns', 'Concepts'],
        explanation: 'The term comes from control theory: a system is observable when its internal state can be ' +
            'determined from its outputs. Buying a platform does not make an uninstrumented service observable, ' +
            'because the outputs do not carry the state. Tools decide what you can do with the signal that exists.'
    },
    {
        setup: 'A team proposes a 99.99% availability objective for an internal service.',
        question: 'What is the first thing to establish?',
        a: 'Whether the platform can measure it',
        b: 'Whether competitors offer it',
        c: 'What a lower number would actually cost anyone, and whether dependencies can support it',
        e: 'How many nines the database offers',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Objective Setting'],
        explanation: 'Four nines is 52 minutes a year and a large step up in architecture and on-call load, so it has ' +
            'to be justified by harm avoided rather than chosen as an aspiration. It is also capped by what you ' +
            'depend on: an objective above your dependencies\' is a promise you cannot keep without isolating them.'
    },
    {
        question: 'Why can adding a health check make an outage worse?',
        a: 'It consumes bandwidth',
        b: 'It cannot be authenticated',
        c: 'A dependency check can mark every healthy instance unhealthy at once',
        e: 'It duplicates the metrics endpoint',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Health Checks'],
        explanation: 'If readiness depends on a shared backend, a blip in that backend fails the check everywhere ' +
            'simultaneously and the load balancer removes the entire fleet, converting degradation into a total ' +
            'outage. Health checks should test the instance, and degradation should be handled by serving reduced ' +
            'function rather than by disappearing.'
    },
    {
        setup: 'Your telemetry bill is now a material fraction of infrastructure spend.',
        question: 'What is the disciplined way to cut it?',
        a: 'Halve retention everywhere',
        b: 'Sample everything uniformly',
        c: 'Find what nobody queries, and cut by signal and by question rather than across the board',
        e: 'Move to a cheaper vendor',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Telemetry Spend'],
        explanation: 'Telemetry value is wildly uneven — a few series answer most questions and a long tail answers ' +
            'none — so usage data tells you where to cut without losing anything. Uniform reductions take the same ' +
            'proportion from the signals you depend on during an incident, which is where the cost of being wrong is ' +
            'highest.'
    },
    {
        question: 'What failure does chaos engineering address that testing does not?',
        a: 'Bugs in business logic',
        b: 'Slow queries',
        c: 'Assumptions about how the system behaves when a dependency degrades, which tests encode rather than check',
        e: 'Regressions between releases',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Chaos Engineering'],
        explanation: 'Tests verify the behaviour you designed, using mocks that behave as you believe dependencies ' +
            'behave. The interesting failures live in that belief — the timeout nobody set, the retry that ' +
            'amplifies, the fallback that was never exercised. Injecting real latency and failure is how the belief ' +
            'gets tested.'
    },
    {
        setup: 'An incident review produces fifteen action items and three are done a year later.',
        question: 'What does that tell you?',
        a: 'The incident was not serious',
        b: 'The team is under-resourced',
        c: 'The review is producing a wish list rather than prioritised, owned work',
        e: 'Action items should not be tracked',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Action Items'],
        explanation: 'Fifteen unowned items is a way of feeling thorough without changing anything, and the pattern ' +
            'quietly teaches everyone that reviews are theatre. Two or three items with an owner and a date beat ' +
            'fifteen without, and the completion rate is itself a metric worth watching.'
    },
    {
        question: 'When is a dashboard the wrong artefact for an operational concern?',
        a: 'When the data is high cardinality',
        b: 'When more than one team is involved',
        c: 'When the condition is known and actionable, in which case it should page or self-heal',
        e: 'When the metric is a histogram',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Dashboards'],
        explanation: 'A dashboard requires a human to be looking, so relying on one for a known, harmful, actionable ' +
            'condition means detection depends on attention. If you know the condition and the response, automate the ' +
            'response or page. Dashboards are for the questions you have not framed yet.'
    },
    {
        setup: 'A service emits a trace span per database call and traces now cost more than the database.',
        question: 'What is the structural answer?',
        a: 'Stop tracing the database',
        b: 'Reduce the retention to one day',
        c: 'Sample by trace with the interesting ones kept, and aggregate the routine calls into metrics',
        e: 'Merge the spans into one',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Trace Cost'],
        explanation: 'Most spans describe requests that were fine and will never be read, so keeping every one buys ' +
            'little; keeping every error and slow trace plus a sample of the rest keeps the diagnostic value. The ' +
            'routine volume is better represented as a latency histogram, which costs a fraction and answers the ' +
            'aggregate question better.'
    },
    {
        question: 'What is the danger in an SLO that is always comfortably met?',
        a: 'It wastes measurement effort',
        b: 'Customers will demand more',
        c: 'It exerts no pressure, so it neither guides trade-offs nor detects erosion',
        e: 'It cannot be renegotiated',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Budget Slack'],
        explanation: 'An objective that never binds is a number on a page: it authorises nothing, blocks nothing, and ' +
            'lets reliability drift a long way before it notices. The useful setting is close enough to real ' +
            'performance that spending the budget is a decision someone makes deliberately. Consistently untouched ' +
            'budget also suggests over-investment.'
    },
    {
        setup: 'Two teams disagree on whether an incident counts against the SLO.',
        question: 'What does the disagreement usually reveal?',
        a: 'One team is wrong about the data',
        b: 'The measurement window is too short',
        c: 'The SLI was never defined precisely enough to settle the question',
        e: 'The objective is too strict',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Organisation'],
        explanation: 'Arguments about whether something counts are almost always arguments about definitions that ' +
            'were left implicit: which requests are in scope, whose clock, what a failure is, whether a health check ' +
            'counts as traffic. Settling it in the definition is the durable fix, and doing so during an incident is ' +
            'too late.'
    }
];
exports.default = principalSreQuestions;
