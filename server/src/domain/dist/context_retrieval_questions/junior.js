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
    {
        setup: 'A hospital gives GPT-4 retrieval over its own curated pre-operative guidelines.',
        question: 'How did its answers compare with human clinicians?',
        a: 'Far less accurate than the clinicians',
        b: 'Accurate only on questions about drugs',
        c: 'More accurate than the clinicians on that task',
        e: 'Identical to the clinicians on every case',
        mmr: 100,
        tags: ['Grounding in Sources', 'Clinical Guidelines'],
        explanation: 'A 2025 study of ten LLMs on 14 clinical scenarios found GPT-4 with retrieval over curated guidelines reached 96.4 percent accuracy against 86.6 percent for human answers. The task was narrow and the source curated.'
    },
    {
        setup: 'A legal research product is marketed as hallucination-free because it retrieves real case law.',
        question: 'What did an independent test of such tools find?',
        a: 'No made-up content in any answer',
        b: 'Errors only on questions about old cases',
        c: 'Made-up content on 17 to 33 percent',
        e: 'Errors only when citations were missing',
        mmr: 100,
        tags: ['Grounding in Sources', 'Legal Tools'],
        explanation: 'A preregistered 2024 evaluation of commercial legal research tools marketed as hallucination-free found them hallucinating on 17 to 33 percent of queries. Retrieval reduced made-up content but did not remove it.'
    },
    {
        setup: 'Two retrieved pages give different release dates for the same product.',
        question: 'What do retrieval-augmented models often do with such conflicts?',
        a: 'Always point out the conflict to the user',
        b: 'Refuse to answer until asked again',
        c: 'Miss the conflict and answer anyway',
        e: 'Average the two dates into one',
        mmr: 100,
        tags: ['Grounding in Sources', 'Conflicting Sources'],
        explanation: 'Three studies on GPT-3.5-era and 2024 models, including Gemini and Claude, found retrieval-augmented models often fail to notice that retrieved passages contradict each other or cannot answer, and answer anyway.'
    },
    {
        setup: 'Your team ships a dense retriever trained on Wikipedia to search your legal contracts.',
        question: 'What is the main risk compared with BM25?',
        a: 'Dense search always beats keyword search anyway',
        b: 'BM25 needs labelled legal data first',
        c: 'It can fall below BM25 out of domain',
        e: 'It will match BM25 on every query',
        mmr: 100,
        tags: ['Search & Ranking', 'Domain Shift'],
        explanation: 'BEIR, 18 English datasets in 2021, found BM25 a robust zero-shot baseline that dense retrievers trained on one domain often fell below on another. The finding replicated in 11 languages and in Dutch.'
    },
    {
        setup: 'A support bot searches tickets for customers who did not renew, using embeddings.',
        question: 'What results are likely near the top?',
        a: 'Only customers who did not renew',
        b: 'No results, since negation is rejected',
        c: 'Customers who did renew, ranked highly too',
        e: 'Only tickets that contain the word not',
        mmr: 100,
        tags: ['Search & Ranking', 'Negation'],
        explanation: 'Text embeddings are largely blind to negation. Studies of 2019 biomedical models, 2025 universal embeddings and 2026 retrievers found a sentence and its negation scoring as near-identical.'
    },
    {
        setup: 'Your assistant gives a wrong answer about a policy that is in your documents.',
        question: 'Where do most such failures start, per failure studies?',
        a: 'In the language model\'s reasoning step',
        b: 'In the user\'s choice of words',
        c: 'In retrieval missing the right passage',
        e: 'In the formatting of the final answer',
        mmr: 100,
        tags: ['Search & Ranking', 'Failure Points'],
        explanation: 'A legal benchmark attributed 74.25 percent of outcomes to retrieval misses against 2.58 percent to answer realization, and 2025 and 2026 studies also found retrieval and evidence selection the key failure points.'
    },
    {
        setup: 'Your users ask short factual questions, such as a single date or a part number.',
        question: 'Which chunk size suits those questions better?',
        a: 'The largest chunks your model can hold',
        b: 'Whole documents with no splitting at all',
        c: 'Small chunks of about 64 to 128 tokens',
        e: 'Any size, since size has no effect',
        mmr: 100,
        tags: ['Chunking & Document Preparation', 'Short Answers'],
        explanation: 'Studies in 2025 and 2026 found small chunks of 64 to 128 tokens favor short factual answers, while 512 to 1024 tokens favor answers that need broad context. Embedding models also differ in which size suits them.'
    },
    {
        setup: 'A procedure in your manual spans two chunks, and the answer needs both halves.',
        question: 'What helps recover evidence split at a chunk boundary?',
        a: 'Removing all overlap between chunks',
        b: 'Shrinking the chunks even further',
        c: 'Also fetching the neighboring chunk',
        e: 'Raising the model\'s temperature',
        mmr: 100,
        tags: ['Chunking & Document Preparation', 'Chunk Boundaries'],
        explanation: 'A 2026 study traced 17.9 percent of failures to chunk boundaries with Llama-3.1-8B. Another 2026 study expanded hits to neighboring chunks and reached 92.8 percent recall on boundary-split queries, at a token cost.'
    },
    {
        setup: 'Practitioners who build enterprise retrieval systems describe where their data problems appear.',
        question: 'Where did interviews find most data quality issues start?',
        a: 'In the final answer generation step',
        b: 'In the user interface of the chat',
        c: 'In early extraction and transformation steps',
        e: 'In the model\'s training data only',
        mmr: 100,
        tags: ['Chunking & Document Preparation', 'Data Quality'],
        explanation: 'Two 2025 interview studies found data quality problems in retrieval systems concentrate in the early extraction and transformation steps and propagate through the pipeline. Practitioners named preprocessing as a key challenge.'
    },
    {
        setup: 'Your retriever often returns passages that are off-topic for the question.',
        question: 'Can adding retrieval then make answers worse than none?',
        a: 'No, retrieval can only ever help',
        b: 'No, the model ignores weak passages',
        c: 'Yes, below the no-retrieval baseline',
        e: 'Only if the passages are in another language',
        mmr: 100,
        tags: ['Context Selection', 'Irrelevant Passages'],
        explanation: 'Five open-domain QA benchmarks on 2023 models found accuracy can fall below the no-retrieval baseline when most retrieved passages are irrelevant. A clinical preprint on GPT-4o-mini found unsupported claims rising from 5 to 43.6 percent.'
    },
    {
        setup: 'Your question-answering assistant must choose how many retrieved passages to include.',
        question: 'What range did a study find best for question answering?',
        a: 'One passage, never more',
        b: 'About 50 to 100 passages',
        c: 'Roughly 5 to 10 passages',
        e: 'As many as the window holds',
        mmr: 100,
        tags: ['Context Selection', 'Passage Count'],
        explanation: 'A 2024 study over three LLMs found 5 to 10 documents optimal for question answering, while code generation needed a setting tuned to the scenario. Long-form QA across eight LLMs improved up to 15 snippets and then stalled.'
    },
    {
        setup: 'Your enterprise wiki has many copied pages, so retrieved chunks are often exact duplicates.',
        question: 'What does removing those exact duplicates cost in quality?',
        a: 'A large drop in answer accuracy',
        b: 'It makes the model hallucinate more',
        c: 'No measurable quality loss',
        e: 'It breaks every citation link',
        mmr: 100,
        tags: ['Context Selection', 'Exact Duplicates'],
        explanation: 'A 2026 study found byte-exact deduplication removed about a quarter of enterprise-style context with no measurable quality loss across four frontier APIs. On clean academic corpora it saved almost nothing.'
    },
    {
        setup: 'Given enough budget, you could send the whole document set to a long-context model.',
        question: 'How did that compare with retrieval in 2024 QA tests?',
        a: 'Long context lost on every benchmark',
        b: 'Both cost exactly the same to run',
        c: 'Long context scored higher but cost more',
        e: 'Retrieval scored higher and cost more',
        mmr: 100,
        tags: ['Long Context & Placement', 'Long Context or Retrieval'],
        explanation: '2024 comparisons on Gemini-1.5 and GPT-4 found long context outperformed retrieval on average for question answering when resourced sufficiently, while retrieval cost far less. Retrieval did better on dialogue queries.'
    },
    {
        setup: 'To be safe, your app asks the model five times about a long report and keeps the majority answer.',
        question: 'Does majority voting help on long-context tasks?',
        a: 'Yes, it always raises accuracy',
        b: 'Yes, but only for large models',
        c: 'No, it degraded performance there',
        e: 'It only changes the answer length',
        mmr: 100,
        tags: ['Long Context & Placement', 'Majority Voting'],
        explanation: 'A 2024 study found self-consistency degraded performance on long-context tasks instead of improving it, because every sample shares the same positional bias. The damage grew with context length and with smaller models.'
    },
    {
        setup: 'You can put the key instructions and evidence anywhere in a long prompt.',
        question: 'Which positions do models use most reliably?',
        a: 'The exact middle of the prompt',
        b: 'Every position equally well',
        c: 'The start and the end',
        e: 'Only the final sentence',
        mmr: 100,
        tags: ['Long Context & Placement', 'Placement'],
        explanation: 'Models use information at the start or end of a long input more reliably than in the middle. This was measured on 2023 models including GPT-3.5-Turbo and replicated on GPT-4 and Claude 3 Opus in 2024.'
    },
    {
        setup: 'A benchmark builds completion tasks that need a definition from another file.',
        question: 'What happens when that cross-file code is left out?',
        a: 'Models complete the code just as well',
        b: 'Models ask the user for the file',
        c: 'Models struggle, and adding it helps clearly',
        e: 'Only small models are affected',
        mmr: 100,
        tags: ['Code & Repository Context', 'Cross-File Context'],
        explanation: 'CrossCodeEval found code models like CodeGen and StarCoder struggle when the needed cross-file context is absent and improve clearly when it is added. RepoCoder reported over 10 percent gains from retrieving repository code.'
    },
    {
        setup: 'Your code assistant retrieves repository context on every keystroke.',
        question: 'What did studies find about much of that context?',
        a: 'It is almost always essential',
        b: 'It only helps in Python files',
        c: 'Much of it is unhelpful or harmful',
        e: 'It is ignored by the model entirely',
        mmr: 100,
        tags: ['Code & Repository Context', 'Always Retrieving'],
        explanation: 'Studies on 2024 and 2025 code models found much retrieved cross-file context unhelpful or harmful. Retrieving only when needed kept quality while cutting inference time by up to 70 percent.'
    },
    {
        setup: 'You can give the code model whole files or smaller static-analysis chunks, in any order.',
        question: 'What did a context collection study find mattered?',
        a: 'Only the total amount of context',
        b: 'Nothing, since models ignore context order',
        c: 'The order and granularity, not just amount',
        e: 'Only the programming language used',
        mmr: 100,
        tags: ['Code & Repository Context', 'Context Order'],
        explanation: 'A 2025 study in the ASE Context Collection Challenge found the order of files and the granularity of retrieval changed completion quality: static-analysis chunks beat whole files by 6 percent and no context by 16 percent.'
    },
    {
        setup: 'A team compares the same model with and without retrieval on questions whose answers sit in a document collection.',
        question: 'Which result has held from 2020 models to GPT-4?',
        a: 'Retrieval makes answers less accurate',
        b: 'Retrieval only helps creative writing',
        c: 'Retrieval makes answers more accurate',
        e: 'Retrieval has no measurable effect',
        mmr: 100,
        tags: ['Grounding in Sources', 'Accuracy'],
        explanation: 'From 2020 seq2seq models to 2024 GPT-3.5, GPT-4 and Mixtral, retrieval improved factual accuracy on knowledge-intensive tasks where the answer is in the corpus. The gain is measured on such benchmarks, not on every task.'
    },
    {
        setup: 'Your AI search answers sound very confident whenever they cite web pages.',
        question: 'What did a study find search does to hedging?',
        a: 'Search adds more caveats to answers',
        b: 'Search makes no change to the tone',
        c: 'It cuts hedging by up to 60 percent',
        e: 'It makes answers refuse more often',
        mmr: 100,
        tags: ['Grounding in Sources', 'Confident Tone'],
        explanation: 'A 2026 study of 11,000 real queries over five systems found adding search reduced hedging language by up to 60 percent while preserving confident language. Confident wording is not evidence that the sources support the answer.'
    },
    {
        setup: 'Your team worries that approximate nearest-neighbor search will return worse answers than exact search.',
        question: 'What did 2026 pipeline studies find?',
        a: 'Approximate search cut answer quality in half',
        b: 'Exact search is required for any production use',
        c: 'Quality matched, and latency was lower',
        e: 'Approximate search only works on images',
        mmr: 100,
        tags: ['Search & Ranking', 'Exact or Approximate'],
        explanation: '2026 studies of QA pipelines found HNSW approximate search matched exact search quality while cutting latency. Index structure decides latency and cost far more than answer quality.'
    },
    {
        setup: 'A teammate adds a step where the same small model rewrites every question before searching.',
        question: 'Did that rewrite step beat plain retrieval in one study?',
        a: 'Yes, it doubled the accuracy',
        b: 'Yes, and it cut latency too',
        c: 'No, and it added latency',
        e: 'It worked only in English',
        mmr: 100,
        tags: ['Search & Ranking', 'Rewrite Step'],
        explanation: 'A 2026 study of 12 quantized local generators found same-model query rewriting did not outperform standard retrieve-then-answer, while adding latency and failure points. Other rewriters and prompts can behave differently.'
    },
    {
        setup: 'You rebuild your HNSW index with the same vectors added in a different order.',
        question: 'Can that alone change which neighbors are found?',
        a: 'No, order never affects the results',
        b: 'Only if the vectors also change',
        c: 'Yes, recall can shift noticeably',
        e: 'Only for indexes over a billion vectors',
        mmr: 100,
        tags: ['Search & Ranking', 'Insertion Order'],
        explanation: 'A 2024 study using the default parameters of popular vector databases found insertion order and intrinsic dimensionality shifted HNSW recall against exact search by up to 12 points.'
    },
    {
        setup: 'Your documents mix plain paragraphs with large tables of prices and limits.',
        question: 'Which questions are most sensitive to how you split documents?',
        a: 'Questions about the document title',
        b: 'Questions answered by one sentence',
        c: 'Questions answered from the tables',
        e: 'Questions phrased in the future tense',
        mmr: 100,
        tags: ['Chunking & Document Preparation', 'Table Questions'],
        explanation: 'A 2026 study found table-dependent questions drove the largest accuracy differences between pipelines, a 33-point gap between basic and hierarchical splitting. Structure-aware table chunking also helped in a second study.'
    },
    {
        setup: 'Your writer edits a help article so that the assistant will retrieve it more easily.',
        question: 'Can people reliably judge what will retrieve better?',
        a: 'Yes, writers judge it very accurately',
        b: 'Yes, but only for short articles',
        c: 'No, judgments fell to about chance',
        e: 'Only engineers can judge it reliably',
        mmr: 100,
        tags: ['Chunking & Document Preparation', 'Judging by Reading'],
        explanation: 'A 2026 study found neither five engineers nor five LLMs could reliably pick which of two document versions would retrieve better, and majority decisions fell at or below chance. Test retrieval on the real index.'
    },
    {
        setup: 'You add each section\'s heading path, such as Billing then Refunds, to the start of every chunk.',
        question: 'What did a careful ablation find this does?',
        a: 'It always hurts retrieval quality',
        b: 'Any added text helps just as much',
        c: 'It helps retrieval a little',
        e: 'It doubles retrieval accuracy',
        mmr: 100,
        tags: ['Chunking & Document Preparation', 'Heading Paths'],
        explanation: 'A 2026 preregistered ablation found structure-aligned chunks with real heading paths beat contextualized windows and a shuffled-heading placebo, with small but consistent effects.'
    },
    {
        setup: 'Retrieving more passages keeps raising the chance that the answer is somewhere in the prompt.',
        question: 'Does answer quality keep rising along with it?',
        a: 'Yes, quality follows recall upward',
        b: 'Yes, with no limit at all',
        c: 'No, it rises and then declines',
        e: 'No, it falls from the start',
        mmr: 100,
        tags: ['Context Selection', 'Recall and Quality'],
        explanation: 'Four independent studies on 2024 to 2026 models found answer quality first rises and then falls as passages are added, even while recall keeps rising. Hard negatives, passages that look relevant and are not, drive the decline.'
    },
    {
        setup: 'Your generator is a small open model, and your users ask vague questions.',
        question: 'Is a passage-filtering step more or less valuable here?',
        a: 'Less valuable than with a strong model',
        b: 'Of no value with any model',
        c: 'More valuable than with a strong model',
        e: 'Valuable only for very short questions',
        mmr: 100,
        tags: ['Context Selection', 'Weak Generators'],
        explanation: 'A 2024 controlled study found a selection step helped weaker generators and ambiguous tasks most, while for a strong generator on a clear task, recall mattered most.'
    },
    {
        setup: 'You need to shrink retrieved text to fit the prompt and want to lose little accuracy.',
        question: 'Which simple method often worked best in a 2024 comparison?',
        a: 'Summaries rewritten by another model',
        b: 'Dropping words with low information',
        c: 'Keeping only the most relevant sentences',
        e: 'Cutting the text at a fixed length',
        mmr: 100,
        tags: ['Context Selection', 'Shrinking Text'],
        explanation: 'A 2024 standardized comparison found extractive compression, which keeps whole relevant sentences, often beat abstractive summaries and token pruning, with up to 10 times compression and little accuracy loss.'
    },
    {
        setup: 'Your corpus includes many facts that the model already knows well.',
        question: 'What can removing those already-known facts do?',
        a: 'Ruin answers to those questions',
        b: 'Make the index much larger',
        c: 'Speed retrieval with little quality loss',
        e: 'Stop the model from answering anything',
        mmr: 100,
        tags: ['Context Selection', 'Known Facts'],
        explanation: 'A 2025 study pruned 30 percent of a Wikipedia corpus, the knowledge the model already held, sped retrieval by 27 percent and lost under 2 points. That redundant knowledge had hurt questions the model could answer alone.'
    },
    {
        setup: 'You switch to a reasoning model, hoping it will find facts buried in a long input.',
        question: 'What did 2025 long-context benchmarks find?',
        a: 'Reasoning models solved long inputs fully',
        b: 'Reasoning removed the position effect',
        c: 'Reasoning did not rescue long-context retrieval',
        e: 'Reasoning helped only on short inputs',
        mmr: 100,
        tags: ['Long Context & Placement', 'Reasoning Models'],
        explanation: 'Two 2025 benchmarks covering 2024 and 2025 reasoning models found that reasoning and chain-of-thought prompting did not rescue long-context retrieval, and reasoning models were more easily distracted.'
    },
    {
        setup: 'Your small 8B generator gets more and more retrieved text per question.',
        question: 'What did one study find past a few thousand tokens?',
        a: 'Quality kept rising without any limit',
        b: 'Nothing changed in answer quality',
        c: 'Quality dropped off a sharp cliff',
        e: 'Quality rose only for yes or no questions',
        mmr: 100,
        tags: ['Long Context & Placement', 'Small Generators'],
        explanation: 'A 2026 end-to-end study with SPLADE retrieval and Mistral-8B found a context cliff: quality fell sharply once retrieved context passed about 2,500 tokens. Larger models and other tasks can place the cliff elsewhere.'
    },
    {
        setup: 'Your code assistant often calls methods that do not exist on the project\'s types.',
        question: 'Which kind of check fixed many such errors?',
        a: 'Asking the model to be more careful',
        b: 'Raising the model\'s temperature',
        c: 'Static analysis of the repository',
        e: 'Removing comments from the prompt',
        mmr: 100,
        tags: ['Code & Repository Context', 'Type Errors'],
        explanation: 'A 2023 study let static analysis of the repository guide decoding, and a 1.1B model then beat text-davinci-003 on compilation. A 2024 study fed compiler feedback back in and improved GPT-3.5-Turbo and Code Llama by over 80 percent.'
    },
    {
        setup: 'An IDE completion tool must answer within 200 milliseconds.',
        question: 'Can it still use cross-file context in production?',
        a: 'No, cross-file context is too slow',
        b: 'Only by dropping the language model',
        c: 'Yes, and acceptance rose in practice',
        e: 'Only for files under ten lines',
        mmr: 100,
        tags: ['Code & Repository Context', 'Latency Budget'],
        explanation: 'A 2026 production report at Ant Group combined dependency and similar-code context within a 200 ms budget, served over 10,000 developers, and raised completion acceptance by 18 percent.'
    },
    {
        setup: 'Your team has only a small code model, but it is trained to use repository context.',
        question: 'Can it beat much larger models without that context?',
        a: 'Never, since size always wins',
        b: 'Only on documentation tasks',
        c: 'Yes, studies found it can',
        e: 'Only when the repository is tiny',
        mmr: 100,
        tags: ['Code & Repository Context', 'Model Size'],
        explanation: 'A 2023 study found a model trained with repository context beat the 73 times larger CodeGen-16B on single-line completion. Another 2023 study let a 1.1B model with static-analysis guidance beat text-davinci-003 on compilation.'
    },
    {
        setup: 'Your library\'s documentation is long on prose but has almost no code examples.',
        question: 'What part of documentation helped models most in studies?',
        a: 'Long descriptive prose about each function',
        b: 'The list of contributors to the project',
        c: 'Code examples that show the API in use',
        e: 'The license text of the library',
        mmr: 100,
        tags: ['Code & Repository Context', 'Documentation Content'],
        explanation: 'A 2026 study on four less-common Python libraries found example code contributed most to code generation, more than descriptive text and parameter lists, and a second 2026 study found example quality decided the gain.'
    },
    {
        setup: 'A teammate says retrieval is only worth it for models with small context windows.',
        question: 'What did 2023 and 2024 studies on 70B models find?',
        a: 'Retrieval stopped helping past 4K tokens',
        b: 'Retrieval only helped at 128K tokens',
        c: 'Retrieval helped at every window size tested',
        e: 'Retrieval hurt at every window size',
        mmr: 100,
        tags: ['Grounding in Sources', 'Window Size Claims'],
        explanation: 'Studies on Llama2-70B at 4K and 32K in 2023, and on Llama3-70B-based models at 32K and 128K in 2024, found retrieval improved results regardless of window size.'
    },
    {
        setup: 'A study of ten LLMs answers pre-operative questions from 35 local and 23 international guidelines.',
        question: 'Which setup came out most accurate?',
        a: 'Human clinicians answering from memory',
        b: 'Every model without retrieval',
        c: 'GPT-4 with retrieval over the guidelines',
        e: 'Llama2 with no guidelines at all',
        mmr: 100,
        tags: ['Grounding in Sources', 'Guideline Answers'],
        explanation: 'The 2025 study generated 3,234 responses across ten LLMs and found GPT-4 with retrieval over international guidelines most accurate, 96.4 percent against 86.6 percent for human answers, in a narrow curated task.'
    },
    {
        setup: 'You can buy a much larger model or add retrieval to a smaller one.',
        question: 'What did 2022 and 2024 studies find retrieval allows?',
        a: 'Nothing, since size always beats retrieval',
        b: 'Only faster answers, not better ones',
        c: 'A smaller model to match a larger one',
        e: 'A larger model to skip its training',
        mmr: 100,
        tags: ['Grounding in Sources', 'Model Size Trade'],
        explanation: 'In 2022 a retrieval-augmented model beat a 540B model by 3 points with 50 times fewer parameters, and in 2024 medical retrieval lifted GPT-3.5 and Mixtral to GPT-4 level.'
    },
    {
        setup: 'Your search must work across English, Swahili and Thai documents with no labelled data.',
        question: 'Which design tends to work best here?',
        a: 'Dense retrieval alone',
        b: 'Keyword retrieval alone',
        c: 'Keyword and dense combined',
        e: 'Exact string matching only',
        mmr: 100,
        tags: ['Search & Ranking', 'Many Languages'],
        explanation: 'Studies from 2021 to 2023 found combining keyword and dense retrieval outperformed either alone, most clearly out of domain and outside English.'
    },
    {
        setup: 'You have a fast keyword search and a slower neural model that scores relevance.',
        question: 'What is a budget-friendly way to combine them?',
        a: 'Run the neural model on the whole corpus',
        b: 'Use keyword search only for short queries',
        c: 'Rerank the top keyword results neurally',
        e: 'Average both scores over every document',
        mmr: 100,
        tags: ['Search & Ranking', 'Fast and Slow'],
        explanation: 'BEIR in 2021, 2023 embedding API studies and a 2024 Dutch replication found reranking the top BM25 results with a neural model effective and budget-friendly. Reranking costs more compute per query than first-stage retrieval.'
    },
    {
        setup: 'Your team spent a month comparing three vector index structures.',
        question: 'How much did index choice change answer quality?',
        a: 'It decided most of the quality',
        b: 'It doubled the accuracy',
        c: 'It had a negligible effect',
        e: 'It mattered only for retrieval in French',
        mmr: 100,
        tags: ['Search & Ranking', 'Index Choice'],
        explanation: 'A 2026 study with ANOVA across indexes, retrievers, rerankers and metrics found index structure had a negligible effect on quality, while retriever and similarity metric dominated. Index choice still matters for latency and cost.'
    },
    {
        setup: 'Your splitter cuts at fixed character counts, ignoring paragraphs and headings.',
        question: 'What do chunking studies suggest instead?',
        a: 'Even smaller character windows',
        b: 'Random split points',
        c: 'Splitting that keeps document structure',
        e: 'No splitting of any document',
        mmr: 100,
        tags: ['Chunking & Document Preparation', 'Fixed Characters'],
        explanation: 'Two 2026 studies found recursive or paragraph-group splitting that preserves structure beat naive fixed-length character splitting, in one case nearly doubling nDCG@5.'
    },
    {
        setup: 'Semantic chunking is advertised as the modern default for every retrieval system.',
        question: 'Is it worth the extra cost over fixed token windows?',
        a: 'Yes, it wins in every study',
        b: 'Yes, and it is also cheaper',
        c: 'Not consistently, per several studies',
        e: 'It is impossible to compare them',
        mmr: 100,
        tags: ['Chunking & Document Preparation', 'Modern Defaults'],
        explanation: 'Studies from 2024 to 2026 found the computational costs of semantic chunking not justified by consistent gains over fixed token windows of 512 to 1024 tokens.'
    },
    {
        setup: 'Your PDFs are scanned images, and the text comes from an OCR step.',
        question: 'How do OCR errors affect the final answers?',
        a: 'They are fixed by the language model',
        b: 'They only affect the citations',
        c: 'They carry through and lower answer quality',
        e: 'They improve retrieval by adding variety',
        mmr: 100,
        tags: ['Chunking & Document Preparation', 'Scanned Documents'],
        explanation: 'OHRBench found OCR semantic and formatting noise degraded retrieval-augmented answers in proportion to its degree, and no current OCR solution built a clean enough knowledge base.'
    },
    {
        setup: 'Your retriever returns passages that mention the same product but not the answer.',
        question: 'Why are these passages especially harmful?',
        a: 'They are too short to read',
        b: 'They contain no words from the question',
        c: 'They look relevant and mislead the model',
        e: 'They slow the retriever down',
        mmr: 100,
        tags: ['Context Selection', 'Misleading Passages'],
        explanation: '2024 studies found passages that score high on similarity but lack the answer hurt accuracy more than unrelated passages, and semantically related distractors misled every model tested.'
    },
    {
        setup: 'Your retrieved context is 20,000 tokens, and most of it is filler around a few key facts.',
        question: 'Can trimming it to the key parts help answers?',
        a: 'No, trimming always loses accuracy',
        b: 'No, the model needs the filler',
        c: 'Yes, it can raise accuracy too',
        e: 'Only if the model is very large',
        mmr: 100,
        tags: ['Context Selection', 'Filler Text'],
        explanation: 'LongLLMLingua on GPT-3.5-Turbo in 2023 improved accuracy by up to 21.4 percent with about four times fewer tokens, and in 2024 order-preserving retrieval beat full long context with far fewer tokens.'
    },
    {
        setup: 'Your retrieval returns many near-copies of one paragraph from a mirrored website.',
        question: 'When does adding a diversity step help most?',
        a: 'When each question needs one fact',
        b: 'When the candidate pool is clean',
        c: 'When duplicates crowd out other evidence',
        e: 'When the model is very large',
        mmr: 100,
        tags: ['Context Selection', 'Near Copies'],
        explanation: 'A 2026 study found diversification helped multi-evidence questions when redundancy made nearest-neighbor retrieval select repeated passages, and harmed relevance and answers on clean pools.'
    },
    {
        setup: 'Your manager asks whether long context or retrieval is the right default for every project.',
        question: 'What does the research say about a single default?',
        a: 'Long context, for every project',
        b: 'Retrieval, for every project',
        c: 'Neither wins in general',
        e: 'They are identical in practice',
        mmr: 100,
        tags: ['Long Context & Placement', 'Default Choice'],
        explanation: 'Comparisons from 2023 to 2025 found no general winner: model size, long-context ability, context length, task type and the retrieved chunks decided the better choice.'
    },
    {
        setup: 'Your long-context assistant misses facts placed in the middle of its input.',
        question: 'What inference-time fix improved accuracy in 2024 studies?',
        a: 'Removing the system prompt',
        b: 'Using a smaller context window',
        c: 'Calibrating or reordering across runs',
        e: 'Raising the temperature to one',
        mmr: 100,
        tags: ['Long Context & Placement', 'Middle Facts'],
        explanation: '2024 studies on open models and on GPT-4 and Claude 3 Opus era models found calibrating attention, or permuting documents across runs and voting, improved long-context accuracy by up to 15 and 24 points, at extra compute.'
    },
    {
        setup: 'You can spend more compute per question on retrieval and generation steps.',
        question: 'How did quality scale when the compute was well spent?',
        a: 'It fell after the first step',
        b: 'It stayed flat at every budget',
        c: 'It rose almost linearly',
        e: 'It rose only for small models',
        mmr: 100,
        tags: ['Long Context & Placement', 'Compute Scaling'],
        explanation: 'A 2024 study found that when inference compute was optimally allocated across retrieved documents and generation steps, retrieval performance grew nearly linearly, up to 58.9 percent over standard retrieval.'
    },
    {
        setup: 'Your code retrieval splits files into one chunk per function.',
        question: 'How did function chunks do in a controlled study?',
        a: 'Best of every chunking method',
        b: 'Identical to every other method',
        c: 'Several points behind other chunking',
        e: 'Better only for Java code',
        mmr: 100,
        tags: ['Code & Repository Context', 'Function Chunks'],
        explanation: 'A 2026 controlled study of 864 settings found function-level chunking underperformed other chunking by 3.57 to 5.64 points, a result it called contrary to intuition. The amount of cross-file context mattered more.'
    },
    {
        setup: 'You feed your code model the files that the current file imports, found by static analysis.',
        question: 'How did this compare with retrieval for its cost?',
        a: 'Far more expensive than retrieval',
        b: 'Useless for repository-level completion',
        c: 'More cost-effective than retrieval',
        e: 'Identical to retrieval in every way',
        mmr: 100,
        tags: ['Code & Repository Context', 'Imported Files'],
        explanation: 'A 2024 study on several code LLMs over CrossCodeEval found file-level dependencies from static analysis in the prompt improved completion and were more cost-effective than retrieval augmentation. The two were complementary.'
    },
    {
        setup: 'You expect accurate documentation alone to make a model use a private library correctly.',
        question: 'What did 2026 studies find even with oracle documentation?',
        a: 'Errors disappeared entirely',
        b: 'Errors rose sharply',
        c: 'Recurring API misuse remained',
        e: 'Only syntax errors remained',
        mmr: 100,
        tags: ['Code & Repository Context', 'Oracle Documentation'],
        explanation: 'Two 2026 studies found that even with oracle documentation retrieval, LLMs made recurring errors: API misuse or hallucination, flawed API composition and wrong solution strategies.'
    },
    {
        setup: 'An AI summary gives a wrong answer, but its cited page holds the correct fact.',
        question: 'Which stage failed in a case like this?',
        a: 'The retrieval stage found nothing',
        b: 'The citation linked the wrong site',
        c: 'The generation stage misused the evidence',
        e: 'The user\'s browser showed old data',
        mmr: 100,
        tags: ['Grounding in Sources', 'Which Stage Failed'],
        explanation: 'A 2026 audit found 56.16 percent of incorrect Google AI summaries had supporting evidence in their cited sources. Retrieval worked, and generation did not use the evidence correctly.'
    },
    {
        setup: 'Your retrieval chatbot sometimes cites a page that does not support the sentence.',
        question: 'What is a low-cost fix that studies tested?',
        a: 'Remove every citation from answers',
        b: 'Switch to a far larger model',
        c: 'Cross-check each citation after generation',
        e: 'Ask users to verify every link',
        mmr: 100,
        tags: ['Grounding in Sources', 'Citation Fixes'],
        explanation: 'A 2025 production study cross-checked generated citations against retrieved articles with keyword, semantic and lightweight LLM checks, and raised accuracy by 15.46 percent relative at minimal latency and cost.'
    },
    {
        setup: 'Your team assumes that adding retrieval will make a strong open model much better at medicine.',
        question: 'What did a study across ten biomedical datasets find?',
        a: 'Large gains on every dataset',
        b: 'Retrieval made answers far worse',
        c: 'Small, inconsistent gains only',
        e: 'Gains only for the smallest model',
        mmr: 100,
        tags: ['Grounding in Sources', 'Strong Open Models'],
        explanation: 'A 2026 study of five open models from 7B to 72B, across ten biomedical datasets, four retrievers and four corpora, found retrieval yielded only small and inconsistent improvements, typically 1 to 2 points.'
    },
    {
        setup: 'You pick a small multilingual embedding model to search Dutch documents without training.',
        question: 'How did small dense models compare with BM25?',
        a: 'They beat it by a wide margin',
        b: 'They matched it exactly',
        c: 'They still fell behind it',
        e: 'They could not run on Dutch',
        mmr: 100,
        tags: ['Search & Ranking', 'Small Multilingual Models'],
        explanation: 'A 2024 Dutch benchmark found only the larger dense models beat BM25 zero-shot, while smaller multilingual models still fell behind. E5 in 2022 had been the first unsupervised model to beat BM25 on BEIR.'
    },
    {
        setup: 'Your team wants a language-specific embedding model for Turkish customer documents.',
        question: 'Is specialization likely to pay off, per a 2026 study?',
        a: 'Yes, by a large margin',
        b: 'Yes, but only for tables',
        c: 'No measurable retrieval advantage',
        e: 'No, it made retrieval fail',
        mmr: 100,
        tags: ['Search & Ranking', 'Turkish Embeddings'],
        explanation: 'A 2026 Turkish study found the three leading embedding models statistically indistinguishable over 9,000 graded answers, so language specialization yielded no measurable retrieval advantage.'
    },
    {
        setup: 'Your single-vector search misses documents that satisfy two conditions at once.',
        question: 'Which family of models handled such queries better?',
        a: 'Larger single-vector models',
        b: 'Keyword search with stop words',
        c: 'Multi-vector embedding models',
        e: 'Lower-dimension single vectors',
        mmr: 100,
        tags: ['Search & Ranking', 'Two Conditions'],
        explanation: 'Studies in 2025 and 2026 found single-vector models fail on tasks built to need certain document combinations, even at state-of-the-art scale, while multi-vector models were markedly stronger.'
    },
    {
        setup: 'You choose a chunking method for search across thousands of support articles.',
        question: 'Do LLM-guided chunkers beat simple structure-based splitting there?',
        a: 'Yes, they win by a wide margin',
        b: 'Yes, but only for short articles',
        c: 'No, simple splitting matched or beat them',
        e: 'No, both of them failed completely',
        mmr: 100,
        tags: ['Chunking & Document Preparation', 'Support Articles'],
        explanation: 'A 2026 SIGIR reproduction found simple structure-based methods, such as fixed-size, sentence or paragraph splitting, matched or outperformed LLM-guided chunkers for search across a corpus.'
    },
    {
        setup: 'Your manuals contain piping and instrumentation diagrams, not just text.',
        question: 'How did text-only chunking do on those diagrams?',
        a: 'It worked well with any method',
        b: 'It worked only with semantic chunking',
        c: 'Every method had limited effect',
        e: 'It beat multimodal models',
        mmr: 100,
        tags: ['Chunking & Document Preparation', 'Engineering Diagrams'],
        explanation: 'A 2026 study on oil and gas documents found all four text-only chunking strategies limited on piping and instrumentation diagrams, and called for multimodal models for visually encoded documents.'
    },
    {
        setup: 'Your writers believe they can tell which article version the search will find first.',
        question: 'How did such judgments do against real retrieval?',
        a: 'They matched retrieval most of the time',
        b: 'They were perfect for long articles',
        c: 'They did no better than chance',
        e: 'They beat every automated metric',
        mmr: 100,
        tags: ['Chunking & Document Preparation', 'Writer Judgment'],
        explanation: 'A 2026 study compared engineer and LLM judgments with retrieval results on 100 cases, and majority decisions fell below chance in non-tied cases. Perceived retrieval fitness was not a reliable proxy.'
    },
    {
        setup: 'You can add extra pipeline stages or keep a simple retrieve-then-read design.',
        question: 'What did comparisons at equal token budgets find?',
        a: 'Extra stages always won',
        b: 'Simple design failed on long texts',
        c: 'The simple design held its own',
        e: 'Neither design could be measured',
        mmr: 100,
        tags: ['Context Selection', 'Pipeline Stages'],
        explanation: '2024 and 2025 comparisons under matched token budgets found a simple retrieve-then-read pipeline that keeps passages in document order matched or beat more elaborate multi-stage pipelines.'
    },
    {
        setup: 'Your Wikipedia-based corpus repeats many facts that the model learned in training.',
        question: 'What did pruning those facts do to retrieval speed?',
        a: 'Retrieval slowed sharply',
        b: 'No change in speed',
        c: 'Retrieval got faster',
        e: 'Retrieval stopped working',
        mmr: 100,
        tags: ['Context Selection', 'Learned Facts'],
        explanation: 'A 2025 study pruned 30 percent of a Wikipedia corpus that the model already mastered, accelerated retrieval by 27 percent, and lost under 2 points on average.'
    },
    {
        setup: 'You add quality labels and structured records to each retrieved passage, hoping for better answers.',
        question: 'What happened to accuracy in most enrichment conditions?',
        a: 'It rose in every condition',
        b: 'It did not change at all',
        c: 'It went down in most of them',
        e: 'It rose only for frontier models',
        mmr: 100,
        tags: ['Context Selection', 'Quality Labels'],
        explanation: 'A 2026 study over six benchmarks, four models and over 24,000 responses found most enrichment reduced accuracy. Answer quality depended on whether the model could act on the metadata for the task.'
    },
    {
        setup: 'Your retrieval finds every needed fact, but the prompt is very long.',
        question: 'Can length alone lower the model\'s accuracy?',
        a: 'No, only missing facts lower it',
        b: 'No, long prompts always help',
        c: 'Yes, even with every fact present',
        e: 'Only if the facts are in tables',
        mmr: 100,
        tags: ['Long Context & Placement', 'Length Alone'],
        explanation: 'A 2025 study across five open and closed models, including GPT-4o, found input length alone degraded performance by 13.9 to 85 percent even when every relevant fact was retrieved.'
    },
    {
        setup: 'Your text-to-SQL prompt includes the whole schema, sample values and hints.',
        question: 'Did the extra relevant context confuse Gemini 1.5 Pro?',
        a: 'Yes, accuracy dropped sharply',
        b: 'Yes, it ignored the schema',
        c: 'No, accuracy rose',
        e: 'It refused to answer',
        mmr: 100,
        tags: ['Long Context & Placement', 'Schema Context'],
        explanation: 'A 2025 study found Gemini 1.5 Pro robust to extended contextual information for text-to-SQL, and its long-context pipeline achieved strong performance across benchmarks, at a latency cost.'
    },
    {
        setup: 'Two equally good sources sit first and fifth in the retrieved list.',
        question: 'Which is the model more likely to cite first?',
        a: 'The fifth, being more recent in the prompt',
        b: 'Either one, at random',
        c: 'The one listed first',
        e: 'Neither, the model cites none',
        mmr: 100,
        tags: ['Long Context & Placement', 'First or Fifth'],
        explanation: 'A 2026 study of 252,000 trials over six LLMs found list position, along with topical relevance, among the biggest drivers of which source a model cited first.'
    },
    {
        setup: 'Your code generator retrieves look-alike functions from other parts of the codebase.',
        question: 'What risk did a 2025 study find with this context?',
        a: 'None, it is always the best context',
        b: 'It makes compilation faster',
        c: 'It can add noise and lower accuracy',
        e: 'It removes the need for tests',
        mmr: 100,
        tags: ['Code & Repository Context', 'Look-Alike Functions'],
        explanation: 'A 2025 ICSE study found retrieved similar code often introduces noise, degrading results by up to 15 percent, while in-context code and API information significantly helped.'
    },
    {
        setup: 'A bug sits in one function, but its cause lies in another file.',
        question: 'Why does the function alone rarely suffice?',
        a: 'Bugs never span more than one file',
        b: 'Models cannot read functions',
        c: 'The cause lies outside that function',
        e: 'Only syntax errors can be fixed',
        mmr: 100,
        tags: ['Code & Repository Context', 'Bug Causes'],
        explanation: 'A 2024 study of 124 repository-level bugs found GPT-3.5 repaired only 22.58 percent from the buggy function alone, and precise repository context raised repair by up to 160 percent.'
    },
    {
        setup: 'You can improve one part of your library docs before connecting them to a code assistant.',
        question: 'Which part did a study find most worth improving?',
        a: 'The changelog',
        b: 'The parameter tables',
        c: 'The code examples',
        e: 'The license file',
        mmr: 100,
        tags: ['Code & Repository Context', 'Improving Docs'],
        explanation: 'A 2026 study on four less-common Python libraries found code examples contributed most to model performance, more than descriptive text and parameter lists, and advised attention to example quality and diversity.'
    },
];
exports.default = contextRetrievalJuniorQuestions;
