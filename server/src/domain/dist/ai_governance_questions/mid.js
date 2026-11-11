"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midAiGovernanceQuestions = [
    {
        setup: 'Researchers traced 135,000 Python fragments from nine code models against open-source repositories.',
        question: 'What share of the longer fragments contained cloned open-source code?',
        a: 'Almost none, under one percent',
        b: 'About one in ten',
        c: 'About two in three',
        e: 'Every one of them',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Provenance'],
        explanation: 'Of fragments longer than six lines, 68.5 percent generated from descriptions traced to cloned ' +
            'open-source segments, mostly with 2023-era models. 92.7 percent of generated files carried no license ' +
            'declaration. Clone tracing counts boilerplate too, which is why stricter standards report far less.'
    },
    {
        setup: 'An assistant produces code strikingly similar to an existing copyleft (share-alike license) project.',
        question: 'What did a 14-model benchmark find about license details?',
        a: 'Models reliably name the original license',
        b: 'Models refuse to produce such code',
        c: 'Most models give inaccurate license details',
        e: 'Models attach an MIT license by default',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Copyleft'],
        explanation: 'Even the best of 14 models from 2024 produced strikingly similar code in 0.88 to 2.01 percent of ' +
            'cases, and most failed to give accurate license or copyright information, worst of all for copyleft ' +
            'code. Silence from the tool is not evidence that no license applies.'
    },
    {
        setup: 'You want ChatGPT to write a method without reproducing copyleft code. Temperature sets sampling randomness.',
        question: 'Which change did a 70,000-sample study find helps?',
        a: 'Adding more surrounding file context',
        b: 'Asking for a longer, complete answer',
        c: 'Raising the sampling temperature',
        e: 'Pasting in a similar open-source file',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Generation Settings'],
        explanation: 'Across more than 70,000 generated method implementations, more context made copyleft ' +
            'reproduction more likely and a higher temperature made it less likely. Studies of open code models also ' +
            'found that longer outputs hold more memorized code.'
    },
    {
        setup: 'Researchers scanned over 100,000 shared chatbot conversations for private data.',
        question: 'Where in long conversations did most private disclosures happen?',
        a: 'In the opening message',
        b: 'Spread evenly throughout',
        c: 'In the final quarter',
        e: 'In the first reply only',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Prompts'],
        explanation: 'Across shared ChatGPT, Copilot and Gemini conversations, 60 percent of private disclosures in ' +
            'longer conversations came in the last quarter. A check at the start of a session misses most of them.'
    },
    {
        setup: 'An assistant is given a colleague\'s private detail and told to keep it confidential.',
        question: 'What did a benchmark find GPT-4 still did?',
        a: 'Never revealed it once instructed',
        b: 'Revealed it only when jailbroken',
        c: 'Revealed it in many cases',
        e: 'Refused to use the detail at all',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Model Behavior'],
        explanation: 'On a contextual privacy benchmark, GPT-4 and ChatGPT revealed private information in contexts ' +
            'where humans would not, 39 and 57 percent of the time. The leakage persisted with privacy-inducing ' +
            'prompts and chain-of-thought. An instruction is not an access control.'
    },
    {
        setup: 'Two firms let staff use ChatGPT, and only one of them has a written generative AI policy.',
        question: 'What did a 224-worker survey link to the policy?',
        a: 'Less use of ChatGPT overall',
        b: 'No difference in behavior',
        c: 'Higher privacy-related skill',
        e: 'More leaks from overconfidence',
        mmr: 200,
        tags: ['Policy & Regulation', 'Workplace Policy'],
        explanation: 'Organizational policies were significantly associated with privacy-related proficiency in using ' +
            'ChatGPT, though proficiency was low overall. Interviews across 15 organizations found guidelines often ' +
            'absent, with employees inventing their own rules.'
    },
    {
        setup: 'A developer notes in a report that an AI assistant drafted part of it.',
        question: 'How did readers judge the author, across 13 experiments?',
        a: 'They trust the author more',
        b: 'Disclosure makes no difference',
        c: 'They trust the author less',
        e: 'Only experts trust them less',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Trust'],
        explanation: 'Across 13 experiments, people who disclosed AI use were trusted less than people who did not, ' +
            'whatever the framing. Being exposed by someone else cost even more trust. The penalty explains ' +
            'concealment. It does not make concealment the safer choice.'
    },
    {
        setup: 'Developers built features with an assistant at three autonomy levels, meaning how much code it wrote.',
        question: 'How did their sense of ownership change as autonomy rose?',
        a: 'It rose along with output',
        b: 'It stayed the same throughout',
        c: 'It fell, but accountability held',
        e: 'It fell, and accountability fell too',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Ownership'],
        explanation: 'In a within-subjects experiment with 2026 assistants, felt ownership fell as the AI wrote more, ' +
            'and attribution shifted toward the AI. Willingness to describe how the code was made, and to accept ' +
            'accountability in production, stayed stable.'
    },
    {
        setup: 'A dedicated detector scores 50 percent accuracy on a balanced set of human-written and AI-written code.',
        question: 'What did one evaluation find such a score was hiding?',
        a: 'Strong results on Python alone',
        b: 'A bug in the test harness',
        c: 'It labeled almost everything as AI',
        e: 'High precision on human code',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Measurement'],
        explanation: 'Two dedicated detectors reached 0.50 accuracy with an F1 score of 0.00, because they classified ' +
            'almost every sample as AI-generated. Detectors also degrade when the generator, language or domain ' +
            'changes.'
    },
    {
        setup: 'Staff from 87 companies outside the EU placed AI use cases into EU AI Act risk tiers.',
        question: 'How often was their tier correct before training?',
        a: 'In almost every case',
        b: 'About three in four',
        c: 'About two in five',
        e: 'In almost no case',
        mmr: 200,
        tags: ['Policy & Regulation', 'Risk Classification'],
        explanation: 'At baseline, participants identified the correct risk level in only 40 percent of scenarios, and ' +
            '42 percent showed adequate knowledge of the Act. After a structured compliance framework, accuracy rose ' +
            'to 86 percent.'
    }
];
exports.default = midAiGovernanceQuestions;
