"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorAiGovernanceQuestions = [
    {
        setup: 'One study reports that most generated code is copied from open source. Another reports about 1 to 2 percent.',
        question: 'What best explains the gap between them?',
        a: 'One study used weaker models',
        b: 'One study had a coding error',
        c: 'They used different similarity standards',
        e: 'Copying fell sharply between the studies',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Measurement'],
        explanation: 'Clone tracing counts any cloned segment, boilerplate included, and found 60 to 69 percent of ' +
            'longer fragments affected. A striking-similarity standard, set to exclude independent creation, found ' +
            '0.88 to 2.01 percent across 14 models. A copy rate means nothing without its standard.'
    },
    {
        setup: 'A team fine-tunes a code model on its monorepo, which holds many copies of the same helper files.',
        question: 'What does research predict about those duplicated files?',
        a: 'Duplicates are averaged away in training',
        b: 'Only unique files get memorized',
        c: 'Duplicates get regurgitated far more',
        e: 'Duplication affects only model accuracy',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Memorization'],
        explanation: 'A sequence present 10 times in training data is regenerated about 1,000 times more often than one ' +
            'present once, and deduplication made models considerably more resistant to extraction. Code models ' +
            'show the same strong link between frequency in training and frequency in output.'
    },
    {
        setup: 'Open code models were tested with realistic completion prompts, not with deliberate attacks.',
        question: 'How often did ordinary completions still reproduce memorized training code?',
        a: 'Never, outside of attacks',
        b: 'In about half of cases',
        c: 'In about 13 to 14 percent',
        e: 'In well under 1 percent',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Memorization'],
        explanation: 'On StarCoder2, Llama 3 and a distilled DeepSeek-R1 model, realistic completion triggered ' +
            'unintentional memorization in 13 to 14 percent of cases, against 42 to 64 percent under targeted ' +
            'extraction. License headers were memorized at rates up to 70 percent.'
    },
    {
        setup: 'A vendor audit forces out training data with prefix attacks, which feed the model the opening of a document.',
        question: 'How much do models leak in ordinary use, by comparison?',
        a: 'The same amount as under attack',
        b: 'Nothing at all',
        c: 'Much less, though not zero',
        e: 'More than under attack',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Measurement'],
        explanation: 'Prefix attacks elicit far stronger memorization than generic prompts, so worst-case ' +
            'extractability overstates everyday leakage. Ordinary completion still leaks in a measurable share of ' +
            'cases. Researchers recommend reporting both numbers.'
    },
    {
        setup: 'A test platform prompted open-source and commercial code models with the openings of licensed programs.',
        question: 'What root cause did it find for the copying?',
        a: 'A few outlier models',
        b: 'Prompts that asked for copying',
        c: 'Restrictive licenses common in training data',
        e: 'Caching of recent user sessions',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Training Data'],
        explanation: 'Every model tested, open-source and commercial, reproduced licensed code. The authors traced it ' +
            'to the large share of training data under restrictive licenses. Fine-tuning and token filtering reduced ' +
            'the problem without removing it.'
    },
    {
        setup: 'Employees use generative AI at work but hide it from colleagues and managers.',
        question: 'What did a 207-employee study link the hiding to?',
        a: 'Higher performance from saved time',
        b: 'No effect once usage is controlled',
        c: 'Lower performance on their tasks',
        e: 'Better learning from working alone',
        mmr: 300,
        tags: ['Disclosure & Detection', 'Performance'],
        explanation: 'AI use itself related positively to performance, but concealing it reduced reflective learning ' +
            'and raised impostor feelings, which lowered task performance. The gain from the tool and the cost of ' +
            'hiding it are separate effects.'
    },
    {
        setup: 'Practitioners at several firms described how they handle their EU AI Act obligations.',
        question: 'What gap did these studies report most consistently?',
        a: 'No awareness that the Act exists',
        b: 'Refusal to comply on principle',
        c: 'No way to trace obligations to evidence',
        e: 'Too many compliance tools to choose from',
        mmr: 300,
        tags: ['Policy & Regulation', 'Compliance'],
        explanation: 'Interviews and surveys found the Act seen as highly relevant, yet structured ways to capture ' +
            'obligations, carry updates into projects and keep traceable evidence were often missing. High-risk ' +
            'practitioners ranked data quality and governance as the hardest requirement. The samples are small.'
    },
    {
        setup: 'A team asks ChatGPT to find gaps in its EU AI Act technical documentation.',
        question: 'How closely did GPT-3.5 and GPT-4 match legal experts?',
        a: 'They matched the experts closely',
        b: 'They outperformed the experts',
        c: 'They matched only partially',
        e: 'They refused to assess legal text',
        mmr: 300,
        tags: ['Policy & Regulation', 'Documentation'],
        explanation: 'On open-source high-risk systems, ChatGPT 3.5 and 4 aligned only partially with legal experts ' +
            'and showed important issues, while a dedicated compliance tool correlated moderately with them. The ' +
            'model is a starting point for review, not a substitute for it.'
    },
    {
        setup: 'Machine learning developers rate responsible AI guidelines as important.',
        question: 'What do studies find about how they apply those guidelines?',
        a: 'They follow them closely',
        b: 'They apply them only when audited',
        c: 'They lag in adhering to them',
        e: 'They reject them as irrelevant',
        mmr: 300,
        tags: ['Policy & Regulation', 'Ethics Codes'],
        explanation: 'A survey of 132 ML developers found a gap between the importance they gave guidelines and their ' +
            'own adherence. Practitioner interviews found guidelines insufficiently implemented at the operational ' +
            'level.'
    },
    {
        setup: 'A UK survey asked chatbot users what deleting a chat, or opting out of training, actually does.',
        question: 'What did it find about their answers?',
        a: 'Most understood both controls',
        b: 'Most knew deletion clears the model',
        c: 'Many held wrong beliefs about both',
        e: 'Few had heard of either control',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Data Use'],
        explanation: 'Among 211 UK users, protective behavior was low and many held inaccurate beliefs about what ' +
            'deletion and opting out achieve. A survey of 3,270 adults found most unaware that their data could train ' +
            'models. Deleting a chat does not remove what a model already learned.'
    }
];
exports.default = seniorAiGovernanceQuestions;
