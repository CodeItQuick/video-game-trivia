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
    }
];
exports.default = rookieQuestions;
