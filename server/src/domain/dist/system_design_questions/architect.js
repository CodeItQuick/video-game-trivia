"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const architectQuestions = [
    {
        setup: 'A colleague says your design must sacrifice one of consistency, availability or partition tolerance.',
        question: 'When does CAP actually constrain you?',
        a: 'At all times',
        b: 'At peak traffic',
        c: 'During a partition',
        e: 'Only when replicated',
        mmr: 250,
        tags: ['Consistency & Its Price', 'CAP'],
        explanation: 'CAP describes what happens when the network splits. It says nothing about what a system may do while ' +
            'the network is healthy, and reading it as a permanent three-way choice is the misapplication its own authors ' +
            'have written about. Brewer\'s later work goes further: by detecting partitions and handling them explicitly, a ' +
            'designer can trade off all three properties rather than surrendering one outright.'
    },
    {
        setup: 'Your web app needs more capacity. It serves a few hundred concurrent users on one server.',
        question: 'Which scaling approach costs less?',
        a: 'A second server',
        b: 'A read cache',
        c: 'A bigger server',
        e: 'A service split',
        mmr: 250,
        tags: ['Scaling & Resource Cost', 'Vertical Scaling'],
        explanation: 'Controlled experiments across three cloud deployment environments found vertical scaling more ' +
            'cost-effective than horizontal scaling for applications without very large concurrent user counts. Scaling out ' +
            'is the reflex answer and it is the expensive one at this size. The advice to scale horizontally comes from ' +
            'organisations operating at a scale where a single machine genuinely will not do, which is not most systems.'
    },
    {
        setup: 'One machine, no replication. You compare a monolith against the same app split into microservices.',
        question: 'Which performs better there?',
        a: 'The microservices',
        b: 'Both equally',
        c: 'The monolith',
        e: 'Depends on framework',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Monolith'],
        explanation: 'On a single machine with nothing replicated, the monolith outperformed its microservice counterpart, ' +
            'and the implementation language made no noticeable difference to that result. The replication state is the ' +
            'whole question: once both versions are replicated and scaled out, the microservice version uses memory and CPU ' +
            'more efficiently and reaches its best performance with fewer replicas. Neither result holds without the other stated.'
    },
    {
        setup: 'Your single-region cluster switches from eventual to strong consistency for every read and write.',
        question: 'How much throughput does that cost?',
        a: 'Under one percent',
        b: 'About one twentieth',
        c: 'About one fifth',
        e: 'About one third',
        mmr: 250,
        tags: ['Consistency & Its Price', 'Throughput'],
        explanation: 'Benchmarks of replicated stores in a single region put the cost of strong consistency at roughly ten to ' +
            'twenty-five percent of throughput. That is the cheap case. Specific workloads have shown reductions up to ' +
            'ninety-five percent, and spreading the same cluster across regions produced latency increases of several ' +
            'hundred percent. Where the replicas sit matters more than which consistency level is selected.'
    },
    {
        setup: 'You add instances to a scaled-out service and watch response time as the instance count rises.',
        question: 'What happens past a certain count?',
        a: 'Gains flatten out',
        b: 'Gains keep growing',
        c: 'Performance degrades',
        e: 'Latency halves again',
        mmr: 250,
        tags: ['Scaling & Resource Cost', 'Horizontal Scaling'],
        explanation: 'Beyond a certain number of instances the application got slower, not merely no faster. Coordination and ' +
            'communication overhead grows with the instance count and eventually outweighs the added capacity. Flattening ' +
            'returns would be the comfortable answer and it is not what the measurements show, which matters because it ' +
            'means there is a wrong number of instances to run, not just an unnecessary one.'
    },
    {
        setup: 'You survey teams who already migrated to microservices about why they did it.',
        question: 'What ranked highest?',
        a: 'Raw performance',
        b: 'Lower cost',
        c: 'Maintainability and scalability',
        e: 'Vendor support',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Migration Motivation'],
        explanation: 'Across several practitioner surveys, maintainability and scalability rank consistently at the top of ' +
            'the stated motivations, ahead of raw performance. Respondents expected the return on investment to take a long ' +
            'time and considered the reduced maintenance effort worth it anyway. Migrating for speed is arguing for a ' +
            'benefit the people who have done it do not put first.'
    },
    {
        setup: 'You measure maintenance cost per component across a codebase with twenty thousand components.',
        question: 'Which components cost most?',
        a: 'The newest',
        b: 'The largest',
        c: 'The tightly coupled',
        e: 'The least tested',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Maintenance Cost'],
        explanation: 'Measuring coupling across two systems of similar size but very different shape, the tightly coupled ' +
            'core components cost significantly more to maintain than the loosely coupled peripheral ones, and the effect ' +
            'held across both designs. A small number of components generate a large share of total cost. Size correlates ' +
            'too, but coupling is the property that survives when size is controlled for.'
    },
    {
        setup: 'Three NoSQL products are benchmarked on the same workload and the same hardware.',
        question: 'How far apart was throughput?',
        a: 'Within ten percent',
        b: 'Within a quarter',
        c: 'Over tenfold',
        e: 'About triple',
        mmr: 250,
        tags: ['Consistency & Its Price', 'Database Selection'],
        explanation: 'A comparison for a large healthcare organisation measured throughput from about 225 to about 3,200 ' +
            'operations per second across three products on one workload, with read latency varying by a factor of five. ' +
            'The highest-throughput product also had the highest latency, so there is no single best choice. Product ' +
            'selection moves performance further than most tuning does, and it has to be tested against your own workload.'
    },
    {
        setup: 'A teammate says microservices let every team pick its own language and database.',
        question: 'What do industrial systems show?',
        a: 'Wide diversity',
        b: 'Growing diversity',
        c: 'Little diversity',
        e: 'Diversity by domain',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Polyglot Persistence'],
        explanation: 'Interviews covering fourteen service-based systems found companies relying on well-established, shared ' +
            'technologies, without the technological diversity the style is usually sold on. Very few teams strictly ran what ' +
            'they built. Mature teams reported avoiding multiple languages deliberately, because it destroys the chance to ' +
            'reuse anything across services. The freedom is real and is mostly declined on purpose.'
    },
    {
        setup: 'You are planning a monolith decomposition and expect finding the service boundaries to be hardest.',
        question: 'What do practitioners report instead?',
        a: 'Boundary discovery',
        b: 'Team restructuring',
        c: 'Data and communication',
        e: 'Deployment scripting',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Database Decomposition'],
        explanation: 'Reviews of migration cases put inter-service communication and database decomposition at the top of the ' +
            'difficulty list, while most of the published research concentrates on decomposing the monolith. Splitting the ' +
            'code is the part that gets the attention and the tooling; splitting the data is the part that hurts. Teams ' +
            'consistently report data consistency across services as the challenge that persists after migration.'
    },
    {
        setup: 'Your team of eight cites Netflix and Amazon as the reason to split the monolith.',
        question: 'What does the evidence support?',
        a: 'The same gains',
        b: 'Faster feature delivery',
        c: 'Weaker expected gains',
        e: 'Lower running costs',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Migration Motivation'],
        explanation: 'The benefits smaller organisations expect from a microservice migration are extrapolated from ' +
            'large-platform case studies, and the evidence does not support that transfer for systems that can still be ' +
            'scaled vertically. The case studies are real. They describe organisations operating past the point where one ' +
            'machine will do, which is where the arithmetic changes and most teams are not.'
    },
    {
        setup: 'You are told that splitting into services will let the team ship features faster.',
        question: 'What did the cohort study find?',
        a: 'Clearly faster delivery',
        b: 'Clearly slower delivery',
        c: 'Equivalent delivery speed',
        e: 'Faster after months',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Velocity'],
        explanation: 'A retrospective cohort study compared projects built with microservices from the start against ' +
            'comparable monolithic ones and found no statistically significant difference in velocity, the time taken to ' +
            'implement features and fix bugs. The design matters here: a cohort study is chosen specifically to assess ' +
            'causality, and adjusting for confounders did not produce an effect either.'
    },
    {
        setup: 'Your database documents serializable isolation, so a colleague says the anomaly you saw is impossible.',
        question: 'What have isolation checkers found?',
        a: 'The docs hold',
        b: 'Only in benchmarks',
        c: 'Violations in production',
        e: 'Anomalies need partitions',
        mmr: 250,
        tags: ['Consistency & Its Price', 'Isolation Levels'],
        explanation: 'Checkers that generate client workloads and inject faults have found isolation violations in ' +
            'production databases that advertise the level they violate. The guarantee is a claim by the vendor, not a ' +
            'proof. The honest boundary runs the other way too: the databases examined are the ones somebody suspected, so ' +
            'a clean check is not evidence that a database is correct.'
    },
    {
        setup: 'A checker is run against five relational databases at every isolation level they support.',
        question: 'What did it find?',
        a: 'Clean results',
        b: 'Isolated anomalies',
        c: 'Dozens of anomalies',
        e: 'Only timing bugs',
        mmr: 250,
        tags: ['Consistency & Its Price', 'Isolation Levels'],
        explanation: 'A black-box checker built for relational data models found 48 unique isolation anomalies across ' +
            'MySQL, PostgreSQL, MariaDB, CockroachDB and TiDB, violating the levels those systems define. These are not ' +
            'obscure products. The workloads were generated rather than taken from production, so the count says what is ' +
            'reachable rather than what any one deployment will meet.'
    },
    {
        setup: 'You raise a service from multi-version read committed to snapshot isolation to reduce violations.',
        question: 'What can happen instead?',
        a: 'Violations always fall',
        b: 'Violations stay equal',
        c: 'Violations can rise',
        e: 'Violations become rarer',
        mmr: 250,
        tags: ['Consistency & Its Price', 'Isolation Levels'],
        explanation: 'A microbenchmark identified a region of the configuration space, set by multiprogramming level and ' +
            'contention frequency, where snapshot isolation produces more integrity violations than the multi-version ' +
            'variant of read committed, even though it is considered the stronger level. It is an inversion in part of the ' +
            'space rather than a reversal everywhere, which is exactly why it has to be measured.'
    },
    {
        setup: 'Developers on two teams say they feel slowed by complexity, and you have no measurements yet.',
        question: 'How does sentiment compare to metrics?',
        a: 'It contradicts them',
        b: 'It exaggerates them',
        c: 'It matches them',
        e: 'It lags them',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Developer Sentiment'],
        explanation: 'Across 1,252 projects, developer sentiment about being hindered by complexity aligned with measured ' +
            'architectural complexity, so the intuition is real. The alignment holds in aggregate rather than for any one ' +
            'developer, which is the reason to measure as well as to ask. Sentiment tells you where to look; the metrics ' +
            'tell you how much.'
    },
    {
        setup: 'A reviewer asks you to apply a design pattern here because patterns improve quality.',
        question: 'What does the evidence show?',
        a: 'Quality improves broadly',
        b: 'Quality is unchanged',
        c: 'Several attributes worsen',
        e: 'Only defects fall',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'A study of pattern use during maintenance and evolution reported that patterns in practice impact ' +
            'several quality attributes negatively, and said so as evidence against common lore. A systematic mapping of ' +
            'all 23 catalogued patterns found no firm support for any general claim made for them. That is not an argument ' +
            'against patterns; it is an argument against applying one because it is a pattern.'
    },
    {
        setup: 'Two developers maintain the same code, one knowing the Decorator pattern and one not.',
        question: 'What decides whether the pattern helps?',
        a: 'The team size',
        b: 'The language used',
        c: 'Prior pattern knowledge',
        e: 'The code age',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'A replication run at four universities and covering 126 participants found Decorator preferable to ' +
            'the simpler solution during maintenance, but only where the developer already had some knowledge of the ' +
            'pattern. Abstract Factory needed more knowledge still and was otherwise equivalent to the simpler solution. ' +
            'The moderator is knowledge of the specific pattern, not general experience.'
    },
    {
        setup: 'Your architecture assigns one service per team, and you assume the teams are now decoupled.',
        question: 'Where does coupling reappear?',
        a: 'In the interfaces',
        b: 'In the databases',
        c: 'In cross-service contributions',
        e: 'In the pipelines',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Organisational Coupling'],
        explanation: 'A study of 38 open-source microservice projects found the one-service-per-team arrangement is rare in ' +
            'practice, and that the organisational coupling which results is caused mainly by leaders and major ' +
            'contributors working across several services. It is visible in the commit history rather than in the code ' +
            'structure, which is why an architecture diagram will not show it to you.'
    },
    {
        setup: 'A dashboard reports your system carries eleven days of debt, measured by a static tool.',
        question: 'What does that number miss?',
        a: 'Nothing important',
        b: 'Only test debt',
        c: 'Self-admitted debt',
        e: 'Duplicate rule hits',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Debt Measurement'],
        explanation: 'Across fourteen production-grade products, the measured technical debt and the debt the developers ' +
            'themselves admitted differed significantly in amount. Tools are strong at finding low-level violations of ' +
            'rules they already encode and weak at the higher-level design decisions that developers know about and write ' +
            'down. The authors urge teams not to rely on the measurement alone.'
    },
    {
        setup: 'You survey engineers on long-lived projects about where their technical debt comes from.',
        question: 'What did they name most?',
        a: 'Poor naming',
        b: 'Missing tests',
        c: 'Architectural decisions',
        e: 'Outdated libraries',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Debt Causes'],
        explanation: 'A survey of 1,831 practitioners working on long-lived, software-intensive projects put architectural ' +
            'decisions at the top as the most important source of technical debt. The same respondents valued the debt ' +
            'metaphor as a way to talk to non-technical audiences while reporting that the tools available did not help ' +
            'them manage the details.'
    },
    {
        setup: 'Practitioners estimate the time their technical debt costs them across a development life-cycle.',
        question: 'Where does most of it go?',
        a: 'Writing the fixes',
        b: 'Reviewing the fixes',
        c: 'Understanding the debt',
        e: 'Deploying the fixes',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Debt Interest'],
        explanation: 'A survey of 258 practitioners with 32 follow-up interviews estimated that about 36 percent of all ' +
            'development time is wasted on technical debt, and that the largest share of that time goes on understanding ' +
            'and measuring the debt rather than on repaying it. The figure is a practitioner estimate rather than a ' +
            'measurement, which is worth remembering before quoting it in a business case.'
    },
    {
        setup: 'You ask a developer to add a feature to a module already thick with shortcuts.',
        question: 'What does the experiment predict?',
        a: 'They tidy first',
        b: 'They work unaffected',
        c: 'They add more',
        e: 'They refuse it',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Broken Windows'],
        explanation: 'A controlled experiment with 29 developers extending existing systems found that a high debt density ' +
            'made them significantly more likely to reimplement rather than reuse, to choose non-descriptive names, and to ' +
            'introduce further smells. This is the broken windows effect demonstrated causally rather than observed as a ' +
            'correlation, which is what makes it usable as an argument for paying debt down.'
    },
    {
        setup: 'Your team is entirely senior, and you ask them to list the causes of your debt.',
        question: 'What will their list favour?',
        a: 'Technical issues',
        b: 'Missing tooling',
        c: 'Human factors',
        e: 'Requirement churn',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Debt Causes'],
        explanation: 'A survey of 227 practitioners found that experienced developers name human factors as the causes of ' +
            'technical debt and external quality attributes as its effects, while less experienced developers name ' +
            'technical issues and internal quality. Neither view is wrong and neither is complete, so a team of uniform ' +
            'experience is measurably worse at identifying its own debt.'
    },
    {
        setup: 'A tool reports architectural smells in eight of your modules and you suspect it is noise.',
        question: 'What do the smells track?',
        a: 'Nothing measurable',
        b: 'Only file size',
        c: 'Issues and effort',
        e: 'Developer seniority',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Architectural Smells'],
        explanation: 'Instances of architectural smells detected automatically across 421 versions of eight open-source ' +
            'systems line up with the issues reported in those systems and with commits that demanded more maintenance ' +
            'effort. The relationship is an association rather than a demonstrated cause, but it is enough to stop reading ' +
            'a smell report as a matter of taste.'
    },
    {
        setup: 'Your service runs a heavy sustained workload and you must choose between a bigger machine and more.',
        question: 'Which is more cost-effective here?',
        a: 'More machines',
        b: 'Either choice',
        c: 'Bigger machines',
        e: 'More replicas',
        mmr: 250,
        tags: ['Scaling & Resource Cost', 'Vertical Scaling'],
        explanation: 'Benchmarking across five cloud workloads found that scaling out carries much lower overhead per ' +
            'instance, while scaling up is the more cost-effective way to sustain a heavier sustained load. The crossover ' +
            'is set by the workload pattern and the utilisation rate rather than by an instance count, so the honest answer ' +
            'to which is better always begins with the shape of the load.'
    },
    {
        setup: 'You enable autoscaling and expect your resource utilisation rate to improve.',
        question: 'What is often measured instead?',
        a: 'Higher utilisation',
        b: 'Unchanged utilisation',
        c: 'Lower utilisation',
        e: 'Higher latency',
        mmr: 250,
        tags: ['Scaling & Resource Cost', 'Autoscaling'],
        explanation: 'Autoscaling is easy to implement and tends to over-provision, and benchmarking found it can leave a ' +
            'lower resource utilisation rate than a fixed scale-out or scale-up strategy. The over-provision may still be ' +
            'worth buying for the availability it protects. What it is not is a utilisation improvement, which is the thing ' +
            'it is most often assumed to deliver.'
    },
    {
        setup: 'Two providers quote configurations that meet the same availability target for your service.',
        question: 'What decides the price you pay?',
        a: 'The target itself',
        b: 'The region chosen',
        c: 'Contract and instances',
        e: 'The provider brand',
        mmr: 250,
        tags: ['Scaling & Resource Cost', 'Cloud Cost'],
        explanation: 'Cloud infrastructures maintained by different enterprises charge materially different amounts for ' +
            'configurations that satisfy equivalent service level agreements, and the difference comes from contract type, ' +
            'instance type and the autoscaling parameters chosen. The cost of an availability target is therefore a ' +
            'property of how you buy it, not of the target.'
    },
    {
        setup: 'A colleague says domain-driven design is proven to improve microservice decomposition.',
        question: 'How solid is that proof?',
        a: 'Widely replicated',
        b: 'Formally proven',
        c: 'Often unmeasured',
        e: 'Recently disproven',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Domain-Driven Design'],
        explanation: 'Domain-driven design is reported to improve systems and is widely applied to microservice ' +
            'decomposition, but a substantial share of the studies reporting that lack empirical evidence for it. The ' +
            'practice may well work. What is missing is the measurement, and "widely reported" is being read as "shown" by ' +
            'people who would not accept that substitution anywhere else.'
    },
    {
        setup: 'You expect each team in a microservice system to have picked its own language.',
        question: 'What is usually found instead?',
        a: 'Wide diversity',
        b: 'Diversity by domain',
        c: 'Little diversity',
        e: 'Diversity by team',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Polyglot Persistence'],
        explanation: 'Most industrial microservice systems do not exhibit the technological diversity commonly expected of ' +
            'the style, and very few teams strictly follow the principle that each service may pick its own stack. Mature ' +
            'teams report declining it deliberately, because multiple languages destroy the chance to reuse anything across ' +
            'services. The freedom is real and is mostly refused.'
    },
    {
        setup: 'Your migration is starting and the team debates what to build before the first service.',
        question: 'What did successful teams build?',
        a: 'Service templates',
        b: 'Schema registries',
        c: 'Shared infrastructure',
        e: 'Contract suites',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Shared Infrastructure'],
        explanation: 'Teams that succeeded with microservices identified robust shared infrastructural support, established ' +
            'early in the development process, as a main contributing factor. The specific pieces vary between ' +
            'organisations. What does not vary is that the investment came before the services rather than after enough of ' +
            'them existed to make it obviously necessary.'
    },
    {
        setup: 'You are told your team must reach DevOps maturity before any microservice work begins.',
        question: 'How well does evidence support that?',
        a: 'Strongly',
        b: 'Completely',
        c: 'Weakly',
        e: 'Conditionally',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'DevOps'],
        explanation: 'A cross-company ethnographic study found the relationship between DevOps adoption and microservice ' +
            'adoption weaker in observed teams than the literature describes. Weaker is not absent, and the two do travel ' +
            'together often enough to explain the advice. Treating DevOps maturity as a prerequisite gate is stronger than ' +
            'the observations support.'
    },
    {
        setup: 'You use the CAP theorem as the framework for a design review discussion.',
        question: 'What weakens it as a tool?',
        a: 'Its age alone',
        b: 'Its proof',
        c: 'Its ambiguous definitions',
        e: 'Its narrow scope',
        mmr: 250,
        tags: ['Consistency & Its Price', 'CAP Critique'],
        explanation: 'CAP\'s definitions are ambiguous and its formalisation contested enough that its usefulness as a ' +
            'practical reasoning tool is disputed. The critique is of the formalisation rather than of the underlying ' +
            'trade-off, which is real and is better described by PACELC. Reaching for CAP in a design review usually ends ' +
            'in an argument about what the words mean.'
    },
    {
        setup: 'One report in your application can tolerate stale data and one payment cannot.',
        question: 'What does that imply?',
        a: 'Strong everywhere',
        b: 'Weak everywhere',
        c: 'Levels per operation',
        e: 'Separate databases',
        mmr: 250,
        tags: ['Consistency & Its Price', 'Tunable Consistency'],
        explanation: 'Consistency requirements are per-operation rather than per-system in practice, and production ' +
            'applications use several levels within one deployment. Choosing one level for the whole system either overpays ' +
            'on the report or underserves the payment. Splitting the database is a much larger change that buys the same ' +
            'thing a setting already offers on a tunable store.'
    },
    {
        setup: 'Your team assumes strong consistency has one fixed price whatever the settings.',
        question: 'What does the benchmark show?',
        a: 'A fixed price',
        b: 'A rising price',
        c: 'A tunable price',
        e: 'A falling price',
        mmr: 250,
        tags: ['Consistency & Its Price', 'Consistency Tuning'],
        explanation: 'Coordinating the read and write consistency settings together can minimise latency while still ' +
            'guaranteeing strong consistency, so the cost is a function of configuration rather than a fixed price. The ' +
            'tuning depends on the proportion of reads to writes in the workload, and the floor it reaches is still above ' +
            'eventual consistency. It is a discount and not an exemption.'
    },
    {
        setup: 'You quote the usual twenty percent figure to justify strong consistency everywhere.',
        question: 'What can the worst case reach?',
        a: 'Thirty percent',
        b: 'Forty percent',
        c: 'Ninety percent',
        e: 'Fifty percent',
        mmr: 250,
        tags: ['Consistency & Its Price', 'Worst-Case Cost'],
        explanation: 'Under specific workloads the reported cost is far larger than the usual figure, with operations per ' +
            'second falling by up to 95 percent in Cassandra and Redis execution times over twenty times slower. Those are ' +
            'particular products under particular workloads rather than a general price, which is the reason a single ' +
            'percentage should never travel without its deployment.'
    },
    {
        setup: 'Two teams share one service and one team owns three, and nobody planned it that way.',
        question: 'What does that misalignment cost?',
        a: 'Nothing measurable',
        b: 'Slower deploys only',
        c: 'Faster debt growth',
        e: 'Higher licence fees',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Conway Misalignment'],
        explanation: 'Misalignment between architectural structure and organisational structure worsens technical debt ' +
            'accumulation in microservice systems. Neither structure looks wrong when examined alone, which is why the ' +
            'drift goes unnoticed. The debt gathers at the boundaries nobody clearly owns, and it is paid in coordination ' +
            'before it is ever paid in code.'
    },
    {
        setup: 'You choose modular maintenance over architectural maintenance for the next two quarters.',
        question: 'What does that trade?',
        a: 'Fewer failures overall',
        b: 'More local failures',
        c: 'Which failures occur',
        e: 'Slower delivery only',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Modular Maintenance'],
        explanation: 'Modular maintenance is markedly more effective than architectural maintenance at reducing failures ' +
            'caused by local errors, while increasing failures that arise from the interactions it leaves untouched. The ' +
            'total is not what moves. What moves is which kind of failure you get, and local errors are the kind a team ' +
            'notices and fixes fastest.'
    },
    {
        setup: 'You repay a large architectural debt and quality improves in the following release.',
        question: 'What can also rise?',
        a: 'Test coverage',
        b: 'Build times',
        c: 'Dependency centralisation',
        e: 'Team velocity',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Debt Repayment'],
        explanation: 'Repaying architectural debt improves quality in the short term while increasing dependency ' +
            'centralisation, so the architecture can become more complex after the repayment than before it. Consolidating ' +
            'scattered responsibilities is often what the repayment consists of. The short-term gain is real; the new shape ' +
            'is what the next repayment will have to work against.'
    },
    {
        setup: 'You look for experimental evidence rather than case studies in software architecture research.',
        question: 'What will you mostly find?',
        a: 'Controlled experiments',
        b: 'Formal proofs',
        c: 'Case studies',
        e: 'Field surveys',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Evidence Limits'],
        explanation: 'Architecture evaluation is among the more mature sub-areas of software architecture research, and ' +
            'most empirical work in the field is case-study based rather than experimental. That shapes what can be ' +
            'concluded: case studies describe what happened somewhere, and generalising from them is the step that has to ' +
            'be argued rather than assumed.'
    },
    {
        setup: 'Your roadmap sets aside a quarter each year for planned architectural refactoring.',
        question: 'How common is that?',
        a: 'What most do',
        b: 'What vendors advise',
        c: 'What few do',
        e: 'What auditors require',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Reactive Refactoring'],
        explanation: 'Architectural technical debt accumulates constantly and unavoidably, and a multiple-case study of ' +
            'industrial teams found refactoring typically triggered reactively by a crisis in delivery rather than planned. ' +
            'A planned quarter is therefore an unusual arrangement rather than the norm it sounds like, which is worth ' +
            'knowing before proposing one to a team that has never worked that way.'
    },
    {
        setup: 'You track enterprise systems and their accumulated debt across a multi-year lifecycle.',
        question: 'What does the debt affect?',
        a: 'Only delivery speed',
        b: 'Only developer morale',
        c: 'System reliability',
        e: 'Only licence cost',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Reliability'],
        explanation: 'A competing risks analysis of enterprise systems found that technical debt measurably reduces their ' +
            'reliability over a multi-year lifecycle. Debt is usually argued about as a cost to the team building the ' +
            'system. This is the finding that lets it be argued as a risk to the people running it, which is a different ' +
            'conversation with a different audience.'
    },
    {
        setup: 'You review why open-source architectures degrade over their lifetimes.',
        question: 'Which causes recur most?',
        a: 'Poor documentation',
        b: 'Weak review',
        c: 'Rapid change',
        e: 'Team turnover',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Degradation Causes'],
        explanation: 'Rapid evolution, frequent change and a lack of developer awareness are the most commonly reported ' +
            'causes of architectural degradation in open-source systems, and code and architectural smells are its most ' +
            'prominent symptoms. The finding is drawn from open-source projects, where the turnover and the review culture ' +
            'both differ from a long-lived commercial team.'
    },
    {
        setup: 'The advice to scale horizontally comes from organisations you do not resemble.',
        question: 'What do they have that you lack?',
        a: 'Better tooling',
        b: 'Larger budgets',
        c: 'Enormous concurrency',
        e: 'Cloud contracts',
        mmr: 250,
        tags: ['Scaling & Resource Cost', 'Horizontal Scaling'],
        explanation: 'Vertical scaling is more cost-effective than horizontal scaling for applications that do not have ' +
            'very large concurrent user counts. The advice to scale out comes from organisations operating past the point ' +
            'where a single machine will genuinely do. Their reasoning is sound for them, and the concurrency figure is the ' +
            'thing that decides whether it is sound for you.'
    },
    {
        setup: 'Your replicated services scale linearly until one shared component saturates.',
        question: 'What must be replicated too?',
        a: 'The service mesh',
        b: 'The log collector',
        c: 'The API gateway',
        e: 'The trace store',
        mmr: 250,
        tags: ['Scaling & Resource Cost', 'API Gateway'],
        explanation: 'A replicated microservice deployment reaches a performance ceiling unless the API gateway is ' +
            'replicated too, at which point the gateway becomes the bottleneck. Every request passes through it, so it is ' +
            'the component whose replication cannot be deferred behind the services it fronts. The finding holds while it ' +
            'is the single unreplicated element, which is what makes the symptom diagnosable.'
    },
    {
        setup: 'Your scale-down policy terminates instances the moment demand falls.',
        question: 'What would cost less?',
        a: 'Immediate termination',
        b: 'Delayed startup',
        c: 'Period quarantine',
        e: 'Smaller instances',
        mmr: 250,
        tags: ['Scaling & Resource Cost', 'Cloud Cost'],
        explanation: 'Under per-period billing the remainder of a released instance\'s period is already paid for, so ' +
            'keeping surplus instances quarantined until their billing period ends rather than terminating them ' +
            'immediately cut simulated rental cost by about 7 percent while improving the service level achieved. The size ' +
            'of the gain depends entirely on the billing granularity.'
    },
    {
        setup: 'Adding service patterns left your coupling metrics better and two other metrics worse.',
        question: 'Which ones got worse?',
        a: 'Cohesion and complexity',
        b: 'Latency and throughput',
        c: 'Size and granularity',
        e: 'Coverage and duplication',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Service Patterns'],
        explanation: 'In the metric half of a controlled experiment, the version using service-based patterns measured ' +
            'worse for size and granularity and slightly better for coupling, while complexity and cohesion were not ' +
            'affected. Patterns introduce additional volume into the system in exchange for looser joins. Whether that ' +
            'trade is worth making is a judgement the metrics do not settle.'
    },
    {
        setup: 'Your two new services run on separate virtual machines rather than one.',
        question: 'What does that add?',
        a: 'Build time',
        b: 'Storage cost',
        c: 'Cross-machine traffic',
        e: 'Licence cost',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Granularity'],
        explanation: 'Evaluating one application at several granularities across one and two virtual machines showed that ' +
            'decoupling significantly increases communication between processes and between machines, which costs ' +
            'performance and scalability. Crossing a machine boundary is the expensive version of the split. The overhead ' +
            'scales with how much the two halves need to say to each other.'
    },
    {
        setup: 'Most decomposition tooling you can find works on the code rather than the data.',
        question: 'Why is that a problem?',
        a: 'Code is harder',
        b: 'Data is cheaper',
        c: 'Data is harder',
        e: 'Both are equal',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Database Decomposition'],
        explanation: 'Inter-service communication and database decomposition are reported as the hardest parts of a ' +
            'migration, above identifying the boundaries, while most published research and tooling concentrates on ' +
            'decomposing the code. The tooling addresses the tractable half. Teams consistently report data consistency ' +
            'across services as the challenge that outlives the migration itself.'
    },
    {
        setup: 'You budget one quarter to move a large system onto microservices.',
        question: 'How realistic is that budget?',
        a: 'Broadly right',
        b: 'Slightly optimistic',
        c: 'Wildly optimistic',
        e: 'Slightly pessimistic',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Migration Effort'],
        explanation: 'A microservice migration is a long-running organisational change rather than a technical one, and a ' +
            'large share of the work is building supporting infrastructure and changing how software is developed. Those ' +
            'are not quarter-sized activities. The finding is drawn from large organisational migrations rather than from ' +
            'extracting one service, which a quarter might well cover.'
    },
    {
        setup: 'A checker finds anomalies in five relational databases and you ask which levels failed.',
        question: 'Which levels were affected?',
        a: 'Weak levels only',
        b: 'Serializable only',
        c: 'Weak and strong',
        e: 'Snapshot only',
        mmr: 250,
        tags: ['Consistency & Its Price', 'Isolation Levels'],
        explanation: 'The 48 unique anomalies found across MySQL, PostgreSQL, MariaDB, CockroachDB and TiDB spanned all ' +
            'the isolation levels those systems support, not just the weak ones. Choosing a stronger level is therefore ' +
            'not a way around the problem, because the strong levels are implemented by the same systems and were checked ' +
            'by the same tool.'
    },
    {
        setup: 'You want to predict your anomaly count from the isolation level alone.',
        question: 'Why will that fail?',
        a: 'Levels are undefined',
        b: 'Levels are unstable',
        c: 'Mix decides it',
        e: 'Tools are missing',
        mmr: 250,
        tags: ['Consistency & Its Price', 'Anomalies'],
        explanation: 'The number of consistency anomalies an application experiences depends on its transaction mix, and ' +
            'introducing one new transaction type can change that number dramatically. The level says which anomalies are ' +
            'permitted; the mix decides which are actually reachable. That is why the count can be measured at runtime and ' +
            'not derived from the configuration.'
    },
    {
        setup: 'You must show your database separates repeatable read from serializable correctly.',
        question: 'What must the checker handle?',
        a: 'More clients',
        b: 'Longer histories',
        c: 'Predicate operations',
        e: 'Bigger workloads',
        mmr: 250,
        tags: ['Consistency & Its Price', 'Isolation Checking'],
        explanation: 'Predicate operations are what distinguishes repeatable read from serializable, they are common in ' +
            'real workloads, and most isolation checkers cannot handle them. A database can therefore pass a check and be ' +
            'wrong at exactly the boundary you were trying to verify. That is a limitation of the tools rather than of the ' +
            'databases under test.'
    },
    {
        setup: 'You cannot rely on the documented isolation level of the database you chose.',
        question: 'What is the practical response?',
        a: 'Change vendors',
        b: 'Trust the docs',
        c: 'Test the guarantee',
        e: 'Lower the level',
        mmr: 250,
        tags: ['Consistency & Its Price', 'Isolation Checking'],
        explanation: 'Violations have been found in production databases that advertise the level they violate, and they ' +
            'were found by generating client workloads and injecting faults rather than by reading documentation. Changing ' +
            'vendor moves to another system that has not been checked. Testing the guarantee against your own workload is ' +
            'the response the evidence actually supports.'
    },
    {
        setup: 'Practitioners name shared databases and poor API design as their commonest microservice debts.',
        question: 'What do those two share?',
        a: 'Both are cheap',
        b: 'Both are rare',
        c: 'Both couple teams',
        e: 'Both are visible',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Shared Database'],
        explanation: 'Shared databases and poor API design are the architectural debts practitioners most often report in ' +
            'microservice systems, and both create coupling between teams. The style was adopted partly to remove that ' +
            'coupling, which is why these two are the debts that matter here rather than the ones a linter would name. ' +
            'This is what practitioners report most, not necessarily what costs most.'
    },
    {
        setup: 'Defect rates across patterns in one industrial system ranged from 63 to 154 percent.',
        question: 'What did the high ones indicate?',
        a: 'Weak developers',
        b: 'Small structures',
        c: 'Large structures',
        e: 'New structures',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'In a 500,000-line commercial product tracked over three years, Observer and Singleton correlated ' +
            'with larger code structures and higher defect rates, while Factory produced more compact and less coupled ' +
            'code with lower defect numbers. The authors read the high-defect patterns as indicators of code needing ' +
            'attention rather than as causes of the defects.'
    },
    {
        setup: 'Your measured complexity is low and your developers still say they are hindered.',
        question: 'What does the alignment suggest?',
        a: 'Dismiss the developers',
        b: 'Dismiss the metric',
        c: 'Investigate the gap',
        e: 'Distrust both sources',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Developer Sentiment'],
        explanation: 'Developer sentiment about being hindered by complexity aligns with measured architectural complexity ' +
            'in aggregate, so a disagreement between the two is unusual enough to be worth understanding. It may be that ' +
            'the metric misses the structure they are fighting, or that the hindrance is not architectural at all. Either ' +
            'way the mismatch is information rather than an error to resolve by picking a side.'
    },
    {
        setup: 'Your team is uniform in experience and you want a fuller picture of your debt.',
        question: 'What would help most?',
        a: 'A longer survey',
        b: 'A better tool',
        c: 'A mixed team',
        e: 'A larger sample',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Debt Causes'],
        explanation: 'Experienced developers name human factors as causes of technical debt and external quality ' +
            'attributes as its effects, while less experienced ones name technical issues and internal quality. A team ' +
            'homogeneous in experience is therefore measurably worse at identifying its own debt, because it sees one half ' +
            'of the picture consistently and confidently.'
    },
    {
        setup: 'Architectural smells in your system line up with issues and with costly commits.',
        question: 'What has that not shown?',
        a: 'The association',
        b: 'The direction',
        c: 'The causal link',
        e: 'The measurement',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Architectural Smells'],
        explanation: 'Automatically detected smell instances across 421 versions of eight systems line up with reported ' +
            'issues and with commits requiring more maintenance effort. That is an association strong enough to stop ' +
            'treating a smell report as a matter of taste, and it is not a demonstration that the smell caused the issue. ' +
            'The distinction matters when the report is used to justify a rewrite.'
    },
    {
        setup: 'You have added small increments of modularity to an aging system for a decade.',
        question: 'What happens to their effect?',
        a: 'It strengthens',
        b: 'It stays constant',
        c: 'It weakens',
        e: 'It reverses',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'System Atrophy'],
        explanation: 'Little increments in modularity as a system evolves are a powerful antidote to atrophy, and the ' +
            'antidote gradually loses its potency as the system ages further. The practice keeps working and works less ' +
            'well each year. The authors\' conclusion is that organisations should plan to phase such systems out rather ' +
            'than expect maintenance to hold indefinitely.'
    },
    {
        setup: 'Most of the time your team loses to debt goes on understanding and measuring it.',
        question: 'What would reduce that most?',
        a: 'Faster builds',
        b: 'More reviewers',
        c: 'Better visibility',
        e: 'Smaller commits',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Debt Interest'],
        explanation: 'Practitioners estimate about 36 percent of development time is wasted on technical debt, and the ' +
            'largest share of that goes on understanding and measuring the debt rather than repaying it. The implication ' +
            'is uncomfortable for a repayment-first plan: the first saving available is in seeing the debt, not in fixing ' +
            'it. The figure is a self-estimate rather than a measurement.'
    },
    {
        setup: 'Autoscaling leaves your utilisation lower than a fixed cluster would.',
        question: 'What might justify that?',
        a: 'Lower cost',
        b: 'Simpler tooling',
        c: 'Protected availability',
        e: 'Faster deploys',
        mmr: 250,
        tags: ['Scaling & Resource Cost', 'Autoscaling'],
        explanation: 'Autoscaling is easy to implement, tends to over-provision, and can produce a lower resource ' +
            'utilisation rate than a fixed scale-out or scale-up strategy. The over-provision is not automatically waste: ' +
            'it is capacity held against demand you did not predict. What it is not is the utilisation improvement it is ' +
            'usually assumed to deliver, and the difference is worth naming when the bill arrives.'
    },
    {
        setup: 'Cutting serverless scaling overhead degrades performance in the systems measured.',
        question: 'What did the authors conclude?',
        a: 'Accept the waste',
        b: 'Abandon serverless',
        c: 'Design better policies',
        e: 'Absorb the overhead',
        mmr: 250,
        tags: ['Scaling & Resource Cost', 'Serverless'],
        explanation: 'Reducing instance churn and the memory it holds typically results in significant performance ' +
            'degradation in current systems, which the authors read as underscoring the need for new, cost-efficient ' +
            'autoscaling strategies. The overhead is a property of the control-plane designs measured rather than a law ' +
            'about serverless, and that is what makes it a target rather than a fact to absorb.'
    },
    {
        setup: 'Two providers meet your availability target and you must choose between them.',
        question: 'What should you compare?',
        a: 'The stated targets',
        b: 'The brand reputation',
        c: 'The contract terms',
        e: 'The regions offered',
        mmr: 250,
        tags: ['Scaling & Resource Cost', 'Cloud Cost'],
        explanation: 'Cloud enterprises charge materially different amounts for configurations meeting equivalent service ' +
            'level agreements, and the difference comes from contract type, instance type and the autoscaling parameters ' +
            'chosen. The target is identical by construction, so comparing targets compares nothing. The price of an ' +
            'availability figure is a property of how it is bought.'
    },
    {
        setup: 'Your board asks for published proof that microservice migrations deliver what they promise.',
        question: 'What can you show them?',
        a: 'Outcome studies',
        b: 'Controlled trials',
        c: 'Motivation surveys',
        e: 'Vendor reports',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Migration Outcomes'],
        explanation: 'Scalability and maintainability drive migration to microservices, yet few studies assess whether the ' +
            'migration delivered either. What the literature can supply is what teams wanted and what they experienced ' +
            'along the way. What it cannot yet supply is the before-and-after measurement a board is asking for, and ' +
            'saying so is more defensible than substituting a motivation survey for one.'
    },
    {
        setup: 'A DevOps consultant tells you microservices and DevOps always travel together in practice.',
        question: 'How does observation compare?',
        a: 'Stronger link',
        b: 'Identical link',
        c: 'Weaker link',
        e: 'Reversed link',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'DevOps'],
        explanation: 'A cross-company ethnographic study found the relationship between DevOps adoption and microservice ' +
            'adoption weaker in observed teams than the literature describes. They do travel together often enough to ' +
            'explain the belief. What the observation does not support is treating either one as a reliable indicator of ' +
            'the other, or as a precondition for it.'
    },
    {
        setup: 'A service pattern is proposed to make your system easier to change later.',
        question: 'What does the experiment support?',
        a: 'Clear gains',
        b: 'Clear losses',
        c: 'Weak conclusions',
        e: 'Expert-only gains',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Service Patterns'],
        explanation: 'A controlled experiment with 69 participants found no clear evidence of a decisive positive effect ' +
            'from service-based patterns on evolvability, with efficiency 12 percent higher in the pattern group but not ' +
            'statistically significant. The authors suggest the effect may need more experienced participants or a larger ' +
            'system to appear, which is a hypothesis rather than a finding.'
    },
    {
        setup: 'You keep two chatty services on one machine rather than splitting them across two.',
        question: 'What have you protected?',
        a: 'Deployment speed',
        b: 'Storage cost',
        c: 'Communication cost',
        e: 'Build duration',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Granularity'],
        explanation: 'Distributing services across machines can significantly enhance scalability under high workloads ' +
            'and does so at the cost of increased communication overhead between processes and machines. Co-locating two ' +
            'services that talk constantly keeps that cost down and gives up the independent scaling. Which trade is right ' +
            'depends on whether the pair is the part under load.'
    },
    {
        setup: 'You must pick a database whose isolation guarantee you can actually rely on.',
        question: 'What should decide it?',
        a: 'The documentation',
        b: 'The vendor claim',
        c: 'Independent checking',
        e: 'The release notes',
        mmr: 250,
        tags: ['Consistency & Its Price', 'Isolation Levels'],
        explanation: 'A black-box checker found 48 unique isolation anomalies across five widely used relational databases ' +
            'and all their supported levels, and similar tools have found violations in cloud databases advertising ' +
            'snapshot isolation. Documentation states an intent. Checking is what has repeatedly disagreed with it, which ' +
            'makes it the only one of these that carries evidence.'
    },
    {
        setup: 'Your anomaly count doubles after a release that changed no configuration at all.',
        question: 'What most likely changed?',
        a: 'The database version',
        b: 'The network latency',
        c: 'The transaction mix',
        e: 'The client library',
        mmr: 250,
        tags: ['Consistency & Its Price', 'Anomalies'],
        explanation: 'The number of consistency anomalies an application experiences depends on its transaction mix, and ' +
            'introducing a single new transaction type can change that number dramatically. A release that adds a ' +
            'transaction changes the mix without touching any setting. That is why the count is measured at runtime rather ' +
            'than predicted from configuration.'
    },
    {
        setup: 'Your checker cannot handle predicate operations and you need a serializability result.',
        question: 'What should you report?',
        a: 'A clean result',
        b: 'A failing result',
        c: 'An incomplete result',
        e: 'A provisional pass',
        mmr: 250,
        tags: ['Consistency & Its Price', 'Isolation Checking'],
        explanation: 'Predicate operations are essential for distinguishing repeatable read from serializable and most ' +
            'checkers cannot handle them, so a run without them has not tested the distinction it was asked about. ' +
            'Reporting a pass would overstate what was checked. Reporting the gap is what lets somebody else decide ' +
            'whether the untested boundary matters for the workload.'
    },
    {
        setup: 'Practitioners report shared databases as their most common microservice debt.',
        question: 'What makes it costly?',
        a: 'Storage duplication',
        b: 'Query complexity',
        c: 'Coupling between teams',
        e: 'Backup duration',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Shared Database'],
        explanation: 'Shared databases and poor API design are the debts practitioners most often report in microservice ' +
            'systems, and what both have in common is that they create coupling between teams. The technical costs are ' +
            'real and secondary. The expensive part is that two teams must now coordinate to change something either ' +
            'could otherwise change alone.'
    },
    {
        setup: 'A colleague dismisses architecture research because so much of it is case studies.',
        question: 'What does that miss?',
        a: 'Case studies mislead',
        b: 'Experiments dominate',
        c: 'Evaluation is mature',
        e: 'Proofs are common',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Evidence Limits'],
        explanation: 'Most empirical work in software architecture is case-study based rather than experimental, and ' +
            'architecture evaluation is nonetheless among the more mature sub-areas of the field. The design limits what ' +
            'generalises rather than what is true. Dismissing the whole field for its method throws away the sub-area that ' +
            'has the most usable evidence in it.'
    },
    {
        setup: 'You are asked whether adding a pattern here will improve the quality of the module.',
        question: 'What is the honest answer?',
        a: 'It will improve',
        b: 'It stays flat',
        c: 'It depends heavily',
        e: 'It will worsen',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'Patterns in practice have been shown to impact several quality attributes negatively, a systematic ' +
            'mapping found no firm support for general claims about them, and a multi-site replication found the benefit ' +
            'depends on the pattern and on whether the developer knows it. All three results point the same way: the ' +
            'general question has no answer and the specific one does.'
    },
    {
        setup: 'Two classes in your system use Observer and two use Factory, and defects cluster.',
        question: 'Where would you expect them?',
        a: 'Around Factory',
        b: 'Around both equally',
        c: 'Around Observer',
        e: 'Around neither',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'In a 500,000-line commercial product tracked over three years, Observer and Singleton correlated ' +
            'with larger code structures and higher defect rates while Factory produced more compact, less coupled code ' +
            'with lower defect numbers. The authors read the high-defect patterns as indicators of code that needs ' +
            'attention rather than as the cause of the defects.'
    },
    {
        setup: 'Your pattern classes change constantly and a reviewer says the patterns caused it.',
        question: 'What is the weaker reading?',
        a: 'They mark volatility',
        b: 'They attract change',
        c: 'They cause change',
        e: 'They follow churn',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'Classes participating in design patterns were among the most change-prone in the system studied, ' +
            'and the relationship survived accounting for class size, which had the strongest relationship with change on ' +
            'its own. Patterns are applied where change is expected, so they sit on the volatile parts by construction. ' +
            'The causal reading is the one the data does not support.'
    },
    {
        setup: 'You want to slow the architectural degradation of a fast-moving open-source project.',
        question: 'Which cause would you address?',
        a: 'Language choice',
        b: 'Repository layout',
        c: 'Developer awareness',
        e: 'Licence terms',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Degradation Causes'],
        explanation: 'Rapid evolution, frequent change and a lack of developer awareness are the most commonly reported ' +
            'causes of architectural degradation in open-source systems. The first two are what the project is for and ' +
            'cannot be reduced without reducing the project. Awareness is the one of the three a maintainer can actually ' +
            'move, which is why it is where the effort goes.'
    },
    {
        setup: 'You survey a mixed-experience team about the causes of the debt they live with.',
        question: 'What do you gain?',
        a: 'A faster answer',
        b: 'A shorter list',
        c: 'A fuller picture',
        e: 'A cheaper survey',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Debt Causes'],
        explanation: 'Experienced developers focus on human factors as causes of debt and external quality attributes as ' +
            'effects, while less experienced ones focus on technical issues and internal quality. Neither group is wrong ' +
            'and neither is complete. A mixed team surveys both halves at once, which is the practical reason to keep the ' +
            'experience range wide rather than an argument about fairness.'
    },
    {
        setup: 'You extend a module that already carries many shortcuts, and you are careful about it.',
        question: 'What still works against you?',
        a: 'The review process',
        b: 'The test suite',
        c: 'The surrounding debt',
        e: 'The build system',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Broken Windows'],
        explanation: 'A controlled experiment with 29 developers found that high debt density made them significantly more ' +
            'likely to reimplement rather than reuse, to choose non-descriptive variable names, and to introduce further ' +
            'smells, with the effect confirmed qualitatively. Intending to be careful is not what the experiment ' +
            'manipulated. The environment was, and it moved the behaviour anyway.'
    },
    {
        setup: 'Your smell report names eight modules and you have budget to examine two.',
        question: 'What should narrow the list?',
        a: 'Alphabetical order',
        b: 'Module size alone',
        c: 'Reported issues',
        e: 'Author seniority',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Architectural Smells'],
        explanation: 'Architectural smell instances line up with the issues reported in a system\'s tracker and with ' +
            'commits requiring more maintenance effort. Crossing the smell report with the issue history therefore ' +
            'narrows to the smells that are already costing something. Size alone would work partly, because size is a ' +
            'confound in the same finding rather than an independent signal.'
    },
    {
        setup: 'Your fixed cluster is replaced by autoscaling and the monthly bill rises.',
        question: 'What is the likely cause?',
        a: 'Higher traffic',
        b: 'Higher prices',
        c: 'Systematic over-provision',
        e: 'Longer retention',
        mmr: 250,
        tags: ['Scaling & Resource Cost', 'Autoscaling'],
        explanation: 'Auto-scaling is easy to implement and tends to over-provision resources, and benchmarking found it ' +
            'can leave a lower utilisation rate than a fixed scale-out or scale-up strategy. The extra capacity is bought ' +
            'against demand that may not arrive. That can be a sound purchase and it is not the efficiency gain the switch ' +
            'was usually sold as.'
    },
    {
        setup: 'You cut warm capacity in your serverless deployment and watch the latency figures.',
        question: 'What should you expect?',
        a: 'Lower latency',
        b: 'Unchanged latency',
        c: 'Higher latency',
        e: 'Unchanged cost',
        mmr: 250,
        tags: ['Scaling & Resource Cost', 'Serverless'],
        explanation: 'Reducing the overheads of serverless autoscaling typically results in significant performance ' +
            'degradation in current systems. The churn and the memory held above what is used are buying readiness, so ' +
            'removing them returns the cost and takes the readiness with it. The authors read this as a call for better ' +
            'policies rather than as a reason to accept the bill.'
    },
    {
        setup: 'A conference talk reports that a migration made a system far more maintainable.',
        question: 'Which kind of claim is that?',
        a: 'A measured outcome',
        b: 'A controlled result',
        c: 'A reported experience',
        e: 'A replicated finding',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Migration Outcomes'],
        explanation: 'Scalability and maintainability are what drives migration, and few studies assess whether the ' +
            'migration delivered either. A talk describing a team\'s experience is worth hearing and is not an outcome ' +
            'measurement. The distinction matters because a business case built from a stack of such talks still contains ' +
            'no measurement of the thing it promises.'
    },
    {
        setup: 'Your organisation adopts DevOps practices and expects microservice adoption to follow.',
        question: 'How reliable is that expectation?',
        a: 'Highly reliable',
        b: 'Perfectly reliable',
        c: 'Not very reliable',
        e: 'Reliable when funded',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'DevOps'],
        explanation: 'The relationship between DevOps adoption and microservice adoption was found weaker in observed ' +
            'teams than the literature describes. The two are associated and neither reliably predicts the other, so ' +
            'planning one as a consequence of the other assumes a link the ethnographic evidence did not find at that ' +
            'strength.'
    },
    {
        setup: 'You run one benchmark of a monolith against its service split and publish the result.',
        question: 'What must the write-up state?',
        a: 'The language used',
        b: 'The team involved',
        c: 'The replication regime',
        e: 'The test duration',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Monolith'],
        explanation: 'A monolith outperforms the equivalent service split on a single machine, and the service split wins ' +
            'once both are replicated and scaled out. Both results are supported and they point opposite ways, so a ' +
            'benchmark that does not state which regime it ran in cannot be attached to either and cannot be argued with.'
    },
    {
        setup: 'A small team quotes a large platform\'s migration as precedent for its own.',
        question: 'What breaks the precedent?',
        a: 'Different languages',
        b: 'Different sectors',
        c: 'Vertical headroom',
        e: 'Different timezones',
        mmr: 250,
        tags: ['Decomposition & Service Boundaries', 'Migration Motivation'],
        explanation: 'The benefits smaller organisations expect from microservice migration, extrapolated from ' +
            'large-platform case studies, are not supported by the evidence for systems that can still be scaled ' +
            'vertically. Headroom on a single machine is the condition that separates the two situations, and it is the ' +
            'one nobody checks before quoting the precedent.'
    },
    {
        setup: 'Your database advertises snapshot isolation and a subtle data error appears in production.',
        question: 'What is worth ruling out?',
        a: 'A network fault',
        b: 'A clock skew',
        c: 'An isolation violation',
        e: 'A disk error',
        mmr: 250,
        tags: ['Consistency & Its Price', 'Isolation Levels'],
        explanation: 'Snapshot isolation anomalies have been found in production cloud databases that claim to provide ' +
            'the guarantee, and black-box checkers have reproduced thousands of known violations while finding new ones. ' +
            'The advertised level is a claim by the vendor. Treating it as ruled out by definition removes a real ' +
            'candidate from the list before it is examined.'
    },
    {
        setup: 'You add a reporting transaction to a system whose anomaly rate has been stable for a year.',
        question: 'What has changed underneath?',
        a: 'The isolation level',
        b: 'The replica count',
        c: 'The transaction mix',
        e: 'The network latency',
        mmr: 250,
        tags: ['Consistency & Its Price', 'Anomalies'],
        explanation: 'The number of consistency anomalies an application actually experiences depends on its transaction ' +
            'mix, and the introduction of a new transaction type can have a dramatic effect on that number. Nothing in ' +
            'the configuration moved. What moved is which of the anomalies the level permits are now reachable by the ' +
            'transactions the application runs.'
    },
    {
        setup: 'Your checker separates every isolation level except repeatable read from serializable.',
        question: 'What is it missing?',
        a: 'Nested transactions',
        b: 'Longer timeouts',
        c: 'Range predicates',
        e: 'Larger batches',
        mmr: 250,
        tags: ['Consistency & Its Price', 'CAP'],
        explanation: 'Predicate operations are what distinguishes repeatable read from serializable, they are common in real ' +
            'workloads, and most isolation checkers cannot handle them. A checker that separates every other pair and stops ' +
            'at this one has hit exactly that limit. The gap is in the tool rather than in the database it was pointed at.'
    },
    {
        setup: 'Two teams must both change a table that sits behind both of their services.',
        question: 'What have they inherited?',
        a: 'A schema problem',
        b: 'A backup problem',
        c: 'A coordination cost',
        e: 'A licensing cost',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Shared Database'],
        explanation: 'Shared databases and poor API design are the architectural debts practitioners most often report in ' +
            'microservice systems, and both create coupling between teams. The technical work of changing a schema is ' +
            'ordinary. The cost that makes it debt is that two teams must now agree before either can move, which is what ' +
            'the split was meant to remove.'
    },
    {
        setup: 'You want experimental evidence for an architectural practice and find only case studies.',
        question: 'What follows about the field?',
        a: 'Practice fails',
        b: 'Practice works',
        c: 'Young field',
        e: 'Weak studies',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Evidence Limits'],
        explanation: 'Most empirical work in software architecture is case-study based rather than experimental, and the ' +
            'field has published lessons on the difficulty of doing otherwise. The absence of experiments is a property of ' +
            'the discipline rather than a verdict on any practice, and it bounds what generalises rather than what is ' +
            'true of the cases described.'
    },
    {
        setup: 'Your developers report no difficulty and your complexity metrics are climbing steadily.',
        question: 'Which reading fits the evidence?',
        a: 'Sentiment errs',
        b: 'Metrics err',
        c: 'Unusual divergence',
        e: 'Both meaningless',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Developer Sentiment'],
        explanation: 'Developer sentiment about being hindered by complexity aligns with measured architectural ' +
            'complexity across 1,252 projects, so the two agreeing is the expected case and a divergence is worth ' +
            'investigating rather than resolving by picking a winner. The alignment holds in aggregate and not for any ' +
            'individual developer, which is one explanation a small team should consider.'
    },
    {
        setup: 'Your maintenance programme fixes modules one at a time and never touches the joins.',
        question: 'What will the failure profile do?',
        a: 'Fall overall',
        b: 'Rise overall',
        c: 'Shift in kind',
        e: 'Stay identical',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Modular Maintenance'],
        explanation: 'Modular maintenance is markedly more effective than architectural maintenance at reducing failures ' +
            'caused by local errors, while increasing failures arising from the interactions it leaves alone. The ' +
            'programme is not ineffective and it is not a net reduction either. It exchanges failures you understand for ' +
            'failures that emerge from how the pieces meet.'
    },
    {
        setup: 'A tool reports every module in your system as smelly and the team stops reading it.',
        question: 'What restores its value?',
        a: 'Stricter tools',
        b: 'Different tools',
        c: 'Issue cross-referencing',
        e: 'Weekly schedules',
        mmr: 250,
        tags: ['Coupling & Change Cost', 'Architectural Smells'],
        explanation: 'Architectural smell instances line up with the issues reported in a system and with commits that ' +
            'demand more maintenance effort. A report that flags everything carries no ordering, and the issue history ' +
            'supplies one from evidence rather than from severity settings. That turns a list into the subset already ' +
            'costing something.'
    },
    {
        setup: 'You want to slow architectural degradation and cannot slow the rate of change.',
        question: 'Which lever remains?',
        a: 'Stricter reviews',
        b: 'Longer releases',
        c: 'Developer awareness',
        e: 'Smaller commits',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Degradation Causes'],
        explanation: 'Rapid evolution, frequent change and a lack of developer awareness are the most commonly reported ' +
            'causes of architectural degradation in open-source systems. The first two are usually what the project is ' +
            'for. Awareness is the cause a team can move without giving up the pace, which is why it is where the effort ' +
            'goes when the pace is not negotiable.'
    },
    {
        setup: 'You must estimate the interest your architectural debt will accrue over the next year.',
        question: 'What shape should you assume?',
        a: 'Uniformly exponential',
        b: 'Uniformly flat',
        c: 'Mostly linear',
        e: 'Uniformly linear',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Debt Interest'],
        explanation: 'Most architectural debts accrue interest at a stable linear rate, while a minority accrue at an ' +
            'exponential rate and are the ones worth prioritising. A uniform assumption in either direction is wrong in ' +
            'the way that matters: flat or linear everywhere hides the minority, and exponential everywhere makes ' +
            'prioritisation meaningless because everything looks urgent.'
    },
    {
        setup: 'You place a difficult feature in the cleanest module you have rather than the messiest.',
        question: 'What does that buy?',
        a: 'Faster estimates',
        b: 'Simpler reviews',
        c: 'Less new debt',
        e: 'Smaller diffs',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Broken Windows'],
        explanation: 'A controlled experiment with 29 developers found that high technical debt density made them ' +
            'significantly more likely to reimplement rather than reuse, to choose non-descriptive names and to introduce ' +
            'further smells. Where the work lands therefore changes how much new debt it creates, which is a cost no ' +
            'estimate of the feature itself contains.'
    },
    {
        setup: 'Your remediation plan targets the architectural debt because it is the expensive kind.',
        question: 'What else does it need?',
        a: 'A larger budget',
        b: 'A longer timeline',
        c: 'A detection method',
        e: 'A smaller scope',
        mmr: 250,
        tags: ['Architectural Debt Over Time', 'Debt Detection'],
        explanation: 'Architectural debt is much harder to detect as well as far more expensive to remediate than ' +
            'code-level debt, because it propagates through architectural dependencies. A plan that budgets for the ' +
            'repair and not for finding the thing to repair has costed the second half of the work only. Detection is ' +
            'where the difficulty starts rather than where it ends.'
    },
    {
        setup: 'Your bill rises after enabling autoscaling and utilisation falls at the same time.',
        question: 'Is that a contradiction?',
        a: 'Always contradictory',
        b: 'Usually contradictory',
        c: 'Not contradictory',
        e: 'Contradictory under load',
        mmr: 250,
        tags: ['Scaling & Resource Cost', 'Autoscaling'],
        explanation: 'Autoscaling tends to over-provision resources and can leave a lower utilisation rate than a fixed ' +
            'scale-out or scale-up strategy. Paying for more capacity and using a smaller fraction of it are the same ' +
            'phenomenon rather than two conflicting measurements. Whether the spare capacity is worth its price is a ' +
            'separate question the figures do not answer.'
    },
    {
        setup: 'Your serverless bill is dominated by capacity that never handled a request.',
        question: 'What is that capacity for?',
        a: 'Billing minimums',
        b: 'Logging buffers',
        c: 'Readiness on demand',
        e: 'Vendor margin',
        mmr: 250,
        tags: ['Scaling & Resource Cost', 'Serverless'],
        explanation: 'Serverless systems allocate two to ten times more memory than is actively used and spend the ' +
            'equivalent of 10 to 40 percent of request-handling CPU cycles on instance churn, and reducing those ' +
            'overheads degrades performance in current systems. The unused capacity is buying the ability to answer the ' +
            'next request quickly, which is the product being sold.'
    }
];
exports.default = architectQuestions;
