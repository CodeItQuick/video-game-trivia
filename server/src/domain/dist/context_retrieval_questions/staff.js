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
    {
        setup: 'Your team wants to design all robustness into a retrieval system before launch.',
        question: 'What did engineering case studies conclude about robustness?',
        a: 'It can be fully specified up front',
        b: 'It depends only on the model chosen',
        c: 'It evolves through use, not up front',
        e: 'It is irrelevant for internal tools',
        mmr: 400,
        tags: ['Grounding in Sources', 'Robustness'],
        explanation: 'A 2024 experience report from three case studies on ChatGPT-era models concluded that a retrieval system can be validated only in operation, and that its robustness evolves rather than being designed in at the start.'
    },
    {
        setup: 'A 2024 medical benchmark gives GPT-3.5 and Mixtral retrieval over medical sources.',
        question: 'How did they compare with GPT-4 without it?',
        a: 'They stayed far below GPT-4',
        b: 'Retrieval made them worse',
        c: 'They rose to about GPT-4 level',
        e: 'Only Mixtral improved at all',
        mmr: 400,
        tags: ['Grounding in Sources', 'Smaller Models'],
        explanation: 'A 2024 medical benchmark found retrieval lifted GPT-3.5 and Mixtral to GPT-4 level. In 2022, a retrieval-augmented model beat a 540B model by 3 points with 50 times fewer parameters.'
    },
    {
        setup: 'You fine-tune a single-vector embedding model on a LIMIT-style dataset to fix its failures.',
        question: 'What did a 2026 study find on MS MARCO afterwards?',
        a: 'More training data fixed everything',
        b: 'No change on MS MARCO',
        c: 'A drop of over 40 percent',
        e: 'It matched a multi-vector model',
        mmr: 400,
        tags: ['Search & Ranking', 'Forgetting'],
        explanation: 'A 2026 study found fine-tuning single-vector models on LIMIT-like data caused catastrophic forgetting, with MS MARCO performance dropping by more than 40 percent, while multi-vector models forgot little.'
    },
    {
        setup: 'A benchmark traces where vector search loses quality between distance metrics and the real task.',
        question: 'Which source of loss did it name?',
        a: 'Network latency between data centers',
        b: 'Disk speed on the index server',
        c: 'Distances that poorly reflect task relevance',
        e: 'The order of the user\'s keystrokes',
        mmr: 400,
        tags: ['Search & Ranking', 'Information Loss'],
        explanation: 'A 2025 benchmark of 13 vector search methods named embedding loss, metric misuse where distances poorly reflect task relevance, and sensitivity to data distribution as the sources of end-to-end degradation.'
    },
    {
        setup: 'You can scale the retriever\'s strength or the generator\'s effort, for factoid and multi-hop questions.',
        question: 'What did a 2026 study find about both returns?',
        a: 'Both rose linearly without limit',
        b: 'Only generator effort ever helped',
        c: 'Both showed diminishing, uneven returns',
        e: 'Neither changed answer quality',
        mmr: 400,
        tags: ['Search & Ranking', 'Diminishing Returns'],
        explanation: 'A 2026 study across three LLM families and four QA benchmarks found stronger retrieval generally beat more generation effort, but both showed diminishing and non-monotonic returns, so higher-complexity settings were not uniformly better.'
    },
    {
        setup: 'Your evaluation of a new retriever uses only datasets from its own training domain.',
        question: 'What does the BEIR finding warn about this evaluation?',
        a: 'In-domain results transfer to every domain',
        b: 'BM25 cannot be used as a baseline',
        c: 'Out-of-domain results can fall below BM25',
        e: 'Training domain has no effect on scores',
        mmr: 400,
        tags: ['Search & Ranking', 'Out-of-Domain Evaluation'],
        explanation: 'BEIR in 2021 found dense retrievers trained on one domain often fell below BM25 on another, across 18 datasets, and the finding replicated in 11 languages and in Dutch. Evaluate out of domain before deployment.'
    },
    {
        setup: 'Your review of semantic chunking studies finds one big win, against naive character windows.',
        question: 'Why does the baseline decide the verdict?',
        a: 'Character windows are the fairest baseline',
        b: 'Semantic chunking always wins anyway',
        c: 'Against token windows the gain disappears',
        e: 'The baseline never affects the verdict',
        mmr: 400,
        tags: ['Chunking & Document Preparation', 'Baselines'],
        explanation: 'Studies from 2024 to 2026 found semantic chunking did not consistently beat fixed token windows enough to justify its cost, while content-aware chunking beat naive character windows clearly. The ledger keeps the general claim contested for that reason.'
    },
    {
        setup: 'Your pipeline converts PDFs with a strong tool, but adds no metadata and splits naively.',
        question: 'What did a 2026 conversion study find mattered more?',
        a: 'Only the choice of conversion tool',
        b: 'Only the language model\'s size',
        c: 'Metadata and hierarchy-aware chunking',
        e: 'Neither, since PDFs convert cleanly',
        mmr: 400,
        tags: ['Chunking & Document Preparation', 'Conversion and Structure'],
        explanation: 'A 2026 study over 21 pipeline configurations on 1,706 pages found metadata enrichment and hierarchy-aware chunking contributed more to accuracy than the conversion framework alone.'
    },
    {
        setup: 'A 2025 chemistry benchmark varies overlap across 41 embedding models and five chunkers.',
        question: 'Which overlap setting was generally favored?',
        a: 'Very high overlap of over half',
        b: 'Overlap that varies per document',
        c: 'A low amount of overlap',
        e: 'Overlap of exactly one sentence',
        mmr: 400,
        tags: ['Chunking & Document Preparation', 'Overlap Settings'],
        explanation: 'A 2025 chemistry benchmark found embedding choice drove the largest differences and low overlap was generally favored. A 2026 end-to-end study found overlap gave no measurable benefit and raised indexing cost.'
    },
    {
        setup: 'A controlled study varies whether retrieved documents are duplicates, paraphrases or different genres.',
        question: 'What drove the gain from the diverse set?',
        a: 'More relevant answers being available',
        b: 'The longer total context length',
        c: 'The variety of document genres alone',
        e: 'The model\'s prior knowledge',
        mmr: 400,
        tags: ['Context Selection', 'Genre Diversity'],
        explanation: 'A 2026 controlled study on fictional QA found diverse documents improved correctness by 17 to 47 percent, driven by the variety of genres alone and not by more relevant answers being available. Duplicates and paraphrases did not help.'
    },
    {
        setup: 'Your offline tests use oracle passages, while production uses a real retriever.',
        question: 'Why can position findings from the tests mislead?',
        a: 'Real retrievers return only relevant passages',
        b: 'Oracle passages are always in the middle',
        c: 'Real retrievers rank distractors highly too',
        e: 'Production models have no position bias',
        mmr: 400,
        tags: ['Context Selection', 'Oracle Tests'],
        explanation: 'A 2025 study found current retrievers bring highly distracting passages to the top ranks, with over 60 percent of queries holding one in the top 10, so idealized position results do not transfer directly.'
    },
    {
        setup: 'Your framework offers a diversification switch, and earlier studies disagree about it.',
        question: 'What explained the disagreement in a 2026 study?',
        a: 'Differences in the language model\'s size',
        b: 'Random noise in small benchmarks',
        c: 'How redundant the candidate pool was',
        e: 'Whether answers were judged by humans',
        mmr: 400,
        tags: ['Context Selection', 'Diversification'],
        explanation: 'A 2026 study found the effect of diversification depended mainly on candidate-pool redundancy and on how many distinct pieces of evidence a query needs. It harmed clean pools and helped redundant multi-evidence ones.'
    },
    {
        setup: 'A paper reports that reordering passages for position bias gives large gains on oracle setups.',
        question: 'What did a study of real pipelines find instead?',
        a: 'The gains were even larger in production',
        b: 'Reordering caused every answer to fail',
        c: 'No gain over random shuffling',
        e: 'Gains only for single-passage prompts',
        mmr: 400,
        tags: ['Long Context & Placement', 'Oracle Gains'],
        explanation: 'A 2025 study found position effects marginal in real pipelines because distracting passages also sit at favored ranks, and position-based reordering did no better than random shuffling. A 2026 reproduction found idealized results did not always transfer.'
    },
    {
        setup: 'Your team concludes from padding experiments that any extra context hurts accuracy.',
        question: 'Which study result contradicts that general conclusion?',
        a: 'Self-consistency gains on long inputs',
        b: 'Faster answers from longer inputs',
        c: 'Text-to-SQL gains from relevant extra context',
        e: 'Lower costs from long prompts',
        mmr: 400,
        tags: ['Long Context & Placement', 'Relevant Extra Context'],
        explanation: 'A 2025 study found Gemini 1.5 Pro did not get lost in extra schema, examples and hints for text-to-SQL, and accuracy rose. Extra context that is all relevant behaves differently from padding.'
    },
    {
        setup: 'You plan compute for a long-context retrieval system under a fixed budget.',
        question: 'What did inference scaling research model for this?',
        a: 'That more documents always beat more steps',
        b: 'That compute has no effect on quality',
        c: 'The best split of compute for a budget',
        e: 'That only model size predicts quality',
        mmr: 400,
        tags: ['Long Context & Placement', 'Compute Allocation'],
        explanation: 'A 2024 study found near-linear gains with optimally allocated inference compute, and built a model that predicts the best allocation of documents and generation steps for a given budget, with up to 58.9 percent gains.'
    },
    {
        setup: 'Your private-library assistant retrieves accurate API documentation, yet generated calls still fail.',
        question: 'What did 2026 studies add to fix this?',
        a: 'More documentation of the same kind',
        b: 'A larger context window only',
        c: 'Usage learned from training or execution',
        e: 'Removing documentation from the prompt',
        mmr: 400,
        tags: ['Code & Repository Context', 'Beyond Documentation'],
        explanation: 'Two 2026 studies found documentation tells a model what to call more than how. One taught usage through synthesized training data, and another accumulated usage guidelines from execution feedback, each with large gains.'
    },
    {
        setup: 'Your library deprecated an API, and the update notes are in the retrieved context.',
        question: 'What raised executable code in a study of API updates?',
        a: 'Hiding the update notes from the model',
        b: 'Shorter prompts with no documentation',
        c: 'Structured documentation and self-reflection',
        e: 'Lowering the sampling temperature to zero',
        mmr: 400,
        tags: ['Code & Repository Context', 'Deprecations'],
        explanation: 'A 2026 study of 270 API updates across 11 models found structured documentation and larger models improved adoption of the update, and self-reflection raised executable code by 11 percent, though outdated patterns persisted.'
    },
    {
        setup: 'A benchmark gives seven models oracle context for repository-level output prediction.',
        question: 'What did the best model reach even then?',
        a: 'Nearly 100 percent on every task',
        b: 'Under 10 percent on every task',
        c: 'About 69 percent on Pass@1',
        e: 'Exactly the same as with no context',
        mmr: 400,
        tags: ['Code & Repository Context', 'Oracle Context'],
        explanation: 'A 2026 benchmark found the best of seven models reached only 69.1 percent Pass@1 on output prediction even with oracle context, and longer contexts did not consistently improve results because of noise.'
    },
    {
        setup: 'Your system predicts per question whether retrieval will help, using only post-retrieval signals.',
        question: 'What did 2026 studies find about such predictors?',
        a: 'They cannot beat retrieving every time',
        b: 'They need the model\'s internal weights',
        c: 'They improve answers over always retrieving',
        e: 'They only work without a retriever',
        mmr: 400,
        tags: ['Grounding in Sources', 'Retrieval Prediction'],
        explanation: '2026 studies found post-retrieval query performance prediction correlated with answer quality, and selective retrieval guided by such predictors beat retrieving for every query, with the largest gains on hard queries.'
    },
    {
        setup: 'You choose a generator for a retrieval system that must flag contradictory sources.',
        question: 'Is picking the largest model enough to ensure faithfulness?',
        a: 'Yes, faithfulness rises with size',
        b: 'Yes, but only for English sources',
        c: 'No, larger was not reliably more faithful',
        e: 'No, smaller models are always better',
        mmr: 400,
        tags: ['Grounding in Sources', 'Model Scale'],
        explanation: 'FaithEval in 2024 tested unanswerable, inconsistent and counterfactual contexts across open and proprietary models and found even state-of-the-art models struggled, and larger models were not necessarily more faithful.'
    },
    {
        setup: 'Your evaluation of query rewriting used one prompt and small quantized local models.',
        question: 'How far does a no-gain result generalize?',
        a: 'To every rewriter and every model',
        b: 'To all cloud models in production',
        c: 'Only to that setup, not rewriting in general',
        e: 'To any task that uses retrieval',
        mmr: 400,
        tags: ['Search & Ranking', 'Generalizing Results'],
        explanation: 'A 2026 study of 12 quantized local generators found same-model rewriting with the tested prompt did not beat standard retrieval and added latency. Its bound is one prompt on a reduced corpus, so it does not settle rewriting in general.'
    },
    {
        setup: 'Two embedding models trade places on a benchmark when exact search is swapped for HNSW.',
        question: 'What did a 2024 study find about such rank changes?',
        a: 'They cannot occur with good parameters',
        b: 'They come from tokenizer differences only',
        c: 'HNSW reordered rankings by up to three',
        e: 'They only occur on image data',
        mmr: 400,
        tags: ['Search & Ranking', 'Rank Changes'],
        explanation: 'A 2024 study found that running popular benchmarks with HNSW instead of exact KNN shifted model rankings by up to three positions, and that recall depended on intrinsic dimensionality and insertion order.'
    },
    {
        setup: 'A 2020 dense passage retriever beat BM25 by 9 to 19 points on open-domain questions.',
        question: 'Why did dense retrieval win in that study?',
        a: 'It searched a bigger corpus',
        b: 'It was tested out of domain',
        c: 'It was trained on in-domain questions',
        e: 'BM25 was misconfigured in that study',
        mmr: 400,
        tags: ['Search & Ranking', 'Why Dense Won'],
        explanation: 'The 2020 BERT-based dual encoder was trained on questions from the same domain it was tested on. That in-domain training is the boundary: BEIR later found dense retrievers often fall below BM25 out of domain.'
    },
    {
        setup: 'Your neighbor-expansion policy recovers evidence split across chunk boundaries.',
        question: 'What cost did a 2026 study weigh against the gain?',
        a: 'A loss of recall on whole chunks',
        b: 'A switch to a different embedding',
        c: 'Extra tokens, kept low by selective expansion',
        e: 'Loss of all citation links',
        mmr: 400,
        tags: ['Chunking & Document Preparation', 'Expansion Cost'],
        explanation: 'A 2026 study found static windowing and parent retrieval improve recall at a significant token cost. Its selective expansion reached 92.8 percent recall on boundary-split queries with 22.9 percent fewer chunks than static windowing.'
    },
    {
        setup: 'A benchmark of seven embedding models finds the larger ones less stable across domains.',
        question: 'What did it find about smaller embedding models?',
        a: 'They failed outside their training domain',
        b: 'They needed semantic chunking to work',
        c: 'They held steadier across domains',
        e: 'They matched only on finance texts',
        mmr: 400,
        tags: ['Chunking & Document Preparation', 'Cross-Domain Stability'],
        explanation: 'A 2025 benchmark of 90 chunker and model pairs across seven arXiv domains found smaller embeddings delivered more stable cross-domain performance than larger ones, and sentence splitting consistently beat other heuristics.'
    },
    {
        setup: 'Your context-enriched chunks cost far more to build than late-chunked embeddings.',
        question: 'What did that extra cost buy in a 2025 comparison?',
        a: 'Lower relevance and completeness',
        b: 'Nothing measurable at all',
        c: 'Better semantic coherence',
        e: 'Faster query latency only',
        mmr: 400,
        tags: ['Chunking & Document Preparation', 'Context Cost'],
        explanation: 'A 2025 comparison found contextual retrieval preserved semantic coherence more effectively at greater computational cost, while late chunking was more efficient but sacrificed relevance and completeness.'
    },
    {
        setup: 'A university builds structure-aware chunks that keep table rows and nested headers together.',
        question: 'What did a RAGAS evaluation find against standard chunking?',
        a: 'Lower answer accuracy than baselines',
        b: 'No change in retrieval relevance',
        c: 'The highest answer accuracy tested',
        e: 'Gains only on text paragraphs',
        mmr: 400,
        tags: ['Chunking & Document Preparation', 'Nested Headers'],
        explanation: 'A 2026 study on table-rich course documents found structure-aware chunking reached the highest answer accuracy, 0.73, and improved retrieval relevance and contextual precision over standard parsing and chunking.'
    },
    {
        setup: 'Recent papers claim that token pruning beats extractive compression on long contexts.',
        question: 'What did a standardized 2024 comparison find instead?',
        a: 'Token pruning won on every task',
        b: 'Abstractive summaries won on every task',
        c: 'Extractive often beat token pruning',
        e: 'No method preserved any accuracy',
        mmr: 400,
        tags: ['Context Selection', 'Pruning Claims'],
        explanation: 'A 2024 standardized characterization found, despite recent claims, that token pruning often lagged extractive compression, which allowed up to 10 times compression with minimal degradation. Gains on summarization were marginal.'
    },
    {
        setup: 'Your profiler predicts a latency break-even point for prompt compression on each GPU.',
        question: 'What can compression also enable beyond speed?',
        a: 'Training a new model from scratch',
        b: 'Removing the need for retrieval',
        c: 'Moving workloads to commodity GPUs',
        e: 'Longer answers at the same cost',
        mmr: 400,
        tags: ['Context Selection', 'Memory Savings'],
        explanation: 'A 2026 study found effective compression can reduce memory enough to move workloads from data center GPUs to commodity cards with about 0.3 seconds added latency, and that speed-ups appear only in a matched operating window.'
    },
    {
        setup: 'A paper credits its gain to a clever reformulation of retrieved text.',
        question: 'What control did a 2026 study say such claims need?',
        a: 'A larger test set of questions',
        b: 'A second language model judge',
        c: 'Control for whether answers were retained',
        e: 'A comparison with no retrieval at all',
        mmr: 400,
        tags: ['Context Selection', 'Retention Control'],
        explanation: 'A 2026 comparison found answer retention the primary determinant of accuracy, so gains credited to specific transformations can be partly explained by how well they preserve answer-bearing content. Only a retention control settles it.'
    },
    {
        setup: 'Your system runs the generator under several retrieval orders and clusters the results.',
        question: 'What problem is this designed to reduce?',
        a: 'Slow retrieval from large indexes',
        b: 'Answers that change with document order',
        c: 'Missing documents in the corpus',
        e: 'High cost of embedding models',
        mmr: 400,
        tags: ['Long Context & Placement', 'Permutation Sensitivity'],
        explanation: 'A 2026 study found answers varied substantially across permutations of the top-5 retrieved set, even with the gold document first, and ran the generator under multiple orders to stabilize the answer.'
    },
    {
        setup: 'You re-examine an industry claim about context size using a retriever, not oracle documents.',
        question: 'What did a 2026 reproduction find about such conclusions?',
        a: 'They transfer unchanged to real pipelines',
        b: 'Context size never matters in practice',
        c: 'Idealized results do not always transfer',
        e: 'Only proprietary models change behavior',
        mmr: 400,
        tags: ['Long Context & Placement', 'Idealized Setups'],
        explanation: 'A 2026 SIGIR reproducibility study found retrieval order and context size interact strongly with retrieval quality and model choice, so conclusions from idealized setups do not always transfer to real pipelines.'
    },
    {
        setup: 'A medical team counters lost in the middle without changing model weights.',
        question: 'Which approach did a 2025 study evaluate?',
        a: 'Fine-tuning on position-shuffled data',
        b: 'Sampling five answers and voting',
        c: 'Map-reduce over the context parts',
        e: 'Doubling the context window size',
        mmr: 400,
        tags: ['Long Context & Placement', 'Weight-Free Fixes'],
        explanation: 'A 2025 study proposed a map-reduce strategy for medical QA that answers over smaller parts of the retrieved context and then combines them, reducing lost-in-the-middle errors across several LLM backbones without weight changes.'
    },
    {
        setup: 'Your team compares static-analysis guidance with simply using a larger code model.',
        question: 'What did a 2023 study show is possible?',
        a: 'Guidance never beats a larger model',
        b: 'Guidance only helps dynamic languages',
        c: 'A guided small model won',
        e: 'Guidance lowered compilation rates',
        mmr: 400,
        tags: ['Code & Repository Context', 'Guided Decoding'],
        explanation: 'A 2023 study let static analysis monitor decoding for type-consistent dereferences, and SantaCoder-1.1B then beat text-davinci-003 on compilation rate and next-identifier match.'
    },
    {
        setup: 'You design a context collection pipeline for a code completion challenge.',
        question: 'Which factors did a 2025 study highlight?',
        a: 'Model size, temperature and latency',
        b: 'Language, license and repository age',
        c: 'Granularity, ordering and hybrid strategies',
        e: 'Comments, tests and documentation',
        mmr: 400,
        tags: ['Code & Repository Context', 'Collection Pipelines'],
        explanation: 'A 2025 study in the ASE Context Collection Challenge found the amount and order of context significantly influenced completion, and highlighted retrieval granularity, ordering and hybrid strategies for context collection.'
    },
    {
        setup: 'Your private library\'s examples vary widely in complexity, readability and correctness.',
        question: 'What did a 2026 study find about example quality?',
        a: 'Any example helps equally',
        b: 'Only correctness has any effect',
        c: 'Moderate complexity and correctness helped most',
        e: 'Longer examples always helped more',
        mmr: 400,
        tags: ['Code & Repository Context', 'Example Quality'],
        explanation: 'A 2026 study across five private-library benchmarks found the best examples showed moderate complexity, semantic correctness and step-by-step execution patterns, and enhancing examples gave up to 22 percent accuracy gains.'
    },
    {
        setup: 'You want a meta-analysis to settle how much retrieval augmentation helps.',
        question: 'Why did a 2025 systematic review not run one?',
        a: 'Too few studies existed',
        b: 'All studies agreed exactly',
        c: 'The results were too heterogeneous',
        e: 'Funding rules prevented it',
        mmr: 400,
        tags: ['Grounding in Sources', 'Meta-Analysis'],
        explanation: 'A 2025 PRISMA review of 128 studies synthesized descriptively because designs and metrics were too heterogeneous for a meta-analysis, and evaluation remained overlap-heavy.'
    },
    {
        setup: 'You choose one automatic metric to audit citation quality across your whole product.',
        question: 'What did 2024 comparisons find about single metrics?',
        a: 'One metric was best everywhere',
        b: 'All metrics matched human judgment',
        c: 'No single metric was consistently best',
        e: 'Metrics only fail on short answers',
        mmr: 400,
        tags: ['Grounding in Sources', 'Single Metrics'],
        explanation: '2024 comparisons of faithfulness metrics against human judgments, using correlation, classification and retrieval evaluation, found no single metric consistently best across evaluations.'
    },
    {
        setup: 'A 2023 study ran OpenAI embeddings with HNSW in Lucene on MS MARCO.',
        question: 'What practice did it argue against?',
        a: 'Using existing search infrastructure',
        b: 'Using HNSW indexes at all',
        c: 'A dedicated vector store by default',
        e: 'Using OpenAI embeddings for search',
        mmr: 400,
        tags: ['Search & Ranking', 'Vector Stores'],
        explanation: 'A 2023 study argued from a cost-benefit view that there is no compelling reason to add a dedicated vector store to a modern AI stack, because Lucene HNSW indexes served OpenAI embeddings adequately.'
    },
    {
        setup: 'Your architecture review asks where vector index choice actually matters.',
        question: 'Where did 2026 studies place its effect?',
        a: 'On answer correctness above all',
        b: 'On faithfulness of citations',
        c: 'On latency and cost, not quality',
        e: 'On the choice of embedding model',
        mmr: 400,
        tags: ['Search & Ranking', 'Index Effects'],
        explanation: '2026 studies found index selection had a negligible impact on quality metrics and that HNSW matched exact search, while index choice still mattered for latency, storage and cost.'
    },
    {
        setup: 'Your system uses one retriever and one generator for factoid and multi-hop questions.',
        question: 'Which spend gave larger gains in a 2026 study?',
        a: 'More generation effort per answer',
        b: 'Neither, since gains were identical',
        c: 'A stronger retriever, generally',
        e: 'Longer prompts with no retrieval',
        mmr: 400,
        tags: ['Search & Ranking', 'Spending Choices'],
        explanation: 'A 2026 study across three LLM families and four QA benchmarks found stronger retrieval generally yielded larger gains than increased generation effort, though both showed diminishing and non-monotonic returns.'
    },
    {
        setup: 'You benchmark Stella and Snowflake embeddings across several chunk sizes.',
        question: 'What did a 2025 study find about their chunk preferences?',
        a: 'Both preferred the same size',
        b: 'Neither was affected by chunk size',
        c: 'Stella liked larger chunks, Snowflake smaller',
        e: 'Both preferred chunks of one sentence',
        mmr: 400,
        tags: ['Chunking & Document Preparation', 'Model Preferences'],
        explanation: 'A 2025 multi-dataset study found Stella benefited from larger chunks while Snowflake did better with smaller ones, so embedding models differ in which chunk size suits them.'
    },
    {
        setup: 'Your index uses propositions, and your users start asking multi-hop questions.',
        question: 'What does a 2025 granularity study predict?',
        a: 'Propositions will keep their full lead',
        b: 'Accuracy will collapse to zero',
        c: 'The proposition advantage will fade',
        e: 'Recall will drop below passages',
        mmr: 400,
        tags: ['Chunking & Document Preparation', 'Multi-Hop Shift'],
        explanation: 'A 2025 study found proposition-level indexing helped single-hop questions, but on HotpotQA multi-hop questions passage-level retrieval was comparable or slightly better, since broader units help reasoning across evidence.'
    },
    {
        setup: 'You weigh per-chunk LLM enrichment against contextual retrieval for a documentation corpus.',
        question: 'How did their input token costs compare in one study?',
        a: 'Enrichment cost far more tokens',
        b: 'They cost exactly the same',
        c: 'Contextual retrieval cost several times more',
        e: 'Neither used any input tokens',
        mmr: 400,
        tags: ['Chunking & Document Preparation', 'Token Costs'],
        explanation: 'A 2026 study found per-chunk enrichment used about 1,000 input tokens per chunk, against 5,520 to 9,825 for contextual retrieval, and neither beat a free section-path prefix in the planned comparisons.'
    },
    {
        setup: 'Your retriever\'s nDCG improved, but answers got worse after you added more passages.',
        question: 'How did a 2026 study explain such results?',
        a: 'Higher nDCG always means better answers',
        b: 'The generator was misconfigured',
        c: 'Redundancy and conflicts destabilize generation',
        e: 'More passages always help answers',
        mmr: 400,
        tags: ['Context Selection', 'Worse With More'],
        explanation: 'A 2026 study found retrieval relevance metrics correlate weakly with end-to-end QA quality and can turn negative under multi-passage injection, where redundancy and mild conflicts destabilize generation.'
    },
    {
        setup: 'Chinese text needs fewer extra tokens than many languages, yet compression still hurts it.',
        question: 'What did a 2026 audit find tracks the damage?',
        a: 'The language\'s token premium',
        b: 'The compressor\'s architecture',
        c: 'The compressor\'s supervision data',
        e: 'The target model\'s vendor',
        mmr: 400,
        tags: ['Context Selection', 'Supervision Data'],
        explanation: 'A 2026 audit found the cross-lingual gap tracked the compressors\' supervision data, not architecture: English-trained compressors showed it, deterministic methods did not, and a multilingually trained one showed none.'
    },
    {
        setup: 'Your evaluation uses a fictional QA set so the model cannot answer from memory.',
        question: 'Why did a 2026 redundancy study use such a set?',
        a: 'Fictional questions are easier to grade',
        b: 'Real datasets are too small',
        c: 'To rule out prior knowledge',
        e: 'To test translation quality',
        mmr: 400,
        tags: ['Context Selection', 'Fictional QA'],
        explanation: 'A 2026 study controlled for parametric knowledge with a fictional QA set, and found duplicates and paraphrases did not improve correctness while genre diversity did, by 17 to 47 percent.'
    },
    {
        setup: 'Your team cites the 2023 lost-in-the-middle paper to justify a prompt layout for a 2026 model.',
        question: 'What does the claim\'s boundary require you to check?',
        a: 'Nothing, since the effect is universal',
        b: 'Only the model\'s vendor name',
        c: 'The model generation and fill level',
        e: 'Only the number of documents',
        mmr: 400,
        tags: ['Long Context & Placement', 'Generation Check'],
        explanation: 'Lost in the middle was first measured on 2023 models and replicated on GPT-4 and Claude 3 Opus in 2024, but a 2025 study found it strongest below half the window. Check the generation and the fill level before relying on it.'
    },
    {
        setup: 'Content teams try to get their pages cited first by AI answer engines.',
        question: 'Which levers proved most reproducible in 2026 studies?',
        a: 'Bold text and bullet formatting',
        b: 'Page length and word count',
        c: 'Topical relevance and list position',
        e: 'Brand names in the title',
        mmr: 400,
        tags: ['Long Context & Placement', 'Cited First'],
        explanation: 'A 2026 study of 252,000 trials over six LLMs found topical relevance and list position the biggest drivers of being cited first, and formatting-only edits had little impact.'
    },
    {
        setup: 'A testbed compares memory frameworks, a retrieval baseline and full-context forwarding.',
        question: 'How did the retrieval baseline do on cost?',
        a: 'Most expensive of all backends',
        b: 'Same cost as full context',
        c: 'Far cheaper at similar accuracy',
        e: 'Cheaper only on edge networks',
        mmr: 400,
        tags: ['Long Context & Placement', 'Memory Backends'],
        explanation: 'A 2026 testbed found a retrieval baseline matched the top accuracy cluster at 8.4 times lower total cost of ownership than a memory framework, and a 2026 cost model found long-context costs grow per call.'
    },
    {
        setup: 'A 2026 method builds partial dependency graphs on demand instead of one global graph.',
        question: 'What did it report against static-graph baselines?',
        a: 'Slower and less accurate',
        b: 'Identical speed and accuracy',
        c: 'Better Pass@1 and much faster',
        e: 'Faster but with lower Pass@1',
        mmr: 400,
        tags: ['Code & Repository Context', 'Partial Graphs'],
        explanation: 'A 2026 study combined dependency-following retrieval with similarity retrieval and reported relative Pass@1 gains of 25.63 and 59.73 percent over RAG-based methods, while being 7.4 times faster than static-graph baselines.'
    },
    {
        setup: 'A vendor adds elaborate scaffolding so its coding agent retrieves better context.',
        question: 'What did a 2026 context benchmark find about scaffolding?',
        a: 'It doubled context recall',
        b: 'It removed all wasted exploration',
        c: 'It gave only marginal retrieval gains',
        e: 'It made agents favor precision',
        mmr: 400,
        tags: ['Code & Repository Context', 'Scaffolding'],
        explanation: 'A 2026 benchmark of four frontier LLMs and five coding agents found sophisticated scaffolding yielded only marginal gains in context retrieval, and LLMs consistently favored recall over precision.'
    },
    {
        setup: 'Your bug-fixing agent extracts precise repository context instead of whole surrounding files.',
        question: 'How much did that raise repair in a 2024 study?',
        a: 'It did not raise it at all',
        b: 'By about 5 percent',
        c: 'By up to 160 percent',
        e: 'By exactly 1,000 percent',
        mmr: 400,
        tags: ['Code & Repository Context', 'Precise Repair Context'],
        explanation: 'A 2024 study of 124 repository-level bugs found a simple repository-level context extraction method raised repair rates by up to 160 percent across three mainstream LLMs, from a GPT-3.5 baseline of 22.58 percent.'
    },
    {
        setup: 'Your static analysis works well for Java but struggles with Python\'s dynamic features.',
        question: 'What did a 2024 study find about integrating it?',
        a: 'It works the same in every language',
        b: 'It only helps Python',
        c: 'The best strategy differed by language',
        e: 'It hurt Java completion',
        mmr: 400,
        tags: ['Code & Repository Context', 'Dynamic Languages'],
        explanation: 'A 2024 study found prompting-phase dependency integration best overall, but the best combination differed: decoding-phase for Java and post-processing for Python, because of limits in statically analyzing dynamic languages.'
    },
    {
        setup: 'A 2025 study varies both generator size and retrieval corpus size.',
        question: 'Which model sizes gained the most from a bigger corpus?',
        a: 'The tiniest models',
        b: 'The very largest models',
        c: 'The mid-sized models',
        e: 'Every size gained equally',
        mmr: 400,
        tags: ['Grounding in Sources', 'Corpus Beneficiaries'],
        explanation: 'A 2025 study found corpus scaling consistently strengthened retrieval and could match a larger model tier, with mid-sized models gaining the most and tiny and very large models benefiting less.'
    },
    {
        setup: 'You plan to rely on a fine-tuned checker to grade attribution across a product.',
        question: 'What ceiling did a 2024 benchmark report?',
        a: 'Over 99 percent accuracy',
        b: 'Below random chance',
        c: 'About 80 percent macro-F1',
        e: 'Exactly human-level agreement',
        mmr: 400,
        tags: ['Grounding in Sources', 'Checker Ceiling'],
        explanation: 'AttributionBench in 2024 found even a fine-tuned GPT-3.5 reached only about 80 percent macro-F1 on binary attribution, so automatic attribution checks still need human spot checks.'
    },
    {
        setup: 'A 2024 study tests Llama3-70B-based models at 32K and 128K windows.',
        question: 'What did retrieval add at the larger window?',
        a: 'Nothing at 128K',
        b: 'Losses at 128K only',
        c: 'Gains at both sizes',
        e: 'Gains only below 8K',
        mmr: 400,
        tags: ['Grounding in Sources', 'Larger Windows'],
        explanation: 'A 2024 study on Llama3-70B-based models at 32K and 128K, following 2023 results on Llama2-70B at 4K and 32K, found retrieval improved results regardless of the context window size.'
    },
    {
        setup: 'Your team cites the 2020 dense passage retrieval result to justify dense search for a new domain.',
        question: 'Which boundary limits that 2020 result?',
        a: 'It used no BM25 baseline',
        b: 'It was run on code search',
        c: 'It was measured in-domain',
        e: 'It tested only 10 questions',
        mmr: 400,
        tags: ['Search & Ranking', 'Citation Boundaries'],
        explanation: 'The 2020 dual encoder beat BM25 by 9 to 19 points in top-20 accuracy after training on in-domain questions. Out of domain, BEIR later found dense retrievers often fell below BM25.'
    },
    {
        setup: 'You compare two embedding models on a benchmark but serve production with HNSW.',
        question: 'Why can the benchmark ranking mislead you?',
        a: 'HNSW returns identical results to KNN',
        b: 'Benchmarks never use embeddings',
        c: 'HNSW can reorder the model ranking',
        e: 'Production always uses exact search',
        mmr: 400,
        tags: ['Search & Ranking', 'Benchmark Rankings'],
        explanation: 'A 2024 study found running benchmark datasets with HNSW instead of exact KNN shifted model rankings by up to three positions, with recall tied to intrinsic dimensionality and insertion order.'
    },
    {
        setup: 'Theory says a 2k+1 dimension embedding suffices for top-k retrieval.',
        question: 'What did a 2026 study conclude from that?',
        a: 'Bigger models will fix LIMIT',
        b: 'Dimension is the whole explanation',
        c: 'Other drivers explain the failures',
        e: 'Multi-vector models are unnecessary',
        mmr: 400,
        tags: ['Search & Ranking', 'Dimension Bounds'],
        explanation: 'A 2026 follow-up noted that 2k+1 dimensions suffice for top-k retrieval, so dimension alone cannot explain LIMIT failures, and found domain shift and relevance misalignment major contributors.'
    },
    {
        setup: 'Your capacity plan assumes chunk size affects only retrieval quality.',
        question: 'What else did 2026 studies show it changes?',
        a: 'Only the embedding model\'s license',
        b: 'Nothing else at all',
        c: 'Index size and retrieval latency',
        e: 'The generator\'s training data',
        mmr: 400,
        tags: ['Chunking & Document Preparation', 'Capacity Planning'],
        explanation: 'Two 2026 studies found smaller chunks enlarge the index and raise retrieval latency, while larger chunks lower latency through lower index density, so chunk size is also a capacity decision.'
    },
    {
        setup: 'A fully crossed 2026 study tests layout-aware chunking on documents with contrasting layouts.',
        question: 'Where did layout-aware chunking help far more?',
        a: 'On text-heavy documents',
        b: 'On handwritten notes',
        c: 'On table-heavy documents',
        e: 'On single-page memos',
        mmr: 400,
        tags: ['Chunking & Document Preparation', 'Contrasting Layouts'],
        explanation: 'A 2026 Turkish study with 9,000 graded answers found the preferred configuration depended on content type, since layout-aware chunking helped table-heavy documents far more than text-heavy ones.'
    },
    {
        setup: 'Your team adds an LLM-written context line to every chunk before embedding.',
        question: 'Which cost did a 2025 comparison weigh against coherence?',
        a: 'Lost relevance and completeness',
        b: 'Lower recall on every query',
        c: 'More computational resources needed',
        e: 'Worse support for long documents',
        mmr: 400,
        tags: ['Chunking & Document Preparation', 'Context Lines'],
        explanation: 'A 2025 comparison found contextual retrieval preserved semantic coherence more effectively but required greater computational resources, while late chunking was efficient but less complete.'
    },
    {
        setup: 'A 2025 paper revisits retrieval baselines under matched token budgets with long-context models.',
        question: 'What did the stronger simple baselines show?',
        a: 'Multi-stage pipelines win by far',
        b: 'Simple baselines fail at long inputs',
        c: 'Simple retrieve-then-read holds up well',
        e: 'No baseline can be matched fairly',
        mmr: 400,
        tags: ['Context Selection', 'Stronger Baselines'],
        explanation: '2024 and 2025 comparisons under matched token budgets found a simple retrieve-then-read pipeline, keeping passages in document order, matched or beat more elaborate multi-stage pipelines.'
    },
    {
        setup: 'Your corpus pruning removes facts the model has mastered, then routes those questions inward.',
        question: 'What did a 2025 study add to protect pruned questions?',
        a: 'A larger index',
        b: 'A second retriever',
        c: 'A query router',
        e: 'A slower generator',
        mmr: 400,
        tags: ['Context Selection', 'Mastered Questions'],
        explanation: 'Zero-RAG in 2025 pruned 30 percent of Wikipedia that the model had mastered, and added a query router and noise-tolerant tuning so mastered questions relied on internal knowledge, losing under 2 points.'
    },
    {
        setup: 'A 2025 study tests 11 LLMs for robustness to retrieval across five datasets.',
        question: 'What did it find about robustness across tasks?',
        a: 'Identical on every task',
        b: 'Absent on every task',
        c: 'Generally high but task-dependent',
        e: 'High only on code tasks',
        mmr: 400,
        tags: ['Context Selection', 'Task Robustness'],
        explanation: 'A 2025 study of 11 LLMs across five datasets found generally high retrieval robustness that varied substantially by task, and a 2026 benchmark found frontier models lost little to heavy noise.'
    },
    {
        setup: 'Your roadmap bets that reasoning models will fix long-context retrieval failures.',
        question: 'What did two 2025 benchmarks find about that bet?',
        a: 'Reasoning fixed the failures fully',
        b: 'Reasoning removed the need for retrieval',
        c: 'Reasoning did not rescue it',
        e: 'Reasoning only helped on short inputs',
        mmr: 400,
        tags: ['Long Context & Placement', 'Reasoning Bets'],
        explanation: 'Two 2025 benchmarks covering 2024 and 2025 reasoning models found reasoning and chain-of-thought did not rescue long-context retrieval, and reasoning models were more easily distracted.'
    },
    {
        setup: 'A 2026 framework models when retrieval or compressed memory beats full-context prompting.',
        question: 'What did it find on HotpotQA?',
        a: 'Full context was always cheapest',
        b: 'One strategy won in every regime',
        c: 'Distinct regimes with transition points',
        e: 'No cost differences at all',
        mmr: 400,
        tags: ['Long Context & Placement', 'Operating Regimes'],
        explanation: 'A 2026 cost-performance framework found distinct operating regimes and transition boundaries between retrieval-based and preprocessing-based strategies, with about 25 percent fewer tokens at comparable performance.'
    },
    {
        setup: 'Permutation voting improved long-context accuracy in 2024 studies.',
        question: 'What price did those studies note?',
        a: 'Lower accuracy on short inputs',
        b: 'Loss of all citations',
        c: 'Extra computation per query',
        e: 'A need for fine-tuning',
        mmr: 400,
        tags: ['Long Context & Placement', 'Voting Costs'],
        explanation: '2024 studies found calibrating attention or permuting documents across runs and voting improved long-context accuracy by up to 15 and 24 points, and both methods cost extra computation.'
    },
    {
        setup: 'A 2022 study jointly models in-file and cross-file context for code completion.',
        question: 'What did that and later benchmarks find?',
        a: 'Cross-file context added nothing',
        b: 'In-file context alone was best',
        c: 'Cross-file context improved completion',
        e: 'Completion became slower and worse',
        mmr: 400,
        tags: ['Code & Repository Context', 'In-File and Cross-File'],
        explanation: 'CoCoMIC in 2022, and RepoCoder and CrossCodeEval in 2023, found adding retrieved cross-file context substantially improved code completion over the current file alone.'
    },
    {
        setup: 'Your budget forces a small code model, and you can fine-tune it.',
        question: 'What do 2023 studies suggest training it on?',
        a: 'Only single files from the web',
        b: 'Random code with no context',
        c: 'Repository context it will see',
        e: 'Natural language prose only',
        mmr: 400,
        tags: ['Code & Repository Context', 'Fine-Tuning Choices'],
        explanation: 'A 2023 study trained models with repository context, and they beat the 73 times larger CodeGen-16B on single-line completion. A small model that uses context well can outrun a larger one that lacks it.'
    },
    {
        setup: 'A one-week A/B test runs 80,000 completion requests at a large company.',
        question: 'Where did developers value dual context most?',
        a: 'In single-file scripts',
        b: 'In documentation files',
        c: 'Across microservice boundaries',
        e: 'In configuration files',
        mmr: 400,
        tags: ['Code & Repository Context', 'A/B Results'],
        explanation: 'A 2026 report at Ant Group found developers valued the dual-context approach most when working across microservice boundaries, with 73 percent reporting reduced context switching between files.'
    },
];
exports.default = contextRetrievalStaffQuestions;
