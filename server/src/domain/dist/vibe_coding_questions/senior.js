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
    },
    {
        setup: 'Researchers observed and surveyed experienced professional developers who used coding agents in their work in 2025.',
        question: 'How do these experienced developers mostly work with agents?',
        a: 'Full delegation',
        b: 'Refuse agents',
        c: 'Retain control',
        e: 'Random switching',
        mmr: 300,
        tags: ['Builders & Skills', 'Professional Use'],
        explanation: 'Field observations of 13 and a survey of 99 experienced developers found that they mostly do not vibe code. They keep control of design and implementation, and use their expertise to steer the agent.'
    },
    {
        setup: 'Researchers measured students\' general AI literacy and their knowledge of how language models work.',
        question: 'Which of the two predicted their prompt quality?',
        a: 'General literacy',
        b: 'Both equally',
        c: 'Model knowledge',
        e: 'Neither one',
        mmr: 300,
        tags: ['Builders & Skills', 'Model Knowledge'],
        explanation: 'Knowledge of AI technology predicted prompt quality where overall AI literacy did not, and the students who best understood the models used them most deliberately and scored highest. The three studies are small, and one is a preprint.'
    },
    {
        setup: 'Student teams built products with generative AI in a four-week hackathon.',
        question: 'What decided success for these hackathon teams?',
        a: 'AI access',
        b: 'Coding expertise',
        c: 'Team structure',
        e: 'Prize money',
        mmr: 300,
        tags: ['Builders & Skills', 'Teamwork'],
        explanation: 'Success depended on team structure and communication, not computational expertise, and strong teamwork beat AI access in team experiments. The evidence covers teams, not solo builders.'
    },
    {
        setup: 'A 2025 benchmark gave models 392 backend tasks in frameworks that differ in how widely developers use them.',
        question: 'Where did the generated backends fail more often?',
        a: 'Popular frameworks',
        b: 'Neither, equally',
        c: 'Niche frameworks',
        e: 'Minimal frameworks',
        mmr: 300,
        tags: ['Whole-App Generation', 'Framework Popularity'],
        explanation: 'BaxBench found generated backends failing more in less popular frameworks, and a 2026 study in eight frameworks found convention-heavy ones harder than minimal ones. A framework the model has seen less of is a riskier target.'
    },
    {
        setup: 'In 2025, non-technical users asked free and paid models to build the same app of 16 functions.',
        question: 'How did free models compare with paid ones?',
        a: 'Equal results',
        b: 'Free models ahead',
        c: 'Paid far ahead',
        e: 'Both built nothing',
        mmr: 300,
        tags: ['Whole-App Generation', 'Model Tier'],
        explanation: 'Paid models built 11 to 14 of the 16 requested functions where free ones built 0 to 4. Across 13 frontier models in 2026, whole-repository pass@1 ran from 11.7 to 67.7 percent. The model tier decides much of a whole-app outcome.'
    },
    {
        setup: 'Agents built whole finance spreadsheet models from requests, and the results were judged against professional standards.',
        question: 'When did the generated spreadsheets degrade most?',
        a: 'Short formulas',
        b: 'Plain formatting',
        c: 'Chained calculations',
        e: 'Small datasets',
        mmr: 300,
        tags: ['Whole-App Generation', 'Spreadsheet Models'],
        explanation: 'In WorkstreamBench, 18 agents fell short of professional modeling standards, and a 2026 study found the result degraded once the model chained more than a few calculations. A spreadsheet that opens can still be wrong several steps in.'
    },
    {
        setup: 'Researchers read thousands of Cursor and GitHub Copilot chat sessions that developers committed to public repositories.',
        question: 'What did developers hand to the AI in those sessions?',
        a: 'Only typing',
        b: 'Only naming',
        c: 'Diagnosis and validation',
        e: 'Nothing at all',
        mmr: 300,
        tags: ['Checking Unread Code', 'Delegated Checks'],
        explanation: 'In 11,579 sessions from 899 developers, people delegated diagnosis, comprehension and validation to the AI rather than checking code and outputs themselves. A grey literature review found checks delegated back to the AI too.'
    },
    {
        setup: 'People checked an AI-generated data analysis. One version showed raw code in a chat reply, another showed visible steps.',
        question: 'Which version made errors easier to find?',
        a: 'Raw code reply',
        b: 'Neither version',
        c: 'Visible steps',
        e: 'Longer chat replies',
        mmr: 300,
        tags: ['Checking Unread Code', 'Visible Steps'],
        explanation: 'Step-wise decomposition, helper columns and visual traces made errors easier to find than a chat reply with raw code, in four small studies. In a 2025 survey, step formatting helped business users only partly.'
    },
    {
        setup: 'Eight LLMs wrote input scripts for molecular dynamics simulations. Most scripts passed the simulator\'s parser.',
        question: 'How many scripts for the hardest prompt were fully correct?',
        a: 'Nearly all',
        b: 'About half',
        c: 'Almost none',
        e: 'About a third',
        mmr: 300,
        tags: ['Checking Unread Code', 'Scientific Correctness'],
        explanation: 'The scripts passed the parser 91 percent of the time, yet only 1 of 80 scripts for the most complex prompt was fully correct. A benchmark of scientific analysis code found frequent failures and misleading results. Code that runs can still be scientifically wrong.'
    },
    {
        setup: 'A 2026 benchmark built its own evaluator to judge whether generated web apps work, and compared it with human experts.',
        question: 'How closely did that evaluator agree with the experts?',
        a: 'About half',
        b: 'Almost never',
        c: 'Almost always',
        e: 'Under a third',
        mmr: 300,
        tags: ['Checking Unread Code', 'Purpose-Built Evaluator'],
        explanation: 'The purpose-built evaluator reached 99 percent agreement with human experts, while pairwise step-level agreement between other evaluators ranged from 31.8 to 93.6 percent. Whether an app counts as working depends on who checks it.'
    },
    {
        setup: 'Students met bugs injected into generated code. Some bugs ran but misbehaved, others came from a misleading prompt.',
        question: 'How did students respond to a runnable bug?',
        a: 'Refined the prompt',
        b: 'Started over',
        c: 'Edited the code',
        e: 'Asked a peer',
        mmr: 300,
        tags: ['Iteration & Repair', 'Bug Source'],
        explanation: 'Learners who met a runnable bug tended to edit the code directly and succeeded more often next attempt, while a wrong program caused by the prompt led them to refine the prompt. The source of the bug decides the repair.'
    },
    {
        setup: 'A teammate says a plain LLM explanation of an error is enough for a novice. Another option copies an expert\'s style.',
        question: 'Which style of error help sped up novice repair?',
        a: 'Stock model style',
        b: 'Terse compiler style',
        c: 'Expert explanation style',
        e: 'Casual chat style',
        mmr: 300,
        tags: ['Iteration & Repair', 'Expert-Style Help'],
        explanation: 'Handwritten expert explanations beat GPT-4 in 2024, and GPT-4o tuned to the expert style beat baseline GPT-4o in 2025, although students preferred the baseline. The task itself affected repair more than the message style did.'
    },
    {
        setup: 'Researchers reworded failed requests to Copilot on small first-year programming exercises.',
        question: 'What happened to most first-attempt failures?',
        a: 'None recovered',
        b: 'Few recovered',
        c: 'Most recovered',
        e: 'All recovered',
        mmr: 300,
        tags: ['Iteration & Repair', 'Rewording'],
        explanation: 'Copilot solved about half of 166 CS1 problems first time and 60 percent of the rest after natural-language changes, and ChatGPT reached 97.3 percent of bioinformatics exercises within seven attempts. The gain holds for small exercises, not for whole apps or complex web tasks.'
    },
    {
        setup: 'A 2025 framework analysis broke vibe coding down into the skills builders use.',
        question: 'Which decision did it name a core vibe coding skill?',
        a: 'Choosing a model',
        b: 'Naming the app',
        c: 'Timing hand edits',
        e: 'Picking a host',
        mmr: 300,
        tags: ['Iteration & Repair', 'Hand Edits'],
        explanation: 'The framework named the decision of when to edit by hand as a core vibe coding skill. In 13,305 student interactions, builders moved to manual editing as tasks got harder, and most edits were short last-mile repairs.'
    },
    {
        setup: 'Learners built with Cursor. Some wrote freely with AI, others had to explain each change before accepting it.',
        question: 'How did the free group fare without the AI?',
        a: 'Mostly succeeded',
        b: 'Same as gated',
        c: 'Mostly failed',
        e: 'Never attempted',
        mmr: 300,
        tags: ['Prototype to Production', 'Maintenance Without AI'],
        explanation: 'Both groups produced code that worked about equally well, but 77 percent of the free group failed a maintenance task during the AI blackout, against 39 percent with the explanation gate. The tasks were short, not months of upkeep.'
    },
    {
        setup: 'A full-stack team took two vibe-coded systems toward production.',
        question: 'Where did most of the team\'s effort move?',
        a: 'Writing code',
        b: 'Styling pages',
        c: 'Auditing constraints',
        e: 'Choosing models',
        mmr: 300,
        tags: ['Prototype to Production', 'Stated Constraints'],
        explanation: 'The effort moved from writing code to stating and auditing the constraints the generator left out, such as tenant isolation, background processing and integration. The evidence is one experience report and product team interviews.'
    },
    {
        setup: 'Builders added an explicit request for accessibility to their prompts for ChatGPT, Claude and AI design tools.',
        question: 'Did asking make the generated sites accessible?',
        a: 'Yes, fully',
        b: 'Made worse',
        c: 'Only partly',
        e: 'Mobile only',
        mmr: 300,
        tags: ['Prototype to Production', 'Prompting for Access'],
        explanation: 'With ChatGPT and Claude, the request reduced violations but semantic barriers persisted, and across five AI design tools it did not improve compliance. A sentence in the prompt is not an accessibility check.'
    },
    {
        setup: 'Generated service apps passed their functional tests and then ran under sustained load for about 48 hours.',
        question: 'What happened to memory over the long run?',
        a: 'It shrank',
        b: 'It held flat',
        c: 'It grew steadily',
        e: 'It reset hourly',
        mmr: 300,
        tags: ['Prototype to Production', 'Software Aging'],
        explanation: 'Memory grew steadily in most application and environment combinations. The 2026 study found the same aging in human-written implementations, so the point is that functional tests miss it, not that generated code ages worse.'
    },
];
exports.default = seniorQuestions;
