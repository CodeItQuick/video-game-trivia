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
    }
];
exports.default = architectQuestions;
