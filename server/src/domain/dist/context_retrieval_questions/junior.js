"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const contextRetrievalJuniorQuestions = [
    {
        setup: 'Your team adds retrieval to an assistant so that it answers from the company handbook.',
        question: 'What happens to its made-up answers, in tools measured like this?',
        a: 'They disappear once retrieval is added',
        b: 'They rise because the prompt is longer',
        c: 'They fall but still occur regularly',
        e: 'They stay the same as before',
        mmr: 100,
        tags: ['Grounding in Sources', 'Hallucination'],
        explanation: 'Retrieval grounds the answer in a source, and that cuts fabrication. It does not end it. A ' +
            'preregistered test of commercial legal research tools, sold as hallucination-free, found them making ' +
            'things up on 17 to 33 percent of queries. Treat retrieval as a reduction you still have to check.'
    },
    {
        setup: 'You paste twenty documents into one long prompt. The fact the model needs sits in document ten, ' +
            'in the middle of the input.',
        question: 'Compared with putting that document first or last, how will the model do?',
        a: 'Exactly the same, wherever the fact sits',
        b: 'Better, because middle text gets more attention',
        c: 'Worse, because models use middle text least',
        e: 'Better, because the model reads in order',
        mmr: 100,
        tags: ['Long Context & Placement', 'Position'],
        explanation: 'Models use information at the start and end of a long input more reliably than information ' +
            'in the middle, a pattern called lost in the middle. It was measured on 2023 models and replicated on ' +
            'GPT-4 and Claude 3 Opus. Placing the key material near the start or end is a cheap fix.'
    },
    {
        setup: 'Your retrieval step returns five passages. A teammate raises it to fifty so that nothing relevant ' +
            'is missed.',
        question: 'What usually happens to answer quality as the passage count climbs?',
        a: 'It keeps improving with every extra passage',
        b: 'It stays flat once the answer is found',
        c: 'It rises at first, then starts to fall',
        e: 'It falls from the very first extra passage',
        mmr: 100,
        tags: ['Context Selection', 'Context Size'],
        explanation: 'Four independent studies found the same curve: quality rises as passages are added, peaks, ' +
            'then declines, even while the chance of including the right passage keeps going up. The extra ' +
            'passages are mostly near misses that look relevant and mislead the model.'
    },
    {
        setup: 'You need search over a niche internal domain. You have no labelled examples to train a retriever on. ' +
            'BM25 is a classic keyword-ranking method.',
        question: 'How does BM25 compare with an embedding retriever trained elsewhere?',
        a: 'Embedding search wins on every kind of corpus',
        b: 'Keyword search fails without labelled data',
        c: 'Keyword search is a strong, hard-to-beat baseline',
        e: 'Both perform about the same everywhere',
        mmr: 100,
        tags: ['Search & Ranking', 'Keyword Search'],
        explanation: 'On a benchmark of 18 varied datasets, BM25 proved a robust baseline, and dense retrievers ' +
            'trained on one domain often fell below it on another. The result replicated in other languages. Newer ' +
            'large embedding models can beat it, so measure on your own data before assuming either way.'
    },
    {
        setup: 'A model is advertised with a 128,000-token context window. You plan to fill most of it with documents.',
        question: 'What does the evidence say about how much of that window works well?',
        a: 'All of it works equally well',
        b: 'Only the first thousand tokens count',
        c: 'Usually much less than the advertised size',
        e: 'More than advertised, with good prompting',
        mmr: 100,
        tags: ['Long Context & Placement', 'Context Window'],
        explanation: 'Benchmarks built to test real use found effective context far shorter than claimed. Of 17 ' +
            'models claiming 32K tokens or more, only half held up at 32K. In a 2025 test, 11 of 13 models claiming ' +
            '128K fell below half their short-input score at 32K.'
    },
    {
        setup: 'Your vector search uses embeddings, number lists that place text by meaning. A user searches for ' +
            'tickets where the deploy did not fail.',
        question: 'What risk does the word "not" carry in this search?',
        a: 'None, since embeddings capture negation reliably',
        b: 'The query is rejected as malformed',
        c: 'Failed deploys can rank as top matches',
        e: 'Only exact keyword matches are returned',
        mmr: 100,
        tags: ['Search & Ranking', 'Negation'],
        explanation: 'Text embeddings are largely blind to negation. Three studies, from 2019 biomedical models to ' +
            '2026 retrievers, found a sentence and its negation scoring as near-identical. Tickets about failed ' +
            'deploys can therefore rank highly. A keyword filter or a reranker can catch it.'
    },
    {
        setup: 'A manager asks what retrieval augmentation, fetching relevant documents into the prompt, measurably buys.',
        question: 'Which effect does the research on retrieval most consistently report?',
        a: 'Faster responses on every request',
        b: 'Lower cost per request than without it',
        c: 'More accurate answers on knowledge-heavy questions',
        e: 'Better results on creative writing tasks',
        mmr: 100,
        tags: ['Grounding in Sources', 'Accuracy'],
        explanation: 'From the 2020 models that introduced it to GPT-4-era medical systems, retrieval raised ' +
            'factual accuracy on questions whose answer sits in a document. It adds a retrieval step and longer ' +
            'prompts, so it costs time and tokens rather than saving them.'
    },
    {
        setup: 'Your code assistant completes a line in one file. The function it should call is defined in another ' +
            'file of the repository.',
        question: 'What most improves this completion, according to code-completion benchmarks?',
        a: 'A longer comment above the cursor',
        b: 'A larger model that sees this file only',
        c: 'The code retrieved from other repository files',
        e: 'A lower sampling temperature on the model',
        mmr: 100,
        tags: ['Code & Repository Context', 'Context'],
        explanation: 'Benchmarks built from real repositories show models struggle when the needed definitions live ' +
            'in another file, and gain clearly when that cross-file code is retrieved into the prompt: over 10 ' +
            'percent on one benchmark and a 34 percent relative rise in exact matches on another.'
    },
    {
        setup: 'A user asks your documentation bot a question. None of the retrieved pages contains the answer.',
        question: 'What do retrieval-augmented models most often do when the pages cannot answer?',
        a: 'Reply that the pages do not answer it',
        b: 'Return the raw pages with no answer',
        c: 'Answer anyway with something made up',
        e: 'Ask the user to rephrase the question',
        mmr: 100,
        tags: ['Grounding in Sources', 'Hallucination'],
        explanation: 'Three independent studies found that models given a retrieved set that cannot answer the ' +
            'question, or that contradicts itself, usually fail to notice and answer anyway. Declining is the ' +
            'behavior you want, and it has to be designed in, for example with an answerability check.'
    },
    {
        setup: 'You split documents into chunks, the pieces that get embedded and retrieved. A colleague asks which ' +
            'chunk size is best.',
        question: 'Which chunk size does the retrieval evidence favor?',
        a: 'The smallest possible, for the best precision',
        b: 'The largest possible, for the best recall',
        c: 'No single size, since it depends on the questions',
        e: 'Semantic splitting, which beats any fixed size',
        mmr: 100,
        tags: ['Chunking & Document Preparation', 'Retrieval'],
        explanation: 'Small chunks favor precise, short factual answers, and large chunks favor answers that need ' +
            'broad context. Embedding models also differ in which size suits them. Nothing measured shows one size, ' +
            'or one splitting method, winning everywhere, so test sizes against your own questions.'
    }
];
exports.default = contextRetrievalJuniorQuestions;
