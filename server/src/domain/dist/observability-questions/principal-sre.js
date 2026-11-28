"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalSreQuestions = [
    {
        setup: 'Observability is often called a property of the system, not of the tooling.',
        question: 'What does that claim actually mean?',
        a: 'Tools do not matter to it in any way',
        b: 'Only open-source tooling qualifies a system as observable',
        c: 'It is what you can infer about internal state from output',
        e: 'It is measured by the number of dashboards built',
        mmr: 400,
        tags: ['Debuggability & Unknown Unknowns', 'Concepts'],
        explanation: 'The term comes from control theory: a system is observable when its internal state can be ' +
            'determined from its outputs. Buying a platform does not make an uninstrumented service observable, ' +
            'because the outputs do not carry the state. Tools decide what you can do with the signal that exists.'
    },
    {
        setup: 'A team proposes a 99.99% availability objective for an internal service.',
        question: 'What is the first thing to establish?',
        a: 'Whether the observability platform can even measure it accurately',
        b: 'Whether comparable competitors are offering the same number',
        c: 'What a lower number would cost, and whether dependencies allow it',
        e: 'How many nines the underlying database itself already offers',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Objective Setting'],
        explanation: 'Four nines is 52 minutes a year and a large step up in architecture and on-call load, so it has ' +
            'to be justified by harm avoided rather than chosen as an aspiration. It is also capped by what you ' +
            'depend on: an objective above your dependencies\' is a promise you cannot keep without isolating them.'
    },
    {
        question: 'Why can adding a health check make an outage worse?',
        a: 'It consumes bandwidth that the service itself actually needs',
        b: 'It cannot be authenticated the way other endpoints are',
        c: 'A dependency check can mark every healthy instance unhealthy at once',
        e: 'It duplicates what the metrics endpoint is already reporting',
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
        a: 'Halve the retention window on every signal you keep',
        b: 'Sample everything uniformly at one single fixed rate',
        c: 'Find what nobody queries, and cut by signal rather than uniformly',
        e: 'Move the whole telemetry pipeline to a cheaper vendor',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Telemetry Spend'],
        explanation: 'Telemetry value is wildly uneven. A few series answer most questions and a long tail answers ' +
            'none, so usage data tells you where to cut without losing anything. Uniform reductions take the same ' +
            'proportion from the signals you depend on during an incident, which is where the cost of being wrong is ' +
            'highest.'
    },
    {
        question: 'What failure does chaos engineering address that testing does not?',
        a: 'Bugs in the business logic of the service itself',
        b: 'Slow queries running against the primary datastore behind it',
        c: 'Assumptions about a degrading dependency, which tests encode rather than check',
        e: 'Regressions introduced between one release and the next one',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Chaos Engineering'],
        explanation: 'Tests verify the behaviour you designed, using mocks that behave as you believe dependencies ' +
            'behave. The interesting failures live in that belief: the timeout nobody set, the retry that ' +
            'amplifies, the fallback that was never exercised. Injecting real latency and failure is how the belief ' +
            'gets tested.'
    },
    {
        setup: 'An incident review produces fifteen action items and three are done a year later.',
        question: 'What does that tell you?',
        a: 'The incident was not serious enough to warrant them',
        b: 'The team is under-resourced for the follow-up work',
        c: 'The review produces a wish list rather than owned, prioritised work',
        e: 'Action items should not be tracked after a review',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Action Items'],
        explanation: 'Fifteen unowned items is a way of feeling thorough without changing anything, and the pattern ' +
            'quietly teaches everyone that reviews are theatre. Two or three items with an owner and a date beat ' +
            'fifteen without, and the completion rate is itself a metric worth watching.'
    },
    {
        question: 'When is a dashboard the wrong artefact for a concern?',
        a: 'When the data behind it is high cardinality',
        b: 'When more than one team is involved in responding',
        c: 'When the condition is known and actionable, so it should page',
        e: 'When the metric behind it is a histogram',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Dashboards'],
        explanation: 'A dashboard requires a human to be looking, so relying on one for a known, harmful, actionable ' +
            'condition means detection depends on attention. If you know the condition and the response, automate the ' +
            'response or page. Dashboards are for the questions you have not framed yet.'
    },
    {
        setup: 'A service emits a trace span per database call and traces now cost more than the database.',
        question: 'What is the structural answer?',
        a: 'Stop tracing calls made to the database altogether',
        b: 'Reduce the trace retention window down to one day',
        c: 'Keep the interesting traces, and aggregate the routine calls into metrics',
        e: 'Merge all of the database spans into a single span',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Trace Cost'],
        explanation: 'Most spans describe requests that were fine and will never be read, so keeping every one buys ' +
            'little; keeping every error and slow trace plus a sample of the rest keeps the diagnostic value. The ' +
            'routine volume is better represented as a latency histogram, which costs a fraction and answers the ' +
            'aggregate question better.'
    },
    {
        question: 'What is the danger in an always comfortably met SLO?',
        a: 'It wastes the effort spent measuring it at all',
        b: 'Customers will notice and demand a tighter number',
        c: 'It exerts no pressure, so it guides nothing and detects nothing',
        e: 'It cannot be renegotiated once it has been published',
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
        a: 'One of the two teams is wrong about the data',
        b: 'The measurement window is too short to settle it',
        c: 'The SLI was never defined precisely enough to settle the question',
        e: 'The objective is too strict for the service involved',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Organisation'],
        explanation: 'Arguments about whether something counts are almost always arguments about definitions that ' +
            'were left implicit: which requests are in scope, whose clock, what a failure is, whether a health check ' +
            'counts as traffic. Settling it in the definition is the durable fix, and doing so during an incident is ' +
            'too late.'
    },
    {
        question: 'Which logging question does the research base answer least well?',
        a: 'Where in the code to place a logging statement',
        b: 'What variables a logging statement ought to carry with it',
        c: 'Why to log at all, and whether the logging is any good',
        e: 'How to parse the logs once they have been collected',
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
        a: 'Advanced statistical analysis of the collected log data',
        b: 'Techniques for generating log statements automatically from code',
        c: 'Configuration, dependencies and handling log files in practice',
        e: 'Formal semantics for what each severity level means',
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
        b: 'As evidence that the engineers are overstating the need',
        c: 'As a documented pattern, reported by practitioners as a real barrier',
        e: 'As a budgeting artefact with no real operational consequence',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Organisation'],
        explanation: 'Interview studies of observability in distributed systems record exactly this discrepancy in ' +
            'perceived importance between management and developers, alongside a broader industrial finding that ' +
            'decision-makers do not treat monitoring as a key asset even where downtime tracks how well it is ' +
            'automated. It is a recurring condition rather than a local one.'
    },
    {
        question: 'What replaces professional intuition in observability configuration?',
        a: 'Adopting whatever the observability platform vendor recommends',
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
        question: 'Why be cautious about published log analysis claims?',
        a: 'They are usually evaluated on proprietary data',
        b: 'They rarely report the runtime cost of the technique',
        c: 'They are rarely evaluated in an operational context resembling yours',
        e: 'They are usually superseded within a year or two',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Transfer'],
        explanation: 'A mapping study across machine learning, software engineering and systems venues found few ' +
            'studies addressing efficient persistence of log data and an open gap in evaluating log-analysis ' +
            'techniques in a DevOps context. A technique can be sound and still be untested in the conditions you ' +
            'would run it in.'
    },
    {
        question: 'Why does no single compression algorithm win on monitoring data?',
        a: 'Because monitoring data is effectively random at the byte level',
        b: 'Because ingest rates differ too much between monitoring systems',
        c: 'Because the shape varies per block, so per-block selection wins',
        e: 'Because lossless compression has already reached its theoretical limit',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Adaptive Encoding'],
        explanation: 'Application monitoring data is far more repetitive than the finance and meteorology datasets ' +
            'compressors are usually benchmarked on, and that repetition is uneven. Choosing a compressor per block ' +
            'from its statistical profile came within a couple of percent of optimal, beating the best single ' +
            'algorithm at negligible overhead.'
    },
    {
        question: 'What bounds how often it is worth sampling a metric?',
        a: 'The resolution the dashboard is able to render at',
        b: 'The retention policy of the metrics store',
        c: 'The rate at which the underlying signal actually changes',
        e: 'The shortest scrape interval the collection agent supports',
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
        a: 'A logging library that quietly encourages this duplication',
        b: 'A team convention to log at every layer',
        c: 'That log smells travel with clones, including undetectably small ones',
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
        a: 'Lower runtime overhead inside the tracing agent itself',
        b: 'Simpler configuration for the operator to have to reason about',
        c: 'Most of the saving while keeping faulty spans and trace structure',
        e: 'The ability to sample without running a central collector',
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
        a: 'The old debugging practices become obsolete straight away',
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
        question: 'What follows from operators caring about aggregates, not points?',
        a: 'Individual points can be discarded at collection time',
        b: 'Averages are sufficient for almost all operational work',
        c: 'A store can trade small write-path losses for staying available',
        e: 'Percentiles cannot be computed reliably from the stored data',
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
        question: 'How well can alert fatigue actually be measured?',
        a: 'It has an agreed definition and a standard instrument',
        b: 'It is measured by acknowledgement latency in most tools',
        c: 'It is poorly operationalised, with reviews finding no consistent definition',
        e: 'It can only be measured by asking people directly',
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
        b: 'Studies of air traffic control and similar rooms',
        c: 'Security operations centres, and clinical decision support',
        e: 'No comparable setting has ever been studied properly',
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
        a: 'It supports the proposal for co-located teams at least',
        b: 'It is silent, so the proposal is untestable',
        c: 'A meta-analysis found no performance benefit and higher stress',
        e: 'It supports the proposal only where metrics are self-selected',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Monitoring People'],
        explanation: 'A meta-analysis of 94 samples and over 23,000 workers found no evidence that electronic ' +
            'performance monitoring improves performance, and found it associated with increased stress regardless ' +
            'of how it was done. Monitoring that is transparent and less invasive produced better attitudes. This ' +
            'is about monitoring people, and it says nothing about monitoring a service.'
    },
    {
        question: 'What does a postmortem teach that a trace cannot?',
        a: 'The precise sequence in which the whole failure unfolded',
        b: 'The cost of the outage to the business',
        c: 'What the people involved could see and decide at the time',
        e: 'Which component was ultimately at fault for the outage',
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
        a: 'Individual experience is always unreliable as evidence',
        b: 'The practice may have been superseded by tooling',
        c: 'Effects holding in one project often vanish in the next',
        e: 'They are probably misremembering how it actually turned out',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Belief Formation'],
        explanation: 'Checking ten widely held developer beliefs across more than 300,000 changes found most ' +
            'supported only sporadically: a large effect appears in one project or release and disappears in the ' +
            'next. That is why a belief formed on prior work is genuinely evidence about that work, and genuinely ' +
            'weak evidence about the current one.'
    },
    {
        setup: 'A platform team wants to treat log output as a stable contract for downstream tools.',
        question: 'What makes that hard to hold?',
        a: 'Log volume grows faster than the tools can consume',
        b: 'Log levels are configured differently per environment',
        c: 'Statements are edited freely, often within days',
        e: 'Structured formats vary between the logging libraries',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Contracts'],
        explanation: 'Between a fifth and nearly half of logging statements change over their lifetime, with a median ' +
            'of days between writing one and first editing it. Nobody treats a log line as an interface while ' +
            'editing it, which is what makes a contract built on the text a contract with no counterparty.'
    },
    {
        question: 'What makes log output safe to depend on?',
        a: 'A review step covering every change to logging code',
        b: 'A schema validated at build time for each service',
        c: 'A stable event identifier the code commits to keeping',
        e: 'A freeze on log wording for released service versions',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Stability'],
        explanation: 'Research on log stability recommends that tool authors choose deliberately which statements to ' +
            'depend on, because the text is edited without consulting them. An identifier the emitting code promises ' +
            'to preserve is a contract. Prose that happens to be stable today is a coincidence.'
    },
    {
        setup: 'A model predicts where a logging statement belongs with high accuracy.',
        question: 'What does that accuracy actually demonstrate?',
        a: 'That logging placement can be safely automated now',
        b: 'That existing placement is close to optimal already',
        c: 'That a shared convention exists without being written',
        e: 'That log placement follows from the control flow',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Conventions'],
        explanation: 'Models trained on two large industrial systems predicted log placement with up to 90 percent ' +
            'F-score, and the developers involved reported no shared guideline. Regularity shows a tacit convention ' +
            'exists. It says nothing about whether the convention puts the statements in the right places.'
    },
    {
        setup: 'You want to cap logging cost without deciding which levels to disable.',
        question: 'What mechanism does that?',
        a: 'Sampling every statement at a fixed percentage',
        b: 'Rotating files more aggressively at the host',
        c: 'A volume budget per interval, filtered against',
        e: 'Compressing at the agent before shipping anything',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Budgets'],
        explanation: 'A cost-aware logging mechanism takes a maximum volume per interval and makes the decision to ' +
            'log against it in two phases, discarding the clearly irrelevant and caching the useful within budget. ' +
            'Evaluated on a Microsoft service, it controlled overhead while preserving effectiveness.'
    },
    {
        setup: 'Your organisation collects every signal it can in case it is needed later.',
        question: 'What is the measured alternative?',
        a: 'Sampling everything uniformly at a lower rate',
        b: 'Tiering older data into cheaper cold storage',
        c: 'Collecting by health and locality, in real time',
        e: 'Aggregating at the agent before it leaves the host',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Selective Collection'],
        explanation: 'Collecting indiscriminately is documented as a real practice driven by fear of missing out. A ' +
            'system that collects selectively, by which component is unhealthy and at what granularity, cut log ' +
            'volume by as much as 95 percent while preserving quality for downstream diagnosis tasks.'
    },
    {
        setup: 'Your team assumes everyone else runs better monitoring than they do.',
        question: 'What does the survey evidence say?',
        a: 'The assumption is broadly correct across the industry',
        b: 'It is correct for large organisations specifically',
        c: 'Crude tooling is the industrial norm, not the exception',
        e: 'It is unmeasured, since firms do not disclose this',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Practice'],
        explanation: 'A survey across more than 70 organisations found industrial monitoring commonly done with ' +
            'crude technology despite a capable market, with the required investment given as the reason, and ' +
            'incidents commonly discovered by clients rather than owners. The gap between available and running is ' +
            'the normal condition.'
    },
    {
        setup: 'A sampler decides what to keep before anything has looked at it.',
        question: 'What is wrong with that ordering?',
        a: 'It requires buffering that most collection agents cannot do',
        b: 'It biases the sample toward longer running requests',
        c: 'A record is judged before its value is known',
        e: 'It makes the sampling rate impossible to guarantee',
        mmr: 400,
        tags: ['Debuggability & Unknown Unknowns', 'Sampling Order'],
        explanation: 'Sample-before-analysis is the prevailing paradigm and it discards data before its diagnostic ' +
            'value is known. Running a lightweight anomaly detection and root cause pass over the full stream ' +
            'first, and sampling after, retained far more of the critical material at the same nominal rate.'
    },
    {
        setup: 'You want every request represented in the trace store at a fraction of the cost.',
        question: 'What structural move makes that possible?',
        a: 'Storing the spans without any parent relationships between them',
        b: 'Keeping one representative trace for each separate endpoint',
        c: 'Separating shared patterns from varying parameters',
        e: 'Deferring the writes until the whole request has completed',
        mmr: 400,
        tags: ['Debuggability & Unknown Unknowns', 'Trace Volume'],
        explanation: 'Parsing traces into common patterns and variable parameters, then aggregating the patterns and ' +
            'filtering the parameters, captured every request while cutting trace storage to roughly three percent ' +
            'and network overhead to about four. The keep-or-discard framing is what made the trade-off look forced.'
    },
    {
        question: 'What property of a sampled set do samplers ignore?',
        a: 'How recent the retained traces are on average',
        b: 'How evenly they are spread across the services',
        c: 'Whether the set as a whole is balanced and comprehensive',
        e: 'How large the resulting set is in stored bytes',
        mmr: 400,
        tags: ['Debuggability & Unknown Unknowns', 'Sample Quality'],
        explanation: 'Tail-based samplers evaluate traces individually, which leaves the collective attributes of ' +
            'the retained set unmanaged. Comprehensiveness, balance and consistency belong to the sample rather than ' +
            'to any trace in it, and optimising per trace does not produce them.'
    },
    {
        question: 'Where has most service level agreement research been conducted?',
        a: 'In production systems run by the large cloud providers',
        b: 'In regulated industries where penalties are contractual',
        c: 'In academic and controlled settings, not industry',
        e: 'In standards bodies working on common terminology',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Evidence Base'],
        explanation: 'A systematic mapping of 328 primary studies found most approaches to managing agreements ' +
            'applied in academic or controlled experiments with limited industrial settings, and concrete metrics ' +
            'for assessing quality of service within them scarce. The advice available is mostly untested where you ' +
            'would apply it.'
    },
    {
        setup: 'You are asked to reproduce a published cloud performance result and cannot.',
        question: 'What is the most likely explanation?',
        a: 'The original result was measured incorrectly',
        b: 'Cloud performance has changed since publication',
        c: 'The conditions were never reported completely enough',
        e: 'Your workload differs more than you have realised',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Reproducibility'],
        explanation: 'A systematic review of cloud performance work across six years of top venues, assessed against ' +
            'eight principles for sound measurement, found few studies following them. The results are usually real. ' +
            'What is missing is enough of the conditions to know what would have to match for you to see them.'
    },
    {
        setup: 'You can fund either a queueing redesign or removal of three rare slow paths.',
        question: 'Which is the better bet for the tail?',
        a: 'The slow paths, since they are the identifiable cause',
        b: 'Neither, without first measuring the current distribution',
        c: 'The queueing work, where most of the tail comes from',
        e: 'Both together, since the two effects compound each other',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Prioritisation'],
        explanation: 'Because slow requests block the ones behind them, the bulk of a measured tail is ordinary work ' +
            'that waited, and improving queueing behaviour often returns more than mitigating the individual ' +
            'hiccups. The slow paths still deserve fixing. They are just not where most of the tail is made.'
    },
    {
        question: 'What is actually known to work for managing on-call fatigue?',
        a: 'Shorter rotations, which are well established',
        b: 'Handover practices between successive shifts',
        c: 'Little beyond hours limits, plus training and rest',
        e: 'Compensating rest days after a heavy rotation',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Evidence Gaps'],
        explanation: 'A systematic review across occupations found seventeen studies of on-call fatigue management, ' +
            'most about prescriptive hours limits, with training, education and protected naps carrying some ' +
            'support. Nearly everything else teams do here is untested, which is worth saying before mandating any ' +
            'of it.'
    },
    {
        setup: 'You must choose between two detectors and your team can absorb ten alerts a day.',
        question: 'How does that constraint change the choice?',
        a: 'It does not, the more accurate detector still wins',
        b: 'It favours whichever detector is faster to run',
        c: 'It can reverse which detector is the better one',
        e: 'It rules out any detector without adjustable sensitivity',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Alert Budget'],
        explanation: 'Evaluating detectors under matched alert budgets showed no detector dominating, and rankings ' +
            'that looked clear under unconstrained metrics reversing once the workload a team can absorb was ' +
            'enforced. Some methods reached near-zero misses at more than ten times the intended alert load.'
    },
    {
        setup: 'A team standardises on one anomaly detection algorithm across every service.',
        question: 'What does the comparative evidence predict?',
        a: 'Consistent results, since the method is held constant',
        b: 'Better results than per-service choices, through familiarity',
        c: 'Uneven results, because the winner depends on the data',
        e: 'Poor results, since general algorithms underperform everywhere',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Standardisation'],
        explanation: 'A comparison of 71 algorithms across 976 datasets, with a second study of 17 more, found no ' +
            'method dominating. Effectiveness depends on the anomaly type, the data and the threshold, so one ' +
            'standard choice buys consistency of process and not consistency of result.'
    },
    {
        setup: 'Every action item from a review targets the exact failure that happened.',
        question: 'What is the systemic risk in that?',
        a: 'The items will be too small to prioritise properly',
        b: 'The items will duplicate work already planned',
        c: 'The next failure of the same class is not prevented',
        e: 'The items will expire before anyone starts them',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Action Items'],
        explanation: 'An analysis of 359 action items across 75 public incident reports found them mostly targeting ' +
            'performance efficiency and reliability, and mostly scoped to narrow scenarios tied to the incident that ' +
            'produced them. Fixing the instance is necessary and it is not the same as addressing the class.'
    },
    {
        question: 'Why is root cause analysis the most automated step?',
        a: 'Because it is the most repetitive part of the work',
        b: 'Because the data needed is already fully structured',
        c: 'Because doing it by hand is slow and error-prone',
        e: 'Because it requires the least domain knowledge',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Automation'],
        explanation: 'Manual investigation across logs and traces is repeatedly described as laborious and ' +
            'error-prone for on-call engineers, which is the stated motivation behind the wave of automated root ' +
            'cause work. It is the step where human time is worst spent, not the step that needs least expertise.'
    },
    {
        setup: 'A practice is defended on the grounds that it worked at three previous companies.',
        question: 'What does the evidence say about such reasoning?',
        a: 'Three independent cases is reasonably strong support',
        b: 'It is sound where the companies were similar in size',
        c: 'Effects often appear in one project and vanish in another',
        e: 'It is unreliable because memory of outcomes is poor',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Belief Formation'],
        explanation: 'Checking ten widely held developer beliefs across more than 300,000 changes found most ' +
            'supported only sporadically, with large effects appearing in one project or release and disappearing ' +
            'in the next. The experience is real evidence about those projects and weak evidence about this one.'
    },
    {
        setup: 'You are asked what would most improve observability across thirty teams.',
        question: 'What does the interview evidence point to?',
        a: 'Consolidating on one vendor across every team',
        b: 'A shared instrumentation library all teams adopt',
        c: 'Strategy, roles and responsibilities being defined',
        e: 'A central team owning the collection pipeline',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Organisation'],
        explanation: 'Interviews with 28 software professionals found increasing complexity and dynamics in ' +
            'observability, and a strong need for an organisational concept including strategy, roles and ' +
            'responsibilities, alongside the technical challenges. Tooling decisions without that produce ' +
            'well-equipped teams that still cannot answer questions.'
    },
    {
        setup: 'You plan to change the logging convention across a codebase of several million lines.',
        question: 'How much of the code will that touch?',
        a: 'A narrow slice, concentrated in error handling',
        b: 'Roughly proportional to the logging line count',
        c: 'Most files, because logging is thinly spread everywhere',
        e: 'Only the modules that use the shared logging library',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Reach'],
        explanation: 'In the Linux kernel, logging accounted for about 3.73 percent of source lines while appearing ' +
            'in 72.36 percent of files. Small in volume and nearly everywhere is the usual shape, so a convention ' +
            'change is a wide, shallow diff rather than a contained one.'
    },
    {
        setup: 'A vendor benchmark shows their compressor beating yours on public time-series data.',
        question: 'What should you check before believing it applies?',
        a: 'Whether the benchmark data was recently collected',
        b: 'Whether their hardware matched your deployment',
        c: 'Whether the data resembles application monitoring data',
        e: 'Whether the comparison used your compression settings',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Data Shape'],
        explanation: 'Application monitoring data is far more repetitive than the finance and meteorology benchmarks ' +
            'these algorithms are usually evaluated on, with long runs of unchanging values. A ratio measured on ' +
            'those benchmarks is measured on a different distribution from the one you would run it against.'
    },
    {
        setup: 'A single compressor is chosen for the whole metrics pipeline on benchmark results.',
        question: 'What is being left on the table?',
        a: 'The chance to tune its parameters per metric type',
        b: 'The option of lossy compression for older data',
        c: 'Per-block selection, which beats any single choice',
        e: 'Hardware acceleration available on newer processors',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Adaptive Encoding'],
        explanation: 'A lightweight heuristic selecting a compressor per block from that block\'s statistical profile ' +
            'came within about two percent of optimal and improved on the best single algorithm by over 13 percent, ' +
            'at negligible overhead. The unevenness of the data is what a single choice cannot exploit.'
    },
    {
        setup: 'Every metric in your fleet is collected at the same fixed interval.',
        question: 'What does sampling theory say about that?',
        a: 'A fixed interval is optimal for comparability',
        b: 'The interval should follow the storage budget',
        c: 'Signals differ, so some intervals collect nothing new',
        e: 'Fixed intervals introduce aliasing in fast signals',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Sampling Rate'],
        explanation: 'Treating measured signals as sampled time series lets classical sampling results bound how ' +
            'much collection is wasteful, and analysis of production datacenter measurement systems on that basis ' +
            'found large savings available. A sample identical to the previous one carries no information and full ' +
            'cost.'
    },
    {
        setup: 'A proposal claims a tenfold reduction in monitoring storage from better encoding.',
        question: 'Is that plausible?',
        a: 'No, lossless compression rarely exceeds twofold',
        b: 'No, unless the data is downsampled as well',
        c: 'Yes, that order has been achieved in production',
        e: 'Yes, but only for integer rather than float metrics',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Compression'],
        explanation: 'Delta-of-delta timestamp encoding with exclusive-or compressed floating point values reduced ' +
            'one production monitoring store by around ten times, which is what made an in-memory design viable. ' +
            'The gain comes from the repetitiveness of monitoring data rather than from a stronger algorithm.'
    },
    {
        setup: 'You want to move trace analysis from human inspection to automated detection.',
        question: 'What does industrial practice suggest about that shift?',
        a: 'It is well established across large organisations',
        b: 'It has replaced visual analysis in most companies',
        c: 'It is rare, with visualisation still dominant',
        e: 'It works only where traces are fully sampled',
        mmr: 400,
        tags: ['Debuggability & Unknown Unknowns', 'Practice'],
        explanation: 'A survey of ten companies running large microservice systems found visualisation and ' +
            'statistic-based metrics to be the common means of trace analysis, with machine learning and data ' +
            'mining seldom used. The literature is far ahead of the operations room, which is worth knowing before ' +
            'promising a step change.'
    },
    {
        setup: 'A team argues that better tools would let them hire less experienced responders.',
        question: 'What does the benchmark evidence suggest?',
        a: 'Tools do reduce the experience needed for triage',
        b: 'Tools help only responders who already know the system',
        c: 'Tools improve existing practice rather than replacing it',
        e: 'Tools help most where the incident is novel',
        mmr: 400,
        tags: ['Debuggability & Unknown Unknowns', 'Adoption'],
        explanation: 'An empirical study on a benchmark microservice system with replicated industrial faults found ' +
            'current debugging practice improving when proper tracing and visualisation were introduced. The effect ' +
            'measured is additive to skill, which is a different claim from substituting for it.'
    },
    {
        setup: 'A clone detector reports your codebase as having little duplication.',
        question: 'What might it still be missing about your logs?',
        a: 'Duplicate statements in generated code it skips',
        b: 'Statements duplicated across module boundaries',
        c: 'Micro-clones too small for the detector to find',
        e: 'Statements duplicated between test and production code',
        mmr: 400,
        tags: ['Debuggability & Unknown Unknowns', 'Duplication'],
        explanation: 'A manual study of thousands of duplicate logging statements found 83 percent of the ' +
            'problematic instances inside cloned code, and 17 percent inside micro-clones that automated clone ' +
            'detection tools miss. A clean clone report is compatible with log messages that cannot tell you which ' +
            'path ran.'
    },
    {
        setup: 'You must sign off a tail latency figure that will appear in a contract.',
        question: 'What is the largest risk in the number itself?',
        a: 'That the workload will change after signing',
        b: 'That the percentile chosen is too aggressive',
        c: 'That it was produced by a flawed measurement',
        e: 'That the measurement window is too short',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Measurement Risk'],
        explanation: 'Work on rigorous tail measurement identifies poor load-tester design, statistically inaccurate ' +
            'aggregation and improper attribution as recurring faults producing misleading conclusions. The number ' +
            'can be wrong for reasons that have nothing to do with the system, and those reasons are rarely ' +
            'reported.'
    },
    {
        setup: 'A team proposes replacing their complex experience metric with document completion time.',
        question: 'What are they trading away?',
        a: 'The ability to compare against historical data',
        b: 'Coverage of clients on slower connections',
        c: 'Correlation with what users actually perceive',
        e: 'The ability to break the number down by page',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Proxy Metrics'],
        explanation: 'The web performance literature is explicit that simple metrics like document completion are ' +
            'knowingly inaccurate proxies for experience, while better-correlated metrics are complex enough to be ' +
            'confined to lab conditions. Simplifying the measurement is a decision about fidelity, taken ' +
            'deliberately or not.'
    },
    {
        setup: 'Capacity planning assumes the tail will improve proportionally with added machines.',
        question: 'What does queueing behaviour do to that assumption?',
        a: 'It holds, since more machines shorten every queue',
        b: 'It holds until the service saturates its network',
        c: 'It breaks, because disparity magnifies rare slowness',
        e: 'It breaks only where the load balancer is unfair',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Capacity'],
        explanation: 'Under high service-time disparity, queueing effects magnify rare hiccups and produce a bad ' +
            'tail even at modest load, because most of the tail is ordinary work waiting behind something slow. ' +
            'Adding capacity shortens queues and does not remove the disparity that fills them.'
    },
    {
        setup: 'Two detectors are trialled and the one with the better score pages three times as often.',
        question: 'How should the trial be judged?',
        a: 'On detection score, with alert volume tuned later',
        b: 'On whichever the responders subjectively preferred',
        c: 'Under a fixed alert budget, which can reverse it',
        e: 'On the time each took to detect a seeded fault',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Alert Budget'],
        explanation: 'Evaluating detectors under matched alert budgets found no detector dominating, with rankings ' +
            'that appeared clear under unconstrained metrics reversing once the workload a team can absorb was ' +
            'enforced. Some methods reached near-zero misses at more than ten times the intended alert load.'
    },
    {
        setup: 'A platform team wants one anomaly detection approach mandated across the company.',
        question: 'What should temper that ambition?',
        a: 'The cost of retraining models per service',
        b: 'The difficulty of explaining one model to everyone',
        c: 'That the best method varies with the data',
        e: 'That teams will bypass a mandate they dislike',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Standardisation'],
        explanation: 'A comparison of 71 algorithms across 976 datasets, with a second study of 17 more, found no ' +
            'method dominating, with effectiveness depending on anomaly type, data and threshold. A single mandated ' +
            'choice buys consistency of process rather than consistency of outcome.'
    },
    {
        setup: 'You are asked to report quarterly on whether alert fatigue is improving.',
        question: 'What is the honest first step?',
        a: 'Report override rate, which is the standard proxy',
        b: 'Survey the on-call engineers each quarter',
        c: 'Establish a baseline, since no standard measure exists',
        e: 'Count alerts per engineer and track the trend',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Measurement'],
        explanation: 'A systematic review of systematic reviews found only one article giving an operational ' +
            'definition of alert fatigue, with most reporting quantity, override rate and acceptance rate instead. ' +
            'The recommended measure is a sustained fall in appropriate response against an established baseline, ' +
            'which almost nobody establishes first.'
    },
    {
        setup: 'You inherit an incident taxonomy and want to know whether to keep it.',
        question: 'What is the test worth applying?',
        a: 'Whether the teams using it find it intuitive',
        b: 'Whether it maps onto the industry standard set',
        c: 'Whether it spans the factors real incidents show',
        e: 'Whether it has been stable over several years',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Taxonomy'],
        explanation: 'Analysis of over two thousand incidents across more than four hundred services found ad hoc ' +
            'taxonomies failing to reflect the diversity of contributing factors, which is what motivated deriving ' +
            'a hierarchy from the incidents themselves. Stability and intuitiveness are properties of a taxonomy ' +
            'nobody has tested.'
    },
    {
        setup: 'Your organisation has mandatory postmortems and no process for acting on them.',
        question: 'What does the research predict?',
        a: 'The mandate alone will drive most of the benefit',
        b: 'Action items will be completed at a steady rate',
        c: 'The same failures will recur despite the process',
        e: 'Engineers will stop writing the reports honestly',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Follow-through'],
        explanation: 'Interviews at high-reliability organisations found failure learning informal and inconsistently ' +
            'integrated into the lifecycle, with recurring failures persisting where no structured process existed. ' +
            'Writing the report is the part that gets mandated and the part that changes least on its own.'
    },
    {
        setup: 'Instrumenting every service is a two-year programme and you need visibility now.',
        question: 'What is available in the meantime?',
        a: 'Nothing beyond host and container metrics',
        b: 'Log-based correlation, if formats are standardised',
        c: 'Network-level tracing, needing no code changes',
        e: 'Synthetic probes against each service endpoint',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Instrumentation Cost'],
        explanation: 'A network-centric tracing framework requiring no application changes located over seventy ' +
            'critical performance anomalies across more than twenty-six companies and reduced troubleshooting from ' +
            'hours to minutes. It cannot see application-internal state, and it reaches further than most teams ' +
            'assume.'
    },
    {
        setup: 'You budget one review pass for logging in a new service and no follow-up.',
        question: 'What does the evidence say about that budget?',
        a: 'It is adequate if the reviewers are experienced',
        b: 'It is adequate for services under a certain size',
        c: 'It is short, because log text is normally revised later',
        e: 'It is generous, since most logging needs no review',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Iteration'],
        explanation: 'Studies of logging practice find developers frequently not getting log messages right on the ' +
            'first attempt and spending significant later effort modifying them. Budgeting for one pass assumes a ' +
            'first draft that the evidence says almost nobody produces.'
    },
    {
        setup: 'A standards body proposes one logging convention for an entire industry.',
        question: 'What does the measured variation suggest about that?',
        a: 'It will succeed, since the variation shows demand for one',
        b: 'It will succeed for density and fail for log levels',
        c: 'Density and level vary even inside single projects',
        e: 'It will only apply to newly written services',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Variation'],
        explanation: 'Studies across dozens of open-source projects and across kernel subsystems found logging ' +
            'density and level applied inconsistently between projects and within a single one, with no apparent ' +
            'reason. What was consistent was the choice of context, which suggests where agreement is actually ' +
            'reachable.'
    },
    {
        setup: 'You are commissioning research to improve logging practice across your estate.',
        question: 'Which question is least well served by existing work?',
        a: 'Where in the code a statement should be placed',
        b: 'How to parse and cluster the resulting logs',
        c: 'Whether the logging you have is any good',
        e: 'What variables a statement ought to include',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Evidence Gaps'],
        explanation: 'A mapping study organising the field as why, where, what and how well found where and what ' +
            'taking most of the research attention, with why to log and how well the logging performs ' +
            'comparatively unstudied. The two neglected questions are the ones that decide whether the effort pays.'
    },
    {
        setup: 'Your tracing overhead is dominated by one stage and you must cut it without dropping spans.',
        question: 'Which stage should you attack?',
        a: 'The context propagation between the services',
        b: 'The in-process buffering of completed spans',
        c: 'The serialisation of trace data for export',
        e: 'The sampling decision taken per incoming request',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Tracing Overhead'],
        explanation: 'An analysis of common tracing frameworks identified serialising trace data for export as the ' +
            'largest single source of overhead, ahead of recording spans. Batching, encoding and export ' +
            'configuration are therefore where cuts land without reducing what is captured.'
    },
    {
        setup: 'A proposal is to run a strong general-purpose compressor over the metrics ingest path.',
        question: 'What is the objection?',
        a: 'It would prevent querying without full decompression',
        b: 'Its ratios are worse than specialised time-series encodings',
        c: 'Its cost cannot be absorbed at the ingest rate',
        e: 'It would lose precision in the floating point values',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Ingest'],
        explanation: 'General-purpose algorithms shrink time-series data effectively and impose computational ' +
            'overhead that these systems cannot absorb at their ingestion rates. That constraint is what produced a ' +
            'family of streaming encodings trading some ratio for speed on the write path.'
    },
    {
        setup: 'Capacity planning assumes query latency will stay flat as metric counts grow tenfold.',
        question: 'What does the literature say about that assumption?',
        a: 'It holds where the storage layer scales horizontally',
        b: 'It holds until the working set exceeds memory',
        c: 'It fails, since these systems degrade with metric count',
        e: 'It holds for single-metric queries and not for others',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Scaling'],
        explanation: 'Existing time-series databases are reported to become inefficient at handling high-rate ' +
            'ingestion and queries once the number of metrics becomes massive, and again on queries that hit many ' +
            'metrics at once. The degradation is in the read path, which capacity planning tends to model least.'
    },
    {
        setup: 'You want a metric for how healthy your logging is that does not rely on reported defects.',
        question: 'Why is the reported count a poor basis?',
        a: 'Reports are filed inconsistently across the different teams',
        b: 'Reports arrive faster than they can be triaged',
        c: 'Defects sit unreported for the best part of a year',
        e: 'Reports include duplicates that inflate the overall count',
        mmr: 400,
        tags: ['Debuggability & Unknown Unknowns', 'Log Defects'],
        explanation: 'Log-related defects sat unreported for a median of about 320 days before anyone raised them, ' +
            'then were fixed in about five. The reported set is a small and heavily lagged sample of the real one, ' +
            'so counting it measures attention rather than health.'
    },
    {
        setup: 'A vendor proposes replacing your trace inspection workflow with automated analysis.',
        question: 'What does industrial practice suggest about the gap?',
        a: 'Automated analysis is already standard at this scale',
        b: 'The workflows are equivalent once configured properly',
        c: 'Visual and statistical inspection still dominates practice',
        e: 'Automation works only where traces are fully sampled',
        mmr: 400,
        tags: ['Debuggability & Unknown Unknowns', 'Practice'],
        explanation: 'An industrial survey of ten companies operating large microservice systems found visualisation ' +
            'and statistic-based metrics to be the common means of trace analysis, with machine learning and data ' +
            'mining seldom used. The literature is well ahead of what is running, which is worth pricing in.'
    },
    {
        setup: 'A performance claim is supported by a single benchmark run on a quiet machine.',
        question: 'What is the strongest objection to it?',
        a: 'The machine was not representative of production',
        b: 'A quiet machine understates real contention',
        c: 'One run cannot characterise a tail at all',
        e: 'The benchmark was not warmed before measurement',
        mmr: 400,
        tags: ['Debuggability & Unknown Unknowns', 'Measurement'],
        explanation: 'A study of 586 Java microbenchmarks found 38 percent with a 99th percentile more than 30 ' +
            'percent above the median even in the steady phase, and a worst case of 659 times the median. The ' +
            'variance is intrinsic, so a single run describes the middle and nothing about the edge.'
    },
    {
        setup: 'You are asked to guarantee availability higher than the managed services you build on.',
        question: 'What is the only way that promise holds?',
        a: 'Negotiating a stronger agreement with each provider',
        b: 'Retrying aggressively against the dependencies',
        c: 'Isolating yourself from them with real fallbacks',
        e: 'Measuring availability at your edge rather than theirs',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Dependencies'],
        explanation: 'Failure data across web, cloud and gaming services shows user-facing services failing less ' +
            'often than the infrastructure beneath them, attributed to fault tolerance at the higher layer. Without ' +
            'that tolerance your number is your dependency\'s number, whatever the contract says.'
    },
    {
        setup: 'Two internal teams report incompatible latency results for the same platform.',
        question: 'What most likely explains the disagreement?',
        a: 'One of them measured during a degraded period',
        b: 'They used different percentiles for the headline number',
        c: 'Neither recorded conditions well enough to compare',
        e: 'The platform changed between the two measurements',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Reproducibility'],
        explanation: 'A systematic review of cloud performance studies across six years found few following ' +
            'established principles for reproducible measurement. Two honest measurements of the same platform can ' +
            'disagree simply because neither recorded what would have to match for them to agree.'
    },
    {
        setup: 'A cost programme proposes running every service at eighty percent utilisation.',
        question: 'Which services should be exempted, and why?',
        a: 'The largest ones, since they have most to lose',
        b: 'The newest ones, until their behaviour is understood',
        c: 'The latency-critical ones, whose tails need headroom',
        e: 'The stateful ones, which cannot be rescheduled quickly',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Utilisation'],
        explanation: 'Strict tail-latency requirements measurably limit utilisation and efficiency in datacenters, ' +
            'which is why latency-critical workloads are provisioned differently from throughput ones. A uniform ' +
            'utilisation target silently reassigns those services a different objective.'
    },
    {
        setup: 'You are asked to set a company-wide policy on acceptable paging load.',
        question: 'What is the strongest honest basis for the number?',
        a: 'Published benchmarks from comparable companies',
        b: 'Clinical research on alert volume and response',
        c: 'Your own data, since the effect is unmeasured elsewhere',
        e: 'The rota size divided by an acceptable interruption rate',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Evidence Gaps'],
        explanation: 'The software burnout literature measures workload, culture and role clarity and does not ' +
            'isolate paging volume, while the alert-fatigue measurements come from clinical and security settings. ' +
            'A number can still be set. Presenting it as evidence-based would be the mistake.'
    },
    {
        setup: 'You must compare two detection approaches and publish the result internally.',
        question: 'What must the write-up state to be usable?',
        a: 'The training data and its labelling procedure',
        b: 'The hardware each approach was evaluated on',
        c: 'The metric used, and its resistance to random scores',
        e: 'The time each took to detect a seeded fault',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Evaluation'],
        explanation: 'A comparison of over twenty anomaly-detection evaluation metrics under genuine, random and ' +
            'oracle detection found several widely used ones resisting random-score inflation poorly. Without the ' +
            'metric named and its discriminative ability known, the comparison cannot be interpreted by a reader.'
    },
    {
        setup: 'A monitoring rollout adds one check to every one of two thousand series.',
        question: 'What should the design account for before launch?',
        a: 'The additional load the checks place on the store',
        b: 'The time needed to tune each check individually',
        c: 'That a small error rate becomes a large alert volume',
        e: 'That checks will disagree with each other at boundaries',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Multiplicity'],
        explanation: 'False positive rates that read as negligible accumulate into frequent alerts once a detector ' +
            'runs continuously across many features, and correcting for the multiplicity costs true-positive ' +
            'sensitivity. The arithmetic of scale is what turns an acceptable check into an unusable one.'
    },
    {
        setup: 'A programme of action items from reviews is completed and incidents keep recurring.',
        question: 'What does the research suggest was wrong?',
        a: 'The items were completed too slowly to matter',
        b: 'The items addressed symptoms rather than causes',
        c: 'The items were scoped to incidents, not to classes',
        e: 'The items were owned by the wrong teams',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Action Items'],
        explanation: 'An analysis of 359 action items from 75 public incident reports found them mostly aimed at ' +
            'performance efficiency and reliability, and mostly considering narrow scenarios tied to the incident ' +
            'that produced them. Completing them addresses instances while leaving the class untouched.'
    },
    {
        setup: 'You are designing validation to catch bad configuration before it reaches production.',
        question: 'Which failure class will validation not catch?',
        a: 'A value outside the range the component accepts',
        b: 'A resource the configuration refers to being absent',
        c: 'A legal value whose meaning was misunderstood',
        e: 'Two components configured inconsistently with each other',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Misconfiguration'],
        explanation: 'A study of 772 real misconfiguration issues classified causes as constraint violation, ' +
            'resource unavailability, component integration error, and misinterpretation of configuration ' +
            'semantics. Validation reaches the first three. The fourth is legal input meaning something other than ' +
            'intended.'
    },
    {
        setup: 'A staff engineer argues from experience that a monitoring practice does not scale.',
        question: 'How should that argument be weighted?',
        a: 'Heavily, since experience at scale is rare',
        b: 'Heavily, if they can name the systems involved',
        c: 'As real evidence about those systems, not yours',
        e: 'Lightly, since recollection of outcomes is unreliable',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Belief Formation'],
        explanation: 'Checking ten widely held developer beliefs across more than 300,000 changes found most ' +
            'supported only sporadically, with large effects appearing in one project and vanishing in the next. ' +
            'That is why experience is genuine evidence about where it was formed and weak evidence about here.'
    },
    {
        setup: 'A survey of your engineers reports strong compliance with the logging standard.',
        question: 'What should you do before believing it?',
        a: 'Repeat the survey with a larger sample of engineers',
        b: 'Compare the results between teams for consistency',
        c: 'Check the source, since intent and code diverge',
        e: 'Weight the responses by how much each team ships',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Intent'],
        explanation: 'An industrial study combining interviews with source analysis found major gaps between stated ' +
            'logging intentions and what the code contained, including snippets with no logging that the same ' +
            'developers believed they had instrumented. Self-report measures belief rather than behaviour.'
    },
    {
        setup: 'You are drafting the logging section of an engineering handbook.',
        question: 'What does the evidence say developers currently balance?',
        a: 'Chiefly the runtime cost of each statement',
        b: 'Chiefly the conventions of the file being edited',
        c: 'A wide set of benefits and costs, weighed informally',
        e: 'Chiefly what the logging framework makes easy',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Decisions'],
        explanation: 'A survey of 66 developers alongside 223 logging issues found a wide range of benefits and ' +
            'costs being weighed and balanced by ad hoc strategies, with most of those considerations never having ' +
            'appeared in prior research. A handbook naming only performance addresses a fraction of the reasoning.'
    },
    {
        setup: 'A research programme is proposed to improve how your organisation handles logs.',
        question: 'Which area has the least existing work to build on?',
        a: 'Parsing and clustering logs after collection',
        b: 'Predicting where a statement should be placed',
        c: 'Storing logs efficiently and evaluating this in operations',
        e: 'Generating log statements automatically from code',
        mmr: 400,
        tags: ['Instrumentation & Signal Design', 'Research Gap'],
        explanation: 'A mapping study across 108 papers found few studies addressing the efficient persistence of ' +
            'log data, and an open gap in evaluating log analysis techniques in a DevOps context. Preprocessing and ' +
            'generation are comparatively well served, and the operational end is not.'
    },
    {
        setup: 'A budget review asks what tracing actually costs the business.',
        question: 'What has to be in that answer beyond storage?',
        a: 'The engineering time spent maintaining instrumentation',
        b: 'The licence cost of the tracing backend',
        c: 'Throughput and latency, which both move measurably',
        e: 'The network egress from shipping trace data',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Tracing Overhead'],
        explanation: 'Measurements of common tracing frameworks report throughput falling by roughly 19 to 80 ' +
            'percent and latency rising up to about 175 percent depending on configuration and environment. That is ' +
            'capacity you are buying back, and it rarely appears on the invoice being reviewed.'
    },
    {
        setup: 'An architect proposes compressing telemetry with a strong general algorithm at the edge.',
        question: 'What is the objection from the ingest side?',
        a: 'Compressed data cannot be queried without decoding',
        b: 'The ratios would be worse than specialised encodings',
        c: 'The processing cost exceeds what ingest can absorb',
        e: 'Floating point precision would be lost in the encoding',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Ingest'],
        explanation: 'General-purpose algorithms shrink time-series data effectively while imposing computational ' +
            'overhead these systems cannot absorb at their ingestion rates. That constraint produced a family of ' +
            'streaming encodings that trade some ratio for speed on the write path.'
    },
    {
        setup: 'A retention policy has been ninety days since the service launched and nobody set it.',
        question: 'What does the cost evidence suggest checking?',
        a: 'Whether the compliance rule requires ninety days',
        b: 'Whether storage tiering would be cheaper than deletion',
        c: 'How much of that data is ever actually read',
        e: 'Whether the window should differ per service',
        mmr: 400,
        tags: ['Cardinality & Cost', 'Retention'],
        explanation: 'A cost analysis of retention windows found cutting ninety days to fourteen reducing storage ' +
            'cost by up to 78 percent while preserving more than 97 percent of the logs actually accessed during ' +
            'debugging. Longer windows gave diminishing operational returns for disproportionate cost.'
    },
    {
        setup: 'A quality programme wants to rank services by defect risk before an audit.',
        question: 'What does the logging data contribute?',
        a: 'A measure of how well each service is instrumented',
        b: 'An estimate of how complex each service is',
        c: 'A predictor comparable to prior defect counts',
        e: 'A ranking of which services change most often',
        mmr: 400,
        tags: ['Debuggability & Unknown Unknowns', 'Prediction'],
        explanation: 'Log-related product and process metrics correlated with post-release defects about as strongly ' +
            'as pre-release defect counts, and added up to 40 percent explanatory power to a defect model. It ' +
            'measures where developers had doubts, which turns out to predict where problems land.'
    },
    {
        setup: 'You are told the logging in a service is healthy because no defects have been reported.',
        question: 'What is wrong with that inference?',
        a: 'Defects are reported to a different tracker',
        b: 'The service is too new for defects to appear',
        c: 'Log defects sit unreported for around a year',
        e: 'Reported defects are deduplicated before counting',
        mmr: 400,
        tags: ['Debuggability & Unknown Unknowns', 'Log Defects'],
        explanation: 'A study of log-related issues found a median of about 320 days between a defective statement ' +
            'appearing and being reported, then five days to a fix. Absence of reports measures how recently anyone ' +
            'read the logs under pressure, not whether the logs are correct.'
    },
    {
        setup: 'A proposal is to stop logging in the services with the highest defect counts.',
        question: 'What does the correlational evidence support?',
        a: 'The proposal, since logging correlates with defects',
        b: 'The proposal, provided tracing replaces the logs',
        c: 'The opposite, since the logs mark developer concern',
        e: 'Neither, since the correlation is too weak to act on',
        mmr: 400,
        tags: ['Debuggability & Unknown Unknowns', 'Causation'],
        explanation: 'Files with logging show higher post-release defect densities in seven of eight studied ' +
            'releases, and the authors are explicit that removing logs is not the answer. The correlation runs ' +
            'through developer attention, so acting on it as though logging caused defects removes the diagnostics ' +
            'and keeps the bugs.'
    },
    {
        setup: 'A board asks whether reliability investment is commercially justified.',
        question: 'What does the industrial survey evidence offer?',
        a: 'A direct return on investment figure for monitoring',
        b: 'Benchmarks of spend by company size and sector',
        c: 'A correlation between downtime and monitoring maturity',
        e: 'Case studies where investment failed to pay back',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Investment'],
        explanation: 'An industrial survey found decision-makers commonly not perceiving monitoring as a key asset ' +
            'while application downtime correlated heavily with the level of automation and responsiveness ' +
            'monitoring enables. It is a correlation rather than a return figure, and it is the strongest thing ' +
            'available.'
    },
    {
        setup: 'You have funding to reduce tail latency and two credible proposals.',
        question: 'Which direction has the stronger general argument?',
        a: 'Eliminating the rare slow operations one by one',
        b: 'Adding capacity until queues stop forming',
        c: 'Improving how the system queues under disparity',
        e: 'Reducing the fan-out of each incoming request',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Prioritisation'],
        explanation: 'Because slow requests block those behind them, most of a measured tail is ordinary work that ' +
            'waited, and improving queueing behaviour is argued to yield greater benefit than mitigating individual ' +
            'hiccups. Server pooling and accelerating the common case are the two directions offered.'
    },
    {
        setup: 'You must choose the metric that will define user experience for the next three years.',
        question: 'What is the trade-off you are making?',
        a: 'Between metrics that are stable and metrics that are sensitive',
        b: 'Between metrics you can collect and metrics vendors support',
        c: 'Between what is cheap to measure and what tracks experience',
        e: 'Between metrics comparable to peers and metrics specific to you',
        mmr: 400,
        tags: ['SLOs & Error Budgets', 'Proxy Metrics'],
        explanation: 'The web performance literature frames this explicitly: the simple metrics are knowingly ' +
            'inaccurate proxies for experience, and the ones that correlate better are complex enough to be ' +
            'relegated to lab experiments. Every choice here is a position on fidelity against cost.'
    },
    {
        setup: 'A team argues that alert repeats are harmless because responders learn the pattern.',
        question: 'What does the measured evidence show?',
        a: 'Responses improve as the pattern becomes familiar',
        b: 'Responses are unchanged by repetition over time',
        c: 'Acceptance falls with each repeat in a period',
        e: 'Responses degrade only after weeks of exposure',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Repetition'],
        explanation: 'A study of 112 clinicians over three and a half years found acceptance dropping by around 30 ' +
            'percent for each additional alert within the same encounter, with repeats rather than elapsed time ' +
            'driving it. Newly deployed alerts showed no decline over time, which rules out simple desensitisation.'
    },
    {
        setup: 'A regulator asks how your on-call arrangements manage fatigue risk.',
        question: 'What can you honestly claim is evidence-based?',
        a: 'The rotation length, which follows established practice',
        b: 'The escalation policy, which limits individual exposure',
        c: 'Hours limits, with the caveat that they shift load',
        e: 'The handover process, which prevents context loss',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Rota Design'],
        explanation: 'A systematic review of on-call fatigue management found seventeen studies, most about ' +
            'prescriptive hours limits, which generally reduced fatigue while often increasing workload elsewhere. ' +
            'Training and protected rest had some support. Most other practices have not been evaluated at all.'
    },
    {
        setup: 'A platform decision commits every team to one anomaly detection method.',
        question: 'What do the comparative studies predict here?',
        a: 'Consistent detection quality across the services',
        b: 'Better results than per-team choices, through expertise',
        c: 'Uneven results, since the winner depends on the data',
        e: 'Poor results, since general methods underperform everywhere',
        mmr: 400,
        tags: ['Alerting & On-Call Load', 'Standardisation'],
        explanation: 'A comparison of 71 algorithms over 976 datasets, with a second study of 17 more, found no ' +
            'method dominating, with effectiveness depending on anomaly type, data characteristics and threshold. ' +
            'One mandated choice buys consistency of process rather than of outcome.'
    },
    {
        setup: 'You are prioritising investment across the stages of incident response.',
        question: 'Which stage do practitioners report as most costly by hand?',
        a: 'Detecting that an incident is under way',
        b: 'Deciding whether to page or to wait',
        c: 'Working out the cause from logs and traces',
        e: 'Coordinating the response across several teams',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Automation'],
        explanation: 'Manual investigation across logs and traces is repeatedly described as laborious and ' +
            'error-prone for on-call engineers, and is the stated motivation behind the body of work on automated ' +
            'root cause analysis. It is where the most human time buys the least reliable answer.'
    },
    {
        setup: 'Your severe incidents last far longer than the faults themselves would suggest.',
        question: 'Where does that extra time actually go?',
        a: 'Into diagnosis of genuinely novel failure modes',
        b: 'Into waiting for the right people to be available',
        c: 'Into gaps in the detection and mitigation process',
        e: 'Into verifying that the fix has actually worked',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Duration'],
        explanation: 'A study of hundreds of high-severity incidents in a large cloud service found the delays ' +
            'sitting in the process: how detection happened, how root-causing proceeded, how mitigation was ' +
            'reached. The fault sets a floor on duration and the process sets the number you actually observe.'
    },
    {
        setup: 'Your fault-trend analysis is built only on the incidents that were written up.',
        question: 'What conclusion does that data not support?',
        a: 'That severe incidents have become less frequent',
        b: 'That the reviewed incidents share common factors',
        c: 'That you know which faults are most common overall',
        e: 'That review quality has improved over the period',
        mmr: 400,
        tags: ['Incident Response & Debugging', 'Sampling Bias'],
        explanation: 'Manual labelling of only the most severe incidents produces a skewed picture of fault ' +
            'patterns, and automated labelling across ten thousand incidents at one provider revealed trends the ' +
            'severe-only sample had missed. The sample supports claims about itself and not about the population.'
    }
];
exports.default = principalSreQuestions;
