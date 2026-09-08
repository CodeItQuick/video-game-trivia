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
    },
    {
        question: 'Which logging question does the research base answer least well?',
        a: 'Where in the code to place a statement',
        b: 'What variables a statement should carry',
        c: 'Why to log at all, and whether the logging is any good',
        e: 'How to parse logs once they are collected',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Evidence Gaps'],
        explanation: 'A mapping study of the logging literature organises it as why, where, what and how well, and ' +
            'finds where and what have attracted most of the attention while why and how well are comparatively ' +
            'unstudied. That matters because the two neglected questions are the ones that decide whether the ' +
            'logging is worth its cost.'
    },
    {
        setup: 'Practitioners ask questions about logging that the research literature does not address.',
        question: 'What does that gap consist of?',
        a: 'Advanced statistical analysis of log data',
        b: 'Techniques for generating log statements automatically',
        c: 'Configuration, dependencies and handling log files in practice',
        e: 'Formal semantics for log severity levels',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Research Gap'],
        explanation: 'A review pairing 204 papers with more than twenty thousand practitioner questions found the ' +
            'majority of the research addressing log preprocessing and analysis, while several of the topics ' +
            'practitioners actually raise, including library configuration, infrastructure setup and handling the ' +
            'files themselves, are not covered by the literature at all.'
    },
    {
        setup: 'Engineers say observability is urgent and leadership treats it as discretionary.',
        question: 'How should you read that disagreement?',
        a: 'As a communication failure to be fixed with a better pitch',
        b: 'As evidence the engineers are overstating the need',
        c: 'As a documented pattern, reported by practitioners as a barrier in its own right',
        e: 'As a budgeting artefact with no operational consequence',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Organisation'],
        explanation: 'Interview studies of observability in distributed systems record exactly this discrepancy in ' +
            'perceived importance between management and developers, alongside a broader industrial finding that ' +
            'decision-makers do not treat monitoring as a key asset even where downtime tracks how well it is ' +
            'automated. It is a recurring condition rather than a local one.'
    },
    {
        question: 'What is the alternative to deciding observability configuration on professional intuition?',
        a: 'Adopting whatever the platform vendor recommends',
        b: 'Copying the configuration of a comparable service',
        c: 'Running experiments that inject faults and compare configurations',
        e: 'Deriving it formally from the service architecture',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Design Decisions'],
        explanation: 'Observability design decisions are typically made on intuition and are not supported by ' +
            'systematic methods. Work on this problem turns fault observability into a testable, quantifiable ' +
            'property by injecting faults while varying the observability configuration, which makes the design ' +
            'choice an experiment rather than an opinion.'
    },
    {
        question: 'Why should you be cautious about published claims for log analysis techniques?',
        a: 'They are usually evaluated on proprietary data',
        b: 'They rarely report runtime cost',
        c: 'They are rarely evaluated in an operational context resembling yours',
        e: 'They are usually superseded within a year',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Transfer'],
        explanation: 'A mapping study across machine learning, software engineering and systems venues found few ' +
            'studies addressing efficient persistence of log data and an open gap in evaluating log-analysis ' +
            'techniques in a DevOps context. A technique can be sound and still be untested in the conditions you ' +
            'would run it in.'
    },
    {
        question: 'Why does no single compression algorithm win on monitoring data?',
        a: 'Because monitoring data is effectively random',
        b: 'Because ingest rates differ too much between systems',
        c: 'Because the statistical shape varies per block, so per-block selection beats any fixed choice',
        e: 'Because lossless compression has reached its theoretical limit',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Adaptive Encoding'],
        explanation: 'Application monitoring data is far more repetitive than the finance and meteorology datasets ' +
            'compressors are usually benchmarked on, and that repetition is uneven. Choosing a compressor per block ' +
            'from its statistical profile came within a couple of percent of optimal, beating the best single ' +
            'algorithm at negligible overhead.'
    },
    {
        question: 'What bounds how often it is worth sampling a metric?',
        a: 'The resolution the dashboard renders at',
        b: 'The retention policy of the metrics store',
        c: 'The rate at which the underlying signal actually changes',
        e: 'The scrape interval the agent supports',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Sampling Rate'],
        explanation: 'Treating monitored signals as sampled time series lets sampling theory say when a collection ' +
            'interval is finer than the signal requires. Analysis of production datacenter measurement systems on ' +
            'that basis found large savings available, because much of what is collected carries no information ' +
            'the previous sample did not.'
    },
    {
        setup: 'A duplicate log message appears in five places and each one is inside copied code.',
        question: 'What does that pattern indicate?',
        a: 'A logging library that encourages duplication',
        b: 'A team convention to log at every layer',
        c: 'That log smells travel with code clones, including clones too small to detect',
        e: 'That the logging was added by automated tooling',
        mmr: 400,
        tags: ['Debuggability & Unknown Unknowns', 'Duplication'],
        explanation: 'A manual study of thousands of duplicate logging statements found 83 percent of the ' +
            'problematic instances inside cloned code, and 17 percent inside micro-clones that clone detectors miss ' +
            'entirely. Identical messages from five call sites make a log unreadable precisely when you are trying ' +
            'to work out which path ran.'
    },
    {
        question: 'What does span-level sampling buy over deciding per trace?',
        a: 'Lower runtime overhead in the agent',
        b: 'Simpler configuration for the operator',
        c: 'Most of the storage saving while keeping the faulty spans and the trace structure',
        e: 'The ability to sample without a central collector',
        mmr: 400,
        tags: ['Debuggability & Unknown Unknowns', 'Span Sampling'],
        explanation: 'Sampling at the span level while preserving trace structure cut stored volume by around 81 ' +
            'percent while retaining about 98 percent of faulty spans, outperforming trace-level methods and ' +
            'improving downstream root cause analysis. The unit of the decision, not the rate, is what was holding ' +
            'the trade-off in place.'
    },
    {
        setup: 'You introduce tracing and visualisation into a team with established debugging habits.',
        question: 'What happens to the practices they already had?',
        a: 'The old practices become obsolete',
        b: 'Debugging time is unchanged until the habits change',
        c: 'The existing practice measurably improves rather than being replaced',
        e: 'Adoption fails unless the old tooling is removed',
        mmr: 400,
        tags: ['Debuggability & Unknown Unknowns', 'Adoption'],
        explanation: 'An empirical study using a benchmark microservice system with replicated industrial faults ' +
            'found that current industrial debugging practice improves when proper tracing and visualisation are ' +
            'introduced. The finding is additive: the tools raise the ceiling on what existing practice achieves ' +
            'rather than substituting for it.'
    },
    {
        question: 'What follows from operators caring about aggregates rather than individual data points?',
        a: 'Individual points can be discarded at collection',
        b: 'Averages are sufficient for operational work',
        c: 'A store can trade small write-path losses for staying available',
        e: 'Percentiles cannot be computed reliably',
        mmr: 400,
        tags: ['Debuggability & Unknown Unknowns', 'Design Consequences'],
        explanation: 'One production monitoring store was designed on the observation that users emphasise ' +
            'aggregate analysis and that recent points matter far more than old ones, and it deliberately accepts ' +
            'dropping small amounts of data on the write path in order to remain available for reads and writes ' +
            'during failures. That is a trade a billing system could not make.'
    },
    {
        setup: 'A proposal cites a cloud quality metric to justify an objective.',
        question: 'What is worth checking about the metric itself?',
        a: 'Whether it is supported by your monitoring vendor',
        b: 'Whether it is used by comparable companies',
        c: 'Whether it has ever been empirically validated',
        e: 'Whether it can be computed in real time',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Metric Validity'],
        explanation: 'A systematic review of cloud service quality metrics catalogued 470 metric ' +
            'operationalizations from 84 studies and found only around ten percent had been empirically validated, ' +
            'with most addressing performance efficiency. A metric can be widely cited and still have no evidence ' +
            'that it measures what it claims.'
    },
    {
        question: 'Why should a published cloud performance comparison be read sceptically?',
        a: 'Vendors fund most of the studies',
        b: 'Cloud hardware changes too fast to compare',
        c: 'Few published studies follow established principles for reproducible measurement',
        e: 'Results are rarely reported with confidence intervals',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Reproducibility'],
        explanation: 'A systematic review of cloud performance work in top venues across six years assessed it ' +
            'against eight methodological principles for sound measurement and found few studies following them. ' +
            'The problem is not that the numbers are invented, it is that the conditions under which they hold are ' +
            'usually not recoverable.'
    },
    {
        question: 'What is the state of alert fatigue as something you could measure?',
        a: 'It has an agreed definition and a standard instrument',
        b: 'It is measured by acknowledgement latency in most tools',
        c: 'It is poorly operationalised, with reviews finding no consistent definition',
        e: 'It can only be measured by self-report',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Measurement'],
        explanation: 'A systematic review of systematic reviews found only one article giving an operational ' +
            'definition of alert fatigue, with most studies reporting alert quantity, override rate and acceptance ' +
            'rate instead. A recommended measure is a sustained fall in appropriate response rate against an ' +
            'established baseline, which almost nobody establishes first.'
    },
    {
        setup: 'You want evidence that alert volume degrades human response, in a setting close to on-call.',
        question: 'Where does the closest evidence come from?',
        a: 'Studies of software engineers on paging rotas',
        b: 'Studies of air traffic control',
        c: 'Security operations centres, and clinical decision support',
        e: 'No comparable setting has been studied',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Evidence Base'],
        explanation: 'Alert fatigue is documented as a cause of missed critical signals and analyst burnout in ' +
            'security operations centres, and is measured in detail in clinical decision support. A security ' +
            'operations centre is the closer analogue in alert economy. Neither is a software paging rota, and no ' +
            'study isolates paging volume for one.'
    },
    {
        setup: 'A proposal argues that a dashboard of individual engineer activity will raise delivery performance.',
        question: 'What does the evidence say?',
        a: 'It supports the proposal for co-located teams',
        b: 'It is silent, so the proposal is untestable',
        c: 'A meta-analysis found no performance benefit and an association with higher stress',
        e: 'It supports the proposal only where metrics are self-selected',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Monitoring People'],
        explanation: 'A meta-analysis of 94 samples and over 23,000 workers found no evidence that electronic ' +
            'performance monitoring improves performance, and found it associated with increased stress regardless ' +
            'of how it was done. Monitoring that is transparent and less invasive produced better attitudes. This ' +
            'is about monitoring people, and it says nothing about monitoring a service.'
    },
    {
        question: 'What does a postmortem teach you about reliability that a trace cannot?',
        a: 'The precise sequence of the failure',
        b: 'The cost of the outage to the business',
        c: 'What the people involved could see, decide and do at the time',
        e: 'Which component was ultimately at fault',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Human Factors'],
        explanation: 'A qualitative analysis of 89 failures across 70 incident reports found that what is learned ' +
            'about the role of people, as designers, operators and responders, forms a substantial part of what is ' +
            'learned about a system\'s reliability. The system includes the people operating it, and only the ' +
            'written review records that half.'
    },
    {
        setup: 'A senior engineer justifies a practice by saying it has always worked on their teams.',
        question: 'What is the specific weakness in that reasoning?',
        a: 'Individual experience is always unreliable',
        b: 'The practice may have been superseded by tooling',
        c: 'Effects that hold in one project often vanish in the next release',
        e: 'They are likely misremembering the outcome',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Belief Formation'],
        explanation: 'Checking ten widely held developer beliefs across more than 300,000 changes found most ' +
            'supported only sporadically: a large effect appears in one project or release and disappears in the ' +
            'next. That is why a belief formed on prior work is genuinely evidence about that work, and genuinely ' +
            'weak evidence about the current one.'
    }
];
exports.default = principalSreQuestions;
