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
    }
];
exports.default = contextRetrievalMidQuestions;
