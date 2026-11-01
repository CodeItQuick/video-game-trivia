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
    {
        setup: 'Your model\'s context window grows from 4K to 32K tokens.',
        question: 'Does retrieval still improve its results at 32K?',
        a: 'No, retrieval only helps small windows',
        b: 'No, it hurts once the window is large',
        c: 'Yes, at both window sizes',
        e: 'Only for questions about code',
        mmr: 200,
        tags: ['Grounding in Sources', 'Window Size'],
        explanation: 'Studies on Llama2-70B at 4K and 32K in 2023, and on Llama3-70B-based models at 32K and 128K in 2024, found retrieval improved results regardless of the context window size.'
    },
    {
        setup: 'Deep research agents from the GPT-5 era cite many sources for each report.',
        question: 'What did a 2025 audit find about their citation accuracy?',
        a: 'Near perfect for every system tested',
        b: 'Worse than older search engines by half',
        c: 'Between about 40 and 80 percent',
        e: 'Always below 10 percent',
        mmr: 200,
        tags: ['Grounding in Sources', 'Deep Research'],
        explanation: 'A 2025 audit of generative search engines and deep research agents, including GPT-4.5 and GPT-5 configurations, found large fractions of statements unsupported by their own sources, with citation accuracy from 40 to 80 percent.'
    },
    {
        setup: 'A clinical team considers retrieval alone, a verification step alone, or both together.',
        question: 'What did a systematic review find works best?',
        a: 'Retrieval alone, with no checking step',
        b: 'A verification step alone',
        c: 'Retrieval combined with verification',
        e: 'Neither, since both add errors',
        mmr: 200,
        tags: ['Grounding in Sources', 'Verification'],
        explanation: 'A systematic review of 44 healthcare studies from 2019 to 2025 found retrieval cut hallucinations by 30 to 50 percent, and retrieval combined with verification outperformed either alone.'
    },
    {
        setup: 'Your cancer-information bot can answer from a curated reference or from general web search.',
        question: 'What did it do when the curated source was silent?',
        a: 'It searched the web instead',
        b: 'It guessed from its training data',
        c: 'It declined to answer',
        e: 'It asked a human expert',
        mmr: 200,
        tags: ['Grounding in Sources', 'Silent Sources'],
        explanation: 'A 2024 study with GPT-4 and GPT-3.5 on 62 cancer questions found the curated-source system hallucinated least and declined to answer when its source was silent. With no retrieval, GPT-4 hallucinated on about 40 percent.'
    },
    {
        setup: 'Your budget allows a neural model either as the first-stage retriever or as a reranker of BM25 results.',
        question: 'Which design did benchmarks find effective and cheaper?',
        a: 'Neural first stage, with no BM25 at all',
        b: 'BM25 alone, with no neural model',
        c: 'Neural reranking of the BM25 results',
        e: 'Two neural first stages combined',
        mmr: 200,
        tags: ['Search & Ranking', 'Reranker Placement'],
        explanation: 'BEIR in 2021, 2023 embedding API studies and a 2024 Dutch replication found reranking the top BM25 results with a neural model effective and budget-friendly, often better than the neural model as first-stage retriever.'
    },
    {
        setup: 'You use embedding search to find papers relevant to a specific research question.',
        question: 'What do audits find about the nearest neighbors returned?',
        a: 'They match the exact research agenda',
        b: 'They are random with respect to topic',
        c: 'They share the broad topic, not the agenda',
        e: 'They favor the most cited papers',
        mmr: 200,
        tags: ['Search & Ranking', 'Topic and Agenda'],
        explanation: 'A 2026 audit of four embedding models including Gemini and Qwen3 found only 15 to 21 percent of top-10 neighbors in the query\'s research agenda, though about half shared the sub-field. Cosine similarity tracked broad topic.'
    },
    {
        setup: 'Your team debates whether to spend a sprint swapping the vector index or the retriever model.',
        question: 'Which change moves answer quality more?',
        a: 'The vector index structure',
        b: 'Neither, since both have no effect',
        c: 'The retriever and similarity metric',
        e: 'The database the index runs on',
        mmr: 200,
        tags: ['Search & Ranking', 'Retriever or Index'],
        explanation: 'A 2026 study with ANOVA across indexes, retrievers, rerankers and metrics found retriever and similarity-metric choices dominated quality, while index structure had negligible effect. A second 2026 benchmark found HNSW matched exact search.'
    },
    {
        setup: 'Half your documents are table-heavy specifications, and the rest are plain text manuals.',
        question: 'Where does layout-aware chunking help most?',
        a: 'On the plain text manuals',
        b: 'Equally on both document types',
        c: 'On the table-heavy documents',
        e: 'On neither kind of document',
        mmr: 200,
        tags: ['Chunking & Document Preparation', 'Layout'],
        explanation: 'Two 2026 studies found layout-aware chunking helped table-heavy documents far more than text-heavy ones. Every text-only method also did poorly on engineering diagrams.'
    },
    {
        setup: 'A benchmark tests 90 combinations of chunkers and embedding models across seven domains.',
        question: 'Which simple splitter came out ahead?',
        a: 'Fixed character windows with no overlap',
        b: 'One chunk per whole document',
        c: 'Sentence-based splitting with overlap',
        e: 'Random splits of varying length',
        mmr: 200,
        tags: ['Chunking & Document Preparation', 'Sentence Splitting'],
        explanation: 'A 2025 benchmark of 90 chunker and embedding-model pairs over seven arXiv domains found sentence-based splitting with overlap beat other heuristics, and smaller embedding models held steadier across domains.'
    },
    {
        setup: 'Your pipeline cuts documents every 500 characters, even in the middle of a sentence.',
        question: 'What do chunking studies say about this splitter?',
        a: 'It is the best method on every domain',
        b: 'It matches every other method closely',
        c: 'Structure-preserving splitting beats it clearly',
        e: 'Only semantic chunking does worse than it',
        mmr: 200,
        tags: ['Chunking & Document Preparation', 'Character Windows'],
        explanation: 'Two 2026 studies, one with 36 methods over six domains and five embedding models, found splitting that preserves document structure beat naive fixed-length character windows. The best scored nearly double on nDCG@5.'
    },
    {
        setup: 'You compare adding random documents with adding similar-looking documents that lack the answer.',
        question: 'Which hurt the model\'s accuracy more?',
        a: 'The random, unrelated documents',
        b: 'Both hurt it by the same amount',
        c: 'The similar but answerless documents',
        e: 'Neither had any effect',
        mmr: 200,
        tags: ['Context Selection', 'Near Misses'],
        explanation: '2024 studies on open models found passages that score high on similarity without the answer hurt more than unrelated ones. In one study, adding random documents even raised accuracy by up to 35 percent.'
    },
    {
        setup: 'You cut the retrieved context to a quarter of its tokens by selecting the most relevant parts.',
        question: 'What can happen to accuracy, besides the cost?',
        a: 'It must fall in proportion to the cut',
        b: 'It cannot change since the facts remain',
        c: 'It can rise as well as the cost falling',
        e: 'It only changes for very short questions',
        mmr: 200,
        tags: ['Context Selection', 'Trimming Context'],
        explanation: 'LongLLMLingua on GPT-3.5-Turbo in 2023 gained up to 21.4 percent with about four times fewer tokens, and order-preserving retrieval in 2024 beat full long context with far fewer tokens.'
    },
    {
        setup: 'Your prompts fill most of a 128K window, far past half.',
        question: 'What position bias remains near that fill level?',
        a: 'A strong preference for the middle',
        b: 'No position bias at all',
        c: 'Mainly a bias toward the end',
        e: 'A strong bias toward the start',
        mmr: 200,
        tags: ['Long Context & Placement', 'Fill Level'],
        explanation: 'A 2025 study of eleven models found the lost-in-the-middle effect strongest when the input fills up to half the window. Past that, the start advantage fades and mainly a bias toward the end remains.'
    },
    {
        setup: 'You run the same long prompt several times with the documents in different orders, then vote.',
        question: 'What did 2024 studies find this permutation voting did?',
        a: 'It made accuracy worse every time',
        b: 'It had no effect on accuracy',
        c: 'It improved accuracy, at extra compute',
        e: 'It only reduced the response length',
        mmr: 200,
        tags: ['Long Context & Placement', 'Permutation Voting'],
        explanation: '2024 studies on open models and on GPT-4 and Claude 3 Opus era models found calibrating attention, or permuting documents across runs and voting, improved long-context accuracy by up to 15 and 24 points at extra computation. Resampling one fixed order is different.'
    },
    {
        setup: 'Your system lets the model decide per query whether to use retrieval or the full long context.',
        question: 'What did routing keep, compared with full context?',
        a: 'Nothing, it lost most of the quality',
        b: 'Only speed, at much lower accuracy',
        c: 'Most of the quality, at far lower cost',
        e: 'Higher cost and higher quality',
        mmr: 200,
        tags: ['Long Context & Placement', 'Routing Savings'],
        explanation: 'A 2024 study on Gemini-1.5 and GPT-4 found routing each query by the model\'s own judgment kept quality comparable to long context while cutting cost sharply. A 2026 cost model found distinct regimes for each strategy.'
    },
    {
        setup: 'Your completion tool can raise its cross-file context budget from 2,048 to 8,192 tokens.',
        question: 'Which mattered more there, the budget or chunk size?',
        a: 'Chunk size, with functions as the best unit',
        b: 'Neither had any measurable effect',
        c: 'The amount of cross-file context',
        e: 'Only the generator\'s parameter count',
        mmr: 200,
        tags: ['Code & Repository Context', 'Context Budget'],
        explanation: 'A 2026 controlled study of 864 settings found the amount of cross-file context mattered more than chunk size: doubling from 2,048 to 8,192 tokens added up to 4.2 points. Function-level chunks underperformed.'
    },
    {
        setup: 'You ask GPT-3.5 to fix a bug while showing it only the buggy function.',
        question: 'What did a study of repository-level bugs find?',
        a: 'It fixed nearly all of them',
        b: 'It fixed none without fine-tuning',
        c: 'It fixed about a fifth of them',
        e: 'It fixed only syntax errors',
        mmr: 200,
        tags: ['Code & Repository Context', 'Bug Repair'],
        explanation: 'A 2024 study of 124 repository-level bugs found GPT-3.5 repaired 22.58 percent from function context alone. Extracting precise repository context raised repair by up to 160 percent across three mainstream LLMs.'
    },
    {
        setup: 'Your model must call functions from a library released after its training ended.',
        question: 'How large were the gains from retrieving its documentation?',
        a: 'Too small to measure in any study',
        b: 'Gains only for Bash commands',
        c: 'Large, up to several times better',
        e: 'Negative, since documentation confused models',
        mmr: 200,
        tags: ['Code & Repository Context', 'Documentation Gains'],
        explanation: 'Studies from 2022 to 2026 found large gains: DocPrompting improved CodeT5 by 52 percent relative pass@1, and retrieved API documentation raised LLM performance by 83 to 220 percent on less-common Python libraries.'
    },
    {
        setup: 'An audit finds that many wrong AI search answers cite pages that contain the right fact.',
        question: 'What does that tell you about where they fail?',
        a: 'Retrieval found nothing useful',
        b: 'The citations were invented',
        c: 'Generation misused good evidence',
        e: 'Users asked unclear questions',
        mmr: 200,
        tags: ['Grounding in Sources', 'Evidence Ignored'],
        explanation: 'A 2026 audit of Google AI summaries on 14,175 queries found 56.16 percent of incorrect answers had supporting evidence in the cited sources. Better retrieval alone does not fix that generation failure.'
    },
    {
        setup: 'A multimodal search system cites videos, and an audit checks its claims.',
        question: 'Which claims were more likely to be unsupported?',
        a: 'Claims quoted word for word from the video',
        b: 'Claims about the video\'s title',
        c: 'Claims that departed from the source wording',
        e: 'Claims with no numbers in them',
        mmr: 200,
        tags: ['Grounding in Sources', 'Source Wording'],
        explanation: 'A 2026 audit of Gemini 2.5 Pro over 11,943 claim and video pairs found claims departing from source vocabulary, or with low similarity to the transcript, were significantly more likely to be unsupported.'
    },
    {
        setup: 'Your evaluation uses an automatic metric to decide whether each citation supports its sentence.',
        question: 'Which case do such metrics handle worst?',
        a: 'Citations in fully supported sentences',
        b: 'Citations to very short documents',
        c: 'Citations giving only partial support',
        e: 'Citations written in English',
        mmr: 200,
        tags: ['Grounding in Sources', 'Partial Support'],
        explanation: '2024 comparisons with human judgment found the best faithfulness metrics struggled most to separate partial support from full or no support, and no single metric was best across evaluations.'
    },
    {
        setup: 'Your domain has labelled question and passage pairs, and BM25 is your current baseline.',
        question: 'What did in-domain dense retrievers achieve in 2020?',
        a: 'They lost to BM25 by 20 points',
        b: 'They tied BM25 exactly',
        c: 'They beat BM25 by 9 to 19 points',
        e: 'They beat BM25 only on short passages',
        mmr: 200,
        tags: ['Search & Ranking', 'In-Domain Training'],
        explanation: 'In 2020, a BERT-based dual encoder trained on in-domain questions beat BM25 by 9 to 19 points in top-20 passage accuracy. Out of domain the picture reverses, as BEIR later showed.'
    },
    {
        setup: 'You choose between a general multilingual embedding model and one tuned for a single language.',
        question: 'What did paired tests find between the leading models?',
        a: 'The tuned model won by a wide margin',
        b: 'The general model failed on Turkish',
        c: 'No statistically significant difference at all',
        e: 'Only the slowest model was accurate',
        mmr: 200,
        tags: ['Search & Ranking', 'Paired Tests'],
        explanation: 'A 2026 Turkish study used paired McNemar tests over 9,000 graded answers and found the three leading embedding models statistically indistinguishable, so language specialization gave no measurable advantage.'
    },
    {
        setup: 'Your search runs inside one long document rather than across a corpus.',
        question: 'Which chunker did a 2026 reproduction favor for that?',
        a: 'Simple fixed-size splitting',
        b: 'Paragraph splitting, every time',
        c: 'An LLM-guided chunker',
        e: 'No chunking at all',
        mmr: 200,
        tags: ['Chunking & Document Preparation', 'In-Document Search'],
        explanation: 'A 2026 SIGIR reproduction found an LLM-guided chunker best for in-document retrieval, while simple structure-based methods matched or beat it across a corpus. Contextualized chunking helped corpus search and hurt in-document search.'
    },
    {
        setup: 'Two embedding models differ in size, and you test both on the same chunking.',
        question: 'What did studies find about their chunk sensitivity?',
        a: 'Only small models are sensitive to chunking',
        b: 'Larger models remove the need to tune it',
        c: 'Models differ in which chunk size suits them',
        e: 'All models prefer the same chunk size',
        mmr: 200,
        tags: ['Chunking & Document Preparation', 'Chunk Sensitivity'],
        explanation: '2025 and 2026 studies across five or more embedding models found larger models score higher but stay sensitive to poor segmentation, and models differ in which chunk size suits them.'
    },
    {
        setup: 'Your questions are mostly single facts, and you consider indexing propositions, not passages.',
        question: 'What did a 2025 comparison find for single-hop questions?',
        a: 'Propositions lowered recall sharply',
        b: 'Passages beat propositions clearly',
        c: 'Propositions raised recall and accuracy',
        e: 'Granularity had no effect at all',
        mmr: 200,
        tags: ['Chunking & Document Preparation', 'Propositions'],
        explanation: 'A 2025 study with DPR and Contriever and LLaMA-2-7B-Chat found proposition-level indexing raised Recall@20 by up to 6.8 points and gave the best exact match on single-hop questions. The advantage faded on multi-hop questions.'
    },
    {
        setup: 'You plan the quality checks for a new enterprise retrieval system.',
        question: 'Where do interview studies say checks are needed most?',
        a: 'Only on the final generated answers',
        b: 'Only on the user\'s question wording',
        c: 'Early, at extraction and transformation',
        e: 'Only on the language model\'s settings',
        mmr: 200,
        tags: ['Chunking & Document Preparation', 'Quality Checks'],
        explanation: 'A 2025 study of 16 practitioner interviews derived 15 data quality dimensions and found the new ones concentrated in early pipeline steps, with problems propagating downstream. That argues for front-loaded quality checks.'
    },
    {
        setup: 'You rewrite retrieved documents into a cleaner style before the model reads them.',
        question: 'What must the rewrite preserve to keep accuracy?',
        a: 'The original formatting and layout',
        b: 'The exact original word count',
        c: 'The content that carries the answer',
        e: 'The order of the original paragraphs',
        mmr: 200,
        tags: ['Context Selection', 'Rewriting Passages'],
        explanation: 'A 2026 controlled comparison of fourteen representations across four generators found answer retention was the primary determinant of accuracy, and a 2025 study found some compressors dropped key details.'
    },
    {
        setup: 'Your prompts are short, your GPUs are fast, and you add a prompt compressor.',
        question: 'What can happen to end-to-end latency?',
        a: 'It always falls by half',
        b: 'It cannot change at all',
        c: 'Compression overhead can erase the gain',
        e: 'It falls only on CPUs',
        mmr: 200,
        tags: ['Context Selection', 'Compression Overhead'],
        explanation: 'A 2026 study of 30,000 queries found compression sped things up only when prompt length, compression ratio and hardware matched. Outside that window the compression step dominated and cancelled the gain.'
    },
    {
        setup: 'You add a confidence score to each retrieved passage and tell the model to use it.',
        question: 'What did a 2026 study find about such scores?',
        a: 'Models ignored them completely',
        b: 'They raised accuracy on every benchmark',
        c: 'Models used them, yet answered worse',
        e: 'Only frontier models could read them',
        mmr: 200,
        tags: ['Context Selection', 'Confidence Scores'],
        explanation: 'A 2026 study over six benchmarks and four models found models prompted to use confidence scores complied yet produced worse answers. What mattered was whether the model could act on the metadata for the task.'
    },
    {
        setup: 'Your evaluation always places the gold document first in the retrieved set.',
        question: 'What can still change the model\'s answer?',
        a: 'Nothing, the gold document decides it',
        b: 'Only the length of the question',
        c: 'The order of the other documents',
        e: 'Only the model\'s temperature',
        mmr: 200,
        tags: ['Long Context & Placement', 'Gold First'],
        explanation: 'A 2026 study with top-5 retrieval found answers varied substantially across permutations of the retrieved set, even with the gold document fixed in first place.'
    },
    {
        setup: 'Two papers on lost in the middle disagree, and each tested a small set of topics.',
        question: 'What did a 2026 study identify as a major cause?',
        a: 'Different tokenizers in the models',
        b: 'Different hardware for each paper',
        c: 'Variance from topic sampling',
        e: 'Random errors in the answer keys',
        mmr: 200,
        tags: ['Long Context & Placement', 'Topic Sampling'],
        explanation: 'A 2026 SIGIR reproducibility study found topic sampling a major source of variance, since small topic sets can mask or exaggerate ordering effects, and offered a calibration for stable topic counts.'
    },
    {
        setup: 'Your long retrieved context buries key facts in the middle of the prompt.',
        question: 'Which restructuring did a medical study find helpful?',
        a: 'Moving all facts into one paragraph',
        b: 'Doubling the length of the context',
        c: 'Answering per part, then merging',
        e: 'Removing every retrieved document',
        mmr: 200,
        tags: ['Long Context & Placement', 'Restructuring'],
        explanation: 'A 2025 study on medical QA found a map-reduce strategy, answering over smaller parts of the retrieved context and then combining, reduced lost-in-the-middle errors without changing model weights.'
    },
    {
        setup: 'You can retrieve in-file code, API information or similar snippets for a code task.',
        question: 'Which source often hurt results in a 2025 study?',
        a: 'In-file context around the cursor',
        b: 'Information about relevant APIs',
        c: 'Similar code snippets from elsewhere',
        e: 'None of them ever hurt results',
        mmr: 200,
        tags: ['Code & Repository Context', 'Context Sources'],
        explanation: 'A 2025 ICSE study found in-file code and API information significantly helped repository-level generation, while retrieved similar code often introduced noise and degraded results by up to 15 percent.'
    },
    {
        setup: 'Two context pipelines give a code model the same files in different orders.',
        question: 'Can the file order alone change completion quality?',
        a: 'No, models ignore file order',
        b: 'Only for files over 1,000 lines',
        c: 'Yes, order changed quality significantly',
        e: 'Only when no static analysis is used',
        mmr: 200,
        tags: ['Code & Repository Context', 'File Order'],
        explanation: 'A 2025 study in the ASE Context Collection Challenge found the amount and order of context significantly influenced code completion, and static-analysis chunks beat whole-file retrieval by 6 percent.'
    },
    {
        setup: 'Your project defines many internal helper APIs that new code needs to call.',
        question: 'Which retrieved information helped project-specific completion most?',
        a: 'Similar code snippets from other projects',
        b: 'Generic language documentation',
        c: 'Information about internal APIs',
        e: 'The project\'s commit history',
        mmr: 200,
        tags: ['Code & Repository Context', 'Project APIs'],
        explanation: 'A 2025 study inferred internal API information without relying on imports and beat similar-code retrieval by 22.72 percent relative in exact match. Integrating it into other methods boosted code match by 47.80 percent on average.'
    },
    {
        setup: 'A 2026 study measures hallucination across eight legal retrieval systems.',
        question: 'How widely did their hallucination rates range?',
        a: 'All of them were at zero',
        b: 'All of them above 90 percent',
        c: 'From under 10 percent to nearly half',
        e: 'All within one point of each other',
        mmr: 200,
        tags: ['Grounding in Sources', 'Legal Systems'],
        explanation: 'Eight 2026 legal systems ranged from under 10 percent to nearly half in hallucination, after a 2024 evaluation found 17 to 33 percent in commercial tools. A corpus of about 18,000 retrieval-augmented responses still held unsupported claims.'
    },
    {
        setup: 'Your retrieved set cannot answer the user\'s question at all.',
        question: 'What do models usually do without extra safeguards?',
        a: 'Decline politely and explain why',
        b: 'Return the search results verbatim',
        c: 'Produce an answer anyway',
        e: 'Ask for a different data source',
        mmr: 200,
        tags: ['Grounding in Sources', 'Unanswerable Sets'],
        explanation: 'Three studies on GPT-3.5-era and 2024 models found retrieval-augmented models often fail to notice an unanswerable or self-contradicting retrieved set and hallucinate an answer, and found imperfect retrieval common.'
    },
    {
        setup: 'A team ships a retrieval system with a large offline test suite and declares it validated.',
        question: 'What did a case-study report say about validation?',
        a: 'Offline tests are sufficient before launch',
        b: 'Validation is unnecessary for retrieval',
        c: 'It is only feasible in operation',
        e: 'It depends only on the model vendor',
        mmr: 200,
        tags: ['Grounding in Sources', 'Offline Validation'],
        explanation: 'A 2024 experience report from three case studies concluded that validation of a retrieval system is feasible only during operation, and that its robustness evolves rather than being designed in up front.'
    },
    {
        setup: 'Your queries ask for documents matching combinations of attributes, such as A and not B.',
        question: 'Which representation handled such needs better?',
        a: 'Single-vector embeddings of any size',
        b: 'Keyword search with no ranking',
        c: 'Multi-vector embedding models',
        e: 'Character-level fingerprints',
        mmr: 200,
        tags: ['Search & Ranking', 'Combined Conditions'],
        explanation: '2025 and 2026 studies found single-vector models failed datasets built to need certain document combinations, with fine-tuning closing little of the gap, while multi-vector models consistently outperformed them.'
    },
    {
        setup: 'Two vector search methods tie on recall at a fixed latency in a public benchmark.',
        question: 'Why can they still differ in your application?',
        a: 'Recall measures application quality exactly',
        b: 'Latency is the only thing that differs',
        c: 'Application metrics can rank them differently',
        e: 'They cannot differ if recall ties',
        mmr: 200,
        tags: ['Search & Ranking', 'Recall Ties'],
        explanation: 'A 2025 benchmark of 13 methods found rankings by application-level metrics deviated substantially from recall-latency rankings, because distance metrics poorly reflect task relevance and data distributions differ.'
    },
    {
        setup: 'A 2025 dataset, LIMIT, asks simple questions built to stress single-vector embeddings.',
        question: 'How did state-of-the-art embedding models do on it?',
        a: 'They solved it easily',
        b: 'They failed only on long queries',
        c: 'They failed despite the simple task',
        e: 'They matched multi-vector models',
        mmr: 200,
        tags: ['Search & Ranking', 'Stress Tests'],
        explanation: 'A 2025 study showed the number of top-k document sets a query can return is limited by embedding dimension, and state-of-the-art models failed the simple LIMIT dataset built to reach that limit.'
    },
    {
        setup: 'You test whether chunk headings help retrieval, against shuffled headings that look real.',
        question: 'Why include the shuffled-heading condition?',
        a: 'To make the corpus larger',
        b: 'To speed up the experiment',
        c: 'To separate content from added tokens',
        e: 'To test a new embedding model',
        mmr: 200,
        tags: ['Chunking & Document Preparation', 'Placebo Headings'],
        explanation: 'A 2026 preregistered ablation added a semantically null placebo, real-looking but shuffled heading paths, because any text prepended to a chunk perturbs its embedding. Real headings beat the placebo, so content, not tokens, helped.'
    },
    {
        setup: 'Two chunks from different annual reports read almost the same, apart from the company name.',
        question: 'What helped retrieval separate such chunks in a 2026 study?',
        a: 'Removing every company name entirely',
        b: 'Using smaller embedding dimensions',
        c: 'Prefixing chunks with their metadata',
        e: 'Sorting the chunks by length',
        mmr: 200,
        tags: ['Chunking & Document Preparation', 'Similar Filings'],
        explanation: 'A 2026 study on regulatory filings found metadata prefixes and unified embeddings consistently beat plain text by increasing intra-document cohesion and widening the separation between relevant and irrelevant chunks.'
    },
    {
        setup: 'A blog post recommends a large chunk overlap as a safe default.',
        question: 'What did a 2026 industrial evaluation measure for overlap?',
        a: 'Large gains in exact match',
        b: 'Fewer hallucinations in every answer',
        c: 'No measurable benefit, higher indexing cost',
        e: 'Lower latency for every query',
        mmr: 200,
        tags: ['Chunking & Document Preparation', 'Overlap Advice'],
        explanation: 'A 2026 end-to-end study with SPLADE and Mistral-8B found overlap provided no measurable benefit and increased indexing cost, and sentence chunking was the most cost-effective method.'
    },
    {
        setup: 'Your multi-turn chatbot re-sends the same retrieved chunks on every turn.',
        question: 'Where did byte-exact deduplication save the most?',
        a: 'Clean academic corpora',
        b: 'Single-turn question answering',
        c: 'Multi-turn conversational context',
        e: 'Code repositories only',
        mmr: 200,
        tags: ['Context Selection', 'Conversation Duplicates'],
        explanation: 'A 2026 study found byte-exact deduplication cut 0.16 percent on clean academic retrieval, 24.03 percent on enterprise patterns and 80.34 percent on multi-turn conversational context, with no measurable quality regression.'
    },
    {
        setup: 'You compare older and 2025-era frontier models as noisy documents fill the retrieved set.',
        question: 'How did the frontier models hold up?',
        a: 'They collapsed at any noise',
        b: 'They improved with more noise',
        c: 'They lost accuracy, but little',
        e: 'They ignored the noise completely',
        mmr: 200,
        tags: ['Context Selection', 'Frontier Robustness'],
        explanation: 'Every model tested lost accuracy as the share of noisy retrieved documents rose, but 2025-era frontier models lost little: Claude-4 Sonnet lost 4.67 points at 80 percent noise on an Arabic benchmark.'
    },
    {
        setup: 'Your prompt template puts the user\'s key document in the middle of twenty others.',
        question: 'What simple change does lost-in-the-middle research suggest?',
        a: 'Shrink it to a single sentence',
        b: 'Repeat it in every position',
        c: 'Move it near the start or end',
        e: 'Put it in the exact middle',
        mmr: 200,
        tags: ['Long Context & Placement', 'Template Layout'],
        explanation: 'Models use information at the start or end of a long input more reliably than in the middle, first on 2023 models and again on GPT-4 and Claude 3 Opus in 2024. Placement near either end is a cheap fix.'
    },
    {
        setup: 'Your prompts use only a quarter of a long context window.',
        question: 'Where is the lost-in-the-middle effect strongest?',
        a: 'Only near the full window',
        b: 'It vanishes below half the window',
        c: 'When the input fills up to half',
        e: 'Only in prompts under 1,000 tokens',
        mmr: 200,
        tags: ['Long Context & Placement', 'Quarter Full'],
        explanation: 'A 2025 study found the lost-in-the-middle effect strongest when the input fills up to half the window, and most 2024 models handled a single middle fact well but were biased by the spacing between several facts.'
    },
    {
        setup: 'You consider self-consistency, sampling several answers and voting, for long contract review.',
        question: 'How does the effect change as contracts get longer?',
        a: 'Voting helps more as length grows',
        b: 'Length makes no difference to voting',
        c: 'The harm from voting grows',
        e: 'Voting removes the position bias',
        mmr: 200,
        tags: ['Long Context & Placement', 'Longer Contracts'],
        explanation: 'A 2024 study found self-consistency degraded long-context performance, and the degradation grew with context length and with smaller models, independent of prompt format.'
    },
    {
        setup: 'A long-context model and a retrieval pipeline both answer your Wikipedia-based questions.',
        question: 'Where did the long-context advantage appear largest?',
        a: 'On dialogue-based queries',
        b: 'On every query type equally',
        c: 'On Wikipedia-based questions',
        e: 'On questions needing no context',
        mmr: 200,
        tags: ['Long Context & Placement', 'Question Types'],
        explanation: '2024 comparisons found long context generally outperformed retrieval on question answering, especially on Wikipedia-based questions, while retrieval did better on dialogue-based queries and cost far less.'
    },
    {
        setup: 'A benchmark measures exact match on repository completion with and without retrieved cross-file code.',
        question: 'How large was the relative gain in one 2023 study?',
        a: 'About 1 percent, within noise',
        b: 'None, since retrieval hurt every case',
        c: 'About 34 percent in exact match',
        e: 'Over 300 percent in exact match',
        mmr: 200,
        tags: ['Code & Repository Context', 'Exact Match Gains'],
        explanation: '2022 and 2023 code models including CodeGen and StarCoder gained substantially from retrieved cross-file context: over 10 percent on one benchmark and 33.94 percent relative exact match on another.'
    },
    {
        setup: 'Your team plans to replace retrieval with a frontier model that reads the whole repository.',
        question: 'What did repository benchmarks find about full context?',
        a: 'It solves repository tasks reliably',
        b: 'More of it always helps the model',
        c: 'Models still struggled with it',
        e: 'It removed all memorization effects',
        mmr: 200,
        tags: ['Code & Repository Context', 'Full Repository'],
        explanation: '2025 and 2026 benchmarks found frontier and long-context models still struggled at repository level with full context: GPT-5 passed 37.57 percent of masked-file reconstructions, and longer contexts did not consistently help.'
    },
    {
        setup: 'Your retrieval system supplies the documentation for a newly added API in a popular library.',
        question: 'Without comprehensive docs, how much generated code ran?',
        a: 'Nearly all of it',
        b: 'None of it at all',
        c: 'Under half of it',
        e: 'Exactly three quarters',
        mmr: 200,
        tags: ['Code & Repository Context', 'New APIs'],
        explanation: 'A 2026 study of 270 API updates across 11 models found only 42.55 percent of generated code executable without comprehensive documentation, rising to 66.36 percent with structured documentation.'
    },
    {
        setup: 'Your team plans one rule: always use retrieval for every task.',
        question: 'What do studies of retrieval robustness recommend instead?',
        a: 'Always retrieve for every task',
        b: 'Never retrieve for any task',
        c: 'Decide case by case per task',
        e: 'Retrieve only for code tasks',
        mmr: 200,
        tags: ['Grounding in Sources', 'Blanket Rules'],
        explanation: 'Studies of three LLMs in 2024 and of 11 LLMs in 2024 and 2025 found whether retrieval helps is task-dependent, with robustness varying across tasks, and concluded that retrieval is a case-by-case decision.'
    },
    {
        setup: 'Your test knowledge base contains some pages with deliberately false statements.',
        question: 'What did a faithfulness benchmark find models often do?',
        a: 'Always flag the false pages',
        b: 'Refuse all questions about them',
        c: 'Fail to stay faithful to the context',
        e: 'Ask the user to rewrite the page',
        mmr: 200,
        tags: ['Grounding in Sources', 'Planted Falsehoods'],
        explanation: 'FaithEval in 2024 tested unanswerable, inconsistent and counterfactual contexts and found even state-of-the-art models often struggled to remain faithful to the given context.'
    },
    {
        setup: 'You compare hedging words in model answers with and without search across 11,000 queries.',
        question: 'What did adding search do to hedging words?',
        a: 'It doubled them',
        b: 'It left them unchanged',
        c: 'It cut them sharply',
        e: 'It removed confident language',
        mmr: 200,
        tags: ['Grounding in Sources', 'Hedging Words'],
        explanation: 'A 2026 study of 11,000 real queries over five systems found incorporating search reduced hedging by up to 60 percent while preserving confidence language in AI-generated summaries.'
    },
    {
        setup: 'Your pipeline adds a rewrite step that uses the answering model itself.',
        question: 'What extra risks did one study attach to that step?',
        a: 'Lower storage and fewer queries',
        b: 'Better provenance recovery',
        c: 'Added latency and failure exposure',
        e: 'Cheaper retrieval per query',
        mmr: 200,
        tags: ['Search & Ranking', 'Rewrite Risks'],
        explanation: 'A 2026 study of quantized local generators found same-model query rewriting with the tested prompt did not outperform standard retrieval, while adding latency and failure exposure.'
    },
    {
        setup: 'Your medical retrieval system answers poorly, and you can tune retrieval or generation.',
        question: 'Where did a 2025 expert evaluation find the key failures?',
        a: 'Only in the final wording',
        b: 'Only in the user interface',
        c: 'In retrieval and evidence selection',
        e: 'In the answer\'s formatting',
        mmr: 200,
        tags: ['Search & Ranking', 'Medical Failures'],
        explanation: 'A 2025 large-scale expert evaluation of medical retrieval with GPT-4o found retrieval and evidence selection the key failure points, and a legal benchmark attributed 74.25 percent of outcomes to retrieval misses.'
    },
    {
        setup: 'You need a quick, robust baseline before building a dense retriever for a new domain.',
        question: 'Which baseline do zero-shot benchmarks support?',
        a: 'A dense model trained elsewhere',
        b: 'Random document ranking',
        c: 'BM25 keyword search',
        e: 'Exact title matching',
        mmr: 200,
        tags: ['Search & Ranking', 'Quick Baselines'],
        explanation: 'BEIR in 2021 found BM25 a robust zero-shot baseline across 18 datasets, replicated in 11 languages and in Dutch, while dense retrievers trained on one domain often fell below it on another.'
    },
    {
        setup: 'You consider late chunking, which embeds the full document first and splits the vectors after.',
        question: 'What did a 2025 study find it trades away?',
        a: 'Efficiency, compared with other methods',
        b: 'Coherence, at a much higher cost',
        c: 'Relevance and completeness, for efficiency',
        e: 'Nothing, it won on every measure',
        mmr: 200,
        tags: ['Chunking & Document Preparation', 'Late Chunking'],
        explanation: 'A 2025 comparison found late chunking more efficient but tended to sacrifice relevance and completeness, while contextual retrieval preserved semantic coherence at greater computational cost.'
    },
    {
        setup: 'Your index has grown slow after you switched to very small chunks.',
        question: 'What explains the slowdown, per 2026 studies?',
        a: 'Small chunks shrink the index',
        b: 'Small chunks need a new model',
        c: 'More chunks mean a bigger, slower index',
        e: 'Small chunks break the embeddings',
        mmr: 200,
        tags: ['Chunking & Document Preparation', 'Slow Index'],
        explanation: 'Two 2026 studies found producing more, smaller chunks increased index size and latency, while larger segments lowered latency through lower index density.'
    },
    {
        setup: 'You need a cheap default splitter that holds up across several technical domains.',
        question: 'Which did a 90-configuration benchmark support?',
        a: 'Random character windows',
        b: 'One chunk per page',
        c: 'Sentence-based splitting with overlap',
        e: 'A different splitter per paragraph',
        mmr: 200,
        tags: ['Chunking & Document Preparation', 'Cheap Defaults'],
        explanation: 'A 2025 benchmark of 90 chunker and model configurations across seven arXiv domains found a sentence-based splitter with overlap reached the highest token-level IoU while staying compute-efficient.'
    },
    {
        setup: 'Each question in your system needs one fact, and the candidate pool has no duplicates.',
        question: 'What did a 2026 study find diversification does here?',
        a: 'It improves every answer',
        b: 'It has no effect at all',
        c: 'It harms relevance and answers',
        e: 'It only affects the latency',
        mmr: 200,
        tags: ['Context Selection', 'Clean Pools'],
        explanation: 'A 2026 study found diversification harmed relevance, evidence coverage and answer quality on clean pools, and helped only multi-evidence tasks where redundancy made nearest-neighbor retrieval repeat passages.'
    },
    {
        setup: 'You summarize each retrieved page to a few lines before generation.',
        question: 'When will accuracy hold up after summarizing?',
        a: 'When the summary is shortest',
        b: 'When the summary uses bullet points',
        c: 'When the answer-bearing content survives',
        e: 'When the summary repeats the question',
        mmr: 200,
        tags: ['Context Selection', 'Summaries'],
        explanation: 'A 2026 comparison of fourteen representations across four generators found answer retention the primary determinant of accuracy. When retention was high, wording, structure and length had limited effect.'
    },
    {
        setup: 'Your compressor keeps whole sentences, while a rival tool deletes individual tokens.',
        question: 'Which approach did a 2024 study usually favor?',
        a: 'Deleting individual tokens',
        b: 'Rewriting into a summary',
        c: 'Keeping whole sentences',
        e: 'Neither of the two',
        mmr: 200,
        tags: ['Context Selection', 'Sentences or Tokens'],
        explanation: 'A 2024 standardized comparison found extractive compression, keeping whole relevant sentences, often outperformed token pruning and abstractive summaries, with up to 10 times compression and minimal accuracy loss.'
    },
    {
        setup: 'A 2025 study pads a prompt with whitespace while keeping every needed fact in it.',
        question: 'What does this experiment rule out as the cause?',
        a: 'The length of the input',
        b: 'The model\'s context window',
        c: 'Failure to retrieve the facts',
        e: 'The position of the question',
        mmr: 200,
        tags: ['Long Context & Placement', 'Whitespace Padding'],
        explanation: 'A 2025 study kept every relevant fact in the input and padded with whitespace, yet performance fell by 13.9 to 85 percent within the claimed window. That rules out retrieval failure, since length alone did it.'
    },
    {
        setup: 'Your team writes a rule never to add hints or examples to long prompts.',
        question: 'Which 2025 finding questions that rule?',
        a: 'Self-consistency fixes long prompts',
        b: 'Needle tests prove long prompts work',
        c: 'Relevant extra context helped text-to-SQL',
        e: 'Long prompts are always cheaper',
        mmr: 200,
        tags: ['Long Context & Placement', 'No-Hints Rule'],
        explanation: 'A 2025 study found Gemini 1.5 Pro did not get lost in extra schema, examples, hints and documentation for text-to-SQL, and accuracy rose. Relevant context behaves differently from padding.'
    },
    {
        setup: 'An analyst claims a 2024 study proves long context beats retrieval for good.',
        question: 'What did a 2024 study on 70B models actually show?',
        a: 'Long context won at every length',
        b: 'Retrieval lost at every length',
        c: 'Retrieval with many chunks could win',
        e: 'Both scored zero on long tasks',
        mmr: 200,
        tags: ['Long Context & Placement', 'Reading Studies'],
        explanation: 'A 2024 study found retrieval with many chunks beat direct long context on the same 70B models at 32K and 128K. Across 2023 to 2025, the better choice depended on model, task, length and the chunks.'
    },
    {
        setup: 'A 2026 ICSE paper builds a graph of call chains before generating repository code.',
        question: 'What kind of gain did such methods report?',
        a: 'No gain over similarity retrieval',
        b: 'Losses on every benchmark',
        c: 'Large relative gains in pass@1',
        e: 'Gains only on toy examples',
        mmr: 200,
        tags: ['Code & Repository Context', 'Call-Chain Graphs'],
        explanation: 'Structure-aware methods from 2024 to 2026, including call-chain-aware RepoScope with up to 36.35 percent relative pass@1, beat similarity-only retrieval, though each study evaluates its own method.'
    },
    {
        setup: 'A model is given the exact API page it needs from an unfamiliar private library.',
        question: 'What kinds of errors did 2026 studies still find?',
        a: 'None, the page fixed everything',
        b: 'Only spelling errors in comments',
        c: 'Misuse, bad composition and wrong strategy',
        e: 'Only errors in the import lines',
        mmr: 200,
        tags: ['Code & Repository Context', 'Exact API Pages'],
        explanation: 'A 2026 study found that even with oracle API documents, models made recurring errors at the API, cross-API and task levels: misuse or hallucination, flawed composition and wrong solution strategies.'
    },
    {
        setup: 'Your generated code calls methods with the wrong number of arguments.',
        question: 'Which technique generalized to such errors in a 2023 study?',
        a: 'Sampling at a higher temperature',
        b: 'Asking for shorter answers',
        c: 'Static analysis monitoring the decoding',
        e: 'Removing all type hints',
        mmr: 200,
        tags: ['Code & Repository Context', 'Argument Counts'],
        explanation: 'A 2023 study generalized monitor-guided decoding, which uses static analysis during generation, to multiple languages and scenarios, including the correct number of arguments in method calls.'
    },
];
exports.default = contextRetrievalMidQuestions;
