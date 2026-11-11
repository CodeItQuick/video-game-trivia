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
    }
];
exports.default = juniorQuestions;
