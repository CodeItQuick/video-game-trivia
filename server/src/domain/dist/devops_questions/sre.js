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
    }
];
exports.default = sreQuestions;
