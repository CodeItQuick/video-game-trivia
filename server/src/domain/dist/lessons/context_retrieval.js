"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz778Lessons = exports.quiz777Lessons = exports.quiz776Lessons = exports.quiz775Lessons = exports.quiz774Lessons = exports.quiz773Lessons = exports.quiz772Lessons = exports.morePassagesThenWorseAnswers = exports.whatEachChunkCarries = exports.isSemanticChunkingWorthIt = exports.quiz771Lessons = exports.quiz770Lessons = exports.quiz769Lessons = exports.quiz768Lessons = exports.quiz767Lessons = exports.quiz766Lessons = exports.whenRetrievalMakesItWorse = exports.fewerMadeUpAnswersNotNone = exports.whatRetrievalBuys = void 0;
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
// ---- QUIZ-771: lessons 16 to 18. Its batch replaces the empty array below. ----
exports.quiz771Lessons = [];
// ---- QUIZ-772: lessons 19 to 21. Its batch replaces the empty array below. ----
exports.isSemanticChunkingWorthIt = {
    id: 'is-semantic-chunking-worth-it',
    area: 'context_retrieval',
    title: 'Is semantic chunking worth it',
    claimIds: ['context_retrieval-57', 'context_retrieval-134', 'context_retrieval-55', 'context_retrieval-111'],
    headings: {
        idea: 'A Smarter Way to Split',
        show: 'What the Costlier Chunkers Bought',
        apply: 'Choosing a Chunker',
        close: 'Boss fight',
    },
    idea: 'Suppose that a teammate wants to swap your fixed-size chunks for semantic chunking, which splits the text where the topic shifts. It sounds smarter, and it costs extra computation for every document that you index. Another teammate wants to go further and spend a model call on every chunk to write its metadata. Is the clever chunker worth the bill, or is it a fancy knife for the same loaf of bread? This lesson looks at semantic chunking, generated metadata and the search setting, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Sort three comparisons of chunking methods. Semantic chunking gave no gains consistent enough to justify its extra computation over fixed-size token chunking, in 2024 to 2026 studies. One LLM call per chunk for generated metadata, made with qwen2.5:7b, gave no measurable gain over a free section-path prefix, in one 2026 study. Simple structure-based splitting matched or beat LLM-guided chunking for search across a corpus, in one 2026 study.',
        // QUIZ-772. The lineup is the recap: one card for each finding, in the finding order. Each bin is stated by a row.
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two chunking methods. What did its study find for the first one?',
            bins: ['It matched or beat the second', 'No consistent gain for its cost'],
            cards: [
                { label: 'Semantic chunking, against fixed-size token chunking', bin: 1, result: 'Gains not consistent enough to justify the extra computation, 2024 to 2026 studies.' },
                { label: 'One LLM call per chunk for metadata, against a free section-path prefix', bin: 1, result: 'No measurable gain, with qwen2.5:7b metadata, in one 2026 study.' },
                { label: 'Simple structure-based splitting, against LLM-guided chunking, for search across a corpus', bin: 0, result: 'Structure-based splitting matched or beat it, in one 2026 study.' },
            ],
        },
    },
    // QUIZ-772. From the reader's own case (semantic chunking), to a model call per chunk, to the limit: the best chunker depends on the setting.
    findings: [
        {
            heading: 'Semantic chunking against fixed-size token chunks',
            text: 'Do the gains of semantic chunking pay for its extra computation? Semantic chunking does not deliver gains consistent enough to justify its extra computation over fixed-size token chunking. Studies from 2024 to 2026 found this on document, evidence and answer tasks, with 2024 to 2026 embedding models and Llama-era generators. The row does not name the embedding models, and it names the generators only as Llama-era. The comparison is with token windows, not character windows.',
            claimId: 'context_retrieval-57',
            check: { statement: 'Semantic chunking gave gains consistent enough to justify its extra computation over fixed-size token chunks.', verdict: 'False' },
            badge: 'Semantic chunking, 2024 to 2026 studies',
            withMyth: true,
        },
        {
            heading: 'Generated metadata per chunk against a free section-path prefix',
            text: 'What if you spend a model call on each chunk instead? Spending one LLM call per chunk on generated metadata gave no measurable gain over a free section-path prefix. One 2026 study with a committed analysis plan found this, with qwen2.5:7b for the enrichment, and hybrid and BM25 retrieval on Qasper and Laravel documentation. The row names no other model.',
            claimId: 'context_retrieval-134',
            check: { statement: 'One LLM call per chunk for generated metadata beat a free section-path prefix.', verdict: 'False' },
            badge: 'Metadata per chunk, qwen2.5:7b, 2026',
        },
        {
            heading: 'Structure-based splitting against LLM-guided chunking, by search setting',
            text: 'So is there one best chunker for every search? The best chunking method depends on the retrieval setting. Simple structure-based splitting matches or beats LLM-guided chunking for search across a corpus, while an LLM-guided chunker did best for search inside one long document. One 2026 reproduction study of published chunkers found this over 2024 to 2026 embedding models, and the row does not name them. In the same study, contextualized chunking helped corpus search and hurt in-document search.',
            claimId: 'context_retrieval-55',
            check: { statement: 'For search inside one long document, an LLM-guided chunker did best in one 2026 study.', verdict: 'True' },
            badge: 'Chunker by search setting, 2026',
        },
    ],
    myth: {
        claimId: 'context_retrieval-111',
        heading: 'The myth of the smarter split',
        text: 'The belief goes like this: semantic chunking is always worth its extra computation. We searched the research for this belief and found it contradicted. A 2024 study names the assumption and finds no consistent gain to justify the cost.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team indexes its developer documentation in fixed-size token chunks. The index feeds a search box across the whole corpus and a reader that searches inside one long manual. A teammate wants semantic chunking for everything, plus one LLM call per chunk to write its metadata. What do you do?',
        hook: true,
        options: [
            {
                text: 'Move everything to semantic chunking, because its gains reliably pay for the extra computation.',
                claimId: 'context_retrieval-57',
                feedback: 'The finding "Semantic chunking against fixed-size token chunks" rules this out.',
            },
            {
                text: 'Add one LLM call per chunk for metadata, because it beats a free section-path prefix.',
                claimId: 'context_retrieval-134',
                feedback: 'The finding "Generated metadata per chunk against a free section-path prefix" rules this out.',
            },
            {
                text: 'Use one chunker for both searches, because the best method does not depend on the setting.',
                claimId: 'context_retrieval-55',
                feedback: 'The finding "Structure-based splitting against LLM-guided chunking, by search setting" rules this out.',
            },
            {
                text: 'Keep simple chunks with a section-path prefix for the corpus search, and test an LLM-guided chunker only for search inside the long manual.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what else each chunk carries, such as document context or its neighboring chunks.',
        seeLessonId: 'what-each-chunk-carries',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatEachChunkCarries = {
    id: 'what-each-chunk-carries',
    area: 'context_retrieval',
    title: 'What each chunk carries',
    claimIds: ['context_retrieval-131', 'context_retrieval-60', 'context_retrieval-63', 'context_retrieval-132'],
    headings: {
        idea: 'A Page Torn Out of the Binder',
        show: 'What a Chunk Carried',
        apply: 'Building Each Chunk',
        close: 'Boss fight',
    },
    idea: 'Suppose that you cut your documents into chunks, and each chunk goes into the index as plain text. A chunk that reads "the fee is due in March" does not say which filing, which section or which year it came from. It is a page torn out of a binder, with no binder in sight. What should each chunk carry besides its own text, and what happens to evidence that a cut splits in two? This lesson looks at metadata, document context, neighboring chunks and overlap, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Sort four comparisons of how to build a chunk. Document metadata on each chunk consistently beat plain-text chunks on structured, repetitive corpora, in 2025 and 2026 studies. Prepended document context kept retrieval more coherent than late chunking, at a higher compute cost, in a 2025 comparison with open embedding models. Expanding a hit to its neighboring chunks recovered boundary-split evidence at a token cost, in 2026 work. Chunk overlap gave little or no measurable benefit and raised indexing cost, in a 2026 study and a 2025 chemistry benchmark.',
        // QUIZ-772. The lineup is the recap: one card for each finding, in the finding order. Each card states its own two sides.
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two ways to build a chunk. Did the first one do better in its study?',
            bins: ['The first one did better', 'The first one did not win out'],
            cards: [
                { label: 'Document metadata on each chunk, against plain-text chunks, on structured, repetitive corpora', bin: 0, result: 'Metadata consistently did better, 2025 and 2026 studies.' },
                { label: 'Prepended document context, against late chunking, for coherent retrieval', bin: 0, result: 'Prepended context did better, at a higher compute cost, open embedding models, 2025.' },
                { label: 'A hit expanded to its neighboring chunks, against the hit alone, on boundary-split evidence', bin: 0, result: 'The expansion recovered split evidence at a token cost, in 2026 work. One policy reached 92.8 percent recall with text-embedding-3-large and BGE models.' },
                { label: 'Chunk overlap, against no overlap', bin: 1, result: 'Little or no measurable benefit, and a higher indexing cost, a 2026 study and a 2025 benchmark.' },
            ],
        },
    },
    // QUIZ-772. From the reader's own case (plain-text chunks), to labels, to document context, to split evidence, to the limit of overlap.
    findings: [
        {
            heading: 'Chunks with document metadata against plain-text chunks',
            text: 'Does a chunk find its match better when it carries metadata? Adding document metadata to each chunk, as a prefix or a fused embedding, consistently beats plain-text chunks on structured, repetitive corpora. Studies from 2025 and 2026 found this on regulatory filings and enterprise knowledge bases, and the row does not name the models. In a 2026 study, metadata and hierarchy contributed more than the PDF conversion tool.',
            claimId: 'context_retrieval-131',
            check: { statement: 'On structured, repetitive corpora, plain-text chunks beat chunks with document metadata.', verdict: 'False' },
            badge: 'Metadata, structured corpora, 2025 and 2026',
        },
        {
            heading: 'Prepended document context against late chunking',
            text: 'What about context from the whole document, not only its labels? Prepending document context to each chunk before embedding kept retrieval coherent better than late chunking, at a higher compute cost. One 2025 comparison of the two techniques found this with open embedding models on RAG benchmarks, and the row does not name the models.',
            claimId: 'context_retrieval-60',
            check: { statement: 'Late chunking kept retrieval more coherent than prepending document context to each chunk.', verdict: 'False' },
            badge: 'Document context, open embedding models, 2025',
        },
        {
            heading: 'Evidence split across a chunk boundary',
            text: 'What happens to an answer that the cut splits in two? Evidence split across chunk boundaries is a measurable failure, and expanding a hit to its neighboring chunks recovers it at a token cost. A 2026 study traced 17.9 percent of failures to chunk boundaries with Llama-3.1-8B. A 2026 policy reached 92.8 percent recall on boundary-split queries with text-embedding-3-large and BGE models.',
            claimId: 'context_retrieval-63',
            check: { statement: 'Expanding a hit to its neighboring chunks recovered boundary-split evidence at no token cost.', verdict: 'False' },
            badge: 'Chunk boundaries, 2026',
        },
        {
            heading: 'Chunk overlap against no overlap',
            text: 'So is overlap between chunks worth its cost? Chunk overlap gives little or no measurable benefit, and it raises indexing cost. A 2026 end-to-end study found this with SPLADE retrieval and a Mistral-8B generator. A 2025 chemistry benchmark across 41 embedding models generally favored low overlap.',
            claimId: 'context_retrieval-132',
            check: { statement: 'Chunk overlap gave a clear benefit and added no indexing cost.', verdict: 'False' },
            badge: 'Overlap, a 2026 study and a 2025 benchmark',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team indexes regulatory filings as plain-text chunks. Some answers miss evidence that a chunk boundary split in two. A teammate wants to raise the overlap between chunks and change nothing else. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the chunks as plain text, because metadata on each chunk does not beat them on repetitive filings.',
                claimId: 'context_retrieval-131',
                feedback: 'The finding "Chunks with document metadata against plain-text chunks" rules this out.',
            },
            {
                text: 'Use late chunking in place of prepended document context, because it keeps retrieval more coherent.',
                claimId: 'context_retrieval-60',
                feedback: 'The finding "Prepended document context against late chunking" rules this out.',
            },
            {
                text: 'Ignore the split evidence, because a chunk boundary is not a measurable cause of failure.',
                claimId: 'context_retrieval-63',
                feedback: 'The finding "Evidence split across a chunk boundary" rules this out.',
            },
            {
                text: 'Raise the overlap, because it gives a clear gain and costs nothing at indexing.',
                claimId: 'context_retrieval-132',
                feedback: 'The finding "Chunk overlap against no overlap" rules this out.',
            },
            {
                text: 'Add document metadata to each chunk, expand a hit to its neighboring chunks, and watch the token cost on your own queries.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how many passages to put in front of the model.',
        seeLessonId: 'more-passages-then-worse-answers',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.morePassagesThenWorseAnswers = {
    id: 'more-passages-then-worse-answers',
    area: 'context_retrieval',
    title: 'More passages, then worse answers',
    claimIds: ['context_retrieval-13', 'context_retrieval-14', 'context_retrieval-136', 'context_retrieval-46'],
    headings: {
        idea: 'A Bigger Pile of Passages',
        show: 'What More Passages Did',
        apply: 'Setting the Passage Count',
        close: 'Boss fight',
    },
    idea: 'Suppose that your retrieval step returns a handful of passages, and a teammate says to return many more. Recall goes up, the right passage is in there somewhere, so the answers must get better. It is the same logic as answering a question faster by reading more of the library. Does answer quality follow recall up as you add passages, and where does it stop? This lesson looks at the number of passages and the size of the retrieved context, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'As more passages were retrieved, answer quality first rose and then fell while recall kept rising, in four studies on 2024 to 2026 models. The best number of passages depended on the task: 5 to 10 for question answering, and a setting tuned to the scenario for code generation. That row rests on three LLMs over QA and code in 2024, and on eight LLMs on long-form QA. In one 2026 industrial question-answering setup with SPLADE retrieval and a Mistral-8B generator, answer quality fell sharply once retrieved context passed about 2,500 tokens.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-772. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Answer quality as passages are added', 'First rises, then falls, while recall keeps rising', 'Four studies, 2024 to 2026 models, including long-context models'],
                ['The best passage count by task', '5 to 10 for question answering, a setting tuned to the scenario for code generation', 'Three LLMs over QA and code, 2024. Eight LLMs on long-form QA improved up to 15 snippets and then stalled. The row names no model.'],
                ['Retrieved context in an industrial QA setup', 'Quality fell sharply past about 2,500 tokens', 'SPLADE retrieval and a Mistral-8B generator, 2026'],
            ],
            claimIds: ['context_retrieval-13', 'context_retrieval-14', 'context_retrieval-136'],
        },
    },
    // QUIZ-772. From the reader's own case (more passages), to the best count by task, to the limit in tokens of one setup.
    findings: [
        {
            heading: 'Answer quality against recall as passages are added',
            text: 'Does answer quality keep rising as you retrieve more passages? As more passages are retrieved, answer quality first rises and then falls, even while recall keeps rising. Four independent studies found this on 2024 to 2026 models, including long-context models, and the row does not name the models. Hard negatives, passages that look relevant and are not, drive the decline.',
            claimId: 'context_retrieval-13',
            check: { statement: 'In four studies, answer quality first rose and then fell as more passages were retrieved.', verdict: 'True' },
            badge: 'Passage count, four studies, 2024 to 2026',
            withMyth: true,
        },
        {
            heading: 'The best passage count for question answering against code generation',
            text: 'So is there one right number of passages? The best number of retrieved passages depends on the task: 5 to 10 for question answering, while code generation needs a setting tuned to the scenario. The row rests on three LLMs over QA and code, in 2024. For long-form QA across eight LLMs, quality improved up to 15 snippets and then stalled. The row names none of the models.',
            claimId: 'context_retrieval-14',
            check: { statement: 'Code generation had the same best number of passages as question answering.', verdict: 'False' },
            badge: 'Passages by task, QA and code, 2024',
        },
        {
            heading: 'Retrieved context past about 2,500 tokens in an industrial setup',
            text: 'How large can the retrieved context grow before the answers suffer? In an industrial question-answering setup, answer quality fell sharply once retrieved context passed about 2,500 tokens. One 2026 study found this with SPLADE retrieval and a Mistral-8B generator on Natural Questions. The cliff depends on the model and the goal, so the number belongs to that setup, not to every pipeline.',
            claimId: 'context_retrieval-136',
            check: { statement: 'In one 2026 industrial setup, answer quality fell sharply past about 2,500 tokens of retrieved context.', verdict: 'True' },
            badge: 'Industrial QA, Mistral-8B, 2026',
        },
    ],
    myth: {
        claimId: 'context_retrieval-46',
        heading: 'The myth of the bigger pile',
        text: 'The belief goes like this: retrieving more passages always improves the answer. We searched the research for this belief and found it contradicted. One source states the assumption directly and then measures quality rising and falling as passages are added.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'For question answering, what was the best number of retrieved passages?',
                min: 1, max: 50, low: 5, high: 10, unit: 'passages', claimId: 'context_retrieval-14',
                reveal: '5 to 10 passages for question answering, while code generation needs a setting tuned to the scenario, with three LLMs in 2024. The row names no model.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team runs an industrial question-answering assistant on a Mistral-8B generator, and the same retriever also feeds a code generation tool. Recall looks great with many passages, and the retrieved context often runs to several thousand tokens. A teammate wants to retrieve even more passages for both tools. What do you do?',
        hook: true,
        options: [
            {
                text: 'Retrieve more passages, because answer quality rises with recall.',
                claimId: 'context_retrieval-13',
                feedback: 'The finding "Answer quality against recall as passages are added" rules this out.',
            },
            {
                text: 'Use one passage count for both tools, because the best number does not depend on the task.',
                claimId: 'context_retrieval-14',
                feedback: 'The finding "The best passage count for question answering against code generation" rules this out.',
            },
            {
                text: 'Let the retrieved context grow as large as the window allows, because answer quality holds steady as it grows.',
                claimId: 'context_retrieval-136',
                feedback: 'The finding "Retrieved context past about 2,500 tokens in an industrial setup" rules this out.',
            },
            {
                text: 'Tune the number of passages for each tool on your own questions, and watch answer quality, not only recall, as the context grows.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-772. The next lesson, near-misses-hurt-most, is in QUIZ-773, so its batch adds the seeLessonId.
    bossFight: {
        notCovered: 'This lesson does not cover why passages that look relevant and are not hurt the most.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz772Lessons = [exports.isSemanticChunkingWorthIt, exports.whatEachChunkCarries, exports.morePassagesThenWorseAnswers];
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
