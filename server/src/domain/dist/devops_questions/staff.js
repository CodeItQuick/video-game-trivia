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
    }
];
exports.default = staffQuestions;
