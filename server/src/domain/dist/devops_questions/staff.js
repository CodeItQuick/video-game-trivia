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
    }
];
exports.default = staffQuestions;
