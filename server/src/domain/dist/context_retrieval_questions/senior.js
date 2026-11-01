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
    },
    {
        setup: 'An audit checks Google AI summaries whose answers were wrong.',
        question: 'How often was the right evidence in the cited sources?',
        a: 'Never, wrong answers always cite wrong pages',
        b: 'In about one in twenty wrong answers',
        c: 'In more than half of the wrong answers',
        e: 'Only when the summary cited one source',
        mmr: 300,
        tags: ['Grounding in Sources', 'Evidence Use'],
        explanation: 'A 2026 audit of Google AI summaries on 14,175 queries found 32.31 percent incorrect, and 56.16 percent of those errors occurred even though the cited sources held supporting evidence. Retrieval found it, and generation did not use it.'
    },
    {
        setup: 'You test models with retrieved context that is unanswerable, contradictory or counterfactual.',
        question: 'How did larger models compare on staying faithful to it?',
        a: 'Larger models were always more faithful',
        b: 'Only larger models noticed the contradictions',
        c: 'Larger models were not reliably more faithful',
        e: 'Smaller models refused every such question',
        mmr: 300,
        tags: ['Grounding in Sources', 'Faithfulness'],
        explanation: 'FaithEval, 4.9K problems over open and proprietary models of 2024, found even state-of-the-art models often fail to stay faithful to unanswerable, inconsistent or counterfactual context, and larger models were not necessarily more faithful.'
    },
    {
        setup: 'An audit checks claims that Gemini 2.5 Pro made while citing videos as evidence.',
        question: 'What did most unsupported claims look like?',
        a: 'Direct contradictions of the cited video',
        b: 'Quotes copied from the wrong video',
        c: 'Precise details and overstatements not in the source',
        e: 'Claims about events after the video date',
        mmr: 300,
        tags: ['Grounding in Sources', 'Unsupported Claims'],
        explanation: 'A 2026 audit of 11,943 claim and video pairs found 3.7 to 18.7 percent unsupported, mostly invented specifics and overstatements rather than contradictions. Claims that departed from the source wording were more likely unsupported.'
    },
    {
        setup: 'Your single-vector embedding search fails on queries that combine several conditions.',
        question: 'What do 2025 and 2026 studies say about this?',
        a: 'A larger model and more data will fix it',
        b: 'Lowering the similarity threshold fixes it',
        c: 'Multi-vector models do markedly better here',
        e: 'Only reranking can return such sets',
        mmr: 300,
        tags: ['Search & Ranking', 'Multi-Vector'],
        explanation: 'Three 2025 and 2026 studies found state-of-the-art single-vector models fail on datasets built to need certain combinations of documents, and fine-tuning closed little of the gap. Multi-vector models were markedly stronger.'
    },
    {
        setup: 'You pick a vector search method from a public benchmark ranked by recall and latency.',
        question: 'What happened when methods were re-ranked by application metrics?',
        a: 'The ranking stayed the same',
        b: 'Latency became the only metric that mattered',
        c: 'The order changed substantially',
        e: 'All methods scored the same',
        mmr: 300,
        tags: ['Search & Ranking', 'Benchmarks'],
        explanation: 'A 2025 benchmark of 13 vector search methods over eight datasets re-ranked them by application metrics and found substantial deviations from recall-latency rankings. Losses came from the embedding, the metric and the data distribution.'
    },
    {
        setup: 'A small local model rewrites each user question before retrieval, then answers from the results.',
        question: 'How did this compare with plain retrieval in one study?',
        a: 'It roughly doubled answer accuracy',
        b: 'It removed the need for a retriever',
        c: 'No better, with added latency and failures',
        e: 'Better only for long questions',
        mmr: 300,
        tags: ['Search & Ranking', 'Query Rewriting'],
        explanation: 'A 2026 study of 12 quantized local generators found same-model query rewriting did not outperform standard retrieve-then-answer, while adding latency and failure exposure. One rewrite prompt was tested, so other rewriters can differ.'
    },
    {
        setup: 'You compare LLM-guided chunking with simple paragraph splitting for search across a whole corpus.',
        question: 'Which did a 2026 reproduction study favor there?',
        a: 'LLM-guided chunking by a wide margin',
        b: 'Neither, because chunking has no effect',
        c: 'Simple structure-based splitting, matching or beating it',
        e: 'Fixed character windows of 100 characters',
        mmr: 300,
        tags: ['Chunking & Document Preparation', 'Chunking Method'],
        explanation: 'A 2026 SIGIR reproduction found simple structure-based methods match or beat LLM-guided chunkers for corpus search, while an LLM-guided chunker did best for search inside one long document. The setting decides.'
    },
    {
        setup: 'Your PDF pipeline answers text questions well but struggles on some others.',
        question: 'Which questions showed the biggest gaps between pipelines?',
        a: 'Short questions about single words',
        b: 'Questions answered in the first paragraph',
        c: 'Questions that depend on tables',
        e: 'Questions phrased as yes or no',
        mmr: 300,
        tags: ['Chunking & Document Preparation', 'Tables'],
        explanation: 'A 2026 study over 1,706 pages found table-dependent questions drove the largest accuracy differences, with a 33-point gap between basic and hierarchical splitting. Structure-aware table chunking also won on course documents.'
    },
    {
        setup: 'Your chunking is poor, so you upgrade to a much larger embedding model instead.',
        question: 'What do multi-model chunking studies predict?',
        a: 'The larger model fully hides the bad chunks',
        b: 'Chunking stops mattering above a model size',
        c: 'Scores rise, but poor chunking still costs you',
        e: 'The larger model makes chunking worse',
        mmr: 300,
        tags: ['Chunking & Document Preparation', 'Embedding Choice'],
        explanation: 'Studies in 2025 and 2026 across five or more embedding models found larger models score higher but stay sensitive to poor segmentation. Better chunking and better embeddings give complementary gains.'
    },
    {
        setup: 'You compare summarizing, filtering and rewording retrieved documents before generation.',
        question: 'What decided accuracy across these representations?',
        a: 'How short the final representation was',
        b: 'Whether it was written as bullet points',
        c: 'Whether the answer-bearing content survived intact',
        e: 'How formal the rewritten wording was',
        mmr: 300,
        tags: ['Context Selection', 'Answer Retention'],
        explanation: 'A 2026 comparison of fourteen representations across four generators found answer retention was the primary determinant. When the answer survived, wording, structure, length and query-dependence had limited effect.'
    },
    {
        setup: 'Your compressor was trained on English. You apply it to Lithuanian and Chinese retrieved context.',
        question: 'What did a cross-lingual audit find?',
        a: 'It works equally well in every language',
        b: 'It compresses non-English text less',
        c: 'It strips useful content from non-English text',
        e: 'It translates the context into English first',
        mmr: 300,
        tags: ['Context Selection', 'Compression Languages'],
        explanation: 'A 2026 audit over ten languages and eleven target models found English-trained compressors stripped useful content from non-English contexts at keep rates where English survived. Chinese retained essentially nothing at one setting.'
    },
    {
        setup: 'You add LLMLingua prompt compression to cut latency in a retrieval service.',
        question: 'When did compression actually speed things up end to end?',
        a: 'Always, on any prompt and any hardware',
        b: 'Never, since compression adds no overhead',
        c: 'Only when length, ratio and hardware matched',
        e: 'Only on prompts under 100 tokens',
        mmr: 300,
        tags: ['Context Selection', 'Compression Speed'],
        explanation: 'A 2026 study of 30,000 queries over several open LLMs and three GPU classes found up to 18 percent speed-up when prompt length, compression ratio and hardware matched. Outside that window, the compression step cancelled the gain.'
    },
    {
        setup: 'In a production pipeline, you reorder retrieved passages so the best ones sit at the start and end.',
        question: 'What did a study of real pipelines find?',
        a: 'It fixes the main production problem',
        b: 'It doubled accuracy on every benchmark',
        c: 'No better than random shuffling',
        e: 'It works only with one passage',
        mmr: 300,
        tags: ['Long Context & Placement', 'Reordering'],
        explanation: 'A 2025 study found real retrievers also put distracting passages at the top ranks, so the position effect penalizes both kinds. Reordering to suit position bias did no better than random shuffling.'
    },
    {
        setup: 'You can retrieve more documents and run more generation steps per question, at higher compute.',
        question: 'What did a study find with that budget allocated well?',
        a: 'Gains stopped after the first extra step',
        b: 'Accuracy fell as compute grew',
        c: 'Gains grew nearly linearly with compute',
        e: 'Only the retriever\'s compute mattered',
        mmr: 300,
        tags: ['Long Context & Placement', 'Inference Scaling'],
        explanation: 'A 2024 study on long-context models found that with an optimal allocation, retrieval performance grew nearly linearly with inference compute, up to 58.9 percent over standard retrieval.'
    },
    {
        setup: 'You keep the right document in first place and shuffle the other four retrieved documents.',
        question: 'What happens to the model\'s answers across orderings?',
        a: 'They stay identical every time',
        b: 'Only the answer length changes',
        c: 'They still change substantially',
        e: 'They improve with each new order',
        mmr: 300,
        tags: ['Long Context & Placement', 'Document Order'],
        explanation: 'A 2026 study with top-5 retrieval on three QA datasets found answers varied substantially across permutations of the retrieved set, even with the gold document fixed in first place.'
    },
    {
        setup: 'You give a model accurate API documentation for a private library it has never seen.',
        question: 'What do studies find about its API usage?',
        a: 'Accurate documentation removes all API errors',
        b: 'The model ignores documentation entirely',
        c: 'It still misuses the APIs fairly often',
        e: 'It only fails on very old libraries',
        mmr: 300,
        tags: ['Code & Repository Context', 'Private Libraries'],
        explanation: 'Two 2026 studies found that even with accurate documentation in context, models still misuse private-library APIs. Documentation tells a model what to call more than how to call it.'
    },
    {
        setup: 'Your retrieved documentation describes an API that changed after the model\'s training.',
        question: 'What did a study of 270 real API updates find?',
        a: 'Models adopt the new API every time',
        b: 'Models refuse to write the code',
        c: 'Models often keep the outdated usage',
        e: 'Only small models ever see the update',
        mmr: 300,
        tags: ['Code & Repository Context', 'API Evolution'],
        explanation: 'A 2026 study of 270 API updates across eight Python libraries and 11 models found only 42.55 percent of code executable without full documentation, and 66.36 percent with structured documentation. Models kept outdated patterns.'
    },
    {
        setup: 'Your code generator produces calls that do not match your project\'s types and APIs.',
        question: 'What fixed many of these errors in studies?',
        a: 'Sampling more answers at random',
        b: 'Shortening the prompt to the function alone',
        c: 'Checking output against the repository statically',
        e: 'Using a model with a longer context',
        mmr: 300,
        tags: ['Code & Repository Context', 'Static Analysis'],
        explanation: 'A 2023 study let static analysis guide decoding, and a 1.1B model beat text-davinci-003 on compilation. A 2024 study fed compiler feedback back in and improved GPT-3.5-Turbo and Code Llama by over 80 percent.'
    },
];
exports.default = contextRetrievalSeniorQuestions;
