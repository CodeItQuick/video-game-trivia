"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz778Lessons = exports.documentationForAnUnfamiliarLibrary = exports.cuttingAndOrderingCodeContext = exports.quiz777Lessons = exports.structureOverSimilarCode = exports.theWholeRepositoryIsTooMuch = exports.quiz776Lessons = exports.contextFromTheRestOfTheRepository = exports.whatLongContextCosts = exports.longContextOrRetrieval = exports.quiz775Lessons = exports.whatANeedleTestMisses = exports.placementInARealPipeline = exports.theAdvertisedWindowAndTheRealOne = exports.quiz774Lessons = exports.lostInTheMiddle = exports.retrieveLessAttachLess = exports.duplicatesAndDiversity = exports.quiz773Lessons = exports.compressingWhatYouRetrieved = exports.fewerTokensBetterAnswers = exports.nearMissesHurtMost = exports.quiz772Lessons = exports.morePassagesThenWorseAnswers = exports.whatEachChunkCarries = exports.semanticChunkingWorthIt = exports.quiz771Lessons = exports.splitsThatFollowStructure = exports.chunkingMovesTheScore = exports.noBestChunkSize = exports.quiz770Lessons = exports.preparationBeforeTheChunker = exports.readingAVectorSearchBenchmark = exports.theIndexSetsSpeedNotQuality = exports.quiz769Lessons = exports.theLimitOfOneVector = exports.whatAnEmbeddingMisses = exports.whereRetrievalEffortPays = exports.quiz768Lessons = exports.keywordAndDenseTogether = exports.keywordSearchAsTheBaseline = exports.howToJudgeARetrievalSystem = exports.quiz767Lessons = exports.checkingTheCitations = exports.citationsThatDoNotBackTheAnswer = exports.whenTheSourcesCannotAnswer = exports.quiz766Lessons = exports.whenRetrievalMakesItWorse = exports.fewerMadeUpAnswersNotNone = exports.whatRetrievalBuys = void 0;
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
        alt: 'Retrieval improved factual accuracy on knowledge-intensive tasks over the same model without retrieval, from 2020 seq2seq models to GPT-3.5, GPT-4 and Mixtral in 2024, on benchmarks where the answer is in the corpus. A smaller model with retrieval can match a much larger one: the 11B Atlas beat the 540B PaLM in 2022, and medical retrieval lifted GPT-3.5 and Mixtral to GPT-4 level in 2024. A larger corpus can buy as much accuracy as a larger model tier, with diminishing returns, and mid-sized models gain the most, in a 2025 study on open-domain QA. For five open models of 7B to 72B on biomedical questions, retrieval added only 1 to 2 points, in a 2026 study.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-766. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Retrieval against the same model alone', 'Better factual accuracy on knowledge-intensive tasks, on benchmarks where the answer is in the corpus', '2020 seq2seq models to GPT-3.5, GPT-4 and Mixtral, 2024'],
                ['A smaller model with retrieval', 'Can match a much larger model', 'Atlas and PaLM, 2022, and GPT-3.5 and Mixtral, 2024'],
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
            text: 'Can retrieval stand in for a bigger model? With retrieval, a smaller model can match a much larger one. In 2022, the 11B Atlas beat the 540B PaLM by 3 points on Natural Questions with 64 examples, with 50 times fewer parameters. In 2024, medical retrieval lifted GPT-3.5 and Mixtral to GPT-4 level. A third benchmark found that smaller models gain more from retrieval than larger ones.',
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
                reveal: '50 times fewer parameters, and it won by 3 points: the 11B Atlas against the 540B PaLM, in 2022.',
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
        alt: 'Commercial legal research tools with retrieval, built on GPT-4-era models, still hallucinated on 17 to 33 percent of queries in 2024. In one review of healthcare studies from 2019 to 2025, mostly on GPT-3.5 and GPT-4 era models, retrieval cut hallucinations by 30 to 50 percent, and retrieval with a verification step beat either method alone. A curated source gave fewer hallucinations than web search for GPT-4 and GPT-3.5, in one 2025 study of 62 cancer questions. With a curated guideline corpus, GPT-4 with retrieval answered pre-operative assessment questions more accurately than human clinicians, 96.4 against 86.6 percent, in one 2025 study.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-766. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Retrieval in legal research tools', 'Fewer made-up answers, not none: 17 to 33 percent of queries', 'GPT-4-era models, 2024'],
                ['Retrieval in healthcare studies', '30 to 50 percent fewer, and more with a verification step', 'Mostly GPT-3.5 and GPT-4 era, 2019 to 2025'],
                ['A curated source against web search', 'Fewer hallucinations, and it declined when the source was silent', 'GPT-4 and GPT-3.5, one 2025 study, 62 cancer questions'],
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
            text: 'Does it matter where the passages come from? Retrieving from a curated source produced fewer hallucinations than retrieving from general web search, and the curated system declined to answer when its source was silent. One 2025 study tested GPT-4 and GPT-3.5 on 62 cancer questions, with two clinician reviewers. On the questions that the curated source covers, GPT-4 hallucinated on 0 percent with it and 6 percent with web search, and the chatbots with no retrieval on about 40 percent.',
            claimId: 'context_retrieval-05',
            check: { statement: 'General web search gave fewer hallucinations than a curated source.', verdict: 'False' },
            badge: 'Cancer questions, GPT-4 and GPT-3.5, 2025',
        },
        {
            heading: 'A curated guideline corpus against human clinicians',
            text: 'How far can a curated source take a model on a narrow task? With a curated guideline corpus, GPT-4 with retrieval answered pre-operative assessment questions more accurately than human clinicians, 96.4 against 86.6 percent. One 2025 study tested ten LLMs, including GPT-4o, Gemini, Llama 3 and Claude, on 14 scenarios and 3,234 responses. The 96.4 percent is GPT-4 with retrieval over international guidelines, not GPT-4o. It is a narrow task with a curated source, so it does not show that retrieval beats experts in general.',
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
                min: 0, max: 100, low: 17, high: 33, unit: '%', claimId: 'context_retrieval-03',
                reveal: '17 to 33 percent, for 2024 products built on GPT-4-era models.',
            },
            {
                question: 'In healthcare studies, by how much did retrieval cut hallucinations?',
                min: 0, max: 100, low: 30, high: 50, unit: '%', claimId: 'context_retrieval-04',
                reveal: '30 to 50 percent, in one review of 44 studies from 2019 to 2025, mostly on GPT-3.5 and GPT-4 era models.',
            },
            {
                question: 'With a curated guideline corpus, what share of pre-operative questions did GPT-4 with retrieval answer correctly?',
                min: 0, max: 100, low: 96.4, high: 96.4, unit: '%', claimId: 'context_retrieval-71',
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
                min: 0, max: 50, low: 12.6, high: 12.6, unit: '%', claimId: 'context_retrieval-07',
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
                min: 0, max: 100, low: 60, high: 60, unit: '%', claimId: 'context_retrieval-142',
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
                min: 0, max: 100, low: 80, high: 80, unit: '%', claimId: 'context_retrieval-141',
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
    bossFight: {
        notCovered: 'This lesson does not cover how teams judge a whole retrieval system.',
        seeLessonId: 'how-to-judge-a-retrieval-system',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz767Lessons = [exports.whenTheSourcesCannotAnswer, exports.citationsThatDoNotBackTheAnswer, exports.checkingTheCitations];
// ---- QUIZ-768: lessons 7 to 9. Its batch replaces the empty array below. ----
exports.howToJudgeARetrievalSystem = {
    id: 'how-to-judge-a-retrieval-system',
    area: 'context_retrieval',
    title: 'How to judge a retrieval system',
    claimIds: ['context_retrieval-41', 'context_retrieval-105', 'context_retrieval-42'],
    headings: {
        idea: 'Good Enough to Ship?',
        show: 'How Retrieval Systems Get Judged',
        apply: 'Judging a Retrieval System',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team built a retrieval assistant, and someone asks the dreaded question: is it good enough to ship? You look for a standard answer in the research, and you look at how other teams decide. What does the evidence say about how to judge a retrieval system, and about when that judgment holds? This lesson looks at how research scores these systems, how industry teams evaluate them, and when a system can be validated, in studies from 2023 to 2025.',
    show: {
        illustrative: false,
        alt: 'Retrieval augmentation research mostly scores answers by word overlap, and its results are too heterogeneous for a meta-analysis, in a 2025 systematic review of 128 studies, a statement about the evidence base and not about any model. Industry teams evaluate their retrieval-augmented systems mainly by human review rather than by automated metrics, in two 2025 interview studies on systems mostly at the prototype stage. A retrieval-augmented system can be validated only in operation, and its robustness grows through use, in an experience report from three 2023 case studies on ChatGPT-era models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Evidence and year'],
            // QUIZ-768. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['How research scores answers', 'Mostly by word overlap, and too heterogeneous for a meta-analysis', 'A 2025 review of 128 studies, about no model'],
                ['How industry teams evaluate', 'Mainly by human review rather than by automated metrics', 'Two 2025 interview studies, mostly prototype systems'],
                ['When a system can be validated', 'Only in operation, and its robustness grows through use', 'Three 2023 case studies, ChatGPT-era models'],
            ],
            claimIds: ['context_retrieval-41', 'context_retrieval-105', 'context_retrieval-42'],
        },
    },
    // QUIZ-768. From the reader's own case (a design from the research), to what other teams do, to when a judgment holds.
    findings: [
        {
            heading: 'Word-overlap scores and a meta-analysis',
            text: 'Can you look up the best retrieval design in the research? Retrieval augmentation research mostly scores answers by word overlap, and its results are too heterogeneous for a meta-analysis. This comes from a 2025 systematic review of 128 studies from 2020 to 2025. It is a statement about the evidence base, not about any model.',
            claimId: 'context_retrieval-41',
            check: { statement: 'In a 2025 review of 128 studies, retrieval augmentation research mostly scored answers by word overlap.', verdict: 'True' },
            badge: 'Review of 128 studies, 2025',
        },
        {
            heading: 'Human review against automated metrics in industry teams',
            text: 'So how do teams in industry judge their own systems? Industry teams evaluate their retrieval-augmented systems mainly by human review rather than by automated metrics. This comes from two 2025 interview studies with 13 and 16 practitioners, and the row does not name the models of the systems. The systems were mostly at the prototype stage, so the finding says what these teams did, not what works best.',
            claimId: 'context_retrieval-105',
            check: { statement: 'In two 2025 interview studies, industry teams evaluated their systems mainly by automated metrics.', verdict: 'False' },
            badge: 'Two 2025 interview studies',
        },
        {
            heading: 'Validation in operation against design up front',
            text: 'When can you call a retrieval system validated? A retrieval-augmented system can be validated only in operation, and its robustness grows through use rather than being designed in up front. This comes from an experience report on three 2023 case studies on ChatGPT-era models, and the row names no single model. It is a small sample, but it is the strongest evidence that we graded on how teams build these systems.',
            claimId: 'context_retrieval-42',
            check: { statement: 'In three 2023 case studies, the robustness of a retrieval-augmented system was designed in up front.', verdict: 'False' },
            badge: 'Three 2023 case studies, ChatGPT-era models',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'A team built a retrieval assistant and scored it on a test set before launch, and the score was high. After launch, users reported many wrong answers. Find why the team did not catch the wrong answers before launch.',
        illustrative: true,
        clues: [
            { label: 'The index log', text: 'No document in the index changed after launch.' },
            { label: 'The model log', text: 'The same model version ran before and after launch.' },
            { label: 'The load log', text: 'Response times stayed normal, and no answer was cut short.' },
            { label: 'The test record', text: 'The team scored the test set once, before launch, and checked no answers after it.' },
            {
                label: 'The experience report', claimId: 'context_retrieval-42',
                text: 'In an experience report on three 2023 case studies on ChatGPT-era models, a retrieval-augmented system could be validated only in operation, and its robustness grew through use.',
            },
        ],
        suspects: ['The documents in the index changed', 'The model version changed', 'Slow responses cut the answers short', 'The team judged the system only before it ran in use'],
        culprit: 3,
        solution: 'The team judged the system only before it ran in use. The index log rules out changed documents, the model log rules out a new model version, and the load log rules out slow responses. The experience report on three 2023 case studies, on ChatGPT-era models, says that a retrieval-augmented system can be validated only in operation, and that its robustness grows through use.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team must decide whether its retrieval assistant can ship. One teammate wants to pick the design that a meta-analysis ranks best. Another wants automated metrics only, as other teams use. A third wants to fix every robustness problem before launch and then stop testing. What do you do?',
        hook: true,
        options: [
            {
                text: 'Pick the design that a meta-analysis of retrieval studies ranks best.',
                claimId: 'context_retrieval-41',
                feedback: 'The finding "Word-overlap scores and a meta-analysis" rules this out.',
            },
            {
                text: 'Skip human review, because industry teams judge these systems mainly by automated metrics.',
                claimId: 'context_retrieval-105',
                feedback: 'The finding "Human review against automated metrics in industry teams" rules this out.',
            },
            {
                text: 'Design out every robustness problem before launch, then stop testing once the system runs.',
                claimId: 'context_retrieval-42',
                feedback: 'The finding "Validation in operation against design up front" rules this out.',
            },
            {
                text: 'Review answers by hand on your own questions before launch, and keep checking them once the system runs in use.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-768. The plan Overlap link to llm_evaluation wins over the chain to keyword-search-as-the-baseline.
    bossFight: {
        notCovered: 'This lesson does not cover how teams evaluate models in general.',
        seeLessonId: 'how-teams-evaluate-today',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.keywordSearchAsTheBaseline = {
    id: 'keyword-search-as-the-baseline',
    area: 'context_retrieval',
    title: 'Keyword search as the baseline',
    claimIds: ['context_retrieval-28', 'context_retrieval-27', 'context_retrieval-29', 'context_retrieval-48'],
    headings: {
        idea: 'Is Keyword Search Obsolete?',
        show: 'Keyword Search Against Dense Retrieval',
        apply: 'Choosing a First Retriever',
        close: 'Boss fight',
    },
    idea: 'Suppose that you build search over your team\'s documentation, and the first idea on the table is embeddings, because keyword search sounds like something from 1998. BM25 keyword search is old, but is it really beaten? How well does a dense retriever do against it in its own domain, and how well in another one? This lesson looks at keyword search against dense retrieval, in studies from 2020 to 2024.',
    show: {
        illustrative: false,
        alt: 'Trained on in-domain questions, a 2020 BERT-based dual encoder beat BM25 by 9 to 19 points in top-20 passage accuracy on open-domain QA. BM25 keyword search is a robust zero-shot baseline, and dense retrievers trained on one domain often underperform it on another, for 2021 and 2022 retrievers on 18 English datasets, replicated in 11 languages and in Dutch in 2024. Newer general-purpose embedding models can beat BM25 zero-shot, as E5 did on BEIR in 2022, but in a 2024 Dutch benchmark only the larger dense models did.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Retrievers and year'],
            // QUIZ-768. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A dense retriever against BM25, in its own domain', 'The dense retriever beat BM25 by 9 to 19 points in top-20 passage accuracy', '2020 BERT-based dual encoder, open-domain QA'],
                ['BM25 against a dense retriever from another domain', 'BM25 is a robust zero-shot baseline, and dense retrievers trained on one domain often underperformed it on another', '2021 and 2022 retrievers, 18 English datasets'],
                ['Newer embedding models against BM25, zero-shot', 'Can beat BM25, but in a 2024 Dutch benchmark only the larger dense models did', 'E5, 2022, and a 2024 Dutch benchmark'],
            ],
            claimIds: ['context_retrieval-28', 'context_retrieval-27', 'context_retrieval-29'],
        },
    },
    // QUIZ-768. From the reader's own case (a retriever trained on its domain), to another domain, to the limit for newer embedding models.
    findings: [
        {
            heading: 'A dense retriever against BM25, in its own domain',
            text: 'What happens when you train a dense retriever on questions from your own domain? Trained on in-domain questions, a dense retriever beat BM25 by 9 to 19 points in top-20 passage accuracy. The study tested a 2020 BERT-based dual encoder on open-domain QA. The gain is in-domain, and the next finding sets its limit.',
            claimId: 'context_retrieval-28',
            check: { statement: 'Trained on in-domain questions, a 2020 BERT-based dual encoder beat BM25 in top-20 passage accuracy on open-domain QA.', verdict: 'True' },
            badge: 'In-domain, 2020 BERT-based dual encoder',
        },
        {
            heading: 'BM25 against a dense retriever from another domain',
            text: 'But what if the retriever learned one domain and your documents come from another? BM25 keyword search is a robust zero-shot baseline, and dense retrievers trained on one domain often underperform it on another. This held for 2021 and 2022 retrievers on 18 English datasets, and the row does not name the retrievers. It was replicated in 11 languages, and in Dutch in 2024.',
            claimId: 'context_retrieval-27',
            check: { statement: 'For 2021 and 2022 retrievers, dense retrievers trained on one domain beat BM25 on every other domain tested.', verdict: 'False' },
            badge: 'Out of domain, 2021 and 2022 retrievers',
            withMyth: true,
        },
        {
            heading: 'Newer embedding models against BM25, zero-shot',
            text: 'So are the newer embedding models past this problem? Newer general-purpose embedding models can beat BM25 zero-shot, but in a 2024 Dutch benchmark only the larger dense models did. E5, in 2022, was the first unsupervised model to beat BM25 on BEIR. Smaller multilingual models in 2024 still did not, and the row does not name them.',
            claimId: 'context_retrieval-29',
            check: { statement: 'In a 2024 Dutch benchmark, the smaller dense models beat BM25 zero-shot.', verdict: 'False' },
            badge: 'Zero-shot, E5 2022 and Dutch 2024',
        },
    ],
    myth: {
        claimId: 'context_retrieval-48',
        heading: 'The myth of the dense win',
        text: 'The belief goes like this: dense embedding search always beats keyword search. We searched the research for this belief and found it contradicted. It was contradicted out of domain and outside English.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Trained on in-domain questions, by how many points did a dense retriever beat BM25 in top-20 passage accuracy?',
                min: 0, max: 50, low: 9, high: 19, unit: 'points', claimId: 'context_retrieval-28',
                reveal: '9 to 19 points, for a 2020 BERT-based dual encoder on open-domain QA.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team builds search over internal support tickets, written in Dutch. A teammate has a dense retriever trained on English web questions and a small multilingual embedding model, and says that keyword search is obsolete. You also have a set of your own questions that you could train a retriever on. What do you do?',
        hook: true,
        options: [
            {
                text: 'Drop BM25 and use the dense retriever trained on English web questions, because dense search wins in any domain.',
                claimId: 'context_retrieval-27',
                feedback: 'The finding "BM25 against a dense retriever from another domain" rules this out.',
            },
            {
                text: 'Never train a dense retriever on your own questions, because in-domain training gains nothing over BM25.',
                claimId: 'context_retrieval-28',
                feedback: 'The finding "A dense retriever against BM25, in its own domain" rules this out.',
            },
            {
                text: 'Use the small multilingual embedding model with no training, because every newer embedding model beats BM25 zero-shot.',
                claimId: 'context_retrieval-29',
                feedback: 'The finding "Newer embedding models against BM25, zero-shot" rules this out.',
            },
            {
                text: 'Start with BM25 as the baseline, and keep a dense retriever only where it beats BM25 on your own questions.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to combine keyword and dense retrieval.',
        seeLessonId: 'keyword-and-dense-together',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.keywordAndDenseTogether = {
    id: 'keyword-and-dense-together',
    area: 'context_retrieval',
    title: 'Keyword and dense together',
    claimIds: ['context_retrieval-30', 'context_retrieval-31', 'context_retrieval-76'],
    headings: {
        idea: 'Two Searches, One Pick?',
        show: 'Which Side Did Better',
        apply: 'Combining Retrievers',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team tested keyword search against dense search, and each one won on some of your questions. Picking one now feels like picking a favorite child. Do you have to pick, and if not, how do you put the two together? This lesson looks at combined retrieval, reranking, and embedding models built for one language, in studies from 2021 to 2026.',
    show: {
        illustrative: false,
        alt: 'Sort three comparisons. Combining keyword and dense retrieval outperformed either alone, most clearly out of domain and outside English, for 2021 to 2023 retrievers and commercial embedding APIs. Reranking the top BM25 results with a neural model was an effective, budget-friendly design, often better than using the neural model as the first-stage retriever, on BEIR in 2021, for 2023 embedding APIs on English, and in a 2024 Dutch replication. Language-specialized embedding models gave no measurable retrieval advantage over the leading general ones, in one 2026 Turkish study of five embedding models.',
        // QUIZ-768. The lineup is the recap: one card for each finding, in the finding order. Each card states its own two sides.
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides on retrieval. Did the first side do better, or did it not win out?',
            bins: ['The first one often did better', 'The first one did not win out'],
            cards: [
                { label: 'Keyword and dense retrieval combined, against either alone', bin: 0, result: 'Combined retrieval outperformed either alone, most clearly out of domain and outside English, 2021 to 2023 retrievers and commercial embedding APIs.' },
                { label: 'A neural model reranking the top BM25 results, against that model as the first-stage retriever', bin: 0, result: 'Reranking was often better and budget-friendly, on BEIR in 2021, for 2023 embedding APIs on English, and in a 2024 Dutch replication.' },
                { label: 'Language-specialized embedding models, against the leading general ones', bin: 1, result: 'No measurable retrieval advantage, in one 2026 Turkish study of five embedding models.' },
            ],
        },
    },
    // QUIZ-768. From the reader's own case (two searches), to a cheaper design, to the choice of embedding model.
    findings: [
        {
            heading: 'Keyword and dense together, against either alone',
            text: 'You have a keyword search and a dense one, so do you have to pick? Combining keyword and dense retrieval outperforms either alone, most clearly out of domain and outside English. This held for 2021 to 2023 retrievers and commercial embedding APIs, and the row does not name the retrievers or the APIs. One study found a 20.4 percent relative gain over the dense model and 9.54 percent over the keyword model.',
            claimId: 'context_retrieval-30',
            check: { statement: 'For 2021 to 2023 retrievers and commercial embedding APIs, combining keyword and dense retrieval did worse than either one alone.', verdict: 'False' },
            badge: '2021 to 2023 retrievers and embedding APIs',
        },
        {
            heading: 'Reranking BM25 results, against a neural first stage',
            text: 'What if you cannot afford to run a neural model over every document? Reranking the top BM25 results with a neural model is an effective, budget-friendly design, often better than using the neural model as the first-stage retriever. This held on BEIR in 2021, for 2023 embedding APIs on English, and in a 2024 Dutch replication, and the row does not name the models. Reranking costs more compute per query than first-stage retrieval.',
            claimId: 'context_retrieval-31',
            check: { statement: 'In 2021 to 2024 studies, a neural model reranking top BM25 results often beat that model as first stage.', verdict: 'True' },
            badge: 'BEIR 2021, APIs 2023, Dutch 2024',
        },
        {
            heading: 'Language-specialized embedding models, against leading general ones',
            text: 'So should you hunt for an embedding model built for your language? Language-specialized embedding models gave no measurable retrieval advantage over the leading general ones. One 2026 Turkish study found this with five embedding models and paired tests over 9,000 graded answers, and the row does not name the models. The first finding shows where language does matter: the combined search helped most clearly outside English.',
            claimId: 'context_retrieval-76',
            check: { statement: 'In one 2026 Turkish study, language-specialized embedding models beat the leading general ones.', verdict: 'False' },
            badge: 'One 2026 Turkish study, five models',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team searches Turkish support documents with a dense retriever alone. You have the budget to run a neural model on a small share of the documents for each query, and a teammate wants a Turkish-only embedding model. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep dense retrieval alone, because adding keyword search does not help outside English.',
                claimId: 'context_retrieval-30',
                feedback: 'The finding "Keyword and dense together, against either alone" rules this out.',
            },
            {
                text: 'Run the neural model as the first-stage retriever, because reranking the top BM25 results does no better.',
                claimId: 'context_retrieval-31',
                feedback: 'The finding "Reranking BM25 results, against a neural first stage" rules this out.',
            },
            {
                text: 'Switch to the Turkish-only embedding model, because a model built for the language retrieves better.',
                claimId: 'context_retrieval-76',
                feedback: 'The finding "Language-specialized embedding models, against leading general ones" rules this out.',
            },
            {
                text: 'Combine keyword and dense search, rerank the top results with the neural model, and keep a leading general embedding model unless it loses on your own questions.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover where extra retrieval effort pays.',
        seeLessonId: 'where-retrieval-effort-pays',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz768Lessons = [exports.howToJudgeARetrievalSystem, exports.keywordSearchAsTheBaseline, exports.keywordAndDenseTogether];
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
                min: 0, max: 100, low: 15, high: 21, unit: '%', claimId: 'context_retrieval-34',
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
    bossFight: {
        notCovered: 'This lesson does not cover how the vector index trades speed against quality.',
        seeLessonId: 'the-index-sets-speed-not-quality',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz769Lessons = [exports.whereRetrievalEffortPays, exports.whatAnEmbeddingMisses, exports.theLimitOfOneVector];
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
    bossFight: {
        notCovered: 'This lesson does not cover how to choose a chunk size.',
        seeLessonId: 'no-best-chunk-size',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz770Lessons = [exports.theIndexSetsSpeedNotQuality, exports.readingAVectorSearchBenchmark, exports.preparationBeforeTheChunker];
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
    bossFight: {
        notCovered: 'This lesson does not cover whether semantic chunking is worth its extra cost.',
        seeLessonId: 'is-semantic-chunking-worth-it',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz771Lessons = [exports.noBestChunkSize, exports.chunkingMovesTheScore, exports.splitsThatFollowStructure];
// ---- QUIZ-772: lessons 19 to 21. Its batch replaces the empty array below. ----
exports.semanticChunkingWorthIt = {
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
    bossFight: {
        notCovered: 'This lesson does not cover how near misses compare with unrelated passages for 2024 open models.',
        seeLessonId: 'near-misses-hurt-most',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz772Lessons = [exports.semanticChunkingWorthIt, exports.whatEachChunkCarries, exports.morePassagesThenWorseAnswers];
// ---- QUIZ-773: lessons 22 to 24, Context Selection. ----
exports.nearMissesHurtMost = {
    id: 'near-misses-hurt-most',
    area: 'context_retrieval',
    title: 'Which page did the damage',
    claimIds: ['context_retrieval-80', 'context_retrieval-10', 'context_retrieval-78'],
    // QUIZ-1415. The player pulls the page that misleads the bot. The rest of the text stays out of sight until QUIZ-1419.
    bet: { saidIn: 'Said while building a help bot', belief: 'Give it more pages. More can\'t hurt.' },
    play: {
        toy: 'pull-a-page',
        study: 'Tests on open models found the same: pages that seem relevant but don\'t hold the answer hurt more than unrelated ones.',
        claimId: 'context_retrieval-10',
        note: 'The shop is made up. The studies are from 2024.',
    },
    decide: {
        who: 'Leo',
        ask: 'The bot still tells people 30 days. The search sends it the 10 closest pages. Should I send 20, so the right one is always in there?',
        job: {
            title: 'Ten questions about returns',
            unit: 'answered right',
            before: { label: 'With the old pages', good: 5 },
            after: { label: 'Without them', good: 9 },
        },
        options: [
            {
                text: 'Take the old refund pages out of the search.',
                reply: 'Done. It says 14 days now, and the search still sends 10 pages.',
                right: true,
            },
            {
                text: 'Send 20. The right page will be in there.',
                reply: 'It was in there already. Now the refund pages from two and three years ago are in there too, and it quotes those.',
            },
            {
                text: 'Drop Careers and Store hours. They\'re useless.',
                reply: 'They\'re gone, and it still says 30 days. It never used those.',
            },
        ],
        walkedIn: 'More pages can\'t hurt.',
        leaving: 'Watch out for the page that looks right and isn\'t.',
    },
    prove: ['context_retrieval-10', 'context_retrieval-80'],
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
                min: 0, max: 100, low: 60, high: 60, unit: '%', claimId: 'context_retrieval-80',
                reveal: 'Over 60 percent of queries had at least one in the top 10.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your assistant takes the ten passages that score highest on similarity and sends them all to a small open model. Many questions from your users are vague. A teammate says that the top ten are safe because they all look on topic, and that a step that picks among them is wasted work. What do you do?',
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
    order: ['bet', 'play', 'decide', 'close', 'sources'],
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
    bossFight: {
        notCovered: 'This lesson does not cover duplicate passages in the retrieved context.',
        seeLessonId: 'duplicates-and-diversity',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz773Lessons = [exports.nearMissesHurtMost, exports.fewerTokensBetterAnswers, exports.compressingWhatYouRetrieved];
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
                min: 0, max: 100, low: 17, high: 47, unit: '%', claimId: 'context_retrieval-125',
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
    bossFight: {
        notCovered: 'This lesson does not cover how much of an advertised context window a model really uses.',
        seeLessonId: 'the-advertised-window-and-the-real-one',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz774Lessons = [exports.duplicatesAndDiversity, exports.retrieveLessAttachLess, exports.lostInTheMiddle];
// ---- QUIZ-775: lessons 28 to 30, Long Context & Placement. ----
exports.theAdvertisedWindowAndTheRealOne = {
    id: 'the-advertised-window-and-the-real-one',
    area: 'context_retrieval',
    title: 'The advertised window and the real one',
    claimIds: ['context_retrieval-17', 'context_retrieval-19', 'context_retrieval-45'],
    headings: {
        idea: 'The Number on the Box',
        show: 'What the Window Really Held',
        apply: 'Sizing a Long Input',
        close: 'Boss fight',
    },
    idea: 'Suppose that a model card promises a long context window, and your documents fit inside it with room to spare. So you paste the whole input in and expect the model to read all of it with the same care. The window on the box is a bit like the top speed on a car dashboard: a number that you rarely see on the road. This lesson looks at how much of an advertised window a model really uses, and what input length alone does to accuracy, in studies from 2024 and 2025.',
    show: {
        illustrative: false,
        alt: 'A model\'s effective context is far shorter than its advertised window: of 17 models that claimed 32K tokens or more, only half performed satisfactorily at 32K, in the 2024 RULER results, replicated in 2025, and the row does not name the models. Input length alone degraded performance by 13.9 to 85 percent even when the model retrieved every relevant fact, and even when the extra tokens were whitespace, in one 2025 study of five open and closed models, including GPT-4o, on math, QA and code, all within the claimed window.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-775. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The advertised window against the effective one', 'Of 17 models that claimed 32K tokens or more, only half performed satisfactorily at 32K', 'Models not named, RULER 2024, replicated in 2025'],
                ['Input length alone, with every relevant fact retrieved', 'Performance down by 13.9 to 85 percent, even with whitespace as the extra tokens', 'Five open and closed models, including GPT-4o, on math, QA and code, one 2025 study'],
            ],
            claimIds: ['context_retrieval-17', 'context_retrieval-19'],
        },
    },
    // QUIZ-775. From the reader's own case (the advertised window), to what length alone does inside the window.
    findings: [
        {
            heading: 'The advertised window against the effective one',
            text: 'Does a model use the whole window that it claims? A model\'s effective context is far shorter than its advertised window: of 17 models that claimed 32K tokens or more, only half performed satisfactorily at 32K. These are the 2024 RULER results, and the row does not name the models. A 2025 replication found that 11 of 13 models that claimed 128K fell below half their short-context score at 32K. A 20-model study found that only a few of the newest models held accuracy above 64K.',
            claimId: 'context_retrieval-17',
            check: { statement: 'Of 17 models that claimed 32K tokens or more, only half performed satisfactorily at 32K.', verdict: 'True' },
            badge: 'Advertised windows, 2024 and 2025 studies',
            withMyth: true,
        },
        {
            heading: 'Input length alone, with every relevant fact retrieved',
            text: 'But what if the model finds every fact that it needs? Input length alone degrades performance by 13.9 to 85 percent, even when the model retrieves every relevant fact, and even when the extra tokens are whitespace. One 2025 study found this across five open and closed models, including GPT-4o, on math, QA and code, and the row does not name the other four. Every input stayed within the claimed window of its model.',
            claimId: 'context_retrieval-19',
            check: { statement: 'When the extra tokens were whitespace, input length did not change performance.', verdict: 'False' },
            badge: 'Input length, GPT-4o and four others, 2025',
            aside: {
                heading: 'Reciting the evidence first',
                text: 'In the same study, reciting the evidence before answering recovered up to 4 percent.',
            },
        },
    ],
    myth: {
        claimId: 'context_retrieval-45',
        heading: 'The myth of the full window',
        text: 'The belief goes like this: a model uses its whole advertised context window equally well. We searched the research for this belief. We found it contradicted across three benchmarks of 2024 and 2025 models.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'With every relevant fact retrieved, by how much did input length alone degrade performance?',
                min: 0, max: 100, low: 13.9, high: 85, unit: '%', claimId: 'context_retrieval-19',
                reveal: '13.9 to 85 percent, in one 2025 study of five open and closed models, including GPT-4o.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team plans to send whole 100K-token contracts to a model that claims a 128K window. One teammate says that inside the window the model reads every token equally well. Another says that length does not matter as long as the model finds the facts that it needs. What do you do?',
        hook: true,
        options: [
            {
                text: 'Send the whole contract, because a model uses its advertised window in full.',
                claimId: 'context_retrieval-17',
                feedback: 'The finding "The advertised window against the effective one" rules this out.',
            },
            {
                text: 'Add context freely, because length alone does not hurt once the model retrieves every relevant fact.',
                claimId: 'context_retrieval-19',
                feedback: 'The finding "Input length alone, with every relevant fact retrieved" rules this out.',
            },
            {
                text: 'Test the model on your own task at the input length that you plan to send, and cut what the task does not need.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover where to place passages in a real retrieval pipeline.',
        seeLessonId: 'placement-in-a-real-pipeline',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.placementInARealPipeline = {
    id: 'placement-in-a-real-pipeline',
    area: 'context_retrieval',
    title: 'Placement in a real pipeline',
    claimIds: ['context_retrieval-43', 'context_retrieval-84', 'context_retrieval-85', 'context_retrieval-144', 'context_retrieval-110'],
    headings: {
        idea: 'Where the Passages Sit',
        show: 'What Placement Changed',
        apply: 'Ordering Retrieved Passages',
        close: 'Boss fight',
    },
    idea: 'Suppose that you read about lost in the middle, and you want to fix it in your own retrieval pipeline. The plan sounds tidy: put the best passages where the model looks hardest, and the answers improve. Every team has a favorite trick for this, and some tricks even come with numbers. This lesson looks at the fixes for position that work at inference time, what happens to reordering in a real retriever-fed pipeline, and what decides which source a model cites, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Calibrating attention or permuting the documents across several runs and voting improved long-context accuracy by up to 15 and 24 points, in 2024 studies on open models and on GPT-4 and Claude 3 Opus era models. In real retrieval pipelines, reordering passages to suit the model\'s position bias did no better than random shuffling, in a 2025 study on three benchmarks, and a 2026 reproduction found that idealized position results do not always transfer to retriever-fed pipelines on current LLMs, and the row does not name the models. With the right document fixed in first place, answers still changed substantially across orderings of the other documents, in one 2026 study, top-5 retrieval on three QA datasets with open models. When two retrieved sources compete, topical relevance and list position decide which one a model cites first, in one 2026 study over six LLMs.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-775. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Inference-time fixes for positional bias', 'Long-context accuracy up by up to 15 and 24 points, at extra computation', 'Open models, and GPT-4 and Claude 3 Opus era models, 2024'],
                ['Reordering passages in a real pipeline', 'No better than random shuffling', 'Models not named, 2025 study'],
                ['The right document first, and the order of the rest', 'Answers still changed substantially', 'Open models, not named, one 2026 study, top-5 retrieval on three QA datasets'],
                ['Two competing sources', 'Topical relevance and list position decide which one is cited first, formatting edits little', 'Six LLMs, not named, one 2026 study'],
            ],
            claimIds: ['context_retrieval-43', 'context_retrieval-84', 'context_retrieval-85', 'context_retrieval-144'],
        },
    },
    // QUIZ-775. From the reader's own case (a fix for position), to the limit of that fix in a real pipeline, to the order of the rest, to which source gets cited.
    findings: [
        {
            heading: 'Inference-time fixes for positional bias',
            text: 'Can you cut positional bias without retraining the model? Positional bias can be reduced at inference time: calibrating attention or permuting the documents across several runs and voting improved long-context accuracy by up to 15 and 24 points. The 2024 studies behind this tested open models and GPT-4 and Claude 3 Opus era models. Both methods cost extra computation.',
            claimId: 'context_retrieval-43',
            check: { statement: 'In 2024 studies, calibrating attention or permuting documents and voting improved long-context accuracy.', verdict: 'True' },
            badge: 'Inference-time fixes, 2024 studies',
        },
        {
            heading: 'Reordering passages against random shuffling in a real pipeline',
            text: 'So does reordering the passages for position hold up once a real retriever feeds the model? In real retrieval pipelines, reordering passages to suit the model\'s position bias did no better than random shuffling, because distracting passages also sit at the favored ranks. A 2025 study found this on three benchmarks, and a 2026 reproduction found that idealized position results do not always transfer to retriever-fed pipelines on current LLMs. The row does not name the models.',
            claimId: 'context_retrieval-84',
            check: { statement: 'In real retrieval pipelines, reordering passages for position bias beat random shuffling.', verdict: 'False' },
            badge: 'Real pipelines, a 2025 study',
            withMyth: true,
        },
        {
            heading: 'The right document first, and the order of the rest',
            text: 'What if you just put the right document in first place? With the right document fixed in first place, answers still changed substantially across orderings of the other retrieved documents. One 2026 study found this with top-5 retrieval on three QA datasets, with open models that the row does not name. So the order of the other passages still moved the answer.',
            claimId: 'context_retrieval-85',
            check: { statement: 'With the right document fixed first, the order of the other documents did not change the answers.', verdict: 'False' },
            badge: 'Right document first, open models, 2026',
        },
        {
            heading: 'Topical relevance and list position against formatting edits',
            text: 'And when two retrieved sources compete, which one does the model cite? When two retrieved sources compete, topical relevance and list position decide which one a model cites first, and formatting edits have little effect. One 2026 study ran 252,000 trials over six LLMs, with the source order counterbalanced. The row does not name the six models.',
            claimId: 'context_retrieval-144',
            check: { statement: 'When two retrieved sources competed, formatting edits decided which one a model cited first.', verdict: 'False' },
            badge: 'Competing sources, six LLMs, 2026',
        },
    ],
    myth: {
        claimId: 'context_retrieval-110',
        heading: 'The myth of the middle as the main problem',
        text: 'The belief goes like this: lost in the middle is the main problem to fix in a production retrieval pipeline. We searched the research for this belief and found it contradicted. A 2025 study names the effect as prominent in controlled settings and finds it marginal in real pipelines.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Two inference-time fixes for positional bias improved long-context accuracy. Up to how many points was the larger gain?',
                min: 0, max: 50, low: 24, high: 24, unit: 'points', claimId: 'context_retrieval-43',
                reveal: 'Up to 24 points, in 2024 studies on open models and on GPT-4 and Claude 3 Opus era models.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your pipeline retrieves the top five passages for each question, and the answers are uneven. One teammate says that nothing at inference time reduces positional bias, and another wants to reorder the passages so that the best ones sit where the model looks hardest. A third says that once the right document is first, the rest does not matter, and a fourth wants to bold the source that the model must cite. What do you do?',
        hook: true,
        options: [
            {
                text: 'Accept the uneven answers, because no inference-time method reduces positional bias.',
                claimId: 'context_retrieval-43',
                feedback: 'The finding "Inference-time fixes for positional bias" rules this out.',
            },
            {
                text: 'Reorder the passages to suit the model\'s position bias, and call the problem solved.',
                claimId: 'context_retrieval-84',
                feedback: 'The finding "Reordering passages against random shuffling in a real pipeline" rules this out.',
            },
            {
                text: 'Put the right document first, and stop testing the order of the rest.',
                claimId: 'context_retrieval-85',
                feedback: 'The finding "The right document first, and the order of the rest" rules this out.',
            },
            {
                text: 'Bold the source that the model must cite, so that it cites that one first.',
                claimId: 'context_retrieval-144',
                feedback: 'The finding "Topical relevance and list position against formatting edits" rules this out.',
            },
            {
                text: 'Measure the answers across several orderings of your own retrieved passages, and find the passages that distract the model before you tune positions.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover why a near-perfect needle test score can overstate long-context ability.',
        seeLessonId: 'what-a-needle-test-misses',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatANeedleTestMisses = {
    id: 'what-a-needle-test-misses',
    area: 'context_retrieval',
    title: 'What a needle test misses',
    claimIds: ['context_retrieval-18', 'context_retrieval-20', 'context_retrieval-21', 'context_retrieval-50'],
    headings: {
        idea: 'A Sea of Green',
        show: 'What the Needle Test Missed',
        apply: 'Testing Long-Context Ability',
        close: 'Boss fight',
    },
    idea: 'Suppose that a vendor shows you a needle-in-a-haystack chart for its model: a sea of green, near perfect at every length. You plan to give that model long contracts and ask it questions about them. If the model can find one odd sentence in a huge input, surely it can read your contract? This lesson looks at what a needle score overstates, and whether reasoning or sampling more answers rescues a long input, in studies from 2024 and 2025.',
    show: {
        illustrative: false,
        alt: 'A near-perfect needle-in-a-haystack score overstates long-context ability, because the test lets the model match the needle literally, in two independent 2024 and 2025 benchmarks, and GPT-4o fell from 99.3 to 69.7 percent at 32K once the lexical overlap was removed. Reasoning models and chain-of-thought prompting did not rescue long-context retrieval, and reasoning models were more easily distracted, in two 2025 benchmarks of 2024 and 2025 reasoning models. Self-consistency degraded performance on long-context tasks instead of improving it, in one 2024 study across several models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-775. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A near-perfect needle score', 'Overstates long-context ability, because the test lets the model match the needle literally', 'Two 2024 and 2025 benchmarks, GPT-4o for the figure'],
                ['Reasoning models and chain-of-thought', 'Do not rescue long-context retrieval, and reasoning models were more easily distracted', '2024 and 2025 reasoning models, not named, two 2025 benchmarks'],
                ['Self-consistency on long-context tasks', 'Degrades performance instead of improving it', 'Several models, not named, one 2024 study'],
            ],
            claimIds: ['context_retrieval-18', 'context_retrieval-20', 'context_retrieval-21'],
        },
    },
    // QUIZ-775. From the reader's own case (the needle score), to the usual fix (reasoning), to the next fix (sampling more answers).
    findings: [
        {
            heading: 'A near-perfect needle score against literal matching',
            text: 'What does a near-perfect needle score tell you? A near-perfect needle-in-a-haystack score overstates long-context ability, because the test lets the model match the needle literally. Two independent benchmarks from 2024 and 2025 found this. GPT-4o fell from 99.3 to 69.7 percent at 32K once the lexical overlap was removed.',
            claimId: 'context_retrieval-18',
            check: { statement: 'GPT-4o kept its needle score at 32K once the lexical overlap was removed.', verdict: 'False' },
            badge: 'Needle tests, 2024 and 2025 benchmarks',
            withMyth: true,
        },
        {
            heading: 'Reasoning models and chain-of-thought on long-context retrieval',
            text: 'Can a model that thinks before it answers fix the problem? Reasoning models and chain-of-thought prompting do not rescue long-context retrieval, and reasoning models were more easily distracted. Two 2025 benchmarks found this, across 2024 and 2025 reasoning models. The row does not name the models.',
            claimId: 'context_retrieval-20',
            check: { statement: 'Chain-of-thought prompting rescued long-context retrieval.', verdict: 'False' },
            badge: 'Reasoning models, two 2025 benchmarks',
        },
        {
            heading: 'Self-consistency on long-context tasks',
            text: 'What about sampling several answers and taking the most common one? Self-consistency, sampling several answers and taking the most common, degrades performance on long-context tasks instead of improving it. One 2024 study found this across several models, and the row does not name them. The degradation grew with context length and with smaller models, and it did not depend on prompt format.',
            claimId: 'context_retrieval-21',
            check: { statement: 'On long-context tasks, self-consistency degraded performance instead of improving it.', verdict: 'True' },
            badge: 'Self-consistency, several models, 2024',
        },
    ],
    myth: {
        claimId: 'context_retrieval-50',
        heading: 'The myth of the passed needle test',
        text: 'The belief goes like this: a near-perfect needle-in-a-haystack score shows that a model handles long context. We searched the research for this belief. We found it contradicted by two benchmarks built to test exactly this.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Your team picked a model for long contract review because its needle-in-a-haystack scores were near perfect. On real contracts, its answers miss facts that sit deep in the text. The team then switched on chain-of-thought, and tried sampling five answers and taking the most common one, and neither helped. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The prompt log', text: 'The team tried three prompt formats, and the answers missed the same facts in each one.' },
            { label: 'The vendor test', text: 'In the vendor needle test, the needle uses the same words as the question.' },
            {
                label: 'The needle benchmarks', claimId: 'context_retrieval-18',
                text: 'A near-perfect needle-in-a-haystack score overstates long-context ability, because the test lets the model match the needle literally, in two 2024 and 2025 benchmarks.',
            },
            {
                label: 'The reasoning benchmarks', claimId: 'context_retrieval-20',
                text: 'Reasoning models and chain-of-thought prompting do not rescue long-context retrieval, in two 2025 benchmarks of 2024 and 2025 reasoning models.',
            },
            {
                label: 'The self-consistency study', claimId: 'context_retrieval-21',
                text: 'Self-consistency degrades performance on long-context tasks instead of improving it, in one 2024 study.',
            },
        ],
        suspects: ['The prompt format', 'Too few sampled answers', 'No reasoning step', 'A needle score that the model earned by literal matching'],
        culprit: 3,
        solution: 'A needle score that the model earned by literal matching. The prompt log rules out the prompt format. The self-consistency study rules out sampling as the fix, because self-consistency degraded long-context performance instead of improving it, and the reasoning benchmarks rule out a missing reasoning step. The vendor needle repeats the words of the question, and the needle benchmarks show that such a test overstates long-context ability.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You choose a model for questions about long contracts, and the vendor shows a near-perfect needle-in-a-haystack score. One teammate says that if retrieval from the long input is weak, a reasoning model with chain-of-thought will fix it. Another wants to sample several answers and keep the most common one. What do you do?',
        hook: true,
        options: [
            {
                text: 'Choose the model on its needle score, because a near-perfect score shows real long-context ability.',
                claimId: 'context_retrieval-18',
                feedback: 'The finding "A near-perfect needle score against literal matching" rules this out.',
            },
            {
                text: 'Move to a reasoning model with chain-of-thought, so that it rescues retrieval from the long contracts.',
                claimId: 'context_retrieval-20',
                feedback: 'The finding "Reasoning models and chain-of-thought on long-context retrieval" rules this out.',
            },
            {
                text: 'Sample several answers and keep the most common one, so that the long-context answers improve.',
                claimId: 'context_retrieval-21',
                feedback: 'The finding "Self-consistency on long-context tasks" rules this out.',
            },
            {
                text: 'Test the model on your own long contracts, with questions whose words do not repeat the text of the answer.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-775. The plan Overlap link to sampling-many-chains wins over the chain to long-context-or-retrieval.
    bossFight: {
        notCovered: 'This lesson does not cover self-consistency on reasoning tasks.',
        seeLessonId: 'sampling-many-chains',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz775Lessons = [exports.theAdvertisedWindowAndTheRealOne, exports.placementInARealPipeline, exports.whatANeedleTestMisses];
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
            prompt: 'Which side did better in its studies?',
            bins: ['The first one did better', 'The second one did better', 'Neither won in general'],
            cards: [
                { label: 'Retrieval, against long context with enough resources, on average for question answering, Gemini-1.5 and GPT-4, 2024', bin: 1, result: 'Long context did better on average, and retrieval cost far less.' },
                { label: 'Long context, against retrieval, across 2023 to 2025 models', bin: 2, result: 'Neither won in general: the choice depended on model size, long-context ability, context length, task type and the retrieved chunks.' },
                { label: 'Retrieval, against no retrieval, at 4K, 32K and 128K windows, Llama2-70B and Llama3-70B-based models', bin: 0, result: 'Retrieval improved the results at each window size tested, in 2023 and 2024.' },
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
            text: 'Does a bigger window make retrieval pointless? Retrieval improves a model\'s results regardless of its context window size. This held for Llama2-70B at 4K and 32K in 2023, and for Llama3-70B-based models at 32K and 128K in 2024. The windows tested were 4K, 32K and 128K tokens, on these 70B models.',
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
        text: 'The belief goes like this: long-context models make retrieval augmentation unnecessary. We searched the research for this belief and found it contradicted. The belief is the stated motivation of several 2024 and 2025 comparisons, and none found long context winning in general.',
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
                min: 0, max: 300, low: 160, high: 160, unit: '%', claimId: 'context_retrieval-104',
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
    bossFight: {
        notCovered: 'This lesson does not cover what happens when the whole repository goes into the context.',
        seeLessonId: 'the-whole-repository-is-too-much',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz776Lessons = [exports.longContextOrRetrieval, exports.whatLongContextCosts, exports.contextFromTheRestOfTheRepository];
// ---- QUIZ-777: lessons 34 and 35, Code & Repository Context. ----
exports.theWholeRepositoryIsTooMuch = {
    id: 'the-whole-repository-is-too-much',
    area: 'context_retrieval',
    title: 'The whole repository is too much',
    claimIds: ['context_retrieval-101', 'context_retrieval-102', 'context_retrieval-39', 'context_retrieval-100'],
    headings: {
        idea: 'Pour In the Whole Repository',
        show: 'What More Code Context Did',
        apply: 'Choosing Code Context',
        close: 'Boss fight',
    },
    idea: 'Suppose that your code assistant gets things wrong because it cannot see the rest of the project. The obvious fix is to give it everything: the window is huge, so pour the whole repository in, like packing the entire house for a weekend trip. Does more repository context make a code model better, and how much of what it retrieves does it actually use? This lesson looks at whole-repository context, what coding agents retrieve, and selective retrieval for code completion, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Even with the whole repository in context, frontier models struggled on repository-level tasks, and longer contexts did not consistently help, in three 2025 and 2026 benchmarks. Coding agents retrieved context favoring recall over precision and used much less of what they explored, in one 2026 benchmark with four frontier LLMs and five coding agents, which the row does not name. Much of the cross-file context retrieved for code completion was unhelpful or harmful, and retrieving only when needed kept quality while cutting inference time by up to 70 percent, in two studies on 2024 and 2025 code models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-777. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The whole repository in context', 'Frontier models struggled on repository-level tasks, and longer contexts did not consistently help', 'Frontier models, three 2025 and 2026 benchmarks'],
                ['The context that coding agents retrieve', 'Recall over precision, much less of it used, and only marginal retrieval gains from elaborate scaffolding', 'Four frontier LLMs and five coding agents, 2026'],
                ['Cross-file context for code completion', 'Much of it unhelpful or harmful, and retrieving only when needed kept quality while cutting inference time by up to 70 percent', '2024 and 2025 code models, two studies'],
            ],
            claimIds: ['context_retrieval-101', 'context_retrieval-102', 'context_retrieval-39'],
        },
    },
    // QUIZ-777. From the reader's own case (everything in context), to what an agent retrieves, to retrieving only when needed.
    findings: [
        {
            heading: 'The whole repository in front of a frontier model',
            text: 'Does a frontier model do well once it can see the whole repository? Even with the whole repository in context, frontier models struggle on repository-level tasks, and longer contexts did not consistently help. Three independent 2025 and 2026 benchmarks found this. GPT-5 passed 37.57 percent of masked-file reconstructions in the full-context setting, and the best of seven models reached 69.1 percent even with oracle context. The row names GPT-5 for its figure, and it does not name the seven models.',
            claimId: 'context_retrieval-101',
            check: { statement: 'With the whole repository in context, frontier models did well on repository-level tasks.', verdict: 'False' },
            badge: 'Whole repository, three 2025 and 2026 benchmarks',
            withMyth: true,
        },
        {
            heading: 'What coding agents retrieve against what they use',
            text: 'And if an agent goes out and finds the context for itself? Coding agents retrieve context favoring recall over precision, and they use much less of what they explore. Elaborate scaffolding gives only marginal retrieval gains. One 2026 benchmark found this on 1,136 issue tasks in eight languages, with human-annotated gold context, four frontier LLMs and five coding agents, and the row does not name them.',
            claimId: 'context_retrieval-102',
            check: { statement: 'Coding agents used nearly all of the context that they explored.', verdict: 'False' },
            badge: 'Coding agents, one 2026 benchmark',
        },
        {
            heading: 'Retrieving every time against retrieving when needed',
            text: 'So should a completion tool fetch cross-file context on every request? Much of the cross-file context retrieved for code completion is unhelpful or harmful. Retrieving only when needed keeps quality while cutting inference time by up to 70 percent. Two studies found this on 2024 and 2025 code models over RepoEval and CrossCodeEval, and the row does not name the models.',
            claimId: 'context_retrieval-39',
            check: { statement: 'For code completion, retrieving only when needed kept quality and cut inference time.', verdict: 'True' },
            badge: 'Code completion, 2024 and 2025 code models',
        },
    ],
    myth: {
        claimId: 'context_retrieval-100',
        heading: 'The myth of the bigger context',
        text: 'The belief goes like this: more repository context, up to the whole repository, makes a code model better at repository tasks. Give it the whole repository. We searched the research for this belief and found it contradicted. Longer contexts did not consistently help, and long-context models given the entire repository struggled.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Retrieving cross-file context only when needed kept the quality of code completion. Up to how much did it cut inference time?',
                min: 0, max: 100, low: 70, high: 70, unit: '%', claimId: 'context_retrieval-39',
                reveal: 'Up to 70 percent, in two studies on 2024 and 2025 code models.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team builds a code completion tool for a large repository, on a frontier model with a long window. One teammate wants to put the whole repository in every prompt. Another wants a coding agent with elaborate scaffolding to explore the repository, and to trust that it uses what it finds. What do you do?',
        hook: true,
        options: [
            {
                text: 'Put the whole repository in every prompt, because a frontier model does well when it sees every file.',
                claimId: 'context_retrieval-101',
                feedback: 'The finding "The whole repository in front of a frontier model" rules this out.',
            },
            {
                text: 'Let the agent explore, because it uses what it retrieves, and more scaffolding gives much better retrieval.',
                claimId: 'context_retrieval-102',
                feedback: 'The finding "What coding agents retrieve against what they use" rules this out.',
            },
            {
                text: 'Retrieve cross-file context for every completion, because all retrieved context helps.',
                claimId: 'context_retrieval-39',
                feedback: 'The finding "Retrieving every time against retrieving when needed" rules this out.',
            },
            {
                text: 'Retrieve cross-file context only when a completion needs it, and measure quality and inference time on your own repository.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover which kinds of code context help a model most.',
        seeLessonId: 'structure-over-similar-code',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.structureOverSimilarCode = {
    id: 'structure-over-similar-code',
    area: 'context_retrieval',
    title: 'Structure over similar code',
    claimIds: ['context_retrieval-88', 'context_retrieval-124', 'context_retrieval-89', 'context_retrieval-40', 'context_retrieval-112'],
    headings: {
        idea: 'The Code That Looks Most Like the Task',
        show: 'Which Code Context Did Better',
        apply: 'Choosing Code Context',
        close: 'Boss fight',
    },
    idea: 'Suppose that your tool generates code inside a large repository, and you have to choose what goes into the prompt. The easy answer is a similarity search: find the code that looks most like the task and paste it in, the way you copy the nearest function and rename a few things. But is the most similar code the best context, or does the model need something else? This lesson looks at similar code against in-file context, API information, code structure and static analysis, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Sort four pairs of code context by which side did better. For repository-level code generation, in-file context and API information helped, while retrieved similar code often added noise and cut results by up to 15 percent, in one 2025 study on 2024 code LLMs. For project-specific completion, the project\'s internal API information beat similar code in one 2025 study, and a second 2025 study found that similar code added noise. Context that follows code structure beat similarity-only retrieval for repository-level code generation, in four 2024 to 2026 studies with models up to DeepSeek-V3. File-level dependencies from static analysis were more cost-effective than retrieval augmentation for repository-level completion, in one 2024 study, and the two methods were complementary.',
        // QUIZ-777. The lineup is the recap: one card for each finding, in the finding order.
        graphic: {
            kind: 'lineup',
            prompt: 'Each card names two kinds of code context. Which side did better, in its study?',
            bins: ['The first one did better', 'The second one did better'],
            cards: [
                { label: 'Retrieved similar code, against in-file context and API information', bin: 1, result: 'In-file context and API information helped, and similar code often added noise, in one 2025 study on 2024 code LLMs.' },
                { label: 'Internal API information, against similar code', bin: 0, result: 'The API information won for project-specific completion in one 2025 study, and a second found that similar code added noise.' },
                { label: 'Context that follows code structure, against similarity-only retrieval', bin: 0, result: 'Structure won for repository-level code generation, in four 2024 to 2026 studies with models up to DeepSeek-V3.' },
                { label: 'Cost-effectiveness: file-level dependencies, against retrieval augmentation', bin: 0, result: 'The dependencies were more cost-effective in one 2024 study, and the two methods were complementary.' },
            ],
        },
    },
    // QUIZ-777. From the reader's own case (similar code), to API information, to code structure, to static analysis beside retrieval.
    findings: [
        {
            heading: 'Retrieved similar code against in-file context and API information',
            text: 'Does the most similar code make a good prompt? For repository-level code generation, in-file context and API information help. Retrieved similar code, in contrast, often adds noise and cut results by up to 15 percent. One 2025 study found this on two benchmarks with 2024 code LLMs, and the row does not name the models.',
            claimId: 'context_retrieval-88',
            check: { statement: 'Retrieved similar code never cut the results of repository-level code generation.', verdict: 'False' },
            badge: 'Similar code, 2024 code LLMs, 2025',
            withMyth: true,
        },
        {
            heading: 'Internal API information against similar code',
            text: 'So what should a project-specific completion retrieve instead? For project-specific completion, retrieving the project\'s internal API information beats retrieving similar code. A 2025 study found a 22.72 percent relative gain in exact match, on CrossCodeEval and a new benchmark free of leaked imports. A second 2025 study found that similar code added noise, and the row does not name the models of either study.',
            claimId: 'context_retrieval-124',
            check: { statement: 'For project-specific completion, similar code beat the project\'s internal API information.', verdict: 'False' },
            badge: 'Project APIs, two 2025 studies',
        },
        {
            heading: 'Context that follows code structure against similarity-only retrieval',
            text: 'What about the shape of the code itself? Context that follows code structure, such as types, call chains and dependencies, beats similarity-only retrieval for repository-level code generation. Four independent 2024 to 2026 studies found this on Java, Rust and Python benchmarks, with code and general models up to DeepSeek-V3. Each study proposes its own method, so the gain varies from 14 to 60 percent relative. The row names DeepSeek-V3, and it does not name the other models.',
            claimId: 'context_retrieval-89',
            check: { statement: 'Similarity-only retrieval beat context that follows types, call chains and dependencies.', verdict: 'False' },
            badge: 'Code structure, four 2024 to 2026 studies',
        },
        {
            heading: 'File-level dependencies against retrieval augmentation',
            text: 'And do you have to choose between static analysis and retrieval? Putting file-level dependencies from static analysis into the prompt improved repository-level completion and was more cost-effective than retrieval augmentation. One 2024 study found this on several code LLMs over CrossCodeEval, and the row does not name them. The two methods were complementary, not alternatives.',
            claimId: 'context_retrieval-40',
            check: { statement: 'File-level dependencies from static analysis and retrieval augmentation were complementary.', verdict: 'True' },
            badge: 'Static analysis, CrossCodeEval, 2024',
        },
    ],
    myth: {
        claimId: 'context_retrieval-112',
        heading: 'The myth of the nearest neighbor',
        text: 'The belief goes like this: the most similar code in the repository is the best context for generating new code. Find the code that looks most like the task, and put it in the prompt. We searched the research for this belief and found it contradicted. Retrieved similar code degraded results by up to 15 percent, and structure-following context beat similarity-only retrieval.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'For repository-level code generation, retrieved similar code often added noise. Up to how much did it cut results?',
                min: 0, max: 100, low: 15, high: 15, unit: '%', claimId: 'context_retrieval-88',
                reveal: 'Up to 15 percent, in one 2025 study on 2024 code LLMs.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team builds a tool that generates project-specific code inside a large repository. One teammate wants to fill the prompt with the most similar code that a similarity search finds, and nothing else. Another wants static analysis, but only as a full replacement for retrieval. What do you do?',
        hook: true,
        options: [
            {
                text: 'Fill the prompt with the most similar code, because retrieved similar code does not hurt the result.',
                claimId: 'context_retrieval-88',
                feedback: 'The finding "Retrieved similar code against in-file context and API information" rules this out.',
            },
            {
                text: 'Retrieve similar code rather than the project\'s internal API information, because similar code tells the model more.',
                claimId: 'context_retrieval-124',
                feedback: 'The finding "Internal API information against similar code" rules this out.',
            },
            {
                text: 'Keep similarity-only retrieval, because types, call chains and dependencies add nothing over it.',
                claimId: 'context_retrieval-89',
                feedback: 'The finding "Context that follows code structure against similarity-only retrieval" rules this out.',
            },
            {
                text: 'Use static analysis only in place of retrieval augmentation, because the two methods do not work together.',
                claimId: 'context_retrieval-40',
                feedback: 'The finding "File-level dependencies against retrieval augmentation" rules this out.',
            },
            {
                text: 'Give the model in-file context, the project\'s API information and the dependencies that static analysis finds, and test similar code before you keep it.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the project APIs that a model makes up.',
        seeLessonId: 'apis-your-project-does-not-have',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz777Lessons = [exports.theWholeRepositoryIsTooMuch, exports.structureOverSimilarCode];
// ---- QUIZ-778: lessons 36 and 37, Code & Repository Context. ----
exports.cuttingAndOrderingCodeContext = {
    id: 'cutting-and-ordering-code-context',
    area: 'context_retrieval',
    title: 'Cutting and ordering code context',
    claimIds: ['context_retrieval-37', 'context_retrieval-92', 'context_retrieval-91', 'context_retrieval-52'],
    headings: {
        idea: 'How to Cut the Code You Send',
        show: 'What the Cut, the Order and the Mix Changed',
        apply: 'Sending Code Context',
        close: 'Boss fight',
    },
    idea: 'Suppose that your completion tool retrieves code from the rest of the repository, and you must decide how to cut it up and what to send. Most of us would cut along functions, because a function is the unit that we think in. The order of the files feels like a detail that nobody will ever notice. This lesson looks at how the cut, the order and the mix of code context changed completion quality, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'For retrieval-augmented code completion, splitting code by function underperformed other chunking by 3.57 to 5.64 points, and the amount of cross-file context mattered more than chunk size, in one controlled 2026 study with four retrievers and five generators that the row does not name. The order of files and the granularity of what is retrieved changed completion quality, not only the amount, in one 2025 study on Python that names no model. In production for over 10,000 developers, combining dependency context with similar-code context raised completion acceptance by 18 percent within a 200 ms budget and with a quarter of the baseline tokens, in one 2026 industrial report at Ant Group that names no model.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-778. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Function chunks against other chunking, for code completion', 'Function chunks underperformed by 3.57 to 5.64 points, and the amount of cross-file context mattered more than chunk size', 'One 2026 study, four retrievers and five generators, not named'],
                ['File order and granularity, for code completion', 'Changed quality, not only the amount', 'One 2025 study on Python, models not named'],
                ['Dependency plus similar-code context, in production', 'Completion acceptance up 18 percent, within a 200 ms budget and with a quarter of the baseline tokens', 'One 2026 report at Ant Group, model not named'],
            ],
            claimIds: ['context_retrieval-37', 'context_retrieval-92', 'context_retrieval-91'],
        },
    },
    // QUIZ-778. From the reader's own case (how to cut the code), to the order and granularity, to a production test of the mix.
    findings: [
        {
            heading: 'Function chunks against other chunking for code completion',
            text: 'How should you cut the code that retrieval hands to a completion model? For retrieval-augmented code completion, splitting code by function underperforms other chunking by 3.57 to 5.64 points, and the amount of cross-file context matters more than chunk size. One controlled 2026 study found this over 864 settings with four retrievers and five generators, and the row does not name the models. The study measured code completion, not other code tasks.',
            claimId: 'context_retrieval-37',
            check: { statement: 'For retrieval-augmented code completion, splitting code by function beat the other chunking.', verdict: 'False' },
            badge: 'Code completion, one 2026 study',
            withMyth: true,
        },
        {
            heading: 'File order and granularity against the amount of context',
            text: 'Is the amount of context the only thing to tune? For code completion, the order of files in the context and the granularity of what is retrieved change quality, not only the amount. One 2025 study in the ASE Context Collection Challenge on Python found this, and the row does not name the models. In that study, static-analysis chunks beat whole files by 6 percent and no context by 16 percent.',
            claimId: 'context_retrieval-92',
            check: { statement: 'In one 2025 study, the granularity of the retrieved code changed completion quality.', verdict: 'True' },
            badge: 'Order and granularity, Python, 2025',
        },
        {
            heading: 'Dependency plus similar-code context in production',
            text: 'Does any of this hold up outside a benchmark? In production for over 10,000 developers, combining dependency context with similar-code context raised completion acceptance by 18 percent within a 200 ms budget and with a quarter of the baseline tokens. This comes from one 2026 industrial report at Ant Group, with a one-week A/B test of 80,000 requests, and the row does not name the model. It is one company and one week of requests, so it shows what worked there, not a rule for every codebase.',
            claimId: 'context_retrieval-91',
            check: { statement: 'At Ant Group, combining dependency and similar-code context raised completion acceptance with a quarter of the baseline tokens.', verdict: 'True' },
            badge: 'Production A/B test, Ant Group, 2026',
        },
    ],
    myth: {
        claimId: 'context_retrieval-52',
        heading: 'The myth of the function chunk',
        text: 'The belief goes like this: functions are the best unit to chunk code into for retrieval. A function has a name, a start and an end, so it looks like the natural chunk. We searched the research for this belief and found it contradicted. One controlled study calls its result contrary to intuition, and notes that practitioner recommendations are inconsistent.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'For retrieval-augmented code completion, by how many points did splitting code by function underperform other chunking?',
                min: 0, max: 20, low: 3.57, high: 5.64, unit: 'points', claimId: 'context_retrieval-37',
                reveal: '3.57 to 5.64 points, in one controlled 2026 study.',
            },
            {
                question: 'In production for over 10,000 developers, by how much did combining dependency context with similar-code context raise completion acceptance?',
                min: 0, max: 100, low: 18, high: 18, unit: '%', claimId: 'context_retrieval-91',
                reveal: '18 percent, within a 200 ms budget, in one 2026 industrial report at Ant Group.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team adds repository context to its code completion tool. The plan is to chunk the code by function, paste the retrieved files in any order, and send similar code alone. A teammate says that the cut and the order hardly matter, so the plan can ship as it is. What do you do?',
        hook: true,
        options: [
            {
                text: 'Chunk the code by function, because function chunks beat other chunking for completion.',
                claimId: 'context_retrieval-37',
                feedback: 'The finding "Function chunks against other chunking for code completion" rules this out.',
            },
            {
                text: 'Paste the files in any order, because only the amount of context changes the quality.',
                claimId: 'context_retrieval-92',
                feedback: 'The finding "File order and granularity against the amount of context" rules this out.',
            },
            {
                text: 'Send similar code alone, because adding dependency context did not raise acceptance in production.',
                claimId: 'context_retrieval-91',
                feedback: 'The finding "Dependency plus similar-code context in production" rules this out.',
            },
            {
                text: 'Compare function chunks with other chunking, test the file order, send dependency and similar-code context together, and measure acceptance in your own repository.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover documentation for a library that the model did not learn.',
        seeLessonId: 'documentation-for-an-unfamiliar-library',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.documentationForAnUnfamiliarLibrary = {
    id: 'documentation-for-an-unfamiliar-library',
    area: 'context_retrieval',
    title: 'Documentation for an unfamiliar library',
    claimIds: ['context_retrieval-120', 'context_retrieval-121', 'context_retrieval-122', 'context_retrieval-123'],
    headings: {
        idea: 'A Library the Model Never Read',
        show: 'What Retrieved Documentation Did',
        apply: 'Retrieving Documentation',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team writes code against an internal library, or against a public one that is too new for any model to know. The model still writes the calls with full confidence, like a tourist who reads a map of the wrong city. The usual fix is to retrieve the documentation and put it in the context. This lesson looks at what retrieved documentation buys, which part of a page helps most, and where it still falls short, in studies from 2022 to 2026.',
    show: {
        illustrative: false,
        alt: 'Retrieving API documentation let a code model use libraries it was not trained on, with large gains, in three studies from 2022 to 2026 on CodeT5 and GPT-Neo through 2025 LLMs, and the row does not name the 2025 LLMs. In retrieved API documentation, example code helped a model most, more than descriptions or parameter lists, in two 2026 studies that name no model. Even with accurate API documentation in context, models still misused private-library APIs, because documentation tells them what to call more than how, in two 2026 studies on three or more mainstream LLMs that the row does not name. When retrieved documentation described an API change, models often kept the outdated usage they learned in training, in one 2026 study of 11 models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-778. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Retrieved API documentation, for a library the model was not trained on', 'Lets a code model use the library, with large gains', 'CodeT5 and GPT-Neo through 2025 LLMs, three studies, 2022 to 2026'],
                ['Example code against descriptions and parameter lists', 'Example code helps a model most', 'Two 2026 studies, models not named'],
                ['Accurate documentation of a private library', 'Models still misuse the APIs: documentation tells them what to call more than how', 'Two 2026 studies, three or more mainstream LLMs, not named'],
                ['Documentation of an API change', 'Models often keep the outdated usage they learned in training', 'One 2026 study, 11 models, not named'],
            ],
            claimIds: ['context_retrieval-120', 'context_retrieval-121', 'context_retrieval-122', 'context_retrieval-123'],
        },
    },
    // QUIZ-778. From the reader's own case (docs or no docs), to the part of the page, to the limits: accurate docs, then a changed API.
    findings: [
        {
            heading: 'Retrieved API documentation for a library the model did not learn',
            text: 'Can a model write code for a library that it never saw in training? Retrieving API documentation lets a code model use libraries it was not trained on, with large gains. Three independent studies from 2022 to 2026 found this, on CodeT5 and GPT-Neo through 2025 LLMs, and the row does not name the 2025 LLMs. Across the three studies, the gains ranged from 52 percent relative pass@1 to 83 to 220 percent on less-common Python libraries.',
            claimId: 'context_retrieval-120',
            check: { statement: 'Retrieved API documentation let code models use libraries that they were not trained on.', verdict: 'True' },
            badge: 'Libraries not in training, 2022 to 2026',
        },
        {
            heading: 'Example code against descriptions and parameter lists',
            text: 'Which part of a documentation page does the work? In retrieved API documentation, example code helps a model most, more than descriptions or parameter lists. The row rests on two 2026 studies: one on four less-common Python libraries and 1,017 APIs, and one where the complexity, readability and correctness of the examples decided the gain across five private-library benchmarks. The row names no model for either study.',
            claimId: 'context_retrieval-121',
            check: { statement: 'In retrieved API documentation, parameter lists helped a model more than example code.', verdict: 'False' },
            badge: 'Example code, two 2026 studies',
        },
        {
            heading: 'Accurate documentation of a private library',
            text: 'So does accurate documentation solve the problem? Even with accurate API documentation in context, models still misuse private-library APIs, because documentation tells them what to call more than how. Two 2026 studies found this on three or more mainstream LLMs with oracle documentation retrieval, and the row does not name the models. Oracle retrieval means that the right documentation was in the context, so the misuse is not a search failure.',
            claimId: 'context_retrieval-122',
            check: { statement: 'With accurate documentation in context, models still misused private-library APIs.', verdict: 'True' },
            badge: 'Private libraries, oracle documentation, 2026',
        },
        {
            heading: 'Documentation of an API change against what the model learned',
            text: 'And what if the library changed after the model was trained? When retrieved documentation describes an API change, models often keep the outdated usage they learned in training. One 2026 study tested 11 models on 270 real API updates across eight Python libraries, and the row does not name the models. Without full documentation, 42.55 percent of the code ran, and with structured documentation, 66.36 percent ran.',
            claimId: 'context_retrieval-123',
            check: { statement: 'When the retrieved documentation described an API change, models always dropped the outdated usage.', verdict: 'False' },
            badge: 'API updates, 11 models, 2026',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your team added retrieval of API documentation for its private library. The generated code now calls the right functions, but it often calls them the wrong way. A teammate says that no documentation can help a model with a library that it never learned. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The retrieval log', text: 'For each failed task, the documentation page of the right API was in the context.' },
            { label: 'The documentation review', text: 'The team checked the retrieved pages against the library. They are accurate, and the API did not change since the last release.' },
            { label: 'The pages', text: 'The retrieved pages hold descriptions and parameter lists, and no example code.' },
            {
                label: 'The documentation studies', claimId: 'context_retrieval-120',
                text: 'Retrieving API documentation lets a code model use libraries it was not trained on, with large gains.',
            },
            {
                label: 'The example studies', claimId: 'context_retrieval-121',
                text: 'In retrieved API documentation, example code helps a model most, more than descriptions or parameter lists.',
            },
            {
                label: 'The private-library studies', claimId: 'context_retrieval-122',
                text: 'Even with accurate API documentation in context, models still misuse private-library APIs, because documentation tells them what to call more than how.',
            },
            {
                label: 'The API update study', claimId: 'context_retrieval-123',
                text: 'When retrieved documentation describes an API change, models often keep the outdated usage they learned in training.',
            },
        ],
        suspects: ['A retriever that missed the right page', 'Documentation of a changed API', 'A model that cannot use a library it did not learn', 'Pages that say what to call but show no example of how'],
        culprit: 3,
        solution: 'Pages that say what to call but show no example of how. The retrieval log rules out the retriever, and the documentation review rules out a changed API. The documentation studies show that retrieved documentation lets a model use a library that it did not learn. The private-library studies find misuse even with accurate documentation, because documentation tells a model what to call more than how. The example studies find that example code helps a model most. That leaves the pages with no example code as the likely suspect.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team wants a code assistant to write calls against its private library, which no model learned, and the library changed its API last month. The plan is to retrieve only the parameter lists, and to trust the output once the documentation is accurate and current. A teammate says that documentation cannot help a model with a library that it never saw, so you can skip retrieval. What do you do?',
        hook: true,
        options: [
            {
                text: 'Skip retrieval, because documentation cannot help a model with a library that it did not learn.',
                claimId: 'context_retrieval-120',
                feedback: 'The finding "Retrieved API documentation for a library the model did not learn" rules this out.',
            },
            {
                text: 'Retrieve only the parameter lists, because example code adds nothing over them.',
                claimId: 'context_retrieval-121',
                feedback: 'The finding "Example code against descriptions and parameter lists" rules this out.',
            },
            {
                text: 'Trust the output once the documentation is accurate, because accurate documentation stops the misuse.',
                claimId: 'context_retrieval-122',
                feedback: 'The finding "Accurate documentation of a private library" rules this out.',
            },
            {
                text: 'Expect the model to follow the documentation of the changed API, because it drops the usage that it learned in training.',
                claimId: 'context_retrieval-123',
                feedback: 'The finding "Documentation of an API change against what the model learned" rules this out.',
            },
            {
                text: 'Retrieve the documentation with its example code, run the generated code against the library, and check each call to the changed API.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover why a model writes old API usage, and what a prompt can fix.',
        seeLessonId: 'code-for-an-old-api',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz778Lessons = [exports.cuttingAndOrderingCodeContext, exports.documentationForAnUnfamiliarLibrary];
