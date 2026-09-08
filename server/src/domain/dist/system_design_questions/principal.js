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
    }
];
exports.default = principalQuestions;
