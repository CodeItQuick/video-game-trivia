"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const platformQuestions = [
    {
        setup: 'Your pipeline takes forty minutes and the team keeps retrying failed steps to get it green.',
        question: 'What is the retrying doing?',
        a: 'Finding real bugs',
        b: 'Saving review time',
        c: 'Lengthening the build',
        e: 'Reducing flakiness',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'Rerunning failed commands is the factor most strongly associated with long build durations, ahead of project ' +
            'size, team size and test density. Across nearly a million builds, actions taken to fix a breakage reliably ' +
            'increase duration without guaranteeing a passing build. So the retry buys neither the bug nor the stability it ' +
            'feels like it is buying, and it charges the whole team the wait.'
    },
    {
        setup: 'You are asked where to spend effort so that every team in the company gets a faster pipeline.',
        question: 'Which stages are shared?',
        a: 'Retrieving the dependencies',
        b: 'Uploading the artifacts',
        c: 'Compiling and testing',
        e: 'Setting up environments',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'Across 22.2 million builds, heavy users and ordinary users spend significantly different proportions of time ' +
            'on seven of the nine build actions. The two they do not differ on are compilation and testing, which take a ' +
            'median third of build time for everybody. That is what makes them the right target: optimising an action that ' +
            'only one group is slow at helps only that group.'
    },
    {
        setup: 'A leader asks why the DevOps rollout stalled when every tool was bought and installed.',
        question: 'What most commonly blocks adoption?',
        a: 'Tooling gaps',
        b: 'Budget limits',
        c: 'Organisational culture',
        e: 'Hardware capacity',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'DevOps Culture'],
        explanation: 'Reviews of adoption put organisational culture at the front of what hinders it, alongside technical ' +
            'infrastructure gaps, skill gaps and compliance requirements. The success factors span technical, ' +
            'organisational and social dimensions together, and team collaboration and communication is the capability most ' +
            'consistently reinforced across the literature. Tools are the part you can buy, which is why they get bought first.'
    },
    {
        setup: 'Six teams have each hand-rolled retries, mutual TLS and tracing inside their own services.',
        question: 'What consolidates those concerns?',
        a: 'A shared library',
        b: 'A single gateway',
        c: 'A service mesh',
        e: 'A config server',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Networking'],
        explanation: 'A mesh moves retries, transport security and tracing into the infrastructure layer, so the behaviour ' +
            'is consistent across services and nobody edits application code to change it. A shared library is the closest ' +
            'wrong answer and the one most teams try first: it works and it still requires every service to upgrade and ' +
            'redeploy, which is where consistency quietly breaks down.'
    },
    {
        setup: 'A manager proposes raising the review-coverage target to bring post-release defects down.',
        question: 'What does the replication show?',
        a: 'Coverage drives defects',
        b: 'Coverage is irrelevant',
        c: 'The link is indirect',
        e: 'Coverage raises defects',
        mmr: 350,
        tags: ['Release & Change Control', 'Code Review'],
        explanation: 'Review coverage, participation and expertise do associate with post-release defects, and a replication on a ' +
            'different code base could not reproduce that as a direct effect. Models built without any review predictor fit ' +
            'as well or better, and prior defects, module size and authorship carry the relationship. The path that ' +
            'survives runs the other way round: changes with no review discussion tend to sit in files that already had ' +
            'many defects.'
    },
    {
        setup: 'Someone edits a deployment by hand at two in the morning and the change vanishes twenty minutes later.',
        question: 'What is running?',
        a: 'A cron job',
        b: 'An admission webhook',
        c: 'A reconciler',
        e: 'A backup restore',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'A reconciler continuously compares the cluster against the definition in version control and puts it ' +
            'back when the two differ. The manual edit was never rejected, which is what an admission webhook would have ' +
            'done; it was accepted and then undone. That is the property being bought: the repository is the state, and ' +
            'anything not in it is temporary by design.'
    },
    {
        setup: 'You run forty HTTP services, each with its own cloud load balancer, and the bill is climbing.',
        question: 'What reduces the balancer count?',
        a: 'Fewer replicas',
        b: 'Node ports',
        c: 'Ingress routing',
        e: 'Smaller instances',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Networking'],
        explanation: 'A single ingress fronts many services and routes by host and path, so forty provisioned load ' +
            'balancers become one. Node ports also avoid the per-service balancer and give up the managed routing and TLS ' +
            'that made the balancers worth having. Reserved pricing pays less for the same forty, which is a discount ' +
            'rather than a fix.'
    },
    {
        setup: 'You cannot review every change and want the review effort to find the most defects.',
        question: 'For a fifth of the effort, what share?',
        a: 'Nearly all',
        b: 'About a tenth',
        c: 'About a third',
        e: 'About two thirds',
        mmr: 350,
        tags: ['Release & Change Control', 'Change Risk'],
        explanation: 'Ranking changes by modelled risk finds about 35% of all defect-inducing changes for 20% of the effort it would ' +
            'take to inspect every change, measured across six open-source and five commercial projects. The other 65% is ' +
            'the cost you accept for spending a fifth of the effort. The risk itself is predicted from the change: lines ' +
            'added and deleted, how far it spreads across files and subsystems, and the experience of its author.'
    },
    {
        setup: 'Two servers built from the same script have drifted apart after a year of patching.',
        question: 'What prevents that drift?',
        a: 'Stricter change control',
        b: 'More frequent patching',
        c: 'Replacing not patching',
        e: 'Longer test cycles',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Every in-place change is a chance for two machines to diverge, and a year of them guarantees it. ' +
            'Building a new image and replacing the server means the running state always came from a definition someone ' +
            'can read. Audits detect drift after it exists and change control slows how fast it accumulates; neither ' +
            'removes the mechanism that creates it.'
    },
    {
        setup: 'Two branches conflict and the team argues about which conflict will take longest to resolve.',
        question: 'What predicts the time?',
        a: 'The conflict size',
        b: 'The language used',
        c: 'The merge size',
        e: 'The branch age',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Across 66 projects and about 81,000 merge scenarios, the characteristics of the whole merge correlate with ' +
            'resolution time more strongly than the characteristics of the conflict inside it. The chunks and lines in the ' +
            'merge, the developers involved and the complexity of the surrounding code all matter, and committing in small ' +
            'chunks makes resolution measurably faster with everything else held constant.'
    },
    {
        setup: 'You are asked to predict which pushes will break the build before they run.',
        question: 'Which signal dominates?',
        a: 'The author seniority',
        b: 'The time of day',
        c: 'The last build result',
        e: 'The branch name',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'Prediction models fitted on 56,019 builds put the previous build information among the most influential ' +
            'features, alongside project statistics such as team size and the types of files changed. The same history effect ' +
            'explains timeouts. Seniority carries far less than practitioners expect, and one study of 101,149 pull requests ' +
            'found no correlation with build success at all.'
    },
    {
        setup: 'A team wants their builds under ten minutes and starts adding parallel runners.',
        question: 'What did measurement favour?',
        a: 'More parallel runners',
        b: 'Bigger machines',
        c: 'Caching stable content',
        e: 'Fewer test suites',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'Across 104,442 builds in 67 projects, builds ran faster when configured to cache content that does not change ' +
            'often and to finish as soon as the required jobs finish. About 40% of the studied projects did not use or ' +
            'misused those configurations. Hardware helps and it is the second lever; the first is the work that did not need ' +
            'repeating.'
    },
    {
        setup: 'Your team keeps a build health dashboard and argues about which sub-practice to fix.',
        question: 'What links to fewer bug issues?',
        a: 'Pipeline count',
        b: 'Runner capacity',
        c: 'Breakage lifetime',
        e: 'Deployment frequency',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'Tracking 90 projects over two years, build activity, build health and time to fix broken builds all correlated ' +
            'with the number of bug-related issues, while build activity and commit activity correlated with merged pull ' +
            'requests. Earlier work measured whether a project adopted a service at all; the sub-practices are what actually ' +
            'move with the outcomes.'
    },
    {
        setup: 'Someone proposes measuring build optimisation success against the whole research literature.',
        question: 'How many problems does it hold?',
        a: 'Roughly a dozen',
        b: 'One broad problem',
        c: 'Two, plus flakiness',
        e: 'Too many to count',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Optimisation'],
        explanation: 'A systematic review of 97 studies published between 2006 and 2024 found the field divides into exactly two ' +
            'problems, long build durations and build failures, with recent work adding flaky failures caused by ' +
            'environmental issues rather than by code. It is a claim about coverage of the literature, not about what any one ' +
            'team should do first.'
    },
    {
        setup: 'You are told that experienced developers can name what makes a branch conflict-prone.',
        question: 'What did testing their list show?',
        a: 'Most held up',
        b: 'Half held up',
        c: 'None held up',
        e: 'All held up',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Seven indicators were inferred from a survey of 41 developers and then tested against 163 projects, 21,488 merge ' +
            'scenarios and 49,449,773 lines of code. Not one predicted conflict frequency. The indicators included commit ' +
            'counts, sizes and scattering. The hypotheses came from practitioners and the data refused them, which is what ' +
            'makes this unusually reliable.'
    },
    {
        setup: 'Two branches are about to merge and you want to know which side matters more.',
        question: 'Which branch drives conflict?',
        a: 'They matter equally',
        b: 'The receiving branch',
        c: 'The incoming branch',
        e: 'Neither matters',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Branching'],
        explanation: 'Across 182,273 merge scenarios in eight languages, attributes of the branch being integrated influenced conflict ' +
            'more than the same attributes on the receiving side. Changed files, commits, changed lines and committers carry ' +
            'the most weight. Version control surfaces neither asymmetry, which is why practitioners rarely hold this one.'
    },
    {
        setup: 'You want to shorten the time your team spends resolving conflicts.',
        question: 'What actually shortens it?',
        a: 'Better merge tools',
        b: 'Longer review cycles',
        c: 'Smaller commits',
        e: 'More reviewers',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Across 66 projects and roughly 81,000 merge scenarios, committing in small chunks made resolution measurably ' +
            'faster with everything else held constant. The characteristics of the whole merge correlate with resolution time ' +
            'more strongly than those of the conflict inside it, and the dependencies between conflicting and non-conflicting ' +
            'code are named as a main driver.'
    },
    {
        setup: 'A colleague argues that toggling a feature off is free once the code has shipped.',
        question: 'What accumulates instead?',
        a: 'Faster releases',
        b: 'Simpler branches',
        c: 'Unremoved toggles',
        e: 'Smaller diffs',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Feature Flags'],
        explanation: 'Toggle removal lags addition consistently: 75% are removed within 49 weeks in one corpus and a fraction never ' +
            'are, with removal trailing additions by 35% and 13% in two large projects. Toggle usage patterns also measurably ' +
            'raise code complexity. The toggle buys a smaller merge and charges the interest somewhere the release notes do ' +
            'not show.'
    },
    {
        setup: 'You inherit a pull request queue and want the reviews to catch the most defects.',
        question: 'What should you rank on?',
        a: 'Submission order',
        b: 'Author seniority',
        c: 'Modelled change risk',
        e: 'Lines of code',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Pull Requests'],
        explanation: 'Ranking by modelled change risk finds about 35% of defect-inducing changes for a fifth of the effort of ' +
            'inspecting everything. The risk comes from the change itself: size, how far it spreads, and author experience. ' +
            'Lines of code is one input among several and is much weaker alone, and submission order encodes nothing about ' +
            'risk.'
    },
    {
        setup: 'A release manager asks which patches they are most likely to wave through.',
        question: 'What did the interviews reveal?',
        a: 'Only the small patches',
        b: 'Only the urgent patches',
        c: 'Familiar components and authors',
        e: 'Strictly by the rota',
        mmr: 350,
        tags: ['Release & Change Control', 'Change Governance'],
        explanation: 'Interviews with three release managers alongside statistical analysis found they were measurably more inclined ' +
            'to accept promotion requests concerning certain components, and from certain developers. Most requests concern a ' +
            'wrong behaviour or a crash, so the urgency is genuine. The bias is in who and what gets trusted, which no policy ' +
            'document records.'
    },
    {
        setup: 'You want to know whether faster releases made your product less secure.',
        question: 'What did the comparison show?',
        a: 'The rate rose',
        b: 'The rate halved',
        c: 'The rate held',
        e: 'The rate doubled',
        mmr: 350,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'Reported vulnerabilities in rapid-release versions were correlated against extended-release versions of the same ' +
            'code base, which removes most causes other than the cycle itself. The rate did not rise, and newly released ' +
            'unfamiliar code took attackers time to exploit. It is one product and the authors present it as provocative ' +
            'rather than settled.'
    },
    {
        setup: 'You are choosing what to gate before a release and have limited attention.',
        question: 'Where do escaped defects concentrate?',
        a: 'In new modules',
        b: 'In small files',
        c: 'In old churning components',
        e: 'In test code',
        mmr: 350,
        tags: ['Release & Change Control', 'Change Risk'],
        explanation: 'Across more than 14,000 defects mined from open-source C, C++ and Java systems, the defects that escaped testing ' +
            'concentrated in older, frequently modified, high-churn components and took longer and more complex fixes than ' +
            'those caught earlier. The authors conclude that residual defects come from evolutionary and process dynamics ' +
            'rather than from code structure alone.'
    },
    {
        setup: 'Your organisation reports a change failure rate to the board every quarter.',
        question: 'What bounds that number?',
        a: 'The sample size',
        b: 'The reporting tool',
        c: 'The absent definition',
        e: 'The release calendar',
        mmr: 350,
        tags: ['Release & Change Control', 'Metrics'],
        explanation: 'A review of 139 documents found 22 main delivery metrics in circulation with no agreed definition across the ' +
            'community. Two organisations reporting the same metric are frequently not measuring the same thing. Sample size ' +
            'and tooling are real concerns and they sit downstream of this one: you cannot aggregate a measure nobody has ' +
            'defined.'
    },
    {
        setup: 'You run a linter over your provisioning scripts and it reports a long list.',
        question: 'What does that list undercount?',
        a: 'Nothing at all',
        b: 'Formatting problems',
        c: 'Flow-dependent smells',
        e: 'Duplicate resources',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Over 55% of infrastructure security smells involve data-flow indirection and over 32% require a whole-project ' +
            'analysis to detect, measured against an oracle of 243 real smells across more than 15,000 scripts. A syntactic ' +
            'linter therefore reports a floor rather than a count, and every prevalence figure produced by one inherits that ' +
            'boundary.'
    },
    {
        setup: 'Three reviewers disagree about whether a provisioning script has a smell.',
        question: 'How often do raters disagree?',
        a: 'As common as in code',
        b: 'Rarer than in code',
        c: 'Far more common',
        e: 'Effectively never',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'In re-analysis of the oracle dataset behind a state-of-the-art detector, 46.3% of infrastructure smell ' +
            'incidences drew at least one dissenting vote among three inspectors, against 1.6% for smells in ordinary source ' +
            'code. Admins by default, empty passwords and hard-coded secrets are read most differently. Majority voting ' +
            'therefore hides the range of interpretation.'
    },
    {
        setup: 'A director asks what the DevOps literature actually agrees is crucial.',
        question: 'What converges across it?',
        a: 'Investment in toolchains',
        b: 'Breadth of automation',
        c: 'Collaboration and communication',
        e: 'Sponsorship from executives',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'Collaboration and communication converges from three directions: named as the top capability, named as the top ' +
            'critical challenge when it is absent, and appearing as the first grouping of critical success factors. Nearly a ' +
            'hundred distinct success factors exist across the literature because each study names its own, so convergence ' +
            'rather than count is what makes this one stand.'
    },
    {
        setup: 'Someone claims their organisation reached DevOps maturity because the tooling is in place.',
        question: 'What does grounded theory find?',
        a: 'Tooling is sufficient',
        b: 'Tooling is irrelevant',
        c: 'Collaboration is the core',
        e: 'Maturity is unmeasurable',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'A grounded theory built from fifteen successful adoptions across different domains and countries provides ' +
            'evidence that collaboration is the core concern, and the authors state it as contrasting with an existing wisdom ' +
            'that automation and tooling can be enough. Tooling is not irrelevant; it is the part that can be bought, which ' +
            'is why it gets mistaken for the whole.'
    },
    {
        setup: 'You are asked whether DevOps adoption improved the state of the code base.',
        question: 'What did twelve months show?',
        a: 'Code quality improved',
        b: 'Both halves improved',
        c: 'Only delivered quality',
        e: 'Neither improved',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Delivery'],
        explanation: 'Following one company for twelve months, delivered product quality improved on customer-reported defects, ' +
            'demands delivered per month and user satisfaction, while bugs, security vulnerabilities, code smells, duplicated ' +
            'code and complexity did not move. So the claim holds for what the customer receives and is unsupported for what ' +
            'the repository contains.'
    }
];
exports.default = platformQuestions;
