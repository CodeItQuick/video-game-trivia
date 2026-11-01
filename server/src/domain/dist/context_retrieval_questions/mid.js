"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const contextRetrievalMidQuestions = [
    {
        setup: 'Your retriever returns passages that score very high on similarity. None of them contains the answer.',
        question: 'How do these near misses affect the model, compared with unrelated passages?',
        a: 'They help, since they are on topic',
        b: 'They have no effect on the answer',
        c: 'They hurt accuracy more than unrelated text',
        e: 'They hurt exactly as much as unrelated text',
        mmr: 200,
        tags: ['Context Selection', 'Noise'],
        explanation: 'Passages that look relevant but lack the answer mislead the model more than random text does. ' +
            'One 2024 study found that adding random documents raised accuracy by up to 35 percent, while ' +
            'semantically related distractors misled every model tested in another.'
    },
    {
        setup: 'Your search must work on documents in several languages, from domains the embedding model never saw.',
        question: 'Which retrieval design does the evidence favor for unfamiliar domains?',
        a: 'Dense embeddings alone, since they beat keywords',
        b: 'Keyword search alone, since it never fails',
        c: 'Hybrid retrieval, mixing keyword and dense',
        e: 'Whichever single method is the newest',
        mmr: 200,
        tags: ['Search & Ranking', 'Hybrid Search'],
        explanation: 'Keyword and dense retrieval fail on different queries, so combining them recovers results each ' +
            'one misses. One study found a 20.4 percent relative gain over the dense model and 9.54 percent over ' +
            'keywords out of domain, and hybrid search did best outside English.'
    },
    {
        setup: 'You have a paid embedding API and a working BM25 keyword index. The budget is tight.',
        question: 'Where does the embedding model add the most for its cost?',
        a: 'Replacing BM25 as the first retrieval stage',
        b: 'Embedding every query twice for safety',
        c: 'Reranking the top BM25 results',
        e: 'Nowhere, since keyword search is enough',
        mmr: 200,
        tags: ['Search & Ranking', 'Reranking'],
        explanation: 'A 2023 evaluation of commercial embedding APIs found reranking BM25 results the most effective, ' +
            'budget-friendly use in English, ahead of the usual practice of using embeddings as the first stage. ' +
            'Benchmarks rank reranking among the strongest zero-shot designs, at extra compute per query.'
    },
    {
        setup: 'A vendor shows a perfect needle-in-a-haystack score. The test hides one sentence in long filler ' +
            'text and asks the model to find it.',
        question: 'What does that score tell you about real long-document work?',
        a: 'That long documents are fully handled',
        b: 'That the model has a bigger window',
        c: 'That it fails without literal matching',
        e: 'Nothing, since the test measures speed',
        mmr: 200,
        tags: ['Long Context & Placement', 'Evaluation'],
        explanation: 'In the standard test the question and the hidden sentence share words, so the model can find ' +
            'it by literal matching. When that overlap is removed, scores collapse: GPT-4o fell from 99.3 to 69.7 ' +
            'percent at 32K tokens, and most models fell below half their short-input score.'
    },
    {
        setup: 'Your clinical assistant scored well without retrieval. After you add retrieval over raw notes, most ' +
            'retrieved passages turn out irrelevant.',
        question: 'What can happen to accuracy compared with no retrieval?',
        a: 'Hallucinations stop, since answers are grounded',
        b: 'It must improve, since more facts are present',
        c: 'It can fall below baseline, since noise misleads',
        e: 'It stays fixed, since the model ignores noise',
        mmr: 200,
        tags: ['Context Selection', 'Accuracy'],
        explanation: 'Retrieval helps only when it retrieves the right things. Across five QA benchmarks, retrieval ' +
            'sometimes reduced accuracy. In a 2025 expert evaluation of GPT-4o, only 22 percent of retrieved ' +
            'passages were relevant, and factuality fell by up to 6 percent against no retrieval.'
    },
    {
        setup: 'Your code assistant retrieves repository snippets before every completion, even trivial ones.',
        question: 'What did studies of this always-retrieve design find?',
        a: 'Every retrieved snippet improves the completion',
        b: 'Retrieval only matters for writing comments',
        c: 'Much retrieved context is unhelpful or harmful',
        e: 'Retrieval costs nothing, so always do it',
        mmr: 200,
        tags: ['Code & Repository Context', 'Noise'],
        explanation: 'Studies on repository benchmarks found that only a small share of retrieved chunks help, and ' +
            'some make completions worse. Retrieving only when the model judged it useful kept quality and cut ' +
            'inference time by up to 70 percent.'
    },
    {
        setup: 'You are building retrieval for code completion. A teammate proposes splitting the code into one ' +
            'chunk per function.',
        question: 'How did function-level chunking do in a controlled comparison?',
        a: 'Best, since a function is the natural unit',
        b: 'Equal to every other way of splitting',
        c: 'Worse than the other splitting methods tested',
        e: 'Best, but only for small repositories',
        mmr: 200,
        tags: ['Code & Repository Context', 'Chunking'],
        explanation: 'Across 864 settings, function-based chunks underperformed the other strategies by 3.57 to ' +
            '5.64 points, a result the authors call contrary to intuition. How much cross-file context reached the ' +
            'model mattered more than how the code was chunked.'
    },
    {
        setup: 'Your pipeline splits documents every 500 characters, wherever the cut falls. A teammate suggests ' +
            'keeping paragraphs and sections intact.',
        question: 'What does the evidence say about keeping document structure?',
        a: 'Semantic splitting by a model beats both',
        b: 'No change, since boundaries do not matter',
        c: 'Retrieval improves when chunks keep structure',
        e: 'Retrieval gets worse with larger pieces',
        mmr: 200,
        tags: ['Chunking & Document Preparation', 'Retrieval'],
        explanation: 'Two 2026 studies found that splitting along document structure, such as paragraphs or ' +
            'recursive sections, beat cutting at a fixed character count. Whether model-driven semantic splitting ' +
            'does better still is contested: against fixed token windows it showed no consistent advantage.'
    },
    {
        setup: 'Your support bot can retrieve from a curated, reviewed knowledge base or from general web search.',
        question: 'What did a study comparing these two sources find?',
        a: 'Web search gave fewer wrong answers',
        b: 'Both sources gave the same error rate',
        c: 'Curated content gave fewer wrong answers',
        e: 'Neither beat having no retrieval at all',
        mmr: 200,
        tags: ['Grounding in Sources', 'Hallucination'],
        explanation: 'In one study of GPT-4 and GPT-3.5 answering cancer questions, the curated source produced the ' +
            'fewest harmful errors, web search more, and no retrieval about 40 percent. The curated bot also ' +
            'declined when its source was silent, which is part of why it erred less.'
    },
    {
        setup: 'You tune how many passages to retrieve for a Q&A bot and for a code generator.',
        question: 'How should the passage count be set for these two features?',
        a: 'As high as the window allows, for both',
        b: 'Exactly one passage for both tasks',
        c: 'Per task, with Q&A peaking near 5 to 10',
        e: 'The same fixed number for both tasks',
        mmr: 200,
        tags: ['Context Selection', 'Context Size'],
        explanation: 'In a 2024 study across QA and code generation, question answering peaked at about 5 to 10 ' +
            'documents, while code generation needed a setting tuned to its scenario. Long-form QA in another study ' +
            'improved up to 15 snippets and then stalled.'
    },
    {
        setup: 'Your budget allows either a larger model tier or a much bigger document collection for retrieval.',
        question: 'What did a study find about enlarging the corpus?',
        a: 'It never helps once the model is fixed',
        b: 'It always beats moving to a larger model',
        c: 'It can match the gain of a larger model',
        e: 'It only helps the very largest models',
        mmr: 200,
        tags: ['Grounding in Sources', 'Corpus Size'],
        explanation: 'A 2025 study on open-domain QA found that enlarging the retrieval corpus could match the gain of moving to a larger model tier, with diminishing returns. Mid-sized models gained the most, and the gain came from covering more answer-bearing passages.'
    },
    {
        setup: 'Your assistant retrieves documents for every question, including ones the model already answers well.',
        question: 'What does retrieving only when predicted to help achieve?',
        a: 'Worse answers than retrieving for every question',
        b: 'The same answers at a higher cost',
        c: 'Better answers than always retrieving',
        e: 'Better answers only on very long questions',
        mmr: 200,
        tags: ['Grounding in Sources', 'Selective Retrieval'],
        explanation: '2026 studies on open-domain QA found that predicting per question whether retrieval helps, and retrieving only then, beat retrieving for every query. In code completion, selective retrieval also cut inference time by up to 70 percent.'
    },
    {
        setup: 'Your retrieval assistant sometimes cites a document that does not contain the claim.',
        question: 'What did checking citations after generation achieve?',
        a: 'It cannot be done without human reviewers',
        b: 'It doubles the cost of every answer',
        c: 'It caught many bad citations at low cost',
        e: 'It only works with the largest models',
        mmr: 200,
        tags: ['Grounding in Sources', 'Citation Checking'],
        explanation: 'A 2025 production study cross-checked each generated citation against the retrieved articles and raised accuracy by 15.46 percent relative, enough to swap in a model about 12 times cheaper. A 2026 biomedical system\'s claim verification also cut hallucinated citations.'
    },
    {
        setup: 'You can spend your budget on a stronger retriever or on more generation effort per answer.',
        question: 'Which spend usually buys more answer quality?',
        a: 'More generation effort in every case',
        b: 'Neither, since both give the same result',
        c: 'A stronger retriever, in most studies',
        e: 'Whichever one is the cheaper option',
        mmr: 200,
        tags: ['Search & Ranking', 'Where To Spend'],
        explanation: '2026 studies across three LLM families found stronger retrieval generally gave larger gains than more generation effort, with diminishing returns on both. A benchmark with Llama-3-8B, Mistral-7B and Gemma-2-9B found retrieval quality the main determinant.'
    },
    {
        setup: 'Your vector index uses HNSW approximate search instead of comparing the query with every vector.',
        question: 'How did answer quality compare with exact search?',
        a: 'Approximate search lost most correct answers',
        b: 'It was far better than exact search',
        c: 'It matched exact search with lower latency',
        e: 'It only works for image embeddings',
        mmr: 200,
        tags: ['Search & Ranking', 'Approximate Search'],
        explanation: '2026 studies of QA pipelines found HNSW matched exact search quality while cutting query latency, and that the index structure barely changed answer quality. The index decides latency and cost, not quality.'
    },
    {
        setup: 'You build retrieval over Turkish documents and consider a Turkish-specialized embedding model.',
        question: 'What did a large Turkish study find about specialization?',
        a: 'Specialized models were far more accurate',
        b: 'General models failed on Turkish entirely',
        c: 'It gave no measurable retrieval advantage',
        e: 'Only specialized models handled the tables',
        mmr: 200,
        tags: ['Search & Ranking', 'Language'],
        explanation: 'A 2026 Turkish study with five embedding models and 9,000 graded answers found the three leading models statistically indistinguishable, so language specialization gave no measurable advantage. Layout-aware chunking mattered more for table-heavy documents.'
    },
    {
        setup: 'A vendor pitches semantic chunking, which splits text where the meaning shifts, at several times the cost of fixed chunks.',
        question: 'What do comparisons with fixed token windows find?',
        a: 'Semantic chunking always justifies its extra cost',
        b: 'Fixed windows fail on every document type',
        c: 'No consistent gain that justifies the cost',
        e: 'Semantic chunking is cheaper and better',
        mmr: 200,
        tags: ['Chunking & Document Preparation', 'Semantic Chunking'],
        explanation: 'Studies from 2024 to 2026 found semantic chunking did not deliver gains consistent enough to justify its extra computation over fixed-size token windows. The picture differs against naive character windows, which content-aware chunking beats.'
    },
    {
        setup: 'Your corpus holds hundreds of regulatory filings with near-identical wording across companies.',
        question: 'What helps retrieval tell their chunks apart?',
        a: 'Removing all titles and headers first',
        b: 'Using the smallest chunk size possible',
        c: 'Adding document metadata to each chunk',
        e: 'Switching to a larger language model',
        mmr: 200,
        tags: ['Chunking & Document Preparation', 'Metadata'],
        explanation: '2025 and 2026 studies on regulatory filings and enterprise knowledge bases found that prefixing chunks with metadata, or fusing it into the embedding, consistently beat plain-text chunks. Structural cues separated otherwise similar documents.'
    },
    {
        setup: 'Your team sets a large overlap between chunks, so each chunk repeats half of the previous one.',
        question: 'What did end-to-end studies find overlap buys?',
        a: 'Large gains on every question type',
        b: 'Fewer chunks and a smaller index',
        c: 'Little or no gain, at extra indexing cost',
        e: 'Better answers only for code questions',
        mmr: 200,
        tags: ['Chunking & Document Preparation', 'Overlap'],
        explanation: 'A 2026 end-to-end study with SPLADE retrieval and a Mistral-8B generator found overlap gave no measurable benefit and increased indexing cost. A 2025 chemistry benchmark across 41 embedding models generally favored low overlap.'
    },
    {
        setup: 'Your corpus contains many near-duplicate pages. You consider a step that avoids returning similar passages together.',
        question: 'When did diversifying the retrieved set help?',
        a: 'On every corpus and every question',
        b: 'Only when the pool had no duplicates',
        c: 'With redundant pools and multi-evidence questions',
        e: 'Never, since diversity always lowers relevance',
        mmr: 200,
        tags: ['Context Selection', 'Diversity'],
        explanation: 'A 2026 study with controlled near-duplicate injection found diversification harmed answers on clean pools, and helped on multi-evidence questions when redundancy made nearest-neighbor retrieval repeat itself.'
    },
    {
        setup: 'To fit more retrieved text in the prompt, you compare three ways to compress it.',
        question: 'Which compression approach often did best in a standardized comparison?',
        a: 'Abstractive summaries written by a model',
        b: 'Pruning individual low-value tokens',
        c: 'Keeping whole relevant sentences',
        e: 'Removing every second paragraph',
        mmr: 200,
        tags: ['Context Selection', 'Compression'],
        explanation: 'A 2024 standardized comparison on long-context tasks found extractive compression, which keeps whole relevant sentences, often beat abstractive summaries and token pruning, and allowed up to 10 times compression with little loss.'
    },
    {
        setup: 'You add a filtering step that removes weak passages before they reach the generator.',
        question: 'When does that selection step matter most?',
        a: 'With a strong generator on clear questions',
        b: 'Only when the corpus is very small',
        c: 'With weaker generators or ambiguous questions',
        e: 'Never, since generators ignore weak passages',
        mmr: 200,
        tags: ['Context Selection', 'Passage Filtering'],
        explanation: 'A 2024 controlled study mixing gold and distractor knowledge found a selection step helped weaker generators and ambiguous tasks most. With a strong generator on a clear task, recall mattered most and the selector added little.'
    },
    {
        setup: 'For text-to-SQL, you give Gemini 1.5 Pro the full schema, example values, hints and documentation.',
        question: 'What did a study find about all that extra context?',
        a: 'The model got lost and accuracy fell',
        b: 'Only the schema made any difference',
        c: 'Accuracy rose without the model getting lost',
        e: 'It helped only with fine-tuning added',
        mmr: 200,
        tags: ['Long Context & Placement', 'Relevant Context'],
        explanation: 'A 2025 study on Gemini 1.5 Pro found long context did not get lost in extra schema, examples, hints and documentation for text-to-SQL, and accuracy rose at a latency cost. Here the extra context was all relevant, unlike padding.'
    },
    {
        setup: 'Your medical assistant gets twenty long retrieved papers and often misses facts in the middle ones.',
        question: 'Which change reduced these lost-in-the-middle errors?',
        a: 'Putting all twenty papers in one prompt',
        b: 'Raising the sampling temperature',
        c: 'Answering over parts, then combining the answers',
        e: 'Removing the question from the prompt',
        mmr: 200,
        tags: ['Long Context & Placement', 'Map-Reduce'],
        explanation: 'A 2025 study on medical QA split long retrieved context into smaller parts, answered over each, and combined the results. This map-reduce approach reduced lost-in-the-middle errors across several LLMs without changing weights.'
    },
    {
        setup: 'In an industrial setup with a Mistral-8B generator, you keep adding retrieved text to the prompt.',
        question: 'What happened to answer quality past a few thousand tokens?',
        a: 'It improved steadily with every token',
        b: 'It stayed flat at its best level',
        c: 'It fell sharply past about 2,500 tokens',
        e: 'It only changed for questions in French',
        mmr: 200,
        tags: ['Long Context & Placement', 'Context Cliff'],
        explanation: 'A 2026 end-to-end study with SPLADE retrieval and Mistral-8B found a context cliff: quality fell sharply once retrieved context passed about 2,500 tokens. Where the cliff sits depends on the model and the goal.'
    },
    {
        setup: 'Your library\'s documentation has descriptions, parameter lists and code examples for each API.',
        question: 'Which part helped code models most when retrieved?',
        a: 'The descriptive text for each function',
        b: 'The parameter lists and their types',
        c: 'The example code showing each API in use',
        e: 'The changelog of past library versions',
        mmr: 200,
        tags: ['Code & Repository Context', 'Code Examples'],
        explanation: 'A 2026 study of four less-common Python libraries and 1,017 APIs found example code contributed most, more than descriptive text and parameter lists. Example complexity, readability and correctness also decided the gain in a second study.'
    },
    {
        setup: 'You compare similarity-only retrieval with retrieval that follows types, call chains and dependencies.',
        question: 'Which wins for repository-level code generation?',
        a: 'Similarity-only retrieval, in every study',
        b: 'Neither, since both perform the same',
        c: 'Retrieval that follows the code structure',
        e: 'Whichever retrieves the most lines of code',
        mmr: 200,
        tags: ['Code & Repository Context', 'Structural Retrieval'],
        explanation: 'Four independent studies from 2024 to 2026 on Java, Rust and Python found that context following types, call chains and dependencies beat similarity-only retrieval, with relative gains from 14 to 60 percent.'
    },
    {
        setup: 'You watch a coding agent explore a repository before it fixes an issue.',
        question: 'What did a benchmark find about the context it gathers?',
        a: 'It reads only the exact files it needs',
        b: 'It uses nearly everything it opens',
        c: 'It over-collects and uses little of it',
        e: 'Elaborate scaffolding doubles its retrieval quality',
        mmr: 200,
        tags: ['Code & Repository Context', 'Agent Context'],
        explanation: 'A 2026 benchmark of 1,136 issue tasks with human-annotated gold context found coding agents favor recall over precision, use much less context than they explore, and gain only marginally from elaborate scaffolding.'
    },
];
exports.default = contextRetrievalMidQuestions;
