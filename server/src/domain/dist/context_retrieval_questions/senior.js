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
        question: 'What happened to accuracy when such compression was measured?',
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
        question: 'How did such models hold up as noise rose?',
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
        c: 'It did no better than random shuffling',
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
    {
        setup: 'You give the model perfect documents that contain the answer, for QA and code tasks.',
        question: 'What share of samples still failed in one study?',
        a: 'None, perfect documents fix every case',
        b: 'Over 80 percent of samples',
        c: 'Up to about 12.6 percent',
        e: 'Exactly half of all samples',
        mmr: 300,
        tags: ['Grounding in Sources', 'Perfect Documents'],
        explanation: 'A 2024 study over three LLMs found up to 12.6 percent of samples failed with retrieval even when the documents were perfect, and an 11-model study found robustness to retrieval varied by task.'
    },
    {
        setup: 'You read a 2025 systematic review of 128 studies on retrieval augmentation.',
        question: 'How do most of those studies score answers?',
        a: 'By blinded expert human review',
        b: 'By measured business outcomes',
        c: 'By word overlap with reference answers',
        e: 'By the cost of each request',
        mmr: 300,
        tags: ['Grounding in Sources', 'Evaluation Practice'],
        explanation: 'A 2025 systematic review of 128 studies from 2020 to 2025 found evaluation remained overlap-heavy, mostly exact match and F1, and the results too heterogeneous for a meta-analysis.'
    },
    {
        setup: 'A 2026 biomedical study varies the model, the retriever and the corpus across ten datasets.',
        question: 'Which choice had by far the largest effect?',
        a: 'The retrieval method',
        b: 'The retrieval corpus',
        c: 'The backbone model',
        e: 'Expert versus layman sources',
        mmr: 300,
        tags: ['Grounding in Sources', 'Model Choice'],
        explanation: 'Across five open models from 7B to 72B, ten datasets, four retrievers and four corpora, the choice of backbone model had a much larger effect than retriever or corpus, and retrieval added only 1 to 2 points.'
    },
    {
        setup: 'Theory links an embedding\'s dimension to which document sets any query can return.',
        question: 'What did a 2026 follow-up add to that explanation?',
        a: 'Dimension alone fully explains the failures',
        b: 'The theory was shown to be false',
        c: 'Domain shift and relevance misalignment matter too',
        e: 'Only tokenization artifacts cause the failures',
        mmr: 300,
        tags: ['Search & Ranking', 'Embedding Dimension'],
        explanation: 'A 2025 result linked single-vector embedding limits to dimension, and a 2026 follow-up found domain shift and relevance misalignment major contributors too. Multi-vector models were markedly stronger.'
    },
    {
        setup: 'Your corpus is small, and you are prototyping dense retrieval quickly.',
        question: 'What did operational advice say about flat brute-force indexes?',
        a: 'They need a dedicated vector database',
        b: 'They are never acceptable in practice',
        c: 'They are a viable option at that scale',
        e: 'They are less accurate than HNSW',
        mmr: 300,
        tags: ['Search & Ranking', 'Flat Indexes'],
        explanation: '2024 operational results on BEIR found flat brute-force indexes viable for smaller corpora and rapid prototyping, and a 2023 study served OpenAI embeddings from a standard search library without a dedicated vector store.'
    },
    {
        setup: 'A per-query classifier decides whether each query needs reranking.',
        question: 'How did it compare with always reranking?',
        a: 'Worse recall and higher cost',
        b: 'Identical results at identical cost',
        c: 'Better recall and fewer harmful reranks',
        e: 'Better recall but far higher cost',
        mmr: 300,
        tags: ['Search & Ranking', 'Adaptive Reranking'],
        explanation: 'A 2026 benchmark found adaptive reranking decisions reduced harmful reranks by about 25 percent and raised Recall@1 by about 6 percent compared with always reranking.'
    },
    {
        setup: 'You compare prepending document context to each chunk with late chunking, which embeds first and splits after.',
        question: 'What trade-off did a 2025 comparison find?',
        a: 'Late chunking was better and more expensive',
        b: 'Both performed identically on all tests',
        c: 'Prepended context was more coherent but costlier',
        e: 'Prepended context was cheaper and worse',
        mmr: 300,
        tags: ['Chunking & Document Preparation', 'Contextual Chunks'],
        explanation: 'A 2025 comparison found contextual retrieval, which prepends document context to each chunk, preserved semantic coherence better but required more compute, while late chunking was more efficient but lost relevance and completeness.'
    },
    {
        setup: 'You index single propositions instead of 100-word passages.',
        question: 'Where did the finer units stop helping?',
        a: 'On simple single-hop factual questions',
        b: 'On every question type equally',
        c: 'On multi-hop questions needing several facts',
        e: 'On questions with numbers in them',
        mmr: 300,
        tags: ['Chunking & Document Preparation', 'Granularity'],
        explanation: 'A 2025 study with DPR and Contriever and LLaMA-2-7B-Chat found proposition-level indexing raised Recall@20 by up to 6.8 points and helped single-hop accuracy, but on HotpotQA passages did as well or better.'
    },
    {
        setup: 'Your knowledge base is built by running OCR over scanned forms.',
        question: 'What did an OCR benchmark find about current solutions?',
        a: 'Current OCR is clean enough for any pipeline',
        b: 'OCR noise has no effect on answers',
        c: 'None was good enough for a clean knowledge base',
        e: 'Only handwriting causes any measurable errors',
        mmr: 300,
        tags: ['Chunking & Document Preparation', 'OCR'],
        explanation: 'OHRBench, 8,561 document images from seven domains, found no current OCR solution competent for building high-quality knowledge bases, and retrieval performance fell with the degree of OCR noise.'
    },
    {
        setup: 'A clinical pipeline on Gemini 1.0 Pro changes only its chunking, from fixed tokens to topic-aligned chunks.',
        question: 'What happened to answer accuracy on 30 questions?',
        a: 'It stayed at about 50 percent',
        b: 'It fell below the fixed baseline',
        c: 'It rose from 50 to 87 percent',
        e: 'It rose only for retrieval recall',
        mmr: 300,
        tags: ['Chunking & Document Preparation', 'Clinical Chunking'],
        explanation: 'A 2025 study built four otherwise identical pipelines on Gemini 1.0 Pro. Adaptive, topic-aligned chunking reached 87 percent accuracy against 50 percent for the fixed-token baseline, with no change to the model.'
    },
    {
        setup: 'You test Claude-4 Sonnet with 80 percent of its retrieved Arabic documents replaced by noise.',
        question: 'How much accuracy did it lose?',
        a: 'It fell to near zero',
        b: 'It lost about half its accuracy',
        c: 'It lost fewer than five points',
        e: 'It gained accuracy from the noise',
        mmr: 300,
        tags: ['Context Selection', 'Noise Robustness'],
        explanation: 'A 2026 Arabic benchmark found Claude-4 Sonnet lost 4.67 points at 80 percent noise. Every model tested lost accuracy as noise rose, but 2025-era frontier models lost little, and an 11-model study found robustness varied by task.'
    },
    {
        setup: 'Your team compares a plain retrieve-then-read pipeline with an elaborate multi-stage one at equal tokens.',
        question: 'What did 2024 and 2025 comparisons find?',
        a: 'The multi-stage pipeline won by far',
        b: 'Both failed on long-context benchmarks',
        c: 'The plain pipeline matched or beat it',
        e: 'Neither could be compared fairly',
        mmr: 300,
        tags: ['Context Selection', 'Simple Pipelines'],
        explanation: '2024 and 2025 comparisons under matched token budgets found a simple retrieve-then-read pipeline that keeps passages in document order matched or beat more elaborate multi-stage pipelines on long-context QA.'
    },
    {
        setup: 'You prune retrieved passages using a signal from the generator, not from the retriever.',
        question: 'What did a 2026 study find on quality and tokens?',
        a: 'Lower F1 at the same token count',
        b: 'Higher F1 but three times the tokens',
        c: 'Higher F1 with far fewer input tokens',
        e: 'No change in F1 or in tokens',
        mmr: 300,
        tags: ['Context Selection', 'Generator-Aligned Pruning'],
        explanation: 'A 2026 study over five QA benchmarks found generator-aligned pruning raised F1 by 12 to 20 percent relative while cutting final input tokens by 76 to 79 percent. Retriever relevance scores alone correlated weakly with answers.'
    },
    {
        setup: 'A study injects two competing sources, counterbalancing their order across 252,000 trials.',
        question: 'Which edits barely changed which source got cited?',
        a: 'Changes to topical relevance',
        b: 'Changes to list position',
        c: 'Edits to formatting only',
        e: 'Adding a recent timestamp',
        mmr: 300,
        tags: ['Long Context & Placement', 'Citation Drivers'],
        explanation: 'A 2026 study of 252,000 trials over six LLMs found topical relevance and list position drove which source was cited first, with price and recency cues helping too. Formatting-only edits had little impact.'
    },
    {
        setup: 'Your persistent assistant either replays the full history each turn or reads from a retrieval store.',
        question: 'How do the two cost profiles differ?',
        a: 'Both grow with every turn equally',
        b: 'The store costs more per turn as it grows',
        c: 'Long context grows per call, the store stays flat',
        e: 'Neither cost depends on context length',
        mmr: 300,
        tags: ['Long Context & Placement', 'Cost Profiles'],
        explanation: 'A 2026 cost model with GPT-5-mini found long-context inference charges more per turn as context grows even with caching, while a memory store\'s read cost stays roughly fixed after one write. A second study found a retrieval baseline 8.4 times cheaper.'
    },
    {
        setup: 'You can add file-level dependencies from static analysis to the prompt, or retrieval, or both.',
        question: 'How did the two compare in a 2024 study?',
        a: 'Retrieval won and the two conflicted',
        b: 'Static analysis hurt every model tested',
        c: 'Dependencies were cheaper, and both complemented',
        e: 'Neither helped repository-level completion',
        mmr: 300,
        tags: ['Code & Repository Context', 'Dependencies or Retrieval'],
        explanation: 'A 2024 study on several code LLMs over CrossCodeEval found file-level dependencies in the prompt improved completion and were more cost-effective than retrieval augmentation, and the two were complementary.'
    },
    {
        setup: 'Each paper proposing structure-aware code retrieval reports its own gain over similarity retrieval.',
        question: 'Why do the reported gains vary so widely?',
        a: 'Because similar code is the best context',
        b: 'Because the benchmarks were identical',
        c: 'Because each study tests its own method',
        e: 'Because only Python was studied',
        mmr: 300,
        tags: ['Code & Repository Context', 'Reported Gains'],
        explanation: 'Four independent 2024 to 2026 studies found structure-following context beat similarity-only retrieval, with gains from 14 to 60 percent relative. Each proposes and evaluates its own method, so the direction is solid and the size varies.'
    },
    {
        setup: 'You score a coding agent on whether it found the right files, not only on whether it fixed the issue.',
        question: 'What gap did a benchmark with gold context reveal?',
        a: 'Agents use everything they explore',
        b: 'Agents explore almost nothing at all',
        c: 'Agents use much less than they explore',
        e: 'Gold context made agents slower only',
        mmr: 300,
        tags: ['Code & Repository Context', 'Explored Context'],
        explanation: 'A 2026 benchmark of 1,136 issue tasks with human-annotated gold context tracked agent trajectories and found substantial gaps between explored and utilized context. Agents favored recall over precision.'
    },
    {
        setup: 'A product team wants to use a 12 times cheaper model for its retrieval answers.',
        question: 'What made that possible in a 2025 production study?',
        a: 'Removing citations from the answers',
        b: 'Shorter retrieved passages only',
        c: 'Checking citations after generation',
        e: 'A larger context window',
        mmr: 300,
        tags: ['Grounding in Sources', 'Cheaper Models'],
        explanation: 'A 2025 production study added post-processing that cross-checks citations against retrieved articles, raised accuracy by 15.46 percent relative, and found this could let a model about 12 times cheaper keep comparable performance.'
    },
    {
        setup: 'An automatic attribution checker disagrees with human annotators on hundreds of cases.',
        question: 'What did a 2024 error analysis find behind most failures?',
        a: 'Bugs in the benchmark\'s labels',
        b: 'Claims written in passive voice',
        c: 'Missed nuance and unseen information',
        e: 'Very long cited documents',
        mmr: 300,
        tags: ['Grounding in Sources', 'Attribution Errors'],
        explanation: 'AttributionBench analyzed over 300 errors and found most failures came from missed nuance and from a gap between what the model saw and what human annotators had. A fine-tuned GPT-3.5 reached about 80 percent macro-F1.'
    },
    {
        setup: 'Doubling the retrieval corpus lifted a mid-sized model to match a larger one.',
        question: 'What did a 2025 study say drove the gain?',
        a: 'Better use of each retrieved passage',
        b: 'Faster generation at inference time',
        c: 'More coverage of answer-bearing passages',
        e: 'Fewer passages retrieved per question',
        mmr: 300,
        tags: ['Grounding in Sources', 'Coverage'],
        explanation: 'A 2025 study found corpus scaling can match moving to a larger model tier, and the gain came mainly from coverage of answer-bearing passages, while how well the model used them stayed largely unchanged.'
    },
    {
        setup: 'You compare your team\'s retrieval evaluation practice with industry interview data.',
        question: 'What did 2025 interviews find about industry evaluation?',
        a: 'Heavy reliance on automated metrics',
        b: 'No evaluation of any kind',
        c: 'Mostly human review, little automation',
        e: 'Evaluation only by model vendors',
        mmr: 300,
        tags: ['Grounding in Sources', 'Industry Evaluation'],
        explanation: 'Two 2025 interview studies found industry retrieval systems evaluated predominantly by humans rather than automated methods, with requirements focused on data protection, security and quality.'
    },
    {
        setup: 'A 2022 embedding model was the first unsupervised model to beat BM25 on BEIR.',
        question: 'Why does that not settle it for smaller models?',
        a: 'BEIR has no English datasets',
        b: 'BM25 was not tested on BEIR',
        c: 'Smaller dense models still trailed BM25',
        e: 'Unsupervised models cannot be deployed',
        mmr: 300,
        tags: ['Search & Ranking', 'Smaller Embeddings'],
        explanation: 'E5 in 2022 beat BM25 on BEIR without supervision, but a 2024 Dutch benchmark found only the larger dense models did. Smaller multilingual models still fell behind the keyword baseline.'
    },
    {
        setup: 'Your clinical search must separate findings that are present from findings that are absent.',
        question: 'Why is a plain embedding search risky here?',
        a: 'Embeddings cannot store medical words',
        b: 'Embeddings are too slow for clinics',
        c: 'Embeddings often score negations as near-identical',
        e: 'Embeddings only match exact spelling',
        mmr: 300,
        tags: ['Search & Ranking', 'Clinical Negation'],
        explanation: 'Three studies, on 2019 biomedical sentence embeddings, 2025 universal embeddings and 2026 dual encoders, found text embeddings largely blind to negation. A finding and its absence can score as near-identical.'
    },
    {
        setup: 'You must cut retrieval latency without changing the embedding model.',
        question: 'Which chunking change tends to lower latency?',
        a: 'Smaller chunks with more overlap',
        b: 'Doubling the number of chunks',
        c: 'Larger chunks and fewer of them',
        e: 'Splitting every sentence in two',
        mmr: 300,
        tags: ['Chunking & Document Preparation', 'Latency Tuning'],
        explanation: 'Two 2026 studies found larger segments reduced retrieval latency through lower index density, while more, smaller chunks enlarged the index and raised latency. The trade is against precision on short answers.'
    },
    {
        setup: 'Your corpus includes engineering diagrams that carry key information in their layout.',
        question: 'How did text-only chunking methods do on them?',
        a: 'As well as on plain text',
        b: 'Better than on plain text',
        c: 'Poorly, whatever the method',
        e: 'Well, if chunks were large',
        mmr: 300,
        tags: ['Chunking & Document Preparation', 'Diagrams'],
        explanation: 'A 2026 study on oil and gas enterprise documents found all four text-only chunking methods had limited effectiveness on piping and instrumentation diagrams, which encode meaning visually and spatially.'
    },
    {
        setup: 'A vendor sells per-chunk LLM enrichment with summaries, keywords and questions.',
        question: 'What did a preregistered test find under hybrid retrieval?',
        a: 'Large gains over every baseline',
        b: 'Gains only in a second language',
        c: 'Gains matching a free section-path prefix',
        e: 'Lower recall than raw character windows',
        mmr: 300,
        tags: ['Chunking & Document Preparation', 'Per-Chunk Enrichment'],
        explanation: 'A 2026 study with a committed analysis plan found per-chunk LLM enrichment gave no planned-comparison gain over a free section-path prefix or over contextual retrieval under hybrid retrieval, at about 1,000 input tokens per chunk.'
    },
    {
        setup: 'Your long-context model supports 128K tokens, so you retrieve hundreds of passages.',
        question: 'What drives the decline in quality as you add more?',
        a: 'Truncation of the final answer',
        b: 'Passages in other languages',
        c: 'Hard negatives that look relevant',
        e: 'The model\'s tokenizer limits',
        mmr: 300,
        tags: ['Context Selection', 'Hard Negatives'],
        explanation: 'Four studies on 2024 to 2026 models, including long-context models, found quality rises then falls as passages are added, and identified hard negatives, passages that look relevant and are not, as the driver.'
    },
    {
        setup: 'A translate-then-compress pipeline is proposed for non-English retrieved context.',
        question: 'How did it compare with compressing natively?',
        a: 'It failed on every language tested',
        b: 'It doubled the token cost',
        c: 'It often matched at half the tokens',
        e: 'It only helped Chinese text',
        mmr: 300,
        tags: ['Context Selection', 'Translate First'],
        explanation: 'A 2026 audit found English-trained compressors stripped useful content outside English, and a translate-then-compress pipeline matched or beat native compression at roughly half the token cost in three of five languages tested.'
    },
    {
        setup: 'Your generator is a frontier model, and your questions are precise and well defined.',
        question: 'What matters most for answer quality then?',
        a: 'A heavy passage selection step',
        b: 'Adding more distractor passages',
        c: 'Recall, getting the evidence in',
        e: 'Shorter questions from users',
        mmr: 300,
        tags: ['Context Selection', 'Strong Generators'],
        explanation: 'A 2024 controlled study found that with a strong generator on clear tasks, improving knowledge recall was key and a selection step added little. Selection mattered more for weaker generators and ambiguous tasks.'
    },
    {
        setup: 'You add chain-of-thought prompting to a long-context retrieval task.',
        question: 'What did 2025 benchmarks find about reasoning models there?',
        a: 'They ignored the distracting content',
        b: 'They solved the task at any length',
        c: 'They were more easily distracted',
        e: 'They needed no retrieval at all',
        mmr: 300,
        tags: ['Long Context & Placement', 'Chain of Thought'],
        explanation: 'Two 2025 benchmarks found chain-of-thought and reasoning models did not rescue long-context retrieval, and reasoning models were more easily distracted by irrelevant content.'
    },
    {
        setup: 'In one industrial study, the best semantic quality and the best exact match came at different context sizes.',
        question: 'What does that imply for choosing context length?',
        a: 'Longer context is always better',
        b: 'One length suits every goal',
        c: 'Your goal decides the length',
        e: 'Context length never matters',
        mmr: 300,
        tags: ['Long Context & Placement', 'Choosing Length'],
        explanation: 'A 2026 study with SPLADE and Mistral-8B found semantic quality peaked at small contexts and exact match at larger ones, with a quality cliff past about 2,500 tokens. The best context size depends on what you measure.'
    },
    {
        setup: 'A production completion system splits cross-file context into dependency context and similar-code context.',
        question: 'What did combining both buy at Ant Group?',
        a: 'Slower completions above one second',
        b: 'Lower acceptance than either alone',
        c: 'Higher acceptance at fewer tokens',
        e: 'Gains only for single-file projects',
        mmr: 300,
        tags: ['Code & Repository Context', 'Dual Context'],
        explanation: 'A 2026 report at Ant Group found the dual-context approach raised completion acceptance by 18 percent, used about 25 percent of baseline tokens, and kept average latency at 156 ms for over 10,000 developers.'
    },
    {
        setup: 'Your repair pipeline gives the model the whole surrounding repository for every bug.',
        question: 'What did a 2024 study find about that broad context?',
        a: 'It was always precise enough',
        b: 'It fixed every bug it was shown',
        c: 'It was frequently redundant and imprecise',
        e: 'It made the model refuse to answer',
        mmr: 300,
        tags: ['Code & Repository Context', 'Broad Repair Context'],
        explanation: 'A 2024 study of repository-level bugs found naive repository context often redundant, imprecise and over the prompt limit. A precise context extraction method raised repair by up to 160 percent.'
    },
    {
        setup: 'A 2023 study trains a code model with repository context, then compares it with far larger models.',
        question: 'Which larger model did it nearly match?',
        a: 'None, it lost to every model',
        b: 'Only models under one billion parameters',
        c: 'StarCoderBase, about 70 times larger',
        e: 'Only text-davinci-003 on prose',
        mmr: 300,
        tags: ['Code & Repository Context', 'Trained Context'],
        explanation: 'RepoFusion, in 2023, trained models with repository context that beat the 73 times larger CodeGen-16B and closely matched the roughly 70 times larger StarCoderBase on single-line completion.'
    },
    {
        setup: 'A method decomposes a coding task into steps and retrieves APIs by description.',
        question: 'Which source did its preliminary study find noisy?',
        a: 'In-file code around the target',
        b: 'API information for each step',
        c: 'Similar code from elsewhere',
        e: 'The user\'s task description',
        mmr: 300,
        tags: ['Code & Repository Context', 'Noisy Sources'],
        explanation: 'A 2025 ICSE study found in-file code and API information helped while similar code often added noise, degrading results by up to 15 percent. Its method retrieves APIs by semantic description instead.'
    },
    {
        setup: 'A healthcare review compares retrieval, verification and human review for cutting hallucinations.',
        question: 'What trade-off did it report for human review?',
        a: 'Smaller reductions at lower cost',
        b: 'No reduction at any cost',
        c: 'Larger reductions at a scalability cost',
        e: 'Reductions only for imaging tasks',
        mmr: 300,
        tags: ['Grounding in Sources', 'Human Review'],
        explanation: 'A 2026 systematic review of 44 healthcare studies found retrieval cut hallucinations by 30 to 50 percent and retrieval with verification beat either alone, while human review reached larger reductions at a scalability cost.'
    },
    {
        setup: 'You compare GPT-4 answering cancer questions with a curated source, with web search, and with no retrieval.',
        question: 'Which order of hallucination rates did a study find?',
        a: 'Web search lowest, curated highest',
        b: 'All three about equal',
        c: 'Curated lowest, then web, then none',
        e: 'No retrieval lowest of the three',
        mmr: 300,
        tags: ['Grounding in Sources', 'Three Setups'],
        explanation: 'A 2024 study with 62 cancer questions found GPT-4 hallucinated on 0 percent with the curated source, 6 percent with web search and about 40 percent with no retrieval.'
    },
    {
        setup: 'You audit an answer engine that cites more sources per answer than its rivals.',
        question: 'What happened to conflict risk as citations grew?',
        a: 'It fell steadily to zero',
        b: 'It did not change at all',
        c: 'It increased with more sources',
        e: 'It applied only to video sources',
        mmr: 300,
        tags: ['Grounding in Sources', 'More Citations'],
        explanation: 'A 2026 audit of Google AI summaries found 31.08 percent with citation inconsistencies, and conflict risk rose as more sources were cited and as citations appeared in more prominent positions.'
    },
    {
        setup: 'Your legal retrieval assistant gives wrong answers, and you must decide what to fix first.',
        question: 'Where did a legal benchmark attribute most outcomes?',
        a: 'To answer wording and style',
        b: 'To the user\'s legal knowledge',
        c: 'To misses in the retrieval stage',
        e: 'To the model\'s temperature',
        mmr: 300,
        tags: ['Search & Ranking', 'What To Fix First'],
        explanation: 'A legal benchmark attributed 74.25 percent of outcomes to retrieval misses against 2.58 percent to answer realization, and 2025 and 2026 studies also found retriever choice and evidence selection the dominant failure points.'
    },
    {
        setup: 'A citation-count rerank is laid over BM25 for research-agenda queries.',
        question: 'How did it compare with the best cosine retriever?',
        a: 'It lost by twenty points',
        b: 'It tied exactly',
        c: 'It gained about nine points',
        e: 'It failed on every query',
        mmr: 300,
        tags: ['Search & Ranking', 'Citation Rerank'],
        explanation: 'A 2026 audit found embeddings put only 15 to 21 percent of top-10 neighbors in the query\'s research agenda, and a simple citation-count rerank reached about 9 points above the best cosine retriever.'
    },
    {
        setup: 'Your retrieval quality is uneven: some queries are easy and others are hard.',
        question: 'What did per-query rerank decisions use as strong predictors?',
        a: 'Nothing, since reranking always helps',
        b: 'The time of day of the query',
        c: 'Topic-based features of the query',
        e: 'The number of past users',
        mmr: 300,
        tags: ['Search & Ranking', 'Rerank Predictors'],
        explanation: 'A 2026 study built a classifier that decides whether to rerank from local query uncertainty and global features, and found topic-based features strong predictors, cutting harmful reranks by about 25 percent.'
    },
    {
        setup: 'Your questions need context spread across a long section of a report.',
        question: 'Which chunk sizes did a multi-dataset study favor for that?',
        a: 'Tiny chunks of 16 tokens',
        b: 'Single sentences only',
        c: 'About 512 to 1024 tokens',
        e: 'Whole documents of any length',
        mmr: 300,
        tags: ['Chunking & Document Preparation', 'Broad Context'],
        explanation: 'A 2025 multi-dataset study found 64 to 128 tokens best for concise fact-based answers and 512 to 1024 tokens best when broader context is needed, and embedding models differed in which size suited them.'
    },
    {
        setup: 'Across six domains and five embedding models, naive character chunking is the baseline.',
        question: 'How did the best content-aware method compare on nDCG@5?',
        a: 'Slightly below the baseline',
        b: 'About the same as the baseline',
        c: 'Nearly double the baseline',
        e: 'Ten times the baseline',
        mmr: 300,
        tags: ['Chunking & Document Preparation', 'Content-Aware Gains'],
        explanation: 'A 2026 study of 36 methods found paragraph group chunking reached a mean nDCG@5 of about 0.459 against under 0.244 for fixed-size character chunking, with Precision@1 of about 24 percent against 2 to 3 percent.'
    },
    {
        setup: 'Data quality frameworks built for static datasets are applied to a retrieval pipeline.',
        question: 'What did a 2025 interview study conclude about them?',
        a: 'They cover retrieval systems fully',
        b: 'They apply only to the final answers',
        c: 'They need new dimensions for retrieval',
        e: 'They make evaluation unnecessary',
        mmr: 300,
        tags: ['Chunking & Document Preparation', 'Quality Frameworks'],
        explanation: 'A 2025 study of 16 practitioner interviews derived 15 data quality dimensions across four retrieval stages and concluded that traditional frameworks need new dimensions, concentrated in early steps.'
    },
    {
        setup: 'Your failure analysis reads every wrong answer from a minimal retrieval pipeline.',
        question: 'What share of failures came from chunk boundaries?',
        a: 'None of the failures',
        b: 'Nearly all of the failures',
        c: 'About 18 percent of failures',
        e: 'Exactly half of the failures',
        mmr: 300,
        tags: ['Chunking & Document Preparation', 'Failure Analysis'],
        explanation: 'A 2026 study with Llama-3.1-8B over 120 academic-regulation documents found 17.9 percent of failures caused by chunk-boundary fragmentation in a manual error analysis.'
    },
    {
        setup: 'A clinical preprint gives GPT-4o-mini retrieved context that is mostly irrelevant.',
        question: 'What happened to its unsupported claims?',
        a: 'They fell to zero',
        b: 'They stayed near 5 percent',
        c: 'They rose about ninefold',
        e: 'They fell by half',
        mmr: 300,
        tags: ['Context Selection', 'Irrelevant Context'],
        explanation: 'A clinical preprint on GPT-4o-mini found unsupported claims rising from 5 to 43.6 percent with irrelevant retrieved context. Five QA benchmarks on 2023 models also found accuracy can fall below the no-retrieval baseline.'
    },
    {
        setup: 'Your long-form answers draw on eight LLMs and up to thirty retrieved snippets.',
        question: 'Where did long-form quality stop improving?',
        a: 'After the first snippet',
        b: 'Never, it kept improving',
        c: 'After about fifteen snippets',
        e: 'After about one hundred snippets',
        mmr: 300,
        tags: ['Context Selection', 'Long-Form Snippets'],
        explanation: 'A 2025 study of long-form QA across eight LLMs found quality improved steadily up to 15 snippets and then stagnated or declined, while a 2024 study found 5 to 10 documents optimal for short QA.'
    },
    {
        setup: 'An expert panel reviews the top-16 passages retrieved for GPT-4o on medical questions.',
        question: 'What share of those passages did experts judge relevant?',
        a: 'Nearly all of them',
        b: 'About three quarters',
        c: 'About a fifth of them',
        e: 'None of them at all',
        mmr: 300,
        tags: ['Context Selection', 'Expert Review'],
        explanation: 'A 2025 large-scale expert evaluation on GPT-4o and Llama-3.1-8B found only 22 percent of top-16 passages relevant, and factuality fell by up to 6 percent. Retrieval and evidence selection were the key failure points.'
    },
    {
        setup: 'Your retriever brings both relevant and distracting passages to the top ranks.',
        question: 'Why did position bias matter little in such pipelines?',
        a: 'It is the main problem to fix there',
        b: 'Top ranks are always relevant',
        c: 'Position hurts both kinds of passage alike',
        e: 'Position bias only affects images',
        mmr: 300,
        tags: ['Long Context & Placement', 'Mixed Top Ranks'],
        explanation: 'A 2025 study found retrieval pipelines systematically bring highly distracting passages to the top ranks, so position bias penalizes relevant and distracting passages in turn, and its real impact was marginal.'
    },
    {
        setup: 'Your routing method uses the model\'s own self-reflection to choose retrieval or long context.',
        question: 'What did a 2024 study report for this approach?',
        a: 'Higher cost than full context',
        b: 'Lower quality than retrieval alone',
        c: 'Comparable quality at much lower cost',
        e: 'Gains only on dialogue questions',
        mmr: 300,
        tags: ['Long Context & Placement', 'Self-Route'],
        explanation: 'A 2024 study on Gemini-1.5 and GPT-4 proposed Self-Route, routing queries to retrieval or long context by model self-reflection, which significantly reduced cost while keeping performance comparable to long context.'
    },
    {
        setup: 'A code model is trained to judge whether retrieval will improve its next completion.',
        question: 'What did selective retrieval achieve in online serving?',
        a: 'Slower serving and lower quality',
        b: 'No change in speed or quality',
        c: 'Up to 70 percent faster, same quality',
        e: 'Faster serving but much lower quality',
        mmr: 300,
        tags: ['Code & Repository Context', 'Selective Retrieval'],
        explanation: 'A 2024 study found a large share of retrieved contexts unhelpful or harmful, and selective retrieval brought up to 70 percent inference speedup in online serving without harming performance.'
    },
    {
        setup: 'A Bash generation dataset tests whether models can use commands they never saw in training.',
        question: 'What did retrieving the relevant manual pages do?',
        a: 'Lowered exact match on every model',
        b: 'Changed nothing measurable',
        c: 'Raised exact match substantially',
        e: 'Helped only for Python code',
        mmr: 300,
        tags: ['Code & Repository Context', 'Bash Manuals'],
        explanation: 'DocPrompting in 2022 retrieved relevant documentation for natural-language-to-code and improved CodeT5 and GPT-Neo1.3B by up to 6.9 points absolute exact match on the tldr Bash dataset.'
    },
    {
        setup: 'Your completion tool finds internal API information only through import statements.',
        question: 'Why does that miss many needed APIs?',
        a: 'Imports always list every API',
        b: 'Internal APIs are never imported',
        c: 'Imports often do not exist yet',
        e: 'Import statements are too long',
        mmr: 300,
        tags: ['Code & Repository Context', 'Missing Imports'],
        explanation: 'A 2025 study noted import statements usually do not exist when needed internal APIs have not yet been used in a file, and inferred internal API information without them, beating similar-code retrieval by 22.72 percent relative.'
    },
    {
        setup: 'A study finds GPT-4 with retrieval beat clinicians on pre-operative questions.',
        question: 'What limits how far that result generalizes?',
        a: 'Clinicians were not tested',
        b: 'GPT-4 used no retrieval',
        c: 'Its narrow, curated task',
        e: 'Only one model was tested',
        mmr: 300,
        tags: ['Grounding in Sources', 'Narrow Tasks'],
        explanation: 'The 2025 study tested ten LLMs on 14 scenarios with curated local and international guidelines. A strong result in a narrow task with a curated source does not transfer to open retrieval.'
    },
    {
        setup: 'An audit uses three LLM judges to check claims grounded in videos.',
        question: 'How much did the unsupported rate depend on the judge?',
        a: 'Not at all, every judge agreed',
        b: 'It doubled with every judge',
        c: 'From 3.7 to 18.7 percent by strictness',
        e: 'It applied only to medical claims',
        mmr: 300,
        tags: ['Grounding in Sources', 'Judge Strictness'],
        explanation: 'A 2026 audit of Gemini 2.5 Pro found between 3.7 and 18.7 percent of video-grounded claims unsupported, depending on the judge\'s strictness, with 87.7 percent inter-rater agreement.'
    },
    {
        setup: 'Your knowledge-intensive questions have answers that sit in your document corpus.',
        question: 'Which generations of model has retrieval helped there?',
        a: 'Only the 2020 seq2seq models',
        b: 'Only GPT-4 and later models',
        c: 'Both 2020 and GPT-4-era models',
        e: 'No model since 2023',
        mmr: 300,
        tags: ['Grounding in Sources', 'Model Generations'],
        explanation: 'Retrieval improved factual accuracy on knowledge-intensive tasks from 2020 seq2seq models to 2024 GPT-3.5, GPT-4 and Mixtral, measured on benchmarks where the answer is in the corpus.'
    },
    {
        setup: 'A 2026 study compares chunking, embedding and LLM choices on Turkish documents with paired tests.',
        question: 'Which choice made the least difference?',
        a: 'Layout-aware chunking for tables',
        b: 'The choice of LLM',
        c: 'The choice among leading embeddings',
        e: 'The document\'s layout type',
        mmr: 300,
        tags: ['Search & Ranking', 'Least Difference'],
        explanation: 'A 2026 fully crossed Turkish study found the three leading embedding models statistically indistinguishable, while layout-aware chunking helped table-heavy documents far more than text-heavy ones.'
    },
    {
        setup: 'Your evaluation shows a large dense model beating BM25 zero-shot on English data.',
        question: 'What did a 2024 Dutch benchmark add?',
        a: 'All dense models beat BM25 in Dutch',
        b: 'BM25 failed on Dutch entirely',
        c: 'Only the larger dense models beat BM25',
        e: 'Dense models were never tested in Dutch',
        mmr: 300,
        tags: ['Search & Ranking', 'Dutch Benchmark'],
        explanation: 'A 2024 Dutch benchmark found only the larger dense models beat BM25 zero-shot, while smaller multilingual models fell behind, after E5 in 2022 first beat BM25 on BEIR.'
    },
    {
        setup: 'Your hybrid search fuses BM25 and dense scores for out-of-domain queries.',
        question: 'What gain over the dense model did one study measure?',
        a: 'None, since fusion lost',
        b: 'Over 200 percent',
        c: 'About 20 percent',
        e: 'Under 1 percent',
        mmr: 300,
        tags: ['Search & Ranking', 'Hybrid Gains'],
        explanation: 'A 2022 zero-shot hybrid study found 20.4 percent relative gain over the dense model and 9.54 percent over the keyword model, and other studies found hybrid wins most clearly out of domain and outside English.'
    },
    {
        setup: 'Five LLMs vote on which document variant is more retrievable, and they agree with each other often.',
        question: 'Did their high agreement mean they were right?',
        a: 'Yes, agreement proved accuracy',
        b: 'Yes, but only for short cases',
        c: 'No, they still missed retrieval winners',
        e: 'No, they agreed on nothing',
        mmr: 300,
        tags: ['Chunking & Document Preparation', 'Agreeing Judges'],
        explanation: 'A 2026 study found LLMs showed much higher within-group agreement than engineers, yet neither group consistently matched the retrieval-derived winners, and majority decisions fell below chance.'
    },
    {
        setup: 'You adopt contextualized chunking, which embeds before splitting, for search inside one document.',
        question: 'What did a 2026 reproduction find for that setting?',
        a: 'It helped in-document search most',
        b: 'It had no effect anywhere',
        c: 'It generally degraded in-document search',
        e: 'It only changed the index size',
        mmr: 300,
        tags: ['Chunking & Document Preparation', 'Contextualized Chunking'],
        explanation: 'A 2026 SIGIR reproduction found contextualized chunking improved in-corpus effectiveness but generally degraded in-document retrieval, and chunk size correlated only moderately with in-document effectiveness.'
    },
    {
        setup: 'A benchmark reports a sentence splitter with a 512-token window and 200-token overlap as best.',
        question: 'What did it find about compute for that splitter?',
        a: 'It was the most expensive tested',
        b: 'It needed a GPU per document',
        c: 'It remained efficient to compute',
        e: 'It could not run on long texts',
        mmr: 300,
        tags: ['Chunking & Document Preparation', 'Splitter Cost'],
        explanation: 'A 2025 benchmark of 2,520 retrieval runs found the sentence-based splitter with a 512-token window and 200-token overlap reached the highest token-level IoU while remaining compute-efficient.'
    },
    {
        setup: 'An LLM paraphrases each retrieved document into three versions to reinforce the answer.',
        question: 'Did those paraphrases improve answer correctness?',
        a: 'Yes, by about half',
        b: 'Yes, but only for long answers',
        c: 'No significant improvement at all',
        e: 'No, they caused refusals',
        mmr: 300,
        tags: ['Context Selection', 'Paraphrases'],
        explanation: 'A 2026 controlled study found duplicate redundancy and LLM paraphrasing did not significantly improve answer correctness, while documents of diverse genres improved it by 17 to 47 percent.'
    },
    {
        setup: 'You plan to deduplicate retrieved chunks on a clean academic corpus to save tokens.',
        question: 'How much context would byte-exact deduplication remove?',
        a: 'About half of it',
        b: 'About a quarter of it',
        c: 'Almost none of it',
        e: 'All of it',
        mmr: 300,
        tags: ['Context Selection', 'Clean Corpora'],
        explanation: 'A 2026 study found byte-exact deduplication removed only 0.16 percent on 22.2M clean BEIR passages, against 24.03 percent on enterprise patterns and 80.34 percent in multi-turn conversation.'
    },
    {
        setup: 'Metadata in your context helps a small model beat a frontier model on one task.',
        question: 'What made the difference, per a 2026 study?',
        a: 'The total amount of metadata',
        b: 'The frontier model\'s size',
        c: 'The metadata the model could use',
        e: 'The number of retrieved passages',
        mmr: 300,
        tags: ['Context Selection', 'Usable Metadata'],
        explanation: 'A 2026 study found answer quality depended not on how much metadata the context carried but on whether the model could act on it, and aligned metadata let a smaller model beat a frontier model by 19 F1 points.'
    },
    {
        setup: 'Your evaluation tracks both semantic quality and exact match as retrieved context grows.',
        question: 'Where did each measure peak in one 2026 study?',
        a: 'Both peaked at the longest context',
        b: 'Both peaked at the same size',
        c: 'Semantic quality small, exact match larger',
        e: 'Neither changed with context size',
        mmr: 300,
        tags: ['Long Context & Placement', 'Two Measures'],
        explanation: 'A 2026 study with SPLADE and Mistral-8B found semantic quality peaked at small contexts and exact match at larger ones, with a quality cliff beyond about 2,500 tokens.'
    },
    {
        setup: 'A model gets the right document first in a top-5 set, and you shuffle the rest.',
        question: 'What did a 2026 study call this weakness?',
        a: 'Lost in the middle',
        b: 'Needle in a haystack',
        c: 'Sensitivity to permutations',
        e: 'Context window overflow',
        mmr: 300,
        tags: ['Long Context & Placement', 'Shuffled Rest'],
        explanation: 'A 2026 study named retrieval permutation sensitivity: answers varied substantially across orders of the top-5 set even with the gold document first, a weakness distinct from positional bias.'
    },
    {
        setup: 'Your lost-in-the-middle test relies on an LLM judge and a few topics.',
        question: 'Which 2026 reproduction finding applies to your test?',
        a: 'Judges and topic counts never matter',
        b: 'LLM judges remove all variance',
        c: 'Few topics or judges can skew it',
        e: 'Only oracle documents bias results',
        mmr: 300,
        tags: ['Long Context & Placement', 'Judges and Topics'],
        explanation: 'A 2026 SIGIR reproducibility study found topic sampling a major source of variance, and traced a discrepancy with an industry study to limited topic coverage and reliance on LLM-based judges.'
    },
    {
        setup: 'Your context pipeline sends whole files, sorted alphabetically, to the completion model.',
        question: 'What did a 2025 study suggest improving first?',
        a: 'Sending more whole files',
        b: 'Sorting files by size',
        c: 'Chunking finer, ordering better',
        e: 'Removing all cross-file context',
        mmr: 300,
        tags: ['Code & Repository Context', 'Alphabetical Files'],
        explanation: 'A 2025 study found the order and granularity of context significantly influenced completion, and static-analysis chunk retrieval beat its best whole-file strategy by 6 percent.'
    },
    {
        setup: 'Your model keeps generating a deprecated function even after reading the update.',
        question: 'What explains this in a 2026 study of API evolution?',
        a: 'Models never see updates',
        b: 'Documentation was always missing',
        c: 'Outdated training patterns persist',
        e: 'The update notes were too short',
        mmr: 300,
        tags: ['Code & Repository Context', 'Deprecated Calls'],
        explanation: 'A 2026 study of 270 real API updates found LLMs struggle to prioritize external context over parametric knowledge, and outdated patterns persisted even when update specifications were provided.'
    },
    {
        setup: 'A repository QA benchmark draws its questions from real GitHub issues.',
        question: 'How did long-context models using the whole repository do?',
        a: 'They answered nearly every question',
        b: 'More context made them better each time',
        c: 'They struggled to answer effectively',
        e: 'They could not load the repository',
        mmr: 300,
        tags: ['Code & Repository Context', 'Repository Questions'],
        explanation: 'CoReQA, built from GitHub issues and comments across 176 repositories, found state-of-the-art proprietary and long-context models struggled to answer repository-level questions effectively.'
    },
];
exports.default = contextRetrievalSeniorQuestions;
