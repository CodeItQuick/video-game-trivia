"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const contextRetrievalStaffQuestions = [
    {
        setup: 'A vendor cites the retrieval augmentation literature to promise a quality gain on your workload.',
        question: 'What limits how far that literature can be generalized?',
        a: 'There are too few studies to cite',
        b: 'All studies use the same benchmark',
        c: 'Overlap metrics and heterogeneous designs',
        e: 'Every study tests only one model',
        mmr: 400,
        tags: ['Grounding in Sources', 'Evidence'],
        explanation: 'A 2025 systematic review of 128 studies found evaluation dominated by word-overlap scores such ' +
            'as exact match, and designs too heterogeneous for a meta-analysis. A gain reported elsewhere is weak ' +
            'evidence for your task until you measure it on your own data.'
    },
    {
        setup: 'You lead a team shipping a retrieval-augmented assistant. Leadership wants it fully validated before launch.',
        question: 'What did engineering case studies conclude about validating such systems?',
        a: 'Full validation is possible with enough tests',
        b: 'Validation is unnecessary for grounded systems',
        c: 'It is feasible only once the system operates',
        e: 'A single benchmark run settles it',
        mmr: 400,
        tags: ['Grounding in Sources', 'Operations'],
        explanation: 'An experience report from three case studies found that a retrieval-augmented system can be ' +
            'validated only in operation, and that its robustness grows through use rather than being designed in. ' +
            'Plan monitoring and iteration after launch, not one gate before it.'
    },
    {
        setup: 'A platform team proposes adding retrieval to every LLM feature in the product by default.',
        question: 'What does the evidence say about a blanket retrieval rule?',
        a: 'Retrieval helps every task, so default it on',
        b: 'Retrieval helps only code generation tasks',
        c: 'Its benefit varies by task, so decide per case',
        e: 'Retrieval never helps once models are large',
        mmr: 400,
        tags: ['Grounding in Sources', 'Architecture'],
        explanation: 'Across QA and code tasks, retrieval failed on up to 12.6 percent of samples even with perfect ' +
            'documents, and robustness varied by task across 11 models. Both studies conclude that whether to ' +
            'retrieve is a per-feature decision.'
    },
    {
        setup: 'Your Q&A product could send whole documents to a long-context model, or retrieve passages for a ' +
            'cheaper call.',
        question: 'What trade-off did 2024 comparisons on frontier models find?',
        a: 'Long context made retrieval pointless',
        b: 'Retrieval was both better and cheaper',
        c: 'Long context won on average, retrieval cost less',
        e: 'The two had equal quality and cost',
        mmr: 400,
        tags: ['Long Context & Placement', 'Cost'],
        explanation: 'On Gemini-1.5 and GPT-4, long context outperformed retrieval on average when fully resourced, ' +
            'but retrieval cost far less. One study routed each query to whichever method the model judged ' +
            'sufficient, keeping quality close to long context at a fraction of the cost.'
    },
    {
        setup: 'Finance asks whether you need the largest available model for a knowledge-heavy Q&A product.',
        question: 'What did retrieval studies find about model size?',
        a: 'Only the largest model can be accurate',
        b: 'Retrieval helps the largest models most',
        c: 'Smaller models with retrieval can match it',
        e: 'Model size has no effect on accuracy',
        mmr: 400,
        tags: ['Grounding in Sources', 'Cost'],
        explanation: 'A retrieval-augmented model beat a 540B model by 3 points with 50 times fewer parameters, and ' +
            'medical retrieval lifted GPT-3.5 and Mixtral to GPT-4 level. A third benchmark found smaller models ' +
            'gained more from retrieval. Retrieval can buy accuracy that would otherwise cost model size.'
    },
    {
        setup: 'Your code-completion team can invest in an embedding retriever or in static analysis. Static ' +
            'analysis reads the code structure without running it.',
        question: 'What did a study of repository completion find about static analysis?',
        a: 'It added nothing once retrieval was present',
        b: 'It worked only for dynamic languages',
        c: 'It beat retrieval on cost-effectiveness',
        e: 'It was too slow for any real use',
        mmr: 400,
        tags: ['Code & Repository Context', 'Cost'],
        explanation: 'Putting file-level dependencies from static analysis into the prompt gave the best integration ' +
            'and was more cost-effective than retrieval augmentation. The two were complementary, and static ' +
            'languages benefited more than dynamic ones.'
    },
    {
        setup: 'You design a medical-information assistant where a wrong answer causes harm.',
        question: 'What did a systematic review find works best against hallucination here?',
        a: 'Retrieval alone, since it removes hallucination',
        b: 'A larger model with no retrieval',
        c: 'Retrieval combined with a verification step',
        e: 'A longer system prompt with warnings',
        mmr: 400,
        tags: ['Grounding in Sources', 'Verification'],
        explanation: 'Across 44 healthcare studies, retrieval cut hallucinations by 30 to 50 percent, and combining ' +
            'retrieval with verification outperformed single methods. Human review reached larger reductions but ' +
            'scaled poorly.'
    },
    {
        setup: 'An architect proposes a multi-stage retrieval pipeline with summarization trees and agent reading.',
        question: 'How did such pipelines compare with a simple baseline under equal token budgets?',
        a: 'They beat the baseline by a wide margin',
        b: 'They failed on every benchmark tested',
        c: 'They matched or lost to simple ordered retrieval',
        e: 'They won only on short documents',
        mmr: 400,
        tags: ['Context Selection', 'Architecture'],
        explanation: 'Under matched token budgets, a simple retrieve-then-read method that keeps passages in their ' +
            'original order matched or beat two elaborate multi-stage pipelines on long-context QA. Added ' +
            'complexity has to earn its place with measured gains.'
    },
    {
        setup: 'Your research tool recommends papers by cosine similarity of embeddings. That score measures how ' +
            'closely two vectors point the same way.',
        question: 'What do audits find about what that score captures?',
        a: 'Full meaning, including fine relevance',
        b: 'Only exact word overlap',
        c: 'Broad topic more than task relevance',
        e: 'Author identity and publication year',
        mmr: 400,
        tags: ['Search & Ranking', 'Relevance'],
        explanation: 'A 2026 audit of four embedding models found that only 15 to 21 percent of top-10 neighbors ' +
            'shared the query\'s research agenda, though most shared its field. Other work shows cosine scores can ' +
            'be arbitrary for some learned embeddings. Similarity finds the topic; relevance needs another signal.'
    },
    {
        setup: 'On long-document tasks, a team samples five answers and keeps the most common one. The method is ' +
            'called self-consistency.',
        question: 'What did a study find this voting does on long inputs?',
        a: 'Improves accuracy as much as on short inputs',
        b: 'Has no effect either way',
        c: 'Degrades accuracy instead of improving it',
        e: 'Improves accuracy only for small models',
        mmr: 400,
        tags: ['Long Context & Placement', 'Sampling'],
        explanation: 'Self-consistency helps on short tasks, but on long-context tasks one 2024 study found it ' +
            'degraded performance, because every sample shares the same positional bias and voting amplifies it. ' +
            'The damage grew with context length and with smaller models.'
    },
    {
        setup: 'Your team plans to grade citation support automatically instead of with human raters.',
        question: 'Where do automatic faithfulness metrics fall short?',
        a: 'They cannot score any citation at all',
        b: 'They only fail on non-English text',
        c: 'Telling partial support from full or none',
        e: 'They overrate citations from long sources',
        mmr: 400,
        tags: ['Grounding in Sources', 'Faithfulness Metrics'],
        explanation: '2024 comparisons against human judgment found no single faithfulness metric best, and the best struggled to separate partial support from full or none. A 2026 study found RAGAs faithfulness of limited reliability.'
    },
    {
        setup: 'You compare a model\'s answers with and without web search added.',
        question: 'How did adding search change its language?',
        a: 'It added more hedging and caveats',
        b: 'It made no change to the wording',
        c: 'It cut hedging while keeping confident language',
        e: 'It made answers longer and more cautious',
        mmr: 400,
        tags: ['Grounding in Sources', 'Hedging'],
        explanation: 'A 2026 study of 11,000 queries over five systems found adding search reduced hedging by up to 60 percent while preserving confident language. A grounded answer can sound more certain than its sources justify.'
    },
    {
        setup: 'You plan to train a model to judge whether each claim is supported by its cited evidence.',
        question: 'How hard did a 2024 benchmark find this task?',
        a: 'Solved, at over 99 percent accuracy',
        b: 'Easy for any general model zero-shot',
        c: 'Hard, near 80 percent F1 when fine-tuned',
        e: 'Impossible, at chance for every model',
        mmr: 400,
        tags: ['Grounding in Sources', 'Attribution'],
        explanation: 'AttributionBench, compiled from existing attribution datasets, found a fine-tuned GPT-3.5 reached only about 80 percent macro-F1. Most errors came from missed nuance and from information the model did not see.'
    },
    {
        setup: 'Two teams index the same embeddings with HNSW, inserting the vectors in different orders.',
        question: 'What did a 2024 study find about their recall?',
        a: 'Insertion order cannot change the recall',
        b: 'Only the embedding dimension matters here',
        c: 'Recall shifted by up to 12 points',
        e: 'Recall always equals exact search',
        mmr: 400,
        tags: ['Search & Ranking', 'Index Recall'],
        explanation: 'A 2024 study using the default parameters of popular vector databases found HNSW recall against exact search tracks intrinsic dimensionality and insertion order, shifting by up to 12 points and reordering model rankings by up to three places.'
    },
    {
        setup: 'Your team assumes any modern embedding model beats BM25 zero-shot on Dutch documents.',
        question: 'What did a 2024 Dutch benchmark find?',
        a: 'Every dense model beat BM25 easily',
        b: 'No dense model came close to BM25',
        c: 'Only the larger dense models beat it',
        e: 'BM25 failed on every Dutch dataset',
        mmr: 400,
        tags: ['Search & Ranking', 'Zero-Shot Embeddings'],
        explanation: 'E5 in 2022 was the first unsupervised model to beat BM25 on BEIR, but in a 2024 Dutch benchmark only the larger dense models did. Smaller multilingual models still fell behind.'
    },
    {
        setup: 'Your retrieval must serve eleven languages, with no training data in most of them.',
        question: 'Which retrieval design did multilingual studies favor?',
        a: 'Dense retrieval alone, tuned on English',
        b: 'Keyword search alone, with stemming',
        c: 'Keyword and dense retrieval combined',
        e: 'Whichever model has the most parameters',
        mmr: 400,
        tags: ['Search & Ranking', 'Multilingual'],
        explanation: 'Studies from 2021 to 2023 found combining keyword and dense retrieval beat either alone, most clearly out of domain and outside English. One study measured 20.4 percent relative gain over the dense model.'
    },
    {
        setup: 'A study prepends real heading paths to chunks, and tests shuffled headings as a placebo.',
        question: 'What did the preregistered ablation conclude?',
        a: 'Any prepended text helps equally',
        b: 'Heading paths hurt retrieval quality',
        c: 'Real headings helped, but only slightly',
        e: 'Only two-stage hierarchical retrieval helped',
        mmr: 400,
        tags: ['Chunking & Document Preparation', 'Headings'],
        explanation: 'A 2026 preregistered ablation on Wikipedia and QASPER found structure-aligned chunks with real heading paths beat contextualized windows and the placebo, with small effects. Naive two-stage hierarchical retrieval hurt.'
    },
    {
        setup: 'Your pipeline spends one LLM call per chunk to generate titles, keywords and summaries.',
        question: 'What did a preregistered study find this bought?',
        a: 'A large gain over any plain chunk',
        b: 'Better results only for dense retrievers',
        c: 'No measurable gain over a free section path',
        e: 'Lower cost than contextual retrieval and BM25',
        mmr: 400,
        tags: ['Chunking & Document Preparation', 'Enrichment'],
        explanation: 'A 2026 study with a committed analysis plan found per-chunk LLM enrichment showed no planned-comparison gain over a free section-path prefix under hybrid and BM25 retrieval. Structural chunks themselves did help.'
    },
    {
        setup: 'Your editors rewrite knowledge-base articles into the versions they believe will retrieve best.',
        question: 'How well did people judge retrievability in one study?',
        a: 'Engineers judged it far better than LLMs',
        b: 'LLMs judged it nearly perfectly',
        c: 'Neither people nor LLMs beat chance',
        e: 'Both agreed with retrieval nine times in ten',
        mmr: 400,
        tags: ['Chunking & Document Preparation', 'Retrievability'],
        explanation: 'A 2026 study had five engineers and five LLMs pick which of two document versions would retrieve better. Majority decisions fell at or below chance, so retrievability has to be measured, not judged by reading.'
    },
    {
        setup: 'You attach confidence scores and structured records to every retrieved passage before generation.',
        question: 'What did a study of 24,000 responses find?',
        a: 'Richer context always gave better answers',
        b: 'Only frontier models used the scores',
        c: 'Most of the enrichment reduced accuracy',
        e: 'Every model ignored the confidence scores',
        mmr: 400,
        tags: ['Context Selection', 'Context Enrichment'],
        explanation: 'A 2026 study over six benchmarks and four models found most enrichment reduced accuracy, and models told to use confidence scores complied yet answered worse. Aligned metadata let a smaller model beat a frontier one by 19 F1 points.'
    },
    {
        setup: 'A team prunes from the retrieval corpus the facts that the model already answers correctly.',
        question: 'What happened to quality and retrieval speed?',
        a: 'Quality collapsed on the pruned questions',
        b: 'Speed fell because the index grew',
        c: 'Little quality loss and faster retrieval',
        e: 'Quality rose by over twenty points',
        mmr: 400,
        tags: ['Context Selection', 'Corpus Pruning'],
        explanation: 'A 2025 study pruned 30 percent of a Wikipedia corpus, sped retrieval by 27 percent and lost under 2 points. Redundant knowledge had hurt questions the model could answer alone.'
    },
    {
        setup: 'You remove exact duplicate chunks before they reach the prompt, across two very different corpora.',
        question: 'Where did deduplication save the most context?',
        a: 'On clean academic benchmark corpora',
        b: 'Equally on every kind of corpus',
        c: 'On enterprise-style document patterns',
        e: 'Nowhere, since duplicates never occur',
        mmr: 400,
        tags: ['Context Selection', 'Deduplication'],
        explanation: 'A 2026 study found byte-exact deduplication cut 24.03 percent of context on enterprise patterns against 0.16 percent on BEIR, with no measurable quality loss across Gemini 2.5 Flash, Claude Sonnet 4.6, Llama 3.3 70B and GPT-5.1.'
    },
    {
        setup: 'Your team reproduces a lost-in-the-middle result using only twenty test topics.',
        question: 'What did a reproducibility study warn about this?',
        a: 'Topic count has no effect on the result',
        b: 'More topics always hide the effect',
        c: 'Small topic sets can mask or exaggerate it',
        e: 'Only proprietary models show the effect',
        mmr: 400,
        tags: ['Long Context & Placement', 'Test Design'],
        explanation: 'A 2026 SIGIR reproducibility study found topic sampling a major source of variance: small topic sets can mask or exaggerate ordering effects. It also found idealized results did not always transfer to retriever-fed pipelines.'
    },
    {
        setup: 'Your vendor says a 1M-token window makes your retrieval pipeline obsolete.',
        question: 'What do 2023 to 2025 comparisons conclude?',
        a: 'Long context now wins for every task',
        b: 'Retrieval now wins for every task',
        c: 'The better choice depends on model and task',
        e: 'Both now perform identically everywhere',
        mmr: 400,
        tags: ['Long Context & Placement', 'Long Context or Retrieval'],
        explanation: 'Comparisons from 2023 to 2025 found no general winner: model size, long-context ability, context length, task type and the retrieved chunks decided it. In 2024, retrieval with many chunks beat direct long context on the same 70B models.'
    },
    {
        setup: 'Your model retrieves every relevant fact, and you pad the rest of the input with whitespace.',
        question: 'What happened to accuracy as the padding grew?',
        a: 'Nothing, since whitespace carries no meaning',
        b: 'It rose, because the facts stood out',
        c: 'It fell, though every fact was present',
        e: 'It fell only for math problems',
        mmr: 400,
        tags: ['Long Context & Placement', 'Input Length'],
        explanation: 'A 2025 study across five models including GPT-4o found input length alone degraded performance by 13.9 to 85 percent, even with perfect retrieval and whitespace padding, all within the claimed window.'
    },
    {
        setup: 'Your IDE completion must stay under 200 ms while using cross-file context.',
        question: 'What did a production deployment at Ant Group find?',
        a: 'Cross-file context cannot fit that budget',
        b: 'Only similar-code context raised acceptance',
        c: 'Mixed context raised acceptance by 18 percent',
        e: 'Acceptance fell once context was added',
        mmr: 400,
        tags: ['Code & Repository Context', 'Production Completion'],
        explanation: 'A 2026 report at Ant Group, serving over 10,000 developers, combined dependency context from static analysis with similar-code context. It raised completion acceptance by 18 percent within a 200 ms budget and used a quarter of baseline tokens.'
    },
    {
        setup: 'A team must choose between a far larger code model and a small one trained to use repository context.',
        question: 'What did 2023 studies find about the small one?',
        a: 'It always loses to the larger model',
        b: 'It needs the larger model to rerank',
        c: 'It can outperform the much larger model',
        e: 'It only wins on documentation tasks',
        mmr: 400,
        tags: ['Code & Repository Context', 'Small Models'],
        explanation: 'A 2023 study trained a model with repository context that beat the 73 times larger CodeGen-16B on single-line completion. Another 2023 study let a 1.1B model with static-analysis guidance beat text-davinci-003 on compilation.'
    },
    {
        setup: 'For project-specific completion, imports for the needed internal APIs often do not exist yet.',
        question: 'Which retrieved context beat similar code snippets?',
        a: 'The full text of the open file only',
        b: 'Random functions from the same project',
        c: 'Inferred internal API usage information',
        e: 'Public documentation of the language',
        mmr: 400,
        tags: ['Code & Repository Context', 'Internal APIs'],
        explanation: 'A 2025 study inferred internal API information without relying on import statements, and beat similar-code retrieval by 22.72 percent relative in exact match on CrossCodeEval and a new benchmark.'
    },
];
exports.default = contextRetrievalStaffQuestions;
