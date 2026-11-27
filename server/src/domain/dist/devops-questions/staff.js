"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffQuestions = [
    {
        setup: 'Two divisions report their change failure rate and the numbers turn out not to be comparable.',
        question: 'Why are they not?',
        a: 'Different tooling',
        b: 'Different team sizes',
        c: 'No agreed definition',
        e: 'Different release dates',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'A review of 139 documents across the community found 22 main delivery metrics and no agreed definition for ' +
            'them. Two organisations reporting the same metric are frequently not measuring the same thing, so the ' +
            'comparison fails before tooling, team size or cadence get a chance to explain it. This is the boundary on ' +
            'every cross-organisation delivery benchmark, including the four-metric framing.'
    },
    {
        setup: 'One pod is repeatedly killed for memory while a neighbour under CPU pressure merely runs slowly.',
        question: 'Why do the outcomes differ?',
        a: 'Memory is cheaper',
        b: 'CPU has priority',
        c: 'Memory cannot throttle',
        e: 'Memory is shared',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Kubernetes'],
        explanation: 'CPU is a compressible resource: exceed the limit and the process is slowed, which degrades and does ' +
            'not kill. Memory already allocated cannot be taken back, so exceeding the limit leaves the kernel one option. ' +
            'That asymmetry is why a memory limit is a much sharper decision than a CPU limit, and why setting them from ' +
            'the same instinct produces surprises.'
    },
    {
        setup: 'Your organisation freezes the codebase for three weeks before every major release.',
        question: 'What should replace the freeze?',
        a: 'A longer freeze',
        b: 'Freezing earlier',
        c: 'Gating on risk',
        e: 'No gate at all',
        mmr: 400,
        tags: ['Release & Change Control', 'Change Governance'],
        explanation: 'Replacing a calendar freeze with a gate on modelled change risk let one large organisation land 42% more ' +
            'changes than the previous year while outages fell 52%, with only 16% of changes gated at all. A longer or ' +
            'earlier freeze buys the same protection more expensively, and removing the gate entirely gives up the ' +
            'protection. The freeze was never what made the release safe; screening the risky changes was.'
    },
    {
        setup: 'A node drain has hung for an hour and your disruption budget requires every replica to stay available.',
        question: 'Why does the drain never finish?',
        a: 'Node unreachable',
        b: 'Scheduler idle',
        c: 'Eviction blocked',
        e: 'Image missing',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Kubernetes'],
        explanation: 'A budget demanding that all replicas remain available leaves no room to evict even one, so the drain ' +
            'waits for a condition that cannot arrive. The budget is doing exactly what it was configured to do. This is ' +
            'the common shape of a safety control set to its strictest value: it does not fail loudly, it blocks quietly ' +
            'and looks like something else is broken.'
    },
    {
        setup: 'A team proposes long-lived feature branches so that mainline always stays releasable.',
        question: 'Which workflow does evidence favour?',
        a: 'Longer branches',
        b: 'Branch per team',
        c: 'Developing on mainline',
        e: 'Branch per environment',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Branching'],
        explanation: 'Developing on mainline, using feature toggles or branch by abstraction for larger changes, suits ' +
            'continuous delivery better than branch-by-feature workflows. The cost of the alternative is measurable: merge ' +
            'conflicts are frequent, the code involved in them is substantially more defect-prone, and branch isolation ' +
            'time is the factor practitioners most associate with conflicts. Longer branches buy calm now and defects later.'
    },
    {
        setup: 'No privileged container may ever be admitted cluster-wide, and you cannot trust every team to comply.',
        question: 'What enforces that?',
        a: 'A linting step',
        b: 'A code review',
        c: 'An admission controller',
        e: 'A written policy',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Policy'],
        explanation: 'An admission controller intercepts the API request and rejects the object before it is ever stored, ' +
            'which is the only option here that makes the state impossible rather than detectable. Linting and review ' +
            'depend on the path everyone is supposed to use. Auditing finds the privileged container after it has been ' +
            'running, and the requirement was that it never runs.'
    },
    {
        setup: 'A director asks for the evidence that a dedicated platform team pays for itself.',
        question: 'What does the literature hold?',
        a: 'Strong measured gains',
        b: 'A measured null result',
        c: 'Almost no evidence',
        e: 'Contested findings',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Platform Engineering'],
        explanation: 'A review spanning 88 sources found that only 2.3% came from top-tier venues with platform engineering as their ' +
            'primary topic, and that academic work trails practice by two to three years. Scorecards, the main governance ' +
            'mechanism inside these platforms, have no peer-reviewed evidence of effectiveness at all. That is not a null ' +
            'result and it is not a contested one: nobody has run the study, and saying so is the honest answer.'
    },
    {
        setup: 'You want to warn a developer that the push they are about to make will probably break the build.',
        question: 'What carries the prediction?',
        a: 'The lines changed',
        b: 'The test coverage',
        c: 'The last build',
        e: 'The commit message',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'The strongest single signal is the recent build history. In ten of fourteen projects studied, more than half ' +
            'of failed builds followed a previous failure, and the fail ratio of the last ten builds was significant ' +
            'everywhere. Prediction models trained on 56,019 builds put the previous build alongside project statistics and ' +
            'the types of files changed. The size of the change matters and it matters less than what happened last time.'
    },
    {
        setup: 'A team moves from six-week releases to weekly ones so that fixes reach users sooner.',
        question: 'What happened to delivery time?',
        a: 'Fixes arrived sooner',
        b: 'No measurable change',
        c: 'Fixes arrived later',
        e: 'More fixes shipped',
        mmr: 400,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'Measured across 72,114 issue reports, a fixed issue took a median of 54% longer to reach users after the move ' +
            'to rapid releases, about 57 extra days, and 98% of fixed issues had their integration delayed by at least one ' +
            'release. The cause is prioritisation: a rapid cycle ships what was fixed inside it and leaves the backlog. The ' +
            'benefits that do survive are stability and faster user feedback.'
    },
    {
        setup: 'Experienced developers list the signals they use to spot a branch that is going to conflict.',
        question: 'What did testing them show?',
        a: 'Commit count worked',
        b: 'Branch size worked',
        c: 'None predicted anything',
        e: 'All of them worked',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Seven indicators were taken from a survey of 41 developers, then tested against 163 projects, 21,488 merge ' +
            'scenarios and 49 million lines of code. Not one of them predicted how often merges conflicted. The commit ' +
            'count and the size of a branch were among those tested. A model fitted on repository features does work, but ' +
            'for the opposite job: it identifies the merges that are safe to ignore.'
    },
    {
        setup: 'Your organisation is told to cut build duration and build breakage in the same quarter.',
        question: 'What does the data say happens?',
        a: 'Both improve together',
        b: 'Both worsen together',
        c: 'One is often sacrificed',
        e: 'Neither ever moves',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'Across 924,616 builds in 588 projects, nearly a third showed one measure sacrificed in favour of the other where ' +
            'both could not be had. Actions taken to fix breakages increase duration without guaranteeing a passing build. ' +
            'Whether a project can improve both at once depends on where its own durations and breakages already sit.'
    },
    {
        setup: 'You want a single number for how healthy your build service is.',
        question: 'What does eight years of data favour?',
        a: 'One health index',
        b: 'Total build count',
        c: 'Separate action costs',
        e: 'Average duration',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Build Optimisation'],
        explanation: 'Across 22.2 million builds from 7,795 projects, heavy and typical consumers spent significantly different ' +
            'proportions of time on seven of the nine build actions. An average across them hides exactly the differences ' +
            'that decide what to fix. Compilation and testing were the two costs everyone shared, at a median third of build ' +
            'time.'
    },
    {
        setup: 'A team keeps rerunning successful jobs before trusting a release.',
        question: 'What are they compensating for?',
        a: 'Slow build feedback',
        b: 'Insufficient test coverage',
        c: 'Silent job failures',
        e: 'Poor build documentation',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'Across 142,387 industrial jobs, 11% of successful ones were rerun and 35% of those reruns came more than a day ' +
            'later. Analysis of 92 public issues produced eleven categories of silent failure, led by artifact operation ' +
            'errors, caching errors and ignored exit codes. The rerun is a workaround for a green result that cannot be ' +
            'trusted.'
    },
    {
        setup: 'You propose skipping builds predicted to be safe to cut compute cost.',
        question: 'What does that trade against?',
        a: 'Nothing measurable',
        b: 'Longer build queues',
        c: 'Missed build failures',
        e: 'Higher storage cost',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Build Optimisation'],
        explanation: 'The two standard ways to cut build volume are grouping commits and skipping builds predicted safe, and each has ' +
            'its own cost: skipping misses failures, grouping raises turn-around time. Evaluated over 79,482 builds from 20 ' +
            'projects, hybrid heuristics recovered most of both, cutting commit turn-around by 96% against skipping while ' +
            'scheduling 26% fewer builds than grouping.'
    },
    {
        setup: 'Your monorepo policy forbids rebasing because the history would be rewritten.',
        question: 'What does that policy miss?',
        a: 'Rebasing is always safe',
        b: 'Merging rewrites too',
        c: 'Rebases can add code',
        e: 'Rebasing is slower',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Rebasing'],
        explanation: 'Studying rebases through the pull request APIs, which is the first data able to see them at all, 34.2% of rebase ' +
            'scenarios that produced no conflict had the developer adding new changes during the rebase. The rewritten ' +
            'history is the known cost. The silent editing is the one no policy names, and it means the history that lands ' +
            'was never reviewed.'
    },
    {
        setup: 'Two teams both refactor heavily on long-lived branches and blame the merge tool.',
        question: 'What share of conflicts involve refactoring?',
        a: 'Under one percent',
        b: 'Around five percent',
        c: 'Around a fifth',
        e: 'Almost all of them',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Refactoring'],
        explanation: 'Refactoring operations were involved in 22% of merge conflicts across nearly 3,000 well-engineered Java ' +
            'repositories, and that figure is a floor because only fifteen refactoring types were studied. Extract method is ' +
            'disproportionately implicated, and conflicts touching refactored code are measurably more complex than those ' +
            'that do not.'
    },
    {
        setup: 'You are asked whether toggles or long-lived branches cost more.',
        question: 'What does the measurement show?',
        a: 'Toggles cost nothing',
        b: 'Branches cost nothing',
        c: 'Each costs differently',
        e: 'Both cost the same',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Feature Flags'],
        explanation: 'Measured across 949 open-source projects in six languages, adopting toggles reduced average merge effort and ' +
            'increased the average total time to fix a defect. The benefit and the cost land on different metrics, which is ' +
            'why the comparison has no single winner. Long-lived branches carry their own bill: roughly one in five merges ' +
            'conflicts and conflicted code is twice as likely to carry a bug.'
    },
    {
        setup: 'A staff engineer argues that a hundred critical success factors proves the field is mature.',
        question: 'What does that count reflect?',
        a: 'A mature practice',
        b: 'A settled consensus',
        c: 'Fragmented literature',
        e: 'Rigorous measurement',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Pull Requests'],
        explanation: 'Nearly a hundred distinct critical success factors exist because dozens of studies each named their own, which ' +
            'is a property of the literature rather than of practice. A grounded theory over fifteen adoptions reached the ' +
            'opposite conclusion from the same ground: collaboration is the core concern. A question keyed to the count must ' +
            'ask what the literature reports, never what a team should do.'
    },
    {
        setup: 'You are asked to justify replacing a quarterly change board with automated gating.',
        question: 'What does the release literature offer?',
        a: 'A direct comparison',
        b: 'A meta-analysis',
        c: 'No such comparison',
        e: 'A negative result',
        mmr: 400,
        tags: ['Release & Change Control', 'Change Governance'],
        explanation: 'Nobody has compared a formal change-approval board against peer review or automated gating. Two differently ' +
            'phrased searches returned requirements-change work and board-automation work, not the test. What exists is ' +
            'adjacent and useful: gating on modelled change risk rather than the calendar landed 42% more change with 52% ' +
            'fewer outages at one large organisation.'
    },
    {
        setup: 'Your review process measures coverage and defects keep escaping anyway.',
        question: 'What carries the relationship?',
        a: 'The review coverage',
        b: 'The reviewer count',
        c: 'Prior defects and size',
        e: 'The review duration',
        mmr: 400,
        tags: ['Release & Change Control', 'Code Review'],
        explanation: 'A replication on a second code base could not reproduce the review-coverage effect as a direct one. Models ' +
            'without any review predictor fit as well or better, and prior defects, module size and authorship carried the ' +
            'relationship. The surviving path runs the other way: changes with no review discussion tend to sit in files that ' +
            'already had many defects.'
    },
    {
        setup: 'You want to know what a developer-specific risk model buys over a team-wide one.',
        question: 'How much better is it?',
        a: 'They perform equally',
        b: 'The team model wins',
        c: 'Per-developer wins clearly',
        e: 'Neither beats random',
        mmr: 400,
        tags: ['Release & Change Control', 'Change Risk'],
        explanation: 'In a year-long study with over 450 developers across more than 60 teams, models fitted per developer improved ' +
            'precision by 87% over a random model while team models improved it by 37%. Different developers and teams hold ' +
            'their own criteria for what makes a change risky. When a change has many related changes, developers also become ' +
            'measurably less reliable at marking it.'
    },
    {
        setup: 'Your board asks for a single figure proving the release process is safe.',
        question: 'What is the honest structural answer?',
        a: 'Change failure rate',
        b: 'Mean time to restore',
        c: 'No single figure',
        e: 'Deployment frequency',
        mmr: 400,
        tags: ['Release & Change Control', 'Metrics'],
        explanation: 'The four commonly cited delivery measures sit among 22 metrics in circulation with no agreed definition, so a ' +
            'single figure is not comparable even between two divisions of one company. Using them as ranked targets also ' +
            'produces gaming alongside genuine improvement. The measures are useful and none of them alone answers the ' +
            'question the board is asking.'
    },
    {
        setup: 'Your rebuild of last year container image produces a different digest.',
        question: 'How usual is that outcome?',
        a: 'Very rare',
        b: 'About half the time',
        c: 'The normal outcome',
        e: 'Impossible to happen',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Reproducibility'],
        explanation: 'Of 2,000 sampled repositories holding a container definition, only 56% produced a buildable image and just 2.7% ' +
            'of those were bitwise reproducible. Fixing infrastructure configuration left 78.7% of buildable definitions ' +
            'still non-reproducible. The dominant causes are developer-controlled: uncleaned caches, logs, documentation and ' +
            'floating versions, not timestamps.'
    },
    {
        setup: 'You audit orchestration scripts with eight public static analysis tools.',
        question: 'How much do they cover?',
        a: 'Nearly every category',
        b: 'About three quarters',
        c: 'Roughly half of them',
        e: 'Almost none of them',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Orchestration'],
        explanation: 'Studying 719 defects across 2,260 orchestration scripts produced fifteen categories, seven of which had not been ' +
            'reported in previously studied systems. Eight publicly available tools detected eight of the fifteen. Precision ' +
            'and recall are highest for defects about data fields, which is where the tooling is strongest and the ' +
            'consequence is mildest.'
    },
    {
        setup: 'A director claims your delivery metrics prove the transformation worked.',
        question: 'What did the case study also find?',
        a: 'Agreement across the board',
        b: 'Numbers that were falsified',
        c: 'Gaming and ranking pressure',
        e: 'No measurable change at all',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'A mixed-methods case study across 1,074 projects in one large financial organisation found the key measures ' +
            'genuinely improved, and found concerns about metric gaming, pressure from ranking systems and inconsistent ' +
            'understanding of the targets arriving with them. Both halves are real, and the second is invisible in the first.'
    },
    {
        setup: 'You are asked whether higher DevOps maturity causes better delivery.',
        question: 'What is contested about it?',
        a: 'The moderating factors',
        b: 'The measurement tools',
        c: 'Maturity as a lever',
        e: 'The outcome definitions',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'The moderators are well corroborated: culture, leadership, regulation level, legacy burden and team scale all ' +
            'shape the effect. What is contested is maturity itself as something to pull. One line of work questions whether ' +
            'maturity models improve organisational performance at all, which is why this claim may not key an answer as ' +
            'though it were settled.'
    },
    {
        setup: 'You want to know how far ahead of research the platform engineering field is.',
        question: 'How far behind is the research?',
        a: 'Research leads practice',
        b: 'They move together',
        c: 'Research lags by years',
        e: 'Practice has stopped',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Platform Engineering'],
        explanation: 'A multivocal review of 88 sources found only 2.3% came from top-tier venues with platform engineering as their ' +
            'primary topic, and that academic engagement trails practitioner communities by two to three years. Practitioners ' +
            'produced the authoritative definitions, frameworks and measurement instruments. The subject is real and the ' +
            'evidence to test it against is not there yet.'
    },
    {
        setup: 'A leader asks which of the reported DevOps benefits are least often claimed.',
        question: 'Which are reported least?',
        a: 'Faster time-to-market',
        b: 'Improved automation levels',
        c: 'Fewer failed changes',
        e: 'Better team collaboration',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'A systematic review of implementation case studies found faster time-to-market and improved synergy and ' +
            'automation reported most often, with reduction in failed changes and in security issues reported far less. The ' +
            'pattern is worth noticing: the benefits companies report most are the ones easiest to feel, and the ones they ' +
            'report least are the ones that require measurement.'
    },
    {
        setup: 'Your organisation targets both faster builds and fewer breakages this year.',
        question: 'What did a third of projects do?',
        a: 'Achieved both measures',
        b: 'Achieved neither measure',
        c: 'Traded one away',
        e: 'Reversed both measures',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'Across 924,616 builds in 588 projects, nearly a third showed one performance measure sacrificed in favour of the ' +
            'other where both could not be had together. Whether a project can improve both at once depends on where its own ' +
            'durations and breakages already sit, so the target is only meaningful relative to the current position.'
    },
    {
        setup: 'You are asked to summarise what build research has actually studied.',
        question: 'What does the field divide into?',
        a: 'Five problem areas',
        b: 'A dozen sub-fields',
        c: 'Duration and failure',
        e: 'One unified problem',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Build Optimisation'],
        explanation: 'A systematic review of 97 studies published between 2006 and 2024 found the field divides into exactly two ' +
            'problems, long build durations and build failures, with recent work adding flaky failures caused by ' +
            'environmental issues rather than by code. It also identifies eight public datasets. This is a claim about ' +
            'coverage of the literature.'
    },
    {
        setup: 'You want to skip builds that are almost certainly safe.',
        question: 'What is the standing trade?',
        a: 'No trade exists',
        b: 'Higher storage cost',
        c: 'Some failures missed',
        e: 'Slower feedback',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Build Optimisation'],
        explanation: 'Build volume is reduced either by grouping commits or by skipping builds predicted safe, and each has its own ' +
            'cost: skipping misses failures, grouping raises turn-around time. Evaluated over 79,482 builds from 20 projects, ' +
            'hybrid heuristics recovered much of both, cutting turn-around by 96% against skipping while scheduling 26% fewer ' +
            'builds than grouping.'
    },
    {
        setup: 'A staff engineer proposes banning refactoring on long-lived branches entirely.',
        question: 'What does the data support?',
        a: 'Refactoring is harmless',
        b: 'Refactoring causes most',
        c: 'A real minority factor',
        e: 'Only renames matter',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Refactoring'],
        explanation: 'Refactoring is involved in 22% of merge conflicts across nearly 3,000 repositories, and conflicts touching ' +
            'refactored code are measurably more complex. That figure is a floor, since only fifteen refactoring types were ' +
            'studied. It is a real factor and it is not most conflicts, so a ban trades a known cost against an unmeasured ' +
            'one.'
    },
    {
        setup: 'Your monorepo adopts a structured merge strategy across all languages.',
        question: 'What should you monitor?',
        a: 'Merge tool runtime',
        b: 'Conflict counts only',
        c: 'Post-merge test failures',
        e: 'Branch counts',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Merge Tooling'],
        explanation: 'Replaying 7,727 merge commits with each project test suite as the oracle, structured merge resolved more ' +
            'conflicts and caused measurably more test failures than line-based merge. The increase is small and real, and it ' +
            'is invisible if you only count conflicts. Combined strategies reached the same resolution rate at significantly ' +
            'lower runtime.'
    },
    {
        setup: 'You are asked whether feature toggles or long branches are the cheaper isolation.',
        question: 'What does measurement support?',
        a: 'Toggles are free',
        b: 'Branches are free',
        c: 'Costs land differently',
        e: 'Costs are identical',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Feature Flags'],
        explanation: 'Across 949 open-source projects in six languages, adopting toggles reduced average merge effort and increased ' +
            'the average total time to fix a defect. Toggle removal also lags addition and a fraction become permanent. Long ' +
            'branches charge in conflicts instead: roughly one in five merges conflicts and conflicted code is about twice as ' +
            'likely to carry a bug.'
    },
    {
        setup: 'A principal engineer cites the hundred critical success factors as proof of rigour.',
        question: 'What does that number show?',
        a: 'A rigorous field',
        b: 'A settled consensus',
        c: 'Many separate studies',
        e: 'A replication crisis',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Pull Requests'],
        explanation: 'Nearly a hundred distinct critical success factors exist because dozens of studies each named their own, which ' +
            'is a property of the literature and not of practice. A grounded theory across fifteen adoptions reached a ' +
            'different conclusion from the same ground: collaboration is the core concern. A question keyed here must ask ' +
            'what the literature reports.'
    },
    {
        setup: 'Your company mandates a two-week code freeze before every quarterly release.',
        question: 'What did the freeze data favour?',
        a: 'A longer freeze',
        b: 'An earlier freeze',
        c: 'Screening by risk',
        e: 'Abandoning the gate',
        mmr: 400,
        tags: ['Release & Change Control', 'Change Governance'],
        explanation: 'Replacing a calendar freeze with a gate on modelled change risk let one large organisation land 42% more change ' +
            'than the prior year while outages fell 52%, gating only 16% of changes. Taking the risk of individual files into ' +
            'account allowed two to two and a half times more change to be unfrozen. The freeze was not what made the release ' +
            'safe.'
    },
    {
        setup: 'You are told review coverage above eighty percent will cut post-release defects.',
        question: 'What does replication show?',
        a: 'The claim holds',
        b: 'The claim inverts',
        c: 'The effect is indirect',
        e: 'The effect is huge',
        mmr: 400,
        tags: ['Release & Change Control', 'Code Review'],
        explanation: 'Review coverage, participation and expertise do associate with post-release defects in the original study. A ' +
            'replication on another code base could not reproduce that as a direct effect: models without review predictors ' +
            'fit as well or better, with prior defects, module size and authorship carrying it. Changes with no review ' +
            'discussion tend to sit in already defect-prone files.'
    },
    {
        setup: 'You are asked whether a shared risk model will work across all your teams.',
        question: 'What did the industrial study find?',
        a: 'One model fits all',
        b: 'Models never work',
        c: 'Criteria vary by team',
        e: 'Only size matters',
        mmr: 400,
        tags: ['Release & Change Control', 'Change Risk'],
        explanation: 'A year-long study with more than 450 developers across more than 60 teams found that different developers and ' +
            'teams hold their own criteria for what makes a change risky. Per-developer models beat a random model by 87% and ' +
            'team models by 37%. When a change has many related changes, developers also become measurably less reliable at ' +
            'marking it.'
    },
    {
        setup: 'A team claims their weekly cadence proves their delivery improved.',
        question: 'What did the integration data show?',
        a: 'Fixes arrived sooner',
        b: 'Nothing changed',
        c: 'Fixes arrived later',
        e: 'Integration stopped',
        mmr: 400,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'Across 72,114 issue reports, a fixed issue took a median 54% longer to reach users after the move to rapid ' +
            'releases, about 57 extra days, and 98% had integration delayed by at least one release. Rapid cycles prioritise ' +
            'what was fixed inside them and leave the backlog. The benefits that survive are stability and user feedback.'
    },
    {
        setup: 'You rebuild an image from a definition that has not changed in a year.',
        question: 'What is the likely result?',
        a: 'An identical image',
        b: 'A failed build',
        c: 'A different image',
        e: 'A smaller image',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Reproducibility'],
        explanation: 'Of 2,000 sampled repositories holding a container definition, only 56% produced a buildable image at all and ' +
            'just 2.7% of those were bitwise reproducible. Fixing infrastructure configuration left 78.7% still ' +
            'non-reproducible, with uncleaned caches, logs, documentation and floating versions dominating rather than ' +
            'timestamps.'
    },
    {
        setup: 'You are asked which infrastructure security policy teams neglect most.',
        question: 'Which is most neglected?',
        a: 'The access policy',
        b: 'The network policy',
        c: 'Encryption at rest',
        e: 'The logging policy',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Scanning 812 open-source projects across the three major cloud providers with two static analysers, access ' +
            'policy emerged as the most widely adopted category and encryption at rest as the most neglected. Two of the ' +
            'providers behaved similarly on which policies are attended. Repository popularity correlated positively with ' +
            'adopting policies at all.'
    },
    {
        setup: 'Your infrastructure smell count keeps rising despite a cleanup rota.',
        question: 'What explains that?',
        a: 'The tool changed',
        b: 'The rota failed',
        c: 'Changes add more',
        e: 'The repository shrank',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Across 21,931 Ansible roles, 31,334 variable smell instances were found in 4,260 of them, trending upward over ' +
            'time, with code changes more often introducing new smells than fixing existing ones. It takes a long time before ' +
            'one is fixed. A cleanup rota that removes smells slower than development adds them produces exactly this curve.'
    },
    {
        setup: 'A director asks whether higher DevOps maturity will improve delivery.',
        question: 'What is the honest answer here?',
        a: 'It reliably will',
        b: 'It reliably will not',
        c: 'The lever is contested',
        e: 'Nobody has studied it',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'The moderators are well corroborated: culture, leadership, regulation level, legacy burden and team scale all ' +
            'shape the effect. What is contested is maturity itself as something to pull, with one line of work questioning ' +
            'whether maturity models improve organisational performance at all. Plenty has been studied; the lever is what ' +
            'remains in dispute.'
    },
    {
        setup: 'You are asked what DevOps adoption reliably improved in a twelve-month study.',
        question: 'What improved measurably?',
        a: 'The source code',
        b: 'Both code and product',
        c: 'What customers received',
        e: 'Neither of them',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Delivery'],
        explanation: 'Following one company for twelve months, delivered product quality improved on customer-reported defects, ' +
            'demands delivered per month and user satisfaction, while bugs, security vulnerabilities, code smells, duplicated ' +
            'code and complexity did not move. The claim holds for what the customer receives and is unsupported for what the ' +
            'repository contains.'
    },
    {
        setup: 'Your platform team proposes measuring success by adoption rate alone.',
        question: 'What does the review recommend?',
        a: 'Adoption rate alone',
        b: 'Delivery metrics alone',
        c: 'Metrics with experience',
        e: 'No measurement at all',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Platform Engineering'],
        explanation: 'A review spanning 88 sources found success in platform engineering is multidimensional and cannot be captured by ' +
            'one measure, and recommends combining delivery metrics with developer experience surveys. It also found no ' +
            'peer-reviewed evidence for scorecards, the mechanism most often sold for exactly this purpose.'
    },
    {
        setup: 'A leader wants one figure to prove the transformation worked.',
        question: 'What did the case study also record?',
        a: 'Complete internal agreement',
        b: 'Deliberately falsified reporting',
        c: 'Gaming and pressure',
        e: 'No improvement anywhere',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'A mixed-methods case study across 1,074 projects in one large financial organisation found the key measures ' +
            'genuinely improved and found concerns about metric gaming, pressure from ranking systems and inconsistent ' +
            'understanding of targets arriving alongside them. Both halves are real, and the second does not appear in the ' +
            'first.'
    },
    {
        setup: 'Your organisation sets a target of both faster builds and fewer breakages.',
        question: 'What did a third of projects show?',
        a: 'Both targets were met',
        b: 'Neither target was met',
        c: 'One was traded away',
        e: 'Both measures reversed',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'Across 924,616 builds in 588 projects, nearly a third showed one performance measure sacrificed in favour of the ' +
            'other where both could not be had. Actions taken to fix breakages increase duration without guaranteeing a ' +
            'passing build, and whether both can improve at once depends on where the project already sits on each.'
    },
    {
        setup: 'You are asked to forecast which pushes will fail before they run.',
        question: 'What carries most of the signal?',
        a: 'The change size',
        b: 'The author record',
        c: 'The build history',
        e: 'The file types',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'In ten of fourteen projects studied, more than half of failed builds followed a previous failure and the fail ' +
            'ratio of the last ten builds was significant everywhere. Prediction models over 56,019 builds put the last build ' +
            'alongside project statistics and changed file types. Size and file types matter and matter less than recent ' +
            'history.'
    },
    {
        setup: 'Your service kills builds at a hard time limit to protect capacity.',
        question: 'What does a killed build leave you?',
        a: 'A failure signal',
        b: 'A partial result',
        c: 'No signal at all',
        e: 'A cached result',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'A timeout consumes the maximum resource the service will give and returns neither pass nor fail. Measured across ' +
            '105,663 builds, timeouts ran a median 19.7 minutes against 3.4 for a resolving build, 64% arrived consecutively, ' +
            'and it then took a median day before anything passed or failed. It is the worst available outcome.'
    },
    {
        setup: 'You propose that every team adopt a shared conflict prediction service.',
        question: 'What should you promise it does?',
        a: 'Finds every conflict',
        b: 'Ranks conflicts by cost',
        c: 'Clears the safe merges',
        e: 'Resolves conflicts',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'A classifier over lightweight version-control features reached an f1 of 0.95 to 0.97 for safe merges against ' +
            '0.57 to 0.68 for conflicting ones across 267,657 scenarios in seven languages. Promising it finds conflicts ' +
            'oversells a weak half. Promising it removes speculative work on merges that need none is what the numbers ' +
            'support.'
    },
    {
        setup: 'Your team adopts structured merging across the monorepo to cut conflicts.',
        question: 'What must you watch alongside conflicts?',
        a: 'The merge runtime',
        b: 'The branch count',
        c: 'Post-merge test failures',
        e: 'The commit sizes',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Merge Tooling'],
        explanation: 'Replaying 7,727 merge commits with each project test suite as the oracle, structured merge resolved more ' +
            'conflicts than line-based merge and caused measurably more test failures. The increase is small and real, and ' +
            'invisible if you only count conflicts. Combined strategies matched the resolution rate at significantly lower ' +
            'runtime.'
    },
    {
        setup: 'You are asked whether rebasing a shared branch is safe if no conflict appears.',
        question: 'What does the rebase data show?',
        a: 'It is entirely safe',
        b: 'It always conflicts',
        c: 'Edits are often added',
        e: 'It loses commits',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Rebasing'],
        explanation: 'Studying rebases through pull request APIs, which is the first data able to see them, 34.2% of rebase scenarios ' +
            'producing no conflict had the developer adding new changes during the rebase. The rewritten history is the known ' +
            'cost. The silent editing means the history that lands was never the history that was reviewed.'
    },
    {
        setup: 'A principal engineer proposes measuring branch health by counting open branches.',
        question: 'What does that count miss?',
        a: 'The names of branches',
        b: 'The counts of commits',
        c: 'How long they live',
        e: 'The authors involved',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Branching'],
        explanation: 'Branch duration correlates positively with whether a merge conflicts, and practitioners name isolation time as ' +
            'the leading factor when asked directly. Across 182,273 merge scenarios the attributes of the incoming branch ' +
            'drove conflict more than the receiving side. Ten branches opened this morning and ten opened last quarter are ' +
            'not the same situation.'
    },
    {
        setup: 'Your release process requires sign-off from three separate groups.',
        question: 'What does the evidence favour instead?',
        a: 'More sign-off groups still',
        b: 'Fewer releases each year',
        c: 'Screening by modelled risk',
        e: 'Removing every gate',
        mmr: 400,
        tags: ['Release & Change Control', 'Change Governance'],
        explanation: 'Replacing a calendar-based freeze with a gate on modelled change risk let one large organisation land 42% more ' +
            'change than the prior year while outages fell 52%, gating only 16% of changes. Taking the risk of individual ' +
            'files into account allowed two to two and a half times more change to proceed. Removing the gate gives up the ' +
            'protection entirely.'
    },
    {
        setup: 'You are asked to defend a review-coverage target to an engineering board.',
        question: 'What must the defence acknowledge?',
        a: 'The effect is causal',
        b: 'The effect is absent',
        c: 'The effect is indirect',
        e: 'The effect is inverted',
        mmr: 400,
        tags: ['Release & Change Control', 'Code Review'],
        explanation: 'Review coverage, participation and expertise associate with post-release defects in the original study, and a ' +
            'replication on another code base could not reproduce that as a direct effect. Models without review predictors ' +
            'fit as well or better, with prior defects, module size and authorship carrying it. Unreviewed changes tend to ' +
            'sit in already defect-prone files.'
    },
    {
        setup: 'Your teams each want their own definition of a risky change.',
        question: 'What did the industrial data support?',
        a: 'One shared definition',
        b: 'No definitions work',
        c: 'Criteria differ by team',
        e: 'Only size matters',
        mmr: 400,
        tags: ['Release & Change Control', 'Change Risk'],
        explanation: 'A year-long study with more than 450 developers across more than 60 teams found different developers and teams ' +
            'hold their own criteria for what makes a change risky. Per-developer models beat a random model by 87% and team ' +
            'models by 37%. Developers also became less reliable at marking a change when it had many related changes.'
    },
    {
        setup: 'You are asked whether shortening the cycle will make the product less secure.',
        question: 'What did that comparison establish?',
        a: 'A clear rise',
        b: 'A clear fall',
        c: 'No measurable rise',
        e: 'An unmeasurable effect',
        mmr: 400,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'Reported vulnerabilities in rapid-release versions were correlated against extended-release versions of the same ' +
            'code base, which removes most causes other than the cycle itself. The rate did not rise, and newly released ' +
            'unfamiliar code took attackers time to exploit. One product, and the authors present it as provocative rather ' +
            'than settled.'
    },
    {
        setup: 'You rebuild a container image and compare its digest with last year.',
        question: 'What share of images match bitwise?',
        a: 'Nearly all of them',
        b: 'About half of them',
        c: 'A few percent',
        e: 'None whatsoever',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Reproducibility'],
        explanation: 'Of 2,000 sampled repositories holding a container definition, only 56% produced a buildable image and just 2.7% ' +
            'of those were bitwise reproducible. Fixing infrastructure configuration left 78.7% of buildable definitions ' +
            'still non-reproducible, with developer-controlled causes dominating: uncleaned caches, logs, documentation and ' +
            'floating versions.'
    },
    {
        setup: 'Your infrastructure repository has doubled in size over two years.',
        question: 'What did size analysis predict?',
        a: 'Worse design density',
        b: 'Better implementation density',
        c: 'Lower design density',
        e: 'No relationship at all',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Across 4,621 repositories and 8.9 million lines, design configuration smell density showed a negative ' +
            'correlation with system size while implementation smell density showed no correlation with size at all. Larger ' +
            'configuration systems are not proportionally worse designed, which is the opposite of the usual assumption about ' +
            'growth.'
    },
    {
        setup: 'You are asked which cloud security policy teams neglect most across providers.',
        question: 'Which policy is most neglected?',
        a: 'The access policy',
        b: 'The network policy',
        c: 'Encryption at rest',
        e: 'The audit logging',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Scanning 812 open-source projects across the three major providers with two static analysers, access policy ' +
            'emerged as the most widely adopted category and encryption at rest as the most neglected. Two providers behaved ' +
            'similarly on which policies are attended. Repository popularity correlated positively with adopting the policies ' +
            'at all.'
    },
    {
        setup: 'Your cleanup rota removes infrastructure smells every sprint and the count still climbs.',
        question: 'What explains the climb?',
        a: 'The detector improved',
        b: 'The rota is failing',
        c: 'Changes add them faster',
        e: 'The repository grew',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Across 21,931 Ansible roles, 31,334 variable smell instances were found in 4,260 of them, trending upward over ' +
            'time, with code changes more often introducing new smells than fixing existing ones, and a long delay before any ' +
            'is fixed. A rota that removes them slower than development adds them produces exactly this curve.'
    },
    {
        setup: 'A board asks for the single number that proves your delivery is healthy.',
        question: 'What is the defensible answer?',
        a: 'Change failure rate',
        b: 'Lead time for change',
        c: 'No single number exists',
        e: 'Deployment frequency',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'The commonly cited delivery measures sit among 22 metrics in circulation with no agreed definition, so no one of ' +
            'them is comparable even between divisions. Using them as ranked targets also produces gaming alongside genuine ' +
            'improvement. Each is useful and none alone answers the question the board is actually asking.'
    },
    {
        setup: 'You are asked what the DevOps maturity literature has actually settled.',
        question: 'What remains in dispute?',
        a: 'The moderating factors',
        b: 'The measurement methods',
        c: 'Maturity as a lever',
        e: 'The outcome definitions',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'The moderators are well corroborated: culture, leadership, regulation level, legacy burden and team scale all ' +
            'shape the effect. What is contested is maturity itself as something to pull, with one line of work questioning ' +
            'whether maturity models improve organisational performance at all. The dispute is about the lever, not the ' +
            'factors.'
    },
    {
        setup: 'Your platform team wants to prove its value with a scorecard product.',
        question: 'What evidence backs scorecards?',
        a: 'Several field studies',
        b: 'One controlled trial',
        c: 'No peer-reviewed evidence',
        e: 'A meta-analysis',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Platform Engineering'],
        explanation: 'Scorecards are the primary governance mechanism inside internal developer platforms and are widely sold. A ' +
            'review spanning 88 academic and industry sources found no peer-reviewed empirical evidence of their ' +
            'effectiveness at all, and named it the most striking gap it identified. That is an absence someone looked for ' +
            'rather than one nobody has examined.'
    },
    {
        setup: 'You are asked how solid the four-metric delivery framing actually is.',
        question: 'What is the honest characterisation?',
        a: 'Fully corroborated throughout',
        b: 'Entirely unfounded throughout',
        c: 'Direction yes, formulation no',
        e: 'Never tested at all',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Delivery'],
        explanation: 'The direction that mature continuous integration and delivery raises deployment frequency, cuts lead time and ' +
            'improves stability is corroborated by industrial measurement and by continuous-deployment studies at scale. The ' +
            'specific four-metric formulation still rests on a source with no citations. The finding and its packaging have ' +
            'different standing.'
    },
    {
        setup: 'Two broken builds have the same fix and one takes ten times as long.',
        question: 'What predicts the difference?',
        a: 'The developer skill',
        b: 'The repository size',
        c: 'The error category',
        e: 'The time of day',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Build Failures'],
        explanation: 'A study of 6,854,271 builds from 3,799 open-source Java projects measured fix time for the ten most common ' +
            'compiler error types and found it varies sharply by type, with fix patterns derived from a hand analysis of 325 ' +
            'broken builds. The category of mistake carries the effort better than who is fixing it.'
    },
    {
        setup: 'You want to model build failures across ten large long-lived projects.',
        question: 'What is the modelling difficulty?',
        a: 'Missing build logs',
        b: 'Too few builds',
        c: 'Class imbalance',
        e: 'Inconsistent runners',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'Across 56,019 builds from ten large projects, passing builds vastly outnumber failing ones, and the ' +
            'multi-objective approach that outperformed machine-learning baselines did so by balancing performance across ' +
            'both classes rather than by finding new features. The influential features are project statistics, the last ' +
            'build and changed file types.'
    },
    {
        setup: 'Your architects propose branch by abstraction for a year-long migration.',
        question: 'What standing does that have?',
        a: 'It is measured as best',
        b: 'It is measured as worst',
        c: 'It is argued, not measured',
        e: 'It is untried',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Branching'],
        explanation: 'Developing on mainline, using feature toggles or branch by abstraction for larger changes, is argued to suit ' +
            'continuous delivery better than branch-by-feature. The corroborating measurement is about branch isolation being ' +
            'costly rather than about mainline specifically. What is supported is the cost of isolation; the remedy is argued ' +
            'from the literature.'
    },
    {
        setup: 'You must decide who to pair on a high-traffic source branch.',
        question: 'What conflict rate does the worst pairing carry?',
        a: 'Under five percent',
        b: 'About ten percent',
        c: 'About a third',
        e: 'Over ninety percent',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Across 66 real-world systems, when a top contributor at project level and an occasional contributor at ' +
            'merge-scenario level both worked on the source branch, the chance of a merge conflict reached 32.31%. A model ' +
            'combining social with technical signals reached 0.92 accuracy with 1.00 recall, which makes the pairing a usable ' +
            'coordination lever.'
    },
    {
        setup: 'A conflict is deferred for three days because the code looks hard.',
        question: 'What is the measured consequence?',
        a: 'Only local delay',
        b: 'Faster resolution later',
        c: 'The team workflow suffers',
        e: 'No consequence at all',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Developers defer responding to a conflict based on how complex they perceive the conflicting code to be, and ' +
            'that deferral affects the workflow of the entire team, established from interviews with ten developers across ' +
            'seven organisations and validated by surveys of 162 and 102 more. The perception, not the code, is what drives ' +
            'the delay.'
    },
    {
        setup: 'Your users complain the product feels less stable after moving to weekly releases.',
        question: 'What did the crash data show?',
        a: 'More post-release bugs',
        b: 'Fewer bugs overall',
        c: 'The same bugs, earlier',
        e: 'No measurable change',
        mmr: 400,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'Comparing crash rates, median uptime and pre- and post-release bug proportions across the transition, users did ' +
            'not meet significantly more bugs and the bugs were fixed faster, but they met them earlier in execution: the ' +
            'program crashed sooner. Increased integration activity and harder bugs propagating to later versions account for ' +
            'part of it.'
    },
    {
        setup: 'Your release testing gets faster and your test suite gets narrower.',
        question: 'What did the studied project lose?',
        a: 'Total test count',
        b: 'Automation coverage',
        c: 'Suite diversity',
        e: 'Test reliability',
        mmr: 400,
        tags: ['Release & Change Control', 'Release Testing'],
        explanation: 'Across 312,502 executions of 1,547 mostly manual system tests, moving to rapid releases narrowed the test scope ' +
            'toward the highest-risk features and regressions and made testing more continuous. The measured costs were ' +
            'reduced test suite diversity, more deadline-oriented testing, and a much harder time sustaining a large testing ' +
            'community.'
    },
    {
        setup: 'A staff engineer cites a seven percent rise in bug reopening as settled.',
        question: 'What is missing from that citation?',
        a: 'The sample size',
        b: 'The project name',
        c: 'The method warning',
        e: 'The date range',
        mmr: 400,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'The measured rise is about 7% across thousands of reports. The authors attach an explicit warning to the ' +
            'software analytics community: three attempts to answer this same question, made with varying degrees of ' +
            'knowledge about the release process, produced contradictory results. Quoting the figure without the caution ' +
            'promises a precision the study disclaims.'
    },
    {
        setup: 'You are asked what actually enables continuous experimentation at scale.',
        question: 'What did the study name?',
        a: 'Statistical training',
        b: 'Larger user bases',
        c: 'Independently deployable services',
        e: 'Faster pipelines',
        mmr: 400,
        tags: ['Release & Change Control', 'Progressive Delivery'],
        explanation: 'From 31 interviews and a 187-response survey, the architectural enabler that mattered was services that can be ' +
            'deployed independently. The same study found many organisations experiment on intuition rather than robust ' +
            'statistics, and that experiments drag extensive monitoring and developer on-call policies along with them.'
    },
    {
        setup: 'You wonder why your infrastructure files change so often.',
        question: 'What are they most coupled to?',
        a: 'The release notes',
        b: 'The documentation',
        c: 'The test files',
        e: 'The build scripts',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Across the version history of 265 OpenStack projects, infrastructure files were large, churned frequently, and ' +
            'were coupled most tightly to the test files of the same project. Testers often have to change an infrastructure ' +
            'specification when they change the test framework, which is the coupling practitioners least expect to find.'
    },
    {
        setup: 'You ask why nobody updates the cloud provider version in your Terraform.',
        question: 'What did the study give as the reason?',
        a: 'It is forbidden',
        b: 'Nobody notices',
        c: 'The review effort',
        e: 'It always breaks',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Across 23,404 commits in 194 open-source Terraform projects, only 1.86% touched a provider dependency and ' +
            'technical lag rose to a monthly average of about nine months by 2025. The review effort is substantial: an ' +
            'update affects a median of seven files across multiple directories, which is what keeps it off the priority ' +
            'list.'
    },
    {
        setup: 'Your team fixes infrastructure smells every sprint and the total keeps growing.',
        question: 'What did the trend analysis find?',
        a: 'Detectors got stricter',
        b: 'Fixes were reverted',
        c: 'Changes add faster',
        e: 'Repositories merged',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Across 21,931 Ansible roles, 31,334 variable smell instances were found in 4,260 of them with an upward trend ' +
            'over time. Code changes more often introduce new smells than fix existing ones, and it takes a long time before ' +
            'one is fixed. A rota removing them slower than development adds them produces exactly this curve.'
    },
    {
        setup: 'You want to act on the developer-experience factors with the best evidence.',
        question: 'What does the review let you distinguish?',
        a: 'Nothing usefully',
        b: 'Only the strong ones',
        c: 'Evidence strength per factor',
        e: 'Only vendor claims',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Developer Experience'],
        explanation: 'A systematic review of 218 papers identified 33 factors and 41 practices across ten themes, and for each factor ' +
            'recorded how its effect was evidenced: merely mentioned, considered in a questionnaire, or substantiated by a ' +
            'more positivist evaluation. That grading is what stops the list being read as if every factor were equally ' +
            'established.'
    },
    {
        setup: 'You read a qualitative study of thirty companies and want to judge its rigour.',
        question: 'What does this one report that most omit?',
        a: 'The interview length',
        b: 'The company names',
        c: 'An inter-coder analysis',
        e: 'The refusal rate',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'The study conducted in-depth semi-structured interviews with stakeholders at 30 multinational software-intensive ' +
            'companies, triangulated with industrial workshops and site observation, and ran an inter-coder agreement ' +
            'analysis to increase reliability and reduce author bias. The authors note that qualitative software engineering ' +
            'work usually does not.'
    },
    {
        setup: 'You are asked how researchers currently measure cognitive load in developers.',
        question: 'What dominates the methods?',
        a: 'Self-report surveys',
        b: 'Task completion times',
        c: 'Combinations of sensors',
        e: 'Manager assessment',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Developer Experience'],
        explanation: 'A mapping study narrowing 4,175 articles to 63 primary studies found 62% applied a combination of sensors, 81% ' +
            'were validation studies, and 83% measured during programming tasks. The precision of machine-learning techniques ' +
            'built on those signals stays low in realistic scenarios, which is the gap that keeps this out of industry use.'
    },
    {
        setup: 'Your leadership wants productivity metrics to identify who is underperforming.',
        question: 'What did leaders actually value them for?',
        a: 'Ranking their teams',
        b: 'Justifying promotions',
        c: 'Finding overlooked people',
        e: 'Setting targets',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'In a multi-case study across nine projects at two organisations active for more than eighteen years, leaders ' +
            'reported positive impressions of code-based metrics and would adopt them, and the value they named was revealing ' +
            'productive developers not yet perceived and probably underestimated. Triangulating metrics with perception was ' +
            'the use case, not ranking.'
    },
    {
        setup: 'A vendor cites platform adoption rates as proof their governance model works.',
        question: 'What does the review say about that mechanism?',
        a: 'It is well evidenced',
        b: 'It is disproven',
        c: 'It has no evidence',
        e: 'It is untested but promising',
        mmr: 400,
        tags: ['Adoption & Delivery Performance', 'Platform Engineering'],
        explanation: 'Scorecards are the primary governance mechanism inside internal developer platforms and are widely sold ' +
            'commercially. A review spanning 88 academic and industry sources found no peer-reviewed empirical evidence of ' +
            'their effectiveness, and named it the most striking gap identified. Untested is not the same as promising, and ' +
            'the review does not offer the second.'
    },
    {
        setup: 'You are asked to fund either faster builds or fewer breakages, not both.',
        question: 'What does the interplay data show?',
        a: 'They always move together',
        b: 'They never interact at all',
        c: 'A third traded one away',
        e: 'Both are quite unmeasurable',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'Across 924,616 builds in 588 projects, nearly a third showed one performance measure sacrificed in favour of the ' +
            'other where both could not be achieved. Actions taken to fix breakages increase duration without guaranteeing a ' +
            'passing build, and whether both can rise together depends on where the project already sits on each.'
    },
    {
        setup: 'Your engineering organisation wants a build reliability programme with one first move.',
        question: 'What does the evidence favour first?',
        a: 'More runner capacity',
        b: 'Stricter review gates',
        c: 'Shortening breakage lifetime',
        e: 'Adding more tests',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'Across 90 projects tracked for two years, build activity, build health and time to fix broken builds each ' +
            'correlated with the number of bug-related issues. Separately, 85% of projects using a build service left at ' +
            'least one broken build unfixed for more than four days. How long a breakage survives is both measurable and ' +
            'unusually neglected.'
    },
    {
        setup: 'You want to reduce compute spend without losing failure signal.',
        question: 'What did the hybrid approach achieve?',
        a: 'No measurable gain',
        b: 'Lower cost, more misses',
        c: 'Lower cost, fewer misses',
        e: 'Higher cost overall',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Build Optimisation'],
        explanation: 'The two standard ways to cut build volume each carry a cost: skipping predicted-safe builds misses failures, and ' +
            'grouping commits raises turn-around time. Evaluated over 79,482 builds from 20 projects, hybrid heuristics cut ' +
            'commit turn-around by 96% against skipping while scheduling 26% fewer builds than grouping.'
    },
    {
        setup: 'A build passes and later evidence shows part of it never ran.',
        question: 'What is the documented name?',
        a: 'A flaky failure',
        b: 'A partial build',
        c: 'A silent failure',
        e: 'A skipped build',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'Silent failures are jobs marked successful that fail to complete all or part of their tasks. Analysis of 92 ' +
            'public issues produced eleven categories, led by artifact operation errors, caching errors and ignored exit ' +
            'codes. Across 142,387 industrial jobs, 11% of successful ones were rerun, which is the behavioural trace of the ' +
            'problem.'
    },
    {
        setup: 'You are asked what the whole build research literature has been about.',
        question: 'What are its two problems?',
        a: 'Cost and security',
        b: 'Duration and failure',
        c: 'Scale and tooling',
        e: 'Testing and packaging',
        mmr: 400,
        tags: ['Integration & Build Pipelines', 'Build Optimisation'],
        explanation: 'A systematic review of 97 studies published between 2006 and 2024 found the field addresses exactly two ' +
            'challenges, long build durations and build failures, with recent work adding flaky failures caused by ' +
            'environmental issues. It also identifies eight publicly available datasets. This is a claim about the literature ' +
            'rather than about practice.'
    },
    {
        setup: 'Your organisation forbids rewriting shared history and permits local rebases.',
        question: 'What still slips through?',
        a: 'Commits that were lost',
        b: 'Commits that were duplicated',
        c: 'Edits made while rebasing',
        e: 'Merge bases that broke',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Rebasing'],
        explanation: 'Studying rebases through the pull request APIs, which is the first data able to observe them, 34.2% of rebase ' +
            'scenarios producing no conflict had the developer adding new changes during the rebase. Shared history is ' +
            'protected by the policy. What is not protected is that the history landing was never the history reviewed.'
    },
    {
        setup: 'You must choose between a structured merge tool and keeping line-based merging.',
        question: 'What is the honest trade?',
        a: 'Structured is strictly better',
        b: 'Line-based is strictly better',
        c: 'Fewer conflicts, more failures',
        e: 'They are identical',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Merge Tooling'],
        explanation: 'Replaying 7,727 merge commits with each project test suite as the oracle, structured merge resolved more ' +
            'conflicts than line-based merge and caused measurably more test failures. The increase is small and real. ' +
            'Combined strategies achieved the same resolution rate at significantly lower runtime, which is why they won the ' +
            'comparison.'
    },
    {
        setup: 'You are asked how to coordinate contributors to reduce conflicts on a busy branch.',
        question: 'Which pairing should you watch?',
        a: 'Two newcomers together',
        b: 'Two maintainers together',
        c: 'A maintainer and newcomer',
        e: 'Any pair at all',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Across 66 real-world systems, top contributors at project level and occasional contributors at merge-scenario ' +
            'level caused more conflicts than other roles, and when both worked the source branch the chance of a conflict ' +
            'reached 32.31%. A model combining social with technical signals reached 0.92 accuracy with 1.00 recall.'
    },
    {
        setup: 'You want a policy that reduces conflict resolution time across the organisation.',
        question: 'What did measurement support?',
        a: 'Fewer branches',
        b: 'More reviewers',
        c: 'Smaller commits',
        e: 'Longer stabilisation',
        mmr: 400,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Across 66 projects and roughly 81,000 merge scenarios, committing in small chunks made resolution measurably ' +
            'faster with everything else held constant. The characteristics of the merge correlate with resolution time more ' +
            'strongly than the characteristics of the conflict, and dependencies between conflicting and non-conflicting code ' +
            'are a main driver.'
    },
    {
        setup: 'Your organisation wants both a faster cadence and fewer escaped defects.',
        question: 'Where should the gating attention go?',
        a: 'The newest code',
        b: 'The largest files',
        c: 'Old high-churn components',
        e: 'The generated code',
        mmr: 400,
        tags: ['Release & Change Control', 'Change Risk'],
        explanation: 'Across more than 14,000 defects from open-source C, C++ and Java systems, defects escaping testing concentrated ' +
            'in older, frequently modified, high-churn components and took longer and more complex fixes. The authors ' +
            'conclude residual defects arise from evolutionary and process dynamics rather than from code structure alone.'
    },
    {
        setup: 'A regulator asks for evidence that your approval process reduces failures.',
        question: 'What can you truthfully offer?',
        a: 'A direct comparison',
        b: 'A meta-analysis',
        c: 'Adjacent gating evidence',
        e: 'A negative finding',
        mmr: 400,
        tags: ['Release & Change Control', 'Change Governance'],
        explanation: 'Nobody has compared a formal change-approval board against peer review or automated gating; two differently ' +
            'phrased searches returned adjacent work instead. What can be offered honestly is the freeze-policy measurement: ' +
            'gating on modelled change risk landed 42% more change with 52% fewer outages at one large organisation.'
    },
    {
        setup: 'Your product is moving from quarterly to weekly releases and leadership expects faster fixes.',
        question: 'What should you set expectations on?',
        a: 'Fixes reaching users sooner',
        b: 'Fewer defects overall',
        c: 'Stability and feedback',
        e: 'Lower support cost',
        mmr: 400,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'Across 72,114 issue reports, a fixed issue took a median 54% longer to reach users after the move, about 57 ' +
            'extra days, because rapid cycles prioritise what was fixed inside them over the backlog. The benefits the data ' +
            'does support are increased stability and faster user feedback, which is what to promise.'
    },
    {
        setup: 'You are asked to guarantee that a container image can be rebuilt identically.',
        question: 'What can you honestly guarantee?',
        a: 'Bitwise reproducibility',
        b: 'A buildable image',
        c: 'Neither, without work',
        e: 'Both, automatically',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Reproducibility'],
        explanation: 'Of 2,000 sampled repositories holding a container definition, only 56% produced a buildable image and just 2.7% ' +
            'of those were bitwise reproducible. After modifying infrastructure configuration, 78.7% of buildable definitions ' +
            'remained non-reproducible. Neither property comes for free, and the dominant causes are developer-controlled.'
    },
    {
        setup: 'Your infrastructure repository has smells and you must justify fixing them.',
        question: 'What did the smell study measure?',
        a: 'Nothing measurable at all',
        b: 'Only concerns about style',
        c: 'More change and defects',
        e: 'Only slower build times',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Across 82 Puppet projects, 74% of infrastructure files were smelly and smelly files were modified 3.8 times more ' +
            'often, carried 3.1 times more churn, and were 3.3 times more defect-prone, persisting 1.65 commits longer before ' +
            'a fix. It is association rather than causation: central files attract both edits and smells.'
    },
    {
        setup: 'You are asked which infrastructure security smell has the longest recorded lifetime.',
        question: 'Which persists longest?',
        a: 'A missing default',
        b: 'An absent integrity check',
        c: 'A hard-coded secret',
        e: 'A suspicious comment',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Hard-coded secrets persisted as long as 98 months with a median of 20 in a study covering 15,232 scripts from ' +
            '293 repositories, which found 1,326 hard-coded passwords among 21,201 security smells. Nothing routinely looks ' +
            'for them, and a credential in a configuration file reads as configuration rather than as code.'
    },
    {
        setup: 'Your orchestration tooling reports a clean scan across two thousand manifests.',
        question: 'What does that leave uncovered?',
        a: 'Nothing at all',
        b: 'Only style issues',
        c: 'Half the defect categories',
        e: 'Only new features',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Orchestration'],
        explanation: 'A study of 719 orchestration configuration defects produced fifteen categories, seven not previously reported in ' +
            'other systems, and eight publicly available tools detected eight of the fifteen. Precision and recall are ' +
            'highest for defects about data fields, which is where the tooling is strongest and the consequence is mildest.'
    },
    {
        setup: 'You are asked why provider dependencies in your infrastructure code are so old.',
        question: 'What did the study find drives it?',
        a: 'A policy forbids it',
        b: 'The tooling breaks',
        c: 'The review effort',
        e: 'Nobody has access',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Across 23,404 commits in 194 open-source Terraform projects, only 1.86% touched a provider dependency and ' +
            'technical lag rose to a monthly average of about nine months by 2025. The review effort is the stated reason: ' +
            'such an update affects a median of seven files across multiple directories, which keeps it permanently below the ' +
            'line.'
    },
    {
        setup: 'Your team fixes infrastructure smells continuously and the total still rises.',
        question: 'What did the trend data show?',
        a: 'Detectors became stricter',
        b: 'Fixes were reverted',
        c: 'Changes introduce them faster',
        e: 'Repositories were merged',
        mmr: 400,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Across 21,931 Ansible roles, 31,334 variable smell instances were found in 4,260 of them, with an upward trend ' +
            'over time. Code changes more often introduce new smells than fix existing ones, and it takes a long time before ' +
            'any one is fixed. Removing them slower than development adds them produces exactly this curve.'
    }
];
exports.default = staffQuestions;
