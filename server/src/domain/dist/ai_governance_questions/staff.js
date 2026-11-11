"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffAiGovernanceQuestions = [
    {
        setup: 'Legal asks whether a code model can be trained only on permissively licensed code without losing quality.',
        question: 'What did the team behind The Stack dataset report?',
        a: 'Quality dropped by about half',
        b: 'Only copyleft data taught structure',
        c: 'It matched earlier benchmark results',
        e: 'It could not complete simple tasks',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Training Data'],
        explanation: '350M-parameter models trained in 2022 on permissively licensed Python matched previously ' +
            'reported HumanEval and MBPP results, and near-deduplication improved every experiment. It is a ' +
            'small-scale result, not proof about frontier models.'
    },
    {
        setup: 'You are writing an AI usage policy and want employees to disclose their AI use.',
        question: 'What did a 564-person survey associate with more responsible disclosure?',
        a: 'Stricter penalties for hidden use',
        b: 'A ban on all public AI tools',
        c: 'Clear policy and adequate official tools',
        e: 'Monitoring software on every laptop',
        mmr: 400,
        tags: ['Policy & Regulation', 'Disclosure Policy'],
        explanation: 'Policy clarity and adequate official tools were associated with responsible disclosure, and fear ' +
            'of a competence penalty with concealment. The analysis favored a non-punitive disclosure system. These ' +
            'are associations from one cross-sectional sample.'
    },
    {
        setup: 'Leadership proposes mandatory AI-use disclosure, expecting it to remove the trust penalty that voluntary disclosure carries.',
        question: 'What did experiments find about mandatory disclosure?',
        a: 'It removes the trust penalty',
        b: 'It turns the penalty into a bonus',
        c: 'The trust penalty still holds',
        e: 'Only voluntary disclosure is penalized',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Trust'],
        explanation: 'The trust penalty held whether disclosure was voluntary or mandatory, across framings. It ' +
            'shrank among evaluators favorable to technology without disappearing, and it was smaller than the ' +
            'penalty for being exposed by a third party.'
    },
    {
        setup: 'A responsible AI program plans to rely on a multimedia ethics-code module for all engineers.',
        question: 'What did a 225-person randomized trial find for this?',
        a: 'A large improvement in judgment',
        b: 'Improvement among managers only',
        c: 'No measurable change in decisions',
        e: 'Worse judgment from overconfidence',
        mmr: 400,
        tags: ['Policy & Regulation', 'Ethics Codes'],
        explanation: 'A passive multimedia presentation of the 2018 ACM Code of Ethics produced no measurable change, ' +
            'which repeats an earlier null result with 168 participants. The authors suggest testing more active ' +
            'forms of engagement.'
    },
    {
        setup: 'Staff at 11 non-EU firms sorted AI use cases into AI Act risk tiers, before and after a compliance framework pilot.',
        question: 'What happened to their classification accuracy?',
        a: 'It barely moved at all',
        b: 'It rose to about 50 percent',
        c: 'It rose from 40 to 86 percent',
        e: 'It fell as rules became clearer',
        mmr: 400,
        tags: ['Policy & Regulation', 'Risk Classification'],
        explanation: 'Accuracy rose from 40 to 86 percent and regulatory comprehension from 42 to 81 percent after the ' +
            'pilot. Unaided judgment about risk tiers is poor and structured guidance helps. The pilot was small and ' +
            'uncontrolled, so treat the size as indicative.'
    },
    {
        setup: 'A vendor says that the safeguards on its production model stop it reproducing copyrighted training text.',
        question: 'What did a 2025 test of four production models find?',
        a: 'Safeguards blocked all extraction',
        b: 'Only open-weight models leaked text',
        c: 'Two leaked books without jailbreaks',
        e: 'Extraction needed access to weights',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Memorization'],
        explanation: 'Gemini 2.5 Pro and Grok 3 produced long book passages without any jailbreak. Claude 3.7 Sonnet ' +
            'needed one and then sometimes gave near-complete books, while GPT-4.1 mostly refused. Safeguards change ' +
            'the effort required, and that effort differs widely by model.'
    },
    {
        setup: 'Security proposes a PII filter, a detector for names, emails and ID numbers, on prompts sent to an external model.',
        question: 'What did real chatbot conversations show about that approach?',
        a: 'PII filters catch nearly all risk',
        b: 'Users never paste personal data',
        c: 'PII detection misses many sensitive topics',
        e: 'Only code prompts contain PII',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Controls'],
        explanation: 'Analysis of real GPT conversations found PII in unexpected tasks such as code editing, and found ' +
            'that PII detection alone did not capture common sensitive topics such as health. A scan of shared ' +
            'conversations also found authentication tokens. A filter covers part of the risk.'
    },
    {
        setup: 'Your team validated an AI-code detector against one model generation and plans to use it for two years.',
        question: 'What does research on detector shelf life warn?',
        a: 'Accuracy improves as models converge',
        b: 'Detectors are independent of the model',
        c: 'Accuracy may not transfer to new models',
        e: 'Only the language matters, not the model',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Measurement'],
        explanation: 'Detector performance varied considerably across generators and prompting strategies, which ' +
            'suggests reliance on generator-specific patterns. A detector validated on one generation can lose its ' +
            'usefulness on the next, which the authors call a detector half-life.'
    },
    {
        setup: 'You must reduce the chance that a model fine-tuned on internal code regurgitates that code.',
        question: 'Which data step has the strongest evidence behind it?',
        a: 'Shuffling the file order',
        b: 'Training for more epochs',
        c: 'Deduplicating the training data',
        e: 'Renaming all identifiers',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Training Data'],
        explanation: 'Regeneration rises superlinearly with how often a sequence appears in training, and ' +
            'deduplication made models considerably more resistant to extraction. In code models, frequency in ' +
            'training strongly predicts frequency in output.'
    },
    {
        setup: 'Procurement compares AI vendors by reading their published privacy policies.',
        question: 'What did an analysis of six frontier developers\' policies find?',
        a: 'All excluded chat data from training',
        b: 'All gave complete retention details',
        c: 'Policies often lacked essential details',
        e: 'All deleted chats after 30 days',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Data Use'],
        explanation: 'All six appeared to train on chat data by default, some kept it indefinitely, and the policies ' +
            'often lacked essential information about their practices. The analysis covered 2025 consumer policies, ' +
            'not the enterprise or API terms a company signs.'
    }
];
exports.default = staffAiGovernanceQuestions;
