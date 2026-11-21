"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz778Lessons = exports.quiz777Lessons = exports.quiz776Lessons = exports.contextFromTheRestOfTheRepository = exports.whatLongContextCosts = exports.longContextOrRetrieval = exports.quiz775Lessons = exports.quiz774Lessons = exports.quiz773Lessons = exports.quiz772Lessons = exports.quiz771Lessons = exports.splitsThatFollowStructure = exports.chunkingMovesTheScore = exports.noBestChunkSize = exports.quiz770Lessons = exports.quiz769Lessons = exports.quiz768Lessons = exports.quiz767Lessons = exports.quiz766Lessons = exports.whenRetrievalMakesItWorse = exports.fewerMadeUpAnswersNotNone = exports.whatRetrievalBuys = void 0;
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
exports.quiz770Lessons = [];
// ---- QUIZ-771: lessons 16 to 18, Chunking & Document Preparation. ----
exports.noBestChunkSize = {
    id: 'no-best-chunk-size',
    area: 'context_retrieval',
    title: 'No best chunk size',
    claimIds: ['context_retrieval-35', 'context_retrieval-64', 'context_retrieval-62'],
    headings: {
        idea: 'One Number for Every Document',
        show: 'What Chunk Size Moved',
        apply: 'Choosing a Chunk Size',
        close: 'Boss fight',
    },
    idea: 'Suppose that you set up a chunker for your documents, and the first question is how big each chunk should be. Somewhere a blog post names a magic number, and it is tempting to copy it and move on, the way you copy the first answer on a forum. Is there one chunk size that is best, and what does each size cost you? This lesson looks at chunk size against precision, recall, multi-hop questions and retrieval latency, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Sort three measures by which chunk size did better. No chunk size was best in three 2025 and 2026 studies across several embedding models and Llama-3.1-8B: small chunks favored precision and short factual answers, and large chunks favored recall and answers that need broad context. Single propositions raised recall and single-hop accuracy with DPR, Contriever and LLaMA-2-7B-Chat in one 2025 study, but the advantage faded on multi-hop questions. Larger chunks cut retrieval latency and smaller chunks raised it, in two 2026 studies, and the row does not name the models.',
        // QUIZ-771. The lineup is the recap: one card for each finding, in the finding order.
        graphic: {
            kind: 'lineup',
            prompt: 'Compare smaller and larger retrieval units. Which side did better on each measure, in its study?',
            bins: ['The smaller units did better', 'The larger chunks did better', 'No size was best'],
            cards: [
                { label: 'Precision and recall, three 2025 and 2026 studies', bin: 2, result: 'No chunk size was best: small chunks favored precision, large chunks favored recall.' },
                { label: 'Recall and single-hop accuracy, DPR, Contriever and LLaMA-2-7B-Chat, 2025', bin: 0, result: 'Single propositions raised them, but the advantage faded on multi-hop questions.' },
                { label: 'Retrieval latency, two 2026 studies', bin: 1, result: 'Larger chunks cut it, and smaller chunks enlarged the index and raised it.' },
            ],
        },
    },
    // QUIZ-771. From the reader's own case (one size), to the smallest unit, to what a small chunk costs at search time.
    findings: [
        {
            heading: 'Small chunks against large chunks on precision and recall',
            text: 'Is there one chunk size that wins? No chunk size is best: small chunks favor precision and short factual answers, and large chunks favor recall and answers that need broad context. Three independent 2025 and 2026 studies found this across several embedding models and Llama-3.1-8B. The embedding models also differ in which chunk size suits them.',
            claimId: 'context_retrieval-35',
            check: { statement: 'Small chunks favored recall, and large chunks favored precision.', verdict: 'False' },
            badge: 'Chunk size, three studies, 2025 and 2026',
            aside: {
                heading: 'Where the failures started',
                text: 'In one of the three studies, 17.9 percent of the failures came from chunk boundaries. The row does not name the model for this figure.',
            },
        },
        {
            heading: 'Single propositions against larger retrieval units',
            text: 'What if you go as small as a single proposition? Finer retrieval units such as single propositions raise recall and single-hop accuracy, but the advantage fades on multi-hop questions. One 2025 controlled study found this with the DPR and Contriever retrievers and LLaMA-2-7B-Chat. It tested NQ, TriviaQA and HotpotQA.',
            claimId: 'context_retrieval-64',
            check: { statement: 'Single propositions kept their advantage on multi-hop questions.', verdict: 'False' },
            badge: 'Propositions, DPR, Contriever and LLaMA-2, 2025',
            aside: {
                heading: 'Precision or recall?',
                text: 'The first finding ties small chunks to precision, and this study ties single propositions to recall. The two rows measure different setups, so read each result with its own study.',
            },
        },
        {
            heading: 'Small chunks against large chunks at search time',
            text: 'And what does a small chunk cost you at search time? Smaller chunks enlarge the index and raise retrieval latency, while larger chunks cut it. Two 2026 studies found this with fixed and content-aware chunkers, and the row does not name the models. The result covers retrieval latency only, not the time that the model takes to generate the answer.',
            claimId: 'context_retrieval-62',
            check: { statement: 'Smaller chunks enlarged the index and raised retrieval latency.', verdict: 'True' },
            badge: 'Retrieval latency, two 2026 studies',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your assistant answers short factual questions and questions that join facts from several sections of a product manual, and search time has a tight budget. A teammate found a blog post that names one best chunk size. Another teammate wants to cut every document into the smallest pieces that the tool allows. What do you do?',
        hook: true,
        options: [
            {
                text: 'Copy the chunk size from the blog post, because one size is best for every question.',
                claimId: 'context_retrieval-35',
                feedback: 'The finding "Small chunks against large chunks on precision and recall" rules this out.',
            },
            {
                text: 'Split every document into single propositions, because the finest unit wins on multi-hop questions too.',
                claimId: 'context_retrieval-64',
                feedback: 'The finding "Single propositions against larger retrieval units" rules this out.',
            },
            {
                text: 'Use the smallest chunks, because chunk size does not change retrieval latency.',
                claimId: 'context_retrieval-62',
                feedback: 'The finding "Small chunks against large chunks at search time" rules this out.',
            },
            {
                text: 'Try a few chunk sizes on your own mix of questions, and measure answer quality and retrieval latency for each.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how much the chunking alone moves a score.',
        seeLessonId: 'chunking-moves-the-score',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.chunkingMovesTheScore = {
    id: 'chunking-moves-the-score',
    area: 'context_retrieval',
    title: 'Chunking moves the score',
    claimIds: ['context_retrieval-56', 'context_retrieval-61', 'context_retrieval-65'],
    headings: {
        idea: 'The Plumbing That Sets the Score',
        show: 'What the Chunking Moved',
        apply: 'Testing a Chunker',
        close: 'Boss fight',
    },
    idea: 'Suppose that you choose a chunker for a new set of documents, and the deadline is close. The chunker feels like plumbing, so you take the default and spend the effort on the model instead. When the scores come back poor, the usual fixes are a bigger embedding model or a careful read of the chunks. This lesson looks at how much the chunking alone moves a score, whether a bigger embedding model makes up for it, and whether a reader can tell good chunks from bad ones, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Changing only the chunking, with the model and retriever held fixed, moved retrieval and answer quality by large margins in 2025 and 2026 studies: Gemini 1.0 Pro clinical answers rose from 50 to 87 percent accurate with topic-aligned chunks on 30 questions. A larger embedding model scored higher but stayed sensitive to poor segmentation, across five or more embedding models that the row does not name, in 2025 and 2026 studies. Neither five engineers nor five 2025-era LLMs could tell by reading which version of a document would retrieve better, in one 2026 study of 100 manufacturing cases, one chunk a case.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-771. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The chunking alone, with the model and retriever fixed', 'Moved retrieval and answer quality by large margins', '2025 and 2026 studies, Gemini 1.0 Pro on the clinical answers'],
                ['A larger embedding model', 'Scores higher, but does not make up for bad chunking', 'Five or more embedding models, not named, 2025 and 2026'],
                ['Engineers and LLMs judging chunks by reading', 'Majority judgments at or below chance', 'Five engineers and five unnamed 2025-era LLMs, 100 manufacturing cases, 2026'],
            ],
            claimIds: ['context_retrieval-56', 'context_retrieval-61', 'context_retrieval-65'],
        },
    },
    // QUIZ-771. From the reader's own case (the chunker alone), to the usual fix, to the limit of a read as a check.
    findings: [
        {
            heading: 'The same model and retriever with a different chunking',
            text: 'Does the chunking matter if the model and the retriever stay the same? Changing only the chunking, with the model and retriever held fixed, moves retrieval and answer quality by large margins. In 2025 and 2026 studies, Gemini 1.0 Pro clinical answers rose from 50 to 87 percent accurate with topic-aligned chunks on 30 questions. Across five embedding models that the row does not name, nDCG@5 roughly doubled, and structure-aware chunking won on enterprise documents.',
            claimId: 'context_retrieval-56',
            check: { statement: 'With the model and retriever held fixed, the chunking alone moved answer quality by large margins.', verdict: 'True' },
            badge: 'Chunking alone, 2025 and 2026 studies',
        },
        {
            heading: 'A larger embedding model against poor segmentation',
            text: 'Can a bigger embedding model paper over bad chunks? A larger embedding model scores higher but stays sensitive to poor segmentation, so it does not make up for bad chunking. Studies from 2025 and 2026 found this across five or more embedding models, and the row does not name them. The models also differ in which chunk size suits them.',
            claimId: 'context_retrieval-61',
            check: { statement: 'A larger embedding model made up for bad chunking.', verdict: 'False' },
            badge: 'Embedding size, 2025 and 2026 studies',
        },
        {
            heading: 'Engineers and LLMs judging chunks by reading',
            text: 'So can you spot the better chunks by reading them? Neither engineers nor LLMs can tell by reading which version of a document will retrieve better: majority judgments fell at or below chance. One 2026 study tested five engineers and five 2025-era LLMs on 100 manufacturing cases, and the row does not name the models. Each case held one chunk, so the result comes from manufacturing documents and single chunks.',
            claimId: 'context_retrieval-65',
            check: { statement: 'Engineers who read versions of a document picked the one that retrieved better.', verdict: 'False' },
            badge: 'Engineers and 2025-era LLMs, 2026',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your team moved its retrieval to a new chunker last month, and answer quality fell. Two engineers read a sample of the new chunks and said that they look fine. A teammate now wants to buy a larger embedding model to win the quality back. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The config history', text: 'The generator and the retriever have the same settings as before the drop. Only the chunker changed.' },
            { label: 'The embedding trial', text: 'A larger embedding model raised the scores a little on the new chunks, but not back to the old level.' },
            {
                label: 'The chunking studies', claimId: 'context_retrieval-56',
                text: 'Changing only the chunking, with the model and retriever held fixed, moves retrieval and answer quality by large margins.',
            },
            {
                label: 'The embedding studies', claimId: 'context_retrieval-61',
                text: 'A larger embedding model scores higher but stays sensitive to poor segmentation, so it does not make up for bad chunking.',
            },
            {
                label: 'The reading study', claimId: 'context_retrieval-65',
                text: 'Neither engineers nor LLMs could tell by reading which version of a document would retrieve better: majority judgments fell at or below chance.',
            },
        ],
        suspects: ['The generator', 'The retriever', 'An embedding model that is too small', 'The new chunker'],
        culprit: 3,
        solution: 'The new chunker. The config history rules out the generator and the retriever. The embedding trial and the embedding studies show that a larger embedding model does not make up for bad chunking, and the reading study shows that readers could not tell by reading which version would retrieve better.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You choose a chunker for a new document set, and the deadline is close. One teammate says that the chunker barely matters once the model is good. Another says that a larger embedding model covers any chunking, and a third offers to read the chunks and pick the best version by eye. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the default chunker, because with the model and retriever fixed the chunking barely moves the score.',
                claimId: 'context_retrieval-56',
                feedback: 'The finding "The same model and retriever with a different chunking" rules this out.',
            },
            {
                text: 'Buy a larger embedding model, so that the chunking stops mattering.',
                claimId: 'context_retrieval-61',
                feedback: 'The finding "A larger embedding model against poor segmentation" rules this out.',
            },
            {
                text: 'Have an engineer read two versions of the chunks and pick the one that looks better.',
                claimId: 'context_retrieval-65',
                feedback: 'The finding "Engineers and LLMs judging chunks by reading" rules this out.',
            },
            {
                text: 'Try two or three chunkers with the model and retriever fixed, and measure retrieval on your own questions.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover which splits follow the structure of a document.',
        seeLessonId: 'splits-that-follow-structure',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.splitsThatFollowStructure = {
    id: 'splits-that-follow-structure',
    area: 'context_retrieval',
    title: 'Splits that follow structure',
    claimIds: ['context_retrieval-36', 'context_retrieval-59', 'context_retrieval-133', 'context_retrieval-58'],
    headings: {
        idea: 'Headings, Paragraphs and Tables',
        show: 'Which Split Came Out Ahead',
        apply: 'Splitting a Structured Document',
        close: 'Boss fight',
    },
    idea: 'Suppose that your documents have structure: headings, paragraphs, tables and the odd diagram. A chunker that cuts every so many characters ignores all of it, the way a paper shredder ignores chapter breaks. Does a split that follows the structure retrieve better, and where does text-only splitting fall short? This lesson looks at structure-aware splits, heading paths and layout, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Sort four comparisons by which side came out ahead. Recursive or paragraph-group splitting beat fixed character windows in two 2026 studies. Sentence-based splitting with overlap beat other heuristics across 90 chunker and embedding-model pairs in a 2025 benchmark that measured retrieval only. Real heading paths beat contextualized fixed windows, though the effects were small, in a 2026 ablation. Layout-aware chunking helped table-heavy documents far more than text-heavy ones, in two 2026 studies. None of these rows names the models.',
        // QUIZ-771. The lineup is the recap: one card for each finding, in the finding order.
        graphic: {
            kind: 'lineup',
            prompt: 'Which side came out ahead in each comparison, in its study?',
            bins: ['The first one came out ahead', 'The second one came out ahead'],
            cards: [
                { label: 'Recursive or paragraph-group splitting, against fixed character windows', bin: 0, result: 'Structure-preserving splitting beat fixed character windows, in two 2026 studies.' },
                { label: 'Other heuristics, against sentence splitting with overlap', bin: 1, result: 'Sentence-based splitting with overlap beat the other heuristics, across 90 pairs in a 2025 benchmark that measured retrieval only.' },
                { label: 'Contextualized fixed windows, against real heading paths', bin: 1, result: 'Real heading paths beat them, though the effects were small, in a 2026 ablation.' },
                { label: 'Layout-aware gain on table-heavy documents, against text-heavy ones', bin: 0, result: 'Layout-aware chunking helped table-heavy documents far more, in two 2026 studies.' },
            ],
        },
    },
    // QUIZ-771. From the reader's own case (structure or characters), to a simple heuristic, to the heading path, to the limit of text-only splitting.
    findings: [
        {
            heading: 'Structure-preserving splits against fixed character windows',
            text: 'Does it pay to split along the structure of the document? Chunking that preserves document structure, such as recursive or paragraph-group splitting, beats naive fixed-length character splitting. Two 2026 studies found this, one with 36 methods across six domains and five embedding models, and the row does not name the models. The comparison is with fixed character windows, not with fixed token windows of 512 to 1024 tokens.',
            claimId: 'context_retrieval-36',
            check: { statement: 'Fixed-length character splitting beat recursive splitting.', verdict: 'False' },
            badge: 'Structure against character windows, 2026',
        },
        {
            heading: 'Sentence splitting with overlap against other heuristics',
            text: 'Which simple heuristic held up across many pairings? Across 90 chunker and embedding-model pairs, sentence-based splitting with overlap beat other heuristics, and smaller embedding models held steadier across domains than larger ones. One 2025 benchmark made 2,520 runs with seven open-source embedding models over seven arXiv domains, and the row does not name the models. It measured retrieval metrics only, not the answers.',
            claimId: 'context_retrieval-59',
            check: { statement: 'Across 90 pairs, sentence-based splitting with overlap beat the other heuristics.', verdict: 'True' },
            badge: 'Sentence splits, seven open embedding models, 2025',
        },
        {
            heading: 'Real heading paths against contextualized fixed windows',
            text: 'Does the heading path on a chunk help? Structure-aligned chunks with real heading paths beat contextualized fixed windows and a shuffled-heading placebo, though the effects are small. One 2026 preregistered ablation found this on Wikipedia and QASPER, and the row does not name the models. In the same study, naive two-stage hierarchical retrieval hurt.',
            claimId: 'context_retrieval-133',
            check: { statement: 'A shuffled-heading placebo did as well as real heading paths.', verdict: 'False' },
            badge: 'Heading paths, Wikipedia and QASPER, 2026',
        },
        {
            heading: 'Layout-aware chunking on tables against text',
            text: 'And what about tables and diagrams? Layout-aware chunking helps table-heavy documents far more than text-heavy ones, and every text-only method did poorly on engineering diagrams. Two 2026 studies found this, one on Turkish documents with two LLMs and 9,000 graded answers, and one on oil and gas enterprise documents. The row does not name the two LLMs.',
            claimId: 'context_retrieval-58',
            check: { statement: 'Every text-only method did well on engineering diagrams.', verdict: 'False' },
            badge: 'Tables and diagrams, two 2026 studies',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team indexes an engineering handbook with headed sections, many tables and some diagrams. The current chunker cuts the text into fixed-length character windows and drops the headings. A teammate says that the split hardly matters, so the chunker can stay as it is. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the fixed character windows, because a split that follows the structure does no better.',
                claimId: 'context_retrieval-36',
                feedback: 'The finding "Structure-preserving splits against fixed character windows" rules this out.',
            },
            {
                text: 'Pick any splitting heuristic, because none beat the others across embedding models.',
                claimId: 'context_retrieval-59',
                feedback: 'The finding "Sentence splitting with overlap against other heuristics" rules this out.',
            },
            {
                text: 'Put any heading text on each chunk, because a shuffled heading helps as much as the real path.',
                claimId: 'context_retrieval-133',
                feedback: 'The finding "Real heading paths against contextualized fixed windows" rules this out.',
            },
            {
                text: 'Run the same text-only chunker on the tables and diagrams, because layout does not change the result.',
                claimId: 'context_retrieval-58',
                feedback: 'The finding "Layout-aware chunking on tables against text" rules this out.',
            },
            {
                text: 'Split along the sections, keep the real heading path on each chunk, use a layout-aware chunker for the tables, and measure retrieval on your own documents.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-771. The next lesson, is-semantic-chunking-worth-it, is in QUIZ-772, so the conductor adds the seeLessonId.
    bossFight: {
        notCovered: 'This lesson does not cover whether semantic chunking is worth its extra cost.',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz771Lessons = [exports.noBestChunkSize, exports.chunkingMovesTheScore, exports.splitsThatFollowStructure];
// ---- QUIZ-772: lessons 19 to 21. Its batch replaces the empty array below. ----
exports.quiz772Lessons = [];
// ---- QUIZ-773: lessons 22 to 24. Its batch replaces the empty array below. ----
exports.quiz773Lessons = [];
// ---- QUIZ-774: lessons 25 to 27. Its batch replaces the empty array below. ----
exports.quiz774Lessons = [];
// ---- QUIZ-775: lessons 28 to 30. Its batch replaces the empty array below. ----
exports.quiz775Lessons = [];
// ---- QUIZ-776: lessons 31 and 32, Long Context & Placement, and lesson 33, Code & Repository Context. ----
exports.longContextOrRetrieval = {
    id: 'long-context-or-retrieval',
    area: 'context_retrieval',
    title: 'Long context or retrieval',
    claimIds: ['context_retrieval-23', 'context_retrieval-24', 'context_retrieval-25', 'context_retrieval-118', 'context_retrieval-47'],
    headings: {
        idea: 'A Window Big Enough for Everything',
        show: 'Which Side Came Out Ahead',
        apply: 'Choosing Long Context or Retrieval',
        close: 'Boss fight',
    },
    idea: 'Suppose that your new model takes a context window of 128K tokens, and a teammate asks why you still run a search step at all. Just paste everything in, the argument goes, and let the model sort it out. It sounds like the end of retrieval, the way every new phone sounds like the end of the camera. This lesson looks at long context against retrieval, at different window sizes, and on a task where all the extra context is relevant, in studies from 2023 to 2025.',
    show: {
        illustrative: false,
        alt: 'Sort four comparisons by which side did better. With enough resources, a long-context model beat retrieval on average for question answering, while retrieval cost far less, in 2024 comparisons on Gemini-1.5 and GPT-4. Neither long context nor retrieval won in general across 2023 to 2025 models: the choice depended on model size, long-context ability, context length, task type and the retrieved chunks. Retrieval improved the results at each window size tested, for Llama2-70B at 4K and 32K in 2023 and Llama3-70B-based models at 32K and 128K in 2024. For text-to-SQL, extra schema, examples and hints raised the accuracy of Gemini 1.5 Pro, with a latency cost, in one 2025 study.',
        // QUIZ-776. The lineup is the recap: one card for each finding, in the finding order.
        graphic: {
            kind: 'lineup',
            prompt: 'Which side did better in each comparison, in its study?',
            bins: ['The first one did better', 'The second one did better', 'Neither won in general'],
            cards: [
                { label: 'Retrieval, against long context with enough resources, on average for question answering, Gemini-1.5 and GPT-4, 2024', bin: 1, result: 'Long context did better on average, and retrieval cost far less.' },
                { label: 'Long context, against retrieval, across 2023 to 2025 models', bin: 2, result: 'Neither won in general: the choice depended on model size, long-context ability, context length, task type and the retrieved chunks.' },
                { label: 'Retrieval, against no retrieval, at 4K to 128K windows, Llama2-70B and Llama3-70B-based models', bin: 0, result: 'Retrieval improved the results at each window size tested, in 2023 and 2024.' },
                { label: 'Extra schema, examples and hints, against the prompt without them, for text-to-SQL on Gemini 1.5 Pro, 2025', bin: 0, result: 'The added context raised accuracy, with a latency cost, in one 2025 study.' },
            ],
        },
    },
    // QUIZ-776. From the reader's own case (long context or retrieval), to the general answer, to the window size, to a task where all the extra context is relevant.
    findings: [
        {
            heading: 'Long context against retrieval, on average, with enough resources',
            text: 'Which one answers better when the budget is no object? Given enough resources, a long-context model outperforms retrieval augmentation on average for question answering, while retrieval costs far less. Comparisons in 2024 on Gemini-1.5 and GPT-4 found this. The advantage was largest on Wikipedia-based questions, and retrieval did better on dialogue queries.',
            claimId: 'context_retrieval-23',
            check: { statement: 'With enough resources, a long-context model beat retrieval on average for question answering, in 2024 comparisons on Gemini-1.5 and GPT-4.', verdict: 'True' },
            badge: 'On average, Gemini-1.5 and GPT-4, 2024',
        },
        {
            heading: 'Long context against retrieval across models and tasks',
            text: 'So does long context win in general? Neither long context nor retrieval wins in general: the better choice depends on model size, long-context ability, context length, task type and the retrieved chunks. In 2023, a 4K model with retrieval matched a 16K model. In 2024, retrieval with many chunks beat direct long context on the same 70B models at 32K and 128K, and in 2025, 11 LLMs showed no single winner. The row does not name the models.',
            claimId: 'context_retrieval-24',
            check: { statement: 'Across 2023 to 2025 models, one of long context and retrieval won in general.', verdict: 'False' },
            badge: 'No general winner, 2023 to 2025 models',
            withMyth: true,
        },
        {
            heading: 'Retrieval against no retrieval at each window size',
            text: 'Does a bigger window make retrieval pointless? Retrieval improves a model\'s results regardless of its context window size. This held for Llama2-70B at 4K and 32K in 2023, and for Llama3-70B-based models at 32K and 128K in 2024. The windows tested ran from 4K to 128K tokens, on these 70B models.',
            claimId: 'context_retrieval-25',
            check: { statement: 'In 2024, at a 128K window, retrieval added nothing for the Llama3-70B-based models.', verdict: 'False' },
            badge: 'Window size, Llama2-70B and Llama3-70B-based, 2023-24',
        },
        {
            heading: 'Extra relevant context against less, for text-to-SQL',
            text: 'And what if all the extra context is relevant? For text-to-SQL, a long-context model did not get lost in extra schema, examples and hints, and the added context raised accuracy. One 2025 study found this on Gemini 1.5 Pro across several benchmarks, with a latency cost. It is a task where the extra context is all relevant, so read it as a result for that kind of task.',
            claimId: 'context_retrieval-118',
            check: { statement: 'In one 2025 study on text-to-SQL, Gemini 1.5 Pro got lost in the extra schema, examples and hints.', verdict: 'False' },
            badge: 'Text-to-SQL, Gemini 1.5 Pro, 2025',
        },
    ],
    myth: {
        claimId: 'context_retrieval-47',
        heading: 'The myth of the window that replaces search',
        text: 'The belief goes like this: long-context models make retrieval augmentation unnecessary. Put everything in the window, and the search step can go. We searched the research for this belief and found it contradicted. The belief is the stated motivation of several 2024 and 2025 comparisons, and none found long context winning in general.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team moved its documentation assistant to a model with a 128K window, and the same model also writes SQL from questions. One teammate wants to drop retrieval and paste the whole documentation into every call. Another wants to cut the schema, examples and hints from the SQL prompt, though all of them are relevant to the queries. What do you do?',
        hook: true,
        options: [
            {
                text: 'Rule out long context, because it never beats retrieval on question answering, whatever the resources.',
                claimId: 'context_retrieval-23',
                feedback: 'The finding "Long context against retrieval, on average, with enough resources" rules this out.',
            },
            {
                text: 'Paste the whole documentation into every call, because long context wins over retrieval in general.',
                claimId: 'context_retrieval-24',
                feedback: 'The finding "Long context against retrieval across models and tasks" rules this out.',
            },
            {
                text: 'Drop retrieval, because it stops improving the results once the window is large.',
                claimId: 'context_retrieval-25',
                feedback: 'The finding "Retrieval against no retrieval at each window size" rules this out.',
            },
            {
                text: 'Cut the schema, examples and hints, because the model gets lost in extra context even when all of it is relevant.',
                claimId: 'context_retrieval-118',
                feedback: 'The finding "Extra relevant context against less, for text-to-SQL" rules this out.',
            },
            {
                text: 'Compare retrieval and long context on your own questions and model, with their cost, and keep the relevant schema, examples and hints in the SQL prompt.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what a long context costs on each call.',
        seeLessonId: 'what-long-context-costs',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatLongContextCosts = {
    id: 'what-long-context-costs',
    area: 'context_retrieval',
    title: 'What long context costs',
    claimIds: ['context_retrieval-115', 'context_retrieval-114', 'context_retrieval-117'],
    headings: {
        idea: 'A Bill That Grows With the Context',
        show: 'What the Context Cost',
        apply: 'Paying for Context',
        close: 'Boss fight',
    },
    idea: 'Suppose that your assistant now sends the whole history with every call, because the window is large enough to hold it. The first bill looks fine. Then the conversations get longer, and the bill climbs like a taxi meter in traffic. This lesson looks at what a long context costs on each call, how routing cuts that cost, and what extra compute for retrieval buys, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Long-context inference cost more on every call as the context grew, even with prompt caching, while a retrieval store\'s read cost stayed roughly fixed, in a 2026 cost model with GPT-5-mini and a 2026 testbed. Routing each query to retrieval or to the full long context kept long-context quality at a much lower cost, in a 2024 study on Gemini-1.5 and GPT-4 and a 2026 cost model. More inference compute for retrieval, through more retrieved documents and more generation steps, gave near-linear gains when the budget was allocated well, in one 2024 study on long-context models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-776. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The full long context on every call', 'Costs more on every call as the context grows, even with prompt caching', 'A cost model with GPT-5-mini and a testbed, 2026'],
                ['Routing each query to retrieval or the full context', 'Keeps long-context quality at a much lower cost', 'Gemini-1.5 and GPT-4, 2024, and a 2026 cost model'],
                ['More inference compute for retrieval', 'Near-linear gains when the budget is allocated well', 'Long-context models, one 2024 study'],
            ],
            claimIds: ['context_retrieval-115', 'context_retrieval-114', 'context_retrieval-117'],
        },
    },
    // QUIZ-776. From the reader's own case (the full context on each call), to a cheaper route, to where extra compute pays.
    findings: [
        {
            heading: 'A long context on each call against a retrieval store',
            text: 'Does prompt caching keep a long context cheap? Long-context inference costs more on every call as the context grows, even with prompt caching, while a retrieval store\'s read cost stays roughly fixed. A 2026 cost model with GPT-5-mini found that retrieval-based memory became cheaper after about ten turns at 100K tokens. In a 2026 testbed, a retrieval baseline matched the top accuracy cluster at 8.4 times lower total cost, and the row does not name the models of the testbed.',
            claimId: 'context_retrieval-115',
            check: { statement: 'In two 2026 studies, with prompt caching, the cost of each long-context call stopped growing with the context.', verdict: 'False' },
            badge: 'Cost per call, two 2026 studies',
        },
        {
            heading: 'Routing each query against the full context every time',
            text: 'Do you have to pick one side for every query? Routing each query either to retrieval or to the full long context keeps long-context quality at a much lower cost. In a 2024 study on Gemini-1.5 and GPT-4, the model\'s own judgment did the routing. A 2026 cost model on HotpotQA found distinct regimes and about 25 percent fewer tokens at comparable quality, and the row does not name its model.',
            claimId: 'context_retrieval-114',
            check: { statement: 'In 2024 and 2026 studies, routing queries to retrieval or the full context kept long-context quality at much lower cost.', verdict: 'True' },
            badge: 'Routing queries, 2024 and 2026 studies',
        },
        {
            heading: 'More compute for retrieval against standard retrieval',
            text: 'And what if you spend more compute on retrieval instead? Scaling inference compute for retrieval, through more retrieved documents and more generation steps, gives near-linear gains when the budget is allocated well. One 2024 study on long-context models found gains of up to 58.9 percent over standard retrieval at the optimal allocation, and the row does not name the models. The row states the gain for a budget that is allocated well, not for any extra compute.',
            claimId: 'context_retrieval-117',
            check: { statement: 'In one 2024 study, more retrieved documents and generation steps gave no gain, however the budget was allocated.', verdict: 'False' },
            badge: 'Retrieval compute, long-context models, 2024',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your assistant answers questions over a long product history. Last quarter the team dropped retrieval, and now it sends the full history on every call, with prompt caching on. The bill has gone up every month since. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The price sheet', text: 'The price per token has not changed since last quarter.' },
            { label: 'The cache report', text: 'Prompt caching is on, and most calls hit the cache.' },
            { label: 'The question log', text: 'The number of questions each month stayed flat.' },
            { label: 'The context log', text: 'The history sent on each call grew every month.' },
            {
                label: 'The cost studies', claimId: 'context_retrieval-115',
                text: 'Long-context inference costs more on every call as the context grows, even with prompt caching, while a retrieval store\'s read cost stays roughly fixed.',
            },
            {
                label: 'The routing studies', claimId: 'context_retrieval-114',
                text: 'Routing each query either to retrieval or to the full long context keeps long-context quality at a much lower cost.',
            },
        ],
        suspects: ['A rise in the price per token', 'Prompt caching that is switched off', 'More questions each month', 'The full context that grows on every call'],
        culprit: 3,
        solution: 'The full context that grows on every call. The price sheet rules out a price rise, the cache report rules out caching that is off, and the question log rules out more traffic. The context log and the cost studies show that each call costs more as the context grows, even with prompt caching, and the routing studies show that routing keeps long-context quality at a much lower cost.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your assistant sends the full history on every call, and the bill grows each month as the history grows. One teammate wants to keep it that way and turn on prompt caching. Another says that any extra compute spent on retrieval is wasted. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the full context and turn on prompt caching, so that the cost of each call stops growing.',
                claimId: 'context_retrieval-115',
                feedback: 'The finding "A long context on each call against a retrieval store" rules this out.',
            },
            {
                text: 'Send the full context with every query, because routing some queries to retrieval loses long-context quality.',
                claimId: 'context_retrieval-114',
                feedback: 'The finding "Routing each query against the full context every time" rules this out.',
            },
            {
                text: 'Spend no more compute on retrieval, because more retrieved documents and generation steps give no gain, however the budget is split.',
                claimId: 'context_retrieval-117',
                feedback: 'The finding "More compute for retrieval against standard retrieval" rules this out.',
            },
            {
                text: 'Route each query to retrieval or the full context, track the cost per call as the history grows, and test how to split any extra retrieval compute.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what an agent keeps in its memory.',
        seeLessonId: 'what-agent-memory-keeps',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.contextFromTheRestOfTheRepository = {
    id: 'context-from-the-rest-of-the-repository',
    area: 'context_retrieval',
    title: 'Context from the rest of the repository',
    claimIds: ['context_retrieval-38', 'context_retrieval-103', 'context_retrieval-104', 'context_retrieval-90'],
    headings: {
        idea: 'One Open File',
        show: 'What Repository Context Added',
        apply: 'Giving a Code Model Its Context',
        close: 'Boss fight',
    },
    idea: 'Suppose that your code assistant sees only the file that you have open. It writes a call to a helper with the wrong name, because the real helper lives two folders away, like a new hire who has read one page of the wiki. How much does context from the rest of the repository help, and what checks catch the rest? This lesson looks at cross-file context for completion and bug repair, and at checks against the repository, in studies from 2022 to 2024.',
    show: {
        illustrative: false,
        alt: 'Retrieved cross-file context from the repository substantially improved code completion over the current file alone, for 2022 and 2023 code models including CodeGen and StarCoder. A small code model trained to use repository context can outperform a far larger model that lacks it, in two 2023 studies, against CodeGen-16B and text-davinci-003. Repository-level bugs were much harder to fix from the buggy function alone, and precise repository context raised repair by up to 160 percent, in one 2024 study on 124 bugs. Checking generated code against the repository with static analysis or compiler feedback fixed many project-context errors, in a 2023 study with a 1.1B model and a 2024 study with GPT-3.5-Turbo and Code Llama.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-776. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Cross-file context against the current file alone', 'Substantially better code completion', '2022 and 2023 code models, including CodeGen and StarCoder'],
                ['A small model trained with repository context', 'Can outperform a far larger model that lacks it', 'Two 2023 studies, against CodeGen-16B and text-davinci-003'],
                ['Precise repository context for repository-level bugs', 'Raised repair by up to 160 percent', 'One 2024 study, 124 bugs'],
                ['Static analysis or compiler feedback against the repository', 'Fixes many project-context errors', 'A 1.1B model, 2023, and GPT-3.5-Turbo and Code Llama, 2024'],
            ],
            claimIds: ['context_retrieval-38', 'context_retrieval-103', 'context_retrieval-104', 'context_retrieval-90'],
        },
    },
    // QUIZ-776. From the reader's own case (one open file), to model size, to bug repair, to a check after the code is written.
    findings: [
        {
            heading: 'Cross-file context against the current file alone',
            text: 'Does a model need more than the file that you are editing? Adding retrieved cross-file context from the repository substantially improves code completion over the current file alone. This held for 2022 and 2023 code models, including CodeGen and StarCoder. The gains were over 10 percent on one benchmark and 33.94 percent relative exact match on another.',
            claimId: 'context_retrieval-38',
            check: { statement: 'For 2022 and 2023 code models, retrieved cross-file context substantially improved code completion over the current file alone.', verdict: 'True' },
            badge: 'Cross-file context, 2022 and 2023 code models',
        },
        {
            heading: 'A small model with repository context against a far larger one',
            text: 'Can a small model with repository context beat a large one without it? A small code model trained to use repository context can outperform a far larger model that lacks it. In a 2023 study, a model trained with repository context beat the 73 times larger CodeGen-16B on single-line completion, and the row does not name the smaller model. In another 2023 study, a 1.1B model with static-analysis guidance beat text-davinci-003 on compilation.',
            claimId: 'context_retrieval-103',
            check: { statement: 'In a 2023 study, a model trained with repository context beat the 73 times larger CodeGen-16B on single-line completion.', verdict: 'True' },
            badge: 'Small model with repository context, 2023',
        },
        {
            heading: 'Repository-level bugs from the function alone against precise context',
            text: 'What about a bug whose cause sits elsewhere in the repository? Repository-level bugs are much harder to fix from the buggy function alone, and precise repository context raised repair by up to 160 percent. One 2024 study found this on 124 repository-level bugs. GPT-3.5 repaired 22.58 percent from function context, and three mainstream LLMs, which the row does not name, gained with precise context extraction.',
            claimId: 'context_retrieval-104',
            check: { statement: 'In one 2024 study, repository-level bugs were as easy to fix from the function alone as with precise context.', verdict: 'False' },
            badge: 'Repository-level bugs, one 2024 study',
        },
        {
            heading: 'Generated code checked against the repository',
            text: 'And what can you do after the model writes the code? Checking generated code against the repository with static analysis or compiler feedback fixes many project-context errors. In a 2023 study, a 1.1B model guided this way beat text-davinci-003 on compilation in Java. In a 2024 study, compiler feedback improved GPT-3.5-Turbo and Code Llama by over 80 percent on context-dependent Python.',
            claimId: 'context_retrieval-90',
            check: { statement: 'In a 2024 study, compiler feedback improved GPT-3.5-Turbo and Code Llama on context-dependent Python.', verdict: 'True' },
            badge: 'Static analysis and compiler feedback, 2023 and 2024',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'For repository-level bugs, precise repository context raised repair by up to how many percent?',
                min: 0, max: 300, low: 160, high: 160, unit: 'percent', claimId: 'context_retrieval-104',
                reveal: 'Up to 160 percent, in one 2024 study on 124 repository-level bugs.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your code assistant sends only the open file to the model, and it keeps calling project helpers by the wrong names. One teammate wants to pay for a far larger model. Another says that a bug can be fixed from its function alone, and a third wants to ship the generated code with no compile check. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep sending only the open file, because context from other files does not change completion.',
                claimId: 'context_retrieval-38',
                feedback: 'The finding "Cross-file context against the current file alone" rules this out.',
            },
            {
                text: 'Pay for the far larger model, because a small model with repository context cannot beat it.',
                claimId: 'context_retrieval-103',
                feedback: 'The finding "A small model with repository context against a far larger one" rules this out.',
            },
            {
                text: 'Fix repository-level bugs from the buggy function alone, because more context adds little to repair.',
                claimId: 'context_retrieval-104',
                feedback: 'The finding "Repository-level bugs from the function alone against precise context" rules this out.',
            },
            {
                text: 'Ship the generated code with no compiler or static-analysis check, because such checks fix few project-context errors.',
                claimId: 'context_retrieval-90',
                feedback: 'The finding "Generated code checked against the repository" rules this out.',
            },
            {
                text: 'Retrieve context from the rest of the repository for completion and repair, and check the generated code with the compiler or static analysis.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-776. The next lesson, the-whole-repository-is-too-much, is in QUIZ-777, so the conductor adds the seeLessonId.
    bossFight: {
        notCovered: 'This lesson does not cover what happens when the whole repository goes into the context.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz776Lessons = [exports.longContextOrRetrieval, exports.whatLongContextCosts, exports.contextFromTheRestOfTheRepository];
// ---- QUIZ-777: lessons 34 and 35. Its batch replaces the empty array below. ----
exports.quiz777Lessons = [];
// ---- QUIZ-778: lessons 36 and 37. Its batch replaces the empty array below. ----
exports.quiz778Lessons = [];
