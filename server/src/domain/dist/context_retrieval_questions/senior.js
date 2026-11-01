"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const contextRetrievalSeniorQuestions = [
    {
        setup: 'Your team debates dropping the retrieval pipeline now that the model accepts a million tokens.',
        question: 'What do head-to-head comparisons of retrieval and long context conclude?',
        a: 'Long context has made retrieval obsolete',
        b: 'Retrieval always beats long context',
        c: 'Neither wins, the task and model decide',
        e: 'They perform identically on every task',
        mmr: 300,
        tags: ['Long Context & Placement', 'Retrieval'],
        explanation: 'Comparisons disagree because the answer depends on model size, long-context ability, input ' +
            'length, task type and the retrieved chunks. In 2024, retrieval with many chunks beat direct long ' +
            'context on the same models, while other work found long context ahead on average. Test both.'
    },
    {
        setup: 'Your evaluation confirms that the model retrieves every relevant fact from a long input. Accuracy is ' +
            'still worse than on a short input.',
        question: 'What best explains the drop in accuracy?',
        a: 'A measurement error, since retrieval was perfect',
        b: 'The input silently exceeded the window',
        c: 'The sheer length of the input itself',
        e: 'The model ran out of output tokens',
        mmr: 300,
        tags: ['Long Context & Placement', 'Degradation'],
        explanation: 'A 2025 study across five models, including GPT-4o, found performance fell by 13.9 to 85 ' +
            'percent as inputs grew, even with perfect retrieval and well inside the claimed window. It held when ' +
            'the extra tokens were whitespace. Having the model recite the evidence first recovered a few points.'
    },
    {
        setup: 'A retrieval-augmented assistant gives wrong answers. You can audit one stage of the pipeline first.',
        question: 'Where do most failures start, according to failure-attribution studies?',
        a: 'Generation, since the right passage is always used',
        b: 'The wording of the prompt template',
        c: 'Retrieval, before the model generates',
        e: 'The vector index data structure',
        mmr: 300,
        tags: ['Search & Ranking', 'Debugging'],
        explanation: 'When failures were attributed stage by stage, retrieval dominated: in one legal benchmark, ' +
            '74.25 percent of outcomes were retrieval misses against 2.58 percent failures to turn good evidence ' +
            'into an answer. Retriever choice also dominated quality in a 2026 study, while the index barely mattered.'
    },
    {
        setup: 'Older guidance says never to put key facts in the middle of a prompt. Your inputs now fill most of ' +
            'a large window.',
        question: 'How does the position effect change at that fill level?',
        a: 'It disappears, so position no longer matters',
        b: 'It reverses, so the middle is best',
        c: 'It shifts, so the end bias alone remains',
        e: 'It grows, so the middle is lost completely',
        mmr: 300,
        tags: ['Long Context & Placement', 'Position'],
        explanation: 'Lost in the middle is strongest when the input fills up to about half the window. Beyond that, ' +
            'the advantage of the start fades and a bias toward the end stays. Most 2024 models handle a single ' +
            'fact in the middle well, but several facts spaced apart still bias them.'
    },
    {
        setup: 'Long-document answers are poor. A colleague suggests switching to a reasoning model that thinks ' +
            'step by step before it answers.',
        question: 'What did long-context benchmarks find about reasoning models?',
        a: 'They fix long-context retrieval failures',
        b: 'They match short-input accuracy at any length',
        c: 'They still degrade, and distract more easily',
        e: 'They need no retrieval step at all',
        mmr: 300,
        tags: ['Long Context & Placement', 'Reasoning'],
        explanation: 'Benchmarks built without literal matches found that reasoning models and chain-of-thought ' +
            'prompting still struggled as context grew. A second benchmark found deep reasoning models more easily ' +
            'affected by distractors. Reasoning spends tokens; it does not restore what length takes away.'
    },
    {
        setup: 'Your prompts carry 10,000 tokens of retrieved text. A teammate proposes compressing them to keep only ' +
            'the key sentences.',
        question: 'What happened to accuracy when this kind of compression was measured?',
        a: 'It fell, since any dropped text loses facts',
        b: 'It always dropped, though cost fell too',
        c: 'It rose while tokens and cost fell',
        e: 'It stayed fixed and only latency changed',
        mmr: 300,
        tags: ['Context Selection', 'Cost'],
        explanation: 'Compressing a prompt to its key information raised accuracy by up to 21.4 percent with about ' +
            'four times fewer tokens on GPT-3.5-Turbo. Order-preserving retrieval also beat feeding a whole long ' +
            'context, with far fewer tokens. Less, better-chosen context can beat more.'
    },
    {
        setup: 'You have time to tune one part of a retrieval pipeline: the vector index structure, or the retriever ' +
            'and its similarity metric.',
        question: 'Which choice moved answer quality more in a controlled study?',
        a: 'The index structure, by a wide margin',
        b: 'Neither, since only the language model matters',
        c: 'The retriever and its similarity metric',
        e: 'Both moved quality by the same amount',
        mmr: 300,
        tags: ['Search & Ranking', 'Pipeline Design'],
        explanation: 'A 2026 study varied indexes, retrievers, rerankers and similarity metrics with statistical ' +
            'testing. Retriever and similarity metric choices dominated quality, and index choice had a negligible ' +
            'effect on most metrics. Index choice still matters for latency and cost.'
    },
    {
        setup: 'Your search embeds each document as one vector. Users need queries that combine many specific attributes.',
        question: 'What limits this one-vector design, according to recent analysis?',
        a: 'Nothing that a bigger model cannot fix',
        b: 'Vectors cannot store numbers or dates',
        c: 'One vector can return only limited result sets',
        e: 'Similarity search is too slow at scale',
        mmr: 300,
        tags: ['Search & Ranking', 'Limits'],
        explanation: 'Learning theory bounds how many distinct top-k result sets a single vector of a given ' +
            'dimension can return. A 2025 dataset built to reach that bound defeated state-of-the-art embedding ' +
            'models on simple queries. Multi-vector representations were markedly stronger.'
    },
    {
        setup: 'You test a 2025 frontier model with retrieved sets in which most documents are noise.',
        question: 'How did such models hold up as the noise share rose?',
        a: 'They collapsed to random answers',
        b: 'They improved, since noise adds variety',
        c: 'They lost accuracy, but only a little',
        e: 'They were completely unaffected by noise',
        mmr: 300,
        tags: ['Context Selection', 'Noise'],
        explanation: 'Every model tested lost accuracy as noise rose, but the best 2025 model, Claude-4 Sonnet, lost ' +
            'only 4.67 points with 80 percent noise. Another study across 11 models found generally high robustness ' +
            'that varied by task. Older and smaller models degraded more.'
    },
    {
        setup: 'Your model misses facts placed in the middle of its prompt. You cannot retrain it.',
        question: 'Which inference-time fix improved accuracy in studies of this problem?',
        a: 'Repeating the question ten times',
        b: 'Raising the sampling temperature',
        c: 'Reordering documents across runs and voting',
        e: 'Asking the model to read more carefully',
        mmr: 300,
        tags: ['Long Context & Placement', 'Position'],
        explanation: 'Positional bias can be reduced without retraining. Shuffling the documents across several runs ' +
            'and choosing the most central answer improved accuracy by up to 24 percent, and calibrating attention ' +
            'for position improved retrieval results by up to 15 points. Both cost extra computation.'
    }
];
exports.default = contextRetrievalSeniorQuestions;
