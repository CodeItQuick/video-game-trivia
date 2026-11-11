"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorQuestions = [
    {
        setup: 'Agents built backends to a fixed API while structural rules, such as an ORM (object-relational mapping), were added.',
        question: 'What happened to quality as the rules accumulated?',
        a: 'It improved',
        b: 'It held steady',
        c: 'It declined',
        e: 'It varied randomly',
        mmr: 300,
        tags: ['Whole-App Generation', 'Structural Constraints'],
        explanation: 'Assertion pass rates fell by 27.28 points on average from the baseline to fully specified tasks, ' +
            'a pattern the authors call constraint decay. Data-layer defects, such as wrong queries and ORM ' +
            'violations, were the leading cause. Production structure is exactly what an unread vibe-coded backend ' +
            'is most likely to get wrong.'
    },
    {
        setup: 'A benchmark compared two vibe coding jobs: extending a stable reference codebase, and building the same app from zero.',
        question: 'Which job did models handle better?',
        a: 'Building from zero',
        b: 'Neither, equally hard',
        c: 'Extending stable code',
        e: 'Depends on language',
        mmr: 300,
        tags: ['Whole-App Generation', 'Starting Point'],
        explanation: 'Feature extension on a stable reference codebase was easier than zero-to-one creation. The same ' +
            'study found that extending a model\'s own earlier code made most models worse. A sound base helps; a ' +
            'base the model generated unchecked does not.'
    },
    {
        setup: 'A 2025 benchmark gave agents feature requests in plain language only, with no code hints, inside real repositories.',
        question: 'What was the best success rate?',
        a: 'About 90 percent',
        b: 'About 70 percent',
        c: 'About 30 percent',
        e: 'About 5 percent',
        mmr: 300,
        tags: ['Whole-App Generation', 'Feature Requests'],
        explanation: 'The best pairing of agent framework and model succeeded on 29.94 percent of tasks, with tests ' +
            'checking both the new feature and that nothing else broke. A feature request in plain words, the ' +
            'normal vibe coding input, is a hard specification for current agents.'
    },
    {
        setup: 'Researchers modeled what made participants abandon ChatGPT during a complex web development task.',
        question: 'What most increased the chance of giving up?',
        a: 'Slow responses',
        b: 'Long sessions',
        c: 'Unhelpful responses',
        e: 'Too many features',
        mmr: 300,
        tags: ['Iteration & Repair', 'Dead Ends'],
        explanation: 'Unhelpful responses raised the likelihood of abandonment by a factor of 11, and 17 of 26 ' +
            'participants gave up. Each additional prompt lowered the probability by 17 percent, so persistence ' +
            'helped only when the answers were improving.'
    },
    {
        setup: 'A clinician built an app with AI. Users rated its usability at 92 of 100, and all 78 automated test cases passed.',
        question: 'What did an independent review then find?',
        a: 'Nothing to fix',
        b: 'Only style issues',
        c: 'Wrong results',
        e: 'Slow database',
        mmr: 300,
        tags: ['Checking Unread Code', 'Independent Review'],
        explanation: 'Reviewers corrected 17 of the 78 expected results, found mislabelled instruments, an analytics ' +
            'tag that broke the app\'s privacy claim, and text too small and low in contrast for accessibility. ' +
            'Happy users and passing tests did not establish that the app was correct.'
    },
    {
        setup: 'A person with no coding experience built a 3D driving simulator by prompting Cursor, an AI code editor.',
        question: 'What did debugging the simulator turn out to need?',
        a: 'Only better prompts',
        b: 'Faster model',
        c: 'Programming concepts',
        e: 'Nothing extra',
        mmr: 300,
        tags: ['Iteration & Repair', 'Debugging'],
        explanation: 'Iterative prompting improved the simulator, but the generated code was sometimes logically ' +
            'flawed and debugging demanded a foundational understanding of programming. Studies of recorded ' +
            'sessions report the same: fixing by prompting alone is a roll of the dice, and debugging pulls the ' +
            'builder back toward the code.'
    },
    {
        setup: 'A grounded-theory study analyzed recorded vibe coding sessions and opinion videos.',
        question: 'How did vibe coders treat the generated code?',
        a: 'Never inspected',
        b: 'Always reviewed',
        c: 'Mixed practice',
        e: 'Always rewritten',
        mmr: 300,
        tags: ['Builders & Skills', 'Practice Spectrum'],
        explanation: 'Some builders relied on the AI almost entirely without inspecting code, while others examined and ' +
            'adapted what it produced. Two other qualitative studies found the same continuum from delegation to ' +
            'co-creation. The term covers more than one practice.'
    },
    {
        setup: 'A platform took real requests from non-technical users and let GPT-4o build and deploy the code, with servers hidden from the user.',
        question: 'What share of requests became working apps?',
        a: 'About 99 percent',
        b: 'About 90 percent',
        c: 'About 70 percent',
        e: 'About 15 percent',
        mmr: 300,
        tags: ['Prototype to Production', 'Deployment'],
        explanation: 'GPT-4o built and deployed working code for 71.47 percent of requests, against 88.99 percent for ' +
            'humans and 14.55 percent for an existing LLM app platform. Removing the deployment burden helped a lot, ' +
            'and still left more than one request in four unbuilt.'
    },
    {
        setup: 'A review gathered 518 first-hand accounts from people who vibe code.',
        question: 'How did most of them describe what they built?',
        a: 'Production grade',
        b: 'Slow but solid',
        c: 'Fast but flawed',
        e: 'Barely usable',
        mmr: 300,
        tags: ['Prototype to Production', 'Perceived Quality'],
        explanation: 'Vibe coders reported instant success and flow, yet most saw the result as fast but flawed, with ' +
            'reliability and maintainability concerns. This is self-report, not measurement, and it agrees with ' +
            'what benchmarks of generated apps find.'
    },
    {
        setup: 'A preregistered study measured students\' CS achievement, general cognitive skills and vibe coding performance.',
        question: 'With cognitive skills controlled, did CS achievement still predict?',
        a: 'Vanished entirely',
        b: 'Novices only',
        c: 'Still significant',
        e: 'Reversed direction',
        mmr: 300,
        tags: ['Builders & Skills', 'Programming Knowledge'],
        explanation: 'CS achievement remained a significant predictor of vibe coding performance after general ' +
            'cognitive skills were controlled, and writing skill predicted it too. Programming knowledge is not ' +
            'just a proxy for being clever; it carries into building by prompt.'
    }
];
exports.default = seniorQuestions;
