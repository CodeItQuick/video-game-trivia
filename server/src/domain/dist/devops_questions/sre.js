"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sreQuestions = [
    {
        setup: 'A log-shipping sidecar needs the same filesystem and localhost as your app.',
        question: 'What do you reach for?',
        a: 'Two deployments',
        b: 'A shared volume',
        c: 'One pod',
        d: 'A service mesh',
        e: 'A daemon set',
        f: 'A host mount',
        mmr: 200,
        tags: ['Kubernetes', 'Containers'],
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
        d: 'Cron jobs',
        e: 'Init containers',
        f: 'Sidecar containers',
        mmr: 200,
        tags: ['Kubernetes', 'Reliability'],
        explanation: 'A Deployment treats pods as interchangeable, so it gives them generated names and does not tie a pod ' +
            'back to its storage. That is exactly right for stateless replicas and exactly wrong for a database. A ' +
            'StatefulSet exists for the other case: stable identity, stable storage, ordered start and stop.'
    },
    {
        setup: 'Your team asks what a mature build and release pipeline actually buys.',
        question: 'What does the evidence report?',
        a: 'Speed only',
        b: 'Stability only',
        c: 'Both together',
        d: 'Neither reliably',
        e: 'Cost only',
        f: 'Morale only',
        mmr: 200,
        tags: ['CI/CD', 'Delivery'],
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
        d: 'ExternalName',
        e: 'Ingress',
        f: 'Headless',
        mmr: 200,
        tags: ['Kubernetes', 'Network Security'],
        explanation: 'ClusterIP gives the service an internal virtual address reachable from inside the cluster and from ' +
            'nowhere else, which is the default for good reason. NodePort and LoadBalancer both deliberately open a path ' +
            'from outside. A headless service is a different axis entirely: it skips the virtual IP so clients resolve ' +
            'individual pods, and says nothing about who may reach them.'
    },
    {
        setup: 'Every dashboard is green and a customer reports that checkout is failing.',
        question: 'What does that expose?',
        a: 'Broken alerting',
        b: 'Stale dashboards',
        c: 'Unasked questions',
        d: 'Wrong thresholds',
        e: 'Missing logs',
        f: 'Slow scraping',
        mmr: 200,
        tags: ['Observability', 'Reliability'],
        explanation: 'Dashboards show the failures somebody predicted when they built them. A green board means none of ' +
            'those is happening, and says nothing about a mode nobody anticipated. The useful property is being able to ask ' +
            'a question you did not prepare for, which needs high-cardinality data rather than more panels. Adding another ' +
            'dashboard for this specific failure fixes today and not the class.'
    },
    {
        setup: 'A teammate proposes feature toggles everywhere so nothing ever needs a long-lived branch.',
        question: 'What do toggles cost?',
        a: 'Nothing measurable',
        b: 'Integration effort',
        c: 'Longer defect fixes',
        d: 'Build duration',
        e: 'Release frequency',
        f: 'Test coverage',
        mmr: 200,
        tags: ['CI/CD', 'Technical Debt'],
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
        d: 'Integration conflicts',
        e: 'Code coverage',
        f: 'Review latency',
        mmr: 200,
        tags: ['CI/CD', 'Delivery'],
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
        d: 'More namespaces',
        e: 'A second cluster',
        f: 'Manual review',
        mmr: 200,
        tags: ['Kubernetes', 'Infrastructure as Code'],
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
        c: 'Blue-green',
        d: 'Recreate',
        e: 'Feature toggle',
        f: 'Shadow traffic',
        mmr: 200,
        tags: ['Deployment', 'Reliability'],
        explanation: 'Blue-green keeps two complete environments and switches traffic between them, so reverting is one ' +
            'switch rather than a redeploy. Canary limits blast radius during a release and still needs a rollback to ' +
            'undo it. A rolling update replaces instances gradually, so going back means rolling forward again. Seconds is ' +
            'the requirement and only a traffic switch meets it.'
    },
    {
        setup: 'Traffic triples every weekday morning and your pods saturate.',
        question: 'What should you configure?',
        a: 'Bigger nodes',
        b: 'Fixed replicas',
        c: 'Metric-driven scaling',
        d: 'Longer timeouts',
        e: 'More namespaces',
        f: 'Larger queues',
        mmr: 200,
        tags: ['Kubernetes', 'Scalability'],
        explanation: 'Scaling replica count against an observed metric handles a predictable daily peak without paying for ' +
            'peak capacity all night. Bigger nodes solve it by permanently overprovisioning, which works and costs more. A ' +
            'longer timeout makes saturation less visible without making it less real, and is the answer that turns a ' +
            'capacity problem into a latency problem nobody is watching.'
    }
];
exports.default = sreQuestions;
