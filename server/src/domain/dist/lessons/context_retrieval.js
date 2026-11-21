"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz778Lessons = exports.quiz777Lessons = exports.quiz776Lessons = exports.quiz775Lessons = exports.quiz774Lessons = exports.lostInTheMiddle = exports.retrieveLessAttachLess = exports.duplicatesAndDiversity = exports.quiz773Lessons = exports.quiz772Lessons = exports.quiz771Lessons = exports.splitsThatFollowStructure = exports.chunkingMovesTheScore = exports.noBestChunkSize = exports.quiz770Lessons = exports.quiz769Lessons = exports.quiz768Lessons = exports.quiz767Lessons = exports.quiz766Lessons = exports.whenRetrievalMakesItWorse = exports.fewerMadeUpAnswersNotNone = exports.whatRetrievalBuys = void 0;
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
// ---- QUIZ-774: lessons 25 and 26, Context Selection, and lesson 27, Long Context & Placement. ----
exports.duplicatesAndDiversity = {
    id: 'duplicates-and-diversity',
    area: 'context_retrieval',
    title: 'Duplicates and diversity',
    claimIds: ['context_retrieval-125', 'context_retrieval-127', 'context_retrieval-126'],
    headings: {
        idea: 'Three Copies of the Same Page',
        show: 'What the Duplicates Did',
        apply: 'Handling Duplicates',
        close: 'Boss fight',
    },
    idea: 'Suppose that your retriever returns the top passages for a question, and three of them are the same help page, copied across three wikis. It feels like the model gets the point three times, the way a teacher repeats the key fact before a test. Do duplicates help an answer, and when does a more varied set help instead? This lesson looks at duplicate, paraphrased and diverse retrieved documents, and at removing duplicates, in studies from 2026.',
    show: {
        illustrative: false,
        alt: 'Duplicate or paraphrased retrieved documents did not improve answers, while documents of diverse genres improved correctness by 17 to 47 percent, in one 2026 controlled study on a fictional QA set that the generator cannot answer from memory. Removing exact duplicate chunks cut a quarter of enterprise-style context with no measurable quality loss, but almost nothing on clean academic corpora, in one 2026 study across Gemini 2.5 Flash, Claude Sonnet 4.6, Llama 3.3 70B and GPT-5.1. Diversifying the retrieved set helped only when the candidate pool was redundant and the question needed several pieces of evidence, and it harmed answers on clean pools, in two 2026 studies, and the row does not name the models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-774. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Duplicate or paraphrased documents, against documents of diverse genres', 'Duplicates did not improve answers, and diverse genres improved correctness by 17 to 47 percent', 'One 2026 study on a fictional QA set, generator not named'],
                ['Exact duplicate chunks removed', 'A quarter of enterprise-style context cut with no measurable quality loss, almost nothing on clean academic corpora', 'Gemini 2.5 Flash, Claude Sonnet 4.6, Llama 3.3 70B and GPT-5.1, 2026'],
                ['A diversified retrieved set', 'Helped only on a redundant pool with a question that needs several pieces of evidence, and harmed answers on clean pools', 'Two 2026 studies, models not named'],
            ],
            claimIds: ['context_retrieval-125', 'context_retrieval-127', 'context_retrieval-126'],
        },
    },
    // QUIZ-774. From the reader's own case (the copies), to the smallest fix (remove exact copies), to the limit of a varied set.
    findings: [
        {
            heading: 'Duplicate documents against documents of diverse genres',
            text: 'Does it help when the retriever returns the same document more than once? Duplicate or paraphrased retrieved documents do not improve answers, while documents of diverse genres improved correctness by 17 to 47 percent. One 2026 controlled study found this on a fictional QA set that the generator cannot answer from memory. The row does not name the generator.',
            claimId: 'context_retrieval-125',
            check: { statement: 'Paraphrased copies of a retrieved document improved the answers.', verdict: 'False' },
            badge: 'Fictional QA set, one 2026 study',
        },
        {
            heading: 'Exact duplicates removed from enterprise and academic corpora',
            text: 'What does it cost to remove the exact copies? Removing exact duplicate chunks cut a quarter of enterprise-style context with no measurable quality loss, but almost nothing on clean academic corpora. One 2026 study found this across Gemini 2.5 Flash, Claude Sonnet 4.6, Llama 3.3 70B and GPT-5.1. The cut was 24.03 percent on enterprise patterns against 0.16 percent on BEIR.',
            claimId: 'context_retrieval-127',
            check: { statement: 'Removing exact duplicate chunks cut a quarter of the context on clean academic corpora.', verdict: 'False' },
            badge: 'Exact duplicates, four models, 2026',
        },
        {
            heading: 'A diversified retrieved set on redundant and clean pools',
            text: 'So should you always ask the retriever for a more varied set? Diversifying the retrieved set helps only when the candidate pool is redundant and the question needs several pieces of evidence, and it harms answers on clean pools. Two 2026 studies found this, one with controlled near-duplicate injection across datasets and encoders, and one with 4 to 10 percent F1 gains on reasoning-heavy QA. The row names neither the encoders nor the generators.',
            claimId: 'context_retrieval-126',
            check: { statement: 'Diversifying the retrieved set harmed answers on clean pools.', verdict: 'True' },
            badge: 'Redundant and clean pools, two 2026 studies',
            aside: {
                heading: 'Genres or near duplicates?',
                text: 'The first finding varies the genre of the documents, and one study behind this row varies how alike the retrieved passages are. The two rows measure different setups, so read each result with its own study.',
            },
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'In one 2026 controlled study, by how much did documents of diverse genres improve correctness?',
                min: 0, max: 100, low: 17, high: 47, unit: 'percent', claimId: 'context_retrieval-125',
                reveal: '17 to 47 percent, in one 2026 controlled study on a fictional QA set.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your assistant searches three internal wikis that copy many of the same pages, and its questions often need facts from several pages. The top passages often hold the same page two or three times. One teammate says that the copies reinforce the answer, and another wants to force a varied set on every corpus, the clean product manual included. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the copies, because a duplicate or paraphrased document makes the answer better.',
                claimId: 'context_retrieval-125',
                feedback: 'The finding "Duplicate documents against documents of diverse genres" rules this out.',
            },
            {
                text: 'Leave the exact duplicates in, because removing them costs answer quality.',
                claimId: 'context_retrieval-127',
                feedback: 'The finding "Exact duplicates removed from enterprise and academic corpora" rules this out.',
            },
            {
                text: 'Force a varied retrieved set on every corpus, the clean product manual included.',
                claimId: 'context_retrieval-126',
                feedback: 'The finding "A diversified retrieved set on redundant and clean pools" rules this out.',
            },
            {
                text: 'Remove the exact duplicates, diversify the set only on the redundant wikis, and measure the answers on your own questions.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover when to skip retrieval or leave knowledge out of the corpus.',
        seeLessonId: 'retrieve-less-attach-less',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.retrieveLessAttachLess = {
    id: 'retrieve-less-attach-less',
    area: 'context_retrieval',
    title: 'Retrieve less, attach less',
    claimIds: ['context_retrieval-68', 'context_retrieval-128', 'context_retrieval-135'],
    headings: {
        idea: 'More Context for Every Question',
        show: 'What Leaving Things Out Did',
        apply: 'Retrieving Less',
        close: 'Boss fight',
    },
    idea: 'Suppose that your assistant retrieves passages for every question, from a full copy of a public wiki, and pins a quality score to each passage for good measure. More context and more labels feel like a free upgrade, the way a bigger toolbox feels like a better one. Does it pay to retrieve for every question, keep every document and attach every label? This lesson looks at selective retrieval, a pruned corpus and metadata on each passage, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Retrieving only for questions predicted to benefit gave better answers than retrieving for every question, in 2026 studies on open-domain QA and a 2024 study on code completion with 2024 code models, where it also cut inference time by up to 70 percent. Knowledge the model already holds can be pruned from the corpus with little loss, in one 2025 study that pruned 30 percent of Wikipedia with under 2 points of loss. Enriching retrieved passages with quality metadata and structured records mostly reduced accuracy, and models told to use confidence scores complied yet answered worse, in one 2026 study of four models from three families. None of these rows names the models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-774. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Selective retrieval, against retrieval for every question', 'Better answers, and up to 70 percent less inference time in the 2024 code completion study', 'Models not named, 2024 to 2026'],
                ['Pruning knowledge the model already holds', 'Little loss: under 2 points, with retrieval 27 percent faster', 'One 2025 study, model not named'],
                ['Quality metadata and structured records on each passage', 'Mostly reduced accuracy, and models told to use confidence scores complied yet answered worse', 'Four models from three families, not named, 2026'],
            ],
            claimIds: ['context_retrieval-68', 'context_retrieval-128', 'context_retrieval-135'],
        },
    },
    // QUIZ-774. From the reader's own case (retrieve every time), to the corpus behind it, to what goes on each passage.
    findings: [
        {
            heading: 'Selective retrieval against retrieval for every question',
            text: 'Do you need to retrieve for every question? Retrieving only for questions predicted to benefit gives better answers than retrieving for every question. Studies from 2026 found this on open-domain QA, and a 2024 study found it on code completion with 2024 code models. The row does not name the models. In the code completion study, selective retrieval also cut inference time by up to 70 percent.',
            claimId: 'context_retrieval-68',
            check: { statement: 'Retrieving for every question beat retrieving only for questions predicted to benefit.', verdict: 'False' },
            badge: 'Open-domain QA and code completion, 2024 to 2026',
        },
        {
            heading: 'A pruned corpus against the full corpus',
            text: 'What about the documents that the model already knows? Knowledge the model already holds can be pruned from the corpus with little loss, and that redundant knowledge hurt questions the model could answer alone. One 2025 study pruned 30 percent of Wikipedia, sped retrieval by 27 percent and lost under 2 points. The row does not name the model.',
            claimId: 'context_retrieval-128',
            check: { statement: 'Redundant knowledge in the corpus hurt questions that the model could answer alone.', verdict: 'True' },
            badge: 'Pruned Wikipedia, one 2025 study',
        },
        {
            heading: 'Passages with quality metadata against plain passages',
            text: 'Does a label on each passage help the model weigh it? Enriching retrieved passages with quality metadata and structured records mostly reduced accuracy, and models told to use confidence scores complied yet answered worse. One 2026 study found this on six benchmarks with four models from three families and over 24,000 responses, and the row does not name the models. Metadata that the model could act on helped a smaller model beat a frontier one by 19 F1 points.',
            claimId: 'context_retrieval-135',
            check: { statement: 'Models told to use confidence scores ignored them.', verdict: 'False' },
            badge: 'Six benchmarks, four models, 2026',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Over the last month your team made three changes to its assistant. It retrieves only for questions predicted to benefit, it pruned facts that the model already holds from the corpus, and it pins quality metadata and a confidence score to each passage, with an instruction to use the scores. Answer accuracy fell, and the generator settings did not change. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The config history', text: 'The generator has the same settings as before the drop.' },
            { label: 'The answer logs', text: 'The model followed the instruction and cited the confidence scores in its answers.' },
            {
                label: 'The selective retrieval studies', claimId: 'context_retrieval-68',
                text: 'Retrieving only for questions predicted to benefit gave better answers than retrieving for every question.',
            },
            {
                label: 'The pruning study', claimId: 'context_retrieval-128',
                text: 'Knowledge the model already holds can be pruned from the corpus with little loss.',
            },
            {
                label: 'The metadata study', claimId: 'context_retrieval-135',
                text: 'Enriching retrieved passages with quality metadata and structured records mostly reduced accuracy, and models told to use confidence scores complied yet answered worse.',
            },
        ],
        suspects: ['The generator', 'The retrieval gate', 'The pruned corpus', 'The metadata on each passage'],
        culprit: 3,
        solution: 'The metadata on each passage. The config history rules out the generator. The selective retrieval studies and the pruning study make the gate and the pruned corpus unlikely: selective retrieval gave better answers, and pruning lost under 2 points. The answer logs match the metadata study: the model used the scores and answered worse.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team builds an assistant over a full copy of a public wiki, with a model that already answers many of the questions alone. The plan is to retrieve for every question, keep every page, and pin a quality score to each passage with an instruction to use it. What do you do?',
        hook: true,
        options: [
            {
                text: 'Retrieve for every question, because selective retrieval gives worse answers.',
                claimId: 'context_retrieval-68',
                feedback: 'The finding "Selective retrieval against retrieval for every question" rules this out.',
            },
            {
                text: 'Keep every page, because pruning what the model already knows costs a lot of accuracy.',
                claimId: 'context_retrieval-128',
                feedback: 'The finding "A pruned corpus against the full corpus" rules this out.',
            },
            {
                text: 'Pin the quality scores and tell the model to use them, because the labels raise accuracy.',
                claimId: 'context_retrieval-135',
                feedback: 'The finding "Passages with quality metadata against plain passages" rules this out.',
            },
            {
                text: 'Retrieve only for questions predicted to benefit, prune the pages that the model already knows, attach no metadata that you have not tested, and measure the answers on your own questions.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover where in a long input the model uses information best.',
        seeLessonId: 'lost-in-the-middle',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.lostInTheMiddle = {
    id: 'lost-in-the-middle',
    area: 'context_retrieval',
    title: 'Lost in the middle',
    claimIds: ['context_retrieval-15', 'context_retrieval-16', 'context_retrieval-86', 'context_retrieval-119'],
    headings: {
        idea: 'The Passage in the Middle',
        show: 'Where the Middle Lost Out',
        apply: 'Placing Passages',
        close: 'Boss fight',
    },
    idea: 'Suppose that you paste twenty retrieved passages into one long prompt, and the passage with the answer lands somewhere in the middle. You would expect a model to read every line with the same care, like a proofreader who never gets tired. Does the place of a fact in a long input change whether the model uses it, and what can you do about it? This lesson looks at lost in the middle, where it stops holding, how a test can hide it, and one fix, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Sort four cases by what happened to lost in the middle. Models used information at the start or end of a long input better than in the middle, first on 2023 models including GPT-3.5-Turbo, and again on GPT-4 and Claude 3 Opus in 2024. The effect was strongest when the input filled up to half the window, and past that only a bias toward the end remained, in studies of 2024 and 2025 models that the row does not name. Small topic sets can mask or exaggerate the effect, in one 2026 reproducibility study. Splitting a long retrieved context into parts, answering over each and combining the answers reduced lost-in-the-middle errors, in one 2025 study on medical question answering.',
        // QUIZ-774. The lineup is the recap: one card for each finding, in the finding order.
        graphic: {
            kind: 'lineup',
            prompt: 'What happened to lost in the middle in each case, in its study?',
            bins: ['The middle lost out', 'Less of the effect remained', 'The effect can be masked or exaggerated'],
            cards: [
                { label: 'A fact in the middle of a long input, 2023 and 2024 models', bin: 0, result: 'Models used the start or end better than the middle, on 2023 models including GPT-3.5-Turbo, and on GPT-4 and Claude 3 Opus in 2024.' },
                { label: 'An input past half the window, 2024 and 2025 models', bin: 1, result: 'The effect was strongest up to half the window, and past that only a bias toward the end remained.' },
                { label: 'A test with a small topic set, 2026', bin: 2, result: 'Small topic sets can mask or exaggerate lost in the middle, in one 2026 reproducibility study.' },
                { label: 'Answering over parts and combining, medical QA, 2025', bin: 1, result: 'It reduced lost-in-the-middle errors, with several LLM backbones and no weight changes.' },
            ],
        },
    },
    // QUIZ-774. From the reader's own case (a fact in the middle), to where the effect stops, to how a test can hide it, to a fix.
    findings: [
        {
            heading: 'Information in the middle against the start or end',
            text: 'Does it matter where in a long input the key fact sits? Models use information at the start or end of a long input better than information in the middle. This was first measured on 2023 models including GPT-3.5-Turbo. It was replicated on GPT-4 and Claude 3 Opus in 2024, and in medical retrieval.',
            claimId: 'context_retrieval-15',
            check: { statement: 'Models used information in the middle of a long input better than at the start or end.', verdict: 'False' },
            badge: 'Start or end, 2023 and 2024 models',
        },
        {
            heading: 'Inputs up to half the window against longer inputs',
            text: 'Does the effect hold at every input length? The lost-in-the-middle effect is strongest when the input fills up to half the window, and past that only a bias toward the end remains. Most 2024 models handle a single middle fact well but are biased by the spacing between several facts. Studies of 2024 and 2025 models found this, one of them with five commercial and six open models, and the row does not name them.',
            claimId: 'context_retrieval-16',
            check: { statement: 'Past half the window, only a bias toward the end remained.', verdict: 'True' },
            badge: 'Input length, 2024 and 2025 models',
        },
        {
            heading: 'Tests with few topics against tests with many',
            text: 'Can your own test tell you whether the effect is there? The number of topics a test samples decides whether an ordering effect shows: small topic sets can mask or exaggerate lost in the middle. One 2026 reproducibility study found this on contemporary LLMs, and the row does not name them. So a test on a small topic set can hide the effect or make it look larger than it is.',
            claimId: 'context_retrieval-86',
            check: { statement: 'The number of topics in a test did not change whether an ordering effect showed.', verdict: 'False' },
            badge: 'Topic count, one 2026 study',
        },
        {
            heading: 'Answering over parts against one long context',
            text: 'So what can you do about it without retraining the model? Splitting a long retrieved context into parts, answering over each and then combining the answers reduced lost-in-the-middle errors. One 2025 study found this on medical question answering with several LLM backbones and no weight changes. The row does not name the backbones.',
            claimId: 'context_retrieval-119',
            check: { statement: 'Splitting the context and combining the answers needed changes to the model weights.', verdict: 'False' },
            badge: 'Medical QA, one 2025 study',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your assistant pastes about forty retrieved passages into one long prompt, and the passage with the answer often lands in the middle. A teammate says that position does not matter for a modern model, and checked it with a test on three topics. Retraining the model is off the table. What do you do?',
        hook: true,
        options: [
            {
                text: 'Leave the order as it is, because a model uses every position of a long input equally well.',
                claimId: 'context_retrieval-15',
                feedback: 'The finding "Information in the middle against the start or end" rules this out.',
            },
            {
                text: 'Expect the same middle loss at every input length, whatever share of the window the prompt fills.',
                claimId: 'context_retrieval-16',
                feedback: 'The finding "Inputs up to half the window against longer inputs" rules this out.',
            },
            {
                text: 'Trust the test on three topics, because the number of topics does not change whether an ordering effect shows.',
                claimId: 'context_retrieval-86',
                feedback: 'The finding "Tests with few topics against tests with many" rules this out.',
            },
            {
                text: 'Accept the middle errors, because nothing short of retraining reduces them.',
                claimId: 'context_retrieval-119',
                feedback: 'The finding "Answering over parts against one long context" rules this out.',
            },
            {
                text: 'Test the placement on many topics at your own input lengths, move the key passages away from the middle, and try answering over parts and combining the answers.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-774. The next lesson, the-advertised-window-and-the-real-one, is in QUIZ-775, so the conductor adds the seeLessonId.
    bossFight: {
        notCovered: 'This lesson does not cover how much of an advertised context window a model really uses.',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz774Lessons = [exports.duplicatesAndDiversity, exports.retrieveLessAttachLess, exports.lostInTheMiddle];
// ---- QUIZ-775: lessons 28 to 30. Its batch replaces the empty array below. ----
exports.quiz775Lessons = [];
// ---- QUIZ-776: lessons 31 to 33. Its batch replaces the empty array below. ----
exports.quiz776Lessons = [];
// ---- QUIZ-777: lessons 34 and 35. Its batch replaces the empty array below. ----
exports.quiz777Lessons = [];
// ---- QUIZ-778: lessons 36 and 37. Its batch replaces the empty array below. ----
exports.quiz778Lessons = [];
