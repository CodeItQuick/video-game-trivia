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
    }
];
exports.default = distinguishedQuestions;
