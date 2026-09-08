"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalQuestions = [
    {
        setup: 'Both versions are replicated and scaled out across several instances each.',
        question: 'Which uses resources more efficiently?',
        a: 'The monolith',
        b: 'Both equally',
        c: 'The microservices',
        e: 'Depends on cache',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'Replication'],
        explanation: 'Once the workload is replicated, the microservice version used memory more efficiently, exploited CPU ' +
            'better, and reached its optimal performance with fewer replicas than the monolith needed. This is the opposite ' +
            'of the unreplicated result, where the monolith wins outright. Replication state decides the answer, so any ' +
            'comparison that does not state it is not answerable from the evidence.'
    },
    {
        setup: 'You replicate every microservice and response times still plateau under load.',
        question: 'What is the likely bottleneck?',
        a: 'The database',
        b: 'The network',
        c: 'The API gateway',
        e: 'The service mesh',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'API Gateway'],
        explanation: 'A replicated microservice deployment hits a ceiling when the routing tier is left as a single ' +
            'instance, and its response times fall behind even a replicated monolith at that point. Replicating the gateway ' +
            'lifts the ceiling. It is an easy component to overlook precisely because it holds no business logic, which is ' +
            'also why nobody thinks to scale it.'
    },
    {
        setup: 'Your network is healthy with no partitions. A colleague says consistency costs nothing now.',
        question: 'What still trades against consistency?',
        a: 'Nothing at all',
        b: 'Storage cost',
        c: 'Request latency',
        e: 'Schema flexibility',
        mmr: 300,
        tags: ['Consistency & Its Price', 'CAP'],
        explanation: 'Strong consistency requires replicas to coordinate, and coordination takes time whether or not anything ' +
            'is broken. This is the trade-off PACELC adds to CAP: else, when the system is running normally, the choice is ' +
            'between latency and consistency. Reading CAP as the whole story leads designers to assume normal operation is ' +
            'unconstrained, which is the misapplication its own authors have written about.'
    },
    {
        setup: 'You are choosing one consistency level for your whole application before writing any code.',
        question: 'What do production systems do?',
        a: 'Global levels',
        b: 'Vendor default levels',
        c: 'Per-operation levels',
        e: 'Weakest levels',
        mmr: 300,
        tags: ['Consistency & Its Price', 'Tunable Consistency'],
        explanation: 'Real applications select consistency per operation, because the requirement genuinely differs between ' +
            'writing a payment and rendering a feed. Databases expose this deliberately, and the documented case studies use ' +
            'several levels inside one deployment. Picking a single system-wide level means paying the strongest ' +
            'requirement\'s cost on every operation, or accepting the weakest guarantee on the operations that needed more.'
    },
    {
        setup: 'Strong consistency costs you a fifth of throughput in one region. You go multi-region.',
        question: 'What happens to the cost?',
        a: 'Stays about equal',
        b: 'Falls slightly',
        c: 'Rises severalfold',
        e: 'Rises slightly',
        mmr: 300,
        tags: ['Consistency & Its Price', 'Geographic Distribution'],
        explanation: 'The same cluster split across regions showed read and write latency rising by several hundred percent ' +
            'under strong consistency, against roughly a fifth of throughput when the replicas sat together. Coordination ' +
            'has to cross the physical distance between replicas, and no configuration removes that. Where the replicas are ' +
            'placed moves the cost far more than which consistency level is selected.'
    },
    {
        setup: 'Your microservices are loosely coupled, so a teammate says architectural debt is not a concern.',
        question: 'What debt do practitioners report most?',
        a: 'Duplicated logic',
        b: 'Missing tests',
        c: 'Shared databases',
        e: 'Stale documentation',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Shared Database'],
        explanation: 'Interviews across seven large companies put shared databases and poor API design at the top of the ' +
            'architectural debts found in microservice systems. Both create coupling between the teams the architecture was ' +
            'meant to decouple: a schema change breaks services, and a badly shaped API forces every consumer to move ' +
            'together. Loose coupling is a property of the design, not a property the deployment inherits automatically.'
    },
    {
        setup: 'You run the microservice version and the monolith side by side, neither replicated.',
        question: 'Which consumes more CPU and energy?',
        a: 'The monolith',
        b: 'Both equally',
        c: 'The microservices',
        e: 'Depends on language',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'Energy Cost'],
        explanation: 'Unreplicated, the microservice version consumed more CPU and more energy than the monolith, because the ' +
            'same work now crosses process and network boundaries. Scaled up, that reverses and the microservice version ' +
            'becomes the more efficient of the two. The direction of this answer flips with replication, exactly as the ' +
            'performance comparison does, which is why the deployment shape has to be part of the question.'
    },
    {
        setup: 'Standard advice says split services along business capabilities, so your team plans that.',
        question: 'How do mature teams actually split?',
        a: 'By business capability',
        b: 'By team ownership',
        c: 'By resource consumption',
        e: 'By release cadence',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Service Boundaries'],
        explanation: 'Interviews with teams running microservices commercially for at least two years found them deviating ' +
            'from the standard advice on purpose, cutting services by resource consumption and intended deployment ' +
            'infrastructure instead. Business capability is where the boundary discussion starts and not always where it ' +
            'lands. The same teams credited early shared infrastructure, rather than any decomposition rule, for their success.'
    },
    {
        setup: 'You budget a microservice migration as a refactoring project with a fixed technical scope.',
        question: 'What does that budget miss?',
        a: 'Testing effort',
        b: 'Licence costs',
        c: 'Organisational change',
        e: 'Documentation work',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Migration Effort'],
        explanation: 'Studies of real migrations describe a long-running change to how the organisation works, not a bounded ' +
            'refactoring. A large share of the effort goes into supporting infrastructure and into changing the paradigm the ' +
            'team develops under, and the architectural work itself is iterative across both business and technical ' +
            'understanding. Budgeting only the code change budgets the smaller half.'
    },
    {
        setup: 'You look for a standard benchmark to judge whether your decomposition was any good.',
        question: 'What does the literature offer?',
        a: 'Three main standards',
        b: 'One dominant standard',
        c: 'No agreed standard',
        e: 'An ISO standard',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Decomposition Tooling'],
        explanation: 'Systematic reviews of decomposition research report that standardised metrics, datasets and baselines ' +
            'have not been established, and that tool support is thin. There is no accepted way to say one decomposition is ' +
            'better than another. That is worth knowing before quoting any tool\'s quality score, and it means the ' +
            'justification for a particular split has to be made on your own terms rather than borrowed.'
    },
    {
        setup: 'You look for evidence that past migrations delivered the scalability and maintainability teams sought.',
        question: 'What do the studies report?',
        a: 'Consistent delivery',
        b: 'Consistent failure',
        c: 'Scarce assessment',
        e: 'Mixed measurements',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Migration Outcomes'],
        explanation: 'Scalability and maintainability are what drives teams to migrate, and a review found that few ' +
            'studies actually assess whether the migration delivered either. That is a gap in the literature rather than a ' +
            'finding that migrations fail. It does mean that a business case built on published outcomes is resting on ' +
            'motivations that were recorded and results that were not.'
    },
    {
        setup: 'Your plan stops at a modular monolith first, expecting to defer the migration cost.',
        question: 'What does the case study show?',
        a: 'Cost deferred fully',
        b: 'Cost deferred mostly',
        c: 'Cost already significant',
        e: 'Cost only later',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Modular Monolith'],
        explanation: 'Migration effort and performance cost were already significant at the intermediate step of a modular ' +
            'monolith, before any move to separate services. The modular monolith is often sold as the cheap half of the ' +
            'journey. It is a real architectural change with a real bill, and treating it as a free staging post ' +
            'underestimates the work twice over.'
    },
    {
        setup: 'You split one component into two services deployed on separate machines.',
        question: 'What grows with that split?',
        a: 'Only deployment work',
        b: 'Only build time',
        c: 'Communication overhead',
        e: 'Nothing measurable',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Granularity'],
        explanation: 'Evaluating one application at several granularities across one and two virtual machines showed that ' +
            'decoupling, while good for modularity and maintenance, significantly increases inter-process and cross-machine ' +
            'communication, which costs performance and scalability. The overhead scales with how chatty the split is, so ' +
            'the boundary you choose decides the size of the bill.'
    },
    {
        setup: 'Your transactions come from a fixed set of programs, and you run them at read committed.',
        question: 'When does that match serializability?',
        a: 'Never in practice',
        b: 'Only under load',
        c: 'When robustness holds',
        e: 'Only with retries',
        mmr: 300,
        tags: ['Consistency & Its Price', 'Isolation Levels'],
        explanation: 'For a fixed set of transaction programs, read committed can provide the same guarantees as ' +
            'serializability, a property called robustness. Not every anomaly a weak level permits can actually be realised ' +
            'by the programs an application runs. The level a workload needs is therefore a property of the workload, and ' +
            'robustness has to be tested rather than assumed.'
    },
    {
        setup: 'You add one new transaction type to an application already running at read committed.',
        question: 'What can that do?',
        a: 'Nothing measurable',
        b: 'Only slow writes',
        c: 'Change anomaly counts',
        e: 'Only affect reads',
        mmr: 300,
        tags: ['Consistency & Its Price', 'Anomalies'],
        explanation: 'Runtime detection across multi-tier applications showed that introducing a new transaction type can ' +
            'have a dramatic effect on the number of consistency anomalies at a given isolation level. The anomaly count is ' +
            'a property of the transaction mix rather than of the level alone, which is why it can be quantified at runtime ' +
            'but not predicted from the configuration.'
    },
    {
        setup: 'A checker reports your database honours serializability across every history it generated.',
        question: 'What may it not have checked?',
        a: 'Lost updates',
        b: 'Read skew',
        c: 'Predicate operations',
        e: 'Long transactions',
        mmr: 300,
        tags: ['Consistency & Its Price', 'Isolation Checking'],
        explanation: 'Most isolation checkers cannot handle predicate operations, which are common in real workloads and ' +
            'are what distinguishes repeatable read from serializable. A database can therefore pass a check and still be ' +
            'wrong at exactly that boundary. This is a limit of the tools rather than a property of the databases, and it ' +
            'is the reason a clean report is weaker evidence than it looks.'
    },
    {
        setup: 'You cite the pattern catalogue as evidence that patterns transfer design knowledge reliably.',
        question: 'What did the mapping conclude?',
        a: 'Claims well supported',
        b: 'Claims mostly supported',
        c: 'Support largely absent',
        e: 'Claims disproven outright',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'A systematic mapping of the 23 catalogued patterns, searching the literature to 2009, found no firm ' +
            'support for any of the claims made for patterns in general. There was some support for their usefulness as a ' +
            'framework during maintenance and qualitative indication that they do not help novices learn design. Only ' +
            'eleven formal experiments existed to review, which is the boundary on the conclusion.'
    },
    {
        setup: 'You review three years of defect data for classes participating in different design patterns.',
        question: 'How do defect rates compare?',
        a: 'Uniformly low',
        b: 'Uniformly high',
        c: 'Widely separated',
        e: 'Slightly separated',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'A case study of a 500,000-line commercial product over three years found defect rates ranging from 63 ' +
            'to 154 percent of the average rate depending on which pattern a class participated in. Observer and Singleton ' +
            'correlated with larger structures and higher defect counts, Factory with more compact code and lower ones. The ' +
            'ranking is per pattern and does not generalise to a project average.'
    },
    {
        setup: 'You expect the classes that follow patterns to be the stable ones in your system.',
        question: 'What did the case study find?',
        a: 'The stablest classes',
        b: 'The average classes',
        c: 'The most changed',
        e: 'The smallest classes',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'Analysing 39 versions of an industrial system found that classes participating in design patterns are ' +
            'among the most change-prone in the system, and the relationship survives accounting for class size, which had ' +
            'the strongest relationship with change on its own. Patterns are applied to the parts of a system expected to ' +
            'change, so they mark volatility rather than causing it.'
    },
    {
        setup: 'You must place a limited refactoring budget across a codebase of twenty thousand components.',
        question: 'Where does the cost concentrate?',
        a: 'Evenly throughout',
        b: 'In the newest',
        c: 'In a few',
        e: 'In the largest',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Maintenance Cost'],
        explanation: 'Tightly coupled components cost significantly more to maintain than loosely coupled ones, and a small ' +
            'number of components generate a large proportion of total maintenance cost. Spreading a budget evenly is ' +
            'therefore the one allocation the evidence rules out. The finding is correlational and is drawn from ' +
            'component-level coupling in large codebases.'
    },
    {
        setup: 'A handful of your files are connected through design flaws and change together constantly.',
        question: 'What share of effort do they take?',
        a: 'Their proportional share',
        b: 'Slightly more',
        c: 'Far more',
        e: 'Slightly less',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Hotspot Files'],
        explanation: 'A small share of a project\'s files, when architecturally connected through design flaws, accounts ' +
            'for a large share of its maintenance effort. The qualifier carries the finding: it is not that small files ' +
            'cost more, but that files joined by a flaw behave as one expensive unit. Finding them means looking at the ' +
            'connections rather than at the files.'
    },
    {
        setup: 'You want to know which modules will decay before the decay actually happens.',
        question: 'What did the models achieve?',
        a: 'Little useful signal',
        b: 'Signal after decay',
        c: 'Reliable early prediction',
        e: 'Signal for size',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'Forecasting Decay'],
        explanation: 'Models built from multiple architectural views, both structural and semantic, predicted low ' +
            'architectural quality with high performance across 38 versions of five systems, including cases where decay ' +
            'appeared suddenly in a module. What is predicted is architectural quality, which is a proxy for decay rather ' +
            'than decay itself, so the value is in aiming maintenance rather than in the number.'
    },
    {
        setup: 'You study 1,300 systems as they age across twenty-five years of accumulated changes.',
        question: 'What does atrophy produce?',
        a: 'Slower onboarding only',
        b: 'Higher licence costs',
        c: 'Bugs and disengagement',
        e: 'Longer release notes',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'System Atrophy'],
        explanation: 'An econometric study of 19 million changes found that atrophy stunts the evolution of systems, makes ' +
            'them more bug-prone and disengages developers. It also makes new systems harder to introduce alongside them, ' +
            'because integration is harder and the upkeep of the old system cannibalises the resources the new one needs. ' +
            'The cost is organisational as well as technical.'
    },
    {
        setup: 'You plan a large architectural refactor to arrest the decay of an aging system.',
        question: 'What does the evidence suggest?',
        a: 'It stops decay',
        b: 'It reverses decay',
        c: 'It slows decay',
        e: 'It accelerates decay',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'System Atrophy'],
        explanation: 'Small increments in modularity as a system evolves are a powerful antidote to atrophy, and the ' +
            'antidote gradually loses potency as the system ages further. Architectural improvements slow atrophy but do ' +
            'not stop it. The authors\' conclusion is uncomfortable and worth stating plainly: organisations must plan to ' +
            'phase systems out rather than hope to maintain them indefinitely.'
    },
    {
        setup: 'You search two OpenStack projects for where architecture erosion is first discussed.',
        question: 'Where did it surface?',
        a: 'In design docs',
        b: 'In incident reports',
        c: 'In code reviews',
        e: 'In retrospectives',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'Erosion Symptoms'],
        explanation: 'Checking 21,274 review comments by hand found 502 that discuss erosion, most often architectural ' +
            'violation, duplicate functionality and cyclic dependency. The share is small but notable, and most reviews ' +
            'that identified a symptom led to its removal. Code review is therefore a practical detector of erosion, ' +
            'available before any static analysis is bought.'
    },
    {
        setup: 'You must choose which architectural debts to pay down first in a large system.',
        question: 'Which ones repay the effort?',
        a: 'The oldest ones',
        b: 'The largest ones',
        c: 'The exponential ones',
        e: 'The newest ones',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'Debt Interest'],
        explanation: 'Most architectural debts accrue interest at a stable linear rate, while a minority accrue at an ' +
            'exponential rate. The minority is what makes prioritising worth doing at all: if every debt grew linearly, ' +
            'paying them in any order would cost the same. Age and size are the properties that are easy to see and are not ' +
            'the ones that decide the bill.'
    },
    {
        setup: 'You measure where CPU time goes in a serverless deployment under a replayed real workload.',
        question: 'What consumes a large share?',
        a: 'Request handling only',
        b: 'Logging and tracing',
        c: 'Instance churn',
        e: 'Network encryption',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'Serverless'],
        explanation: 'Serverless systems spend the equivalent of 10 to 40 percent of request-handling CPU cycles on ' +
            'instance churn, most of it on worker nodes, and allocate two to ten times more memory than is actively used. ' +
            'The scaling policy is not free machinery around the work. It is a measurable fraction of the work.'
    },
    {
        setup: 'You tune the scaling policy to cut that churn overhead out of your bill.',
        question: 'What happens to performance?',
        a: 'It stays flat',
        b: 'It improves slightly',
        c: 'It degrades notably',
        e: 'It improves sharply',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'Serverless'],
        explanation: 'Reducing serverless scaling overhead typically results in significant performance degradation in ' +
            'current systems, so the overhead is a trade rather than pure waste. The authors read that as a call for new ' +
            'cost-efficient policies rather than as a fixed law. For a team today it means the churn is buying latency, and ' +
            'the saving has a price attached.'
    },
    {
        setup: 'A benchmark runs a monolith and its service split on one machine with no replication.',
        question: 'Which wins under that setup?',
        a: 'The service split',
        b: 'Neither clearly',
        c: 'The monolith',
        e: 'Both identically',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Monolith'],
        explanation: 'On a single machine, a monolith outperforms an equivalent microservice-based implementation of the ' +
            'same application. The qualifier is the whole finding: once both are replicated and scaled out, the service ' +
            'version is more efficient in memory and CPU. A benchmark that omits the replication regime has not asked a ' +
            'question the evidence can answer.'
    },
    {
        setup: 'Your decomposition is done and the services now talk constantly across the network.',
        question: 'What did reviews rank hardest?',
        a: 'Naming the services',
        b: 'Sizing the services',
        c: 'Communication and data',
        e: 'Deploying the services',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Inter-Service Communication'],
        explanation: 'Reviews of migration cases put inter-service communication and database decomposition at the top of ' +
            'the difficulty list, above identifying the boundaries. The published research concentrates on the split ' +
            'itself, which is the part with tooling and diagrams. What teams report struggling with afterwards is the ' +
            'traffic and the data those boundaries created.'
    },
    {
        setup: 'You want to publish how well your decomposition went, measured against a standard baseline.',
        question: 'What stops you?',
        a: 'Missing tooling',
        b: 'Missing budget',
        c: 'Missing baselines',
        e: 'Missing reviewers',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Decomposition Tooling'],
        explanation: 'Monolith decomposition remains immature as a practice: standardised metrics, datasets and baselines ' +
            'have not been established and tool support is thin. There is nothing to measure against, so a claim that one ' +
            'decomposition is better than another has no agreed instrument behind it. That is a statement about the field ' +
            'rather than about any one team.'
    },
    {
        setup: 'Two companies adopt microservices and report very different benefits from doing so.',
        question: 'How unusual is that?',
        a: 'Highly unusual',
        b: 'Mildly unusual',
        c: 'Entirely typical',
        e: 'Never reported',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Industry Practice'],
        explanation: 'Microservice systems built in industry vary widely in the practices they adopt and in the benefits ' +
            'they achieve, and differ markedly from what the literature advocates. The variation is the finding rather than ' +
            'noise around one. It means a reported benefit is evidence that somebody achieved it, not evidence that the ' +
            'style delivers it.'
    },
    {
        setup: 'A benchmark reports strong consistency costing a fifth of throughput on your cluster shape.',
        question: 'Against which setting?',
        a: 'Against no replication',
        b: 'Against read committed',
        c: 'Against eventual consistency',
        e: 'Against snapshot isolation',
        mmr: 300,
        tags: ['Consistency & Its Price', 'Throughput'],
        explanation: 'The 10 to 25 percent figure is measured against eventual consistency in single-region deployments of ' +
            'three-replica NoSQL clusters. Every part of that sentence is load-bearing. Quoted against a different ' +
            'baseline, a different cluster shape or a multi-region deployment, the number is not wrong so much as about ' +
            'something else.'
    },
    {
        setup: 'Your multi-region cluster shows latency several hundred percent above the single-region one.',
        question: 'What would reduce it most?',
        a: 'Weaker consistency alone',
        b: 'More replicas',
        c: 'Fewer regions',
        e: 'Larger instances',
        mmr: 300,
        tags: ['Consistency & Its Price', 'Geographic Distribution'],
        explanation: 'Geographic distribution, not the consistency setting alone, is what makes strong consistency ' +
            'expensive: the same three-replica cluster cost about 22 percent centralised and showed several hundred percent ' +
            'higher read and write latency spread across regions. Weakening consistency helps and addresses the smaller ' +
            'term. The distance between replicas is the larger one.'
    },
    {
        setup: 'Your network has no partition and a reviewer asks which CAP property you gave up.',
        question: 'What is the right answer?',
        a: 'Availability',
        b: 'Consistency',
        c: 'Nothing yet',
        e: 'Partition tolerance',
        mmr: 300,
        tags: ['Consistency & Its Price', 'CAP'],
        explanation: 'The CAP theorem constrains a system only while a partition is occurring, and imposes no restriction ' +
            'on its capabilities during normal operation. The question assumes a permanent surrender that the theorem does ' +
            'not require. What does still apply outside a partition is the consistency and latency trade-off, which is the ' +
            'part of the space CAP does not describe.'
    },
    {
        setup: 'A checker runs against your database for a week and reports no isolation violations.',
        question: 'What has that established?',
        a: 'The level holds',
        b: 'The level fails',
        c: 'Very little',
        e: 'The docs erred',
        mmr: 300,
        tags: ['Consistency & Its Price', 'Isolation Checking'],
        explanation: 'Checkers have found isolation violations in production databases that advertise the level they ' +
            'violate, which makes a found anomaly strong evidence. The absence of one is weak evidence in the other ' +
            'direction: it depends on the workload generated, the faults injected, and whether the checker can handle ' +
            'predicate operations at all. Most cannot.'
    },
    {
        setup: 'Another team reports halving maintenance cost by refactoring, and you copy their estimate.',
        question: 'What have you imported?',
        a: 'Their team size',
        b: 'Their tooling choice',
        c: 'Their architecture shape',
        e: 'Their release cadence',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Refactoring Payoff'],
        explanation: 'The maintenance benefit available from refactoring depends on the shape of the existing architecture ' +
            'and differs sharply between hierarchical and core-periphery designs. Their number came with their ' +
            'architecture attached. Borrowing the figure borrows the assumption that yours is shaped the same way, which is ' +
            'the assumption nobody states out loud.'
    },
    {
        setup: 'You want to find the files that actually drive your maintenance bill.',
        question: 'What should you look at?',
        a: 'The largest files',
        b: 'The oldest files',
        c: 'The connected files',
        e: 'The newest files',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Hotspot Files'],
        explanation: 'A small share of a project\'s files, when architecturally connected through design flaws, accounts ' +
            'for a large share of its maintenance effort. Size, age and novelty are the properties that are easy to sort ' +
            'by. The property that predicts the bill is how the files are joined to each other, which needs the dependency ' +
            'structure rather than a directory listing.'
    },
    {
        setup: 'A pattern would fit here, and you have no specific problem it solves.',
        question: 'What does the evidence advise?',
        a: 'Apply it anyway',
        b: 'Apply it partially',
        c: 'Leave it out',
        e: 'Apply it later',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'Design patterns in practice impact several quality attributes negatively during maintenance and ' +
            'evolution, and a systematic mapping found no firm support for the general claims made for them. Applied to a ' +
            'problem they solve, patterns earn the complexity they add. Applied because they would fit, they are ' +
            'complexity with nothing on the other side of the ledger.'
    },
    {
        setup: 'A linter finds your code debt in minutes and misses the architectural debt entirely.',
        question: 'Why is the second harder?',
        a: 'It is rarer',
        b: 'It is newer',
        c: 'It spans dependencies',
        e: 'It is smaller',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'Debt Detection'],
        explanation: 'Architectural debt is much harder to detect and far more expensive to remediate than code-level debt, ' +
            'because it propagates through architectural dependencies rather than sitting inside a file. A rule that reads ' +
            'one file at a time cannot see a problem whose whole nature is the relationship between several. That is the ' +
            'mechanism, and it is why the two need different tools.'
    },
    {
        setup: 'Your debt tool and your developers disagree about how much debt the system carries.',
        question: 'Which should you trust?',
        a: 'The tool alone',
        b: 'The developers alone',
        c: 'Neither alone',
        e: 'The newer figure',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'Debt Measurement'],
        explanation: 'Across fourteen production-grade products the measured debt and the self-admitted debt differed ' +
            'significantly, and the authors urge teams not to rely on the measurement alone. Tools are strong on low-level ' +
            'rule violations and weak on higher-level design decisions. Developers know the second kind and forget the ' +
            'first. The disagreement is information rather than an error.'
    },
    {
        setup: 'You must choose which of two modules gets the next feature, one clean and one debt-laden.',
        question: 'What does the choice affect?',
        a: 'Only the estimate',
        b: 'Only the review',
        c: 'The debt added',
        e: 'Only the tests',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'Broken Windows'],
        explanation: 'A controlled experiment found that working in a high-debt system made developers significantly more ' +
            'likely to reimplement rather than reuse, to choose non-descriptive names, and to introduce further smells. ' +
            'The choice of where the work lands therefore changes how much new debt the work creates, which is a cost the ' +
            'estimate never carries.'
    },
    {
        setup: 'You want to predict which modules will decay before the decay is visible.',
        question: 'What do the models use?',
        a: 'Only issue counts',
        b: 'Only commit counts',
        c: 'Architectural views',
        e: 'Only team size',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'Forecasting Decay'],
        explanation: 'Models built from multiple architectural views, both structural and semantic, together with ' +
            'architectural metrics, predicted low architectural quality with high performance across 38 versions of five ' +
            'systems. Activity counts alone are a weaker signal because they describe what changed rather than how the ' +
            'parts are joined. What is forecast is a proxy for decay rather than decay itself.'
    },
    {
        setup: 'A colleague asks at how many instances scaling out stops helping your service.',
        question: 'What is the truthful answer?',
        a: 'Sixteen instances',
        b: 'Thirty-two instances',
        c: 'Workload-specific',
        e: 'Sixty-four instances',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'Horizontal Scaling'],
        explanation: 'Scaling out beyond a certain number of instances degrades application performance rather than ' +
            'improving it, and the count where that turns is workload-specific rather than a fixed number. The finding ' +
            'tells you the knee exists and that it must be measured for. Quoting an instance count from another system is ' +
            'quoting their workload.'
    },
    {
        setup: 'You compare energy use between a monolith and its service split and want the test fair.',
        question: 'What must be held equal?',
        a: 'Language and tooling',
        b: 'Team and process',
        c: 'Workload and replication',
        e: 'Hardware and region',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'Energy Cost'],
        explanation: 'Microservice deployments consume more CPU and more energy than the equivalent monolith when the ' +
            'services are not replicated, and the comparison holds the workload equivalent so the extra is the cost of the ' +
            'architecture. Replication is what reverses the result, so a test that varies it is measuring two things at ' +
            'once and will report whichever regime it happened to choose.'
    },
    {
        setup: 'A routing anomaly distorts the metrics your autoscaler reads for an hour.',
        question: 'Which way does it err?',
        a: 'Towards over-provisioning',
        b: 'Towards no change',
        c: 'Towards under-provisioning',
        e: 'Towards oscillation',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'Autoscaling'],
        explanation: 'Controlled fault injection found that routing anomalies consistently bias autoscalers towards ' +
            'insufficient resource allocation, while storage faults generate the largest cost overhead in the other ' +
            'direction. Horizontal scaling is the more susceptible of the two modes, particularly near threshold ' +
            'boundaries. An autoscaler cannot distinguish a failure artefact from real demand unless it is built to.'
    },
    {
        setup: 'You want the large-platform case studies to apply to your own migration decision.',
        question: 'What would have to be true?',
        a: 'Similar tooling',
        b: 'Similar team size',
        c: 'Vertical scaling exhausted',
        e: 'Similar language',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Migration Motivation'],
        explanation: 'The evidence does not support extrapolating large-platform benefits to systems that can still be ' +
            'scaled vertically. The condition that transfers the case study is therefore the one about capacity rather ' +
            'than any resemblance in staffing or stack. Once a single machine genuinely will not do, you are inside the ' +
            'regime those platforms were operating in.'
    },
    {
        setup: 'The domain-driven design studies you cite all report improvements to the systems they describe.',
        question: 'What do many of them lack?',
        a: 'Peer review',
        b: 'Named authors',
        c: 'Empirical evidence',
        e: 'Recent publication',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Domain-Driven Design'],
        explanation: 'Domain-driven design is reported to improve systems and is widely applied to microservice ' +
            'decomposition, but a substantial share of the studies reporting that improvement lack empirical evidence for ' +
            'it. Reports are not measurements. The practice may be sound and the literature currently cannot tell you ' +
            'whether it is, which is a different claim from saying it fails.'
    },
    {
        setup: 'A mature team tells you it deliberately writes every service in one language.',
        question: 'What reason do they give?',
        a: 'Hiring is easier',
        b: 'Tooling is cheaper',
        c: 'Reuse survives',
        e: 'Reviews are faster',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Polyglot Persistence'],
        explanation: 'Most industrial microservice systems do not exhibit the technological diversity expected of the ' +
            'style, and mature teams report refraining from multiple languages on purpose because that practice hinders ' +
            'reuse opportunities across services. The freedom is real and is declined for a stated reason rather than ' +
            'through inertia, which is what makes the refusal evidence rather than an anecdote.'
    },
    {
        setup: 'You plan to build shared infrastructure once enough services exist to justify it.',
        question: 'When did successful teams build it?',
        a: 'After ten services',
        b: 'After the migration',
        c: 'Early in development',
        e: 'After an incident',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Shared Infrastructure'],
        explanation: 'Teams that succeeded with microservices identified robust shared infrastructural support established ' +
            'early in the development process as a main contributing factor. Waiting for the justification means every ' +
            'service built before it carries its own arrangements, and those arrangements are what the shared layer then ' +
            'has to replace. These are teams that succeeded, so survivorship applies.'
    },
    {
        setup: 'You must pick a database and you care about both throughput and latency.',
        question: 'How many decisions is that?',
        a: 'One decision',
        b: 'None, they align',
        c: 'Two decisions',
        e: 'Three decisions',
        mmr: 300,
        tags: ['Consistency & Its Price', 'Database Selection'],
        explanation: 'Benchmarking three NoSQL products on the same workload and hardware changed throughput by an order ' +
            'of magnitude, and the highest-throughput product was not the lowest-latency one. The two properties do not ' +
            'travel together, so choosing for one is choosing against the other unless the workload happens to be served ' +
            'well by the same product on both.'
    },
    {
        setup: 'You settle on one strong consistency level for every operation in the deployment.',
        question: 'What does that cost you?',
        a: 'Nothing measurable',
        b: 'Only storage',
        c: 'Throughput everywhere',
        e: 'Only durability',
        mmr: 300,
        tags: ['Consistency & Its Price', 'Tunable Consistency'],
        explanation: 'Consistency requirements are per-operation rather than per-system in practice, and production ' +
            'applications use several levels within one deployment. A single strong setting pays the coordination cost on ' +
            'every operation, including the ones that would have tolerated staleness. The bill lands as throughput, which ' +
            'is the figure the benchmarks measure.'
    },
    {
        setup: 'A reviewer asks what the CAP theorem permits your system to do outside a partition.',
        question: 'What is the answer?',
        a: 'Very little',
        b: 'Only reads',
        c: 'Anything',
        e: 'Only writes',
        mmr: 300,
        tags: ['Consistency & Its Price', 'CAP'],
        explanation: 'The CAP theorem constrains a system only while a partition is occurring and imposes no restriction ' +
            'on its capabilities during normal operation. What does still apply is the consistency and latency trade-off, ' +
            'which is a different constraint from a different result. Treating CAP as a permanent budget of two properties ' +
            'is the misreading its own authors have written about.'
    },
    {
        setup: 'You want a framework for reasoning about consistency that survives a careful review.',
        question: 'What should you reach for?',
        a: 'CAP alone',
        b: 'BASE alone',
        c: 'PACELC and measurement',
        e: 'Vendor guidance',
        mmr: 300,
        tags: ['Consistency & Its Price', 'CAP Critique'],
        explanation: 'CAP\'s definitions are ambiguous and its formalisation contested enough that its usefulness as a ' +
            'practical reasoning tool is disputed. PACELC describes both the partition case and normal operation, and the ' +
            'measured costs of consistency settings vary so widely by product, workload and geography that a framework ' +
            'alone was never going to be enough.'
    },
    {
        setup: 'Two teams with different architectures each plan the same refactoring investment.',
        question: 'What differs between them?',
        a: 'The effort required',
        b: 'The tooling needed',
        c: 'The benefit available',
        e: 'The review burden',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Refactoring Payoff'],
        explanation: 'The maintenance benefit available from refactoring depends on the shape of the existing architecture ' +
            'and differs sharply between hierarchical and core-periphery designs. The same investment buys different ' +
            'amounts in the two shapes. That is why a payoff estimate borrowed from another team is really an assumption ' +
            'about your architecture wearing the disguise of a number.'
    },
    {
        setup: 'You look for the files driving maintenance cost and find they are not the biggest ones.',
        question: 'What joins them instead?',
        a: 'Shared authors',
        b: 'Shared directories',
        c: 'Design flaws',
        e: 'Shared naming',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Hotspot Files'],
        explanation: 'A small share of a project\'s files, when architecturally connected through design flaws, accounts ' +
            'for a large share of its maintenance effort. The qualifier does the work: the files are expensive because of ' +
            'how they are joined, not because of where they sit or who wrote them. Finding them needs the dependency ' +
            'structure and the revision history together.'
    },
    {
        setup: 'You suspect your service boundaries and team boundaries have drifted apart.',
        question: 'How would you detect that?',
        a: 'Read the diagram',
        b: 'Survey the leads',
        c: 'Compare both structures',
        e: 'Count the services',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Conway Misalignment'],
        explanation: 'Misalignment between architectural structure and organisational structure worsens technical debt ' +
            'accumulation in microservice systems. Neither structure is wrong on its own, so neither can be inspected ' +
            'alone to find the problem. The measurement is the comparison, and the evidence for it comes from contribution ' +
            'data rather than from anyone\'s account of who owns what.'
    },
    {
        setup: 'Modular maintenance cuts the failures your local errors were causing.',
        question: 'Which failures rise instead?',
        a: 'Configuration failures',
        b: 'Deployment failures',
        c: 'Interaction failures',
        e: 'Hardware failures',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Modular Maintenance'],
        explanation: 'Modular maintenance is markedly more effective than architectural maintenance at reducing failures ' +
            'caused by local errors, while increasing failures arising from the interactions it does not address. Fixing ' +
            'the parts leaves the joins, and the joins are where the remaining failures come from. The total does not ' +
            'move so much as change character.'
    },
    {
        setup: 'You need to find the minority of debts that accrue interest exponentially.',
        question: 'What identifies them?',
        a: 'Their age',
        b: 'Their file count',
        c: 'Their growth rate',
        e: 'Their author count',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'Debt Interest'],
        explanation: 'Most architectural debts accrue interest at a stable linear rate while a minority accrue ' +
            'exponentially, and it is the minority that repays prioritisation. What separates them is how the cost has ' +
            'moved over time rather than any static property, so identifying them needs history. Age and size are the ' +
            'properties easiest to sort by and are not the ones that decide the bill.'
    },
    {
        setup: 'Your microservice system accrues debt fast despite the loose coupling it was built for.',
        question: 'Which debts dominate the reports?',
        a: 'Duplicated logic',
        b: 'Missing tests',
        c: 'Databases and APIs',
        e: 'Outdated libraries',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'Microservice Debt'],
        explanation: 'Shared databases and poor API design are the architectural debts practitioners most often report in ' +
            'microservice systems, and both create coupling between teams. The style is promised loose coupling and is ' +
            'nonetheless notably vulnerable to debt, cycling rapidly through accumulation and repayment. The debts that ' +
            'dominate are the ones that reintroduce exactly what the split was meant to remove.'
    },
    {
        setup: 'You want to argue that debt threatens the system rather than only the team building it.',
        question: 'What evidence supports that?',
        a: 'Morale surveys',
        b: 'Velocity charts',
        c: 'Reliability over years',
        e: 'Review durations',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'Reliability'],
        explanation: 'A competing risks analysis found that technical debt measurably reduces the reliability of ' +
            'enterprise systems over a multi-year lifecycle. Morale and velocity are real costs and they land on the ' +
            'people doing the work, which is an argument for the team. Reliability lands on the people depending on the ' +
            'system, which is the argument that reaches a different audience.'
    },
    {
        setup: 'You add instances past the knee and the response time rises rather than falls.',
        question: 'What is consuming the gain?',
        a: 'Instance startup',
        b: 'Storage contention',
        c: 'Coordination overhead',
        e: 'Image pulling',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'Horizontal Scaling'],
        explanation: 'Scaling out beyond a certain number of instances degrades application performance rather than ' +
            'improving it, as coordination and communication grow with the instance count until they dominate the capacity ' +
            'added. The count where that turns is workload-specific rather than fixed, so the useful conclusion is to ' +
            'watch for the knee rather than to expect it anywhere in particular.'
    },
    {
        setup: 'Both architectures are replicated and you compare how many replicas each needs.',
        question: 'Which needs fewer?',
        a: 'The monolith',
        b: 'Neither clearly',
        c: 'The service version',
        e: 'Both alike',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'Replication'],
        explanation: 'Once replicated and scaled out, the microservice architecture is more efficient in memory and CPU ' +
            'use and reaches optimal performance with fewer replicas than the monolith. Replica count is the practical ' +
            'form of that efficiency, because it is what appears on the bill. Unreplicated, the comparison runs the other ' +
            'way on every measure.'
    },
    {
        setup: 'Every service in your deployment is replicated and throughput still will not rise.',
        question: 'Why does the gateway matter?',
        a: 'It holds state',
        b: 'It logs everything',
        c: 'Everything passes through',
        e: 'It terminates TLS',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'API Gateway'],
        explanation: 'A replicated microservice deployment reaches a performance ceiling unless the API gateway is ' +
            'replicated too, at which point the gateway becomes the bottleneck. Every request crosses it, so its capacity ' +
            'caps the whole deployment regardless of how many replicas sit behind it. The finding holds while it is the ' +
            'single unreplicated component, which is what makes the symptom recognisable.'
    },
    {
        setup: 'You benchmark a monolith against its service split and forget to record the machine count.',
        question: 'What is the result worth?',
        a: 'Fully usable',
        b: 'Usable for planning',
        c: 'Not interpretable',
        e: 'Usable with caveats',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Monolith'],
        explanation: 'On a single machine the monolith wins, and once replicated and scaled out the service version does, ' +
            'on memory and CPU and on replicas needed. The two findings are equally supported and point opposite ways, so ' +
            'a benchmark that does not record which regime it ran in has produced a number that cannot be attached to ' +
            'either claim.'
    },
    {
        setup: 'Your platform is genuinely past what one machine can serve and you cite the case studies.',
        question: 'How well do they apply now?',
        a: 'Barely better',
        b: 'Slightly better',
        c: 'Much better',
        e: 'Not differently',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Migration Motivation'],
        explanation: 'The evidence does not support extrapolating large-platform benefits to systems that can still be ' +
            'scaled vertically, which makes exhausting vertical scaling the condition that brings the case studies into ' +
            'range. Once you are in the regime those platforms were operating in, their experience is about your ' +
            'situation rather than about a much larger one.'
    },
    {
        setup: 'A modular monolith is proposed as a reversible first step with little committed cost.',
        question: 'Which half of that is wrong?',
        a: 'Reversible',
        b: 'First',
        c: 'Little cost',
        e: 'Proposed',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Modular Monolith'],
        explanation: 'Migration effort and performance cost are already significant at the modular monolith step, before ' +
            'any move to separate services. Reversibility is a fair claim about the architecture. The cost claim is the ' +
            'one the case study contradicts, and it is the half a plan usually leans on when it sequences the work this ' +
            'way.'
    },
    {
        setup: 'A domain-driven design study reports better modularity and offers no measurements.',
        question: 'How should you weigh it?',
        a: 'As strong evidence',
        b: 'As a refutation',
        c: 'As a report',
        e: 'As a measurement',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Domain-Driven Design'],
        explanation: 'Domain-driven design is widely applied to microservice decomposition and reported to improve ' +
            'systems, and a substantial share of the studies reporting that lack empirical evidence. A report of ' +
            'improvement is worth something: it records practitioner experience. What it is not is the measurement it is ' +
            'routinely cited as, and the ledger grades it accordingly.'
    },
    {
        setup: 'Your system is healthy and you want to know what limits its response time today.',
        question: 'Which trade-off is live?',
        a: 'Availability against consistency',
        b: 'Durability against cost',
        c: 'Latency against consistency',
        e: 'Throughput against storage',
        mmr: 300,
        tags: ['Consistency & Its Price', 'CAP'],
        explanation: 'The consistency and latency trade-off applies even when no partition is occurring, which is the part ' +
            'of the design space the CAP theorem does not describe. Availability against consistency is the partition-time ' +
            'trade and it is not live on a healthy network. PACELC names both halves, and the second is where a system ' +
            'spends nearly all of its life.'
    },
    {
        setup: 'A reviewer asks you to name what CAP forbids while your network is behaving.',
        question: 'What is the correct reply?',
        a: 'One property',
        b: 'Two properties',
        c: 'No properties',
        e: 'All three properties',
        mmr: 300,
        tags: ['Consistency & Its Price', 'CAP'],
        explanation: 'The CAP theorem constrains a system only while a partition is occurring and imposes no restriction ' +
            'on its capabilities during normal operation. Reading it as a permanent budget of two out of three is the ' +
            'misapplication its own authors have written about. The constraint that does apply outside a partition comes ' +
            'from a different result.'
    },
    {
        setup: 'You handle partitions explicitly and a colleague says you have therefore beaten CAP.',
        question: 'What have you actually gained?',
        a: 'Complete freedom',
        b: 'Partition immunity',
        c: 'Tunable trade-offs',
        e: 'Guaranteed availability',
        mmr: 300,
        tags: ['Consistency & Its Price', 'CAP'],
        explanation: 'By handling partitions explicitly a designer can trade off all three properties rather than ' +
            'surrendering one outright. Trading all three is not having all three: the theorem still holds during the ' +
            'partition. What explicit handling buys is the ability to choose how much of each to give up, and when, ' +
            'rather than discovering the answer under load.'
    },
    {
        setup: 'You have a complexity measurement and a room full of developers with opinions.',
        question: 'How should you use both?',
        a: 'Metrics override people',
        b: 'Sentiment stands alone',
        c: 'Sentiment aims measurement',
        e: 'Use only one',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Developer Sentiment'],
        explanation: 'Developer sentiment about being hindered by complexity aligns with measured architectural ' +
            'complexity, so the intuition is real and need not be relied on alone. Sentiment is cheap and points at ' +
            'places; measurement is expensive and quantifies them. Using the first to aim the second is what the ' +
            'alignment makes possible, and it is cheaper than either used alone.'
    },
    {
        setup: 'Your modular maintenance programme has cut local defects and the failure count has not moved.',
        question: 'Where did the failures go?',
        a: 'Into configuration',
        b: 'Into deployment',
        c: 'Into interactions',
        e: 'Into reporting',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Modular Maintenance'],
        explanation: 'Modular maintenance is markedly more effective than architectural maintenance at reducing failures ' +
            'caused by local errors, while increasing failures arising from the interactions it does not address. Fixing ' +
            'the parts leaves the joins. The total is not what the intervention moves, and a programme measured on the ' +
            'total will look like it did nothing.'
    },
    {
        setup: 'Your architecture has one service per team and the same three people review everything.',
        question: 'What does that arrangement create?',
        a: 'Clean ownership',
        b: 'Faster reviews',
        c: 'Cross-service coupling',
        e: 'Lower bus factor',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Organisational Coupling'],
        explanation: 'The one-service-per-team arrangement is rare in practice, and the organisational coupling that ' +
            'results is caused mainly by the leaders and major contributors who work across several services. The ' +
            'ownership diagram can be exactly as designed while the contribution data shows the boundaries being crossed ' +
            'daily by the same few people.'
    },
    {
        setup: 'You want to know whether your repayment programme is actually reducing system risk.',
        question: 'Over what horizon does that show?',
        a: 'A single sprint',
        b: 'A single quarter',
        c: 'A few years',
        e: 'A single release',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'Reliability'],
        explanation: 'A competing risks analysis found that technical debt measurably reduces the reliability of ' +
            'enterprise systems over a multi-year lifecycle. That is the horizon on which the effect was demonstrated, so ' +
            'it is the horizon on which a reduction would show. A quarterly reliability figure is too short to carry the ' +
            'argument either way.'
    },
    {
        setup: 'Your repayment lands, quality rises, and six months later the architecture feels heavier.',
        question: 'What may have happened?',
        a: 'The gain reversed',
        b: 'The metrics drifted',
        c: 'Dependencies centralised',
        e: 'The team changed',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'Debt Repayment'],
        explanation: 'Repaying architectural debt improves quality in the short term while increasing dependency ' +
            'centralisation, so the architecture can become more complex after the repayment than before it. ' +
            'Consolidating scattered responsibilities is often what the repayment consisted of. The improvement was real ' +
            'and it left a shape the next repayment has to work against.'
    },
    {
        setup: 'You want your debt figure to be defensible to both engineers and auditors.',
        question: 'What should the figure combine?',
        a: 'Tool output alone',
        b: 'Comments alone',
        c: 'Both sources together',
        e: 'Neither, use estimates',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'Debt Measurement'],
        explanation: 'Measured technical debt and self-admitted technical debt differ significantly in amount across ' +
            'production products, with tools strong on low-level rule violations and weak on higher-level design ' +
            'decisions. The two instruments see different things, so the defensible figure is the one that names both ' +
            'and the gap between them rather than the one that picks a side.'
    },
    {
        setup: 'You plan to cut the time your team loses to debt and start with a repayment sprint.',
        question: 'What does the breakdown suggest?',
        a: 'Start with repayment',
        b: 'Start with tooling',
        c: 'Start with visibility',
        e: 'Start with hiring',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'Debt Interest'],
        explanation: 'Practitioners estimate about 36 percent of development time is wasted on technical debt, and the ' +
            'largest single share of that goes on understanding and measuring the debt rather than on repaying it. The ' +
            'first available saving is therefore in seeing the debt clearly. The figure is a self-estimate rather than a ' +
            'measurement, which is worth stating when it is quoted.'
    },
    {
        setup: 'Your team is choosing between two published autoscalers and a control-theoretic one.',
        question: 'What did the comparison find?',
        a: 'Providers won clearly',
        b: 'Results were tied',
        c: 'Theory won mostly',
        e: 'Neither was usable',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'Autoscaling'],
        explanation: 'Control-theoretic and queueing-theoretic solutions outperformed the autoscalers of the three major ' +
            'cloud providers in most cases, evaluated on the trade-off between service level violations and optimal ' +
            'resource use across synthetic and real workloads. Most cases rather than all is the honest boundary, and it ' +
            'is still enough to stop treating the provider default as a ceiling.'
    },
    {
        setup: 'Two quotes meet the same availability target and differ by a third in price.',
        question: 'What explains the difference?',
        a: 'The target definition',
        b: 'The uptime history',
        c: 'Contract and configuration',
        e: 'The support tier',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'Cloud Cost'],
        explanation: 'Cloud enterprises charge materially different amounts for configurations meeting equivalent service ' +
            'level agreements, driven by contract type, instance type and autoscaling parameters. The target is identical ' +
            'by construction, so it cannot be what separates the quotes. The price of an availability figure is a ' +
            'property of how it is bought rather than of the figure.'
    },
    {
        setup: 'Your unreplicated services draw more energy than the monolith they replaced.',
        question: 'What would change that?',
        a: 'Smaller instances',
        b: 'Fewer services',
        c: 'Replicating them',
        e: 'Cheaper regions',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'Energy Cost'],
        explanation: 'Microservice deployments consume more CPU and more energy than the equivalent monolith when the ' +
            'services are not replicated, and the comparison reverses once the workload is replicated and scaled out. ' +
            'Replication is the regime change rather than a tuning knob, which is why the energy figure cannot be quoted ' +
            'without saying which side of it the deployment sits on.'
    },
    {
        setup: 'A colleague argues scaling out always wins because its per-instance overhead is lower.',
        question: 'Which condition decides it?',
        a: 'The instance size',
        b: 'The region count',
        c: 'The sustained load',
        e: 'The team size',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'Vertical Scaling'],
        explanation: 'Scaling out carries much lower overhead than scaling up, and scaling up is nonetheless the more ' +
            'cost-effective way to sustain a heavier sustained workload. Both come from the same benchmarking work, and ' +
            'the second is the half a per-instance overhead argument drops. Which applies is set by the workload pattern ' +
            'and the utilisation rate.'
    },
    {
        setup: 'A pattern-heavy service is proposed as the template every future service will copy.',
        question: 'What does the experiment warn?',
        a: 'Wide copying',
        b: 'Partial copying',
        c: 'Unproven gains',
        e: 'Certain gains',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Service Patterns'],
        explanation: 'A controlled experiment on two functionally equivalent service-based systems found no clear ' +
            'evidence of a decisive positive effect from service-based patterns on evolvability, with the pattern version ' +
            'measuring worse on size and granularity. Making an unproven gain the template multiplies whatever the trade ' +
            'turns out to be across every service that follows.'
    },
    {
        setup: 'You are asked whether splitting a component will cost anything beyond the work itself.',
        question: 'What is the standing cost?',
        a: 'Storage duplication',
        b: 'Extra licences',
        c: 'Communication overhead',
        e: 'Longer builds',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Granularity'],
        explanation: 'Service decoupling, while beneficial to modularity and maintenance, significantly increases ' +
            'communication overhead between processes and between machines, which affects performance and scalability. ' +
            'The build cost is one-off and the traffic is permanent. How large it is depends on how much the two halves ' +
            'need to say to each other after the split.'
    },
    {
        setup: 'Your plan treats the modular monolith as preparation and the service split as the project.',
        question: 'What does that framing hide?',
        a: 'The rollback path',
        b: 'The testing effort',
        c: 'The first bill',
        e: 'The staffing need',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Modular Monolith'],
        explanation: 'Migration effort and performance cost are already significant at the intermediate step of a modular ' +
            'monolith, before any move to separate services. Framing it as preparation prices it at zero, which ' +
            'understates the work when it is done and leaves the second stage measured against a baseline that never ' +
            'existed.'
    },
    {
        setup: 'A study reports domain-driven design improving decomposition and offers case descriptions only.',
        question: 'What grade does that support?',
        a: 'A strong claim',
        b: 'A proven claim',
        c: 'A moderate claim',
        e: 'No claim',
        mmr: 300,
        tags: ['Decomposition & Service Boundaries', 'Domain-Driven Design'],
        explanation: 'Domain-driven design is widely applied to microservice decomposition and reported to improve ' +
            'systems, while a substantial share of the studies reporting that lack empirical evidence. Case descriptions ' +
            'are evidence and they are weak evidence, which is what the grading scale exists to record rather than to ' +
            'round up or throw away.'
    },
    {
        setup: 'You ask how widely isolation anomalies have been found across mainstream relational databases.',
        question: 'What did checking five find?',
        a: 'Clean results',
        b: 'Isolated findings',
        c: 'Dozens of anomalies',
        e: 'Vendor disputes',
        mmr: 300,
        tags: ['Consistency & Its Price', 'Isolation Levels'],
        explanation: 'A black-box checker built for relational data models and complex SQL found 48 unique isolation anomalies ' +
            'across MySQL, PostgreSQL, MariaDB, CockroachDB and TiDB, spanning all of their supported levels. These are not ' +
            'obscure systems. The workloads were generated rather than taken from production, so the count describes what ' +
            'is reachable rather than what any deployment will meet.'
    },
    {
        setup: 'A design review asks which properties your system trades while the network is healthy.',
        question: 'What is the correct pairing?',
        a: 'Consistency and availability',
        b: 'Durability and cost',
        c: 'Consistency and latency',
        e: 'Availability and durability',
        mmr: 300,
        tags: ['Consistency & Its Price', 'CAP'],
        explanation: 'The consistency and latency trade-off applies even when no partition is occurring, which is the ' +
            'part of the design space CAP does not describe. Consistency against availability is the partition-time ' +
            'pairing and is not live on a healthy network. PACELC names both, and the healthy case is where a system ' +
            'spends nearly all of its life.'
    },
    {
        setup: 'You must explain why your anomaly rate cannot be quoted from the isolation level alone.',
        question: 'What carries the explanation?',
        a: 'The vendor docs',
        b: 'The replica count',
        c: 'The transaction mix',
        e: 'The client library',
        mmr: 300,
        tags: ['Consistency & Its Price', 'Anomalies'],
        explanation: 'The number of consistency anomalies an application experiences depends on its transaction mix, and ' +
            'adding one transaction type can change that number dramatically. The level determines which anomalies are ' +
            'permitted and the mix determines which are reachable, which is why the count is detected at runtime rather ' +
            'than derived from the settings.'
    },
    {
        setup: 'Defect data shows one pattern in your codebase at half the average rate and another at double.',
        question: 'How should you read that?',
        a: 'Safe patterns',
        b: 'Broken patterns',
        c: 'Structural markers',
        e: 'Statistical noise',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'Defect rates in one industrial system ranged from 63 to 154 percent of the average depending on the ' +
            'pattern, and the authors concluded that the high-defect patterns correlate with larger code structures and ' +
            'so serve as indicators of code needing attention. The reading that survives is about what the patterns ' +
            'mark rather than about which pattern is dangerous.'
    },
    {
        setup: 'A reviewer proposes adding a pattern to make a stable module more flexible later.',
        question: 'What is the measured risk?',
        a: 'Slower builds',
        b: 'Lower coverage',
        c: 'Worse quality attributes',
        e: 'Higher licence cost',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'Design patterns in practice were found to impact several quality attributes negatively during ' +
            'maintenance and evolution, which the authors offered as concrete evidence against common lore. Applied to a ' +
            'problem the pattern solves, the added complexity is paid for. Applied to buy flexibility that may never be ' +
            'needed, it is complexity with nothing on the other side.'
    },
    {
        setup: 'You must justify skipping a pattern that half your team already knows well.',
        question: 'What weakens your case?',
        a: 'The pattern age',
        b: 'The module size',
        c: 'Their existing knowledge',
        e: 'The team size',
        mmr: 300,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'A multi-site replication found Decorator preferable to the simpler solution during maintenance for ' +
            'developers with prior knowledge of the pattern, and the moderator identified was knowledge of that specific ' +
            'pattern. Half the team already having it moves this case towards the favourable side of the only ' +
            'distinction the replication was able to establish.'
    },
    {
        setup: 'Your architectural debt is repaid and the next repayment looks harder than the last.',
        question: 'What may explain that?',
        a: 'Team turnover',
        b: 'Tooling drift',
        c: 'Increased centralisation',
        e: 'Budget reduction',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'Debt Repayment'],
        explanation: 'Repaying architectural debt improves quality in the short term while increasing dependency ' +
            'centralisation, so the architecture can become more complex after the repayment than before it. Each ' +
            'repayment therefore leaves a shape the next one has to work against, which is a cost that does not appear in ' +
            'the quality metrics the first repayment improved.'
    },
    {
        setup: 'Practitioners tell you the debt metaphor is useful even though their tools are not.',
        question: 'What is it useful for?',
        a: 'Estimating repair cost',
        b: 'Ranking the backlog',
        c: 'Explaining to outsiders',
        e: 'Detecting new debt',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'Debt Measurement'],
        explanation: 'In a survey of 1,831 practitioners on long-lived projects, respondents valued the technical debt metaphor for ' +
            'communicating to both technical and non-technical audiences while reporting that existing tools were not ' +
            'helpful in managing the details. The same survey put architectural decisions at the top as the most important ' +
            'source of debt.'
    },
    {
        setup: 'Your debt discussion is dominated by senior engineers naming process and culture.',
        question: 'What is likely under-reported?',
        a: 'Process debt',
        b: 'Cultural debt',
        c: 'Technical issues',
        e: 'External quality',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'Debt Causes'],
        explanation: 'Experienced developers focus on human factors as causes of technical debt and external quality ' +
            'attributes as its effects, while less experienced developers concentrate on technical issues as causes and ' +
            'internal quality as effects. A discussion led by one group will be thorough about its half and quiet about ' +
            'the other, which is why the mix in the room matters.'
    },
    {
        setup: 'A microservice system pays down debt every quarter and its debt level never falls.',
        question: 'What matches that pattern?',
        a: 'Failed repayment',
        b: 'Mismeasured debt',
        c: 'Rapid re-accumulation',
        e: 'Duplicated effort',
        mmr: 300,
        tags: ['Architectural Debt Over Time', 'Microservice Debt'],
        explanation: 'Microservice architectures are promised loose coupling and are nonetheless notably vulnerable to ' +
            'technical debt, cycling rapidly through accumulation and repayment. A flat level with real repayment ' +
            'happening is the shape those case studies describe, and it is a statement about the rate of accrual rather ' +
            'than about the quality of the repayment work.'
    },
    {
        setup: 'You replace a CPU-threshold autoscaler with one optimising cost and availability together.',
        question: 'What did that deliver?',
        a: 'Cost savings only',
        b: 'Availability only',
        c: 'Both, together',
        e: 'Neither, measurably',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'Vertical Scaling'],
        explanation: 'Multi-objective optimisation of availability against cost found configurations with one to two more nines of ' +
            'availability and 6 to 18 percent lower cost than the industry-standard CPU-based autoscaler, across two ' +
            'open-source microservice applications. The two improved together rather than trading against each other, which ' +
            'is what makes the result worth acting on.'
    },
    {
        setup: 'A policy paper reports its autoscaler beating a static baseline on a workflow workload.',
        question: 'What is missing before adoption?',
        a: 'Licence checks',
        b: 'Cost models',
        c: 'Your own workload',
        e: 'Vendor contracts',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'Scaling Policies'],
        explanation: 'A newly proposed policy is seldom compared to the state of the art and is often compared only to ' +
            'static provisioning against a predefined target, while relative performance differs by workload. The result ' +
            'is real for the workload tested. Whether it transfers is the question the evaluation practice consistently ' +
            'leaves open.'
    },
    {
        setup: 'Your architecture spreads a service across regions and the energy figures rise with it.',
        question: 'What has that regime changed?',
        a: 'Only the latency',
        b: 'Only the billing',
        c: 'The comparison itself',
        e: 'Only the throughput',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'Energy Cost'],
        explanation: 'Microservice deployments consume more CPU and energy than the equivalent monolith when services ' +
            'are not replicated, and the comparison reverses once the workload is replicated and scaled out. Changing the ' +
            'deployment regime changes which of the two findings the measurement belongs to, so a figure quoted across ' +
            'the change is comparing two different claims.'
    },
    {
        setup: 'Every service scales cleanly and the throughput ceiling has not moved for a month.',
        question: 'Where is the ceiling set?',
        a: 'In the services',
        b: 'In the database',
        c: 'At the gateway',
        e: 'In the network',
        mmr: 300,
        tags: ['Scaling & Resource Cost', 'API Gateway'],
        explanation: 'A replicated microservice deployment reaches a performance ceiling unless the API gateway is ' +
            'replicated too, at which point the gateway itself becomes the bottleneck. Every request crosses it, so its ' +
            'capacity caps the deployment regardless of what sits behind. The finding holds while it is the single ' +
            'unreplicated component, which is what makes the symptom this recognisable.'
    }
];
exports.default = principalQuestions;
