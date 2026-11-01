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
    }
];
exports.default = contextRetrievalStaffQuestions;
