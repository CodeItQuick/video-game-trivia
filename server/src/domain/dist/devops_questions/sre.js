"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sreQuestions = [
    {
        setup: 'A log-shipping sidecar needs the same filesystem and localhost as your app.',
        question: 'Which unit do you reach for?',
        a: 'Two deployments',
        b: 'A shared volume',
        c: 'One pod',
        e: 'A daemon set',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Kubernetes'],
        explanation: 'Containers in one pod share a network namespace and can share volumes, so the sidecar reaches the app ' +
            'on localhost and reads the same files. Anything that puts them in separate pods loses both, whatever else it ' +
            'adds. A shared volume alone gets you the filesystem and not localhost, which is the closest wrong answer and ' +
            'the one that looks sufficient until the sidecar cannot connect.'
    },
    {
        setup: 'Your database pods come back with new hostnames and empty volumes after a restart.',
        question: 'What is the workload wrong for?',
        a: 'Stateless services',
        b: 'Batch jobs',
        c: 'Stateful services',
        e: 'Init containers',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Kubernetes'],
        explanation: 'A Deployment treats pods as interchangeable, so it gives them generated names and does not tie a pod ' +
            'back to its storage. That is exactly right for stateless replicas and exactly wrong for a database. A ' +
            'StatefulSet exists for the other case: stable identity, stable storage, ordered start and stop.'
    },
    {
        setup: 'Your team asks what a mature build and release pipeline actually buys.',
        question: 'What does mature delivery buy?',
        a: 'Speed only',
        b: 'Stability only',
        c: 'Both together',
        e: 'Cost only',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Delivery'],
        explanation: 'Mature CI/CD is reported to increase deployment frequency and reduce lead time while also improving ' +
            'stability through a lower change failure rate. The trade-off people expect, moving faster at the cost of ' +
            'breaking more, is not what the measurements show. Speed and stability rise together, which is the finding ' +
            'that makes the investment arguable to someone who cares only about reliability.'
    },
    {
        setup: 'An internal API must be reachable by other pods and never from the public internet.',
        question: 'Which service type fits?',
        a: 'NodePort',
        b: 'LoadBalancer',
        c: 'ClusterIP',
        e: 'Ingress',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Kubernetes'],
        explanation: 'ClusterIP gives the service an internal virtual address reachable from inside the cluster and from ' +
            'nowhere else, which is the default for good reason. NodePort and LoadBalancer both deliberately open a path ' +
            'from outside. A headless service is a different axis entirely: it skips the virtual IP so clients resolve ' +
            'individual pods, and says nothing about who may reach them.'
    },
    {
        setup: 'Every job in the pipeline reports success and the artifact never reaches the registry.',
        question: 'What does that expose?',
        a: 'A flaky test',
        b: 'A slow build',
        c: 'A silent failure',
        e: 'A cache miss',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'A job can be marked successful and still skip all or part of its work. Across 142,387 industrial jobs, 11% of ' +
            'successful ones were rerun and a third of those reruns came more than a day later, which is developers not ' +
            'trusting a green result. The catalogued causes are led by artifact operation errors, caching errors and ' +
            'ignored exit codes. A flaky test and a slow build both leave a signal; this leaves a passing one.'
    },
    {
        setup: 'A teammate proposes feature toggles everywhere so nothing ever needs a long-lived branch.',
        question: 'What do toggles cost?',
        a: 'Nothing they measured',
        b: 'More integration effort',
        c: 'Longer defect fixes',
        e: 'Higher release frequency',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Feature Flags'],
        explanation: 'Toggles do reduce average merge effort, which is the reason to adopt them, and they increase the ' +
            'average total time needed to fix a defect, because the code has more live paths through it. They also ' +
            'accumulate: removal lags addition and a small fraction become permanent. Developing on mainline still suits ' +
            'continuous delivery better than branching per feature; the toggle is a real trade rather than a free win.'
    },
    {
        setup: 'Your continuous integration build takes forty minutes and the team has started ignoring it.',
        question: 'What does shortening it trade against?',
        a: 'Nothing',
        b: 'Release frequency',
        c: 'Breakage detection',
        e: 'Code coverage',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'Build duration and build breakage can trade off against each other: the fastest way to shorten a ' +
            'build is to run less in it, and the thing you stop running is what would have caught a break. Both matter and ' +
            'the right balance is a judgement rather than a target. A forty-minute build the team ignores is failing at ' +
            'both ends, which is why this is worth deciding deliberately rather than by attrition.'
    },
    {
        setup: 'You are copying the same twelve manifests per environment, editing four values each time.',
        question: 'What fixes the duplication?',
        a: 'A shell script',
        b: 'A shared volume',
        c: 'Templated manifests',
        e: 'A second cluster',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Templating the manifests and supplying per-environment values turns twelve near-identical copies into ' +
            'one definition plus four numbers, versioned and installable as a unit. A script that copies and edits ' +
            'automates the duplication rather than removing it, which is the tempting answer because it feels like ' +
            'progress. The duplication is the defect; the manual editing is only how it hurts.'
    },
    {
        setup: 'A release goes bad and you need to be back on the old version within seconds.',
        question: 'Which release style buys that?',
        a: 'Rolling update',
        b: 'Canary release',
        c: 'Blue-green deployment',
        e: 'Feature toggle',
        mmr: 200,
        tags: ['Release & Change Control', 'Deployment'],
        explanation: 'Blue-green keeps two complete environments and switches traffic between them, so reverting is one ' +
            'switch rather than a redeploy. Canary limits blast radius during a release and still needs a rollback to ' +
            'undo it. A rolling update replaces instances gradually, so going back means rolling forward again. Seconds is ' +
            'the requirement and only a traffic switch meets it.'
    },
    {
        setup: 'A colleague rebases a long branch onto main and pushes with no conflict reported.',
        question: 'What can still have changed?',
        a: 'Nothing at all',
        b: 'The commit order',
        c: 'The code itself',
        e: 'The merge base',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Rebasing'],
        explanation: 'In about a third of rebase scenarios that produced no conflict at all, the developer added new changes while ' +
            'rebasing. The commit order and the merge base change by definition, which is what a rebase is for and not a ' +
            'surprise. The surprise is the silent editing: the history that lands is not the history anyone reviewed, and ' +
            'no conflict marker ever appeared to say so.'
    },
    {
        setup: 'A build runs past the service time limit and is killed without a pass or fail.',
        question: 'What has it consumed?',
        a: 'Almost nothing',
        b: 'A normal amount',
        c: 'The maximum allowed',
        e: 'Less than usual',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'A timeout is the worst outcome a build can reach: it spends the whole budget the service is willing to give and ' +
            'returns no signal at all. Measured across 105,663 builds, a timeout runs a median 19.7 minutes against 3.4 for a ' +
            'build that resolves. Two thirds of timeouts arrive consecutively, and it then takes a median day before anything ' +
            'passes or fails.'
    },
    {
        setup: 'A build fails and you spend the afternoon deciding whether your push caused it.',
        question: 'What is that median cost?',
        a: 'A few minutes',
        b: 'About one hour',
        c: 'About four hours',
        e: 'A whole week',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Failures'],
        explanation: 'Across 77,354 build failures in seven projects, developers spent a median of four hours establishing whether a ' +
            'failure had anything to do with their own push. A fifth of the failures judged unrelated were unrelated test ' +
            'failures. The signals that predict an unrelated failure are the latency from patch to push, similarity to recent ' +
            'error messages, and the comment count before it.'
    },
    {
        setup: 'You read that most build failures in open-source projects are test failures and assume yours are too.',
        question: 'What does comparison show?',
        a: 'Patterns always match',
        b: 'Patterns never match',
        c: 'Patterns partly match',
        e: 'Industry has no failures',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Failures'],
        explanation: 'A taxonomy built from 34,182 failing builds across 349 open-source projects and 418 projects at one financial ' +
            'organisation found some clusters shared, such as few compilation failures against frequent testing failures, and ' +
            'others appearing in only one setting. It is the first comparison of its kind, so it separates one industrial ' +
            'context from open source rather than industry in general.'
    },
    {
        setup: 'You want to spend less compute speculatively merging every pair of branches.',
        question: 'What can a model reliably find?',
        a: 'Every real conflict',
        b: 'The hardest conflicts',
        c: 'The safe merges',
        e: 'The oldest branches',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'A classifier over nine lightweight version-control feature sets reached an f1 of 0.95 to 0.97 for safe merge ' +
            'scenarios and only 0.57 to 0.68 for conflicting ones, across 267,657 scenarios in seven languages. The asymmetry ' +
            'is what makes it useful: it filters out the merges that need no attention rather than finding the ones that do.'
    },
    {
        setup: 'Your merge completes with no conflict markers and the test suite then fails.',
        question: 'What did you hit?',
        a: 'A textual conflict',
        b: 'A tooling bug',
        c: 'A higher-order conflict',
        e: 'A flaky test',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Conflicts that break the build or fail a test rather than overlapping textually are harder to detect and harder ' +
            'to resolve, and the available tools mainly address the textual kind. In a study of 538 inspected conflicts, ' +
            'developers resolved most higher-order ones by applying a similar edit at several places. A clean merge is not a ' +
            'correct merge.'
    },
    {
        setup: 'Someone proposes a structure-aware merge tool to cut the number of conflicts.',
        question: 'What does it trade?',
        a: 'Nothing at all',
        b: 'Conflict count',
        c: 'More test failures',
        e: 'Slower reviews',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Merge Tooling'],
        explanation: 'Replaying 7,727 merge commits across ten projects with each project test suite as the oracle, structured merge ' +
            'resolved more conflicts than line-based merge and caused measurably more test failures. The increase is small ' +
            'and it is real. A combined strategy resolved as many conflicts at significantly lower runtime, which is why ' +
            'combinations rather than pure structure won the comparison.'
    },
    {
        setup: 'You are asked who to coordinate first to reduce conflicts on a busy repository.',
        question: 'Which pairing conflicts most?',
        a: 'Two occasional people',
        b: 'Two top contributors',
        c: 'Top and occasional',
        e: 'Any two reviewers',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Across 66 systems, top contributors at project level and occasional contributors at merge-scenario level caused ' +
            'more conflicts than other roles, and when both worked the source branch the chance of a conflict was 32.31%. ' +
            'Combining social with technical signals reached 0.92 accuracy. Who is on a branch predicts conflict as well as ' +
            'what is on it.'
    },
    {
        setup: 'Your team moves to weekly releases and worries that testing will simply shrink.',
        question: 'What actually happened?',
        a: 'Testing shrank',
        b: 'Testing stayed identical',
        c: 'The scope narrowed',
        e: 'Testing stopped',
        mmr: 200,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'Analysing 312,502 runs of 1,547 mostly manual system tests across five traditional and nine rapid releases, the ' +
            'scope narrowed rather than the effort: deeper investigation of the highest-risk features and regressions, ' +
            'testing spread more continuously, smaller spikes before a release. The costs were test suite diversity, a ' +
            'harder-to-sustain testing community, and more deadline-driven work.'
    },
    {
        setup: 'Your organisation runs canary releases and decides rollouts by feel.',
        question: 'How widespread is that?',
        a: 'Almost unheard of',
        b: 'A minority practice',
        c: 'The usual practice',
        e: 'Impossible to measure',
        mmr: 200,
        tags: ['Release & Change Control', 'Progressive Delivery'],
        explanation: 'A study combining 31 interviews with a 187-response survey found that many organisations conduct experiments on ' +
            'intuition rather than on clear guidelines or robust statistics. The enabler that mattered most was ' +
            'architectural: independently deployable services. The practice also drags monitoring and on-call policy along ' +
            'with it, which changes what a developer role includes.'
    },
    {
        setup: 'You must pick which manual tests to run first in a weekly release train.',
        question: 'What ranks them best?',
        a: 'Code coverage data',
        b: 'Test suite diversity',
        c: 'Recent failure history',
        e: 'Plain alphabetical order',
        mmr: 200,
        tags: ['Release & Change Control', 'Release Testing'],
        explanation: 'Across four traditional and nine rapid releases of one browser, plus 28 rapid releases of its mobile and tablet ' +
            'builds, history-based prioritisation strongly outperformed coverage-based and diversity-based alternatives. On ' +
            'the older traditional releases no technique dominated, so the effect belongs to the rapid environment. It is the ' +
            'recency of the failure knowledge that explains it.'
    },
    {
        setup: 'You are asked whether faster releases changed how often fixed bugs come back.',
        question: 'What did the study find?',
        a: 'A large decrease',
        b: 'No change at all',
        c: 'A small increase',
        e: 'A tenfold increase',
        mmr: 200,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'Bug reopening was about 7% higher in rapidly released versions across thousands of reports. The authors attach a ' +
            'warning that matters more than the number: three attempts at this same question, made with different degrees of ' +
            'knowledge about the release process, produced contradictory answers. The figure travels only with that caution.'
    },
    {
        setup: 'A service breaks and the setting at fault turns out to live in another system entirely.',
        question: 'How often does that happen?',
        a: 'Almost never',
        b: 'Roughly a tenth',
        c: 'Roughly half',
        e: 'Every single case',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Configuration'],
        explanation: 'In a study of 546 real misconfigurations, between 21.7% and 57.3% involved configuration external to the system ' +
            'being examined, some on entirely different hosts. Most misconfigurations are parameter mistakes, between 70% and ' +
            '85.5%, and between a third and a half of those violate a format or rule clearly enough for a checker to catch ' +
            'them.'
    },
    {
        setup: 'You audit your orchestration manifests for the first time.',
        question: 'What will an audit mostly find?',
        a: 'Nothing to fix',
        b: 'Performance problems',
        c: 'Absent security settings',
        e: 'Syntax errors',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Orchestration'],
        explanation: 'Scanning 2,039 open-source manifests found 1,051 security misconfigurations across eleven categories, led by ' +
            'absent resource limits and absent security contexts. Practitioners agreed to fix 60% of the ones reported to ' +
            'them, which is the corroboration that these are real rather than stylistic. Syntax errors do not survive to a ' +
            'repository; missing settings do.'
    },
    {
        setup: 'A team leader ranks their developers, and you compare that to two kinds of metric.',
        question: 'Which agrees more closely?',
        a: 'Commit-based metrics',
        b: 'Neither agrees',
        c: 'Code-based metrics',
        e: 'Both agree equally',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'In a multi-case study covering nine projects at two long-established organisations, code-based metrics ' +
            'correlated more closely with leaders own rankings than commit-based ones, and leaders said they would adopt ' +
            'them. The value they named was not replacing their judgement: it was surfacing productive developers they had ' +
            'underestimated.'
    },
    {
        setup: 'You look for studies linking a developer-experience change to a business outcome.',
        question: 'How many trace the whole chain?',
        a: 'Nearly all of them',
        b: 'About half',
        c: 'About a quarter',
        e: 'None at all',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Developer Experience'],
        explanation: 'Of 160 empirical studies mapped across eighteen years, only 39 explicitly traced a full chain from an ' +
            'intervention through a software outcome to a business measure. The rest stop partway. Quality measures turned ' +
            'out to be affected more often than productivity ones, which runs against the usual emphasis, and cognitive load ' +
            'remains among the least explored interventions.'
    },
    {
        setup: 'You ask why thirty companies actually started their DevOps programmes.',
        question: 'What did the interviews yield?',
        a: 'One universal reason',
        b: 'No discernible pattern',
        c: 'Patterns and anti-patterns',
        e: 'Purely cost reasons',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'In-depth interviews across 30 multinational companies, triangulated with workshops and site observation, ' +
            'produced recognisable patterns and anti-patterns in why organisations instil a DevOps culture. The study ' +
            'describes motivation and expectation and does not measure outcome, which is its boundary. It also ran an ' +
            'inter-coder agreement analysis, which qualitative work in this field usually skips.'
    },
    {
        setup: 'A platform is sold on reducing cognitive load and you look for the measurement.',
        question: 'What is the state of it?',
        a: 'Routinely measured',
        b: 'Measured by survey only',
        c: 'Mostly laboratory proxies',
        e: 'Precisely quantified',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Developer Experience'],
        explanation: 'A mapping study narrowing 4,175 articles to 63 primary studies found that 62% combine sensors, 83% measure ' +
            'during programming tasks, and precision in realistic scenarios stays low. So the field cannot yet measure the ' +
            'thing reliably outside a laboratory. Any claim that a platform reduced cognitive load is currently an argument ' +
            'rather than a measurement.'
    },
    {
        setup: 'Your platform team proposes scorecards to govern service quality.',
        question: 'What evidence supports them?',
        a: 'Several field trials',
        b: 'One large survey',
        c: 'No peer-reviewed evidence',
        e: 'A meta-analysis',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Platform Engineering'],
        explanation: 'Scorecards are the primary governance mechanism inside internal developer platforms and are widely sold ' +
            'commercially. A review spanning 88 academic and industry sources found no peer-reviewed empirical evidence of ' +
            'their effectiveness at all, and named it the most striking gap it found. That is an absence someone went looking ' +
            'for, which is different from nobody having asked.'
    },
    {
        setup: 'You are asked why a specific build took fifty minutes when the average is eight.',
        question: 'What is the likeliest driver?',
        a: 'A larger codebase',
        b: 'A slower runner',
        c: 'Repeated failed commands',
        e: 'More test files',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'Across 104,442 builds in 67 projects, rerunning failed commands was the factor most associated with long ' +
            'durations, ahead of project size, team size, configuration size and test density. Builds also ran longer when ' +
            'triggered on weekdays and in daytime, which is queueing rather than code. The outlier is usually retries, not ' +
            'scale.'
    },
    {
        setup: 'Half your failed builds this month followed another failed build.',
        question: 'What does that pattern mean?',
        a: 'Random distribution',
        b: 'A hardware fault',
        c: 'History predicts failure',
        e: 'A bad merge window',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'In ten of fourteen projects studied, more than half of failed builds followed a previous failure, and the fail ' +
            'ratio of the last ten builds was significant in every project. The same history effect dominates timeout ' +
            'prediction, where the timeout status of the most recent build carries the largest share of the explanatory ' +
            'power.'
    },
    {
        setup: 'You want to know whether open-source build failure research applies to your bank.',
        question: 'What transfer should you expect?',
        a: 'A perfect transfer',
        b: 'No transfer at all',
        c: 'Partial overlap',
        e: 'Inverted findings',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Failures'],
        explanation: 'A taxonomy from 34,182 failing builds across 349 open-source projects and 418 projects at one financial ' +
            'organisation found some clusters shared and others appearing in only one setting. It compares one industrial ' +
            'context against open source rather than industry in general, so it establishes that context matters without ' +
            'saying how much yours differs.'
    },
    {
        setup: 'You are asked to justify a build cache to a sceptical finance team.',
        question: 'What did eight years of data show?',
        a: 'Caching rarely helps',
        b: 'Caching helps only tests',
        c: 'Dependency work is heavy',
        e: 'Caching raises failures',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Optimisation'],
        explanation: 'Across 22.2 million builds from 7,795 projects, dependency retrieval is among the seven of nine build actions ' +
            'where heavy and typical consumers spend significantly different proportions of time. For heavy consumers it is a ' +
            'large share, which is what makes caching and job-queue optimisation the levers that help them most.'
    },
    {
        setup: 'Your merge tool resolves a conflict automatically and the suite goes red.',
        question: 'What does that show?',
        a: 'The tool is broken',
        b: 'The tests are flaky',
        c: 'Automation has a cost',
        e: 'The merge was textual',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Merge Tooling'],
        explanation: 'Replaying 7,727 merge commits with each project test suite as the oracle, structured merge resolved more ' +
            'conflicts than line-based merge and caused measurably more test failures. The increase is small and real. A ' +
            'combined strategy resolved as many conflicts at significantly lower runtime, which is why combinations rather ' +
            'than pure structure win.'
    },
    {
        setup: 'You want to know which merges to leave alone entirely.',
        question: 'What is the model good at?',
        a: 'Finding hard conflicts',
        b: 'Ranking by severity',
        c: 'Clearing safe merges',
        e: 'Predicting resolution time',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'A classifier over nine lightweight version-control feature sets reached an f1 of 0.95 to 0.97 for safe merge ' +
            'scenarios against 0.57 to 0.68 for conflicting ones, across 267,657 scenarios. The asymmetry is the value: it ' +
            'removes the merges that need no speculative work rather than identifying the ones that do.'
    },
    {
        setup: 'Your team resolves a conflict and nobody runs the tests before pushing.',
        question: 'What do developers rely on instead?',
        a: 'Static analysis',
        b: 'A second reviewer',
        c: 'A visual check',
        e: 'The merge tool',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Interviews and surveys covering more than 270 developers found that they evaluate their own conflict resolutions ' +
            'visually for correctness. They also monitor for conflicts reactively and defer resolving based on how complex ' +
            'the code looks. Those perceptions change how much any preemptive tool actually helps, which is why tools alone ' +
            'have not fixed this.'
    },
    {
        setup: 'A long-lived branch is finally merged and the conflict takes a full day.',
        question: 'What best predicted that day?',
        a: 'The conflict size',
        b: 'The file count in conflict',
        c: 'The whole merge size',
        e: 'The language',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Across 66 projects and roughly 81,000 merge scenarios, characteristics of the whole merge correlate with ' +
            'resolution time more strongly than characteristics of the conflict inside it. Committing in small chunks makes ' +
            'resolution faster with everything else held constant, and the dependencies between conflicting and ' +
            'non-conflicting code are named as a main driver.'
    },
    {
        setup: 'Your organisation wants to promote urgent fixes past the usual stabilisation.',
        question: 'What should bound the policy?',
        a: 'The requester seniority',
        b: 'The calendar day',
        c: 'The patch size',
        e: 'The component age',
        mmr: 200,
        tags: ['Release & Change Control', 'Change Governance'],
        explanation: 'Patches promoted directly to a stabilisation channel introduce regressions that correlate with patch size, and ' +
            'between a quarter and a third of those regressions were preventable because they were reproducible in widely ' +
            'used features. Release managers were also measurably more inclined to accept requests from certain people and ' +
            'components, which no policy document records.'
    },
    {
        setup: 'You move to weekly releases and the test suite stops running in full.',
        question: 'What has replaced it?',
        a: 'No testing',
        b: 'Random sampling',
        c: 'Risk-focused selection',
        e: 'Unit tests only',
        mmr: 200,
        tags: ['Release & Change Control', 'Release Testing'],
        explanation: 'Analysing 312,502 test executions across five traditional and nine rapid releases, the scope narrowed rather ' +
            'than the effort disappearing: deeper investigation of the highest-risk features and regressions, testing spread ' +
            'more continuously. The costs were suite diversity, a harder-to-sustain testing community and more ' +
            'deadline-driven work.'
    },
    {
        setup: 'You want the first hour of a release test run to find the most failures.',
        question: 'What should drive the order?',
        a: 'File modification date',
        b: 'Test author',
        c: 'Recent failures',
        e: 'Execution speed',
        mmr: 200,
        tags: ['Release & Change Control', 'Release Testing'],
        explanation: 'History-based prioritisation strongly outperformed coverage-based and diversity-based alternatives across nine ' +
            'rapid desktop releases and 28 rapid mobile and tablet releases. On older traditional releases no technique ' +
            'dominated, so the advantage belongs to the rapid environment, and it is the recency of the failure knowledge ' +
            'that explains it.'
    },
    {
        setup: 'Your infrastructure files change more often than you expected.',
        question: 'What are they coupled to most?',
        a: 'The documentation',
        b: 'The build scripts',
        c: 'The test files',
        e: 'The release notes',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Analysing the version history of 265 OpenStack projects found infrastructure files are large, churn frequently, ' +
            'and are coupled most tightly to the test files of the same project. Changing the test framework often forces an ' +
            'infrastructure change in the same commit. That coupling is the part practitioners least expect.'
    },
    {
        setup: 'You run a security linter over Ansible and over Puppet and compare the rates.',
        question: 'What rates should you expect?',
        a: 'Ansible worse',
        b: 'Puppet worse',
        c: 'Comparable rates',
        e: 'Neither affected',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'The seven security smells found in Puppet were replicated across Ansible and Chef at comparable rates, with ' +
            '46,600 occurrences in 50,323 scripts including 7,849 hard-coded passwords, plus two smells the original study ' +
            'did not have. The consistency across three languages is what makes the finding strong rather than any one of ' +
            'them alone.'
    },
    {
        setup: 'Your provisioning repository has grown and someone claims the design must be worse.',
        question: 'What did the size analysis find?',
        a: 'Design worsens with size',
        b: 'Design improves with size',
        c: 'Design density falls',
        e: 'Size predicts nothing',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Across 4,621 Puppet repositories and 8.9 million lines, design configuration smell density showed a negative ' +
            'correlation with the size of the system while implementation smell density showed no correlation with size at ' +
            'all. Bigger configuration systems are not proportionally worse designed, which is the opposite of the usual ' +
            'assumption.'
    },
    {
        setup: 'A director asks for a benchmark against another company delivery metrics.',
        question: 'What blocks the comparison?',
        a: 'Data availability',
        b: 'Tooling differences',
        c: 'Undefined metrics',
        e: 'Team size differences',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'A review of 139 documents found 22 main delivery metrics in circulation with no agreed definition across the ' +
            'community. Two organisations reporting the same metric are often not measuring the same thing, so the comparison ' +
            'fails before availability, tooling or team size get a chance to explain it.'
    },
    {
        setup: 'You are asked whether a platform reduces the mental effort of shipping.',
        question: 'What can be measured today?',
        a: 'Effort precisely',
        b: 'Effort by survey only',
        c: 'Effort mostly in labs',
        e: 'Nothing at all',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Developer Experience'],
        explanation: 'A mapping study narrowing 4,175 articles to 63 primary studies found 62% combine sensors, 83% measure during ' +
            'programming tasks, and the precision of machine-learning techniques in realistic scenarios stays low. Surveys ' +
            'exist and so do sensors. What does not yet exist is a reliable measurement outside a controlled setting.'
    },
    {
        setup: 'You look for a study that ties a developer-experience change to revenue.',
        question: 'What will that search return?',
        a: 'Full causal chains',
        b: 'Randomised trials',
        c: 'Partial chains',
        e: 'No studies at all',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Developer Experience'],
        explanation: 'Of 160 empirical studies mapped across eighteen years, only 39 explicitly traced a full chain from intervention ' +
            'through software outcome to a business measure. The rest stop partway. Quality measures were affected more often ' +
            'than productivity ones, which runs against where the attention usually goes.'
    },
    {
        setup: 'A team lead ranks their developers and you check the ranking against commits.',
        question: 'What did the ranking comparison show?',
        a: 'Commits agree closely',
        b: 'Commits agree perfectly',
        c: 'Code metrics agree more',
        e: 'Neither agrees at all',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'In a multi-case study across nine projects at two long-established organisations, code-based metrics correlated ' +
            'more closely with leaders own rankings than commit-based ones, and leaders said they would adopt them. What they ' +
            'valued was not replacing judgement but finding productive developers the organisation had underestimated.'
    },
    {
        setup: 'Your pipeline caches dependencies and a build still downloads them all.',
        question: 'What has probably happened?',
        a: 'The cache is full',
        b: 'The runner changed',
        c: 'The cache key changed',
        e: 'The registry moved',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'A cache is looked up by a key derived from what it holds, so any change to that key is a miss. Dependency ' +
            'retrieval is one of the seven build actions where heavy and typical consumers spend very different proportions ' +
            'of time, which is what makes caching it worth getting right. About 40% of studied projects do not use or misuse ' +
            'these configurations.'
    },
    {
        setup: 'You are asked how much of a build a team can usefully parallelise.',
        question: 'What limits the gain?',
        a: 'The count of runners',
        b: 'The network speed',
        c: 'The dependency order',
        e: 'The count of tests',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Optimisation'],
        explanation: 'Steps that depend on each other cannot overlap, so the critical path through the dependency graph sets the floor ' +
            'no amount of hardware goes below. Build optimisation research divides into exactly two problems, duration and ' +
            'failure, and the duration work is largely about removing work rather than adding machines to it.'
    },
    {
        setup: 'A build passes on the second attempt with no code change in between.',
        question: 'What should you record it as?',
        a: 'A fixed build',
        b: 'A passing build',
        c: 'A flaky failure',
        e: 'A cache miss',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Failures'],
        explanation: 'A result that changes without the input changing is flaky by definition, and recent build research adds flaky ' +
            'failures caused by environmental issues as a third category beside duration and failure. Recording it as fixed ' +
            'loses the signal. It is also why rerunning is measured as a cost: it is the most common response and it ' +
            'diagnoses nothing.'
    },
    {
        setup: 'Your team wants an alert when the build has been broken too long.',
        question: 'What threshold does the evidence suggest?',
        a: 'An hour',
        b: 'A working day',
        c: 'Four days',
        e: 'A week',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'Across 1,270 projects using a build service, 85% had at least one broken build left unfixed for more than four ' +
            'days, and the smallest projects took longest. Four days is what ordinary practice looks like, not what good ' +
            'practice looks like, so an alert set there fires on the common case rather than the exceptional one.'
    },
    {
        setup: 'You cherry-pick a commit from a branch instead of merging it.',
        question: 'What have you created?',
        a: 'A shared commit',
        b: 'A merge base',
        c: 'A duplicate change',
        e: 'A rebase',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Branching'],
        explanation: 'Cherry-picking copies the change onto a new commit with a different identity, so the same work now exists twice ' +
            'in the history. When the branch is eventually merged, version control has no record that the two are the same, ' +
            'which is one of the ways a merge produces conflicts in code nobody edited twice.'
    },
    {
        setup: 'Your team resolves a conflict by keeping both sides of the change.',
        question: 'How common is that resolution?',
        a: 'The usual choice',
        b: 'About half of cases',
        c: 'The minority choice',
        e: 'Never chosen',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Developers resolved 64% of true textual conflicts by keeping one branch edits complete rather than combining ' +
            'them, and in a separate study of 779 method-level conflicts 99% were resolved by adopting one method directly. ' +
            'Combining both sides is a real option and it is not what most resolutions do.'
    },
    {
        setup: 'A feature flag has been on for every user for eight months.',
        question: 'What is it now?',
        a: 'A safety net',
        b: 'A release control',
        c: 'Dead configuration',
        e: 'An experiment',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Feature Flags'],
        explanation: 'Toggle removal lags addition consistently: 75% are removed within 49 weeks in one corpus and a fraction never ' +
            'are, with removal trailing additions by 35% and 13% in two large projects. A flag that is permanently on ' +
            'controls nothing and still adds a branch to every code path it guards, which is measured as raising complexity.'
    },
    {
        setup: 'You are asked whether a small pull request is easier to review or easier to pass.',
        question: 'What did measurement establish?',
        a: 'Only easier to review',
        b: 'Only easier to pass',
        c: 'Measurably easier to pass',
        e: 'Neither is affected',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Change Size'],
        explanation: 'Across 101,149 pull requests, smaller ones were measurably more likely to pass the build, and most failed builds ' +
            'needed only a small change to fix. Review ease is widely believed and less well measured. The build outcome is ' +
            'the half with numbers behind it, which is why it is the answer here.'
    },
    {
        setup: 'You deploy to a small slice of traffic and watch the error rate before continuing.',
        question: 'What is that technique called?',
        a: 'Blue-green deployment',
        b: 'A rolling update',
        c: 'A canary release',
        e: 'A dark launch',
        mmr: 200,
        tags: ['Release & Change Control', 'Progressive Delivery'],
        explanation: 'A canary exposes the change to a fraction of traffic and uses the observed behaviour to decide whether to ' +
            'proceed. Blue-green switches everything between two full environments, a rolling update replaces instances in ' +
            'batches, and a dark launch runs the code without exposing its result. Only the canary gates on the measurement.'
    },
    {
        setup: 'A fix is ready on Friday and the release train leaves on Wednesday.',
        question: 'What does that gap count as?',
        a: 'Fix time',
        b: 'Review time',
        c: 'Integration delay',
        e: 'Deployment time',
        mmr: 200,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'The time between an issue being fixed and reaching users is integration delay, and it is where most of the ' +
            'calendar goes: 98% of fixed issues in one large project had integration delayed by at least one release. ' +
            'Measuring only how fast the team fixes things misses this leg of the journey entirely.'
    },
    {
        setup: 'Your organisation wants to reduce change failure rate without slowing down.',
        question: 'What did measurement show is possible?',
        a: 'Only one at a time',
        b: 'Neither is achievable',
        c: 'Both, by screening risk',
        e: 'Both, by freezing longer',
        mmr: 200,
        tags: ['Release & Change Control', 'Change Governance'],
        explanation: 'Gating on modelled change risk rather than the calendar let one large organisation land 42% more changes than ' +
            'the previous year while outages fell 52%, with only 16% of changes gated. Taking the risk of individual files ' +
            'into account allowed two to two and a half times more change through than a blanket freeze.'
    },
    {
        setup: 'You inherit provisioning code with no tests and are asked how risky it is.',
        question: 'What does the bug data say?',
        a: 'It cannot have bugs',
        b: 'It has fewer bugs',
        c: 'It has ordinary bugs',
        e: 'It only has typos',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'A study catalogued 360 bugs across three major infrastructure ecosystems, many reproducible only under ' +
            'particular system state such as an operating-system version. A declarative specification does not make a fault ' +
            'deterministic and does not exempt the code from ordinary programming mistakes. It is a program and it behaves ' +
            'like one.'
    },
    {
        setup: 'Your container image is 1.2 GB and someone suggests cleaning the package cache.',
        question: 'What is the realistic saving?',
        a: 'Nothing measurable',
        b: 'A few kilobytes',
        c: 'Tens of megabytes',
        e: 'Most of the image',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Containers'],
        explanation: 'Repairing 16,145 smells across 11,313 container definitions removed an average of 48.06 MB per image, about ' +
            '4.6%, with package-manager smells the most impactful and the easiest to fix. Specific images lost up to 89% of ' +
            'their size. Tens of megabytes is the typical case and the outliers are much larger.'
    },
    {
        setup: 'A colleague says the base image tagged latest keeps them up to date.',
        question: 'What does that tag actually give?',
        a: 'The newest release',
        b: 'A pinned version',
        c: 'Whatever was pushed',
        e: 'A security scan',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Reproducibility'],
        explanation: 'A moving tag resolves to whatever was last pushed under that name, which may be older than a pinned release and ' +
            'will differ between two builds. Missing version pinning is the largest single source of container definition ' +
            'quality issues at 28.6%, and use of the latest tag is separately recorded as a problematic pattern including ' +
            'version lagging.'
    },
    {
        setup: 'A director wants to compare your delivery metrics against an industry benchmark.',
        question: 'What must be checked first?',
        a: 'The sample size',
        b: 'The reporting period',
        c: 'The metric definitions',
        e: 'The team sizes',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'A review of 139 documents found 22 main delivery metrics in circulation with no agreed definition. Two ' +
            'organisations reporting the same metric are frequently not measuring the same thing, so the comparison is ' +
            'meaningless before sample size, period or team size get a chance to matter. The definition is the precondition.'
    },
    {
        setup: 'You are asked which DevOps capability the literature reinforces most consistently.',
        question: 'Which one converges?',
        a: 'The toolchain maturity',
        b: 'The test automation',
        c: 'Team collaboration',
        e: 'The release frequency',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'Collaboration and communication converges from three directions: named the top capability, named the top ' +
            'critical challenge when absent, and appearing as the first grouping of critical success factors. Nearly a ' +
            'hundred distinct success factors exist because each study names its own, so convergence is what carries weight ' +
            'rather than the count.'
    },
    {
        setup: 'Your organisation measures developer productivity with a dashboard of activity counts.',
        question: 'What does the research warn about?',
        a: 'The dashboard latency',
        b: 'The data completeness',
        c: 'What activity omits',
        e: 'The storage cost',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'A large share of real development work leaves no trace in task systems or version control, and single ' +
            'quantitative indicators cannot capture productivity for that reason. Code-based measures at least correlate with ' +
            'what team leaders recognise, better than commit-based ones, and leaders valued them for finding underestimated ' +
            'developers rather than for ranking.'
    },
    {
        setup: 'A platform team reports that adoption of their tooling is at 90 percent.',
        question: 'What has that not established?',
        a: 'The adoption level',
        b: 'The rollout speed',
        c: 'Any developer benefit',
        e: 'The tooling coverage',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Platform Engineering'],
        explanation: 'Adoption counts usage. A review spanning 88 sources found success in this area is multidimensional and ' +
            'recommends combining delivery metrics with developer experience surveys, and found no peer-reviewed evidence for ' +
            'scorecards, the mechanism most often sold to prove exactly this. Usage is measurable and benefit is the claim ' +
            'being made.'
    },
    {
        setup: 'You want to warn on a push before the build has started.',
        question: 'What can a model use?',
        a: 'Only the diff itself',
        b: 'Only the author record',
        c: 'History and file types',
        e: 'Nothing useful at all',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'Prediction models fitted over 56,019 builds from ten large, long-lived projects put project statistics such as ' +
            'team size, the information from the last build, and the types of files changed among the most influential ' +
            'features. The practical difficulty is imbalance: passing builds vastly outnumber failing ones, which is what the ' +
            'modelling had to solve.'
    },
    {
        setup: 'Your organisation buys a build service and expects the outcomes to follow.',
        question: 'What actually correlates with outcomes?',
        a: 'Owning the service',
        b: 'Runner capacity',
        c: 'The sub-practices upheld',
        e: 'Pipeline count',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'Tracking 90 projects over two years, build activity and commit activity correlated with merged pull requests, ' +
            'and build activity, build health and time to fix broken builds correlated with the number of bug-related issues. ' +
            'Most earlier work measured whether a project adopted a service at all, which is why the sub-practices are the ' +
            'finding.'
    },
    {
        setup: 'A build fails and the error message closely matches one from yesterday.',
        question: 'What does that similarity suggest?',
        a: 'A new regression',
        b: 'A bad merge',
        c: 'An unrelated failure',
        e: 'A config change',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Failures'],
        explanation: 'Similarity of the error message to recent failures is one of three efficient indicators that a build failure is ' +
            'unrelated to the current push, alongside the latency from patch to triggering push and the number of comments ' +
            'preceding it. Developers spend a median four hours making this call by hand across the 77,354 failures studied.'
    },
    {
        setup: 'Two compiler errors break your build and one takes far longer to fix.',
        question: 'What explains the fix gap?',
        a: 'Random variation',
        b: 'The developer skill',
        c: 'The error type',
        e: 'The file size',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Failures'],
        explanation: 'A study of 6,854,271 builds from 3,799 projects measured fix time for the ten most common compiler error types ' +
            'and found it varies sharply by type, with fix patterns derived from 325 broken builds analysed by hand. The ' +
            'category of mistake predicts the effort better than who is fixing it or how large the file is.'
    },
    {
        setup: 'You want to know which pair of contributors to coordinate before a big merge.',
        question: 'What did the role analysis find?',
        a: 'Roles do not matter',
        b: 'Only seniority matters',
        c: 'Role pairs predict conflict',
        e: 'Only tenure matters',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Across 66 real-world systems, top contributors at project level and occasional contributors at merge-scenario ' +
            'level caused more conflicts than other roles, and when both worked the source branch the chance of a conflict ' +
            'reached 32.31%. A model combining social with technical signals reached 0.92 accuracy with 1.00 recall.'
    },
    {
        setup: 'A conflict sits unresolved for two days because it looks complicated.',
        question: 'Who does that delay affect?',
        a: 'Only the resolver',
        b: 'Only the reviewer',
        c: 'The whole team',
        e: 'Nobody measurably',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Developers defer responding to a conflict based on how complex they perceive the conflicting code to be, and ' +
            'that deferral affects the workflow of the entire team, established through interviews with ten developers and ' +
            'surveys of another 264. Monitoring is also reactive nearly everywhere, so the delay starts from the moment ' +
            'somebody first tries to merge.'
    },
    {
        setup: 'You are asked what best explains whether a pull request gets accepted.',
        question: 'What carried the most weight?',
        a: 'The change size',
        b: 'The test count',
        c: 'Integrator and submitter',
        e: 'The description length',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Pull Requests'],
        explanation: 'Across 3,347,937 pull requests with 95 measured features from 11,230 projects, whether the integrator was the ' +
            'same person as the submitter was the single most important factor. Influence also shifts with maturity: how hot ' +
            'the touched area is matters early in a project and stops mattering as it settles.'
    },
    {
        setup: 'Someone reports that faster releases raised your bug reopening rate.',
        question: 'What must accompany that number?',
        a: 'A confidence interval',
        b: 'A sample size',
        c: 'A warning about method',
        e: 'A vendor comparison',
        mmr: 200,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'The measured increase is about 7% across thousands of reports, and the authors attach a warning that matters ' +
            'more than the figure: three attempts to answer this same question, made with different degrees of knowledge ' +
            'about the release process, produced contradictory results. The number travels only with that caution.'
    },
    {
        setup: 'Your team runs staged rollouts and decides how far to proceed by discussion.',
        question: 'What did the survey find about that?',
        a: 'A rare failure',
        b: 'A minority practice',
        c: 'The common practice',
        e: 'An impossible practice',
        mmr: 200,
        tags: ['Release & Change Control', 'Progressive Delivery'],
        explanation: 'A study combining 31 interviews with a 187-response survey found many organisations conduct experiments on ' +
            'intuition rather than on clear guidelines or robust statistics. The authors conclude that more principled and ' +
            'structured release decision making is needed, which is a statement about the state of practice rather than about ' +
            'any one team.'
    },
    {
        setup: 'You have an hour of release testing and hundreds of manual cases.',
        question: 'What ordering finds most failures?',
        a: 'By coverage',
        b: 'By diversity',
        c: 'By recent failures',
        e: 'By test age',
        mmr: 200,
        tags: ['Release & Change Control', 'Release Testing'],
        explanation: 'History-based prioritisation strongly outperformed coverage-based and diversity-based alternatives across nine ' +
            'rapid desktop releases and 28 rapid mobile and tablet releases. On older traditional releases no technique ' +
            'dominated, so the advantage belongs to the rapid environment, and it is the recency of the failure knowledge ' +
            'that explains it.'
    },
    {
        setup: 'Your test suite no longer runs in full before each weekly release.',
        question: 'What did measurement say replaced it?',
        a: 'Nothing much at all',
        b: 'Purely random sampling',
        c: 'A narrower deeper scope',
        e: 'Only the smoke tests',
        mmr: 200,
        tags: ['Release & Change Control', 'Release Testing'],
        explanation: 'Analysing 312,502 executions of 1,547 mostly manual system tests across five traditional and nine rapid ' +
            'releases, the scope narrowed rather than the effort disappearing: deeper investigation of the highest-risk ' +
            'features and regressions, and testing spread more continuously with smaller pre-release spikes. Suite diversity ' +
            'and community were the costs.'
    },
    {
        setup: 'You send pull requests fixing container smells and wonder which get merged.',
        question: 'Which fixes do developers accept?',
        a: 'Fixes for security',
        b: 'Fixes for style',
        c: 'Fixes for size',
        e: 'All of them equally',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Containers'],
        explanation: 'Across 53,456 unique container definitions with smell-removing commits validated by hand, and pull requests ' +
            'monitored for more than seven months, developers paid most attention to changes improving image size and build ' +
            'time. They accepted fixes for the most common smells with exceptions, notably declining missing version pinning ' +
            'for operating-system packages.'
    },
    {
        setup: 'A linter reports twenty distinct smell types in your container definitions.',
        question: 'How do experts treat that list?',
        a: 'All equally important',
        b: 'In reported order',
        c: 'A small part matters',
        e: 'None of it matters',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Containers'],
        explanation: 'Asking developers whose own change history had been mined first, 94 responses covering 17 smells representative ' +
            'of 24 found experts prioritise a small fraction over the rest, and named additional bad practices no catalogue ' +
            'held. The output was a ranked catalogue with 26 further smells. A raw count treats as equal what practitioners ' +
            'do not.'
    },
    {
        setup: 'You track container ecosystem health over eight years of public images.',
        question: 'What went the wrong way?',
        a: 'Image sizes',
        b: 'Smell counts',
        c: 'Obsolete base images',
        e: 'Build success rates',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Containers'],
        explanation: 'Across 3,364,529 images and 378,615 repositories, image sizes and smell counts both trended downward, showing ' +
            'best practices spreading. The use of obsolete operating-system base images trended upward over the same period, ' +
            'alongside problematic use of moving tags. A linted measure improved while an unlinted security measure degraded ' +
            'underneath it.'
    },
    {
        setup: 'Your organisation uses Chef in one division and Puppet in another.',
        question: 'What should the smell rates look like?',
        a: 'Wildly different',
        b: 'Chef much cleaner',
        c: 'Broadly comparable',
        e: 'Puppet much cleaner',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'The seven security smells first found in Puppet were replicated across Ansible and Chef at comparable rates, ' +
            'with 46,600 occurrences in 50,323 scripts including 7,849 hard-coded passwords, plus two smells the original ' +
            'work did not have. Consistency across three languages is what makes the pair of studies strong rather than ' +
            'either alone.'
    },
    {
        setup: 'Your team is productive on some days and not others and nobody knows why.',
        question: 'What did the review put first?',
        a: 'The tooling quality',
        b: 'The office layout',
        c: 'Interruptions and resources',
        e: 'The meeting count',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Developer Experience'],
        explanation: 'A systematic review of 218 papers identified availability of required resources, expertise relevant to the ' +
            'allocated task, and fewer interruptions as the factors with the strongest positive influence. Code complexity, ' +
            'heterogeneous task contexts and non-adherence to standards harm both experience and output. The evidence behind ' +
            'each factor varies and the review records which.'
    },
    {
        setup: 'You are asked why thirty companies started their DevOps programmes.',
        question: 'What shape did the answers take?',
        a: 'One shared reason',
        b: 'Purely financial reasons',
        c: 'Patterns and anti-patterns',
        e: 'No pattern at all',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'In-depth semi-structured interviews with stakeholders at 30 multinational software-intensive companies, ' +
            'triangulated with industrial workshops and site observation, produced recognisable patterns and anti-patterns. ' +
            'The study also ran an inter-coder agreement analysis, which qualitative software engineering work usually omits, ' +
            'and it describes motivation rather than measuring outcome.'
    },
    {
        setup: 'A vendor claims their platform measurably lowers cognitive load.',
        question: 'What does the measurement literature allow?',
        a: 'Precise field measures',
        b: 'Survey measures only',
        c: 'Mostly laboratory proxies',
        e: 'No measures at all',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Developer Experience'],
        explanation: 'A mapping study narrowing 4,175 articles to 63 primary studies found 62% combine sensors, 83% measure during ' +
            'programming tasks, and the precision of the machine-learning techniques in realistic scenarios stays low. ' +
            'Surveys and sensors both exist. What does not is a reliable measurement outside a controlled setting, so the ' +
            'claim outruns the instruments.'
    },
    {
        setup: 'You are told your pipeline is healthy because every build passes.',
        question: 'What might that hide?',
        a: 'A slow test suite',
        b: 'A large artifact',
        c: 'Work being skipped',
        e: 'A stale cache',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'A job can report success and still skip all or part of its tasks. Across 142,387 industrial jobs, 11% of ' +
            'successful ones were rerun and 35% of those reruns came more than a day later. Eleven categories of silent ' +
            'failure were catalogued, led by artifact operation errors, caching errors and ignored exit codes.'
    },
    {
        setup: 'Your builds queue for twenty minutes every weekday morning.',
        question: 'What kind of problem is that?',
        a: 'A code problem',
        b: 'A test problem',
        c: 'A capacity problem',
        e: 'A config problem',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'Triggering a build on a weekday or in daytime relates directly to longer durations across 104,442 builds in 67 ' +
            'projects, which is a queueing effect rather than anything about the change. It sits alongside repeated failed ' +
            'commands and absent caching as one of the drivers that has nothing to do with how the code is written.'
    },
    {
        setup: 'A build fails and the log shows a dependency could not be downloaded.',
        question: 'What category is that?',
        a: 'A test failure',
        b: 'A compile failure',
        c: 'An infrastructure failure',
        e: 'A merge failure',
        mmr: 200,
        tags: ['Integration & Build Pipelines', 'Build Failures'],
        explanation: 'Failures caused by the environment rather than the change are their own category, and recent build optimisation ' +
            'research adds flaky failures from environmental issues alongside the two long-standing problems of duration and ' +
            'failure. Around a fifth of failures developers judge unrelated to their push are unrelated test failures, and ' +
            'infrastructure noise is the rest.'
    },
    {
        setup: 'You want to reduce the cost of merging without shortening branches.',
        question: 'What lever does the evidence give?',
        a: 'Bigger commits',
        b: 'Fewer reviewers',
        c: 'Smaller chunks',
        e: 'Longer reviews',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Across 66 projects and roughly 81,000 merge scenarios, committing in small chunks made conflict resolution ' +
            'measurably faster with everything else held constant. The characteristics of the whole merge correlate with ' +
            'resolution time more strongly than those of the conflict itself, so the size of what you are integrating is the ' +
            'lever.'
    },
    {
        setup: 'Two branches both refactor the same module heavily.',
        question: 'What does that overlap raise?',
        a: 'The diff size',
        b: 'The review time',
        c: 'Conflict complexity',
        e: 'The build time',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Refactoring'],
        explanation: 'Refactoring is involved in 22% of merge conflicts across nearly 3,000 Java repositories, and conflicts touching ' +
            'refactored code are measurably more complex than those that do not. Extract method is disproportionately ' +
            'implicated. The 22% is a floor, since only fifteen refactoring types were studied.'
    },
    {
        setup: 'You want to know whether your merge tooling can be trusted to resolve automatically.',
        question: 'What is the measured trade?',
        a: 'No trade at all',
        b: 'Slower merges only',
        c: 'More test failures',
        e: 'More conflicts',
        mmr: 200,
        tags: ['Branching, Merging & Feature Flags', 'Merge Tooling'],
        explanation: 'Replaying 7,727 merge commits across ten projects with each project test suite as the oracle, structured merge ' +
            'resolved more conflicts than line-based merge and caused measurably more test failures. The increase is small ' +
            'and real. Combined strategies reached the same resolution rate at significantly lower runtime.'
    },
    {
        setup: 'Your organisation runs a weekly change board and a monthly release.',
        question: 'What has been measured about that shape?',
        a: 'It reduces failures',
        b: 'It raises failures',
        c: 'Neither has been tested',
        e: 'It has no effect',
        mmr: 200,
        tags: ['Release & Change Control', 'Change Governance'],
        explanation: 'The comparison between a formal change-approval board and peer review or automated gating has not been run. Two ' +
            'differently phrased searches returned requirements-change management and board-automation work instead. The ' +
            'adjacent measurement is about freeze policy: gating on modelled risk landed 42% more change with 52% fewer ' +
            'outages.'
    },
    {
        setup: 'You are asked what a canary release actually decides.',
        question: 'What is the decision?',
        a: 'Which version builds',
        b: 'Which tests run',
        c: 'Whether to proceed',
        e: 'Who reviews it',
        mmr: 200,
        tags: ['Release & Change Control', 'Progressive Delivery'],
        explanation: 'A canary exposes the change to a fraction of traffic and uses the observed behaviour to decide whether to ' +
            'continue the rollout. That gate on measurement is what distinguishes it from a rolling update or a blue-green ' +
            'switch. In practice many organisations make that decision on intuition rather than robust statistics.'
    },
    {
        setup: 'A promoted hotfix introduces a regression in a widely used feature.',
        question: 'What did the study say about those?',
        a: 'None were preventable',
        b: 'All were preventable',
        c: 'Roughly a third were',
        e: 'Only the small ones',
        mmr: 200,
        tags: ['Release & Change Control', 'Change Governance'],
        explanation: 'Between 25% and 30% of regressions caused by patches promoted past stabilisation were preventable: they could be ' +
            'reproduced by developers and were found in widely used features, websites or configurations, or through ' +
            'telemetry. The regressions themselves correlate with patch size, and most promotions are requested for a wrong ' +
            'behaviour or a crash.'
    },
    {
        setup: 'Your release testing has to fit in a two-hour window every week.',
        question: 'What ordering does the evidence favour?',
        a: 'By code coverage',
        b: 'By suite diversity',
        c: 'By recent failures',
        e: 'By execution time',
        mmr: 200,
        tags: ['Release & Change Control', 'Release Testing'],
        explanation: 'History-based prioritisation strongly outperformed coverage-based and diversity-based alternatives across nine ' +
            'rapid desktop releases and 28 rapid mobile and tablet releases. On four older traditional releases no technique ' +
            'dominated, so the effect belongs to the rapid environment and rests on the recency of the failure knowledge.'
    },
    {
        setup: 'You are asked whether faster releases made the product buggier.',
        question: 'What did the proportions show?',
        a: 'Substantially more bugs',
        b: 'Substantially fewer',
        c: 'No significant change',
        e: 'The bugs stopped',
        mmr: 200,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'Comparing the proportion of pre- and post-release bugs across a browser transition to a shorter cycle, users did ' +
            'not experience significantly more bugs in either category, and bugs were fixed faster. What changed is that ' +
            'users met them earlier in execution. Integration activity and harder bugs propagating onward explain part of it.'
    },
    {
        setup: 'You scan your provisioning code and find the same smell in every language you use.',
        question: 'What does that consistency mean?',
        a: 'A detector artefact',
        b: 'A single bad author',
        c: 'A language-independent pattern',
        e: 'A false positive',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'The seven security smells first identified in Puppet were replicated across Ansible and Chef at comparable ' +
            'rates, with 46,600 occurrences in 50,323 scripts including 7,849 hard-coded passwords. Agreement on 65 of 94 bug ' +
            'reports filed against them confirms they are real. Consistency across three languages is what makes the finding ' +
            'strong.'
    },
    {
        setup: 'A colleague argues that infrastructure code cannot really have bugs.',
        question: 'What does the fault catalogue show?',
        a: 'They cannot have bugs',
        b: 'They only have typos',
        c: 'They have ordinary faults',
        e: 'They fail loudly',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'A catalogue of 360 bugs across Ansible, Puppet and Chef found issues from deployment failures to critical ' +
            'misconfigurations affecting production used by millions, many reproducible only under particular system state ' +
            'such as an operating-system version. Declarative syntax does not make a fault deterministic or exempt the code ' +
            'from being wrong.'
    },
    {
        setup: 'Your orchestration manifests have no resource limits set anywhere.',
        question: 'How common is that omission?',
        a: 'It is extremely rare',
        b: 'It is a minor pattern',
        c: 'Among the most common',
        e: 'It is never observed',
        mmr: 200,
        tags: ['Environments & Reproducibility', 'Orchestration'],
        explanation: 'Scanning 2,039 open-source manifests from 92 repositories found 1,051 security misconfigurations across eleven ' +
            'categories, with absent resource limits and absent security contexts leading the list. Practitioners agreed to ' +
            'fix 60% of the ten reported to them, which is the evidence these are real rather than stylistic.'
    },
    {
        setup: 'A team lead wants to know if their gut ranking of developers is wrong.',
        question: 'What did the comparison support?',
        a: 'The gut is wrong',
        b: 'The gut is complete',
        c: 'Metrics can complement it',
        e: 'Metrics replace it',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'In a multi-case study across nine projects at two long-established organisations, code-based metrics correlated ' +
            'more closely with leaders own rankings than commit-based ones, and leaders would adopt them. What they valued ' +
            'was triangulation: revealing productive developers not yet perceived and probably underestimated, rather than ' +
            'replacing their judgement.'
    },
    {
        setup: 'You are asked how much of developer experience research reaches a business outcome.',
        question: 'What proportion traces it?',
        a: 'Almost all of it',
        b: 'Roughly three quarters',
        c: 'Roughly a quarter',
        e: 'None of it',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Developer Experience'],
        explanation: 'Of 160 empirical studies mapped across eighteen years, only 39 explicitly traced a full chain from an ' +
            'intervention through a software outcome to a business measure. The mapping also found quality measures affected ' +
            'more often than productivity ones, which runs against the traditional emphasis, and cognitive load among the ' +
            'least explored interventions.'
    },
    {
        setup: 'A director asks whether platform engineering research is mature enough to cite.',
        question: 'What did the source count show?',
        a: 'A mature field',
        b: 'A contested field',
        c: 'Very little peer review',
        e: 'One dominant paper',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Platform Engineering'],
        explanation: 'A multivocal review spanning 88 sources found only 2.3% came from top-tier venues with platform engineering as ' +
            'their primary topic, and a systematic search of five databases identified fewer than a dozen peer-reviewed ' +
            'papers addressing it directly. Practitioner communities produced the authoritative definitions and measurement ' +
            'instruments.'
    },
    {
        setup: 'Your organisation publishes a team ranking based on delivery metrics.',
        question: 'What did the case study observe?',
        a: 'Only improvement',
        b: 'Only resistance',
        c: 'Improvement and gaming',
        e: 'No measurable effect',
        mmr: 200,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'A mixed-methods case study across 1,074 projects in one large financial organisation found the key measures ' +
            'genuinely improved and found concerns about metric gaming, pressure from ranking systems and inconsistent ' +
            'understanding of the targets alongside them. Both halves are real, and the second does not show up in the first.'
    }
];
exports.default = sreQuestions;
