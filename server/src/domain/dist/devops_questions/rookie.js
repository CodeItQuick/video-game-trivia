"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const rookieQuestions = [
    {
        setup: 'Your team merges code that nobody built or tested until release day.',
        question: 'What does a pipeline change?',
        a: 'Release frequency',
        b: 'Test coverage',
        c: 'Feedback timing',
        e: 'Branch policy',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Fundamentals'],
        explanation: 'Every change gets built and tested as it lands rather than in one batch at the end, so a break shows ' +
            'up at the merge that caused it instead of on release day among a hundred other changes. Nothing about a ' +
            'pipeline writes tests for you or forces more releases. It moves the moment you find out, and finding out ' +
            'earlier is what makes the fix cheap.'
    },
    {
        setup: 'A colleague describes a container as a lightweight virtual machine.',
        question: 'What does a container actually package?',
        a: 'An operating system',
        b: 'A whole machine',
        c: 'An application bundle',
        e: 'A hypervisor',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Containers'],
        explanation: 'A container is an isolated runtime holding an application together with the libraries and files it ' +
            'needs, so it behaves the same wherever it runs. What it does not carry is its own operating system: it uses ' +
            'the host kernel. That is the whole difference from a virtual machine, and it is why the "lightweight VM" ' +
            'shorthand misleads people about both cost and isolation.'
    },
    {
        setup: 'It works in staging but not production, and both were set up by hand.',
        question: 'What would infrastructure as code prevent?',
        a: 'Application bugs',
        b: 'Network outages',
        c: 'Environment drift',
        e: 'Failed tests',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Two environments built by hand diverge, because nobody records the small decisions and nobody ' +
            'repeats them identically. Defining both in committed files means they come from the same source and can be ' +
            'rebuilt from it. It does not stop a configuration being wrong; it stops the two from being wrong differently, ' +
            'which is the failure this scenario describes.'
    },
    {
        setup: 'Your pipeline runs every test and then stops, waiting for someone to click deploy.',
        question: 'Which practice is that?',
        a: 'Continuous integration',
        b: 'Continuous deployment',
        c: 'Continuous delivery',
        e: 'Blue-green release',
        mmr: 100,
        tags: ['Release & Change Control', 'Fundamentals'],
        explanation: 'Continuous delivery means every change is proven releasable and a human decides when it goes. ' +
            'Continuous deployment removes that click and ships automatically, which is the closest wrong answer and one ' +
            'approval away. Continuous integration is earlier still: it is about merging and verifying frequently, and ' +
            'says nothing about whether the result reaches production.'
    },
    {
        setup: 'A colleague uses the words region and availability zone interchangeably.',
        question: 'What does a region contain?',
        a: 'One data centre',
        b: 'One server rack',
        c: 'Several zones',
        e: 'Several providers',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Cloud'],
        explanation: 'A region is a geographic area holding several availability zones, and a zone is an isolated ' +
            'grouping of data centres within it. The distinction is the whole point: zones inside one region are meant to ' +
            'fail independently, which is what makes spreading across them worth doing. Treating the two words as ' +
            'synonyms is how a deployment ends up with no redundancy while looking like it has some.'
    },
    {
        setup: 'A manager says the team is more productive because it now deploys twice a day.',
        question: 'What does that measure?',
        a: 'Team productivity',
        b: 'Software quality',
        c: 'Release cadence',
        e: 'Code output',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Delivery'],
        explanation: 'Seven years of release data from one large mobile product found that deployment frequency by itself changed ' +
            'neither developer productivity nor software quality. What improved was the release automation that a faster ' +
            'cadence forces, and that automation is what reduced the workload. Frequency is the forcing function and not ' +
            'the benefit, so counting deploys tells you how often you ship and nothing about whether the work got better.'
    },
    {
        setup: 'You are asked what the file at the root of the repository named Dockerfile does.',
        question: 'What is in that file?',
        a: 'A running container',
        b: 'A built image',
        c: 'A build recipe',
        e: 'A deployment plan',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Containers'],
        explanation: 'It is a text file of instructions that builds an image, one layer per step. Three things get ' +
            'confused here and are worth separating: the Dockerfile is the recipe, the image is what building it produces, ' +
            'and the container is a running instance of that image. A dependency list is part of what the recipe installs, ' +
            'not the recipe itself.'
    },
    {
        setup: 'You run three instances of your service, all in one availability zone.',
        question: 'What risk does that leave?',
        a: 'Slower responses',
        b: 'Higher cost',
        c: 'Correlated failure',
        e: 'Uneven load',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Cloud'],
        explanation: 'Three instances protect against one instance failing and not against the thing they have in common. ' +
            'A zone losing power or network takes all three down together, because they share a failure domain. Counting ' +
            'replicas tells you nothing on its own; what matters is how many independent ways they can fail, and here the ' +
            'answer is one.'
    },
    {
        setup: 'A teammate asks why the pipeline is wired to the repository at all.',
        question: 'What does version control provide?',
        a: 'Test execution',
        b: 'Build hardware',
        c: 'Canonical state',
        e: 'Access control',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Version Control'],
        explanation: 'The repository holds the definitive state of the code, and a commit to it is what triggers a run and ' +
            'what that run builds. Everything downstream is derived from it and reproducible from it. The pipeline ' +
            'executes tests and gates releases, but it takes its input and its trigger from version control, which is why ' +
            'the wiring exists.'
    },
    {
        setup: 'A container starts in under a second and the virtual machine beside it takes a minute.',
        question: 'Why does the container start faster?',
        a: 'Smaller disk image',
        b: 'Faster network',
        c: 'Shared host kernel',
        e: 'Better compression',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Containers'],
        explanation: 'The virtual machine boots its own kernel and operating system before anything of yours runs. The ' +
            'container reuses the host kernel and starts a process, so there is no boot to wait for. Image size and ' +
            'caching affect how long a pull takes and are a different measurement; the startup gap is the operating system ' +
            'that is not there.'
    },
    {
        setup: 'Your team has a build service wired up and merges to main about once a fortnight.',
        question: 'What is still missing?',
        a: 'A faster runner',
        b: 'More test coverage',
        c: 'Frequent integration',
        e: 'A second pipeline',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'Across 1,270 projects using a build service, 60% committed infrequently enough that merging stayed hard. The ' +
            'service was running and the practice was not. Integration is the part that has to happen often for anything else ' +
            'to help: a faster runner and more coverage both make a fortnightly merge slightly less painful without changing ' +
            'how much has piled up inside it.'
    },
    {
        setup: 'A build fails and the log ends with a message about an undefined symbol.',
        question: 'What kind of failure is that?',
        a: 'A flaky test',
        b: 'A timeout',
        c: 'A compiler error',
        e: 'A network fault',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Build Failures'],
        explanation: 'Compiler errors are among the most frequent causes of broken builds, measured across 6.8 million builds in 3,799 ' +
            'projects. An undefined symbol is the compiler refusing the code, which is deterministic: it will fail the same ' +
            'way every time. A flaky test and a network fault both pass on a retry, and a timeout reports no error at all.'
    },
    {
        setup: 'You can send one change of eight hundred lines or four changes of two hundred.',
        question: 'Which is likelier to pass?',
        a: 'The single change',
        b: 'They are equal',
        c: 'The four changes',
        e: 'Neither will pass',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Change Size'],
        explanation: 'Across 101,149 pull requests, smaller ones were measurably more likely to pass the build, and most failures ' +
            'needed only a small fix. Splitting the work does not make the code better; it makes each verdict smaller and ' +
            'easier to act on. Notably the same study found no correlation between a developer experience of the project and ' +
            'whether their build passed.'
    },
    {
        setup: 'Your branch has been open for three weeks and main has moved a long way since.',
        question: 'What rises with that time?',
        a: 'Test coverage',
        b: 'Review quality',
        c: 'Conflict chance',
        e: 'Build speed',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Branching'],
        explanation: 'Across 182,273 merge scenarios, the duration a branch stays isolated correlates positively with whether the ' +
            'merge conflicts, and so does the overlap of developers between branches. Practitioners name isolation time as ' +
            'the leading cause when asked directly. Nothing about waiting improves the review or the coverage; what ' +
            'accumulates is divergence.'
    },
    {
        setup: 'You hit a conflict where two people changed the same method.',
        question: 'How is that usually resolved?',
        a: 'By rewriting both',
        b: 'By reverting both',
        c: 'By taking one side',
        e: 'By automatic merge',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'In a study of 779 method-level conflicts across ten projects, 99% were resolved by adopting one method directly. ' +
            'Concurrent edits to the same position caused 44% of them and deleting a method caused 48%. The resolution is ' +
            'nearly always simpler than the tooling assumes, which is why most automated help targets a case developers ' +
            'rarely need.'
    },
    {
        setup: 'You rename a method across forty files on a branch that is a month old.',
        question: 'What does that raise?',
        a: 'Merge speed',
        b: 'Review speed',
        c: 'Conflict complexity',
        e: 'Build duration',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Refactoring'],
        explanation: 'Refactoring is involved in 22% of merge conflicts across nearly 3,000 Java repositories, and extract method is ' +
            'among the types most likely to be implicated. Conflicts that involve refactored code are measurably more complex ' +
            'than those without. The 22% is a floor, because only fifteen refactoring types were studied.'
    },
    {
        setup: 'You wonder why some pull requests are accepted and others are not.',
        question: 'What matters most?',
        a: 'The change size',
        b: 'The time of day',
        c: 'Who integrates it',
        e: 'The number of tests',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Pull Requests'],
        explanation: 'Across 3,347,937 pull requests with 95 measured features, the single most important factor was whether the ' +
            'person integrating the request was also the person who submitted it. Size matters and matters less. The ' +
            'influence of a factor also shifts as a project matures: how hot the touched area is counts early and stops ' +
            'counting later.'
    },
    {
        setup: 'Nobody on your team knows a conflict is coming until somebody tries to merge.',
        question: 'What describes that?',
        a: 'Proactive monitoring',
        b: 'Continuous merging',
        c: 'Reactive monitoring',
        e: 'Automated detection',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Interviews with ten developers and surveys of another 264 found that monitoring for conflicts is reactive almost ' +
            'everywhere: developers discover a conflict when they attempt the merge. They then defer the resolution based on ' +
            'how complex the conflicting code looks, and that deferral affects the whole team. Tools that detect conflicts ' +
            'early exist and this is still the common practice.'
    },
    {
        setup: 'Your product moves from a release every six weeks to one every week.',
        question: 'What did users actually meet?',
        a: 'Far more bugs',
        b: 'Far fewer bugs',
        c: 'The same bugs sooner',
        e: 'No bugs at all',
        mmr: 100,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'Comparing crash rates, uptime and post-release bug proportions across the transition in one large browser, users ' +
            'did not meet significantly more post-release bugs and the bugs were fixed faster. What changed is when they met ' +
            'them: the program crashed earlier in a session. The defect rate held and the first impression got worse.'
    },
    {
        setup: 'Your pipeline could deploy automatically and a person still clicks the button.',
        question: 'What usually stops the automation?',
        a: 'Missing automation',
        b: 'Slow test runs',
        c: 'A business decision',
        e: 'Server capacity',
        mmr: 100,
        tags: ['Release & Change Control', 'Deployment'],
        explanation: 'Interviews with 21 practitioners and a survey of 98 identified eleven factors that hold organisations at ' +
            'continuous delivery rather than continuous deployment. Deployment being a business decision is among the leading ' +
            'ones, alongside missing automated acceptance tests and a bureaucratic deployment process. Two of the five ' +
            'leading factors are organisational, which is why buying more pipeline does not close the gap.'
    },
    {
        setup: 'You want a rough sense of how risky a change is before anyone has reviewed it.',
        question: 'What can you look at?',
        a: 'The author mood',
        b: 'The ticket priority',
        c: 'How far it spreads',
        e: 'The review length',
        mmr: 100,
        tags: ['Release & Change Control', 'Change Risk'],
        explanation: 'Change risk is predictable from properties of the change itself: lines added and deleted, how far the change is ' +
            'diffused across files, modules and subsystems, and the experience of its author. Diffusion and experience carry ' +
            'the most weight. All of it is available before review starts, which is the point: it tells you where to spend ' +
            'the review.'
    },
    {
        setup: 'A fix is promoted straight to the release branch, skipping the usual stabilisation.',
        question: 'What rises with its size?',
        a: 'Its usefulness',
        b: 'Its review depth',
        c: 'Its regression risk',
        e: 'Its test coverage',
        mmr: 100,
        tags: ['Release & Change Control', 'Rollback'],
        explanation: 'Patches promoted directly to a stabilisation channel introduce regressions, and the regressions correlate with ' +
            'patch size. Between a quarter and a third of them were preventable: they were reproducible and sat in widely ' +
            'used features. Most such promotions are requested for a wrong behaviour or a crash, so the urgency is real and ' +
            'the size is what decides the cost.'
    },
    {
        setup: 'A colleague writes a container file that installs the latest version of everything.',
        question: 'What have they skipped?',
        a: 'A health check',
        b: 'A build cache',
        c: 'Version pinning',
        e: 'A base image',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Containers'],
        explanation: 'Missing version pinning is the single largest source of container definition quality issues, at 28.6% across ' +
            'more than 70,000 files. It is also why a third of a representative sample would not build at all: the versions ' +
            'the author had are gone. A health check and a cache change how the image behaves and not whether it can be ' +
            'rebuilt.'
    },
    {
        setup: 'A manager asks for one number that captures how productive a developer is.',
        question: 'What does productivity research offer?',
        a: 'Lines per day',
        b: 'Commits per week',
        c: 'No single number',
        e: 'Points completed',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'Every framework that has survived contact with practice is multidimensional, and the reason is that a single ' +
            'quantitative indicator misses most of what the work is. Lines and commits are both measurable and both weakly ' +
            'related to what a team leader recognises as productivity. The honest answer to the request is that the number ' +
            'being asked for does not exist.'
    },
    {
        setup: 'Your team asks what continuous delivery practices are actually associated with.',
        question: 'What do delivery studies report?',
        a: 'Slower releases',
        b: 'More failed changes',
        c: 'Fewer failed changes',
        e: 'No measured effect',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Delivery'],
        explanation: 'Continuous delivery practices are associated with a lower change failure rate and better delivery performance, ' +
            'corroborated across industrial measurement and large-scale continuous deployment studies. The association holds ' +
            'at the level of delivery outcomes and not uniformly: the benefits are reported as overstated where domain and ' +
            'contract complexity make some of them infeasible.'
    },
    {
        setup: 'A review asks which benefits companies most often report after adopting DevOps.',
        question: 'Which are reported most often?',
        a: 'Fewer security issues',
        b: 'Fewer failed changes',
        c: 'Faster time-to-market',
        e: 'Lower cloud spend',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'A systematic review of implementation case studies found faster time-to-market and improved synergy and ' +
            'automation reported most often, while reduction in failed changes and in security issues were reported far less. ' +
            'This is a claim about what companies say they got, not a measurement of what they got, and the gap between those ' +
            'two is the interesting part.'
    },
    {
        setup: 'A survey asks developers what most helps them get work done.',
        question: 'What comes out on top?',
        a: 'More meetings',
        b: 'Larger tasks',
        c: 'Fewer interruptions',
        e: 'Broader ownership',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Developer Experience'],
        explanation: 'A review of 218 papers identified fewer interruptions, available resources and expertise matched to the ' +
            'allocated task as the factors with the strongest positive influence. Code complexity, heterogeneous task ' +
            'contexts and ignoring standards harm both experience and output. The evidence behind each factor varies from ' +
            'merely mentioned to properly evaluated, and the review records which.'
    },
    {
        setup: 'Leadership starts ranking teams publicly on their delivery metrics.',
        question: 'What appears alongside the improvement?',
        a: 'Nothing else',
        b: 'Slower delivery',
        c: 'Metric gaming',
        e: 'Fewer deployments',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'A case study across 1,074 projects in one large financial organisation found the metrics genuinely improved, and ' +
            'found concerns about gaming, pressure from ranking, and inconsistent understanding of the targets arriving with ' +
            'them. Both halves are real. The finding is not that measurement fails but that using it as a ranking changes ' +
            'behaviour in ways the number does not show.'
    },
    {
        setup: 'Your build has been red since Tuesday and it is now Friday.',
        question: 'How usual is that delay?',
        a: 'Almost unheard of',
        b: 'A rare lapse',
        c: 'The common case',
        e: 'Physically impossible',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'Across 1,270 projects using a build service, 85% had at least one broken build left unfixed for more than four ' +
            'days. The smallest projects, under a thousand lines, took the longest to fix one, which is the opposite of what ' +
            'size would predict. A red build for three days is ordinary, and that is the problem rather than the reassurance.'
    },
    {
        setup: 'Someone suggests the pipeline should compile before it runs any tests.',
        question: 'What share of build time is that?',
        a: 'A tenth',
        b: 'Around a third',
        c: 'Nearly all',
        e: 'None worth measuring',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'Compilation and testing together take a median third of build time, and they are the only two of nine build ' +
            'actions where heavy users and ordinary users spend a similar proportion. Everything else, from dependency ' +
            'retrieval to artifact upload, varies sharply between them. The shared cost is the one worth optimising first.'
    },
    {
        setup: 'You add a caching step and the build gets slower on the first run.',
        question: 'What have you traded?',
        a: 'Correctness for speed',
        b: 'Nothing at all',
        c: 'One run for many',
        e: 'Storage for tests',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'Caching content that does not change often is among the configurations most associated with faster builds, and ' +
            'about 40% of studied projects either do not use it or misuse it. The first run pays to populate the cache and ' +
            'every run after it collects. A cache does not change what the build checks, which is why correctness is not the ' +
            'thing being traded.'
    },
    {
        setup: 'Your pipeline retries a failing step three times before giving up.',
        question: 'What does that guarantee?',
        a: 'A passing build',
        b: 'A real diagnosis',
        c: 'A longer build',
        e: 'Fewer flaky tests',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'Across 924,616 builds, actions taken to fix a breakage, including retrying and waiting, reliably increase ' +
            'duration without guaranteeing a passing build. The retry is a bet that the failure was transient. It costs the ' +
            'wait whether or not the bet pays, and it diagnoses nothing either way.'
    },
    {
        setup: 'Two developers work on files that never touch and merge with no conflict.',
        question: 'What can still break?',
        a: 'Nothing at all',
        b: 'The version control',
        c: 'The build or tests',
        e: 'Their branch history',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Conflicts that break the build or fail a test rather than overlapping textually are a documented category, and ' +
            'the available tools mainly address the textual kind. Two changes can be individually correct, touch no common ' +
            'line, and still be inconsistent together. A clean merge means no overlapping text, and nothing more than that.'
    },
    {
        setup: 'You are told to keep pull requests small to speed up review.',
        question: 'What else does it buy?',
        a: 'Fewer reviewers needed',
        b: 'Higher test coverage',
        c: 'A likelier pass',
        e: 'Longer lived branches',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Change Size'],
        explanation: 'Across 101,149 pull requests, smaller ones were measurably more likely to pass the build, and most failures ' +
            'needed only a small change to fix. Splitting the work does not raise coverage or reduce the reviewers needed. ' +
            'What it changes is how much is riding on each verdict.'
    },
    {
        setup: 'A teammate keeps a feature branch open for two months to avoid disrupting main.',
        question: 'What are they accumulating?',
        a: 'Better change isolation',
        b: 'A cleaner history',
        c: 'Merge conflict risk',
        e: 'Faster code reviews',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Branching'],
        explanation: 'Roughly one in five merges conflicts and conflicted code is about twice as likely to carry a bug, rising sharply ' +
            'when the resolution is manual. Practitioners name branch isolation time as the leading factor when asked ' +
            'directly, and measured branch duration correlates positively with conflict. The isolation is real and it is what ' +
            'is being paid for.'
    },
    {
        setup: 'Your team debates whether to deploy on Fridays.',
        question: 'What predicts a failure better?',
        a: 'The day of week',
        b: 'The time of day',
        c: 'The change itself',
        e: 'The team size',
        mmr: 100,
        tags: ['Release & Change Control', 'Change Risk'],
        explanation: 'The risk that a change causes a failure is predictable from the change: lines added and deleted, how far it ' +
            'spreads across files and subsystems, and the experience of its author. Those were established on telephone ' +
            'switch software and replicated across eleven projects. The calendar carries far less than the argument about it ' +
            'suggests.'
    },
    {
        setup: 'A release goes out and a fix for it has to wait for the next scheduled release.',
        question: 'What does the wait add?',
        a: 'Better testing',
        b: 'Lower risk',
        c: 'Integration delay',
        e: 'More reviewers',
        mmr: 100,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'Across 72,114 issue reports, 98% of fixed issues had their integration delayed by at least one release. The ' +
            'delay is not the fixing; it is the waiting between fixed and delivered. Measuring only how fast a team fixes ' +
            'things misses the part of the journey where most of the calendar time goes.'
    },
    {
        setup: 'You are asked what continuous deployment removes compared with continuous delivery.',
        question: 'What does it remove?',
        a: 'The test suite',
        b: 'The staging step',
        c: 'The human approval',
        e: 'The rollback plan',
        mmr: 100,
        tags: ['Release & Change Control', 'Deployment'],
        explanation: 'Continuous delivery means every change is proven releasable and a person decides when it ships. Continuous ' +
            'deployment removes that decision and ships automatically. The tests, the staging and the rollback plan all ' +
            'survive the change; the approval is the thing that goes, and it is why the barriers to adopting it are mostly ' +
            'organisational.'
    },
    {
        setup: 'A change is approved by three people and still causes an outage.',
        question: 'What does review coverage measure?',
        a: 'Defects prevented',
        b: 'Change safety',
        c: 'Review participation',
        e: 'Code correctness',
        mmr: 100,
        tags: ['Release & Change Control', 'Code Review'],
        explanation: 'Review coverage counts the proportion of changes that were reviewed. It associates with post-release defects and ' +
            'a replication could not reproduce that as a direct effect: models without any review predictor fit as well, with ' +
            'prior defects, module size and authorship carrying the relationship. Coverage measures how much review happened, ' +
            'not what it caught.'
    },
    {
        setup: 'A colleague says the container image is the same one that ran last year.',
        question: 'What makes that unlikely?',
        a: 'An expired registry',
        b: 'A deleted tag',
        c: 'Unpinned dependencies',
        e: 'A changed host',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Reproducibility'],
        explanation: 'Missing version pinning is the largest single source of container definition quality issues, at 28.6% of them. ' +
            'An unpinned install resolves to whatever is current when the build runs, so rebuilding a year later produces a ' +
            'different image from the same file. The tag can be identical and the contents are not.'
    },
    {
        setup: 'You find a password written directly into a provisioning script.',
        question: 'How often does that occur?',
        a: 'A rare oversight',
        b: 'Never seen in practice',
        c: 'Thousands of instances',
        e: 'Only in test code',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Scanning 15,232 infrastructure scripts found 21,201 security smells including 1,326 hard-coded passwords, and a ' +
            'replication across two other languages found 7,849 more in 50,323 scripts. A hard-coded secret persisted as long ' +
            'as 98 months, with a median of 20. Development teams accepted 148 of 212 reported instances as needing a fix.'
    },
    {
        setup: 'Two servers built from the same script behave differently a year later.',
        question: 'What is the name for that?',
        a: 'A build failure',
        b: 'A version conflict',
        c: 'Configuration drift',
        e: 'A rollback error',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Configuration'],
        explanation: 'Drift is the divergence between the state a definition describes and the state a machine is actually in. It ' +
            'accumulates through changes made outside the definition, which the tooling then cannot see. Writing the ' +
            'infrastructure down does not by itself prevent this, which is why detecting and reconciling drift is a separate ' +
            'job from provisioning.'
    },
    {
        setup: 'A leader asks whether the team is doing well because deployments are up.',
        question: 'What has that measured?',
        a: 'Team performance',
        b: 'Software quality',
        c: 'Deployment count',
        e: 'Customer value',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'Seven years of data from one large mobile product found that deployment frequency by itself affected neither ' +
            'developer productivity nor software quality. Frequency forces release automation, and the automation is what ' +
            'reduced the workload. The count is a real measurement of exactly one thing: how often the team ships.'
    },
    {
        setup: 'Your organisation buys a full toolchain and the delivery does not improve.',
        question: 'What has it not bought?',
        a: 'Enough licences',
        b: 'Faster hardware',
        c: 'The collaboration',
        e: 'More pipelines',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'A grounded theory built from fifteen successful adoptions provides evidence that collaboration is the core ' +
            'concern, stated by its authors as contrasting with an existing wisdom that automation and tooling can be enough. ' +
            'Tooling is the part that can be purchased, which is exactly why it gets mistaken for the whole of the change.'
    },
    {
        setup: 'You are asked which barrier to adoption the research names most consistently.',
        question: 'What blocks it most?',
        a: 'Hardware budget',
        b: 'Vendor lock-in',
        c: 'Organisational culture',
        e: 'Network latency',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'Organisational culture heads a list that recurs across a decade and five countries, alongside technical ' +
            'infrastructure gaps, skill gaps, regulatory requirements and resource constraints. The boundary matters: this is ' +
            'what practitioners report blocking them, and no study ranks the barriers by measured effect on delivery.'
    },
    {
        setup: 'A team ships weekly and calls itself high-performing on that basis.',
        question: 'What has not been shown?',
        a: 'The release cadence',
        b: 'The automation level',
        c: 'The quality outcome',
        e: 'The team size',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Delivery'],
        explanation: 'Continuous delivery practices are associated with a lower change failure rate, and the association is reported ' +
            'as overstated where domain and contract complexity make some benefits infeasible. Cadence is observable ' +
            'directly. Whether the changes are failing less often is a separate measurement, and it is the one the claim ' +
            'needs.'
    },
    {
        setup: 'A teammate says the pipeline will catch any mistake before it reaches users.',
        question: 'What does a pipeline actually change?',
        a: 'The mistakes made',
        b: 'The quality of code',
        c: 'When you find out',
        e: 'The release schedule',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Fundamentals'],
        explanation: 'A pipeline builds and tests every change as it lands rather than in one batch later, so a break shows up at the ' +
            'merge that caused it. It writes no tests and prevents no mistakes. What moves is the moment you learn, and ' +
            'learning earlier is what makes the fix cheap. Nothing about it guarantees a mistake is caught at all.'
    },
    {
        setup: 'Your build server is busy every weekday morning and idle at night.',
        question: 'What does that pattern do to build times?',
        a: 'Nothing measurable',
        b: 'Shortens them',
        c: 'Lengthens them',
        e: 'Randomises them',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'Across 104,442 builds in 67 projects, triggering a build on a weekday or in daytime related directly to a longer ' +
            'duration. That is queueing rather than anything about the code: the same change costs more wall-clock time when ' +
            'everyone else is also building. It is one of several factors that sit outside the repository entirely.'
    },
    {
        setup: 'A junior asks why the team bothers connecting the pipeline to version control.',
        question: 'What does version control give the build?',
        a: 'Faster compilation times',
        b: 'Better test coverage',
        c: 'A known starting point',
        e: 'Fully automatic deployment',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Fundamentals'],
        explanation: 'The pipeline needs to know exactly which state of the code it is building, and version control is what names ' +
            'that state. Without it a build is of whatever happened to be on disk. It does not compile faster or test more; ' +
            'it makes the result attributable to a specific change, which is the whole basis of finding what broke.'
    },
    {
        setup: 'Your team argues about whether a failed build should block the merge.',
        question: 'What does blocking preserve?',
        a: 'Autonomy for developers',
        b: 'Throughput of reviews',
        c: 'A working main branch',
        e: 'Coverage of the tests',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'The value of integrating often comes from main staying in a state everyone can build on. Letting a failed build ' +
            'merge means the next person inherits someone else broken state, and in ten of fourteen projects studied more ' +
            'than half of failed builds already follow a previous failure. Blocking is what stops that chain from starting.'
    },
    {
        setup: 'Two teammates edit different functions in the same file and merge.',
        question: 'Will version control report a conflict?',
        a: 'Always',
        b: 'Never',
        c: 'Usually not',
        e: 'Only on rename',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Line-based merging conflicts when the same lines are touched, not when the same file is. Two edits in different ' +
            'parts of one file usually merge cleanly. That is also the limitation: a clean textual merge says nothing about ' +
            'whether the two changes work together, which is why build and test conflicts are a separate category.'
    },
    {
        setup: 'You are told to merge main into your branch every morning.',
        question: 'What is that habit buying you?',
        a: 'A cleaner history',
        b: 'Faster reviews',
        c: 'Smaller divergence',
        e: 'Fewer commits',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Branching'],
        explanation: 'Branch isolation time correlates positively with whether a merge conflicts, and practitioners name it as the ' +
            'leading factor when asked directly. Merging daily keeps the gap between your branch and main small, so any ' +
            'conflict is found while it is still one day wide. The history gets busier, not cleaner, which is the trade.'
    },
    {
        setup: 'A colleague wraps an unfinished feature in a flag and merges it to main.',
        question: 'What have they avoided?',
        a: 'Writing the tests',
        b: 'A code review',
        c: 'A long-lived branch',
        e: 'A release decision',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Feature Flags'],
        explanation: 'The flag lets incomplete work sit on main without being reachable, which removes the reason to keep a branch ' +
            'open for weeks. Across 949 projects, adopting toggles measurably reduced average merge effort. It removes ' +
            'neither the review nor the tests, and the release decision is still there; it has just moved to a runtime ' +
            'switch.'
    },
    {
        setup: 'Your pull request sits for a week and main changes underneath it.',
        question: 'What is happening to your change?',
        a: 'It is getting safer',
        b: 'It is getting smaller',
        c: 'It is drifting apart',
        e: 'It is being tested',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Pull Requests'],
        explanation: 'Every commit to main that your branch does not have widens the gap the eventual merge has to close. Measured ' +
            'across 182,273 merge scenarios, the duration a branch stays isolated and the overlap of developers between ' +
            'branches both correlate with conflict. Waiting adds risk to a change that is otherwise unchanged.'
    },
    {
        setup: 'Your team ships to production only after a manual sign-off meeting.',
        question: 'Which practice does that describe?',
        a: 'Continuous integration',
        b: 'Continuous deployment',
        c: 'Continuous delivery',
        e: 'Trunk-based development',
        mmr: 100,
        tags: ['Release & Change Control', 'Fundamentals'],
        explanation: 'Continuous delivery means every change is proven releasable and a person decides when it ships. Continuous ' +
            'deployment removes that decision. Continuous integration is earlier still and says nothing about production. The ' +
            'sign-off meeting is the deciding step, so this is delivery, and the barriers to removing it are usually ' +
            'organisational rather than technical.'
    },
    {
        setup: 'A release causes an outage and someone asks who approved it.',
        question: 'What does that question fail to find?',
        a: 'The approver name',
        b: 'The release time',
        c: 'What made it risky',
        e: 'The rollback path',
        mmr: 100,
        tags: ['Release & Change Control', 'Change Governance'],
        explanation: 'Approval identifies who signed, not what made the change dangerous. Change risk is predictable from the change ' +
            'itself: its size, how far it spreads across files and subsystems, and its author experience. Screening on those ' +
            'measures let one large organisation land 42% more change with 52% fewer outages than a calendar-based freeze.'
    },
    {
        setup: 'You are asked what a rollback actually restores.',
        question: 'What does a rollback bring back?',
        a: 'The lost data',
        b: 'The user session',
        c: 'The previous code',
        e: 'The original timeline',
        mmr: 100,
        tags: ['Release & Change Control', 'Rollback'],
        explanation: 'A rollback returns the running system to the previous version of the code. It does not undo anything that ' +
            'version already did: writes that landed stay landed, and anything downstream that consumed them has consumed ' +
            'them. That asymmetry is why database changes and code changes are usually released on different schedules.'
    },
    {
        setup: 'A container image on your laptop works and the same tag fails in production.',
        question: 'What is the likeliest difference?',
        a: 'The image contents',
        b: 'The container runtime',
        c: 'What is outside it',
        e: 'The image size',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Containers'],
        explanation: 'A container carries its application and libraries, so the same tag holds the same contents wherever it runs. ' +
            'What differs is everything it talks to: configuration, secrets, networking and the services around it. In a ' +
            'study of 546 real misconfigurations, between 21.7% and 57.3% involved configuration outside the system being ' +
            'examined.'
    },
    {
        setup: 'You are asked what a container shares with the machine running it.',
        question: 'What does it use from the host?',
        a: 'The application code',
        b: 'Its own libraries',
        c: 'The operating system kernel',
        e: 'Its own filesystem',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Containers'],
        explanation: 'A container packages an application with the libraries and files it needs and uses the host kernel rather than ' +
            'carrying its own operating system. That is the whole difference from a virtual machine, and it is why a ' +
            'container starts in under a second. It is also why the lightweight virtual machine shorthand misleads about ' +
            'isolation.'
    },
    {
        setup: 'Someone commits a provisioning script that hard-codes a database password.',
        question: 'What is the measured lifetime of that?',
        a: 'Hours',
        b: 'A few days',
        c: 'Many months',
        e: 'Permanent by design',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Hard-coded secrets in infrastructure scripts persisted as long as 98 months in one study, with a median of 20. ' +
            'Scanning 15,232 scripts found 1,326 of them, and a replication across two more languages found 7,849 more. They ' +
            'are not caught quickly because nothing routinely looks, and the file reads like configuration rather than code.'
    },
    {
        setup: 'A manager reports that the team closed more tickets this sprint than last.',
        question: 'What has that counted?',
        a: 'The team productivity',
        b: 'The delivered value',
        c: 'Ticket throughput',
        e: 'The code quality',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'Ticket counts measure how many items moved, which depends on how items are sized as much as on what was done. ' +
            'Every productivity framework that has survived contact with practice is multidimensional, and single ' +
            'quantitative indicators are the thing they were built to replace. Throughput is real and it is not the same as ' +
            'value.'
    },
    {
        setup: 'You are asked what most often stalls a DevOps rollout once the tools are bought.',
        question: 'What stalls it most often?',
        a: 'An insufficient budget',
        b: 'The slow hardware',
        c: 'The existing culture',
        e: 'Poor vendor support',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'Organisational culture heads a list that recurs across a decade and five countries, alongside infrastructure ' +
            'gaps, skill gaps, regulatory requirements and resource constraints. A grounded theory across fifteen adoptions ' +
            'puts collaboration at the core, explicitly against a wisdom that tooling can be enough. The tools are the part ' +
            'that can be purchased.'
    },
    {
        setup: 'A team adopts DevOps and their customers report fewer defects.',
        question: 'What has not been shown to improve?',
        a: 'The customer satisfaction',
        b: 'The delivery frequency',
        c: 'The source code',
        e: 'The defect reports',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Delivery'],
        explanation: 'Following one company for twelve months, delivered product quality improved on customer-reported defects, ' +
            'demands delivered per month and satisfaction, while bugs, security vulnerabilities, code smells, duplicated code ' +
            'and complexity in the repository did not move. The claim holds for what the customer receives and not for what ' +
            'the code base contains.'
    },
    {
        setup: 'Two teams report the same deployment frequency and one is clearly struggling.',
        question: 'What does the shared number miss?',
        a: 'The team sizes',
        b: 'The tooling used',
        c: 'Everything else',
        e: 'The release times',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'Deployment frequency counts one thing. Seven years of data from one large mobile product found it did not by ' +
            'itself affect developer productivity or software quality. It also sits among 22 delivery metrics with no agreed ' +
            'definition, so two teams reporting it are often not measuring the same event. The number is real and thin.'
    },
    {
        setup: 'A build fails with a missing import and someone calls it a flaky test.',
        question: 'Why is that description wrong?',
        a: 'Tests never fail',
        b: 'Imports are optional',
        c: 'The result is deterministic',
        e: 'Builds are always flaky',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Build Failures'],
        explanation: 'A compiler error fails the same way every time on the same input, so it is the opposite of flaky. Compiler ' +
            'errors are among the most frequent causes of broken builds across 6.8 million builds in 3,799 projects, and the ' +
            'effort to fix one varies sharply by error type rather than being uniform. Calling it flaky invites the one ' +
            'response that cannot help: a retry.'
    },
    {
        setup: 'Your team asks what a well-run build and release pipeline is associated with.',
        question: 'What do the measurements report?',
        a: 'Slower releases',
        b: 'More failed changes',
        c: 'Shorter lead time',
        e: 'Unchanged stability',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Delivery'],
        explanation: 'Mature continuous integration and delivery is associated with more frequent deployment, shorter lead time for ' +
            'changes and better stability through a lower change failure rate. The direction is corroborated by industrial ' +
            'measurement and by continuous-deployment studies at scale. The specific four-metric formulation of it still ' +
            'rests on a much weaker source, which is worth knowing.'
    },
    {
        setup: 'The build breaks and you spend the afternoon proving it was not your change.',
        question: 'What is the typical cost of that?',
        a: 'A few minutes',
        b: 'About an hour',
        c: 'About half a day',
        e: 'A full week',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Build Failures'],
        explanation: 'Across 77,354 build failures in seven projects, developers spent a median of four hours establishing whether a ' +
            'failure had anything to do with their own push. A fifth of the failures they judged unrelated were unrelated ' +
            'test failures. The cost is not the fix; it is the attribution, and it lands on whoever pushed most recently.'
    },
    {
        setup: 'Your team debates keeping features on long branches or behind flags on main.',
        question: 'What does the evidence prefer?',
        a: 'Long-lived branches',
        b: 'Neither approach',
        c: 'Developing on mainline',
        e: 'Branch per developer',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Branching'],
        explanation: 'Developing on mainline, using toggles or branch by abstraction for larger changes, is argued to suit continuous ' +
            'delivery better than branch-by-feature. The corroborating measurement is about the cost of branch isolation ' +
            'rather than about mainline itself, so what is well supported is that long isolation is expensive, and that ' +
            'mainline is the best answer to it is argued rather than measured.'
    },
    {
        setup: 'Two people changed the same method and you must resolve the conflict.',
        question: 'What do most resolutions do?',
        a: 'Combine both edits',
        b: 'Revert the whole file',
        c: 'Adopt one method',
        e: 'Ask for a rewrite',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Across 779 method-level conflicts in ten Java projects, 99% were resolved by adopting one method directly. ' +
            'Concurrent edits to the same position caused 44% and deleting a method caused 48%. The resolutions are simpler ' +
            'than the tooling assumes, which is why most automated assistance targets a case that rarely arises.'
    },
    {
        setup: 'A flag was added for a launch two years ago and is still in the code.',
        question: 'What does the removal data show?',
        a: 'All are removed',
        b: 'None are removed',
        c: 'Removal lags addition',
        e: 'Removal is instant',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Feature Flags'],
        explanation: 'Toggle removal consistently lags addition. In one corpus 75% are removed within 49 weeks and a fraction never ' +
            'are, and in two large projects removal trailed additions by 35% and 13%. Toggle usage patterns also measurably ' +
            'raise code complexity, so an unremoved flag charges rent on every path it still guards.'
    },
    {
        setup: 'You are asked roughly how often a merge in a busy project conflicts.',
        question: 'What is the measured rate?',
        a: 'Almost never',
        b: 'About one in twenty',
        c: 'About one in five',
        e: 'Almost every merge',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Merge Conflicts'],
        explanation: 'Roughly one in five merges conflicts, with a 10% to 20% rate measured across 2,731 projects. The code involved ' +
            'is about twice as likely to carry a bug, rising sharply when the resolution is manual. Practitioners name branch ' +
            'isolation duration and communication as the leading factors when asked directly.'
    },
    {
        setup: 'Your product shortens its release cycle and support asks what to expect.',
        question: 'What changes for the user?',
        a: 'Many more bugs',
        b: 'Many fewer bugs',
        c: 'The same bugs, sooner',
        e: 'No visible change',
        mmr: 100,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'Comparing crash rates, uptime and post-release bug proportions across one browser transition, users did not meet ' +
            'significantly more post-release bugs and the bugs were fixed faster. What changed is when they met them: the ' +
            'program crashed earlier in a session. Increased integration activity and harder bugs propagating to later ' +
            'versions account for part of it.'
    },
    {
        setup: 'You want a rough risk score for a change with no history to look at.',
        question: 'What can you compute immediately?',
        a: 'The author intent',
        b: 'The business value',
        c: 'Its size and spread',
        e: 'The review verdict',
        mmr: 100,
        tags: ['Release & Change Control', 'Change Risk'],
        explanation: 'The risk that a change causes a failure is predictable from the change itself: lines added and deleted, its ' +
            'diffusion across files, modules and subsystems, and the experience of its author. Diffusion and experience carry ' +
            'the most weight. All of it is computable the moment the change exists, which is what makes it useful for aiming ' +
            'review.'
    },
    {
        setup: 'You are asked whether reviewing more of the code base is associated with fewer defects.',
        question: 'What did the original study find?',
        a: 'No association',
        b: 'An inverse association',
        c: 'A significant association',
        e: 'An unmeasurable effect',
        mmr: 100,
        tags: ['Release & Change Control', 'Code Review'],
        explanation: 'Across the Qt, VTK and ITK projects, code review coverage, participation and reviewer expertise each shared a ' +
            'significant association with post-release defects. That is the original finding and it is bounded hard: a later ' +
            'replication on a different code base could not reproduce it as a direct effect, which is a separate claim in ' +
            'this ledger.'
    },
    {
        setup: 'You run a smell detector across your provisioning repository for the first time.',
        question: 'What proportion of files will it flag?',
        a: 'Under a tenth',
        b: 'About a quarter',
        c: 'About three quarters',
        e: 'Effectively none',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Across 82 Puppet projects, 74% of infrastructure files were smelly and 52% of those carried two or more smells. ' +
            'Smelly files were modified 3.8 times more often, carried 3.1 times more churn, and were 3.3 times more ' +
            'defect-prone. The association is real and it is not causation: a central file is edited constantly and ' +
            'accumulates smells for the same reason.'
    },
    {
        setup: 'A production outage is traced back to a single wrong setting.',
        question: 'What share of misconfigurations are that?',
        a: 'Under a tenth',
        b: 'About a third',
        c: 'Most of them',
        e: 'Almost none',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Configuration'],
        explanation: 'Across 546 real misconfigurations from a commercial storage system and four widely used open-source systems, ' +
            'between 70.0% and 85.5% were mistakes in setting a parameter. Between 38.1% and 53.7% of those violated a format ' +
            'or rule clearly enough that an automatic checker could have caught them before anything shipped.'
    },
    {
        setup: 'You find an access key committed in a provisioning file from last year.',
        question: 'How long do those typically survive?',
        a: 'Only hours',
        b: 'A few weeks',
        c: 'Many months',
        e: 'Caught immediately',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Hard-coded secrets in infrastructure scripts persisted as long as 98 months, with a median of 20, in a study ' +
            'covering 15,232 scripts from 293 repositories. That study found 1,326 hard-coded passwords among 21,201 security ' +
            'smells. Nothing routinely looks for them, and the file reads like configuration rather than like code.'
    },
    {
        setup: 'Someone tidies the package cache out of a container definition.',
        question: 'What does that reliably shrink?',
        a: 'The build time',
        b: 'The startup time',
        c: 'The image size',
        e: 'The memory use',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Containers'],
        explanation: 'Repairing 16,145 smells across 11,313 container definitions removed an average of 48.06 MB per image, about 4.6% ' +
            'of it, and up to 89% in specific cases. Package-manager smells are the most impactful and among the easiest to ' +
            'fix. 26 of 34 offered fixes were merged by maintainers, contributing a 3.46 GB saving.'
    },
    {
        setup: 'A manager asks what continuous delivery practice is associated with.',
        question: 'What do the studies support?',
        a: 'Slower delivery',
        b: 'Higher failure rates',
        c: 'Lower failure rates',
        e: 'No association at all',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Delivery'],
        explanation: 'Continuous delivery practices are associated with a lower change failure rate and better delivery performance, ' +
            'corroborated across several industrial studies. The association holds at the level of delivery outcomes and not ' +
            'uniformly: the benefits are reported as overstated where domain and contract complexity make some of them ' +
            'infeasible in a given setting.'
    },
    {
        setup: 'You read a review of what companies say DevOps gave them.',
        question: 'Which benefit tops the list?',
        a: 'Fewer security issues',
        b: 'Fewer failed changes',
        c: 'Faster time-to-market',
        e: 'Lower operating cost',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'A systematic review of implementation case studies found faster time-to-market and improved synergy and ' +
            'automation reported most often, while reduction in failed changes and in security issues were reported far less. ' +
            'This measures what companies report rather than what they achieved, and the gap between those is the interesting ' +
            'part.'
    },
    {
        setup: 'Your deployment count doubles and the team argues about what improved.',
        question: 'What did the long study find improved?',
        a: 'Developer productivity',
        b: 'Software quality',
        c: 'Release automation',
        e: 'Nothing at all',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Delivery'],
        explanation: 'Seven years of data from one large mobile product found deployment frequency by itself affected neither ' +
            'developer productivity nor software quality. What improved was the release and deployment automation that a ' +
            'faster cadence forces, and that automation is what reduced developer workload. The frequency is the forcing ' +
            'function, not the benefit.'
    },
    {
        setup: 'You want a metric your team leads will actually recognise as productivity.',
        question: 'Which kind agreed with them more?',
        a: 'Commit-based metrics',
        b: 'Neither kind agreed',
        c: 'Code-based metrics',
        e: 'Both agreed equally',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Metrics'],
        explanation: 'In a multi-case study covering nine projects at two organisations active for more than eighteen years, ' +
            'code-based metrics correlated more closely with leaders own rankings than commit-based ones, and leaders ' +
            'reported they would adopt them. What they valued was surfacing productive developers the organisation had ' +
            'underestimated, not replacing their own judgement.'
    },
    {
        setup: 'Your team wants the build to fail fast on the cheapest check first.',
        question: 'What does ordering buy?',
        a: 'Fewer total failures',
        b: 'Better coverage',
        c: 'Earlier feedback',
        e: 'Smaller artifacts',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Build Time'],
        explanation: 'Ordering cheap checks first does not change what the build verifies or how often it fails. It changes when the ' +
            'answer arrives, and the value of integrating often is entirely about that timing. Compilation and testing take a ' +
            'median third of build time across 22.2 million builds, so what runs before them decides how long a doomed build ' +
            'survives.'
    },
    {
        setup: 'A build breaks and three people push more changes before anyone looks.',
        question: 'What does that make harder?',
        a: 'Running the tests',
        b: 'Reading the log',
        c: 'Finding the cause',
        e: 'Merging the branch',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'Once several changes land on top of a broken build, the failure could belong to any of them. In ten of fourteen ' +
            'projects studied, more than half of failed builds followed a previous failure, so this is the common shape ' +
            'rather than an unusual one. The cost is attribution, which is what the whole practice of integrating often ' +
            'exists to protect.'
    },
    {
        setup: 'You are asked what a pipeline cannot do for you.',
        question: 'Which is beyond its reach?',
        a: 'Run the tests',
        b: 'Build the artifact',
        c: 'Write the tests',
        e: 'Report the result',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Fundamentals'],
        explanation: 'A pipeline runs what it is given. It builds, it tests, it reports, and it does none of the thinking about what ' +
            'should be tested. Every measured benefit of continuous integration is downstream of that: the tooling changes ' +
            'when you find out, and it does not change what the code deserves to be checked for.'
    },
    {
        setup: 'Your build is green and the deployment still fails in production.',
        question: 'What was the build not checking?',
        a: 'The code compiles',
        b: 'The tests pass',
        c: 'The target environment',
        e: 'The artifact builds',
        mmr: 100,
        tags: ['Integration & Build Pipelines', 'Build Reliability'],
        explanation: 'A build verifies the artifact, not the place it lands. Between 21.7% and 57.3% of real misconfigurations involve ' +
            'configuration outside the system being examined, sometimes on entirely different hosts. A green build is a ' +
            'statement about the code, and the environment is a separate system with its own failures.'
    },
    {
        setup: 'Your branch is three weeks old and you are told to rebase before merging.',
        question: 'What does rebasing not remove?',
        a: 'The merge commit',
        b: 'The divergence',
        c: 'The conflicting edits',
        e: 'The branch history',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Rebasing'],
        explanation: 'A rebase replays your commits onto the current tip, which removes the merge commit and closes the structural ' +
            'gap. The conflicting edits are still conflicting: they are resolved during the rebase rather than after it. And ' +
            'in 34.2% of rebases producing no conflict at all, developers added new changes during the replay.'
    },
    {
        setup: 'You are asked what makes a merge conflict likely.',
        question: 'Which factor is measured?',
        a: 'The file type',
        b: 'The author seniority',
        c: 'The branch duration',
        e: 'The commit message',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Branching'],
        explanation: 'Across 182,273 merge scenarios in eight languages, branch duration correlates positively with conflict, as does ' +
            'the overlap of developers between the two branches. Practitioners independently name isolation time as the ' +
            'leading factor. Seven indicators developers proposed were separately tested and none of them predicted anything.'
    },
    {
        setup: 'A colleague adds a flag so an unfinished feature can merge safely.',
        question: 'What debt has that created?',
        a: 'A larger artifact',
        b: 'A slower build',
        c: 'A flag to remove',
        e: 'A longer review',
        mmr: 100,
        tags: ['Branching, Merging & Feature Flags', 'Feature Flags'],
        explanation: 'The flag has to come out, and removal reliably lags addition: 75% are removed within 49 weeks in one corpus and ' +
            'a fraction never are, with removal trailing additions by 35% and 13% in two large projects. Toggle usage ' +
            'patterns also measurably raise code complexity, so the debt is paid in every path the flag still guards.'
    },
    {
        setup: 'Your team ships weekly and wants to know what the users notice.',
        question: 'What did the crash data report?',
        a: 'Far more crashes',
        b: 'Far fewer crashes',
        c: 'Crashes arriving sooner',
        e: 'No crashes at all',
        mmr: 100,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'Comparing crash rates, median uptime and post-release bug proportions across one browser transition, users did ' +
            'not experience significantly more post-release bugs and bugs were fixed faster. What changed is that they hit ' +
            'those bugs earlier during execution. The rate held and the first impression worsened.'
    },
    {
        setup: 'You need to release a fix and the next train is a week away.',
        question: 'What does waiting actually cost?',
        a: 'The test coverage',
        b: 'The review depth',
        c: 'Time to the user',
        e: 'The code quality',
        mmr: 100,
        tags: ['Release & Change Control', 'Release Cadence'],
        explanation: 'The gap between fixed and delivered is integration delay, and it is where most of the calendar goes: 98% of ' +
            'fixed issues in one large project had integration delayed by at least one release. Nothing about waiting ' +
            'improves the fix. Measuring how quickly a team fixes things misses this leg entirely.'
    },
    {
        setup: 'A change is small, touches one file, and is written by the module owner.',
        question: 'What does the risk model say?',
        a: 'It is high risk',
        b: 'Risk is unmeasurable',
        c: 'It is lower risk',
        e: 'Risk needs a review',
        mmr: 100,
        tags: ['Release & Change Control', 'Change Risk'],
        explanation: 'Change risk is predicted from the change itself: lines added and deleted, how far it spreads across files, ' +
            'modules and subsystems, and the experience of its author. A small, undiffused change from an experienced author ' +
            'scores low on all three. The model is not a verdict on correctness; it is where to spend limited review.'
    },
    {
        setup: 'You are asked what a change advisory board is meant to reduce.',
        question: 'What is it aimed at?',
        a: 'The deployment cost',
        b: 'The review effort',
        c: 'Change failure rate',
        e: 'The build duration',
        mmr: 100,
        tags: ['Release & Change Control', 'Change Governance'],
        explanation: 'The stated purpose is fewer failed changes. Whether a board achieves that against peer review or automated ' +
            'gating has not been tested: two differently phrased searches returned adjacent work rather than the comparison. ' +
            'What is measured is that gating on modelled risk rather than the calendar landed 42% more change with 52% fewer ' +
            'outages.'
    },
    {
        setup: 'A colleague says two identical container tags must hold identical software.',
        question: 'What makes that unreliable?',
        a: 'A tag is unique',
        b: 'A registry verifies',
        c: 'A tag can move',
        e: 'Tags are immutable',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Reproducibility'],
        explanation: 'A tag is a label that can be repointed, so the same name resolves to different contents over time. Missing ' +
            'version pinning is the largest single source of container definition quality issues at 28.6%, and use of moving ' +
            'tags is separately recorded as a problematic pattern, including images lagging behind the version their tag ' +
            'implies.'
    },
    {
        setup: 'Your provisioning script works today and fails on a fresh machine tomorrow.',
        question: 'What is the likeliest cause?',
        a: 'A corrupted disk',
        b: 'A network outage',
        c: 'An unpinned dependency',
        e: 'A permissions bug',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Reproducibility'],
        explanation: 'An unpinned install resolves to whatever is current when it runs, so a fresh machine gets a different version ' +
            'from the one that worked. Of 2,000 repositories holding a container definition, only 56% produced a buildable ' +
            'image, and floating versions are among the dominant developer-controlled causes of non-reproducibility.'
    },
    {
        setup: 'You are asked what infrastructure as code is meant to make repeatable.',
        question: 'What does it make repeatable?',
        a: 'The application logic',
        b: 'The test results',
        c: 'The environment build',
        e: 'The release schedule',
        mmr: 100,
        tags: ['Environments & Reproducibility', 'Infrastructure as Code'],
        explanation: 'Defining infrastructure in committed files means two environments come from the same source and can be rebuilt ' +
            'from it. It does not stop a setting being wrong; it stops two environments being wrong differently. It also does ' +
            'not eliminate drift, because changes made outside the definition are invisible to the tool that owns it.'
    },
    {
        setup: 'A leader asks what DevOps adoption is most consistently reported to improve.',
        question: 'What tops the reported list?',
        a: 'Security posture',
        b: 'Failed change rate',
        c: 'Time to market',
        e: 'Infrastructure cost',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'A systematic review of implementation case studies found faster time-to-market and improved synergy and ' +
            'automation reported most often, with reduction in failed changes and in security issues reported far less. It ' +
            'measures what organisations say they got rather than what they measured, which is the boundary a question here ' +
            'must carry.'
    },
    {
        setup: 'Your organisation counts deployments as a measure of team health.',
        question: 'What did seven years of data show?',
        a: 'Frequency drives quality',
        b: 'Frequency drives output',
        c: 'Frequency drives automation',
        e: 'Frequency drives nothing',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Delivery'],
        explanation: 'Across seven years of release data from one large mobile product, deployment frequency by itself affected ' +
            'neither developer productivity nor software quality. The authors argue that raising the frequency forces ' +
            'improved release and deployment automation, and that the automation is what reduced developer workload. ' +
            'Frequency is the forcing function.'
    },
    {
        setup: 'A survey asks developers what would most improve their week.',
        question: 'What did that review rank first?',
        a: 'Larger budgets',
        b: 'Newer hardware',
        c: 'Fewer interruptions',
        e: 'Shorter meetings',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Developer Experience'],
        explanation: 'A systematic review of 218 papers identified available resources, expertise matched to the allocated task, and ' +
            'fewer interruptions as the factors with the strongest positive influence on productivity. The evidence behind ' +
            'each varies from merely mentioned to properly evaluated, and the review records which, so the list is not ' +
            'uniformly established.'
    },
    {
        setup: 'You are asked to name the DevOps capability the literature agrees on.',
        question: 'Which one converges across studies?',
        a: 'The toolchain breadth',
        b: 'The automation depth',
        c: 'Collaboration and communication',
        e: 'The release cadence',
        mmr: 100,
        tags: ['Adoption & Delivery Performance', 'Adoption'],
        explanation: 'Collaboration and communication converges from three directions: named the top capability, named the top ' +
            'critical challenge when it is missing, and appearing as the first grouping of critical success factors. Nearly a ' +
            'hundred distinct success factors exist because studies each name their own, so convergence rather than count is ' +
            'what carries the weight.'
    }
];
exports.default = rookieQuestions;
