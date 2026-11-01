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
    },
    {
        setup: 'Your team adds retrieval over medical papers to a 70B open model that already knows medicine well.',
        question: 'How much did retrieval add in a large biomedical study?',
        a: 'A gain of twenty points or more',
        b: 'It roughly doubled answer accuracy',
        c: 'Only one or two points on average',
        e: 'It removed every wrong answer',
        mmr: 100,
        tags: ['Grounding in Sources', 'Specialist Domains'],
        explanation: 'A 2026 study of five open models from 7B to 72B, over ten biomedical datasets, found retrieval added only 1 to 2 points over no retrieval. The choice of model mattered far more than the retriever or the corpus. Measure the gain on your own questions before you count on it.'
    },
    {
        setup: 'An AI search tool answers with a citation after every sentence.',
        question: 'What do audits find about cited answers like these?',
        a: 'Every cited sentence is backed by its source',
        b: 'Citations appear only on sentences that are wrong',
        c: 'Many statements lack support in the cited source',
        e: 'The citations are usually fake web addresses',
        mmr: 100,
        tags: ['Grounding in Sources', 'Citations'],
        explanation: 'Audits of generative search from 2023 to 2026 found only about half of sentences fully supported by their citations, and citation problems in nearly a third of Google AI summaries. A citation shows where the tool looked, not that the source says it.'
    },
    {
        setup: 'You ask teams that run retrieval assistants in industry how they test answer quality.',
        question: 'What do interview studies say most teams rely on?',
        a: 'Fully automated scoring on every release',
        b: 'Benchmark leaderboards from the model vendor',
        c: 'People reading and judging the answers',
        e: 'Customer complaints as the only signal',
        mmr: 100,
        tags: ['Grounding in Sources', 'Evaluation'],
        explanation: 'Two 2025 interview studies found industry retrieval systems mostly at the prototype stage and evaluated mainly by human review rather than automated metrics. Data preparation was the challenge practitioners named most.'
    },
    {
        setup: 'Your company already runs a Lucene-based search cluster. A teammate wants embedding search for a new assistant.',
        question: 'Does embedding search need a separate vector database?',
        a: 'Yes, keyword engines cannot hold vectors at all',
        b: 'Yes, because vector search needs special hardware',
        c: 'No, an existing search library can serve it',
        e: 'No, embeddings are stored as plain keywords',
        mmr: 100,
        tags: ['Search & Ranking', 'Vector Stores'],
        explanation: 'A 2023 study served OpenAI embeddings from the HNSW index in Lucene on MS MARCO, and challenged the belief that a dedicated vector store is necessary. Later operational advice found flat indexes viable for smaller corpora too.'
    },
    {
        setup: 'You have thousands of labelled question and passage pairs from your own domain.',
        question: 'How does a dense retriever trained on them do?',
        a: 'Worse than BM25, since dense always loses',
        b: 'Exactly the same as BM25 keyword search',
        c: 'Clearly better than BM25 on that domain',
        e: 'Better only on questions in other languages',
        mmr: 100,
        tags: ['Search & Ranking', 'Dense Retrieval'],
        explanation: 'In 2020, a dense retriever trained on in-domain questions beat BM25 by 9 to 19 points in top-20 accuracy. The gain holds inside the domain it was trained on. Out of domain, BM25 often wins, so the training data decides.'
    },
    {
        setup: 'Your search already puts the right document first for most queries. Someone proposes a reranker on every query.',
        question: 'What can a reranker do when first results are strong?',
        a: 'It always improves the ranking further',
        b: 'It has no effect on the ranking',
        c: 'It can make the results worse',
        e: 'It only changes the response latency',
        mmr: 100,
        tags: ['Search & Ranking', 'Reranking'],
        explanation: 'A 2026 benchmark with open cross-encoder rerankers found that reranking every query is suboptimal: on strong first-stage results it can make things worse. Deciding per query when to rerank improved Recall@1 by about 6 percent.'
    },
    {
        setup: 'Two teams build the same assistant with the same model and retriever. Only their chunking differs.',
        question: 'How much can that one difference change accuracy?',
        a: 'Hardly at all, since the model is the same',
        b: 'Only latency changes, never accuracy',
        c: 'A lot, from about half to most answers',
        e: 'Only for questions in other languages',
        mmr: 100,
        tags: ['Chunking & Document Preparation', 'Chunking Impact'],
        explanation: 'With the model and retriever held fixed, changing only the chunking moved Gemini 1.0 Pro clinical answers from 50 to 87 percent accurate in one 2025 study, and roughly doubled retrieval scores across five embedding models in another.'
    },
    {
        setup: 'Your knowledge base is mostly PDF manuals with tables. You load them with a basic text extractor.',
        question: 'What does research say about the parsing step?',
        a: 'Parsing barely matters once retrieval is good',
        b: 'Retrieval removes the need to prepare documents',
        c: 'Parsing errors flow through into wrong answers',
        e: 'Only the choice of language model matters',
        mmr: 100,
        tags: ['Chunking & Document Preparation', 'Parsing'],
        explanation: 'Studies from 2024 to 2026 found that PDF conversion and OCR errors propagate into the answers. One pipeline went from 86.2 to 94.1 percent accuracy by changing only how its PDFs were converted and split.'
    },
    {
        setup: 'You halve your chunk size, so the same documents produce twice as many chunks.',
        question: 'What happens to the index and to retrieval latency?',
        a: 'Both shrink because each chunk is smaller',
        b: 'Neither changes in any measurable way',
        c: 'The index grows and retrieval gets slower',
        e: 'The index shrinks but retrieval slows',
        mmr: 100,
        tags: ['Chunking & Document Preparation', 'Chunk Size'],
        explanation: 'Two 2026 studies found that more, smaller chunks enlarge the index and raise retrieval latency, while larger chunks cut it. Small chunks can still win on precision, so the trade is speed against the kind of question you serve.'
    },
    {
        setup: 'Your team tunes retrieval until its nDCG relevance score rises sharply.',
        question: 'What does that score tell you about final answers?',
        a: 'Higher relevance always means better answers',
        b: 'It measures answer quality directly',
        c: 'It may barely track answer quality',
        e: 'It only predicts the response latency',
        mmr: 100,
        tags: ['Context Selection', 'Relevance Metrics'],
        explanation: 'A 2026 study across five QA benchmarks found retrieval relevance scores correlated weakly with end-to-end answer quality, and the link could turn negative when many passages were injected. Measure the answers, not only the ranking.'
    },
    {
        setup: 'Your retriever often returns three copies of the same paragraph from mirrored pages.',
        question: 'Do those duplicate copies help the model answer?',
        a: 'Yes, repetition makes the answer more certain',
        b: 'Yes, each copy adds new evidence',
        c: 'No, duplicates did not improve correctness',
        e: 'No, they always make the model refuse',
        mmr: 100,
        tags: ['Context Selection', 'Duplicates'],
        explanation: 'A 2026 controlled study found that duplicated or paraphrased documents did not significantly improve answer correctness, while documents of diverse genres improved it by 17 to 47 percent.'
    },
    {
        setup: 'You assume your retriever\'s top ten passages are all useful to the model.',
        question: 'What did a study of real retrieval pipelines find?',
        a: 'Top-ranked passages are nearly always relevant',
        b: 'Distracting passages only appear past rank 50',
        c: 'Most queries had a distractor near the top',
        e: 'Retrievers never return misleading passages today',
        mmr: 100,
        tags: ['Context Selection', 'Distractors'],
        explanation: 'A 2025 study on three benchmarks found over 60 percent of queries had at least one highly distracting passage among the top 10. An expert evaluation with GPT-4o found only 22 percent of top-16 passages relevant.'
    },
    {
        setup: 'You plan to send a 100,000-token manual with every chat message instead of retrieving sections.',
        question: 'What happens to cost as the context grows?',
        a: 'Cost stays flat once the manual is cached',
        b: 'Cost falls because the model reads faster',
        c: 'Each call costs more as the context grows',
        e: 'Cost depends only on the answer length',
        mmr: 100,
        tags: ['Long Context & Placement', 'Cost'],
        explanation: 'A 2026 cost model with GPT-5-mini found long-context inference charges more on every call as the context grows, even with prompt caching, while a retrieval store\'s read cost stays roughly fixed. At 100K tokens, retrieval became cheaper after about ten turns.'
    },
    {
        setup: 'Your assistant receives two retrieved pages that answer the same question equally well.',
        question: 'What most decides which page the model cites first?',
        a: 'The page with more bold formatting',
        b: 'Whichever page is longer overall',
        c: 'Topical relevance and its place in the list',
        e: 'The page with more headings and bullets',
        mmr: 100,
        tags: ['Long Context & Placement', 'Citation Order'],
        explanation: 'A 2026 study ran 252,000 trials over six LLMs with two competing sources. Topical relevance and list position were the biggest drivers of which source was cited first, and formatting-only edits had little effect.'
    },
    {
        setup: 'Some questions need a whole contract and others need one clause. You can send retrieved passages or the full contract.',
        question: 'What did studies find about routing each question?',
        a: 'Always sending the full contract is cheapest',
        b: 'Routing gives worse quality than either alone',
        c: 'It kept near full-context quality for less cost',
        e: 'Routing only helps when the model is small',
        mmr: 100,
        tags: ['Long Context & Placement', 'Routing'],
        explanation: 'A 2024 study on Gemini-1.5 and GPT-4 let the model route each query to retrieval or to the full context, and kept long-context quality at much lower cost. A 2026 cost model found about 25 percent fewer tokens at comparable quality.'
    },
    {
        setup: 'Your team uses a niche internal Python library that no public model was trained on.',
        question: 'What most helps a model write code against it?',
        a: 'A lower sampling temperature',
        b: 'A longer description of the task',
        c: 'Retrieving the library\'s API documentation',
        e: 'Asking the model to think step by step',
        mmr: 100,
        tags: ['Code & Repository Context', 'API Documentation'],
        explanation: 'Studies from 2022 to 2026 found that retrieving API documentation lets code models use libraries they never saw in training, with gains from 52 percent relative to 83 to 220 percent on less-common Python libraries.'
    },
    {
        setup: 'To help a model write a new function, you retrieve the five most similar functions from the repository.',
        question: 'What did a study find about retrieved similar code?',
        a: 'It is always the best context to retrieve',
        b: 'It only helps models under one billion parameters',
        c: 'It often adds noise and can cut results',
        e: 'It has no effect in either direction',
        mmr: 100,
        tags: ['Code & Repository Context', 'Similar Code'],
        explanation: 'A 2025 study on two benchmarks found in-file context and API information helped, while retrieved similar code often introduced noise and degraded results by up to 15 percent.'
    },
    {
        setup: 'A model with a huge context window gets your entire repository in its prompt.',
        question: 'How well do such models handle repository-level tasks?',
        a: 'They solve nearly all such tasks',
        b: 'More context always makes them better',
        c: 'They still struggle, even with everything given',
        e: 'They do best with the repository removed',
        mmr: 100,
        tags: ['Code & Repository Context', 'Whole Repository'],
        explanation: 'Benchmarks from 2025 and 2026 found frontier models still struggle on repository tasks with the whole repository available. GPT-5 passed 37.57 percent of masked-file reconstructions, and longer contexts did not consistently help.'
    },
];
exports.default = contextRetrievalJuniorQuestions;
