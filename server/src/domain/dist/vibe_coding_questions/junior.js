"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorQuestions = [
    {
        setup: 'A preregistered study tested 100 students on vibe coding, which means building software from prompts without editing the code.',
        question: 'Which skill predicted their vibe coding performance?',
        a: 'Prompt wording',
        b: 'Keyboard speed',
        c: 'CS achievement',
        e: 'Game experience',
        mmr: 100,
        tags: ['Builders & Skills', 'Programming Knowledge'],
        explanation: 'Both writing skill and computer-science achievement predicted how well students did, and CS ' +
            'achievement still predicted performance after general cognitive skills were controlled. A case study ' +
            'of a non-programmer reached the same point from the other side: debugging needed programming ' +
            'concepts. Vibe coding moves programming knowledge around; it does not remove the need for it.'
    },
    {
        setup: 'Practitioners who vibe code describe how they check that what the AI built actually works.',
        question: 'How do most of them check it?',
        a: 'Reading every line',
        b: 'Writing unit tests',
        c: 'Running the app',
        e: 'Formal code review',
        mmr: 100,
        tags: ['Checking Unread Code', 'Quality Assurance'],
        explanation: 'Across 518 first-hand accounts, many vibe coders skipped testing, kept the output unmodified, or ' +
            'asked the AI to check its own work. Students on a vibe coding platform mostly tested common cases in ' +
            'the running prototype and only rarely read or edited the code.'
    },
    {
        setup: 'In a 2024 study, 26 participants used ChatGPT on a complex web development task.',
        question: 'How many of them gave up on the assistant?',
        a: 'None of them',
        b: 'One in ten',
        c: 'Two in three',
        e: 'All of them',
        mmr: 100,
        tags: ['Iteration & Repair', 'Dead Ends'],
        explanation: 'Seventeen of the 26 participants abandoned ChatGPT because of persistent failures, such as wrong ' +
            'or incomplete answers and lost context. Unhelpful responses made abandonment about 11 times more ' +
            'likely. A builder who cannot read the code has no other route when the assistant stalls.'
    },
    {
        setup: 'A review of 47 academic and practitioner sources mapped where vibe coding has been shown to work.',
        question: 'Where is the evidence for vibe coding strongest?',
        a: 'Production backends',
        b: 'Safety-critical code',
        c: 'UI prototypes',
        e: 'Data pipelines',
        mmr: 100,
        tags: ['Prototype to Production', 'Fit for Purpose'],
        explanation: 'The evidence is strongest for prototypes and user-interface work, and weakest for production, ' +
            'data-intensive and safety-critical use. Evidence on long-term maintainability is still limited. A ' +
            'working demo is not evidence that the same approach holds up in production.'
    },
    {
        setup: 'A team used a coding agent to build a public research-software catalog, then hardened it for release.',
        question: 'What were the most consequential problems they found?',
        a: 'Crashes on load',
        b: 'Slow page loads',
        c: 'Plausible wrong output',
        e: 'Build errors',
        mmr: 100,
        tags: ['Checking Unread Code', 'Silent Failures'],
        explanation: 'The worst problems were not crashes but silent failures: outputs that looked plausible and were ' +
            'incomplete or wrong. A clinician-built app showed the same pattern, passing every automated case while ' +
            'an independent review corrected 17 of its expected results. A crash is easy to notice; a wrong answer ' +
            'that looks right is not.'
    },
    {
        setup: 'CS1 students, in their first programming course, read LLM-generated functions and said what each one does.',
        question: 'How often did they understand the code correctly?',
        a: 'Almost always',
        b: 'Three in four',
        c: 'One in three',
        e: 'Almost never',
        mmr: 100,
        tags: ['Checking Unread Code', 'Comprehension'],
        explanation: 'Students succeeded on 32.5 percent of task instances. Unfamiliar syntax, language barriers and ' +
            'automation bias, the habit of trusting machine output, all played a part. Someone with less training ' +
            'than a CS1 student has even less chance of judging generated code by reading it.'
    },
    {
        setup: 'Researchers measured live-streamed vibe coding sessions, prompt by prompt.',
        question: 'What did they find about the prompts?',
        a: 'Each retry converged',
        b: 'Prompts got shorter',
        c: 'Many repeated intents',
        e: 'Prompts grew clearer',
        mmr: 100,
        tags: ['Iteration & Repair', 'Re-prompting'],
        explanation: 'For some participants nearly 40 percent of prompts repeated an earlier intent, and builders spent ' +
            'over 20 percent of session time waiting for the model. Builders described debugging by regeneration as ' +
            'rolling the dice. Asking again is not a reliable way to converge on a fix.'
    },
    {
        setup: 'A survey and interviews followed technical and non-technical users who built products with vibe coding tools.',
        question: 'Where did non-technical users consistently get stuck?',
        a: 'First prototype',
        b: 'Prompt writing',
        c: 'Live operation',
        e: 'Tool choice',
        mmr: 100,
        tags: ['Prototype to Production', 'Deployment'],
        explanation: 'Non-technical users built high-fidelity throw-away prototypes quickly, which helped them explore ' +
            'ideas. Deployment and long-term maintenance still depended on technical expertise, and that is where ' +
            'they hit barriers.'
    },
    {
        setup: 'A proteomics researcher used vibe coding to build a data analysis app with upload, statistics and plots.',
        question: 'How long did the build take?',
        a: 'About a month',
        b: 'About a week',
        c: 'Under 10 minutes',
        e: 'About a day',
        mmr: 100,
        tags: ['Prototype to Production', 'Domain Experts'],
        explanation: 'The working platform took four prompts, under 10 minutes and under two dollars of model use. A ' +
            'medical physicist built an inventory app meeting all eight requirements in about 13 hours. These are ' +
            'case reports written by the builders, and they say nothing about upkeep, but narrow tools for a domain ' +
            'expert are where vibe coding is fastest.'
    },
    {
        setup: 'A survey of 162 vibe coders compared non-coders, novices and professional developers.',
        question: 'What most motivated the non-coders?',
        a: 'Learning',
        b: 'Deadlines',
        c: 'Accessibility',
        e: 'Code quality',
        mmr: 100,
        tags: ['Builders & Skills', 'Motivation'],
        explanation: 'Non-developers came for accessibility, the chance to build software at all. Novices emphasized ' +
            'learning and experimentation, and professionals used vibe coding most in work contexts. Practitioner ' +
            'accounts elsewhere name speed and accessibility as the main draws.'
    },
    {
        setup: 'People who had never programmed tried to get a code model to build what they wanted, using plain chat prompts.',
        question: 'What blocked these non-programmers most often?',
        a: 'Slow responses',
        b: 'Typing speed',
        c: 'Missing vocabulary',
        e: 'Feature overload',
        mmr: 100,
        tags: ['Builders & Skills', 'Prompt Vocabulary'],
        explanation: 'In a 2024 study of 67 non-programmers, the barrier was communication. They lacked the shared vocabulary and technical understanding to say what they wanted in terms the model could act on. Low-code customers editing an app through GPT-4 Turbo met the same gap. Both studies used pre-agent chat tools.'
    },
    {
        setup: 'Beginning coders had to write prompts that made a code model solve problems at their own skill level.',
        question: 'How did the beginners manage those prompts?',
        a: 'Easily, first try',
        b: 'Better than experts',
        c: 'Mostly struggled',
        e: 'Refused the task',
        mmr: 100,
        tags: ['Builders & Skills', 'Describing Programs'],
        explanation: 'In 2024, 120 beginning coders struggled to write and edit working prompts for problems they could have coded themselves. In a 2026 course of more than 900 CS1 students, the most common failure was leaving out key details. Describing a program in words is a skill of its own.'
    },
    {
        setup: 'A 2026 survey asked non-developers, novices and professional developers why they vibe code.',
        question: 'Where do the professionals mostly vibe code?',
        a: 'Hobby projects',
        b: 'School assignments',
        c: 'Work contexts',
        e: 'Game jams',
        mmr: 100,
        tags: ['Builders & Skills', 'Motives'],
        explanation: 'Motives differed by experience. Non-developers came for accessibility, novices for learning and experimentation, and professionals used vibe coding most in work contexts. A review of 518 first-hand accounts named speed and accessibility as the main motives overall.'
    },
    {
        setup: 'Blind and low-vision programmers used AI code assistants in several 2025 studies.',
        question: 'What did the assistants bring these programmers?',
        a: 'Only new barriers',
        b: 'Little real change',
        c: 'Gains and barriers',
        e: 'Complete equal access',
        mmr: 100,
        tags: ['Builders & Skills', 'Assistive Access'],
        explanation: 'They gained speed and access, and they met new barriers. They struggled to convey intent and to interpret output across views, were flooded by suggestions, and were more exposed to hallucinations than sighted colleagues. Three 2025 studies agree, including two weeks with GitHub Copilot.'
    },
    {
        setup: 'Agents were asked to build a full website, with tests for the frontend, the backend and the database.',
        question: 'Which part did the agents tend to build?',
        a: 'Database only',
        b: 'Backend only',
        c: 'Frontend only',
        e: 'Full stack',
        mmr: 100,
        tags: ['Whole-App Generation', 'Missing Backends'],
        explanation: 'FullStack-Bench in 2026 found that agents tend to generate the frontend and leave out the rest. A study of six app builder platforms found fancy visual effects masking missing data processing and storage. A page that looks finished can have nothing behind it.'
    },
    {
        setup: 'A 2026 benchmark asked 14 LLMs to generate games from written specifications, and then ran each project.',
        question: 'Which did the generated games manage more often?',
        a: 'Matching the spec',
        b: 'Both equally',
        c: 'Running at all',
        e: 'Neither one',
        mmr: 100,
        tags: ['Whole-App Generation', 'Generated Games'],
        explanation: 'In Spec2Game, whether a project executed ran well ahead of whether it met its specification, and game rules and ending conditions were the hardest parts. GameXpert-Bench found coding agents built playable foundations better than they verified runtime behavior. A game that runs is often not the game that was asked for.'
    },
    {
        setup: 'Three coding agents each generated complete apps, and researchers tried to run all 300 in a clean environment.',
        question: 'What share of the apps ran out of the box?',
        a: 'Almost all',
        b: 'Almost none',
        c: 'About two thirds',
        e: 'About one tenth',
        mmr: 100,
        tags: ['Whole-App Generation', 'Portability'],
        explanation: 'In 2026, 68.3 percent of the artifacts ran out of the box, and Java ran at only 44 percent. Half of the failures were missing dependencies and configuration rather than faulty code. An app that runs on the builder\'s machine may not run anywhere else.'
    },
    {
        setup: 'In 2026, six coding agents built whole projects from requirements, and judges checked each project.',
        question: 'Which part did the projects most often get right?',
        a: 'System design',
        b: 'Data layer',
        c: 'Basic functionality',
        e: 'Resource management',
        mmr: 100,
        tags: ['Whole-App Generation', 'Basic Functionality'],
        explanation: 'ProjDevBench found that generated projects passed basic functionality and failed on system design, the data layer and resource management. A 2026 backend study named data-layer defects the leading root cause. A demo exercises the part most likely to work.'
    },
    {
        setup: 'In 2024, 15 first-year programming students had ChatGPT available while they solved course tasks.',
        question: 'What did they often do with the whole task?',
        a: 'Wrote it themselves',
        b: 'Skipped it',
        c: 'Pasted it in',
        e: 'Asked a classmate',
        mmr: 100,
        tags: ['Checking Unread Code', 'Handing Over'],
        explanation: 'In about a third of cases the students pasted the full task into ChatGPT, and they rarely verified the solution it returned. A 2025 think-aloud study on Replit saw the same pattern. Handing over the whole task also hands over the check.'
    },
    {
        setup: 'A 2025 survey asked 527 researchers who write code with AI how they check its output.',
        question: 'What did their confidence in the check track?',
        a: 'Number of tests',
        b: 'Review by peers',
        c: 'Trust in tools',
        e: 'Length of output',
        mmr: 100,
        tags: ['Checking Unread Code', 'Confidence'],
        explanation: 'Most checked the output by running it, and automated tests and review by another person were rare. Confidence in the check tracked confidence in the tool and in oneself, not the strategy used. Feeling sure of a check says little about whether the check was any good.'
    },
    {
        setup: 'A 2026 benchmark scored 14 coding systems on how generated web apps looked and on how they behaved.',
        question: 'Which score was lower for almost every system?',
        a: 'Visual match',
        b: 'Neither, equal',
        c: 'App behavior',
        e: 'Load time',
        mmr: 100,
        tags: ['Checking Unread Code', 'Looks Right'],
        explanation: 'Thirteen of 14 systems scored lower on behavior than on visual match. Audited deliveries had unresponsive controls 90.1 percent of the time, and every app in a four-app study held a silent failure. Looking right is the easy half.'
    },
    {
        setup: 'An AI teaching assistant logged more than 2,500 student questions over one semester, many of them about debugging.',
        question: 'How much context did the typical debugging request carry?',
        a: 'Full reproduction steps',
        b: 'Detailed design notes',
        c: 'Very little',
        e: 'Complete test cases',
        mmr: 100,
        tags: ['Iteration & Repair', 'Debugging Requests'],
        explanation: 'Many debugging queries gave no description of the problem or of the intended behavior. A 2025 lab study found ChatGPT users wrote brief zero-shot prompts and rarely refined them. The AI cannot fix what nobody described.'
    },
    {
        setup: 'Students had a task that ChatGPT could not solve outright. They kept pasting its wrong code back and asking for a fix.',
        question: 'Where did that habit lead most of them?',
        a: 'Working solution',
        b: 'Cleaner design',
        c: 'Endless loops',
        e: 'Model upgrade',
        mmr: 100,
        tags: ['Iteration & Repair', 'Fix Loops'],
        explanation: 'Students given a task that ChatGPT could not solve directly fell into a loop of submitting its wrong code and asking it to fix it, instead of diagnosing the fault. Novices with GPT-4o in 2024 relied on repeated prompting the same way. Re-prompting does not reliably get there when the model is stuck.'
    },
    {
        setup: 'On Replit, an online coding platform, 19 students thought aloud while they vibe coded.',
        question: 'What were most of their prompts for?',
        a: 'New features',
        b: 'Styling changes',
        c: 'Fixing bugs',
        e: 'Writing docs',
        mmr: 100,
        tags: ['Iteration & Repair', 'Prompt Mix'],
        explanation: 'Sixty-one percent of the students\' prompts were debugging requests. In thousands of IDE chat sessions, modification and debugging persisted turn after turn once the opening turns had framed the task. Most of a vibe coding session is repair, not new building.'
    },
    {
        setup: 'Studies of recorded sessions found that vibe coding runs as a loop rather than one prompt.',
        question: 'Which steps make up each pass of that loop?',
        a: 'Plan, document, ship',
        b: 'Design, code, deploy',
        c: 'Generate, evaluate, revise',
        e: 'Prompt once, publish',
        mmr: 100,
        tags: ['Iteration & Repair', 'The Loop'],
        explanation: 'A review of 47 sources and two studies of recorded sessions found an iterative loop of generation, evaluation and revision. The review names one-shot prompting as the common framing, and the evidence does not support it.'
    },
    {
        setup: 'In 2024, 88 developers each built a website by prompting ChatGPT. The sites were then checked for accessibility.',
        question: 'What share of the sites had violations?',
        a: 'Almost none',
        b: 'About a quarter',
        c: 'Most of them',
        e: 'About half',
        mmr: 100,
        tags: ['Prototype to Production', 'Accessibility'],
        explanation: 'Eighty-four percent of the ChatGPT-built sites had accessibility violations. AI design tools and generative website builders produced contrast, target size and screen reader problems too. Accessibility is a gap the builder must check for on purpose.'
    },
    {
        setup: 'Product team members described where they use vibe coding in their work.',
        question: 'Where do product teams mostly use vibe coding?',
        a: 'Production backends',
        b: 'Deployment pipelines',
        c: 'Early prototypes',
        e: 'Data migrations',
        mmr: 100,
        tags: ['Prototype to Production', 'Product Teams'],
        explanation: 'Interviews with 22 product team members found vibe coding used for early front-end prototypes and rarely for production. Integration with backends, APIs and deployment pipelines was the main bottleneck after the minimum viable product.'
    },
    {
        setup: 'Vibe coders who build for speed were asked what worries them about the apps they made.',
        question: 'Which concerns did they report most?',
        a: 'Build speed',
        b: 'Feature count',
        c: 'Reliability, maintainability',
        e: 'Visual design',
        mmr: 100,
        tags: ['Prototype to Production', 'Self-Reported Concerns'],
        explanation: 'Motivated by speed, vibe coders report reliability and maintainability concerns about what they built. The evidence is self-report from practitioner accounts and a multivocal review, not measurement.'
    },
];
exports.default = juniorQuestions;
