"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz778Lessons = exports.quiz777Lessons = exports.quiz776Lessons = exports.quiz775Lessons = exports.quiz774Lessons = exports.quiz773Lessons = exports.quiz772Lessons = exports.quiz771Lessons = exports.quiz770Lessons = exports.quiz769Lessons = exports.quiz768Lessons = exports.quiz767Lessons = exports.checkingTheCitations = exports.citationsThatDoNotBackTheAnswer = exports.whenTheSourcesCannotAnswer = exports.quiz766Lessons = exports.whenRetrievalMakesItWorse = exports.fewerMadeUpAnswersNotNone = exports.whatRetrievalBuys = void 0;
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
    bossFight: {
        notCovered: 'This lesson does not cover what a model does when the sources cannot answer the question.',
        seeLessonId: 'when-the-sources-cannot-answer',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz766Lessons = [exports.whatRetrievalBuys, exports.fewerMadeUpAnswersNotNone, exports.whenRetrievalMakesItWorse];
// ---- QUIZ-767: lessons 4 to 6, Grounding in Sources. ----
exports.whenTheSourcesCannotAnswer = {
    id: 'when-the-sources-cannot-answer',
    area: 'context_retrieval',
    title: 'When the sources cannot answer',
    claimIds: ['context_retrieval-11', 'context_retrieval-70', 'context_retrieval-142'],
    headings: {
        idea: 'A Question the Documents Never Mention',
        show: 'What Models Did With Sources That Could Not Answer',
        apply: 'Testing the Unanswerable Case',
        close: 'Boss fight',
    },
    idea: 'Suppose that your assistant answers from your own documents, and a user asks about a feature that the documents never mention. A good colleague would shrug, say that the docs do not cover it, and go and find out. What does a model do when the passages in front of it cannot answer the question? This lesson looks at what models did with retrieved passages that could not answer or that contradicted each other, and at how sure a search answer sounds, in studies of GPT-3.5-era to 2026 systems.',
    show: {
        illustrative: false,
        alt: 'Retrieval-augmented models often failed to notice that the retrieved set could not answer the question or contradicted itself, and hallucinated an answer instead, in three independent studies on GPT-3.5-era and 2024 models, including Gemini and Claude. Models often failed to stay faithful to retrieved context that was unanswerable, inconsistent or counterfactual, and larger models were not more faithful, on FaithEval over open and proprietary models of 2024 that the row does not name. Adding web search to a model cut hedging language by up to 60 percent while keeping its confident language, in one 2026 study of five systems including Search GPT, Perplexity and Google AI Overviews, and the row does not name the models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-767. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A retrieved set that cannot answer', 'Models often failed to notice, and hallucinated an answer', 'GPT-3.5-era and 2024 models, including Gemini and Claude, three studies'],
                ['Larger models on unanswerable context', 'Models often not faithful, and larger ones not more faithful', 'Open and proprietary models of 2024, not named'],
                ['Web search added to a model', 'Up to 60 percent less hedging language, confident language kept', 'Five systems, including Search GPT and Perplexity, one 2026 study, models not named'],
            ],
            claimIds: ['context_retrieval-11', 'context_retrieval-70', 'context_retrieval-142'],
        },
    },
    // QUIZ-767. From the reader's own case (passages that cannot answer), to a larger model as the fix, to the tone of a search answer.
    findings: [
        {
            heading: 'A retrieved set that cannot answer against a made-up answer',
            text: 'When the retrieved passages cannot answer, does the model say so? Retrieval-augmented models often fail to notice that the retrieved set cannot answer the question or contradicts itself, and they hallucinate an answer instead. Three independent studies found this on GPT-3.5-era and 2024 models, including Gemini and Claude. The studies also found imperfect retrieval to be common as well as harmful.',
            claimId: 'context_retrieval-11',
            check: { statement: 'In three studies of GPT-3.5-era and 2024 models, retrieval-augmented models often noticed and said that the passages could not answer.', verdict: 'False' },
            badge: 'Three studies, GPT-3.5-era and 2024 models',
        },
        {
            heading: 'Larger models against smaller ones on unanswerable context',
            text: 'Will a larger model stay closer to what the passages say? Models often fail to stay faithful to retrieved context that is unanswerable, inconsistent or counterfactual, and larger models were not more faithful. The FaithEval benchmark found this on 4.9K problems over open and proprietary models of 2024, and the row does not name the models. It agrees with the first finding.',
            claimId: 'context_retrieval-70',
            check: { statement: 'On FaithEval, the larger models were more faithful to unanswerable or inconsistent context.', verdict: 'False' },
            badge: 'FaithEval, 2024 open and proprietary models, not named',
        },
        {
            heading: 'Hedging language with web search and without it',
            text: 'Does a search answer at least tell you how sure it is? Adding web search to a model cut hedging language by up to 60 percent while keeping its confident language. One 2026 study found this on 11,000 real queries over five systems, including Search GPT, Perplexity and Google AI Overviews. The row names the systems, not the models behind them.',
            claimId: 'context_retrieval-142',
            check: { statement: 'In one 2026 study, adding web search cut the confident language along with the hedging language.', verdict: 'False' },
            badge: 'Five systems, one 2026 study, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'In one 2026 study of five systems, adding web search to a model cut hedging language by up to what share?',
                min: 0, max: 100, low: 60, high: 60, unit: 'percent', claimId: 'context_retrieval-142',
                reveal: 'Up to 60 percent, and the confident language stayed.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your assistant answers questions from your product documents and from web search. Some user questions are about features that the documents never mention. A teammate says that the model will say so when the passages cannot answer, and that the tone of the answer will warn you when it is unsure. What do you do?',
        hook: true,
        options: [
            {
                text: 'Trust the model to notice when the passages cannot answer the question, and to say so.',
                claimId: 'context_retrieval-11',
                feedback: 'The finding "A retrieved set that cannot answer against a made-up answer" rules this out.',
            },
            {
                text: 'Move to a larger model, because a larger model stays more faithful to passages that cannot answer.',
                claimId: 'context_retrieval-70',
                feedback: 'The finding "Larger models against smaller ones on unanswerable context" rules this out.',
            },
            {
                text: 'Rely on the hedging words of each search answer to show when it is unsure.',
                claimId: 'context_retrieval-142',
                feedback: 'The finding "Hedging language with web search and without it" rules this out.',
            },
            {
                text: 'Add test questions that the documents cannot answer, or where the passages contradict each other, and check what the assistant does with them.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover when a model says that it does not know, as a property of the model itself.',
        seeLessonId: 'saying-i-do-not-know',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.citationsThatDoNotBackTheAnswer = {
    id: 'citations-that-do-not-back-the-answer',
    area: 'context_retrieval',
    title: 'Citations that do not back the answer',
    claimIds: ['context_retrieval-137', 'context_retrieval-138', 'context_retrieval-139', 'context_retrieval-143'],
    headings: {
        idea: 'A Footnote After Every Sentence',
        show: 'What the Audits of Cited Answers Found',
        apply: 'Reading a Cited Answer',
        close: 'Boss fight',
    },
    idea: 'Suppose that your search assistant puts a neat citation after every sentence of its answer. It looks like a footnoted paper, and footnotes feel like proof. But do the cited sources say what the answer says, and when they do not, what goes wrong? This lesson looks at audits of cited answers from generative search, from 2023 engines to a 2026 audit of Gemini 2.5 Pro.',
    show: {
        illustrative: false,
        alt: 'Cited answers from generative search often contained statements that their own cited sources did not support, in four independent audits from 2023 to 2026. Many wrong cited answers were wrong even though the cited sources contained the right evidence: in one 2026 audit of Google AI summaries, model not named, on 14,175 MS MARCO queries, 32.31 percent were incorrect, and 56.16 percent of those errors had supporting evidence in the cited sources. Unsupported claims in cited answers were more often invented specifics and overstatements than outright contradictions, and claims that departed from the source wording were more likely unsupported, in one 2026 audit of Gemini 2.5 Pro.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-767. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Cited answers against their own sources', 'Often held statements that the cited sources did not support', 'Four audits of generative search, 2023 to 2026'],
                ['Wrong cited answers with the right evidence in the source', '56.16 percent of the errors in one audit', 'Google AI summaries, 2026 audit, model not named'],
                ['The kind of unsupported claim', 'More often invented specifics and overstatements than outright contradictions', 'Gemini 2.5 Pro, one 2026 audit'],
            ],
            claimIds: ['context_retrieval-137', 'context_retrieval-138', 'context_retrieval-139'],
        },
    },
    // QUIZ-767. From the reader's own case (do citations back the answer), to errors with the right source, to what the unsupported claims look like.
    findings: [
        {
            heading: 'Cited answers against their own sources',
            text: 'Do the cited sources back the statements that cite them? Cited answers from generative search often contain statements that their own cited sources do not support. Four independent audits from 2023 to 2026 found this. In 2023 engines, about half of sentences were fully supported and 74.5 percent of citations supported their sentence, and GPT-4.5 and GPT-5 era deep research reached 40 to 80 percent citation accuracy. Google AI summaries showed 31.08 percent citation inconsistency, half of answers on ELI5 lacked full citation support, and the row names no model for these audits or for the 2023 engines.',
            claimId: 'context_retrieval-137',
            check: { statement: 'In four audits, cited answers from generative search often held statements that their own sources did not support.', verdict: 'True' },
            badge: 'Four audits of generative search, 2023 to 2026',
            withMyth: true,
        },
        {
            heading: 'Right evidence in the source, wrong answer anyway',
            text: 'So is a wrong cited answer always the fault of a bad source? Many wrong cited answers are wrong even though the cited sources contain the right evidence. One 2026 audit of Google AI summaries on 14,175 MS MARCO queries found 32.31 percent of the answers incorrect. In 56.16 percent of those errors, the cited sources held supporting evidence, and the row does not name the model behind the summaries.',
            claimId: 'context_retrieval-138',
            check: { statement: 'In one 2026 audit, every wrong cited answer came from a source that lacked the right evidence.', verdict: 'False' },
            badge: 'Google AI summaries, 2026 audit, model not named',
        },
        {
            heading: 'Invented specifics against outright contradictions',
            text: 'What do the unsupported claims look like? Unsupported claims in cited answers are more often invented specifics and overstatements than outright contradictions. Claims that depart from the source wording are more likely unsupported. One 2026 audit found this on Gemini 2.5 Pro over 11,943 claim and video pairs, with 3.7 to 18.7 percent unsupported, by judge strictness.',
            claimId: 'context_retrieval-139',
            check: { statement: 'In one 2026 audit of Gemini 2.5 Pro, outright contradictions were the most common unsupported claims.', verdict: 'False' },
            badge: 'Gemini 2.5 Pro, one 2026 audit',
        },
    ],
    myth: {
        claimId: 'context_retrieval-143',
        heading: 'The myth of the citation as support',
        text: 'The belief goes like this: citations in an AI answer show that the answer is supported by its sources. We searched the research for this belief and found it contradicted. Two audits name the trustworthy appearance of cited answers as the risk, and measure the gap.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Your team ships a support assistant that answers with web search and cites a source after each sentence. Users report wrong answers about product limits, though every answer carries citations. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The citation links', text: 'Every cited link opens a real page about the product.' },
            { label: 'The cited pages', text: 'For each wrong answer, the cited page states the right limit.' },
            { label: 'The wrong sentences', text: 'Each wrong sentence gives a number or a date that its cited page does not give, in words that the page does not use.' },
            {
                label: 'The Google AI summaries audit', claimId: 'context_retrieval-138',
                text: 'In one 2026 audit of Google AI summaries, 56.16 percent of the errors in wrong cited answers had supporting evidence in the cited sources.',
            },
            {
                label: 'The Gemini 2.5 Pro audit', claimId: 'context_retrieval-139',
                text: 'In one 2026 audit of Gemini 2.5 Pro, unsupported claims were more often invented specifics and overstatements than outright contradictions, and claims that departed from the source wording were more likely unsupported.',
            },
        ],
        suspects: ['The citations point to pages that do not exist', 'The search returned pages with the wrong limits', 'The answers add specifics that their cited pages do not hold'],
        culprit: 2,
        solution: 'The answers add specifics that their cited pages do not hold. The links open real pages, which rules out invented sources, and the cited pages state the right limits, which rules out the search. One 2026 audit of Google AI summaries found the right evidence in the sources of many wrong cited answers, and one 2026 audit of Gemini 2.5 Pro found more invented specifics than outright contradictions.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your support assistant answers from web search and cites a source after each sentence. A product manager wants to show the answers to customers as they are, because the citations prove them. What do you do?',
        hook: true,
        options: [
            {
                text: 'Show the answers as they are. A citation after a statement shows that its source supports it.',
                claimId: 'context_retrieval-137',
                feedback: 'The finding "Cited answers against their own sources" rules this out.',
            },
            {
                text: 'Check only that each cited source holds the right evidence. If it does, the answer is right.',
                claimId: 'context_retrieval-138',
                feedback: 'The finding "Right evidence in the source, wrong answer anyway" rules this out.',
            },
            {
                text: 'Look only for statements that contradict their source, because those make up most unsupported claims.',
                claimId: 'context_retrieval-139',
                feedback: 'The finding "Invented specifics against outright contradictions" rules this out.',
            },
            {
                text: 'Check each statement against its cited passage, and look hardest at specifics and at wording that the passage does not use.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover references that a model invents, which point to no real source.',
        seeLessonId: 'references-that-do-not-exist',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.checkingTheCitations = {
    id: 'checking-the-citations',
    area: 'context_retrieval',
    title: 'Checking the citations',
    claimIds: ['context_retrieval-140', 'context_retrieval-141', 'context_retrieval-69'],
    headings: {
        idea: 'Who Checks the Footnotes?',
        show: 'What Each Kind of Check Did',
        apply: 'Checking Citations',
        close: 'Boss fight',
    },
    idea: 'Suppose that you decide to check the citations of each answer before it ships. Good plan, but who does the checking, and with what? A person costs time, a model costs money, and a metric costs almost nothing, which sounds like a bargain until you ask what it measures. This lesson looks at citation checks after generation, attribution checkers and faithfulness metrics, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Checking each generated citation against the retrieved documents after generation caught many bad citations at low cost, in a 2025 production study and a 2026 biomedical system, and the row does not name the models. Automatic attribution checking was hard even for strong models: a fine-tuned GPT-3.5 reached about 80 percent macro-F1 on whether a claim is supported, on one 2024 benchmark. Automatic faithfulness metrics struggled to tell a citation that partly supports a claim from one that fully supports it or not at all, and no single metric was best, in 2024 comparisons against human judgments, and a 2026 study found RAGAs faithfulness of limited reliability on academic texts, and the row does not name the models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-767. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A citation check after generation', 'Caught many bad citations at low cost', 'A 2025 production study and a 2026 biomedical system, models not named'],
                ['A fine-tuned attribution checker', 'About 80 percent macro-F1 on whether a claim is supported', 'Fine-tuned GPT-3.5, one 2024 benchmark'],
                ['Automatic faithfulness metrics', 'Struggled with partial support, and no single metric was best', '2024 comparisons and a 2026 study, models not named'],
            ],
            claimIds: ['context_retrieval-140', 'context_retrieval-141', 'context_retrieval-69'],
        },
    },
    // QUIZ-767. From the reader's own case (is a check worth it), to a model as the checker, to a metric as the checker.
    findings: [
        {
            heading: 'A citation check after generation and its cost',
            text: 'Is a check after generation worth its cost? Checking each generated citation against the retrieved documents after generation catches many bad citations at low cost. A 2025 production study found a 15.46 percent relative accuracy gain, enough to swap in a model about 12 times cheaper. In a 2026 biomedical system, claim verification cut hallucinated citations, and the row does not name the models of either study.',
            claimId: 'context_retrieval-140',
            check: { statement: 'In a 2025 production study, a citation check after generation gave a 15.46 percent relative accuracy gain.', verdict: 'True' },
            badge: '2025 production, 2026 biomedical, models not named',
        },
        {
            heading: 'A fine-tuned GPT-3.5 against the attribution task',
            text: 'How well can a model do the checking? Automatic attribution checking is hard even for strong models: a fine-tuned GPT-3.5 reached about 80 percent macro-F1 on whether a claim is supported. One 2024 benchmark, compiled from existing attribution datasets, found this, and its authors analyzed over 300 error cases.',
            claimId: 'context_retrieval-141',
            check: { statement: 'On one 2024 benchmark, a fine-tuned GPT-3.5 checked attribution with near-perfect macro-F1.', verdict: 'False' },
            badge: 'Fine-tuned GPT-3.5, one 2024 benchmark',
        },
        {
            heading: 'Partial support against full support in a faithfulness metric',
            text: 'And what about a cheap automatic metric? Automatic faithfulness metrics struggle to tell a citation that partly supports a claim from one that fully supports it or not at all, and no single metric was best. 2024 comparisons against human judgments of citation support found this. A 2026 study found RAGAs faithfulness of limited reliability on academic texts, and the row does not name the models that wrote the answers.',
            claimId: 'context_retrieval-69',
            check: { statement: 'In 2024 comparisons against human judgments, one faithfulness metric was best.', verdict: 'False' },
            badge: 'Faithfulness metrics, 2024 and 2026, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'On one 2024 benchmark, a fine-tuned GPT-3.5 judged whether a claim is supported. About what macro-F1 did it reach?',
                min: 0, max: 100, low: 80, high: 80, unit: 'percent', claimId: 'context_retrieval-141',
                reveal: 'About 80 percent macro-F1.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your assistant cites the retrieved documents in each answer, and some citations do not back their sentence. A teammate wants to skip a separate check because of its cost. Another wants to pick one faithfulness metric, or one fine-tuned checker model, and trust its verdicts. What do you do?',
        hook: true,
        options: [
            {
                text: 'Skip the check. A citation check after generation costs too much for what it catches.',
                claimId: 'context_retrieval-140',
                feedback: 'The finding "A citation check after generation and its cost" rules this out.',
            },
            {
                text: 'Trust a fine-tuned checker model as you would a human reviewer, because attribution is easy for a strong model.',
                claimId: 'context_retrieval-141',
                feedback: 'The finding "A fine-tuned GPT-3.5 against the attribution task" rules this out.',
            },
            {
                text: 'Pick one faithfulness metric, because it tells a partly supported citation from a fully supported one.',
                claimId: 'context_retrieval-69',
                feedback: 'The finding "Partial support against full support in a faithfulness metric" rules this out.',
            },
            {
                text: 'Check each citation against the retrieved documents after generation, and have people review a sample of the checker verdicts.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-767. The next lesson, how-to-judge-a-retrieval-system, is in QUIZ-768, so the conductor adds the seeLessonId.
    bossFight: {
        notCovered: 'This lesson does not cover how teams judge a whole retrieval system.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz767Lessons = [exports.whenTheSourcesCannotAnswer, exports.citationsThatDoNotBackTheAnswer, exports.checkingTheCitations];
// ---- QUIZ-768: lessons 7 to 9. Its batch replaces the empty array below. ----
exports.quiz768Lessons = [];
// ---- QUIZ-769: lessons 10 to 12. Its batch replaces the empty array below. ----
exports.quiz769Lessons = [];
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
