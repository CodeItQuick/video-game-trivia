"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const distinguishedQuestions = [
    {
        setup: 'Your architecture doc says the system gives up availability, because CAP forces the choice.',
        question: 'What does explicit partition handling allow?',
        a: 'Strict binary choice',
        b: 'Availability only',
        c: 'Partial trade-offs',
        e: 'Nothing additional',
        mmr: 400,
        tags: ['Consistency & Its Price', 'CAP'],
        explanation: 'Brewer\'s own revisit of the theorem argues that a designer who detects partitions, enters an explicit ' +
            'partition mode, and runs a recovery process afterwards can optimise consistency and availability together, ' +
            'achieving some trade-off of all three rather than surrendering one. The binary reading treats a design ' +
            'constraint as a design decision, and it forecloses the mode where most of the useful engineering happens.'
    },
    {
        setup: 'You cite the CAP theorem in a design review as settled formal ground.',
        question: 'What do critics of CAP argue?',
        a: 'Proof is wrong',
        b: 'Scope is narrow',
        c: 'Definitions are ambiguous',
        e: 'Hardware invalidates it',
        mmr: 400,
        tags: ['Consistency & Its Price', 'CAP Critique'],
        explanation: 'The critique is not that the theorem is false within its model. It is that the definitions of ' +
            'consistency, availability and partition tolerance are used inconsistently, that the formalisation has ' +
            'problems, and that the common inference from CAP to "eventually consistent systems are more available" needs ' +
            'more careful reasoning than it usually gets. That casts doubt on CAP as a practical reasoning tool, not as mathematics.'
    },
    {
        setup: 'A specific read-heavy workload runs on a replicated store. You switch it to strong consistency.',
        question: 'What is the worst reported cost?',
        a: 'About one fifth',
        b: 'About one third',
        c: 'Nearly all throughput',
        e: 'About one tenth',
        mmr: 400,
        tags: ['Consistency & Its Price', 'Worst-Case Cost'],
        explanation: 'Benchmarking consistency levels across cloud-distributed stores, the number of operations per second ' +
            'fell by as much as 95 percent for specific workloads, and enforcing strong consistency in one store produced ' +
            'execution times more than twenty times slower. The ten-to-twenty-five percent figure is the typical case, not ' +
            'the bound. Which workload you run decides which end of that range you land on.'
    },
    {
        setup: 'You need strong consistency and your latency budget is already tight.',
        question: 'What reduces the cost most?',
        a: 'More replicas',
        b: 'Faster hardware',
        c: 'Paired read-write settings',
        e: 'Fewer indexes',
        mmr: 400,
        tags: ['Consistency & Its Price', 'Consistency Tuning'],
        explanation: 'Strong consistency is a property of the read and write quorums together, so tuning them as a pair ' +
            'rather than separately minimises delay while still guaranteeing it. The best setting depends on the ratio of ' +
            'reads to writes in the actual workload. The cost of strong consistency is therefore partly a configuration ' +
            'choice rather than a fixed price, which is the part most teams leave on the table.'
    },
    {
        setup: 'You track one enterprise system across forty-eight client firms for ten years.',
        question: 'What does accumulated debt affect?',
        a: 'Delivery velocity',
        b: 'Team morale',
        c: 'System reliability',
        e: 'Nothing measurable',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Reliability'],
        explanation: 'A competing-risks analysis over a ten-year lifecycle established that technical debt decreases the ' +
            'reliability of enterprise systems, separating client-introduced errors from vendor platform errors to do it. ' +
            'Debt is usually argued as a velocity cost, which is the easier case to make internally. The reliability cost is ' +
            'the one that reaches the business, and it is the one this study puts numbers against.'
    },
    {
        setup: 'You can spend the maintenance budget on modular cleanup or on architectural restructuring.',
        question: 'What does modular maintenance shift?',
        a: 'Nothing measurable',
        b: 'Cost to schedule',
        c: 'Risk to platform',
        e: 'Work to vendors',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Modular Maintenance'],
        explanation: 'Modular maintenance was about 53 percent more effective than architectural maintenance at reducing ' +
            'failures caused by client errors, and it increased the chance of failure from vendor platform errors by about ' +
            '83 percent more than architectural maintenance did. It does not remove risk; it moves it from the part you ' +
            'control to the part you do not. Which trade is right depends on where your failures actually originate.'
    },
    {
        setup: 'You are starting a microservice programme and debating what to build first.',
        question: 'What did successful teams build first?',
        a: 'Service boundaries',
        b: 'Domain models',
        c: 'Shared infrastructure',
        e: 'Deployment scripts',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Shared Infrastructure'],
        explanation: 'Teams running microservices commercially for at least two years named robust and shared ' +
            'infrastructural support, established early in development, as one of the main factors behind their success. ' +
            'Not a decomposition rule, not a boundary heuristic. The decomposition arguments get the attention because they ' +
            'are the interesting part, and the teams who have done this credit the boring part instead.'
    },
    {
        setup: 'A colleague cites thirty-six studies reporting that Domain-Driven Design improves systems.',
        question: 'What limits that evidence?',
        a: 'Conflicting outcomes',
        b: 'Narrow domains',
        c: 'Missing evaluations',
        e: 'Vendor funding',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Domain-Driven Design'],
        explanation: 'The systematic review reports Domain-Driven Design as effective and widely applied to microservice ' +
            'decomposition, and also reports that a number of the studies making that claim carried no empirical evaluation ' +
            'at all. Reported effectiveness and demonstrated effectiveness are different quantities. The reviewers ' +
            'explicitly call for more empirical work, which is a fair summary of where this sits.'
    },
    {
        setup: 'You look for controlled experiments comparing architecture evaluation methods.',
        question: 'What dominates the literature instead?',
        a: 'Controlled experiments',
        b: 'Meta-analyses',
        c: 'Case studies',
        e: 'Opinion surveys',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Evidence Limits'],
        explanation: 'Across 247 primary studies, roughly three fifths of the empirical work in software architecture uses ' +
            'the case study method, with experiments at about a fifth and experience reports at about a seventh. ' +
            'Architecture evaluation is one of the more mature sub-areas by volume, and it is still mostly observational. ' +
            'That bounds how strongly any claim about an architectural method can be stated.'
    },
    {
        setup: 'Your microservice system was designed for loose coupling and low technical debt.',
        question: 'What do case studies observe?',
        a: 'Debt stays low',
        b: 'Debt falls steadily',
        c: 'Rapid debt cycles',
        e: 'Debt grows slowly',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Microservice Debt'],
        explanation: 'A study of a system with more than a hundred microservices found them cycling quickly through ' +
            'accumulating debt and resolving it, a pattern the authors call the microservice architecture technical debt ' +
            'gamble. Maintainability and evolvability are the qualities the style promises and also the ones most exposed ' +
            'to debt, because a small service is cheap to compromise and the compromises are numerous.'
    },
    {
        setup: 'A benchmark shows the monolith beating the service version, and another shows the reverse.',
        question: 'What reconciles the two results?',
        a: 'The language used',
        b: 'The team size',
        c: 'The replication state',
        e: 'The benchmark tool',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Monolith'],
        explanation: 'Unreplicated on a single machine, the monolith outperforms the equivalent microservice ' +
            'implementation. Replicated and scaled out, the microservice version is more efficient in memory and CPU and ' +
            'reaches optimal performance with fewer replicas. Both findings are keyable and neither is answerable without ' +
            'the regime, which is why a question that omits the replication state should be rejected.'
    },
    {
        setup: 'Your migration budget is drawn up entirely from estimates of code to be rewritten.',
        question: 'What has the estimate omitted?',
        a: 'Test rewriting',
        b: 'Library upgrades',
        c: 'Infrastructure and process',
        e: 'Documentation work',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Migration Effort'],
        explanation: 'A microservice migration is a long-running organisational change rather than a technical one, and a ' +
            'large share of the work is building supporting infrastructure and changing how software is developed. A budget ' +
            'drawn from code volume prices the part that is easiest to count. The finding comes from large organisational ' +
            'migrations rather than from extracting a single service.'
    },
    {
        setup: 'Mature teams are asked how they actually decide where a service boundary goes.',
        question: 'What do they weigh most?',
        a: 'Business capabilities',
        b: 'Bounded contexts',
        c: 'Resource and deployment',
        e: 'Team ownership',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Service Boundaries'],
        explanation: 'Teams with at least two years of microservice experience deliberately deviate from the standard ' +
            'decomposition advice, splitting services by resource consumption and intended deployment infrastructure rather ' +
            'than by business capability. This is what mature teams do, not advice for a first migration, and it is ' +
            'evidence that the standard advice is a starting position rather than a destination.'
    },
    {
        setup: 'Teams that succeeded with microservices are asked what contributed most to that success.',
        question: 'What did they name?',
        a: 'Strict service sizing',
        b: 'Polyglot freedom',
        c: 'Early shared infrastructure',
        e: 'Separate databases',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Shared Infrastructure'],
        explanation: 'Practitioners at 37 companies identified robust and shared infrastructural support, established early ' +
            'in development, as a main factor contributing to their success. Several also declined the polyglot freedom the ' +
            'style offers, because multiple languages destroy reuse across services. These are teams that succeeded, so ' +
            'survivorship applies to the list.'
    },
    {
        setup: 'Your network is healthy and a colleague says CAP therefore imposes nothing on your design.',
        question: 'What still constrains the design?',
        a: 'Nothing until partition',
        b: 'Only availability',
        c: 'Consistency against latency',
        e: 'Only durability',
        mmr: 400,
        tags: ['Consistency & Its Price', 'CAP'],
        explanation: 'The consistency and latency trade-off applies even when no partition is occurring, which is the part ' +
            'of the design space CAP does not describe. Your colleague is right about CAP and wrong about the system: ' +
            'coordination between replicas costs time whether or not the network is broken. PACELC names the normal-' +
            'operation half that CAP leaves out.'
    },
    {
        setup: 'You detect partitions explicitly and choose what the system does during one.',
        question: 'What does that buy you?',
        a: 'Full availability always',
        b: 'Full consistency always',
        c: 'Three-way trade-offs',
        e: 'Freedom from partitions',
        mmr: 400,
        tags: ['Consistency & Its Price', 'CAP'],
        explanation: 'By handling partitions explicitly, a designer can trade off all three CAP properties rather than ' +
            'surrendering one of them outright. The theorem is usually read as forcing a permanent choice of two. Its own ' +
            'author has written that detecting the partition and deciding what to do during and after it is the design ' +
            'space the theorem actually leaves open.'
    },
    {
        setup: 'Two systems of equal size are refactored, one hierarchical and one core-periphery.',
        question: 'How do the benefits compare?',
        a: 'Broadly identical',
        b: 'Slightly different',
        c: 'Sharply different',
        e: 'Impossible to compare',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Refactoring Payoff'],
        explanation: 'The maintenance benefit available from refactoring depends on the shape of the existing architecture ' +
            'and differs sharply between hierarchical and core-periphery designs. The size of the prize is a property of ' +
            'what you already have. Estimating a refactoring payoff from another team\'s reported result imports their ' +
            'architecture along with their number.'
    },
    {
        setup: 'You find higher architectural complexity correlates with more effort going to bug fixing.',
        question: 'What may a question not claim?',
        a: 'The correlation exists',
        b: 'The sample sufficed',
        c: 'Reduction causes throughput',
        e: 'Sentiment tracks it',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Complexity Cost'],
        explanation: 'The finding is correlational across 1,252 projects and the direction is not established, so nothing ' +
            'here supports the claim that reducing complexity causes feature throughput to rise. A later study sharpens the ' +
            'shape: the adverse effect is amplified only where complexity is already high, so it is non-linear rather than ' +
            'proportional, and code-metric results contradict each other unless context and granularity are fixed.'
    },
    {
        setup: 'Your service boundaries and your team boundaries have drifted apart over two years.',
        question: 'What accumulates faster now?',
        a: 'Deployment failures',
        b: 'Test flakiness',
        c: 'Technical debt',
        e: 'Licence costs',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Conway Misalignment'],
        explanation: 'Misalignment between architectural structure and organisational structure worsens technical debt ' +
            'accumulation in microservice systems. The drift is easy to miss because neither structure looks wrong on its ' +
            'own. What the evidence measures is the pair: a boundary owned by nobody in particular is where the debt ' +
            'gathers, and the cost is paid in coordination rather than in code.'
    },
    {
        setup: 'You track how often files carrying architectural smells change alongside other files.',
        question: 'What strengthens the effect?',
        a: 'Their age',
        b: 'Their authorship',
        c: 'Their size',
        e: 'Their language',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Architectural Smells'],
        explanation: 'Files carrying architectural smells co-change more frequently than clean files, and the effect ' +
            'strengthens as the files grow larger. Size is therefore a confound as well as an amplifier: a large smelly ' +
            'file is the worst case and is also the case a size metric alone would have flagged. The pipeline that finds ' +
            'both is more informative than either measure.'
    },
    {
        setup: 'You ask several industrial teams what actually triggered their last architectural refactoring.',
        question: 'What did they report?',
        a: 'A planned cycle',
        b: 'A quality target',
        c: 'A delivery crisis',
        e: 'A new hire',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Reactive Refactoring'],
        explanation: 'Architectural technical debt accumulates constantly and unavoidably, and refactoring is typically ' +
            'triggered reactively by a crisis in delivery rather than planned. The multiple-case study observed this rather ' +
            'than proving it must be so, and it is a useful thing to know before proposing a planned programme: you would ' +
            'be asking teams to do something the evidence says they rarely do.'
    },
    {
        setup: 'You compare the cost of remediating architectural debt against code-level debt.',
        question: 'How does architectural debt compare?',
        a: 'Cheaper to fix',
        b: 'Similar to fix',
        c: 'Far more expensive',
        e: 'Cheaper but slower',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Debt Detection'],
        explanation: 'Architectural debt is much harder to detect and far more expensive to remediate than code-level debt, ' +
            'because it propagates through architectural dependencies rather than sitting in one file. That propagation is ' +
            'the mechanism and the reason the two cannot be managed with the same tools. The comparison is about cost, not ' +
            'about whether the remediation succeeds.'
    },
    {
        setup: 'Your microservice system is loosely coupled, so you expect little architectural debt.',
        question: 'What do the case studies show?',
        a: 'Debt stays low',
        b: 'Debt grows slowly',
        c: 'Rapid debt cycling',
        e: 'Debt never repaid',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Microservice Debt'],
        explanation: 'Microservice architectures are promised loose coupling and are nonetheless notably vulnerable to ' +
            'technical debt, cycling rapidly through accumulation and repayment. Shared databases and poor API design are ' +
            'the debts practitioners report most in these systems, and both create coupling between teams. Loose coupling ' +
            'is a property of the diagram more often than of the deployment.'
    },
    {
        setup: 'A small service is at capacity and the team proposes a horizontal scaling project.',
        question: 'What should be checked first?',
        a: 'The cluster manager',
        b: 'The load balancer',
        c: 'The user count',
        e: 'The cache policy',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Vertical Scaling'],
        explanation: 'Vertical scaling is more cost-effective than horizontal scaling for applications without very large ' +
            'concurrent user counts, so the concurrency figure decides which project is worth starting. It is the cheapest ' +
            'thing to check and the one most often skipped, because scaling out is the reflex. Above those counts the ' +
            'evidence is silent and the reflex may well be right.'
    },
    {
        setup: 'You keep adding instances to a scaled-out service and watch the response time.',
        question: 'What eventually happens?',
        a: 'It keeps falling',
        b: 'It stops falling',
        c: 'It starts rising',
        e: 'It becomes constant',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Horizontal Scaling'],
        explanation: 'Scaling out beyond a certain number of instances degrades application performance rather than ' +
            'improving it. Coordination, shared bottlenecks and communication grow with the instance count until they ' +
            'dominate the gain. The count where it turns is workload-specific and is not a fixed number, so the finding ' +
            'tells you to measure for the knee rather than where to expect it.'
    },
    {
        setup: 'Both versions of your application are replicated and scaled out across several machines.',
        question: 'Which uses memory and CPU better?',
        a: 'The monolith',
        b: 'Neither clearly',
        c: 'The service version',
        e: 'Both identically',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Replication'],
        explanation: 'Once the workload is replicated and scaled out, the microservice architecture outperforms the ' +
            'monolith and is more efficient in memory and CPU use at that point, reaching optimal performance with fewer ' +
            'replicas. This is the regime in which the microservice case is genuinely supported, and it is the opposite of ' +
            'the single-machine result that is equally well supported.'
    },
    {
        setup: 'You replicate every service and the throughput ceiling does not move.',
        question: 'What is left unreplicated?',
        a: 'The message broker',
        b: 'The service registry',
        c: 'The API gateway',
        e: 'The config store',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'API Gateway'],
        explanation: 'A replicated microservice deployment reaches a performance ceiling unless the API gateway is ' +
            'replicated too, at which point the gateway itself becomes the bottleneck. Every request passes through it, so ' +
            'it is the one component whose replication cannot be deferred. The finding holds while the gateway is the ' +
            'single unreplicated component, which is what makes it diagnosable.'
    },
    {
        setup: 'You compare an unreplicated microservice deployment against the equivalent monolith on energy.',
        question: 'Which draws more?',
        a: 'The monolith',
        b: 'Neither clearly',
        c: 'The services',
        e: 'Both identically',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Energy Cost'],
        explanation: 'Microservice deployments consume more CPU and more energy than the equivalent monolith when the ' +
            'services are not replicated. The comparison holds the workload equivalent, so the extra is the cost of the ' +
            'architecture rather than of the traffic. Replication is what reverses it, which makes energy another figure ' +
            'that cannot be quoted without the deployment regime.'
    },
    {
        setup: 'Practitioners rank maintainability and scalability above performance as migration motivations.',
        question: 'What does that ranking omit?',
        a: 'Their team sizes',
        b: 'Their tooling choices',
        c: 'Whether it worked',
        e: 'Their migration costs',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Migration Motivation'],
        explanation: 'The ranking records what practitioners say motivated them, which is a separate question from what ' +
            'the migration delivered. Few studies assess whether the scalability and maintainability sought were actually ' +
            'achieved. A motivation survey is strong evidence about intent and no evidence at all about outcome, and the ' +
            'two are routinely quoted as though they were one finding.'
    },
    {
        setup: 'You look for studies that measured whether a migration delivered what it promised.',
        question: 'What does the gap mean?',
        a: 'Migrations failed',
        b: 'Migrations succeeded',
        c: 'Nobody checked',
        e: 'Studies disagreed',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Migration Outcomes'],
        explanation: 'Scalability and maintainability drive migration to microservices, yet few studies actually assess ' +
            'whether the migration delivered either. That is an absence of evidence rather than evidence of absence, and ' +
            'reading it as either a success or a failure story imports a conclusion the literature has not reached.'
    },
    {
        setup: 'A cohort study finds no velocity difference between microservice and monolithic projects.',
        question: 'Why does the design matter?',
        a: 'It reduces cost',
        b: 'It widens sampling',
        c: 'It assesses causality',
        e: 'It shortens duration',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Velocity'],
        explanation: 'A retrospective cohort study is a design chosen specifically to assess causality, comparing projects ' +
            'built with microservices from the start against similar monolithic ones. Statistical adjustment for ' +
            'confounders did not produce an effect either. That is a stronger null than a correlational survey reporting no ' +
            'association, which is why the design is worth naming.'
    },
    {
        setup: 'You find one paper reporting a fifth of throughput lost and another reporting almost all.',
        question: 'What separates the two?',
        a: 'The publication year',
        b: 'The replica count',
        c: 'The product workload',
        e: 'The client library',
        mmr: 400,
        tags: ['Consistency & Its Price', 'Worst-Case Cost'],
        explanation: 'The 10 to 25 percent figure describes single-region deployments of three-replica clusters. The ' +
            'extreme figures, up to 95 percent fewer operations per second and execution times over twenty times slower, ' +
            'come from specific products under specific workloads. Neither paper is wrong. They describe different regimes, ' +
            'and a number quoted without its regime is not usable.'
    },
    {
        setup: 'You coordinate read and write settings until the latency of strong consistency stops falling.',
        question: 'What is the floor?',
        a: 'Eventual consistency latency',
        b: 'Zero added latency',
        c: 'Above eventual consistency',
        e: 'Below eventual consistency',
        mmr: 400,
        tags: ['Consistency & Its Price', 'Consistency Tuning'],
        explanation: 'Coordinating read and write consistency settings can minimise latency while still guaranteeing ' +
            'strong consistency, so the cost is a function of configuration rather than a fixed price. What the tuning ' +
            'cannot do is reach eventual consistency\'s latency, because the coordination it removes is the guarantee it ' +
            'is preserving. The result is a discount rather than an exemption.'
    },
    {
        setup: 'You want to run at read committed and still get serializable guarantees for your programs.',
        question: 'What must first be established?',
        a: 'A vendor promise',
        b: 'A load test',
        c: 'A robustness proof',
        e: 'A retry policy',
        mmr: 400,
        tags: ['Consistency & Its Price', 'Isolation Levels'],
        explanation: 'For a fixed set of transaction programs, read committed can provide the same guarantees as ' +
            'serializability, a property called robustness against the weaker level. It holds because not every anomaly ' +
            'the level permits can be realised by the programs the application actually runs. It is a property of your ' +
            'specific programs and it has to be tested rather than assumed.'
    },
    {
        setup: 'You measure maintenance cost per component and plot it across the whole codebase.',
        question: 'What shape does it take?',
        a: 'Flat',
        b: 'Normal',
        c: 'Heavily skewed',
        e: 'Bimodal',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Maintenance Cost'],
        explanation: 'Tightly coupled components cost significantly more to maintain than loosely coupled ones, and a small ' +
            'number of components generate a large proportion of total maintenance cost. The distribution is what makes ' +
            'targeting possible: under a flat cost, no allocation of a refactoring budget would beat any other, and the ' +
            'question of where to spend it would not arise.'
    },
    {
        setup: 'Your developers report feeling hindered by complexity and you have no measurement budget.',
        question: 'What is their report worth?',
        a: 'Nothing without metrics',
        b: 'Everything alone',
        c: 'Real corroborated signal',
        e: 'Only for morale',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Developer Sentiment'],
        explanation: 'Across 1,252 projects, developer sentiment about being hindered by complexity aligned with measured ' +
            'architectural complexity, so the intuition is real and need not be relied on alone. Without a measurement ' +
            'budget it is the signal you have, and it is a corroborated one. The alignment holds in aggregate rather than ' +
            'for any single developer.'
    },
    {
        setup: 'A mapping study of the catalogued patterns searched the literature to the end of 2009.',
        question: 'How many formal experiments existed?',
        a: 'Hundreds',
        b: 'Dozens',
        c: 'Eleven',
        e: 'Thousands',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Evidence Limits'],
        explanation: 'The mapping study identified 611 candidate papers and, after inclusion criteria, ten papers ' +
            'describing eleven formal experimental studies of object-oriented design patterns. That is the entire ' +
            'experimental base behind a body of advice used everywhere. The finding of no firm support has to be read with ' +
            'that in mind: it is thin evidence rather than strong contrary evidence.'
    },
    {
        setup: 'Pattern classes in an industrial system turn out to be among the most change-prone.',
        question: 'What explains that best?',
        a: 'They cause change',
        b: 'They resist change',
        c: 'They mark volatility',
        e: 'They delay change',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'Classes participating in design patterns were among the most change-prone in the system studied, and ' +
            'the relationship survived accounting for class size. Patterns are applied where change is expected, so they ' +
            'sit on the volatile parts by construction. The observation is real and the causal reading of it, that the ' +
            'pattern made the class churn, is not what the data supports.'
    },
    {
        setup: 'Refactoring in your organisation only ever starts once delivery is already in trouble.',
        question: 'What does that pattern cost?',
        a: 'Nothing measurable',
        b: 'Only morale',
        c: 'Choice of target',
        e: 'Only tooling',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Reactive Refactoring'],
        explanation: 'Architectural debt accumulates constantly and unavoidably, and refactoring is typically triggered ' +
            'reactively by a delivery crisis rather than planned. A crisis chooses the target for you: whatever is blocking ' +
            'delivery now, which is rarely the debt accruing at an exponential rate. The cost of reacting is losing the ' +
            'prioritisation that made repayment worth doing.'
    },
    {
        setup: 'Your architectural debt repayment lands and quality metrics improve in the next release.',
        question: 'What should you check next?',
        a: 'Test coverage',
        b: 'Build duration',
        c: 'Dependency structure',
        e: 'Team velocity',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Debt Repayment'],
        explanation: 'Repaying architectural debt improves quality in the short term while increasing dependency ' +
            'centralisation, so the architecture can become more complex after the repayment than before it. The quality ' +
            'metrics that improved are not the ones that would show it. Consolidating scattered responsibilities is often ' +
            'what the repayment consisted of, and the new shape is what the next one works against.'
    },
    {
        setup: 'A paper reports 36 percent of development time wasted on technical debt.',
        question: 'What kind of figure is that?',
        a: 'A measured total',
        b: 'A modelled total',
        c: 'A self-estimate',
        e: 'An audited total',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Debt Interest'],
        explanation: 'The figure comes from 258 survey respondents and 32 interviewees estimating their own wasted time, ' +
            'with the largest share going on understanding and measuring the debt rather than repaying it. It is a ' +
            'practitioner estimate, which is worth knowing before it appears in a business case as a measurement. The ' +
            'relative breakdown within it is the more useful part.'
    },
    {
        setup: 'Your aging system is expensive to maintain and you plan to build a replacement beside it.',
        question: 'What does the atrophy do?',
        a: 'Leaves it unaffected',
        b: 'Speeds it up',
        c: 'Makes it harder',
        e: 'Funds it faster',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'System Atrophy'],
        explanation: 'Atrophy in existing systems makes it harder for organisations to implement new systems, because the ' +
            'new ones are harder to integrate with them and because the costlier upkeep of the old system cannibalises the ' +
            'resources left for anything else. The old system does not simply sit there being expensive. It taxes the ' +
            'replacement you were hoping would escape it.'
    },
    {
        setup: 'Your service now serves several hundred thousand concurrent users on one machine.',
        question: 'What does the evidence say?',
        a: 'Scale up still',
        b: 'Scale out now',
        c: 'It says nothing',
        e: 'Shard the service',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Vertical Scaling'],
        explanation: 'Vertical scaling is more cost-effective than horizontal scaling for applications that do not have ' +
            'very large concurrent user counts, and the evidence is silent above them. At that scale you are outside the ' +
            'boundary the finding states, which is not the same as the finding reversing. It means the decision has to be ' +
            'made on your own measurements rather than on this claim.'
    },
    {
        setup: 'You are told scaling out has lower overhead, so you take it as the better choice.',
        question: 'What does that skip?',
        a: 'The overhead figure',
        b: 'The instance limit',
        c: 'The sustained workload',
        e: 'The region choice',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Vertical Scaling'],
        explanation: 'Scaling out carries much lower overhead than scaling up, and scaling up is nonetheless the more ' +
            'cost-effective way to sustain a heavier sustained workload. Both halves come from the same benchmarking work. ' +
            'Taking the first as a recommendation drops the condition that decides which one applies, which is the shape ' +
            'and weight of the load being served.'
    },
    {
        setup: 'A control-theoretic autoscaler beats your provider default across synthetic and real workloads.',
        question: 'On what was it better?',
        a: 'Cost alone',
        b: 'Latency alone',
        c: 'Violations against resources',
        e: 'Throughput alone',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Autoscaling'],
        explanation: 'Solutions built on control theory and queueing theory outperformed the autoscalers of Amazon Web ' +
            'Services, Google Cloud Platform and Microsoft Azure in most cases, measured on the trade-off between service ' +
            'level violations and optimal resource use. The comparison is a trade-off rather than a single metric, which is ' +
            'what makes it hard to dismiss as tuning for one number.'
    },
    {
        setup: 'Multi-objective scaling reports one to two more nines and lower cost than the baseline.',
        question: 'What was that baseline?',
        a: 'A tuned autoscaler',
        b: 'A manual policy',
        c: 'A default autoscaler',
        e: 'A fixed cluster',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Cloud Cost'],
        explanation: 'The comparison was against the industry-standard CPU-based autoscaler on two open-source microservice ' +
            'applications, yielding between one and two more nines of availability and 6 to 18 percent lower cost. Against ' +
            'a carefully tuned policy the gap would be smaller and was not measured. The default is nonetheless what most ' +
            'teams are actually running.'
    },
    {
        setup: 'Industry practice and the published advice on microservices disagree in your review.',
        question: 'Which describes reality better?',
        a: 'The advice',
        b: 'Neither usefully',
        c: 'The practice',
        e: 'Both equally',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Industry Practice'],
        explanation: 'Microservice systems built in industry vary widely in the practices they adopt and the benefits they ' +
            'achieve, and differ markedly from what the literature advocates. Surveys of what teams do are descriptions ' +
            'of reality; the advice is a prescription that reality has not been shown to follow. Neither settles what your ' +
            'team should do, and only one of them claims to.'
    },
    {
        setup: 'You cite a study showing microservices had no effect on velocity as evidence against them.',
        question: 'What have you overstated?',
        a: 'The sample size',
        b: 'The study design',
        c: 'The null result',
        e: 'The publication date',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Velocity'],
        explanation: 'The cohort study found no statistically significant difference in velocity between microservice and ' +
            'monolithic projects, and adjusting for confounders did not produce one. A null result is evidence that the ' +
            'promised speed-up was not observed, not evidence of harm. Teams migrate for maintainability and scalability ' +
            'far more often than for velocity, which this study does not address.'
    },
    {
        setup: 'You need to price the intermediate modular monolith step in a two-stage migration plan.',
        question: 'What does the case study warn?',
        a: 'Price it low',
        b: 'Price it free',
        c: 'Price it seriously',
        e: 'Remove it entirely',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Modular Monolith'],
        explanation: 'Migration effort and performance cost are already significant at the modular monolith step, before ' +
            'any move to separate services. It is a real architectural change with a real bill, and pricing it as the ' +
            'cheap preparation understates the work twice: once when it is done, and again when the second stage is ' +
            'planned against a baseline that was never true.'
    },
    {
        setup: 'A vendor quotes the throughput cost of strong consistency without naming a deployment.',
        question: 'How usable is that figure?',
        a: 'Fully usable',
        b: 'Usable with care',
        c: 'Not usable',
        e: 'Usable for planning',
        mmr: 400,
        tags: ['Consistency & Its Price', 'Throughput'],
        explanation: 'The measured cost of strong consistency spans about 10 percent in a centralised cluster, up to 95 ' +
            'percent of throughput on particular products and workloads, and several hundred percent of added latency ' +
            'across regions. A figure without its deployment could be any of those, which makes it a number rather than ' +
            'evidence. The regime is not a footnote on the claim; it is the claim.'
    },
    {
        setup: 'Your application uses several consistency levels and a reviewer calls that inconsistent design.',
        question: 'How normal is that?',
        a: 'They are right',
        b: 'It is unusual',
        c: 'It is normal',
        e: 'It is unsupported',
        mmr: 400,
        tags: ['Consistency & Its Price', 'Tunable Consistency'],
        explanation: 'Consistency requirements are per-operation rather than per-system in practice, and production ' +
            'applications use several levels within one deployment. Mixing levels is what a store offering tunable ' +
            'consistency exists for. A single level is the arrangement that needs defending, because it either overpays ' +
            'on operations that did not need it or underserves ones that did.'
    },
    {
        setup: 'You must decide whether a robustness result for read committed applies after a code change.',
        question: 'What does the change threaten?',
        a: 'The database version',
        b: 'The isolation level',
        c: 'The program set',
        e: 'The retry policy',
        mmr: 400,
        tags: ['Consistency & Its Price', 'Isolation Levels'],
        explanation: 'Robustness against read committed is a property of a specific set of transaction programs: the ' +
            'anomalies the level permits cannot all be realised by those programs. Adding or altering a program changes ' +
            'the set the proof was about. The guarantee therefore has to be re-established whenever the transactions ' +
            'change, which is a maintenance obligation rather than a one-off result.'
    },
    {
        setup: 'You have a fixed refactoring budget and a component-level map of maintenance cost.',
        question: 'What does the map buy you?',
        a: 'An even split',
        b: 'A random split',
        c: 'A targeted split',
        e: 'A deferred split',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Maintenance Cost'],
        explanation: 'Tightly coupled components cost significantly more to maintain than loosely coupled ones, and a ' +
            'small number of components generate a large proportion of total maintenance cost. The skew is what makes ' +
            'targeting worth the measurement: under an even distribution every allocation would return the same, and the ' +
            'map would tell you nothing you could act on.'
    },
    {
        setup: 'A study reports patterns harming quality and another reports them helping it.',
        question: 'What reconciles the two?',
        a: 'Publication bias',
        b: 'Sample sizes',
        c: 'Context and knowledge',
        e: 'Language choice',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'A systematic mapping found no firm support for general claims about patterns, a maintenance study ' +
            'found several quality attributes worsened, and a multi-site replication found Decorator helpful for ' +
            'developers who already knew it. The results are compatible once the moderators are named: which pattern, ' +
            'which task, and whether the developer knows the pattern.'
    },
    {
        setup: 'You want to know whether your architecture is drifting before anyone reports a problem.',
        question: 'Which signal arrives earliest?',
        a: 'Incident reports',
        b: 'Velocity charts',
        c: 'Review comments',
        e: 'Support tickets',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Erosion Symptoms'],
        explanation: 'Erosion symptoms appear in code review discussions, most often as architectural violation, duplicate ' +
            'functionality and cyclic dependency, and most reviews that identify one lead to its removal. Reviews happen ' +
            'before the change lands, which puts them ahead of every signal that depends on the change being in ' +
            'production. The share of comments that discuss erosion is small but notable.'
    },
    {
        setup: 'Your organisational structure changes and the service boundaries stay exactly where they were.',
        question: 'What is the likely outcome?',
        a: 'Nothing changes',
        b: 'Cleaner ownership',
        c: 'Faster debt growth',
        e: 'Fewer incidents',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Conway Misalignment'],
        explanation: 'Misalignment between architectural structure and organisational structure worsens technical debt ' +
            'accumulation in microservice systems. A reorganisation moves one of the two structures, so alignment that ' +
            'held before it can stop holding without any code changing. The debt gathers where ownership became unclear, ' +
            'and it is paid in coordination before it is paid anywhere visible.'
    },
    {
        setup: 'A crisis forces a refactoring and you must choose what to fix under time pressure.',
        question: 'What has the crisis chosen?',
        a: 'The cheapest debt',
        b: 'The oldest debt',
        c: 'The blocking debt',
        e: 'The exponential debt',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Reactive Refactoring'],
        explanation: 'Architectural debt accumulates constantly and refactoring is typically triggered reactively by a ' +
            'delivery crisis rather than planned. The crisis selects whatever is blocking delivery now, which is rarely ' +
            'the minority of debts accruing interest exponentially. Reacting therefore costs the prioritisation that made ' +
            'repayment worth doing in the first place.'
    },
    {
        setup: 'Your remediation plan treats architectural debt with the tools that handled your code debt.',
        question: 'Why will that fall short?',
        a: 'It is older',
        b: 'It is larger',
        c: 'It spans dependencies',
        e: 'It is rarer',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Debt Detection'],
        explanation: 'Architectural debt is much harder to detect and far more expensive to remediate than code-level ' +
            'debt, because it propagates through architectural dependencies rather than sitting inside a file. A tool that ' +
            'examines one file at a time cannot represent a problem whose nature is the relationship between several. The ' +
            'mechanism is what separates the two, not the size of either.'
    },
    {
        setup: 'You compare a static analysis debt report against what your developers write in their comments.',
        question: 'What should the disagreement tell you?',
        a: 'The tool erred',
        b: 'The team erred',
        c: 'Both see partly',
        e: 'Neither matters',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Debt Measurement'],
        explanation: 'Measured technical debt and self-admitted technical debt differed significantly across fourteen ' +
            'production-grade products. Tools demonstrate their strength on low-level items that violate predefined rules ' +
            'and their weakness on higher-level design decisions, which is exactly where developer comments live. The ' +
            'authors urge teams not to rely on the measurement alone.'
    },
    {
        setup: 'A dashboard shows your debt density falling steadily over the last four releases.',
        question: 'What does that not tell you?',
        a: 'The trend',
        b: 'The measurement',
        c: 'The reliability effect',
        e: 'The release count',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Reliability'],
        explanation: 'Technical debt measurably reduces the reliability of enterprise systems over a multi-year lifecycle, ' +
            'which is a horizon no four-release trend reaches. A falling density is a real and welcome signal about the ' +
            'code. What it cannot report is the accumulated effect on reliability, which is measured in years and shows up ' +
            'as failures rather than as a metric on a dashboard.'
    },
    {
        setup: 'You must argue for scaling up rather than out to a team that considers that outdated.',
        question: 'What is the strongest evidence?',
        a: 'Overhead figures',
        b: 'Vendor pricing',
        c: 'Sustained-workload cost',
        e: 'Instance counts',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Vertical Scaling'],
        explanation: 'Scaling out carries much lower overhead per instance, and scaling up is nonetheless found more ' +
            'cost-effective in sustaining a heavier sustained workload. The overhead figure is the half that supports the ' +
            'other side, so leading with it concedes the argument. The cost of sustaining the load is the measure on which ' +
            'the case actually rests.'
    },
    {
        setup: 'An autoscaler over-provisions during an incident and the metrics it read were corrupted.',
        question: 'What does that reveal?',
        a: 'A tuning error',
        b: 'A capacity error',
        c: 'A metric dependency',
        e: 'A billing error',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Autoscaling'],
        explanation: 'Autoscaling depends on accurate performance metrics, and infrastructure faults that corrupt them ' +
            'make autoscalers systematically over- or under-provision. Storage faults produced the largest cost overhead ' +
            'and routing anomalies biased consistently towards under-provisioning. The failure is in the input rather than ' +
            'in the policy, which is why retuning thresholds does not address it.'
    },
    {
        setup: 'You must choose an autoscaling policy and both candidates beat static provisioning in their papers.',
        question: 'What does that tell you?',
        a: 'Either will do',
        b: 'Both are strong',
        c: 'Very little',
        e: 'The newer wins',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Scaling Policies'],
        explanation: 'A newly proposed policy is seldom compared against the state of the art and is often compared only ' +
            'to static provisioning against a predefined target, while relative performance differs by workload. Two ' +
            'policies each beating the same weak baseline are not thereby comparable to each other, and neither result ' +
            'transfers to an operating condition the papers did not test.'
    },
    {
        setup: 'Your billing granularity moves from per-hour to per-second across your whole fleet.',
        question: 'What happens to the quarantine gain?',
        a: 'It grows',
        b: 'It holds',
        c: 'It shrinks',
        e: 'It inverts',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Cloud Cost'],
        explanation: 'Quarantining surplus instances until their billing period ends rather than terminating them ' +
            'immediately cut simulated rental cost by about 7 percent, and the saving exists only because the remainder of ' +
            'the period was already paid for. Per-second billing leaves almost no remainder, so the technique keeps ' +
            'working and has almost nothing left to recover.'
    },
    {
        setup: 'A survey of migration motivations is offered as the business case for your programme.',
        question: 'What must be added?',
        a: 'A larger sample',
        b: 'A newer survey',
        c: 'An outcome measure',
        e: 'A vendor endorsement',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Migration Motivation'],
        explanation: 'Maintainability and scalability rank above performance as motivations for migrating, and few studies ' +
            'assess whether the migration delivered either. A motivation survey is strong evidence about what teams ' +
            'wanted. A business case needs the other half, and the literature currently cannot supply it, which is itself ' +
            'worth writing into the case rather than hiding.'
    },
    {
        setup: 'Your programme has named service boundaries and now faces the data behind them.',
        question: 'What does the research emphasise?',
        a: 'Boundary discovery',
        b: 'Deployment automation',
        c: 'Data and messaging',
        e: 'Contract testing',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Database Decomposition'],
        explanation: 'Inter-service communication and database decomposition are reported as the hardest parts of a ' +
            'migration in practice, above identifying the service boundaries, while most published research concentrates ' +
            'on decomposing the code. The tooling addresses the tractable half, and data consistency across services is ' +
            'the challenge teams report outliving the migration itself.'
    },
    {
        setup: 'You want a published baseline against which to judge your own decomposition.',
        question: 'What does the field supply?',
        a: 'Several baselines',
        b: 'Accepted baselines',
        c: 'Nothing yet',
        e: 'Vendor baselines',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Decomposition Tooling'],
        explanation: 'Monolith decomposition remains immature as a practice: standardised metrics, datasets and baselines ' +
            'have not been established and tool support is thin. That is a statement about the research field rather than ' +
            'about your team. It means any claim that one decomposition beats another is currently an argument rather ' +
            'than a measurement, however carefully it is made.'
    },
    {
        setup: 'You need a defensible worst case for the throughput strong consistency could cost.',
        question: 'What must accompany it?',
        a: 'The vendor name',
        b: 'The cluster age',
        c: 'Product and workload',
        e: 'The support tier',
        mmr: 400,
        tags: ['Consistency & Its Price', 'Worst-Case Cost'],
        explanation: 'The extreme figures, throughput reductions up to 95 percent and execution times over twenty times ' +
            'slower, come from specific products under specific workloads rather than from strong consistency in general. ' +
            'Quoting the worst case without naming both is quoting a number that describes a situation the reader has no ' +
            'way to check against their own.'
    },
    {
        setup: 'Your latency rises sharply after replicas move to a second continent.',
        question: 'What is the dominant term now?',
        a: 'The consistency setting',
        b: 'The disk latency',
        c: 'The geographic spread',
        e: 'The client count',
        mmr: 400,
        tags: ['Consistency & Its Price', 'Geographic Distribution'],
        explanation: 'Geographic distribution, not the consistency setting alone, is what makes strong consistency ' +
            'expensive: the same three-replica cluster cost about 22 percent centralised and showed read and write ' +
            'latency increases of several hundred percent once spread across regions. The setting is unchanged across ' +
            'both measurements, so distance is what the difference isolates.'
    },
    {
        setup: 'You have tuned read and write settings and the latency will not fall further.',
        question: 'What have you reached?',
        a: 'A tooling limit',
        b: 'A network limit',
        c: 'A guarantee floor',
        e: 'A licensing limit',
        mmr: 400,
        tags: ['Consistency & Its Price', 'Consistency Tuning'],
        explanation: 'Coordinating read and write consistency settings can minimise latency while still guaranteeing ' +
            'strong consistency, so the cost is a function of configuration rather than a fixed price. What tuning cannot ' +
            'remove is the coordination the guarantee consists of. The floor is the guarantee itself, which is why the ' +
            'result is a discount rather than an exemption.'
    },
    {
        setup: 'You must choose a store and your workload is read-heavy with strict latency targets.',
        question: 'What does the benchmark warn?',
        a: 'They move together',
        b: 'Latency leads throughput',
        c: 'The two diverge',
        e: 'Both track price',
        mmr: 400,
        tags: ['Consistency & Its Price', 'Database Selection'],
        explanation: 'Benchmarking three NoSQL products on the same workload and hardware changed throughput by an order ' +
            'of magnitude, and the highest-throughput product was not the lowest-latency one. Choosing on the headline ' +
            'figure therefore risks optimising the property you were not constrained by, which for a latency-bound ' +
            'workload is the expensive mistake.'
    },
    {
        setup: 'Your complexity metric and your bug-fixing share move together across three years.',
        question: 'What does that license?',
        a: 'A causal claim',
        b: 'A predictive claim',
        c: 'An associative claim',
        e: 'A universal claim',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Complexity Cost'],
        explanation: 'The relationship between architectural complexity and effort spent bug-fixing is correlational ' +
            'across 1,252 projects, and the direction is not established. Movement over three years is the same evidence ' +
            'observed longer rather than a stronger kind. A later study adds shape without adding direction: the effect is ' +
            'amplified only where complexity is already high.'
    },
    {
        setup: 'A handful of your files carry design flaws and are joined to each other by them.',
        question: 'How should they be treated?',
        a: 'As separate files',
        b: 'As one unit',
        c: 'As legacy code',
        e: 'As dead code',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Hotspot Files'],
        explanation: 'A small share of a project\'s files, when architecturally connected through design flaws, accounts ' +
            'for a large share of maintenance effort. The connection is what makes them expensive, so fixing one in ' +
            'isolation addresses a symptom of the group. Treating the connected set as a single remediation target is what ' +
            'the finding actually recommends.'
    },
    {
        setup: 'Your organisation plans one architectural remediation programme each financial year.',
        question: 'What does the timing ignore?',
        a: 'The budget cycle',
        b: 'The audit cycle',
        c: 'Continuous accumulation',
        e: 'The release cycle',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Reactive Refactoring'],
        explanation: 'Architectural technical debt accumulates constantly and unavoidably, while refactoring is typically ' +
            'triggered reactively by a delivery crisis. An annual programme is an improvement on reacting and still ' +
            'assumes the debt arrives on the same schedule as the budget. Continuous accumulation against periodic ' +
            'repayment is what leaves the interval unfunded.'
    },
    {
        setup: 'Your smell pipeline reports the same modules every month and nobody acts on it.',
        question: 'What is supported here?',
        a: 'Pure noise',
        b: 'Healthy modules',
        c: 'Real cost',
        e: 'Tool error',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Architectural Smells'],
        explanation: 'Automatically detected architectural smells across 421 versions of eight open-source systems line ' +
            'up with the issues reported in those systems and with commits requiring more maintenance effort. A repeated ' +
            'report of the same modules is therefore a repeated statement about cost being paid. It is not a demonstrated ' +
            'cause, which is a weaker claim than the report deserves to be dismissed with.'
    },
    {
        setup: 'Your team measures debt with a tool and never records what it already knows.',
        question: 'What is systematically missed?',
        a: 'Rule violations',
        b: 'Duplicate code',
        c: 'Design-level debt',
        e: 'Formatting debt',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Debt Measurement'],
        explanation: 'Tools demonstrate their strength in identifying low-level items that violate a set of predefined ' +
            'rules and their weakness on the higher-level design decisions developers know about and write down. The ' +
            'measured and self-admitted figures differed significantly across fourteen production products, and the ' +
            'authors urge teams not to rely on measurement alone.'
    },
    {
        setup: 'You must convince a finance committee that an aging system is a business problem.',
        question: 'Which finding travels furthest?',
        a: 'Developer morale',
        b: 'Smell counts',
        c: 'Integration and upkeep',
        e: 'Review durations',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'System Atrophy'],
        explanation: 'Atrophy in an existing system makes new systems harder to introduce alongside it, because they are ' +
            'harder to integrate with and because the costlier upkeep of the old one cannibalises the resources left for ' +
            'anything else. Morale and smell counts land inside engineering, which is where the argument usually stalls. ' +
            'A system that taxes every other investment is a finance problem by construction.'
    },
    {
        setup: 'A vendor cites a published autoscaling result to justify the price of their controller.',
        question: 'What should you ask for?',
        a: 'Newer citations',
        b: 'Longer trials',
        c: 'Your own traces',
        e: 'Bigger discounts',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Scaling Policies'],
        explanation: 'A newly proposed autoscaling policy is seldom compared against the state of the art and relative ' +
            'performance differs by workload, so a published advantage does not transfer to an operating condition the ' +
            'paper did not test. Asking for the result on your own traces is the only version of the question the ' +
            'evidence says is answerable.'
    },
    {
        setup: 'You move to per-second billing and keep the policy that quarantines surplus instances.',
        question: 'What follows for the bill?',
        a: 'A larger saving',
        b: 'An equal saving',
        c: 'A vanished saving',
        e: 'A higher bill',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Cloud Cost'],
        explanation: 'Quarantining surplus instances until the billing period ends cut simulated rental cost by about 7 ' +
            'percent, and the saving exists only because the remainder of the period had already been paid for. Per-second ' +
            'billing leaves almost no remainder to recover. The technique is unchanged and the opportunity it exploits has ' +
            'been removed by the pricing model.'
    },
    {
        setup: 'Your application serves a few hundred users and a consultant proposes a scale-out architecture.',
        question: 'What does the evidence favour?',
        a: 'Scaling out now',
        b: 'Splitting services',
        c: 'Scaling up first',
        e: 'Adding a cache',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Vertical Scaling'],
        explanation: 'Vertical scaling is more cost-effective than horizontal scaling for applications that do not have ' +
            'very large concurrent user counts. At a few hundred concurrent users the finding applies directly and the ' +
            'reflex answer is the expensive one. Above those counts the evidence goes quiet, which is a different ' +
            'situation from the one this system is in.'
    },
    {
        setup: 'You add instances steadily and response time improves, then flattens, then worsens.',
        question: 'What have you crossed?',
        a: 'A licensing limit',
        b: 'A quota limit',
        c: 'A scaling knee',
        e: 'A network limit',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Horizontal Scaling'],
        explanation: 'Scaling out beyond a certain number of instances degrades application performance rather than ' +
            'improving it, as coordination and communication grow with the count until they exceed the capacity added. ' +
            'The instance count where that happens is workload-specific rather than fixed, so the shape is the ' +
            'transferable finding and the number is not.'
    },
    {
        setup: 'Both architectures are replicated and you must justify the microservice bill to finance.',
        question: 'Which figure helps you?',
        a: 'Total instance count',
        b: 'Total storage used',
        c: 'Replicas to optimum',
        e: 'Total request count',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Replication'],
        explanation: 'Once replicated and scaled out, the microservice architecture is more efficient in memory and CPU ' +
            'and reaches optimal performance with fewer replicas than the monolith. Replicas needed to reach optimum is ' +
            'the form of that efficiency which appears directly on an invoice, which makes it the figure a finance ' +
            'conversation can actually use.'
    },
    {
        setup: 'A service-pattern catalogue is proposed as the standard for every team in the organisation.',
        question: 'What does standardising assume?',
        a: 'A measured benefit',
        b: 'A shared language',
        c: 'A common toolchain',
        e: 'A single deadline',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Service Patterns'],
        explanation: 'A controlled experiment found no clear evidence of a decisive positive effect from service-based ' +
            'patterns on evolvability, with the pattern version measuring worse on size and granularity while slightly ' +
            'better on coupling. Standardising a practice across an organisation assumes the benefit is established, ' +
            'which for these patterns is the part the evidence does not yet supply.'
    },
    {
        setup: 'Your teams disagree about where a service boundary belongs and both cite good authority.',
        question: 'What does maturity predict?',
        a: 'Capability wins',
        b: 'Context wins',
        c: 'Resource shape wins',
        e: 'Seniority wins',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Service Boundaries'],
        explanation: 'Mature teams deliberately deviate from standard decomposition advice, splitting services by ' +
            'resource consumption and intended deployment infrastructure rather than by business capability. The advice ' +
            'is a reasonable starting position that experienced teams move off, which makes both sides of the argument ' +
            'right about different stages of the same journey.'
    },
    {
        setup: 'A colleague treats "no measured velocity gain" as proof that microservices were a mistake.',
        question: 'What does that reading add?',
        a: 'A larger sample',
        b: 'A longer horizon',
        c: 'An unstated conclusion',
        e: 'A tighter method',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Velocity'],
        explanation: 'A retrospective cohort study found no statistically significant velocity difference between ' +
            'microservice-first and comparable monolithic projects, and statistical adjustment did not produce one. That ' +
            'removes velocity from the list of supported benefits. It says nothing about maintainability or scalability, ' +
            'which are the motivations teams actually report.'
    },
    {
        setup: 'A survey shows practitioner beliefs about microservices differing sharply from published advice.',
        question: 'Which one should a reviewer weigh?',
        a: 'The advice alone',
        b: 'The beliefs alone',
        c: 'The gap itself',
        e: 'Neither in review',
        mmr: 400,
        tags: ['Decomposition & Service Boundaries', 'Industry Practice'],
        explanation: 'Microservice systems built in industry vary widely in the practices they adopt and the benefits ' +
            'they achieve, and differ markedly from what the literature advocates. The divergence is the finding. A ' +
            'reviewer who takes only the advice is reviewing an idealisation, and one who takes only current practice has ' +
            'no standard to review against.'
    },
    {
        setup: 'You must state, in one sentence, what your isolation checker established last night.',
        question: 'What is the accurate sentence?',
        a: 'The level holds',
        b: 'The guarantee proven',
        c: 'These cases passed',
        e: 'The vendor vindicated',
        mmr: 400,
        tags: ['Consistency & Its Price', 'Isolation Checking'],
        explanation: 'A checker witnesses violations by generating workloads and injecting faults, which makes a found ' +
            'anomaly conclusive and a clean run conditional on what was generated. Most checkers also cannot handle ' +
            'predicate operations, the boundary between repeatable read and serializable. The honest sentence names the ' +
            'cases rather than the guarantee.'
    },
    {
        setup: 'Your review asks which consistency question CAP was never able to answer.',
        question: 'Which one is it?',
        a: 'Behaviour under partition',
        b: 'Behaviour after failover',
        c: 'Behaviour when healthy',
        e: 'Behaviour under load',
        mmr: 400,
        tags: ['Consistency & Its Price', 'CAP'],
        explanation: 'The consistency and latency trade-off applies even when no network partition is occurring, which ' +
            'is the part of the design space the CAP theorem does not describe. The theorem answers the partition case ' +
            'precisely and imposes nothing outside it, so normal operation is the half that needed a separate result to ' +
            'describe it at all.'
    },
    {
        setup: 'You check whether your one-service-per-team rule actually holds in the commit history.',
        question: 'What do such checks find?',
        a: 'It holds',
        b: 'It mostly holds',
        c: 'It rarely holds',
        e: 'It reverses',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Refactoring Payoff'],
        explanation: 'A study of 38 open-source microservice projects found it rare that the recommended one-service-per-team ' +
            'arrangement exists, with organisational coupling caused mainly by the leaders and major contributors who ' +
            'contribute across several services. The rule describes an intent, and the commit history records what the ' +
            'teams actually did.'
    },
    {
        setup: 'You expect the pattern-bearing classes in an industrial system to be its stable core.',
        question: 'What did measurement show?',
        a: 'They were stable',
        b: 'They were average',
        c: 'They changed most',
        e: 'They were untouched',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Hotspot Files'],
        explanation: 'Analysing 39 versions of an industrial system found that classes participating in design patterns are among ' +
            'the most change-prone, and the relationship survived accounting for class size. Patterns are applied where ' +
            'change is expected, so they sit on the volatile parts by construction rather than causing the churn they are ' +
            'found beside.'
    },
    {
        setup: 'A pattern class in your system is both the most changed and the largest.',
        question: 'Which factor was stronger?',
        a: 'The pattern',
        b: 'Neither measurably',
        c: 'The size',
        e: 'Both equally',
        mmr: 400,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'In the industrial case study, class size had the strongest relationship with the number of changes, ' +
            'and the finding that pattern classes are among the most change-prone held after accounting for it. Both are ' +
            'real and size is the larger term, which is why a pattern-based explanation offered without controlling for ' +
            'size is claiming more than the data supports.'
    },
    {
        setup: 'A practitioner survey estimates the share of development time lost to technical debt.',
        question: 'What figure did it report?',
        a: 'About ten percent',
        b: 'About twenty percent',
        c: 'About thirty-six percent',
        e: 'About sixty percent',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Debt Measurement'],
        explanation: 'A survey of 258 practitioners with 32 follow-up interviews estimated that on average 36 percent of all ' +
            'development time is wasted because of technical debt, with complex architectural design and requirements debt ' +
            'generating the most negative effect. It is a self-estimate rather than a measurement, which is worth saying ' +
            'whenever the number is quoted.'
    },
    {
        setup: 'You study 1,300 systems and ask what ageing does beyond making change slower.',
        question: 'What else does it do?',
        a: 'Reduces licence cost',
        b: 'Improves documentation',
        c: 'Disengages developers',
        e: 'Shortens releases',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Reliability'],
        explanation: 'An econometric study of 19 million changes over 25 years found that atrophy stunts the evolution of systems, ' +
            'makes them more bug-prone, and disengages developers. The last of those is the one least often counted, and it ' +
            'compounds the others: a disengaged team is the one least likely to make the small modularity increments that ' +
            'slow the atrophy down.'
    },
    {
        setup: 'You must forecast which of forty modules will decay next with no issue history to use.',
        question: 'What can the model use?',
        a: 'Commit counts',
        b: 'Author counts',
        c: 'Structure and semantics',
        e: 'Release counts',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Forecasting Decay'],
        explanation: 'Models built from multiple architectural views, both structural and semantic, together with ' +
            'architectural metrics predicted low architectural quality with high performance across 38 versions of five ' +
            'systems, including decay appearing suddenly in a module. Activity counts describe what changed; the views ' +
            'describe how the parts relate, which is what decay is about.'
    },
    {
        setup: 'Your aging system receives its fifteenth modularity improvement in as many years.',
        question: 'What should the plan now include?',
        a: 'A sixteenth improvement',
        b: 'A larger budget',
        c: 'A retirement date',
        e: 'A freeze period',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'System Atrophy'],
        explanation: 'Small increments in modularity are a powerful antidote to atrophy and the antidote gradually loses ' +
            'potency as a system ages, so architectural improvements slow atrophy without stopping it. The authors\' ' +
            'conclusion is that organisations must plan to phase such systems out rather than hope to maintain them, ' +
            'which is a planning item rather than an instruction to stop maintaining.'
    },
    {
        setup: 'A team of identical seniority reports its debt causes and the list looks complete.',
        question: 'What is likely absent?',
        a: 'Their own half',
        b: 'The tooling half',
        c: 'The other half',
        e: 'The costed half',
        mmr: 400,
        tags: ['Architectural Debt Over Time', 'Debt Causes'],
        explanation: 'Experienced developers focus on human factors as causes and external quality attributes as effects, ' +
            'while less experienced developers focus on technical issues and internal quality. A homogeneous team ' +
            'produces a list that is thorough about one half and silent about the other, and silence is what makes it ' +
            'look complete rather than partial.'
    },
    {
        setup: 'You must set a scaling strategy for a workload whose peak is rare and sustained load high.',
        question: 'Which strategy fits?',
        a: 'Scale out only',
        b: 'Scale out first',
        c: 'Scale up mainly',
        e: 'Scale on schedule',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Vertical Scaling'],
        explanation: 'Scaling out carries much lower overhead per instance, while scaling up is more cost-effective in ' +
            'sustaining a heavier sustained workload. A high sustained load with rare peaks is the shape that favours the ' +
            'larger machine for the base, and the finding is silent on the peaks, which is where the other half of the ' +
            'strategy has to come from measurement.'
    },
    {
        setup: 'You benchmark your provider autoscaler against a queueing-theoretic alternative.',
        question: 'Which handled violations better?',
        a: 'Provider defaults',
        b: 'Neither clearly',
        c: 'Queueing theory',
        e: 'Equal results',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Horizontal Scaling'],
        explanation: 'Solutions built on control theory and queueing theory outperformed the autoscalers offered by Amazon Web ' +
            'Services, Google Cloud Platform and Microsoft Azure in most cases, measured on the trade-off between service ' +
            'level violations and optimal resource use. Most cases rather than all is the honest boundary and is still ' +
            'enough to stop treating the default as a ceiling.'
    },
    {
        setup: 'Your autoscaling policy is compared only against the fixed cluster it replaced.',
        question: 'What has not been tested?',
        a: 'Its cost model',
        b: 'Its stability',
        c: 'Its relative standing',
        e: 'Its documentation',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Scaling Policies'],
        explanation: 'A newly proposed policy is seldom compared against the state of the art and is often compared only ' +
            'to static provisioning against a predefined target, which is the criticism the literature makes of itself. ' +
            'Beating a fixed cluster establishes that autoscaling helps here. It leaves untested whether this policy is ' +
            'the one to be running.'
    },
    {
        setup: 'You must brief a finance team on why the same availability costs two different amounts.',
        question: 'What should the briefing name?',
        a: 'The uptime targets',
        b: 'The provider brands',
        c: 'Contract and configuration',
        e: 'The support tiers',
        mmr: 400,
        tags: ['Scaling & Resource Cost', 'Cloud Cost'],
        explanation: 'Cloud enterprises charge different amounts for configurations that meet equivalent service level ' +
            'agreements, driven by contract type, instance type and autoscaling parameters. The targets are equal by ' +
            'construction, so naming them explains nothing. What the briefing has to reach is how the capacity is ' +
            'contracted and how the scaling is configured.'
    }
];
exports.default = distinguishedQuestions;
