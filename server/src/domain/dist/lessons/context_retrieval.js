"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz778Lessons = exports.quiz777Lessons = exports.quiz776Lessons = exports.quiz775Lessons = exports.quiz774Lessons = exports.quiz773Lessons = exports.compressingWhatYouRetrieved = exports.fewerTokensBetterAnswers = exports.nearMissesHurtMost = exports.quiz772Lessons = exports.quiz771Lessons = exports.splitsThatFollowStructure = exports.chunkingMovesTheScore = exports.noBestChunkSize = exports.quiz770Lessons = exports.quiz769Lessons = exports.quiz768Lessons = exports.quiz767Lessons = exports.quiz766Lessons = exports.whenRetrievalMakesItWorse = exports.fewerMadeUpAnswersNotNone = exports.whatRetrievalBuys = void 0;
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
// ---- QUIZ-773: lessons 22 to 24, Context Selection. ----
exports.nearMissesHurtMost = {
    id: 'near-misses-hurt-most',
    area: 'context_retrieval',
    title: 'Near misses hurt more',
    claimIds: ['context_retrieval-80', 'context_retrieval-10', 'context_retrieval-78'],
    headings: {
        idea: 'Ten Passages That All Look on Topic',
        show: 'What the Top Ranks Held',
        apply: 'Picking the Passages',
        close: 'Boss fight',
    },
    idea: 'Suppose that your retriever returns the ten passages that score highest on similarity, and the model reads all ten. Each passage looks on topic, so the context feels safe, like a pile of manuals with the right words on the cover. But how often is a passage in the top ranks a trap, and which passages do the most harm? This lesson looks at distracting passages in the top ranks, at near misses against unrelated text, and at when a step that picks the passages pays, in studies from 2024 and 2025.',
    show: {
        illustrative: false,
        alt: 'Retrieval pipelines routinely put highly distracting passages in the top ranks: over 60 percent of queries had at least one in the top 10. The row\'s evidence is a 2025 study on three benchmarks with current retrievers, and a 2025 expert evaluation on GPT-4o. Passages that score high on similarity but do not contain the answer hurt accuracy more than unrelated passages, for 2024 open models. A passage-selection step mattered most for weaker generators and ambiguous tasks, and added little for a strong generator on a clear task, in one 2024 controlled study.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-773. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Distracting passages in the top ten', 'Over 60 percent of queries had at least one in the top 10', 'The row, from a 2025 study with current retrievers and a 2025 GPT-4o evaluation'],
                ['Near misses against unrelated passages', 'Near misses hurt accuracy more than unrelated passages', '2024 open models'],
                ['A selection step for a weak generator against a strong one', 'Mattered most for weaker generators and ambiguous tasks, little for a strong generator on a clear task', 'Generators that the row does not name, 2024'],
            ],
            claimIds: ['context_retrieval-80', 'context_retrieval-10', 'context_retrieval-78'],
        },
    },
    // QUIZ-773. From the reader's own case (the top ranks), to which passages hurt, to when a selection step pays.
    findings: [
        {
            heading: 'Distracting passages in the top ten',
            text: 'How often does a distracting passage reach the top ranks? Retrieval pipelines routinely put highly distracting passages in the top ranks: over 60 percent of queries had at least one in the top 10. The evidence is a 2025 study on three benchmarks with current retrievers, and a 2025 expert evaluation on GPT-4o. The row does not name the retrievers or the models of the first study, and in the second, only 22 percent of the top-16 passages were relevant.',
            claimId: 'context_retrieval-80',
            check: { statement: 'Over 60 percent of queries had at least one highly distracting passage in the top 10.', verdict: 'True' },
            badge: 'Top ranks, two 2025 studies',
        },
        {
            heading: 'Near misses against unrelated passages',
            text: 'Which passages do the most harm? Retrieved passages that score high on similarity but do not contain the answer hurt accuracy more than unrelated passages do. In one study of 2024 open models, adding random documents raised accuracy by up to 35 percent, while semantically related distractors misled every model tested. The row does not name the models.',
            claimId: 'context_retrieval-10',
            check: { statement: 'Unrelated passages hurt accuracy more than passages that score high on similarity but lack the answer.', verdict: 'False' },
            badge: 'Near misses, 2024 open models',
        },
        {
            heading: 'A selection step for a weak generator against a strong one',
            text: 'So when does a step that picks the passages pay? A passage-selection step matters most for weaker generators and ambiguous tasks, and adds little for a strong generator on a clear task, where recall decides the outcome. One 2024 controlled study found this by mixing gold and distractor knowledge across generators, and the row does not name the generators.',
            claimId: 'context_retrieval-78',
            check: { statement: 'A passage-selection step added the most for a strong generator on a clear task.', verdict: 'False' },
            badge: 'Selection step, several generators, 2024',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Retrieval pipelines put highly distracting passages in the top ranks. Over what share of queries had at least one in the top 10?',
                min: 0, max: 100, low: 60, high: 60, unit: 'percent', claimId: 'context_retrieval-80',
                reveal: 'Over 60 percent of queries had at least one in the top 10.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your assistant takes the ten passages that score highest on similarity and sends them all to a small open model. Many questions from your users are vague. A teammate says that the top ten are safe because they all look on topic, and that a step that picks among them is wasted work. What do you do?',
        hook: true,
        options: [
            {
                text: 'Send the top ten as they are, because a retriever rarely ranks a distracting passage that high.',
                claimId: 'context_retrieval-80',
                feedback: 'The finding "Distracting passages in the top ten" rules this out.',
            },
            {
                text: 'Treat a passage that scores high on similarity as safe, because only unrelated passages hurt accuracy.',
                claimId: 'context_retrieval-10',
                feedback: 'The finding "Near misses against unrelated passages" rules this out.',
            },
            {
                text: 'Skip a passage-selection step, because it adds little for any generator on any task.',
                claimId: 'context_retrieval-78',
                feedback: 'The finding "A selection step for a weak generator against a strong one" rules this out.',
            },
            {
                text: 'Add a passage-selection step in front of the small model, and test it on your vague questions against no selection.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a context cut to fewer tokens moves accuracy.',
        seeLessonId: 'fewer-tokens-better-answers',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.fewerTokensBetterAnswers = {
    id: 'fewer-tokens-better-answers',
    area: 'context_retrieval',
    title: 'Fewer tokens can mean better answers',
    claimIds: ['context_retrieval-77', 'context_retrieval-22', 'context_retrieval-26', 'context_retrieval-109'],
    headings: {
        idea: 'A Better Score and More Context',
        show: 'What Less Context Did',
        apply: 'Trimming the Context',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team tunes the retriever until its relevance score looks great, then sends every passage that it finds to the model. A better score and more context sound like more of a good thing, the way a longer meeting sounds like more decisions. But does a better retrieval score give a better answer, and can less context do better? This lesson looks at relevance scores, at contexts cut to fewer tokens and at simple pipelines, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Sort three results by how the leaner side did. In one 2026 study, relevance scores such as nDCG correlated weakly with end-to-end answer quality, and a generator-aligned pruning step gained 12 to 20 percent relative F1 with 76 to 79 percent fewer input tokens. Selecting or compressing the context to fewer tokens can raise accuracy as well as cutting cost: up to 21.4 percent better with about four times fewer tokens on GPT-3.5-Turbo in 2023. A simple retrieve-then-read pipeline that keeps passages in document order matched or beat more elaborate multi-stage pipelines under matched token budgets, in 2024 and 2025 comparisons on long-context QA benchmarks.',
        // QUIZ-773. The lineup is the recap: one card for each finding, in the finding order.
        graphic: {
            kind: 'lineup',
            prompt: 'Each card sets a leaner context or pipeline against a larger or more elaborate one. Where does each result fall, in its study?',
            bins: ['The leaner side did better', 'The leaner side matched or beat it'],
            cards: [
                { label: 'A generator-aligned pruning step, against a baseline that the row does not name, 2026', bin: 0, result: 'It gained 12 to 20 percent relative F1 with 76 to 79 percent fewer input tokens, and the row does not name the models.' },
                { label: 'Selected or compressed context, against a context with more tokens, 2023 and 2024', bin: 0, result: 'Up to 21.4 percent better with about four times fewer tokens on GPT-3.5-Turbo in 2023. In 2024, order-preserving retrieval beat full long context with far fewer tokens, and the row does not name its model.' },
                { label: 'A simple retrieve-then-read pipeline, against multi-stage pipelines, 2024 and 2025', bin: 1, result: 'It matched or beat them under matched token budgets, on long-context QA benchmarks.' },
            ],
        },
    },
    // QUIZ-773. From the reader's own case (the retrieval score), to fewer tokens, to a simpler pipeline.
    findings: [
        {
            heading: 'Relevance scores against answer quality',
            text: 'Does a better retrieval score mean a better answer? Retrieval relevance scores such as nDCG correlate weakly with end-to-end answer quality, and the correlation can turn negative when many passages are injected. One 2026 study found this over five open-domain QA benchmarks with several retrievers and generators, and the row does not name them. In the same study, a generator-aligned pruning step gained 12 to 20 percent relative F1 with 76 to 79 percent fewer input tokens.',
            claimId: 'context_retrieval-77',
            check: { statement: 'In one 2026 study, nDCG correlated strongly with end-to-end answer quality.', verdict: 'False' },
            badge: 'Relevance scores, one 2026 study',
            withMyth: true,
        },
        {
            heading: 'Selected or compressed context against the full context',
            text: 'So can you send fewer tokens and lose nothing? Selecting or compressing the context to fewer tokens can raise accuracy as well as cutting cost. On GPT-3.5-Turbo in 2023, the result was up to 21.4 percent better with about four times fewer tokens. Order-preserving retrieval in 2024 beat full long context with far fewer tokens, and the row does not name its model.',
            claimId: 'context_retrieval-22',
            check: { statement: 'Selecting or compressing the context to fewer tokens can raise accuracy as well as cutting cost.', verdict: 'True' },
            badge: 'Fewer tokens, 2023 and 2024',
        },
        {
            heading: 'A simple pipeline against a multi-stage one',
            text: 'Do you need an elaborate pipeline to get there? A simple retrieve-then-read pipeline that keeps passages in document order matches or beats more elaborate multi-stage pipelines. The evidence is 2024 and 2025 comparisons under matched token budgets, on long-context QA benchmarks, and the row does not name the models. The result holds under matched token budgets, so it does not say how the pipelines compare when one of them gets more tokens.',
            claimId: 'context_retrieval-26',
            check: { statement: 'Under matched token budgets, a simple retrieve-then-read pipeline fell behind multi-stage pipelines.', verdict: 'False' },
            badge: 'Simple pipelines, 2024 and 2025',
        },
    ],
    myth: {
        claimId: 'context_retrieval-109',
        heading: 'The myth of the better score',
        text: 'The belief goes like this: a higher retrieval relevance score means a better final answer. We searched the research for this belief and found it contradicted. Relevance metrics correlated weakly, and sometimes negatively, with answer quality, and judged retrievability fell to chance.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team picked its retriever because it had the best nDCG, and it sends all 40 passages that it finds to the model. A teammate now wants a multi-stage pipeline with extra ranking steps, on the same token budget. Another says that any cut to the context costs accuracy. What do you do?',
        hook: true,
        options: [
            {
                text: 'Judge the system by the nDCG of its retriever, because a higher relevance score means a better answer.',
                claimId: 'context_retrieval-77',
                feedback: 'The finding "Relevance scores against answer quality" rules this out.',
            },
            {
                text: 'Send all 40 passages, because fewer tokens can only cost accuracy.',
                claimId: 'context_retrieval-22',
                feedback: 'The finding "Selected or compressed context against the full context" rules this out.',
            },
            {
                text: 'Build the multi-stage pipeline, because a simple retrieve-then-read pipeline cannot match it on the same token budget.',
                claimId: 'context_retrieval-26',
                feedback: 'The finding "A simple pipeline against a multi-stage one" rules this out.',
            },
            {
                text: 'Measure answer quality end to end, and try a simple retrieve-then-read pipeline that sends fewer passages in document order.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how each way of compressing retrieved text compares.',
        seeLessonId: 'compressing-what-you-retrieved',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.compressingWhatYouRetrieved = {
    id: 'compressing-what-you-retrieved',
    area: 'context_retrieval',
    title: 'Compressing what you retrieved',
    claimIds: ['context_retrieval-79', 'context_retrieval-81', 'context_retrieval-82', 'context_retrieval-83'],
    headings: {
        idea: 'Too Much Text for the Budget',
        show: 'What Compression Kept',
        apply: 'Compressing the Context',
        close: 'Boss fight',
    },
    idea: 'Suppose that your retrieved passages are too long for the budget, so you plan to squeeze them before the model reads them. You can summarize them, keep only some sentences or prune tokens, much as you trim a long email thread before you forward it. Which way keeps the answer, and does the squeeze save you time at all? This lesson looks at what compression keeps, which method wins, when it saves time and what happens outside English, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'When retrieved text was summarized, filtered or reworded, accuracy depended on whether the answer-bearing content survived, not on the wording, structure or length, in a 2026 comparison across four generators, and a 2025 study found that some compressors drop key details. Extractive compression often beat abstractive summaries and token pruning, and allowed up to 10 times compression with little accuracy loss, in one 2024 standardized comparison on long-context tasks with open models, with marginal gains on summarization tasks. Compression saved end-to-end time only when prompt length, compression ratio and hardware were matched, in one 2026 study over several open LLMs and three GPU classes. Compressors trained on English supervision stripped the useful content out of non-English contexts at keep rates where English text survived, in one 2026 audit of eleven target models from ten vendors.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-773. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The wording against the answer-bearing content', 'Accuracy depended on whether the answer-bearing content survived', 'Four generators, 2026, and a 2025 study'],
                ['Extractive compression against summaries and token pruning', 'Often better, up to 10 times compression at little accuracy loss, marginal gains on summarization', 'Open models on long-context tasks, 2024'],
                ['Compression time against the time it saves', 'Saved end-to-end time only when prompt length, compression ratio and hardware were matched', 'Several open LLMs, three GPU classes, 2026'],
                ['English-trained compressors on other languages', 'Stripped the useful content at keep rates where English text survived', 'Eleven target models from ten vendors, 2026'],
            ],
            claimIds: ['context_retrieval-79', 'context_retrieval-81', 'context_retrieval-82', 'context_retrieval-83'],
        },
    },
    // QUIZ-773. From the reader's own case (what to keep), to the method, to the time it saves, to the limit outside English.
    findings: [
        {
            heading: 'The wording of compressed text against its answer-bearing content',
            text: 'What decides whether a compressed context still works? When retrieved text is summarized, filtered or reworded, accuracy depends on whether the answer-bearing content survives, not on the wording, structure or length. A 2026 comparison of fourteen representations across four generators found this, and the row does not name the generators. A 2025 study found that some compressors drop key details.',
            claimId: 'context_retrieval-79',
            check: { statement: 'After compression, accuracy depended on whether the answer-bearing content survived, not on the wording.', verdict: 'True' },
            badge: 'Compressed text, 2025 and 2026 studies',
        },
        {
            heading: 'Extractive compression against summaries and token pruning',
            text: 'Which way of compressing keeps the most? Extractive compression, which keeps whole relevant sentences, often beats abstractive summaries and token pruning, and allowed up to 10 times compression with little accuracy loss. One 2024 standardized comparison found this on long-context tasks with open models, and the row does not name the models. On summarization tasks, the gains were marginal.',
            claimId: 'context_retrieval-81',
            check: { statement: 'Abstractive summaries often beat extractive compression, which keeps whole relevant sentences.', verdict: 'False' },
            badge: 'Extractive compression, open models, 2024',
        },
        {
            heading: 'Compression time against the time it saves',
            text: 'Does a shorter context always give a faster answer? Compressing the context saves end-to-end time only when prompt length, compression ratio and hardware are matched, and outside that window the compression step cancels the gain. One 2026 study ran 30,000 queries over several open LLMs and three GPU classes, and the row does not name the LLMs. The speed-up from LLMLingua reached up to 18 percent.',
            claimId: 'context_retrieval-82',
            check: { statement: 'Compressing the context saved end-to-end time on any hardware and at any compression ratio.', verdict: 'False' },
            badge: 'End-to-end time, open LLMs, 2026',
        },
        {
            heading: 'English-trained compressors against other languages',
            text: 'And what if your documents are not in English? Compressors trained on English supervision strip the useful content out of non-English contexts at keep rates where English text survives. One 2026 audit found this across ten languages, eleven target models from ten vendors and over 250,000 calls, and the row does not name the models. So a keep rate that leaves English text intact can still strip the useful content from text in another language.',
            claimId: 'context_retrieval-83',
            check: { statement: 'At keep rates where English text survived, English-trained compressors also kept non-English content.', verdict: 'False' },
            badge: 'Non-English text, eleven models, 2026',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Extractive compression keeps whole relevant sentences. Up to how many times compression did it allow with little accuracy loss?',
                min: 1, max: 50, low: 10, high: 10, unit: 'times', claimId: 'context_retrieval-81',
                reveal: 'Up to 10 times compression with little accuracy loss, on long-context tasks with open models in one 2024 comparison.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your support assistant answers in English, German and Japanese from long retrieved passages. A teammate wants to rewrite each passage as a short summary with a compressor trained on English data, at one keep rate for all three languages. The teammate says that the shorter text will always make the answers faster, and that a summary that reads well is a summary that works. What do you do?',
        hook: true,
        options: [
            {
                text: 'Judge the compressed text by how well it reads, because the wording decides the accuracy.',
                claimId: 'context_retrieval-79',
                feedback: 'The finding "The wording of compressed text against its answer-bearing content" rules this out.',
            },
            {
                text: 'Summarize each passage, because abstractive summaries keep more than whole extracted sentences.',
                claimId: 'context_retrieval-81',
                feedback: 'The finding "Extractive compression against summaries and token pruning" rules this out.',
            },
            {
                text: 'Expect the compression step to save time on any hardware and at any compression ratio.',
                claimId: 'context_retrieval-82',
                feedback: 'The finding "Compression time against the time it saves" rules this out.',
            },
            {
                text: 'Use the English-trained compressor at the same keep rate for every language.',
                claimId: 'context_retrieval-83',
                feedback: 'The finding "English-trained compressors against other languages" rules this out.',
            },
            {
                text: 'Keep whole relevant sentences, check that the answers survive in each language, and time the whole pipeline on your own hardware.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-773. The next lesson, duplicates-and-diversity, is in QUIZ-774, so the conductor adds the seeLessonId.
    bossFight: {
        notCovered: 'This lesson does not cover duplicate passages in the retrieved context.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz773Lessons = [exports.nearMissesHurtMost, exports.fewerTokensBetterAnswers, exports.compressingWhatYouRetrieved];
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
