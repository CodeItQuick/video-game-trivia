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
    }
];
exports.default = rookieQuestions;
