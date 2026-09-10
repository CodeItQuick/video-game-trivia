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
    }
];
exports.default = platformQuestions;
