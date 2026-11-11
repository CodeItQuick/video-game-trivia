"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorAiGovernanceQuestions = [
    {
        setup: 'An assistant completes a 40-line function for you and shows no source for it.',
        question: 'What do code model studies find about such output?',
        a: 'It is newly written, so no license applies',
        b: 'It copies code only when you ask it to',
        c: 'Some of it repeats training code word for word',
        e: 'Copying stopped once models grew past a billion parameters',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Memorization'],
        explanation: 'Studies of code models from 2022 onward extracted tens of thousands of snippets memorized verbatim ' +
            'from training data, and within one design the larger model memorized more, not less. 2024 open models ' +
            'still did it. A missing source says nothing about whether the code was copied, and copied code keeps ' +
            'its license.'
    },
    {
        setup: 'Researchers analyzed real conversations that people had with commercial chatbots, looking for personal data.',
        question: 'Where did personal data turn up unexpectedly often?',
        a: 'Only in health questions',
        b: 'Only in questions about the user',
        c: 'In routine tasks like code editing',
        e: 'Rarely, since users filter prompts',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Prompts'],
        explanation: 'In real GPT-3.5 and GPT-4 era conversations, personal identifiers appeared in 16 percent of ' +
            'code-editing and 48 percent of translation conversations. A scan of shared chats also found access ' +
            'tokens. Pasting a stack trace or a config file is the usual route.'
    },
    {
        setup: 'You use a consumer chatbot from a major provider with its default settings.',
        question: 'What does the provider do with your chats?',
        a: 'Delete them when the session closes',
        b: 'Keep them only for abuse review',
        c: 'Use them to train future models',
        e: 'Never store them on their servers',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Data Use'],
        explanation: 'An analysis of the 2025 privacy policies of six US frontier AI developers found that all six ' +
            'appear to train on chat data by default, and some keep it indefinitely. Opting out changes future ' +
            'training. It does not pull data back out of a model already trained on it.'
    },
    {
        setup: 'A team lead wants to run submitted code through an AI-content detector to find AI-written code.',
        question: 'What does testing of such detectors on code show?',
        a: 'They identify AI-written code reliably',
        b: 'They work well once comments are removed',
        c: 'They perform poorly and generalize badly',
        e: 'They only fail on very short snippets',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Detectors'],
        explanation: 'Independent evaluations found off-the-shelf detectors poor at telling generated code from human ' +
            'code, and not general enough to deploy. A 2026 benchmark across 77 generator models found performance ' +
            'far below practical use. A flag from such a tool is weak evidence of authorship.'
    },
    {
        setup: 'A production chatbot is safety-tuned (aligned) to refuse harmful requests.',
        question: 'Can it be made to repeat its training text?',
        a: 'No, alignment training removes memorized text',
        b: 'Only open-weight models can be made to',
        c: 'Yes, researchers have extracted large amounts',
        e: 'Only if the provider leaks its weights',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Memorization'],
        explanation: 'An attack on 2023 ChatGPT made it emit training data 150 times faster than in normal use. In ' +
            '2025, researchers extracted long book passages from production models, two of them without any ' +
            'jailbreak. Alignment changes how often a model regurgitates, not whether it can.'
    },
    {
        setup: 'Before a design review, developers are told to consider a professional code of ethics.',
        question: 'In controlled studies, what did this instruction change?',
        a: 'It made decisions noticeably more ethical',
        b: 'It helped seniors but not students',
        c: 'Nothing measurable against a control group',
        e: 'It slowed decisions without changing them',
        mmr: 100,
        tags: ['Policy & Regulation', 'Ethics Codes'],
        explanation: 'An experiment with 168 students and professional developers, and a randomized trial with 225 ' +
            'IT students and professionals, found that pointing people at the ACM Code of Ethics produced no ' +
            'measurable change in their answers to ethical dilemmas.'
    },
    {
        setup: 'A company blocks public chatbots but offers no approved alternative.',
        question: 'What does survey research associate with this kind of gap?',
        a: 'Employees stop using AI at work',
        b: 'Productivity rises once tools are gone',
        c: 'More hidden use of unapproved tools',
        e: 'Fewer data leaks with no other effect',
        mmr: 100,
        tags: ['Policy & Regulation', 'Shadow AI'],
        explanation: 'In a survey of 564 consulting employees, adequate official tools and a clear policy went with ' +
            'less concealed use, and fear of being judged went with more. Survey reports find most office workers ' +
            'have used AI they believed policy forbade. The data shows association, not cause.'
    },
    {
        setup: 'Most chatbot users in a survey rated their conversations as more sensitive than their email.',
        question: 'What did the same users report doing?',
        a: 'Avoiding all personal topics in chats',
        b: 'Reading the privacy policy before use',
        c: 'Discussing health and money with it',
        e: 'Using only self-hosted private models',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Behavior'],
        explanation: '82 percent of 300 US ChatGPT users rated chatbot conversations sensitive or highly sensitive, ' +
            'yet nearly half discussed health and over a third discussed personal finances. Other studies found low ' +
            'protective behavior. Concern is a poor predictor of what people actually paste.'
    },
    {
        setup: 'A survey asked 574 developers how they view reusing AI-generated code.',
        question: 'How did most of them see it?',
        a: 'As always infringing on copyright',
        b: 'As their own original work',
        c: 'As like reusing other existing code',
        e: 'As a matter only legal may approve',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Perception'],
        explanation: 'GitHub developers surveyed in 2023 and 2024 tended to treat AI output like code from any other ' +
            'outside source. Their views on who should own it varied widely, and many were concerned about data ' +
            'leaking through the tools.'
    },
    {
        setup: 'Developers were surveyed about committing code that an AI assistant wrote.',
        question: 'How often do they mark it as AI-generated?',
        a: 'Never, since tools mark it automatically',
        b: 'Only when their employer requires it',
        c: 'Most do so always or sometimes',
        e: 'Almost all do so every time',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Attribution'],
        explanation: 'In a 2025 survey of 111 practitioners, 76.6 percent said they always or sometimes declare ' +
            'AI-generated code, and 23.4 percent never do, often because they edited it heavily. Public repositories ' +
            'show far less: a scan of over 200,000 GitHub projects found self-admitted AI use in only 156.'
    }
];
exports.default = juniorAiGovernanceQuestions;
