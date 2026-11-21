"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz778Lessons = exports.quiz777Lessons = exports.quiz776Lessons = exports.quiz775Lessons = exports.quiz774Lessons = exports.quiz773Lessons = exports.quiz772Lessons = exports.quiz771Lessons = exports.quiz770Lessons = exports.preparationBeforeTheChunker = exports.readingAVectorSearchBenchmark = exports.theIndexSetsSpeedNotQuality = exports.quiz769Lessons = exports.quiz768Lessons = exports.quiz767Lessons = exports.quiz766Lessons = exports.whenRetrievalMakesItWorse = exports.fewerMadeUpAnswersNotNone = exports.whatRetrievalBuys = void 0;
// The lessons of Context & Retrieval, in thirteen batches (E54). The plan is
// docs/notes/2026-11-21-context-retrieval-lesson-plan.md. Each batch writes its
// lessons in its own marked section and exports its own array.
// ---- QUIZ-766: lessons 1 to 3, Grounding in Sources. ----
exports.whatRetrievalBuys = {
    id: 'what-retrieval-buys',
    area: 'context_retrieval',
    title: 'What retrieval buys',
    claimIds: ['context_retrieval-01', 'context_retrieval-02', 'context_retrieval-67', 'context_retrieval-66', 'context_retrieval-108'],
    headings: {
        idea: 'A Search Step in Front of the Model',
        show: 'What Retrieval Added',
        apply: 'Adding Retrieval',
        close: 'Boss fight',
    },
    idea: 'Suppose that you plan to put a search step in front of a model, so that it answers from your own documents. The pitch sounds great: the model reads the right page and stops guessing, like a student who finally opened the textbook. But what does retrieval actually buy you, and when does it buy almost nothing? This lesson looks at what retrieval added to accuracy, against model size and against corpus size, in studies from 2020 to 2026.',
    show: {
        illustrative: false,
        alt: 'Retrieval improved factual accuracy on knowledge-intensive tasks over the same model without retrieval, from 2020 seq2seq models to GPT-3.5, GPT-4 and Mixtral in 2024, on benchmarks where the answer is in the corpus. A smaller model with retrieval can match a much larger one, in 2022 and 2024 models. A larger corpus can buy as much accuracy as a larger model tier, with diminishing returns, and mid-sized models gain the most, in a 2025 study on open-domain QA. For five open models of 7B to 72B on biomedical questions, retrieval added only 1 to 2 points, in a 2026 study.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-766. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Retrieval against the same model alone', 'Better factual accuracy on knowledge-intensive tasks, on benchmarks where the answer is in the corpus', '2020 seq2seq models to GPT-3.5, GPT-4 and Mixtral, 2024'],
                ['A smaller model with retrieval', 'Can match a much larger model', '2022 and 2024 models'],
                ['A larger retrieval corpus', 'Can buy as much as a larger model tier, with diminishing returns', 'Open generators of several sizes, 2025'],
                ['A capable open model on biomedical questions', 'Only 1 to 2 points over no retrieval', 'Five open models of 7B to 72B, 2026'],
            ],
            claimIds: ['context_retrieval-01', 'context_retrieval-02', 'context_retrieval-67', 'context_retrieval-66'],
        },
    },
    // QUIZ-766. From the reader's own case (retrieval or not), to the model size, to the corpus size, to the limit of the gain.
    findings: [
        {
            heading: 'Retrieval against the same model alone',
            text: 'Does a model with retrieval answer facts better than the same model without it? Retrieval augmentation improves factual accuracy on knowledge-intensive tasks over the same model without retrieval. This held from 2020 seq2seq models to GPT-3.5, GPT-4 and Mixtral in 2024, on open-domain QA, knowledge-grounded dialogue, language modeling and medical QA. The gains were measured on benchmarks where the answer is in the corpus.',
            claimId: 'context_retrieval-01',
            check: { statement: 'On knowledge-intensive tasks, retrieval improved factual accuracy over the same model without retrieval.', verdict: 'True' },
            badge: 'Knowledge tasks, 2020 to 2024 models',
        },
        {
            heading: 'A smaller model with retrieval against a larger one',
            text: 'Can retrieval stand in for a bigger model? With retrieval, a smaller model can match a much larger one. A retrieval-augmented model beat a 540B model by 3 points with 50 times fewer parameters, and medical retrieval lifted GPT-3.5 and Mixtral to GPT-4 level. The studies used 2022 and 2024 models on question answering, and the row does not name the 540B model. A third benchmark found that smaller models gain more from retrieval than larger ones.',
            claimId: 'context_retrieval-02',
            check: { statement: 'A retrieval-augmented model beat a 540B model with 50 times fewer parameters.', verdict: 'True' },
            badge: 'Model size, 2022 and 2024 models',
        },
        {
            heading: 'A larger corpus against a larger model tier',
            text: 'What if you grow the corpus instead of the model? Enlarging the retrieval corpus can buy as much accuracy as moving to a larger model tier, with diminishing returns, and mid-sized models gain the most. One 2025 study found this on open-domain QA across open generator sizes, and the row does not name the models. The gain comes from coverage of answer-bearing passages, not from better use of them.',
            claimId: 'context_retrieval-67',
            check: { statement: 'Each new document in the retrieval corpus added the same accuracy as the last one.', verdict: 'False' },
            badge: 'Corpus size, open models, 2025',
        },
        {
            heading: 'Retrieval for a capable open model in a domain it knows',
            text: 'So does retrieval always pay? For open models of 7B to 72B on biomedical questions, retrieval added only 1 to 2 points over no retrieval, and the choice of model mattered far more than the retriever or the corpus. One 2026 study found this with five open models, ten datasets, four retrievers and four corpora, and the row does not name the models. It is the limit of the first finding, for capable open models in a domain that they already know.',
            claimId: 'context_retrieval-66',
            check: { statement: 'On biomedical questions, the retriever mattered more than the choice of model.', verdict: 'False' },
            badge: 'Biomedical, open 7B to 72B, 2026',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'context_retrieval-108',
        heading: 'The myth of the sure gain',
        text: 'The belief goes like this: adding retrieval reliably improves the answers of a capable model in a specialist domain. Plug in your documents, and the answers get better. We searched the research for this belief and found it contradicted. A 2026 study names the belief and finds 1 to 2 points over no retrieval, and two studies find retrieval failing even with perfect documents.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A retrieval-augmented model beat a 540B model. How many times fewer parameters did it have?',
                min: 1, max: 100, low: 50, high: 50, unit: 'times', claimId: 'context_retrieval-02',
                reveal: '50 times fewer parameters, and it won by 3 points, in studies of 2022 and 2024 models.',
            },
            {
                question: 'For open models of 7B to 72B on biomedical questions, how many points did retrieval add over no retrieval?',
                min: 0, max: 30, low: 1, high: 2, unit: 'points', claimId: 'context_retrieval-66',
                reveal: '1 to 2 points, in a 2026 study of five open models.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team runs a 7B open model that answers questions from your own documentation, and the answers are not good enough. One teammate wants to drop retrieval and pay for a model ten times larger. Another says that retrieval always makes a capable model better, so the current setup is as good as it gets. What do you do?',
        hook: true,
        options: [
            {
                text: 'Drop retrieval. The same model answers knowledge questions just as well without it.',
                claimId: 'context_retrieval-01',
                feedback: 'The finding "Retrieval against the same model alone" rules this out.',
            },
            {
                text: 'Move to the larger model, because a small model with retrieval cannot match a much larger one.',
                claimId: 'context_retrieval-02',
                feedback: 'The finding "A smaller model with retrieval against a larger one" rules this out.',
            },
            {
                text: 'Leave the corpus as it is, because more documents do not change the accuracy.',
                claimId: 'context_retrieval-67',
                feedback: 'The finding "A larger corpus against a larger model tier" rules this out.',
            },
            {
                text: 'Expect retrieval to add many points to any capable model, even in a domain that it already knows.',
                claimId: 'context_retrieval-66',
                feedback: 'The finding "Retrieval for a capable open model in a domain it knows" rules this out.',
            },
            {
                text: 'Keep retrieval, grow the corpus where answers are missing, and compare it with no retrieval on your own questions.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how much retrieval cuts made-up answers.',
        seeLessonId: 'fewer-made-up-answers-not-none',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.fewerMadeUpAnswersNotNone = {
    id: 'fewer-made-up-answers-not-none',
    area: 'context_retrieval',
    title: 'Fewer made-up answers, not none',
    claimIds: ['context_retrieval-03', 'context_retrieval-04', 'context_retrieval-05', 'context_retrieval-71', 'context_retrieval-44'],
    headings: {
        idea: 'A Promise in Writing',
        show: 'What Retrieval Did to Made-Up Answers',
        apply: 'Checking a Grounded Answer',
        close: 'Boss fight',
    },
    idea: 'Suppose that a vendor tells you that its retrieval tool grounds every answer in a source, so the tool never makes things up. That is a strong promise, and your legal team will want it in writing. How much does retrieval really cut made-up answers, and what changes the size of the cut? This lesson looks at hallucination with and without retrieval, in legal, healthcare and clinical studies from 2019 to 2026.',
    show: {
        illustrative: false,
        alt: 'Commercial legal research tools with retrieval, built on GPT-4-era models, still hallucinated on 17 to 33 percent of queries in 2024. In one review of healthcare studies from 2019 to 2025, mostly on GPT-3.5 and GPT-4 era models, retrieval cut hallucinations by 30 to 50 percent, and retrieval with a verification step beat either method alone. A curated source gave fewer hallucinations than web search for GPT-4 and GPT-3.5, in one study of 62 cancer questions. With a curated guideline corpus, GPT-4 with retrieval answered pre-operative assessment questions more accurately than human clinicians, 96.4 against 86.6 percent, in one 2025 study.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-766. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Retrieval in legal research tools', 'Fewer made-up answers, not none: 17 to 33 percent of queries', 'GPT-4-era models, 2024'],
                ['Retrieval in healthcare studies', '30 to 50 percent fewer, and more with a verification step', 'Mostly GPT-3.5 and GPT-4 era, 2019 to 2025'],
                ['A curated source against web search', 'Fewer hallucinations, and it declined when the source was silent', 'GPT-4 and GPT-3.5, one study, 62 cancer questions'],
                ['A curated guideline corpus against clinicians, on pre-operative questions', '96.4 against 86.6 percent', 'GPT-4, 2025'],
            ],
            claimIds: ['context_retrieval-03', 'context_retrieval-04', 'context_retrieval-05', 'context_retrieval-71'],
        },
    },
    // QUIZ-766. From the reader's own case (the promise), to the size of the cut, to the source, to a narrow task with a curated source.
    findings: [
        {
            heading: 'Does retrieval remove made-up answers?',
            text: 'Does retrieval stop a model from making things up? Retrieval augmentation reduces hallucination but does not remove it. In a preregistered evaluation of 2024 legal research products built on GPT-4-era models, the tools hallucinated on 17 to 33 percent of queries. Eight 2026 legal systems, which the row does not name, ranged from under 10 percent to nearly half, and a corpus of about 18,000 retrieval-augmented responses still held unsupported claims.',
            claimId: 'context_retrieval-03',
            check: { statement: 'Commercial legal research tools with retrieval still hallucinated on some queries.', verdict: 'True' },
            badge: 'Legal tools, GPT-4-era models, 2024',
            withMyth: true,
        },
        {
            heading: 'Retrieval with a verification step against either alone',
            text: 'How large is the cut in healthcare studies? In healthcare studies, retrieval augmentation cut hallucinations by 30 to 50 percent, and retrieval combined with a verification step outperformed either method alone. This comes from one systematic review of 44 studies from 2019 to 2025, mostly on GPT-3.5 and GPT-4 era models. Human review reached larger reductions, at a cost in scalability.',
            claimId: 'context_retrieval-04',
            check: { statement: 'In healthcare studies, retrieval with a verification step beat either method alone.', verdict: 'True' },
            badge: 'Healthcare review, mostly GPT-3.5 and GPT-4 era',
        },
        {
            heading: 'A curated source against general web search',
            text: 'Does it matter where the passages come from? Retrieving from a curated source produced fewer hallucinations than retrieving from general web search, and the curated system declined to answer when its source was silent. One study tested GPT-4 and GPT-3.5 on 62 cancer questions, with two clinician reviewers. GPT-4 hallucinated on 0 percent with the curated source, 6 percent with web search, and about 40 percent with no retrieval.',
            claimId: 'context_retrieval-05',
            check: { statement: 'General web search gave fewer hallucinations than a curated source.', verdict: 'False' },
            badge: 'Cancer questions, GPT-4 and GPT-3.5',
        },
        {
            heading: 'A curated guideline corpus against human clinicians',
            text: 'How far can a curated source take a model on a narrow task? With a curated guideline corpus, GPT-4 with retrieval answered pre-operative assessment questions more accurately than human clinicians, 96.4 against 86.6 percent. One 2025 study tested ten LLMs, including GPT-4o, Gemini, Llama 3 and Claude, on 14 scenarios and 3,234 responses. It is a narrow task with a curated source, so it does not show that retrieval beats experts in general.',
            claimId: 'context_retrieval-71',
            check: { statement: 'GPT-4 with retrieval beat human clinicians on pre-operative assessment questions.', verdict: 'True' },
            badge: 'Pre-operative questions, GPT-4, 2025',
        },
    ],
    myth: {
        claimId: 'context_retrieval-44',
        heading: 'The myth of the grounded answer',
        text: 'The belief goes like this: retrieval augmentation eliminates hallucination. Ground the model in sources, and it stops making things up. We searched the research for this belief and found it contradicted. Legal vendors claimed it in 2024, and the preregistered evaluation of their products found 17 to 33 percent hallucination.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Commercial retrieval-based legal research tools hallucinated on what share of queries?',
                min: 0, max: 100, low: 17, high: 33, unit: 'percent', claimId: 'context_retrieval-03',
                reveal: '17 to 33 percent, for 2024 products built on GPT-4-era models.',
            },
            {
                question: 'In healthcare studies, by how much did retrieval cut hallucinations?',
                min: 0, max: 100, low: 30, high: 50, unit: 'percent', claimId: 'context_retrieval-04',
                reveal: '30 to 50 percent, in one review of 44 studies from 2019 to 2025, mostly on GPT-3.5 and GPT-4 era models.',
            },
            {
                question: 'With a curated guideline corpus, what share of pre-operative questions did GPT-4 with retrieval answer correctly?',
                min: 0, max: 100, low: 96.4, high: 96.4, unit: 'percent', claimId: 'context_retrieval-71',
                reveal: '96.4 percent, against 86.6 percent for human clinicians.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team builds an assistant that answers questions about medical guidelines from general web search. The vendor says that retrieval removes made-up answers, so you can skip any check of the output. What do you do?',
        hook: true,
        options: [
            {
                text: 'Skip the check. With retrieval in place, the assistant does not make things up.',
                claimId: 'context_retrieval-03',
                feedback: 'The finding "Does retrieval remove made-up answers?" rules this out.',
            },
            {
                text: 'Use retrieval or a verification step, because the two together do no better than one.',
                claimId: 'context_retrieval-04',
                feedback: 'The finding "Retrieval with a verification step against either alone" rules this out.',
            },
            {
                text: 'Keep general web search, because the source of the passages does not change the error rate.',
                claimId: 'context_retrieval-05',
                feedback: 'The finding "A curated source against general web search" rules this out.',
            },
            {
                text: 'Drop the model for this narrow task, because a model with retrieval never beats a clinician.',
                claimId: 'context_retrieval-71',
                feedback: 'The finding "A curated guideline corpus against human clinicians" rules this out.',
            },
            {
                text: 'Retrieve from a curated guideline source, add a verification step, and keep checking the answers for made-up claims.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the cases where retrieval lowers accuracy.',
        seeLessonId: 'when-retrieval-makes-it-worse',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whenRetrievalMakesItWorse = {
    id: 'when-retrieval-makes-it-worse',
    area: 'context_retrieval',
    title: 'When retrieval makes it worse',
    claimIds: ['context_retrieval-06', 'context_retrieval-07', 'context_retrieval-12', 'context_retrieval-49'],
    headings: {
        idea: 'More Information, Worse Answers',
        show: 'When Retrieval Hurt',
        apply: 'Testing Retrieval',
        close: 'Boss fight',
    },
    idea: 'Suppose that your retrieval step works, in the sense that it returns passages for every question. The answers still get worse on some questions, and you wonder how more information can hurt. It is like handing a colleague a stack of the wrong manuals and asking for a quick answer. This lesson looks at when retrieval lowers accuracy, what happens even with perfect documents, and how much noise a 2025 frontier model takes, in studies from 2023 to 2025.',
    show: {
        illustrative: false,
        alt: 'With mostly irrelevant passages, accuracy fell below the no-retrieval baseline for 2023 models, and factuality fell by up to 6 percent for GPT-4o and Llama-3.1-8B. With perfect documents, up to 12.6 percent of samples still failed, and two studies, one of them on 11 LLMs of 2024 and 2025, found that whether retrieval helps depends on the task. Every model tested lost accuracy as the share of noisy documents rose, but 2025-era frontier models lost little, and Claude-4 Sonnet lost 4.67 points at 80 percent noise on an Arabic benchmark.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-766. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Mostly irrelevant passages', 'Accuracy below the no-retrieval baseline', '2023 models (below baseline), GPT-4o and Llama-3.1-8B (factuality down)'],
                ['Perfect documents', 'Task-dependent, and up to 12.6 percent of samples still failed', 'Two studies: three LLMs, and 11 LLMs of 2024 and 2025'],
                ['A rising share of noisy documents', 'Every model tested lost accuracy, 2025 frontier models little', 'Claude-4 Sonnet, and 11 LLMs of 2024 and 2025'],
            ],
            claimIds: ['context_retrieval-06', 'context_retrieval-07', 'context_retrieval-12'],
        },
    },
    // QUIZ-766. From the reader's own case (bad passages), to perfect passages, to how much a frontier model loses.
    findings: [
        {
            heading: 'Irrelevant passages against no retrieval',
            text: 'Can retrieval leave you worse off than no retrieval at all? Adding retrieval can lower accuracy below the no-retrieval baseline when most retrieved passages are irrelevant. This held on five open-domain QA benchmarks with 2023 models. A 2025 expert evaluation on GPT-4o and Llama-3.1-8B found only 22 percent of the top-16 passages relevant, and factuality down by up to 6 percent.',
            claimId: 'context_retrieval-06',
            check: { statement: 'With mostly irrelevant passages, accuracy fell below the no-retrieval baseline.', verdict: 'True' },
            badge: 'Irrelevant passages, 2023 models',
        },
        {
            heading: 'Do perfect documents guarantee a right answer?',
            text: 'So what if every retrieved document is perfect? Whether retrieval helps is task-dependent: up to 12.6 percent of samples failed with retrieval even when the documents were perfect, and robustness to retrieval varied substantially across tasks. One study tested three LLMs across QA and code generation, and another tested 11 LLMs of 2024 and 2025 across five datasets, and the row does not name the models. Both studies conclude that retrieval is a case-by-case decision.',
            claimId: 'context_retrieval-07',
            check: { statement: 'With perfect documents, no sample failed with retrieval.', verdict: 'False' },
            badge: 'Perfect documents, 3 LLMs and 11 of 2024-25',
            withMyth: true,
        },
        {
            heading: 'Noisy documents and a 2025 frontier model',
            text: 'Does every model fall apart when the passages are noisy? Every model tested loses accuracy as the share of noisy retrieved documents rises, but 2025-era frontier models lose little. Claude-4 Sonnet lost 4.67 points at 80 percent noise on an Arabic benchmark. A second study across 11 LLMs found generally high robustness that varied by task.',
            claimId: 'context_retrieval-12',
            check: { statement: 'Claude-4 Sonnet kept the same accuracy at 80 percent noise.', verdict: 'False' },
            badge: 'Noise, Claude-4 Sonnet and 11 LLMs',
        },
    ],
    myth: {
        claimId: 'context_retrieval-49',
        heading: 'The myth of the passage that does the work',
        text: 'The belief goes like this: once retrieval puts the right passage in the context, the model will use it correctly. Get the search right, and the answer follows. We searched the research for this belief and found it contradicted. Up to 12.6 percent of samples failed even when the retrieved documents were perfect.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'With perfect documents, up to what share of samples still failed with retrieval?',
                min: 0, max: 50, low: 12.6, high: 12.6, unit: 'percent', claimId: 'context_retrieval-07',
                reveal: 'Up to 12.6 percent of samples.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your assistant retrieves the top 16 passages for each question, and most of them are off topic. The same pipeline answers code questions and policy questions, on a 2025 frontier model. A teammate says that retrieval can only help, so the setup can stay as it is for both tasks. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep all 16 passages. Extra retrieved text cannot drop accuracy below no retrieval.',
                claimId: 'context_retrieval-06',
                feedback: 'The finding "Irrelevant passages against no retrieval" rules this out.',
            },
            {
                text: 'Turn retrieval on for every task, because perfect documents always give a right answer.',
                claimId: 'context_retrieval-07',
                feedback: 'The finding "Do perfect documents guarantee a right answer?" rules this out.',
            },
            {
                text: 'Drop retrieval altogether, because noisy passages wreck the accuracy of a frontier model.',
                claimId: 'context_retrieval-12',
                feedback: 'The finding "Noisy documents and a 2025 frontier model" rules this out.',
            },
            {
                text: 'Cut the off-topic passages, and test retrieval against no retrieval on each task.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-766. The next lesson, when-the-sources-cannot-answer, is in QUIZ-767, so its batch adds the seeLessonId.
    bossFight: {
        notCovered: 'This lesson does not cover what a model does when the sources cannot answer the question.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz766Lessons = [exports.whatRetrievalBuys, exports.fewerMadeUpAnswersNotNone, exports.whenRetrievalMakesItWorse];
// ---- QUIZ-767: lessons 4 to 6. Its batch replaces the empty array below. ----
exports.quiz767Lessons = [];
// ---- QUIZ-768: lessons 7 to 9. Its batch replaces the empty array below. ----
exports.quiz768Lessons = [];
// ---- QUIZ-769: lessons 10 to 12. Its batch replaces the empty array below. ----
exports.quiz769Lessons = [];
// ---- QUIZ-770: lessons 13 to 15. Its batch replaces the empty array below. ----
exports.theIndexSetsSpeedNotQuality = {
    id: 'the-index-sets-speed-not-quality',
    area: 'context_retrieval',
    title: 'The index sets speed, not quality',
    claimIds: ['context_retrieval-94', 'context_retrieval-72', 'context_retrieval-09', 'context_retrieval-93'],
    headings: {
        idea: 'A Database Before the First Query',
        show: 'What the Index Decided',
        apply: 'Choosing an Index',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team plans to add vector search to its assistant, and a teammate says that the first job is to buy a dedicated vector database. Another teammate wants a week of index tuning, to get better answers. It is the kind of plan that fills a sprint and a budget at the same time. Which part of the search step decides the speed, and which part decides the quality? This lesson looks at the index, the retriever and the similarity metric, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'An existing search library\'s HNSW index served OpenAI ada-era embeddings adequately, and flat brute-force indexes are a viable option for smaller corpora, in a 2023 demonstration and 2024 results. HNSW matched exact search quality while cutting query latency, in 2026 studies of question-answering pipelines with open embedding models. In a modular pipeline, the choice of retriever and similarity metric changed quality significantly, while the index structure had a negligible effect, in a 2026 study and a 2026 benchmark.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-770. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['An existing search library', 'Its HNSW index served embeddings adequately, and flat indexes are viable for smaller corpora', 'OpenAI ada-era embeddings in 2023, index comparison in 2024'],
                ['HNSW against exact search', 'The same quality, with lower query latency', 'Open embedding models, not named, 2026'],
                ['The retriever and the metric against the index structure', 'The retriever and the metric change quality significantly, and the index has a negligible effect', 'A modular QA system, models not named, 2026'],
            ],
            claimIds: ['context_retrieval-94', 'context_retrieval-72', 'context_retrieval-09'],
        },
    },
    // QUIZ-770. From the reader's own case (a new database), to the index type, to the choices that move quality.
    findings: [
        {
            heading: 'An existing search library against a dedicated vector database',
            text: 'Do you need a new database before you can search by vector? An existing search library\'s HNSW index served OpenAI embeddings adequately, and flat brute-force indexes are a viable option for smaller corpora. A 2023 end-to-end demonstration ran OpenAI ada-era embeddings in Lucene on MS MARCO. A 2024 study compared HNSW, flat and quantized indexes on BEIR, with operational results. The row grades the search step, so it names the embedding model and no generator.',
            claimId: 'context_retrieval-94',
            check: { statement: 'In a 2023 demonstration, an existing search library\'s HNSW index served OpenAI ada-era embeddings adequately.', verdict: 'True' },
            badge: 'Lucene with ada-era embeddings 2023, BEIR 2024',
            withMyth: true,
        },
        {
            heading: 'An HNSW index against exact search',
            text: 'So does an approximate index cost you answer quality? Approximate nearest-neighbor indexing such as HNSW matched exact search quality while cutting query latency. Studies of question-answering pipelines in 2026 found this with open embedding models, and the row does not name the models. In these pipelines, the index decided the latency, not the quality.',
            claimId: 'context_retrieval-72',
            check: { statement: 'In these question-answering pipelines, HNSW gave lower quality than exact search.', verdict: 'False' },
            badge: 'QA pipelines, open embedding models, 2026',
        },
        {
            heading: 'The retriever and the metric against the index structure',
            text: 'Then which choice in a modular pipeline moves the quality? The choice of retriever and similarity metric changes quality significantly, while the choice of index structure has a negligible effect. A 2026 study ran an ANOVA across indexes, retrievers, rerankers and metrics on a QA system, and a 2026 benchmark found that HNSW matched exact search. The row does not name the models. Index choice still matters for latency and cost.',
            claimId: 'context_retrieval-09',
            check: { statement: 'In a modular pipeline, the index structure changed quality more than the retriever did.', verdict: 'False' },
            badge: 'Modular QA pipeline, 2026',
        },
    ],
    myth: {
        claimId: 'context_retrieval-93',
        heading: 'The myth of the database you must buy',
        text: 'The belief goes like this: vector search for retrieval needs a dedicated vector database. Add search, and the first purchase is a vector database. We searched the research for this belief and found it contradicted. A 2023 study names the belief as the prevailing narrative, and it serves OpenAI embeddings from an existing search library.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Your team\'s question-answering assistant gave worse answers this quarter. In the quarter, the team made three changes to the search step: it moved from exact search to an HNSW index, it moved the vectors from a dedicated vector database into the search library that it already ran, and it switched the similarity metric. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The question set', text: 'The team ran last quarter\'s questions again, word for word, and the answers to them got worse.' },
            {
                label: 'The index studies', claimId: 'context_retrieval-72',
                text: 'Approximate nearest-neighbor indexing such as HNSW matched exact search quality while cutting query latency.',
            },
            {
                label: 'The search library demonstration', claimId: 'context_retrieval-94',
                text: 'An existing search library\'s HNSW index served OpenAI embeddings adequately.',
            },
            { label: 'The side-by-side run', text: 'With the old index and metric, the search library gave the same answers as the old database.' },
            {
                label: 'The pipeline study', claimId: 'context_retrieval-09',
                text: 'In a modular retrieval pipeline, the choice of retriever and similarity metric changes quality significantly, while the choice of index structure has a negligible effect.',
            },
        ],
        suspects: ['Harder questions this quarter', 'The HNSW index', 'The move into the existing search library', 'The new similarity metric'],
        culprit: 3,
        solution: 'The new similarity metric. The question set rules out harder questions, the index studies rule out HNSW, the side-by-side run rules out the move, and the pipeline study names the metric as a choice that changes quality.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team plans vector search for its question-answering assistant, on a corpus that the search library it already runs can hold. One teammate wants a dedicated vector database first. Another wants exact search in place of HNSW, and a week of index tuning, to get better answers. What do you do?',
        hook: true,
        options: [
            {
                text: 'Buy a dedicated vector database first, because an existing search library cannot serve embeddings.',
                claimId: 'context_retrieval-94',
                feedback: 'The finding "An existing search library against a dedicated vector database" rules this out.',
            },
            {
                text: 'Replace HNSW with exact search, because the approximate index lowers answer quality.',
                claimId: 'context_retrieval-72',
                feedback: 'The finding "An HNSW index against exact search" rules this out.',
            },
            {
                text: 'Spend the week on the index structure, because it decides the answer quality.',
                claimId: 'context_retrieval-09',
                feedback: 'The finding "The retriever and the metric against the index structure" rules this out.',
            },
            {
                text: 'Keep the search library and its HNSW index for speed, and spend the week on a comparison of retrievers and similarity metrics on your own questions.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to read the ranking of a vector search benchmark.',
        seeLessonId: 'reading-a-vector-search-benchmark',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.readingAVectorSearchBenchmark = {
    id: 'reading-a-vector-search-benchmark',
    area: 'context_retrieval',
    title: 'Reading a vector search benchmark',
    claimIds: ['context_retrieval-98', 'context_retrieval-99', 'context_retrieval-97'],
    headings: {
        idea: 'A Leaderboard for Vector Search',
        show: 'What a Benchmark Ranking Leaves Out',
        apply: 'Choosing a Vector Search Method',
        close: 'Boss fight',
    },
    idea: 'Suppose that you need a vector search method for your document search, and a public benchmark ranks a dozen methods by recall and latency. The top of the chart looks like an easy pick, like a car chosen by its top speed alone. But does that ranking say which method will serve your application best? And does the recall figure itself hold on your own data? This lesson looks at two studies of vector search benchmarks, from 2024 and 2025.',
    show: {
        illustrative: false,
        alt: 'Ranking vector search methods by application-level metrics gave a substantially different order than ranking them by recall and latency, in one 2025 benchmark of 13 methods over eight datasets, and the row does not name the embedding models. HNSW recall against exact search depended on intrinsic dimensionality and insertion order, shifting by up to 12 points and reordering model rankings by up to three places, in one 2024 study with the default parameters of popular vector databases.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-770. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Recall-latency ranking against application-level metrics', 'A substantially different order', 'One 2025 benchmark, embedding models not named'],
                ['HNSW recall with default parameters, by data dimensionality and insertion order', 'Shifts by up to 12 points, and model rankings move by up to three places', 'CLIP image data, embedding models not named, 2024'],
            ],
            claimIds: ['context_retrieval-98', 'context_retrieval-99'],
        },
    },
    // QUIZ-770. From the reader's own case (the ranking), to the recall figure under the ranking.
    findings: [
        {
            heading: 'A recall-latency ranking against an application-level ranking',
            text: 'Does the order on a recall and latency chart carry over to your application? Ranking vector search methods by application-level metrics gives a substantially different order than ranking them by recall and latency. One 2025 benchmark found this for 13 methods over eight datasets of 1M to 100M vectors. It traces the loss to the embedding, the metric and the data distribution, and the row does not name the embedding models.',
            claimId: 'context_retrieval-98',
            check: { statement: 'Application-level metrics ranked the 13 methods in the same order as recall and latency did.', verdict: 'False' },
            badge: '13 methods, eight datasets, 2025',
            withMyth: true,
        },
        {
            heading: 'Published HNSW recall against recall on your own data',
            text: 'So can you at least trust the recall figure? HNSW recall against exact search depends on the data\'s intrinsic dimensionality and on insertion order, shifting by up to 12 points and reordering model rankings by up to three places. One 2024 study found this with the default parameters of popular vector databases. It used retrieval benchmarks, popular embedding models and CLIP image data, and the row does not name the embedding models.',
            claimId: 'context_retrieval-99',
            check: { statement: 'In one 2024 study, HNSW recall depended on the order in which the data was inserted.', verdict: 'True' },
            badge: 'HNSW defaults, embeddings and CLIP, 2024',
        },
    ],
    myth: {
        claimId: 'context_retrieval-97',
        heading: 'The myth of the top of the chart',
        text: 'The belief goes like this: the recall-latency ranking of a vector search benchmark tells you which method will serve your application best. Take the top of the chart, and you are done. We searched the research for this belief and found it contradicted. A 2025 benchmark re-ranks 13 methods by application metrics, and it names the disconnect as misleading practice.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'HNSW recall against exact search depends on the data\'s intrinsic dimensionality and on insertion order. By up to how many points did it shift?',
                min: 0, max: 50, low: 12, high: 12, unit: 'points', claimId: 'context_retrieval-99',
                reveal: 'Up to 12 points, in one 2024 study with the default parameters of popular vector databases.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team picks a vector search method for its document search from a public benchmark chart of recall and latency. The plan is to take the top method, keep the default HNSW parameters, and load the documents in date order. A teammate says that the chart already tells you the recall that you will get. What do you do?',
        hook: true,
        options: [
            {
                text: 'Take the top method on the chart, because its recall-latency rank is its rank for your application.',
                claimId: 'context_retrieval-98',
                feedback: 'The finding "A recall-latency ranking against an application-level ranking" rules this out.',
            },
            {
                text: 'Expect the published recall figure on your own data, whatever its dimensionality and load order.',
                claimId: 'context_retrieval-99',
                feedback: 'The finding "Published HNSW recall against recall on your own data" rules this out.',
            },
            {
                text: 'Shortlist from the chart, then measure recall and answer quality on your own data, loaded in the order that you plan to use.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how documents are parsed before they are cut into chunks.',
        seeLessonId: 'preparation-before-the-chunker',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.preparationBeforeTheChunker = {
    id: 'preparation-before-the-chunker',
    area: 'context_retrieval',
    title: 'Preparation before the chunker',
    claimIds: ['context_retrieval-106', 'context_retrieval-129', 'context_retrieval-130', 'context_retrieval-107'],
    headings: {
        idea: 'The Step Before Any Chunk',
        show: 'What Preparation Decided',
        apply: 'Preparing Documents',
        close: 'Boss fight',
    },
    idea: 'Suppose that you have a folder of PDF manuals, full of scans and spec tables, and a retrieval tool that promises to answer from them as they are. It is tempting to jump straight to chunk size and embeddings. But each document passes through extraction and parsing before any chunk exists, a bit like a recipe that skips the step where you wash the vegetables. How much does that early step decide? This lesson looks at document preparation, parsing and tables, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Data quality problems in retrieval-augmented systems concentrate in the early extraction and transformation steps and propagate through the pipeline, in two 2025 interview studies. Document parsing quality decides retrieval-augmented answer quality, because parsing and OCR errors propagate to the answer, in four studies from 2024 to 2026, and the row does not name the models. Table-dependent questions drive the largest accuracy gaps between preparation pipelines, in two 2026 studies.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-770. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Early preparation steps', 'Data quality problems concentrate there and propagate through the pipeline', 'Two 2025 interview studies, no model'],
                ['Parsing quality', 'Decides answer quality, because parsing and OCR errors propagate to the answer', 'Four studies, 2024 to 2026, models not named'],
                ['Table questions', 'The largest accuracy gaps between preparation pipelines', 'Two 2026 studies, models not named'],
            ],
            claimIds: ['context_retrieval-106', 'context_retrieval-129', 'context_retrieval-130'],
        },
    },
    // QUIZ-770. From the reader's own case (where problems start), to the parser, to the questions that show the gap.
    findings: [
        {
            heading: 'Early preparation steps against later pipeline steps',
            text: 'Where in the pipeline do teams find their data problems? Data quality problems in retrieval-augmented systems concentrate in the early extraction and transformation steps and propagate through the pipeline. Two 2025 interview studies found this, and practitioners named data preprocessing as a key challenge. The row reports what practitioners said, and it names no model.',
            claimId: 'context_retrieval-106',
            check: { statement: 'In two 2025 interview studies, data quality problems concentrated in the early extraction and transformation steps.', verdict: 'True' },
            badge: 'Two 2025 interview studies',
            withMyth: true,
        },
        {
            heading: 'Parsing quality and the answer',
            text: 'Does the parser change the answer, or only the chunks? Document parsing quality decides retrieval-augmented answer quality, because parsing and OCR errors propagate to the answer. Four independent studies from 2024 to 2026 support this, and the row does not name the models. PDF conversion pipelines ranged from 86.2 to 94.1 percent accuracy, and one study found no OCR solution fit to build a clean knowledge base. A benchmark of 2,965 documents names parsing as decisive.',
            claimId: 'context_retrieval-129',
            check: { statement: 'In these studies, parsing and OCR errors propagated to the answer.', verdict: 'True' },
            badge: 'Four studies, 2024 to 2026',
        },
        {
            heading: 'Table questions against other questions',
            text: 'Which questions show the gap between two preparation pipelines most? Table-dependent questions drive the largest accuracy gaps between preparation pipelines. In one 2026 study over 1,706 pages, hierarchical splitting beat basic splitting by 33 points on table questions. In another 2026 study, structure-aware table chunking gave the best answers on course documents, and the row names no model.',
            claimId: 'context_retrieval-130',
            check: { statement: 'Table-dependent questions drove the smallest accuracy gaps between preparation pipelines.', verdict: 'False' },
            badge: 'Table questions, two 2026 studies',
        },
    ],
    myth: {
        claimId: 'context_retrieval-107',
        heading: 'The myth of the folder as it is',
        text: 'The belief goes like this: retrieval augmentation removes the need to prepare or annotate documents. Point the tool at a folder, and it does the rest. We searched the research for this belief and found it contradicted. A 2024 experience report lists it as an aim of retrieval systems, and two 2025 interview studies find preprocessing and early data quality the main challenge.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Your assistant answers questions from two sources: wiki pages and scanned PDF manuals. It answers the wiki questions well, but it fails on many manual questions, most of all on the spec tables. A teammate wants to move to a larger model. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The wiki questions', text: 'The same model answers the questions from the wiki pages well.' },
            { label: 'The retriever log', text: 'For each failing question, the retriever returned chunks from the right page of the right manual.' },
            { label: 'The printed manuals', text: 'A colleague answered each failing question from the printed manual in a minute.' },
            { label: 'The retrieved chunks', text: 'The chunks from the scanned manuals hold broken words, and the cells of each table run together on one line.' },
            {
                label: 'The parsing studies', claimId: 'context_retrieval-129',
                text: 'Document parsing quality decides retrieval-augmented answer quality, because parsing and OCR errors propagate to the answer.',
            },
            {
                label: 'The table studies', claimId: 'context_retrieval-130',
                text: 'Table-dependent questions drive the largest accuracy gaps between preparation pipelines.',
            },
        ],
        suspects: ['The generator model', 'The retriever', 'Questions with no answer in the manuals', 'The parsing and OCR of the scanned manuals'],
        culprit: 3,
        solution: 'The parsing and OCR of the scanned manuals. The wiki questions rule out the model, the retriever log rules out the retriever, and the printed manuals rule out the questions. The retrieved chunks show the errors, the parsing studies say that such errors propagate to the answer, and the table studies say that table questions show the largest gaps between pipelines.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team loads a folder of scanned PDF manuals, full of spec tables, into a retrieval tool. The vendor says that the tool needs no document preparation, so the team plans to spend its time on chunk size alone. What do you do?',
        hook: true,
        options: [
            {
                text: 'Load the PDFs as they are, because problems in the early steps do not carry through the pipeline.',
                claimId: 'context_retrieval-106',
                feedback: 'The finding "Early preparation steps against later pipeline steps" rules this out.',
            },
            {
                text: 'Take any PDF converter, because parsing errors do not reach the answer.',
                claimId: 'context_retrieval-129',
                feedback: 'The finding "Parsing quality and the answer" rules this out.',
            },
            {
                text: 'Test the pipeline on prose questions only, because table questions show no larger gap between pipelines.',
                claimId: 'context_retrieval-130',
                feedback: 'The finding "Table questions against other questions" rules this out.',
            },
            {
                text: 'Read the parsed text of each document type, tables first, and compare converters on your own questions before you tune the chunk size.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-770. The next lesson, no-best-chunk-size, is in QUIZ-771, so its batch adds the seeLessonId.
    bossFight: {
        notCovered: 'This lesson does not cover how to choose a chunk size.',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz770Lessons = [exports.theIndexSetsSpeedNotQuality, exports.readingAVectorSearchBenchmark, exports.preparationBeforeTheChunker];
// ---- QUIZ-771: lessons 16 to 18. Its batch replaces the empty array below. ----
exports.quiz771Lessons = [];
// ---- QUIZ-772: lessons 19 to 21. Its batch replaces the empty array below. ----
exports.quiz772Lessons = [];
// ---- QUIZ-773: lessons 22 to 24. Its batch replaces the empty array below. ----
exports.quiz773Lessons = [];
// ---- QUIZ-774: lessons 25 to 27. Its batch replaces the empty array below. ----
exports.quiz774Lessons = [];
// ---- QUIZ-775: lessons 28 to 30. Its batch replaces the empty array below. ----
exports.quiz775Lessons = [];
// ---- QUIZ-776: lessons 31 to 33. Its batch replaces the empty array below. ----
exports.quiz776Lessons = [];
// ---- QUIZ-777: lessons 34 and 35. Its batch replaces the empty array below. ----
exports.quiz777Lessons = [];
// ---- QUIZ-778: lessons 36 and 37. Its batch replaces the empty array below. ----
exports.quiz778Lessons = [];
