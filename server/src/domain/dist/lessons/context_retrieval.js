"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz778Lessons = exports.quiz777Lessons = exports.quiz776Lessons = exports.quiz775Lessons = exports.quiz774Lessons = exports.quiz773Lessons = exports.quiz772Lessons = exports.quiz771Lessons = exports.quiz770Lessons = exports.quiz769Lessons = exports.theLimitOfOneVector = exports.whatAnEmbeddingMisses = exports.whereRetrievalEffortPays = exports.quiz768Lessons = exports.quiz767Lessons = exports.quiz766Lessons = exports.whenRetrievalMakesItWorse = exports.fewerMadeUpAnswersNotNone = exports.whatRetrievalBuys = void 0;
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
// ---- QUIZ-769: lessons 10 to 12, Search & Ranking. ----
exports.whereRetrievalEffortPays = {
    id: 'where-retrieval-effort-pays',
    area: 'context_retrieval',
    title: 'Where retrieval effort pays',
    claimIds: ['context_retrieval-08', 'context_retrieval-73', 'context_retrieval-74', 'context_retrieval-75', 'context_retrieval-113'],
    headings: {
        idea: 'One Budget, Four Knobs',
        show: 'Where the Effort Paid',
        apply: 'Spending the Retrieval Budget',
        close: 'Boss fight',
    },
    idea: 'Suppose that your retrieval assistant gives a wrong answer now and then, and the team has a budget to fix it. One teammate wants more generation effort, another wants the model to rewrite each query, and a third wants a reranker on every search. Everyone has a favorite knob, and nobody has looked at where the wrong answers start. This lesson looks at where failures start and which kinds of extra effort paid, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Sort four comparisons. Most failures of a retrieval-augmented system started at the retrieval stage, not at generation, in a legal benchmark, a 2026 pipeline study and a 2025 expert evaluation of GPT-4o. Spending on stronger retrieval generally bought more answer quality than spending on more generation effort, though both showed diminishing returns, in 2026 studies across three LLM families and four QA benchmarks. On a benchmark with Llama-3-8B, Mistral-7B and Gemma-2-9B, retrieval quality was the main determinant. Query rewriting by the same small model that answers did not beat plain retrieve-then-answer, in one 2026 study of 12 quantized local generators on a reduced KILT-NQ set with one rewrite prompt. Reranking every query is suboptimal: when first-stage retrieval is already strong, reranking can make results worse. Deciding per query raised Recall@1 by about 6 percent, in a 2026 benchmark with open cross-encoder rerankers.',
        graphic: {
            kind: 'lineup',
            prompt: 'Sort each comparison. Did the first side count for more, did it not win out, or did the second side do better?',
            bins: ['The first side counted for more', 'The first side did not win out', 'The second side did better'],
            // QUIZ-769. The recap after the findings, one card for each finding, in their order.
            cards: [
                {
                    label: 'Failures that start at retrieval, against failures that start at generation',
                    bin: 0,
                    result: 'Most failures started at the retrieval stage. A legal benchmark, a 2026 pipeline study and a 2025 expert evaluation of GPT-4o.',
                },
                {
                    label: 'Spending on stronger retrieval, against spending on more generation effort',
                    bin: 0,
                    result: 'Stronger retrieval generally bought more answer quality, and both showed diminishing returns, in 2026 studies across three LLM families and four QA benchmarks. On a benchmark with Llama-3-8B, Mistral-7B and Gemma-2-9B, retrieval quality was the main determinant.',
                },
                {
                    label: 'Query rewriting by the same small model that answers, against plain retrieve-then-answer',
                    bin: 1,
                    result: 'Rewriting did not beat plain retrieve-then-answer, and it added latency and failure points. One 2026 study of 12 quantized local generators, on a reduced KILT-NQ set with one rewrite prompt.',
                },
                {
                    label: 'Reranking every query, against deciding per query',
                    bin: 2,
                    result: 'Reranking can make results worse when first-stage retrieval is already strong. Deciding per query raised Recall@1 by about 6 percent, in a 2026 benchmark with open cross-encoder rerankers.',
                },
            ],
        },
    },
    // QUIZ-769. From the reader's own case (where the wrong answers start), to where the budget goes, to two fixes and their limits.
    findings: [
        {
            heading: 'Failures at retrieval against failures at generation',
            text: 'Where does a wrong answer start, in the search or in the writing? Most failures of a retrieval-augmented system start at the retrieval stage, not at generation. A legal benchmark attributed 74.25 percent of outcomes to retrieval misses, against 2.58 percent to answer realization. A 2026 pipeline study found the retriever choice dominant, and a 2025 expert evaluation of GPT-4o found retrieval and evidence selection the key failure points. The row names GPT-4o for that evaluation, and it does not name the models of the other two studies.',
            claimId: 'context_retrieval-08',
            check: { statement: 'In a legal benchmark, more outcomes went to answer realization than to retrieval misses.', verdict: 'False' },
            badge: 'Legal benchmark, 2026 pipeline study, 2025 GPT-4o evaluation',
        },
        {
            heading: 'Stronger retrieval against more generation effort',
            text: 'So if the search is where answers go wrong, where should the budget go? Spending on stronger retrieval generally buys more answer quality than spending on more generation effort, though both show diminishing returns. Studies from 2026 found this across three LLM families and four QA benchmarks, and the row does not name those families. On a benchmark with Llama-3-8B, Mistral-7B and Gemma-2-9B, retrieval quality was the main determinant.',
            claimId: 'context_retrieval-73',
            check: { statement: 'Spending on more generation effort generally bought more answer quality than stronger retrieval.', verdict: 'False' },
            badge: 'Three LLM families, four QA benchmarks, 2026',
        },
        {
            heading: 'Query rewriting by the answering model against plain retrieval',
            text: 'What about a cheap fix, such as letting the model rewrite the question before the search? Query rewriting by the same small model that answers did not beat plain retrieve-then-answer, and it added latency and failure points. One 2026 study found this with 12 quantized local generators, on a reduced KILT-NQ set with one rewrite prompt, and the row does not name the generators. So the result covers a small model that rewrites its own queries with one prompt, not every way to rewrite a query.',
            claimId: 'context_retrieval-74',
            check: { statement: 'In one 2026 study, query rewriting by the small answering model beat plain retrieve-then-answer.', verdict: 'False' },
            badge: 'Reduced KILT-NQ, 12 local generators, 2026',
        },
        {
            heading: 'Reranking every query against deciding per query',
            text: 'Then surely a reranker on every search is safe? Reranking every query is suboptimal: when first-stage retrieval is already strong, reranking can make results worse. A 2026 benchmark with open cross-encoder rerankers found that deciding per query raised Recall@1 by about 6 percent. A 2024 study found that selection added little for a strong generator, and the row does not name the models of either study.',
            claimId: 'context_retrieval-75',
            check: { statement: 'When first-stage retrieval is already strong, reranking can make results worse.', verdict: 'True' },
            badge: 'Open cross-encoder rerankers, 2026 benchmark',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'context_retrieval-113',
        heading: 'The myth of the free reranker',
        text: 'The belief goes like this: adding a reranker always improves retrieval results. Put a second model over the top results, and the order can only get better. We searched the research for this belief and found it contradicted. A 2026 study names universal reranking as common practice, and finds that it degrades results when first-stage retrieval is strong.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your support assistant runs a small local model that answers from your product documents. Some answers are wrong, and your first-stage search is already strong on most queries. The team has budget for one round of work and three ideas: more generation effort, a query rewrite by the same model, and a reranker on every query. What do you do?',
        hook: true,
        options: [
            {
                text: 'Start with the generation step, because most failures start there, not at retrieval.',
                claimId: 'context_retrieval-08',
                feedback: 'The finding "Failures at retrieval against failures at generation" rules this out.',
            },
            {
                text: 'Spend the budget on more generation effort, because it buys more answer quality than stronger retrieval.',
                claimId: 'context_retrieval-73',
                feedback: 'The finding "Stronger retrieval against more generation effort" rules this out.',
            },
            {
                text: 'Let the same small model rewrite each query, because that beats plain retrieve-then-answer.',
                claimId: 'context_retrieval-74',
                feedback: 'The finding "Query rewriting by the answering model against plain retrieval" rules this out.',
            },
            {
                text: 'Rerank every query, because a reranker cannot make the results worse.',
                claimId: 'context_retrieval-75',
                feedback: 'The finding "Reranking every query against deciding per query" rules this out.',
            },
            {
                text: 'Look at the retrieval misses first, put the budget into stronger retrieval, and rerank only where it helps on your own test queries.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what an embedding misses in the meaning of a query.',
        seeLessonId: 'what-an-embedding-misses',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatAnEmbeddingMisses = {
    id: 'what-an-embedding-misses',
    area: 'context_retrieval',
    title: 'What an embedding misses',
    claimIds: ['context_retrieval-33', 'context_retrieval-34', 'context_retrieval-51'],
    headings: {
        idea: 'Close in Words, Far in Meaning',
        show: 'What the Embeddings Missed',
        apply: 'Testing an Embedding Search',
        close: 'Boss fight',
    },
    idea: 'Suppose that a user searches your runbooks for services that do not use the cache, and the top result is the page on services that do use it. The words match, the score is high, and the answer is the opposite of the question. How much of the meaning of a query does an embedding keep? This lesson looks at negation, and at broad topic against the relevance that a task needs, in studies of embeddings from 2019 to 2026.',
    show: {
        illustrative: false,
        alt: 'Text embeddings are largely blind to negation: a sentence and its negation often score as near-identical, in three studies of 2019 biomedical embeddings, 2025 universal text embeddings, including LLM-based ones, and 2026 dual encoders. Cosine similarity of embeddings tracks broad topic rather than the finer relevance a task needs: on scientific literature, four 2025-era models, among them Gemini and Qwen3 embeddings, put only 15 to 21 percent of top-10 neighbors in the research agenda of the query.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Embeddings and year'],
            // QUIZ-769. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A sentence against its negation', 'Often scored as near-identical', '2019 biomedical, 2025 universal text and 2026 dual-encoder embeddings'],
                ['Broad topic against the relevance a task needs', 'Only 15 to 21 percent of top-10 neighbors in the research agenda of the query, on scientific literature', 'Four 2025-era models, among them Gemini and Qwen3 embeddings'],
            ],
            claimIds: ['context_retrieval-33', 'context_retrieval-34'],
        },
    },
    // QUIZ-769. From the reader's own case (one word of negation), to the wider gap between topic and relevance.
    findings: [
        {
            heading: 'A sentence against its negation',
            text: 'Does an embedding tell "uses the cache" apart from "does not use the cache"? Text embeddings are largely blind to negation: a sentence and its negation often score as near-identical. Three independent studies found this, on 2019 biomedical embeddings, on 2025 universal text embeddings that include LLM-based ones, and on 2026 dual encoders. The row does not name the models of the three studies.',
            claimId: 'context_retrieval-33',
            check: { statement: 'In three studies, text embeddings often scored a sentence and its negation as near-identical.', verdict: 'True' },
            badge: 'Negation, three studies, 2019 to 2026',
            withMyth: true,
        },
        {
            heading: 'Broad topic against the relevance a task needs',
            text: 'So does a high cosine score at least mean that a result fits the task? Cosine similarity of embeddings tracks broad topic rather than the finer relevance that a task needs. On scientific literature, four 2025-era models put only 15 to 21 percent of top-10 neighbors in the research agenda of the query, and the row names only Gemini and Qwen3 embeddings. An analytical result shows that cosine similarity can be arbitrary for some learned embeddings, and a third study names relevance misalignment.',
            claimId: 'context_retrieval-34',
            check: { statement: 'On scientific literature, most top-10 neighbors of four 2025-era models fell in the research agenda of the query.', verdict: 'False' },
            badge: 'Scientific literature, four 2025-era models',
        },
    ],
    myth: {
        claimId: 'context_retrieval-51',
        heading: 'The myth of the meaning in the score',
        text: 'The belief goes like this: cosine similarity between embeddings reflects meaning, including negation. A high score means that two sentences say the same thing. We searched the research for this belief and found it contradicted. One 2026 source names the assumption that vector search rests on, and three sources measure where it breaks.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'On scientific literature, four 2025-era embedding models found the top-10 neighbors of each query. What share of those neighbors fell in the research agenda of the query?',
                min: 0, max: 100, low: 15, high: 21, unit: 'percent', claimId: 'context_retrieval-34',
                reveal: 'Only 15 to 21 percent, for four 2025-era models, among them Gemini and Qwen3 embeddings.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team builds a search over internal runbooks with one embedding model and cosine similarity. Users type queries such as "services that do not use the cache", and the plan is to send the top 10 results straight to the model as relevant context. What do you do?',
        hook: true,
        options: [
            {
                text: 'Ship it as it is, because the embedding keeps "do not use" apart from "use".',
                claimId: 'context_retrieval-33',
                feedback: 'The finding "A sentence against its negation" rules this out.',
            },
            {
                text: 'Treat the top 10 neighbors as relevant to the task, because cosine similarity tracks the finer relevance that a task needs.',
                claimId: 'context_retrieval-34',
                feedback: 'The finding "Broad topic against the relevance a task needs" rules this out.',
            },
            {
                text: 'Test the search on negated queries and on the relevance that your task needs, and check the top results before they go to the model.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the hard limit on which sets of documents one vector can return.',
        seeLessonId: 'the-limit-of-one-vector',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.theLimitOfOneVector = {
    id: 'the-limit-of-one-vector',
    area: 'context_retrieval',
    title: 'The limit of one vector',
    claimIds: ['context_retrieval-32', 'context_retrieval-96', 'context_retrieval-95'],
    headings: {
        idea: 'Two Topics, One Vector',
        show: 'What One Vector Could Not Do',
        apply: 'Choosing an Embedding Setup',
        close: 'Boss fight',
    },
    idea: 'Suppose that a user asks your document search for the pages that cover both the billing service and the audit log, and the right pages never come back together. The team blames the queries, then the model, then the phase of the moon. Is there a limit to what one vector for each document can return, and does a better model remove it? This lesson looks at single-vector and multi-vector embeddings, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Single-vector embeddings have a hard limit on which sets of documents a query can return, and 2025 state-of-the-art embedding models failed a simple dataset built to reach that limit, in a 2025 result. A 2026 follow-up found that domain shift and relevance misalignment contribute too. Multi-vector embeddings outperformed single-vector embeddings on retrieval tasks built to need them, and fine-tuning closed little of the gap, in three 2025 and 2026 studies on state-of-the-art embedding models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Studies and year'],
            // QUIZ-769. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['What one vector can return', 'A hard limit on which sets of documents a query can return, and 2025 state-of-the-art models failed a simple dataset built to reach it', 'A 2025 result. A 2026 follow-up found that domain shift and relevance misalignment contribute too'],
                ['Multi-vector against single-vector', 'Multi-vector outperformed single-vector on retrieval tasks built to need it, and fine-tuning closed little of the gap', 'Three 2025 and 2026 studies, state-of-the-art models'],
            ],
            claimIds: ['context_retrieval-32', 'context_retrieval-96'],
        },
    },
    // QUIZ-769. From the reader's own case (the limit), to the fix that the reader tries first.
    findings: [
        {
            heading: 'What one vector can return against what a query needs',
            text: 'Can one vector for each document return any set of documents that a query asks for? Single-vector embeddings have a hard limit on which sets of documents a query can return, and 2025 state-of-the-art embedding models fail a simple dataset built to reach that limit. This is a 2025 theoretical and empirical result, and the row does not name the models. A 2026 follow-up found that domain shift and relevance misalignment contribute too. Multi-vector models were markedly stronger.',
            claimId: 'context_retrieval-32',
            check: { statement: 'State-of-the-art embedding models of 2025 failed a simple dataset built to reach the single-vector limit.', verdict: 'True' },
            badge: 'Single-vector limit, 2025 result, 2026 follow-up',
        },
        {
            heading: 'Multi-vector against single-vector, after fine-tuning',
            text: 'So can you train the single-vector model past the limit? Multi-vector embeddings outperform single-vector embeddings on retrieval tasks built to need them, and fine-tuning closes little of the gap. Three independent 2025 and 2026 studies found this on state-of-the-art embedding models with LIMIT- and ANDOR-style datasets, and the row does not name the models. Fine-tuning a single-vector model on such data also cost it over 40 percent on MS MARCO.',
            claimId: 'context_retrieval-96',
            check: { statement: 'Fine-tuning a single-vector model on such data closed most of the gap to multi-vector models.', verdict: 'False' },
            badge: 'LIMIT- and ANDOR-style data, 2025 and 2026',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'context_retrieval-95',
        heading: 'The myth of the odd query',
        text: 'The belief goes like this: single-vector embedding failures come only from unrealistic queries, and better training data and larger models remove them. Real users never ask such odd things, and the next model fixes the rest. We searched the research for this belief and found it contradicted. A 2025 paper names this as the common assumption, and shows state-of-the-art models failing simple realistic queries.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Your document search keeps one embedding vector for each document. Queries that ask for pages on two topics at once often miss one of the right pages, though each page comes back on a query for its own topic. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The query log', text: 'The missed queries are short, plain requests that users typed, such as "billing and audit log".' },
            { label: 'The index', text: 'The search scores every document exactly, with no approximate index.' },
            { label: 'The model swap', text: 'A single-vector model, fine-tuned on these queries, still missed the same kind of query.' },
            {
                label: 'The limit study',
                claimId: 'context_retrieval-32',
                text: 'A 2025 result: single-vector embeddings have a hard limit on which sets of documents a query can return, and 2025 state-of-the-art models failed a simple dataset built to reach it.',
            },
            {
                label: 'The multi-vector studies',
                claimId: 'context_retrieval-96',
                text: 'In three 2025 and 2026 studies on state-of-the-art models, multi-vector embeddings outperformed single-vector embeddings on retrieval tasks built to need them, and fine-tuning closed little of the gap.',
            },
        ],
        suspects: ['Odd queries that users do not really send', 'An approximate index', 'A model that is badly trained', 'The limit of one vector for each document'],
        culprit: 3,
        solution: 'The clues point to the limit of one vector. The queries are plain and the index is exact, and a fine-tuned model missed the same queries. A 2025 result shows that one vector for each document has a hard limit on which sets of documents a query can return. A 2026 follow-up found that domain shift and relevance misalignment contribute too.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your document search keeps one vector for each document, and queries for pages on two topics at once miss one of the right pages. One teammate wants to wait for the next state-of-the-art embedding model. Another wants to fine-tune the same single-vector model on the queries that miss. What do you do?',
        hook: true,
        options: [
            {
                text: 'Wait for a state-of-the-art embedding model, because such a model does not fail a simple dataset of this kind.',
                claimId: 'context_retrieval-32',
                feedback: 'The finding "What one vector can return against what a query needs" rules this out.',
            },
            {
                text: 'Fine-tune the single-vector model on these queries, because fine-tuning closes the gap to a multi-vector model.',
                claimId: 'context_retrieval-96',
                feedback: 'The finding "Multi-vector against single-vector, after fine-tuning" rules this out.',
            },
            {
                text: 'Test a multi-vector model on the queries that miss, and check that the change does not cost you on your other queries.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-769. The next lesson, the-index-sets-speed-not-quality, is in QUIZ-770, so its batch adds the seeLessonId.
    bossFight: {
        notCovered: 'This lesson does not cover how the vector index trades speed against quality.',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz769Lessons = [exports.whereRetrievalEffortPays, exports.whatAnEmbeddingMisses, exports.theLimitOfOneVector];
// ---- QUIZ-770: lessons 13 to 15. Its batch replaces the empty array below. ----
exports.quiz770Lessons = [];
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
