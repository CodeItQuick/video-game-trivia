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
        question: 'What did the build data favour?',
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
        question: 'What did the security comparison show?',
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
        question: 'Where do escaped defects sit?',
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
    },
    {
        setup: 'Your service reports 99% build success and developers still distrust it.',
        question: 'What could explain that gap?',
        a: 'Slow notifications',
        b: 'Poor log formatting',
        c: 'Jobs failing silently',
        e: 'Too many branches',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'Across 142,387 industrial jobs, 11% of successful ones were rerun and 35% of those reruns came more than a day ' +
            'later. Eleven categories of silent failure were catalogued from public issues, led by artifact operation errors, ' +
            'caching errors and ignored exit codes. A success rate counts verdicts, not whether the work behind them ' +
            'happened.'
    },
    {
        setup: 'You cap build time at fifteen minutes to protect the shared runners.',
        question: 'What does a capped build return?',
        a: 'A partial result',
        b: 'A failure verdict',
        c: 'No verdict at all',
        e: 'A cached verdict',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'A build that hits the limit is terminated, so it spends the whole budget the service will give and reports ' +
            'neither pass nor fail. Measured across 105,663 builds, timeouts ran a median 19.7 minutes against 3.4 for a ' +
            'build that resolves, and 64% arrived consecutively with a median day before anything passed or failed.'
    },
    {
        setup: 'You want the pipeline to tell a developer whether a red build is theirs.',
        question: 'Which signal helps most?',
        a: 'The file count',
        b: 'The test names',
        c: 'Similar recent errors',
        e: 'The branch age',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Failures'],
        explanation: 'Across 77,354 failures in seven projects, the indicators that identified an unrelated failure were the latency ' +
            'from patch to triggering push, similarity of the error message to recent failures, and the number of comments ' +
            'preceding it. Developers spent a median four hours making this call by hand, and a fifth of unrelated cases were ' +
            'unrelated test failures.'
    },
    {
        setup: 'Your organisation reports build health improving while incidents hold steady.',
        question: 'Which sub-practice tracks bug issues?',
        a: 'Total build count',
        b: 'Pipeline complexity',
        c: 'Breakage lifetime',
        e: 'Runner utilisation',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'Tracking 90 projects over two years, build activity, build health and the time taken to fix broken builds all ' +
            'correlated with the number of bug-related issues, while build activity and commit activity correlated with ' +
            'merged pull requests. Counting builds measures throughput; how long a breakage lives is what moves with the ' +
            'defects.'
    },
    {
        setup: 'You propose a rule that any branch older than a week must be rebased.',
        question: 'What does the rule not catch?',
        a: 'Long-lived branches',
        b: 'Stale dependency versions',
        c: 'Edits during rebase',
        e: 'Large unreviewed diffs',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Rebasing'],
        explanation: 'In 34.2% of rebase scenarios that produced no conflict, developers added new changes during the rebase itself. ' +
            'The rule addresses branch age, which is a real driver of conflict. It cannot see the editing, because the ' +
            'rewritten history looks like a clean replay and no conflict marker is ever raised.'
    },
    {
        setup: 'Your team debates whether to trust a merge-conflict prediction service.',
        question: 'What did developer intuition score?',
        a: 'Better than models',
        b: 'Equal to models',
        c: 'No predictive power',
        e: 'Best on large branches',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Seven indicators inferred from a survey of 41 developers were tested against 163 projects, 21,488 merge ' +
            'scenarios and 49,449,773 lines of code, and none predicted conflict frequency. A model fitted on repository ' +
            'features does work, and mainly for the opposite job: identifying the merges that are safe to skip.'
    },
    {
        setup: 'You are asked which side of a merge to review more carefully.',
        question: 'Which side carries more signal?',
        a: 'Both sides equally',
        b: 'The receiving side',
        c: 'The incoming side',
        e: 'Neither side',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Branching'],
        explanation: 'Across 182,273 merge scenarios in eight languages, attributes of the branch being integrated influenced whether ' +
            'the merge conflicted more than the same attributes on the receiving branch. Changed files, commits, changed ' +
            'lines and committers carry the most weight. Version control shows neither asymmetry, so it is not something ' +
            'practice teaches you.'
    },
    {
        setup: 'A release manager asks who should be paired to reduce conflicts.',
        question: 'Which combination conflicts most?',
        a: 'Two occasional people',
        b: 'Two top contributors',
        c: 'Top and occasional',
        e: 'Any random pair',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Across 66 systems, top contributors at project level and occasional contributors at merge-scenario level caused ' +
            'more conflicts than other roles, and when both worked the source branch the chance of a conflict reached 32.31%. ' +
            'Combining social with technical signals reached 0.92 accuracy with 1.00 recall.'
    },
    {
        setup: 'Your change board meets weekly and the queue is now three weeks long.',
        question: 'What does the governance evidence support?',
        a: 'Boards beat gating',
        b: 'Gating beats boards',
        c: 'Risk-based screening',
        e: 'Removing all gates',
        mmr: 350,
        tags: ['Release & Change Control', 'Change Governance'],
        explanation: 'Nobody has compared a formal board against peer review or automated gating, so the direct question is ' +
            'unanswered. What is measured is adjacent and strong: gating on modelled change risk rather than the calendar let ' +
            'one large organisation land 42% more change with 52% fewer outages, gating only 16% of changes.'
    },
    {
        setup: 'You want to reduce the review effort without missing the risky changes.',
        question: 'What does modelling buy you?',
        a: 'Every risky change',
        b: 'Half of the defects',
        c: 'A third of them',
        e: 'Nothing measurable at all',
        mmr: 350,
        tags: ['Release & Change Control', 'Change Risk'],
        explanation: 'Ranking changes by modelled risk finds about 35% of all defect-inducing changes for 20% of the effort of ' +
            'inspecting everything, measured across six open-source and five commercial projects. The remaining 65% is the ' +
            'cost of spending a fifth of the effort, and no model in this literature claims to find every risky change.'
    },
    {
        setup: 'Your product moved to a two-week cycle and security is worried.',
        question: 'What did comparison find?',
        a: 'More vulnerabilities',
        b: 'Half as many',
        c: 'No measurable rise',
        e: 'Twice as many',
        mmr: 350,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'Reported vulnerabilities in rapid-release versions were correlated against extended-release versions of the same ' +
            'code base, which removes most causes other than the cycle. The rate did not rise, and newly released unfamiliar ' +
            'code took attackers time to exploit. It is one product, and the authors present it as provocative rather than ' +
            'settled.'
    },
    {
        setup: 'You are choosing which components to gate hardest before release.',
        question: 'Which components hold escaped defects?',
        a: 'In the newest code',
        b: 'In the smallest files',
        c: 'In old churning code',
        e: 'In generated code',
        mmr: 350,
        tags: ['Release & Change Control', 'Change Risk'],
        explanation: 'Across more than 14,000 defects from open-source C, C++ and Java systems, defects that escaped testing ' +
            'concentrated in older, frequently modified, high-churn components, and took longer and more complex fixes than ' +
            'those caught earlier. The authors conclude that residual defects come from evolutionary and process dynamics ' +
            'rather than code structure alone.'
    },
    {
        setup: 'You add a linter to the provisioning pipeline and the count of findings drops.',
        question: 'What has certainly dropped?',
        a: 'The real risk',
        b: 'The smell count',
        c: 'The detected smells',
        e: 'The build time',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Over 55% of infrastructure security smells involve data-flow indirection and over 32% need a whole-project ' +
            'analysis, so a syntactic detector reports a floor. Developers also disagree about whether a smell is present in ' +
            '46.3% of cases, against 1.6% for ordinary code. A falling count is a falling count of what this tool can see.'
    },
    {
        setup: 'You inherit a Terraform repository and check the provider versions.',
        question: 'What will you probably find?',
        a: 'Versions current',
        b: 'Versions unpinned',
        c: 'Versions months behind',
        e: 'No providers used',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Across 23,404 commits in 194 open-source Terraform projects, technical lag on the AWS provider rose steadily to ' +
            'a monthly average of about nine months by 2025, and only 1.86% of commits updated a provider at all. The stated ' +
            'reason is review effort: an update touches a median of seven files across several directories.'
    },
    {
        setup: 'Your orchestration manifests pass every tool you have.',
        question: 'What can you safely conclude?',
        a: 'They are correct',
        b: 'They are secure',
        c: 'Half the categories checked',
        e: 'Nothing was found',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Orchestration'],
        explanation: 'Studying 719 orchestration configuration defects produced fifteen categories, seven not previously reported in ' +
            'other systems, and eight publicly available tools detected eight of the fifteen. Precision and recall are ' +
            'highest for defects about data fields, which is where the tooling is strongest and the consequence is mildest.'
    },
    {
        setup: 'Someone repairs the container smells and asks what measurably changed.',
        question: 'What changed most reliably?',
        a: 'The startup latency',
        b: 'The runtime memory',
        c: 'The image size',
        e: 'The request throughput',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Containers'],
        explanation: 'Repairing 16,145 smells across 11,313 container definitions removed an average 48.06 MB per image, about 4.6%, ' +
            'and up to 89% in specific cases. The most impactful smells relate to package managers and are easy to fix. 26 of ' +
            '34 offered fixes were merged, contributing a 3.46 GB saving, so maintainers accept them.'
    },
    {
        setup: 'You want the delivery dashboard to survive contact with a sceptical engineer.',
        question: 'What must it carry?',
        a: 'A single index',
        b: 'Vendor benchmarks',
        c: 'Its own definitions',
        e: 'Historical targets',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'A review of 139 documents found 22 main delivery metrics in circulation with no agreed definition. Without ' +
            'stating what each number counts, the dashboard cannot be compared with another team, another quarter, or the ' +
            'benchmark it is being held against. The definition is the part that makes the rest arguable rather than ' +
            'decorative.'
    },
    {
        setup: 'A director asks what proportion of platform engineering research is peer-reviewed.',
        question: 'What share was peer-reviewed?',
        a: 'Around four fifths',
        b: 'Around half',
        c: 'Under a twentieth',
        e: 'None at all',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Platform Engineering'],
        explanation: 'A multivocal review spanning 88 sources found only 2.3% came from top-tier venues with platform engineering as ' +
            'their primary topic, and fewer than a dozen peer-reviewed papers addressed it directly. Practitioner communities ' +
            'produced the authoritative definitions, frameworks and measurement instruments, and academic engagement trails ' +
            'them by two to three years.'
    },
    {
        setup: 'You are asked to set a build time budget that most teams already meet.',
        question: 'What budget does the data support?',
        a: 'Two minutes flat',
        b: 'Under ten minutes',
        c: 'Thirty minutes',
        e: 'An hour',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'Across 1,270 projects using a build service, most builds already ran inside the ten-minute rule of thumb, so ' +
            'slowness is not what makes those pipelines unhealthy. Infrequent commits and long-lived broken builds are. A ' +
            'budget set where practice already sits confirms good behaviour rather than demanding it.'
    },
    {
        setup: 'Your pipeline reruns every failing job automatically before reporting.',
        question: 'What has that hidden from you?',
        a: 'The total duration',
        b: 'The runner cost',
        c: 'Which failures are flaky',
        e: 'The queue depth',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Failures'],
        explanation: 'A retry that succeeds turns a flaky failure into a passing build with no record that anything was unstable. ' +
            'Rerunning failed commands is separately the factor most associated with long build durations, and the duration ' +
            'is still visible. What disappears is the distinction between a transient fault and a real one, which is the ' +
            'thing worth acting on.'
    },
    {
        setup: 'You want to know whether your build failures are the same shape as everyone else.',
        question: 'What does cross-context comparison support?',
        a: 'Direct transfer',
        b: 'No transfer at all',
        c: 'Partly shared patterns',
        e: 'Inverted patterns',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Failures'],
        explanation: 'A taxonomy across 34,182 failing builds in 349 open-source projects and 418 at one financial organisation found ' +
            'some clusters shared, such as few compilation failures against frequent testing failures, and others appearing ' +
            'in only one setting. It establishes that context matters without quantifying how much any particular context ' +
            'differs.'
    },
    {
        setup: 'Two teams share runners and one team long builds starve the other.',
        question: 'What does the operational data suggest?',
        a: 'Add more runners',
        b: 'Split the repositories',
        c: 'Optimise shared stages',
        e: 'Cap every build',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Optimisation'],
        explanation: 'Across 22.2 million builds, heavy and typical consumers differed significantly on seven of nine build actions ' +
            'and not on compilation and testing, which take a median third of build time for everyone. Optimising an action ' +
            'only one group is slow at helps only that group; the shared stages are where a fix reaches both.'
    },
    {
        setup: 'Your policy requires every branch to be squashed before merge.',
        question: 'What does squashing not prevent?',
        a: 'A noisy history',
        b: 'Many small commits',
        c: 'The conflict itself',
        e: 'Large diffs',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Branching'],
        explanation: 'Squashing changes how the change is recorded, not what it contains. The conflict is decided by which lines ' +
            'diverged and how long the branch was isolated, and across 182,273 merge scenarios the attributes of the incoming ' +
            'branch drive that more than the receiving side. A single commit can conflict exactly as much as twenty.'
    },
    {
        setup: 'A developer says they can feel which merges will be painful.',
        question: 'What did testing that feeling show?',
        a: 'It is accurate',
        b: 'It works for large branches',
        c: 'It has no predictive power',
        e: 'It works after training',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Seven indicators taken from a survey of 41 developers were tested against 163 projects, 21,488 merge scenarios ' +
            'and 49,449,773 lines of code, and none predicted conflict frequency. The hypotheses came from practitioners and ' +
            'the data refused them. A fitted model does work, mainly for identifying merges that are safe to skip.'
    },
    {
        setup: 'You are asked which conflicts your merge tooling is least likely to surface.',
        question: 'Which kind stays hidden?',
        a: 'Overlapping edited lines',
        b: 'Files that were renamed',
        c: 'Build and test conflicts',
        e: 'Pure whitespace changes',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Conflicts that break the build or fail a test rather than overlapping textually are harder to detect and ' +
            'resolve, and the available tools mainly address the textual kind. In 538 inspected conflicts, developers ' +
            'resolved most higher-order ones by applying a similar edit at several places, which is exactly the pattern ' +
            'tooling could help with and does not.'
    },
    {
        setup: 'Your team wants to know whether to invest in conflict prediction or conflict resolution.',
        question: 'Where is prediction strongest?',
        a: 'Finding real conflicts',
        b: 'Estimating effort',
        c: 'Clearing safe merges',
        e: 'Choosing a resolution',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'A classifier over nine lightweight version-control feature sets reached an f1 of 0.95 to 0.97 for safe merge ' +
            'scenarios and only 0.57 to 0.68 for conflicting ones across 267,657 scenarios. Prediction is much better at ' +
            'removing work than at finding trouble, which decides where the investment pays.'
    },
    {
        setup: 'You are asked to justify keeping a release candidate branch open for two weeks.',
        question: 'What does the cadence evidence show?',
        a: 'Fixes arrive sooner',
        b: 'Nothing changes',
        c: 'Fixes arrive later',
        e: 'Quality collapses',
        mmr: 350,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'Across 72,114 issue reports, moving to rapid releases made a fixed issue take a median 54% longer to reach ' +
            'users, about 57 extra days, because rapid cycles prioritise what was fixed inside them and leave the backlog. A ' +
            'stabilisation window is a deliberate version of the same delay, and the benefits that survive are stability and ' +
            'user feedback.'
    },
    {
        setup: 'Your change advisory board asks for evidence that it reduces incidents.',
        question: 'What can you honestly report?',
        a: 'Strong supporting evidence',
        b: 'Strong contrary evidence',
        c: 'The comparison is unstudied',
        e: 'A null result',
        mmr: 350,
        tags: ['Release & Change Control', 'Change Governance'],
        explanation: 'Nobody has compared a formal board against peer review or automated gating. Two differently phrased searches ' +
            'returned requirements-change work and board-automation work rather than the test. What exists is adjacent: ' +
            'gating on modelled change risk rather than the calendar landed 42% more change with 52% fewer outages at one ' +
            'large organisation.'
    },
    {
        setup: 'You want to catch the risky changes without reviewing everything.',
        question: 'What is the measured yield?',
        a: 'Nearly all of them',
        b: 'Half of the defects',
        c: 'A third of them',
        e: 'No useful yield',
        mmr: 350,
        tags: ['Release & Change Control', 'Change Risk'],
        explanation: 'Ranking by modelled risk finds about 35% of defect-inducing changes for 20% of the effort of inspecting every ' +
            'change, across six open-source and five commercial projects. The remaining 65% is the accepted cost of spending ' +
            'a fifth of the effort, and the risk is predicted from the change size, its spread and its author experience.'
    },
    {
        setup: 'A patch is promoted straight to the release branch and later causes a regression.',
        question: 'What was the preventable share?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'Roughly a third',
        e: 'Nearly all',
        mmr: 350,
        tags: ['Release & Change Control', 'Change Governance'],
        explanation: 'Between 25% and 30% of regressions caused by patches promoted past stabilisation were preventable: they were ' +
            'reproducible by developers and found in widely used features, configurations or websites. The regressions ' +
            'correlate with patch size, and most promotions are requested for a wrong behaviour or a crash, so the urgency ' +
            'behind them is real.'
    },
    {
        setup: 'Your provisioning scripts pass every rule your linter has.',
        question: 'What have you established?',
        a: 'They are secure',
        b: 'They are correct',
        c: 'The syntactic rules pass',
        e: 'They are reproducible',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Over 55% of infrastructure security smells involve data-flow indirection and over 32% require a whole-project ' +
            'analysis to detect at all, so a syntactic detector reports a floor. Developers also disagree about whether a ' +
            'smell is present in 46.3% of cases against 1.6% for ordinary code. A clean run means the rules that ran found ' +
            'nothing.'
    },
    {
        setup: 'You are asked how far behind the average infrastructure provider dependency runs.',
        question: 'What is the measured lag?',
        a: 'A few days',
        b: 'A few weeks',
        c: 'About nine months',
        e: 'Rather more years',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Across 23,404 commits in 194 open-source Terraform projects, technical lag on the AWS provider rose steadily to ' +
            'a monthly average of about nine months by 2025, and only 1.86% of commits updated a provider at all. The stated ' +
            'reason is review effort: an update touches a median of seven files across several directories.'
    },
    {
        setup: 'Someone claims a declarative configuration language prevents whole classes of fault.',
        question: 'What did fault analysis find?',
        a: 'It prevents most faults',
        b: 'It prevents all faults',
        c: 'Ordinary faults remain',
        e: 'It adds no faults',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'A catalogue of 360 bugs across three major infrastructure ecosystems found issues ranging from deployment ' +
            'failures to critical misconfigurations affecting production, many reproducible only under particular system ' +
            'state. Declarative syntax changes how the intent is expressed and does not make the program immune to being ' +
            'wrong.'
    },
    {
        setup: 'Your orchestration cluster passes a security scan and you are asked what it proves.',
        question: 'What does the tooling cover?',
        a: 'Every known defect',
        b: 'Three quarters of them',
        c: 'About half the categories',
        e: 'Only syntax errors',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Orchestration'],
        explanation: 'A study of 719 orchestration configuration defects produced fifteen categories, seven not previously reported in ' +
            'other systems, and eight publicly available tools detected eight of the fifteen. Precision and recall are ' +
            'highest for defects about data fields, which is where the tooling is strongest and the consequence is mildest.'
    },
    {
        setup: 'A leader asks whether adopting DevOps will improve the code base itself.',
        question: 'What does the case study support?',
        a: 'Both of them improve',
        b: 'Only the code improves',
        c: 'Only what ships improves',
        e: 'Neither of them improves',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Delivery'],
        explanation: 'Following one company for twelve months, delivered product quality improved on customer-reported defects, ' +
            'demands delivered per month and user satisfaction, while bugs, security vulnerabilities, code smells, duplicated ' +
            'code and complexity did not move. The claim is supported for what the customer receives and unsupported for what ' +
            'the repository contains.'
    },
    {
        setup: 'Your organisation asks how mature the platform engineering evidence base is.',
        question: 'What did the source review find?',
        a: 'A mature literature',
        b: 'A contested literature',
        c: 'Almost no peer review',
        e: 'A single dominant study',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Platform Engineering'],
        explanation: 'A multivocal review spanning 88 sources found only 2.3% came from top-tier venues with platform engineering as ' +
            'their primary topic, and fewer than a dozen peer-reviewed papers addressed it directly. Practitioners produced ' +
            'the authoritative definitions and instruments, and academic engagement trails them by two to three years.'
    },
    {
        setup: 'A consultant quotes the four delivery metrics as settled science.',
        question: 'What is weakest about that framing?',
        a: 'The metric names',
        b: 'The measurement tools',
        c: 'Its source strength',
        e: 'The metric count',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Delivery'],
        explanation: 'The direction that mature continuous integration and delivery improves frequency, lead time and stability is ' +
            'corroborated by industrial measurement and by continuous-deployment studies at scale. The specific four-metric ' +
            'formulation of it still rests on a source with no citations, which is a different thing from the underlying ' +
            'finding being weak.'
    },
    {
        setup: 'You want the build failure warning to fire before the runner is allocated.',
        question: 'What is available that early?',
        a: 'The test results',
        b: 'The compile output',
        c: 'Change and history features',
        e: 'The artifact size',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'Build outcome is predictable before the build runs, from project statistics such as team size, the information ' +
            'from the last build, and the types of files changed. Models fitted over 56,019 builds in ten projects ' +
            'outperformed machine-learning baselines mainly on handling the imbalance between passing and failing builds.'
    },
    {
        setup: 'A developer asks how long they should spend deciding if a red build is theirs.',
        question: 'What is the measured median?',
        a: 'Ten minutes',
        b: 'One hour',
        c: 'Four hours',
        e: 'Two days',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Failures'],
        explanation: 'Across 77,354 build failures in seven open-source projects, developers invested a median of four hours ' +
            'establishing whether a failure related to their own push. A fifth of the cases they judged unrelated were ' +
            'unrelated test failures. Prediction of unrelated failures reaches precision between 0.70 and 0.88 on the same ' +
            'data.'
    },
    {
        setup: 'Your organisation reports high build activity and rising bug counts.',
        question: 'Which sub-practice should you check?',
        a: 'The pipeline count',
        b: 'The commit volume',
        c: 'Time to fix breakage',
        e: 'The runner utilisation',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'Across 90 projects tracked for two years, build activity, build health and time to fix broken builds each ' +
            'correlated with the number of bug-related issues, while build activity and commit activity correlated with ' +
            'merged pull requests. High activity with rising bugs points at how long breakages survive rather than at how ' +
            'many builds run.'
    },
    {
        setup: 'You are asked how developers actually settle a method-level conflict.',
        question: 'What does the analysis show?',
        a: 'They rewrite both',
        b: 'They escalate it',
        c: 'They adopt one',
        e: 'They revert the merge',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Across ten open-source Java projects and 779 method-level conflicts, 99% were resolved by adopting one method ' +
            'directly. Concurrent changes to the same position in a method caused 44%, deleting a method caused 48% and ' +
            'renaming caused 8%. The tooling aimed at synthesising a combined result addresses a case that almost never ' +
            'arises.'
    },
    {
        setup: 'Your pull request queue moves faster when the reviewer is also the author.',
        question: 'What does the large study say?',
        a: 'It is a coincidence',
        b: 'It is a minor factor',
        c: 'It is the top factor',
        e: 'It is unmeasured',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Pull Requests'],
        explanation: 'Across 3,347,937 pull requests carrying 95 measured features from 11,230 diverse projects, whether the ' +
            'integrator was the same person as the submitter was the most important explanatory factor. Its influence is also ' +
            'stable, unlike the hotness of the touched area, which matters early in a project and stops mattering as the ' +
            'project matures.'
    },
    {
        setup: 'You are asked how much more defect-prone conflicted code is.',
        question: 'What did the conflict study measure?',
        a: 'No difference at all',
        b: 'Slightly less prone',
        c: 'About twice as prone',
        e: 'A hundred times more',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Code involved in a merge conflict is about twice as likely to carry a bug, rising to 26 times when the ' +
            'resolution needed manual work. Roughly one in five merges conflicts, with a 10% to 20% rate measured across ' +
            '2,731 projects, and practitioners name branch isolation duration and communication as the leading contributing ' +
            'factors.'
    },
    {
        setup: 'Your code base has three hundred feature flags and nobody removes them.',
        question: 'What does the toggle research report?',
        a: 'Removal is prompt',
        b: 'Removal never happens',
        c: 'A fraction stay forever',
        e: 'Flags cost nothing',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Feature Flags'],
        explanation: 'Toggle removal lags addition consistently. In Python projects 75% are removed within 49 weeks and not all of ' +
            'them are, and in two large projects removal trailed additions by 35% and 13%. Toggle usage patterns also ' +
            'measurably raise code complexity, so the permanent fraction is a standing cost rather than a dormant one.'
    },
    {
        setup: 'A director wants to raise the review-coverage target across every repository.',
        question: 'What did the original study support?',
        a: 'No association',
        b: 'An inverse effect',
        c: 'A significant association',
        e: 'A causal mechanism',
        mmr: 350,
        tags: ['Release & Change Control', 'Code Review'],
        explanation: 'In the Qt, VTK and ITK projects, code review coverage, participation and reviewer expertise each shared a ' +
            'significant association with post-release defects. Association is what was established. A replication on a ' +
            'different code base could not reproduce it as a direct effect, which is why raising the target is a weaker move ' +
            'than it sounds.'
    },
    {
        setup: 'You must choose which parts of the system to gate hardest before shipping.',
        question: 'What does the defect data point at?',
        a: 'The newest modules',
        b: 'The largest modules',
        c: 'Old high-churn modules',
        e: 'The test modules',
        mmr: 350,
        tags: ['Release & Change Control', 'Change Risk'],
        explanation: 'Across more than 14,000 defects mined from open-source C, C++ and Java systems, defects escaping testing ' +
            'concentrated in older, frequently modified, high-churn components and took longer and more complex fixes than ' +
            'those caught before release. The authors attribute this to evolutionary and process dynamics rather than to code ' +
            'structure alone.'
    },
    {
        setup: 'You are asked why history-based test ordering wins in a weekly release train.',
        question: 'What explains the advantage?',
        a: 'The larger test suites',
        b: 'The better test authors',
        c: 'The recency of failures',
        e: 'The faster hardware',
        mmr: 350,
        tags: ['Release & Change Control', 'Release Testing'],
        explanation: 'Across nine rapid desktop releases and 28 rapid mobile and tablet releases, history-based prioritisation ' +
            'strongly outperformed coverage-based and diversity-based alternatives. On four older traditional releases no ' +
            'technique dominated. The authors conclude that it is the recency of the historical knowledge, rather than ' +
            'anything else about the process, that explains it.'
    },
    {
        setup: 'Your provisioning repository triples in size and someone predicts worse design.',
        question: 'What did the density analysis find?',
        a: 'Design density rose',
        b: 'Density held steady',
        c: 'Design density fell',
        e: 'Density was unmeasurable',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Across 4,621 Puppet repositories and 8.9 million lines, design configuration smell density showed a negative ' +
            'correlation with the size of the configuration system while implementation smell density showed no correlation ' +
            'with size at all. Design smells also co-occur with each other about 9% more often than implementation smells do.'
    },
    {
        setup: 'Three reviewers annotate the same provisioning script and disagree.',
        question: 'How does that compare with ordinary code?',
        a: 'Much rarer here',
        b: 'About the same',
        c: 'Far more common here',
        e: 'Never happens here',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Re-analysing the oracle dataset behind a state-of-the-art detector, 46.3% of infrastructure smell incidences ' +
            'drew at least one dissenting vote among three inspectors, against 1.6% for smells in ordinary source code. ' +
            'Admins by default, empty passwords and hard-coded secrets are read most differently, so majority voting hides ' +
            'the spread.'
    },
    {
        setup: 'You scan two thousand orchestration manifests for the first time.',
        question: 'What order of magnitude should you expect?',
        a: 'A handful',
        b: 'Around a hundred',
        c: 'Around a thousand',
        e: 'Around a million',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Orchestration'],
        explanation: 'Scanning 2,039 open-source manifests from 92 repositories found 1,051 security misconfigurations across eleven ' +
            'categories, led by absent resource limits and absent security contexts. Practitioners agreed to fix 60% of the ' +
            'ten reported to them, which is the corroboration that these are real problems rather than stylistic preferences.'
    },
    {
        setup: 'You compare policy adoption across the three big cloud providers.',
        question: 'Which category lags everywhere?',
        a: 'The access policy',
        b: 'The identity policy',
        c: 'Encryption at rest',
        e: 'The tagging policy',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Scanning 812 open-source projects with two static analysers, access policy emerged as the most widely adopted ' +
            'category across all providers and encryption at rest as the most neglected. Two of the three providers behaved ' +
            'similarly on which policies are attended and which are skipped, and repository popularity correlated positively ' +
            'with adopting them.'
    },
    {
        setup: 'Your platform team buys a scorecard product to prove its value.',
        question: 'What backs that product?',
        a: 'Field measurement',
        b: 'A controlled trial',
        c: 'No peer-reviewed evidence',
        e: 'A large survey',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Platform Engineering'],
        explanation: 'Scorecards are the primary governance mechanism inside internal developer platforms and are widely adopted ' +
            'commercially. A review spanning 88 academic and industry sources found no peer-reviewed empirical evidence of ' +
            'their effectiveness at all, and named that the most striking gap it identified. It is an absence somebody went ' +
            'looking for.'
    },
    {
        setup: 'You need a study showing a developer-experience change reached a business outcome.',
        question: 'How many studies trace that?',
        a: 'Nearly all of them',
        b: 'About three quarters',
        c: 'About a quarter',
        e: 'None of them',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Developer Experience'],
        explanation: 'Of 160 empirical studies mapped across eighteen years, only 39 explicitly traced a full chain from intervention ' +
            'through software outcome to a business measure; the rest stop partway. The mapping also found quality measures ' +
            'affected more often than productivity ones, which runs against where the attention usually goes.'
    },
    {
        setup: 'A board asks which reported DevOps benefit is least often claimed.',
        question: 'Which appears least in the reviews?',
        a: 'A faster time-to-market',
        b: 'The improved automation',
        c: 'Fewer security issues',
        e: 'The better collaboration',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'A systematic review of implementation case studies found faster time-to-market and improved synergy and ' +
            'automation reported most often, with reduction in failed changes and in security issues reported far less. The ' +
            'benefits companies report most are the ones easiest to feel, and the ones they report least are the ones needing ' +
            'measurement.'
    },
    {
        setup: 'Your platform team owns the shared runners and wants one optimisation to fund.',
        question: 'Which stage repays everyone?',
        a: 'Retrieving the dependencies',
        b: 'Publishing the artifacts',
        c: 'Compilation and testing',
        e: 'Tearing down environments',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Optimisation'],
        explanation: 'Across 22.2 million builds from 7,795 projects, heavy and typical consumers spent significantly different ' +
            'proportions of time on seven of the nine build actions, and not on compilation and testing, which take a median ' +
            'third of build time for everyone. Optimising a stage only one group is slow at funds only that group.'
    },
    {
        setup: 'Your build service is asked to guarantee a verdict for every job.',
        question: 'Which outcome breaks that promise?',
        a: 'A failing build',
        b: 'A cancelled build',
        c: 'A timed-out build',
        e: 'A skipped build',
        mmr: 350,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'A build that hits the time limit is terminated: it spends the maximum resource the service will give and returns ' +
            'neither pass nor fail. Across 105,663 builds, timeouts ran a median 19.7 minutes against 3.4 for a resolving ' +
            'build, 64% arrived consecutively, and it took a median day before anything resolved.'
    },
    {
        setup: 'You are asked which merge conflicts current tooling handles worst.',
        question: 'Which kind does it miss?',
        a: 'Overlapping text conflicts',
        b: 'Renamed file conflicts',
        c: 'Build and test conflicts',
        e: 'Pure formatting conflicts',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Conflicts that break the build or fail a test rather than overlapping textually are harder to detect and to ' +
            'resolve, and the available tools mainly address the textual kind. Across 538 inspected conflicts, developers ' +
            'resolved most higher-order ones by applying a similar edit at several locations, which is a pattern tooling ' +
            'could support and does not.'
    },
    {
        setup: 'Your organisation wants a policy on how long a branch may live.',
        question: 'What does the measurement support?',
        a: 'Duration is irrelevant',
        b: 'Only size matters',
        c: 'Duration correlates with conflict',
        e: 'Only authorship matters',
        mmr: 350,
        tags: ['Branching, Merging & Feature Flags', 'Branching'],
        explanation: 'Across 182,273 merge scenarios in eight languages, the duration a branch stays open correlates positively with ' +
            'whether it conflicts, as does the overlap of developers between branches. Practitioners independently name ' +
            'isolation time as the leading factor. Size matters too, and duration is the part a policy can actually govern.'
    },
    {
        setup: 'You must justify replacing a quarterly freeze with continuous gating.',
        question: 'What is the strongest measured case?',
        a: 'Freezes never work',
        b: 'Gating is cheaper',
        c: 'More change, fewer outages',
        e: 'Gating is faster',
        mmr: 350,
        tags: ['Release & Change Control', 'Change Governance'],
        explanation: 'At one large organisation, replacing a calendar freeze with a gate on modelled change risk landed 42% more ' +
            'changes than the previous year while outages fell 52%, with only 16% of changes gated. Taking the risk of ' +
            'individual files into account allowed two to two and a half times more change through than a blanket freeze.'
    },
    {
        setup: 'Your board asks whether review coverage targets will cut incidents.',
        question: 'What must the answer include?',
        a: 'Only the association',
        b: 'Only the replication',
        c: 'Both, and their tension',
        e: 'Neither, it is settled',
        mmr: 350,
        tags: ['Release & Change Control', 'Code Review'],
        explanation: 'Coverage, participation and expertise each shared a significant association with post-release defects in the ' +
            'original study. A replication on a different code base could not reproduce that as a direct effect: models ' +
            'without review predictors fit as well or better. Both results are in this ledger and an honest answer carries ' +
            'the tension rather than one side.'
    },
    {
        setup: 'You are asked which changes a risk model should send for deep review.',
        question: 'What does the model rank on?',
        a: 'The business priority',
        b: 'The author seniority',
        c: 'Size, spread, experience',
        e: 'The ticket age',
        mmr: 350,
        tags: ['Release & Change Control', 'Change Risk'],
        explanation: 'Change risk is predicted from properties of the change itself: lines added and deleted, how far the change is ' +
            'diffused across files, modules and subsystems, and the experience of its author. Diffusion and experience carry ' +
            'the most weight, and ranking on them finds about 35% of defect-inducing changes for a fifth of the effort.'
    },
    {
        setup: 'You compare your container definitions against the wider ecosystem trend.',
        question: 'Which measure moved the wrong way?',
        a: 'Average image size',
        b: 'Average smell count',
        c: 'Obsolete base images',
        e: 'Build success rate',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Containers'],
        explanation: 'Across 3,364,529 images and 378,615 repositories, image sizes and smell counts both trended downward over time, ' +
            'showing best practices spreading. The use of obsolete operating-system base images trended upward across the ' +
            'same period, alongside problematic use of moving tags. A linted measure improved while an unlinted security ' +
            'measure degraded.'
    },
    {
        setup: 'Your provisioning linter is syntactic and you are asked what it cannot see.',
        question: 'What proportion needs deeper analysis?',
        a: 'Under a tenth',
        b: 'About a fifth',
        c: 'About a third',
        e: 'Almost all of it',
        mmr: 350,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Over 32% of infrastructure security smells require a whole-project analysis to detect at all, and over 55% ' +
            'involve data-flow indirection, measured against an oracle of 243 real smells across more than 15,000 scripts. A ' +
            'syntactic detector therefore reports a floor, and every prevalence figure built on one inherits that boundary.'
    },
    {
        setup: 'A director asks what the DevOps literature has actually converged on.',
        question: 'What converges across studies?',
        a: 'A single maturity model',
        b: 'A standard toolchain',
        c: 'Collaboration as the core',
        e: 'A fixed metric set',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'Collaboration and communication converges from three directions: named the top capability, named the top ' +
            'critical challenge when absent, and appearing as the first grouping of critical success factors. A grounded ' +
            'theory across fifteen adoptions states it explicitly as contrasting with a wisdom that automation and tooling ' +
            'can be enough.'
    },
    {
        setup: 'Your organisation reports its delivery metrics to two different regulators.',
        question: 'What makes the reports incomparable?',
        a: 'Different periods',
        b: 'Different tooling',
        c: 'Undefined metrics',
        e: 'Different auditors',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'A multivocal review of 139 documents found 22 main delivery metrics in circulation with no agreed definition ' +
            'across the community. Two bodies reporting the same metric are frequently not measuring the same event, so the ' +
            'incomparability begins before period, tooling or auditor gets a chance to explain it.'
    },
    {
        setup: 'You are asked what a platform team can honestly promise about cognitive load.',
        question: 'What can be promised?',
        a: 'A measured reduction',
        b: 'A surveyed reduction',
        c: 'A plausible reduction',
        e: 'No change at all',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Developer Experience'],
        explanation: 'A mapping study narrowing 4,175 articles to 63 primary studies found 62% combine sensors, 83% measure during ' +
            'programming tasks, and precision in realistic scenarios stays low. The field cannot yet measure this reliably ' +
            'outside a laboratory, so a plausible reduction is the honest claim and a measured one is not available.'
    },
    {
        setup: 'A leader wants the platform investment justified by delivery metrics alone.',
        question: 'What does the source review advise?',
        a: 'Delivery metrics alone',
        b: 'Adoption rates alone',
        c: 'Metrics with experience',
        e: 'Nothing measurable',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Platform Engineering'],
        explanation: 'A review spanning 88 academic and industry sources concluded that success here is multidimensional and ' +
            'recommends combining delivery metrics with developer experience surveys. It also found no peer-reviewed evidence ' +
            'for scorecards, the mechanism most often sold to prove value from delivery numbers alone.'
    },
    {
        setup: 'Your DevOps rollout has stalled and every tool is in place.',
        question: 'What does the theory point at?',
        a: 'Insufficient automation',
        b: 'Missing dashboards',
        c: 'The collaboration',
        e: 'Runner capacity',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'A grounded theory built from fifteen successful adoptions across different domains and countries provides ' +
            'evidence that collaboration is the core concern, stated by the authors as contrasting with an existing wisdom ' +
            'that automation and tooling can be enough. Tooling is the purchasable part, which is why it gets mistaken for ' +
            'the whole.'
    },
    {
        setup: 'You are asked whether DevOps maturity models are worth adopting.',
        question: 'What is the state of that question?',
        a: 'Clearly worth it',
        b: 'Clearly worthless',
        c: 'Genuinely contested',
        e: 'Entirely unstudied',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'The moderators are well corroborated: culture, leadership, regulation level, legacy burden and team scale all ' +
            'shape the effect of maturity. What is contested is maturity itself as a lever, with one line of work questioning ' +
            'whether maturity models improve organisational performance at all. Plenty has been studied and the lever remains ' +
            'in dispute.'
    },
    {
        setup: 'You want to know which developer-experience factors are actually well evidenced.',
        question: 'What does the review provide?',
        a: 'A single ranking',
        b: 'Equal weight to all',
        c: 'Evidence strength per factor',
        e: 'Only anecdotes',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Developer Experience'],
        explanation: 'A systematic review of 218 papers identified 33 factors and 41 practices across ten themes, and for each factor ' +
            'recorded whether its effect was merely mentioned, considered in a questionnaire, or substantiated by more ' +
            'positivist evaluation. That grading is what prevents the list being read as if every factor carried the same ' +
            'weight.'
    },
    {
        setup: 'A team reports higher satisfaction and unchanged delivery numbers.',
        question: 'What does the mapping suggest?',
        a: 'One must be wrong',
        b: 'They always move together',
        c: 'Quality moves more often',
        e: 'Neither is measurable',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Developer Experience'],
        explanation: 'Of 160 empirical studies mapped across eighteen years, quality-related measures were affected more often than ' +
            'productivity measures, which the authors describe as challenging the traditional emphasis. Only 39 studies ' +
            'traced a full chain from intervention to business measure, so partial movement is the normal observation rather ' +
            'than a contradiction.'
    },
    {
        setup: 'Your organisation is choosing what to report as evidence the transformation worked.',
        question: 'What did the case study caution?',
        a: 'Metrics never improve',
        b: 'Metrics always improve',
        c: 'Improvement arrives with gaming',
        e: 'Metrics cannot be gamed',
        mmr: 350,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'A mixed-methods case study across 1,074 projects in one large financial organisation found the key measures ' +
            'genuinely improved and found metric gaming, pressure from ranking systems and inconsistent understanding of ' +
            'targets arriving with them. Reporting only the first half is accurate and incomplete.'
    }
];
exports.default = platformQuestions;
