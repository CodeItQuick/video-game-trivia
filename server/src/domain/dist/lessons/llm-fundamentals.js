"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz762Lessons = exports.whereReasoningModelsBreak = exports.howLongToLetItThink = exports.quiz761Lessons = exports.biggerIsNotBetterAtEverything = exports.abilitiesThatSeemToJump = exports.theSameNameADifferentModel = exports.quiz760Lessons = exports.debatingModels = exports.whatMakesAModelGiveWay = exports.pushbackAcrossTurns = exports.quiz759Lessons = exports.whereAgreementComesFrom = exports.checkingItsOwnWork = exports.betterSignalsOfConfidence = exports.quiz758Lessons = exports.probabilitiesOrWords = exports.howSureAModelSaysItIs = exports.whatTheReaderBelieves = exports.quiz757Lessons = exports.referencesThatDoNotExist = exports.sayingIDoNotKnow = exports.apisYourProjectDoesNotHave = exports.quiz756Lessons = exports.codeForAnOldApi = exports.packagesThatDoNotExist = exports.memorizedOrGeneralized = exports.quiz755Lessons = exports.aIsBButNotBIsA = exports.howOftenAFactWasSeen = exports.likelyTextOverRightText = exports.quiz754Lessons = exports.howTextBecomesTokens = exports.choosingEachToken = exports.manyAttemptsAndAWayToPick = exports.quiz753Lessons = exports.oneRunIsOneDraw = exports.temperatureZeroStillVaries = exports.whatTemperatureChanges = void 0;
// The lessons of How LLMs Work, in ten batches (E53). The plan is
// docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md.
// ---- QUIZ-753: lessons 1 to 3, Sampling & Reproducibility. ----
exports.whatTemperatureChanges = {
    id: 'what-temperature-changes',
    area: 'llm_fundamentals',
    title: 'What temperature changes',
    claimIds: ['llm_fundamentals-06', 'llm_fundamentals-07', 'llm_fundamentals-41', 'llm_fundamentals-61'],
    bet: { saidIn: 'Said in a code review', belief: 'Turn the temperature down and it gets smarter.' },
    play: {
        toy: 'temperature',
        study: 'In 2024, nine models took multiple-choice problems at temperatures from 0 to 1. Their accuracy didn\'t change significantly.',
        claimId: 'llm_fundamentals-06',
        note: 'The dial is a toy. The study is real.',
    },
    decide: {
        who: 'Sam',
        ask: 'The nightly job writes a script and runs it. It\'s at 1.2, and 6 of the last 10 crashed. Do I turn it down?',
        job: {
            title: 'The nightly script',
            unit: 'scripts ran',
            before: { label: 'At 1.2', good: 4 },
            after: { label: 'At 0.2', good: 9 },
        },
        options: [
            {
                text: 'Leave it. Temperature didn\'t change the exam score.',
                reply: 'I left it at 1.2, and another six crashed last night. An exam answer is one pick. A script is hundreds of them, and one odd one breaks it.',
            },
            {
                text: 'Turn it down, then run it again.',
                reply: 'It\'s at 0.2 now, and 9 of 10 ran. I\'d have said it got smarter.',
                right: true,
            },
            {
                text: 'Turn it up, so the model thinks harder.',
                reply: 'At 1.5, nine crashed. It didn\'t think harder. It just picked stranger words.',
            },
        ],
        walkedIn: 'Low means smarter.',
        leaving: 'Low means steadier. Use it where one odd pick breaks things.',
    },
    prove: ['llm_fundamentals-06', 'llm_fundamentals-07', 'llm_fundamentals-41'],
    headings: {
        idea: 'One dial, several effects',
        show: 'What moved with the temperature',
        apply: 'Setting the temperature',
        close: 'Boss fight',
    },
    idea: 'Suppose that you set the temperature of a model call, and you want to know what the setting buys you. You may have heard that a low temperature makes a model careful and a high one makes it creative, like a developer after a third coffee. The studies tell a narrower story, and it depends on the task and on what you measure. This lesson looks at what temperature changed in accuracy, in code and in agreement between runs, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Sort five measures by what happened when the temperature went up. Multiple-choice accuracy from 0.0 to 1.0 in a 2024 study and annotation accuracy for GPT-4.1-mini in 2026 showed no clear change. Failing code for GPT-era models and agreement between runs for GPT-4.1-mini got worse. The best temperature for accuracy depended on the skill tested, in a 2025 study.',
        // QUIZ-753. The lineup is the recap: one card for each finding, plus the flat accuracy that the -61 boundary states.
        graphic: {
            kind: 'lineup',
            prompt: 'Raise the temperature. What happened to each measure in its study?',
            bins: ['It got worse', 'No clear change', 'It depends on the skill'],
            cards: [
                { label: 'Multiple-choice accuracy, 0.0 to 1.0, a 2024 study', bin: 1, result: 'No statistically significant effect on accuracy.' },
                { label: 'Failing and non-executable code, GPT-era models', bin: 0, result: 'Higher temperature raised the rate.' },
                { label: 'The best temperature for accuracy, a 2025 study', bin: 2, result: 'The best setting depended on the skill tested.' },
                { label: 'Agreement between repeated runs, GPT-4.1-mini, 2026', bin: 0, result: 'Agreement fell. It was excellent only at 0.2 and below.' },
                { label: 'Annotation accuracy, GPT-4.1-mini, 2026', bin: 1, result: 'Accuracy stayed flat across nine temperatures.' },
            ],
        },
    },
    // QUIZ-753. From the reader's own case (accuracy), to code, to the limit of one setting, to what temperature does move.
    findings: [
        {
            heading: 'Does temperature move accuracy?',
            text: 'Does a lower temperature give you more right answers? In a 2024 study of nine popular models with five prompting techniques, changing temperature from 0.0 to 1.0 had no statistically significant effect on accuracy. The study used multiple-choice problem solving, so the result does not carry to open-ended code. The row counts the models but does not name them.',
            claimId: 'llm_fundamentals-06',
            check: { statement: 'On multiple-choice problems, accuracy rose sharply as temperature fell from 1.0 to 0.0.', verdict: 'False' },
            badge: 'Multiple choice, nine models, 2024',
        },
        {
            heading: 'What happens when the model writes code?',
            text: 'What happens when the model writes code? For code generation, higher temperature raises the rate of failing and non-executable code, and single-attempt correctness is best below a temperature of about 0.5. This held for GPT-era models on Python tasks, from 2024 to 2025. One study looked at 14,742 generated segments, and another tested ChatGPT bug fixes at temperatures 0, 0.5 and 1.',
            claimId: 'llm_fundamentals-07',
            check: { statement: 'For code generation, higher temperature raised the rate of failing code.', verdict: 'True' },
            badge: 'Code, GPT-era models, 2024 to 2025',
        },
        {
            heading: 'Is there one best setting?',
            text: 'Is there one temperature that is best for every task? The temperature that gives the best accuracy depends on the skill being tested, so no single setting is best for every task. A 2025 study tested open models of 1B to 80B parameters across six capabilities, at temperatures from 0 to 2. Read it beside the multiple-choice result, where accuracy did not move between 0 and 1.',
            claimId: 'llm_fundamentals-41',
            check: { statement: 'One temperature gave the best accuracy for every skill tested.', verdict: 'False' },
            badge: 'Six capabilities, open models, 2025',
        },
        {
            heading: 'What temperature does move',
            text: 'So what does temperature move? Raising temperature lowers agreement between repeated runs far more than it lowers accuracy. In a 2026 study of GPT-4.1-mini on 450,000 annotations, accuracy stayed flat across nine temperatures. Agreement between runs was excellent at 0.2 and below, and over half of the outputs were unparsable at 2.0.',
            claimId: 'llm_fundamentals-61',
            check: { statement: 'Raising temperature lowered agreement between runs more than it lowered accuracy.', verdict: 'True' },
            badge: 'Agreement, GPT-4.1-mini, 2026',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'For code generation, below about what temperature was single-attempt correctness best?',
                min: 0, max: 2, low: 0.5, high: 0.5, unit: '', claimId: 'llm_fundamentals-07',
                reveal: 'About 0.5, for GPT-era models on Python tasks, 2024 to 2025.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your service makes two model calls: one writes a small Python function, and one labels support tickets. A teammate sets the temperature of both calls to 1.2 for variety, and says that temperature does not change accuracy anyway. What do you do?',
        options: [
            {
                text: 'Set 0 for a multiple-choice grader as well, because accuracy rises as temperature falls.',
                claimId: 'llm_fundamentals-06',
                feedback: 'The finding "Does temperature move accuracy?" rules this out.',
            },
            {
                text: 'Keep 1.2 for the code. Multiple-choice accuracy did not move, so code is safe too.',
                claimId: 'llm_fundamentals-07',
                feedback: 'The finding "What happens when the model writes code?" rules this out.',
            },
            {
                text: 'Find the one temperature that is best for every task, and use it for both calls.',
                claimId: 'llm_fundamentals-41',
                feedback: 'The finding "Is there one best setting?" rules this out.',
            },
            {
                text: 'Keep 1.2 for the labels. If accuracy stays flat, the labels repeat between runs too.',
                claimId: 'llm_fundamentals-61',
                feedback: 'The finding "What temperature does move" rules this out.',
            },
            {
                text: 'Use a low temperature for the code and for the labels, then test the setting on your own task.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover why output still varies at temperature 0.',
        seeLessonId: 'temperature-zero-still-varies',
    },
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.temperatureZeroStillVaries = {
    id: 'temperature-zero-still-varies',
    area: 'llm_fundamentals',
    title: 'Temperature zero still varies',
    claimIds: ['llm_fundamentals-08', 'llm_fundamentals-57', 'llm_fundamentals-62', 'llm_fundamentals-09'],
    headings: {
        idea: 'The same request, a different answer',
        show: 'What temperature 0 leaves',
        apply: 'Testing output at temperature 0',
        close: 'Boss fight',
    },
    idea: 'Suppose that you set temperature to 0 so that the same request gives the same answer every time. Then a test that passed yesterday fails today on the same input, and nobody changed a line. It feels as if the model is haunted. This lesson looks at what temperature 0 does and does not fix, and where the leftover variation comes from, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Temperature 0 reduced variation between runs but did not make output deterministic, for ChatGPT, the GPT-4 series, gpt-4o-mini and llama3.1-8b from 2023 to 2026. Under greedy decoding, output varied with batch size, GPU count and kernel reduction order, on open models served with vLLM and similar engines in 2025 to 2026. Serving nondeterminism flipped a small share of tokens, mostly where the top two candidates were close, in five open models in 2026.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and year'],
            // QUIZ-753. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Temperature 0', 'Less variation between runs, but not deterministic', 'ChatGPT, the GPT-4 series, gpt-4o-mini and llama3.1-8b, 2023 to 2026'],
                ['Greedy decoding on a serving system', 'Output varies with batch size, GPU count and kernel reduction order', 'Open models on vLLM and similar engines, 2025 to 2026'],
                ['Which tokens flip', 'A small share, mostly where the top two candidates are close', 'Five open models, 2026'],
            ],
            claimIds: ['llm_fundamentals-08', 'llm_fundamentals-57', 'llm_fundamentals-62'],
        },
    },
    // QUIZ-753. From the reader's own case (the setting), to the cause, to how much of the output it touches.
    findings: [
        {
            heading: 'Does temperature 0 fix the output?',
            text: 'Does temperature 0 give you the same output every time? Setting temperature to 0 reduces variation between runs, but it does not make output deterministic. Three independent studies found this on three model generations: ChatGPT in 2023, the GPT-4 series in 2023 to 2024, and gpt-4o-mini and llama3.1-8b in 2026.',
            claimId: 'llm_fundamentals-08',
            check: { statement: 'Temperature 0 makes the output of a model deterministic.', verdict: 'False' },
            badge: 'Temperature 0, three model generations',
            withMyth: true,
        },
        {
            heading: 'Where does the variation come from?',
            text: 'So where does the variation come from? Under greedy decoding, outputs still vary because the serving system changes floating-point arithmetic. The batch size, the GPU count and the kernel reduction order all play a part. Four independent analyses from 2025 to 2026 found this on open models served with vLLM and similar engines.',
            claimId: 'llm_fundamentals-57',
            check: { statement: 'Under greedy decoding, batch size on the server can change the output.', verdict: 'True' },
            badge: 'Serving-side arithmetic, 2025 to 2026',
            aside: {
                heading: 'How large it got',
                text: 'A 7B reasoning model varied by up to 9 percent in accuracy and 9,000 tokens in length with the GPU count, the GPU type and the batch size.',
            },
        },
        {
            heading: 'How much of the output changes?',
            text: 'Does that mean that every token is up for grabs? Serving nondeterminism flips only a small share of output tokens, mostly the ones whose top two candidates are close in probability. In 2026, five open models showed flips on 0.3 to 1.3 percent of decode steps, and a low margin between the top two logits predicted them. Small flips can still cascade.',
            claimId: 'llm_fundamentals-62',
            check: { statement: 'Serving nondeterminism flips most of the output tokens.', verdict: 'False' },
            badge: 'Token flips, five open models, 2026',
        },
    ],
    myth: {
        claimId: 'llm_fundamentals-09',
        heading: 'The myth of the fixed answer',
        text: 'The belief goes like this: temperature 0 makes a model return the same output every time. Set it once, and your tests and your logs repeat. We searched the research for this belief and found it contradicted. Every study that repeated identical requests at temperature 0 found variation.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Your nightly job sends the same prompt at temperature 0 to a model that you host with vLLM, and it stores the answer. On most nights the answer is the same, but on some nights a word or a whole paragraph differs. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The config history', text: 'Temperature was 0 on every run, and nobody changed the prompt.' },
            { label: 'The weights', text: 'The model weights have the same checksum on every night.' },
            { label: 'The traffic log', text: 'On the nights that differ, other jobs shared the server, so the requests ran in larger batches.' },
            {
                label: 'The temperature studies', claimId: 'llm_fundamentals-08',
                text: 'Temperature 0 reduces variation between runs but does not make output deterministic. The cause is on the serving side, not hidden sampling.',
            },
            {
                label: 'The serving analyses', claimId: 'llm_fundamentals-57',
                text: 'Under greedy decoding, outputs still vary because the serving system changes floating-point arithmetic: batch size, GPU count and kernel reduction order.',
            },
        ],
        suspects: ['Hidden sampling at temperature 0', 'A changed prompt', 'New model weights', 'The batch size on the server'],
        culprit: 3,
        solution: 'The batch size changed on the busy nights. The config rules out the prompt, the checksum rules out new weights, the studies rule out hidden sampling, and the serving analyses name batch size as a cause.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your regression test calls a model at temperature 0 and compares the output with a stored string, character for character. The test fails on some runs with no code change, and a teammate wants a fix today. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the exact-match test. Temperature 0 gives the same output every time, so a failure is a real change.',
                claimId: 'llm_fundamentals-08',
                feedback: 'The finding "Does temperature 0 fix the output?" rules this out.',
            },
            {
                text: 'Hunt for a hidden sampling setting. Greedy decoding gives one fixed output on any server.',
                claimId: 'llm_fundamentals-57',
                feedback: 'The finding "Where does the variation come from?" rules this out.',
            },
            {
                text: 'Drop the model call. If the output varies, every token is random.',
                claimId: 'llm_fundamentals-62',
                feedback: 'The finding "How much of the output changes?" rules this out.',
            },
            {
                text: 'Check what the output means, not each character, and run the test more than once before you call it a failure.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how much one run of a code task tells you.',
        seeLessonId: 'one-run-is-one-draw',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.oneRunIsOneDraw = {
    id: 'one-run-is-one-draw',
    area: 'llm_fundamentals',
    title: 'One run is one draw',
    claimIds: ['llm_fundamentals-10', 'llm_fundamentals-59', 'llm_fundamentals-60'],
    headings: {
        idea: 'One green run',
        show: 'What one run leaves out',
        apply: 'Measuring more than once',
        close: 'Boss fight',
    },
    idea: 'Suppose that you try a model on a coding task once, the tests pass, and you write it up as a result. One run feels like evidence, the way one green build feels like a working feature. This lesson asks how far one run of a model can carry a conclusion, and what else changes the number that you measure. The studies run from ChatGPT in 2023 to open-weight models in 2026.',
    show: {
        illustrative: false,
        alt: 'At default settings, ChatGPT in 2023 gave no two runs with equal test output on 47.56 to 75.76 percent of code tasks. The inference engine alone shifted a benchmark score by up to 16.6 points on open-weight models in 2026. Exact reproduction of output through a proprietary API is generally not possible, in a 2024 study and a 2026 analysis.',
        graphic: {
            kind: 'table',
            columns: ['What varied', 'Result', 'Models and year'],
            // QUIZ-753. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Repeated runs of one code task', 'No two runs gave equal test output on 47.56 to 75.76 percent of tasks', 'ChatGPT, 2023'],
                ['The inference engine alone', 'A benchmark score shifted by up to 16.6 points', 'Open-weight models, 2026'],
                ['Output through a proprietary API', 'Exact reproduction is generally not possible', 'A 2024 study and a 2026 analysis'],
            ],
            claimIds: ['llm_fundamentals-10', 'llm_fundamentals-59', 'llm_fundamentals-60'],
        },
    },
    // QUIZ-753. From the reader's own case (one run), to the engine under it, to the limit of any rerun through an API.
    findings: [
        {
            heading: 'How often do two runs agree?',
            text: 'How often does the same code task give the same result twice? At default settings, ChatGPT in 2023 gave no two runs with equal test output on 47.56 to 75.76 percent of code tasks. That was 829 problems across CodeContests, APPS and HumanEval. So a single run is a poor basis for a conclusion, and the source argues that LLM-based research must account for this.',
            claimId: 'llm_fundamentals-10',
            check: { statement: 'At default settings, ChatGPT gave the same test output on every run of most code tasks.', verdict: 'False' },
            badge: 'Repeated runs, ChatGPT, 2023',
        },
        {
            heading: 'Does the engine matter?',
            text: 'What if you run an open-weight model yourself, with the weights, the decoding settings and the hardware held fixed? The choice of inference engine alone can shift a benchmark score by up to 16.6 points. A 2026 study compared five engines, including vLLM, SGLang and llama.cpp, on open-weight models. Prefix caching, CUDA graphs and engine defaults drove the gap.',
            claimId: 'llm_fundamentals-59',
            check: { statement: 'With weights, settings and hardware fixed, the inference engine cannot change a score.', verdict: 'False' },
            badge: 'Inference engines, open-weight models, 2026',
            aside: {
                heading: 'Who reports the engine',
                text: 'Of 35,000 publications that the study surveyed, few reported the engine.',
            },
        },
        {
            heading: 'Can you reproduce it through an API?',
            text: 'Can you pin down one exact output through a proprietary model API? Exact reproduction through such an API is generally not possible. So output that you use as research data must be treated as a draw from a distribution. A 2026 analysis of sentiment classification and a 2024 benchmark study back this, and the 2024 study found that temperature 0 with a fixed seed still varied. The row does not name the models.',
            claimId: 'llm_fundamentals-60',
            check: { statement: 'Through a proprietary API, temperature 0 and a fixed seed give an exact repeat.', verdict: 'False' },
            badge: 'Proprietary APIs, 2024 and 2026',
            aside: {
                heading: 'The causes it names',
                text: 'The sources name four causes: sampling, silent updates, rounding and expert routing.',
            },
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'On what share of code tasks did no two ChatGPT runs give equal test output?',
                min: 0, max: 100, low: 47.56, high: 75.76, unit: '%', claimId: 'llm_fundamentals-10',
                reveal: '47.56 to 75.76 percent of code tasks, for ChatGPT at default settings in 2023.',
            },
            {
                question: 'By up to how many points did the inference engine alone shift a benchmark score?',
                min: 0, max: 50, low: 16.6, high: 16.6, unit: ' points', claimId: 'llm_fundamentals-59',
                reveal: 'Up to 16.6 points, across five engines on open-weight models in 2026.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You compare two prompts for a code assistant. Each prompt runs once on 20 tasks through a hosted API, and prompt B passes two more tasks. A colleague wants to confirm it on the open-weight version of the model, on another inference engine. What do you do?',
        hook: true,
        options: [
            {
                text: 'Pick prompt B. One run of each prompt is enough to compare them.',
                claimId: 'llm_fundamentals-10',
                feedback: 'The finding "How often do two runs agree?" rules this out.',
            },
            {
                text: 'Trust the rerun. With the same weights, any inference engine gives the same score.',
                claimId: 'llm_fundamentals-59',
                feedback: 'The finding "Does the engine matter?" rules this out.',
            },
            {
                text: 'Save the API settings, and rerun them later to reproduce the result exactly.',
                claimId: 'llm_fundamentals-60',
                feedback: 'The finding "Can you reproduce it through an API?" rules this out.',
            },
            {
                text: 'Run each prompt several times, report the spread, and record the engine and the date with the result.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to pick the best of many attempts with a test.',
        seeLessonId: 'many-attempts-and-a-way-to-pick',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz753Lessons = [exports.whatTemperatureChanges, exports.temperatureZeroStillVaries, exports.oneRunIsOneDraw];
// ---- QUIZ-754: lessons 4 and 5, Sampling & Reproducibility, and lesson 6, Tokens & Training. ----
exports.manyAttemptsAndAWayToPick = {
    id: 'many-attempts-and-a-way-to-pick',
    area: 'llm_fundamentals',
    title: 'Many attempts and a way to pick',
    claimIds: ['llm_fundamentals-11', 'llm_fundamentals-116', 'llm_fundamentals-75', 'llm_fundamentals-76'],
    headings: {
        idea: 'Ask again, and again',
        show: 'What picked the answer',
        apply: 'Picking among attempts',
        close: 'Boss fight',
    },
    idea: 'Suppose that one call to a model gets a problem wrong, so you ask again, and then again. Somewhere in the pile there may be a right answer, like a needle in a haystack that you paid for by the token. The question is how you find it, and whether more attempts help at all. This lesson looks at many attempts picked by a test, by a selection rule and by a plain vote, in studies from 2021 to 2026.',
    show: {
        illustrative: false,
        alt: 'Codex on HumanEval in 2021 solved 28.8 percent of problems with one sample and 70.2 percent with 100 samples, keeping one that passed the tests. With best-of-N selection, a small open model matched or beat a much larger one, such as GPT-4-Turbo, in a 2024 study. Without a verifier, a majority over many samples did not improve truthfulness, in a 2026 study.',
        graphic: {
            kind: 'table',
            columns: ['How one answer was picked', 'Result', 'Models and year'],
            // QUIZ-754. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Tests, from many samples', '28.8 percent of problems solved with one sample, 70.2 percent with 100', 'Codex on HumanEval, 2021'],
                ['A selection rule, best of N', 'A small model matched or beat a much larger one, such as GPT-4-Turbo', 'Open models of several sizes, 2024'],
                ['A majority, with no verifier', 'No gain in truthfulness', 'Several models on five benchmarks, 2026'],
            ],
            claimIds: ['llm_fundamentals-11', 'llm_fundamentals-116', 'llm_fundamentals-75'],
        },
    },
    // QUIZ-754. From the reader's own case (a test picks), to a rule that lets a small model keep up, to the limit with no verifier.
    findings: [
        {
            heading: 'How much do more attempts buy?',
            text: 'If one attempt at a coding problem fails, how much does the hundredth attempt buy you? Sampling many attempts and keeping one that passes the tests solves far more problems than one attempt. Codex on HumanEval in 2021 solved 28.8 percent of problems with one sample and 70.2 percent with 100. The tests do the picking, and each sample costs one model call and one test run.',
            claimId: 'llm_fundamentals-11',
            check: { statement: 'One sample and 100 samples, picked by the tests, solved about the same share of problems.', verdict: 'False' },
            badge: 'Picked by tests, Codex, 2021',
        },
        {
            heading: 'Can a small model keep up?',
            text: 'Do you need the biggest model, or can a small one keep up if it gets more tries? Sampling several answers and keeping the best by a selection rule lets a small model match or beat a much larger one, such as GPT-4-Turbo. One 2024 study found this for open models of several sizes with best-of-N selection. The selection rule is what makes it work.',
            claimId: 'llm_fundamentals-116',
            check: { statement: 'With a selection rule over several samples, a small model matched or beat a much larger one.', verdict: 'True' },
            badge: 'Best of N, open models, 2024',
        },
        {
            heading: 'What if nothing can check the answer?',
            text: 'What if the answer is a fact, and no test can check it? Where no verifier exists, sampling many answers and taking the majority does not improve truthfulness, because different models and samples make correlated errors. One 2026 study found this on five benchmarks, at up to 25 times the cost of one sample. The row counts several models but does not name them.',
            claimId: 'llm_fundamentals-75',
            check: { statement: 'With no verifier, a majority over many samples made the answers more truthful.', verdict: 'False' },
            badge: 'Majority with no verifier, 2026',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'llm_fundamentals-76',
        heading: 'The myth of the wise crowd',
        text: 'The belief goes like this: take the majority answer across several samples or several models, and you get a reliable signal of what is true. If most of the votes agree, the answer must be right. We searched the research for this belief and found it contradicted outside verifiable domains. Aggregation often amplified shared misconceptions, and confidence weighting did not help.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'With one sample for each problem, what share of HumanEval problems did Codex solve?',
                min: 0, max: 100, low: 28.8, high: 28.8, unit: '%', claimId: 'llm_fundamentals-11',
                reveal: '28.8 percent, for Codex on HumanEval in 2021.',
            },
            {
                question: 'With 100 samples, keeping one that passed the tests, what share did Codex solve?',
                min: 0, max: 100, low: 70.2, high: 70.2, unit: '%', claimId: 'llm_fundamentals-11',
                reveal: '70.2 percent, for Codex on HumanEval in 2021.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team runs a small open model for two jobs: it writes functions that have unit tests, and it answers factual questions from customers. The answers are often wrong, and a teammate wants a fix before the next release. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep one attempt for each function. More samples do not solve many more problems.',
                claimId: 'llm_fundamentals-11',
                feedback: 'The finding "How much do more attempts buy?" rules this out.',
            },
            {
                text: 'Move to a much larger model. A small model cannot keep up, however you pick its answers.',
                claimId: 'llm_fundamentals-116',
                feedback: 'The finding "Can a small model keep up?" rules this out.',
            },
            {
                text: 'Sample 20 answers to each customer question, and send the majority to make it more truthful.',
                claimId: 'llm_fundamentals-75',
                feedback: 'The finding "What if nothing can check the answer?" rules this out.',
            },
            {
                text: 'Sample several functions and keep one that passes the tests, and look for a real check of the facts instead of a vote.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover a majority vote over chains of reasoning.',
        seeLessonId: 'sampling-many-chains',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.choosingEachToken = {
    id: 'choosing-each-token',
    area: 'llm_fundamentals',
    title: 'Choosing each token',
    claimIds: ['llm_fundamentals-115', 'llm_fundamentals-118', 'llm_fundamentals-120', 'llm_fundamentals-119'],
    headings: {
        idea: 'One token at a time',
        show: 'Which method did better',
        apply: 'Choosing a decoding method',
        close: 'Boss fight',
    },
    idea: 'Suppose that a model has a score for each possible next token, and something must pick one. That something is the decoding method, and it runs once for every token of every answer, with no applause. Most of us leave it at the default and touch only the temperature. This lesson looks at greedy decoding, nucleus sampling, adaptive cut-offs, a temperature for each token and contrastive decoding, in studies from 2023 to 2025.',
    show: {
        illustrative: false,
        alt: 'Sort four comparisons by which side did better. Greedy decoding generally beat sampling for a single answer, in 2024 and 2025. An adaptive cut-off such as min-p kept more quality than nucleus sampling at high temperature, in 2024 and 2025. A temperature adapted per token beat one fixed temperature in generated code, in 2023. Contrastive decoding beat greedy decoding on reasoning for LLaMA-65B, in 2023.',
        // QUIZ-754. The lineup is the recap: one card for each finding, in the finding order. Each card states its own two sides.
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two methods. Which one did better in its study?',
            bins: ['The first one did better', 'The second one did better'],
            cards: [
                { label: 'Sampling, against greedy decoding, for a single answer', bin: 1, result: 'Greedy decoding generally did better, 2024 to 2025.' },
                { label: 'An adaptive cut-off such as min-p, against nucleus sampling at high temperature', bin: 0, result: 'The adaptive cut-off kept more quality, 2024 to 2025.' },
                { label: 'A temperature per token, against one fixed temperature, in generated code', bin: 0, result: 'The per-token temperature did better, code models, 2023.' },
                { label: 'Contrastive decoding, against greedy decoding, on reasoning', bin: 0, result: 'Contrastive decoding did better, LLaMA-65B, 2023.' },
            ],
        },
    },
    // QUIZ-754. From the reader's own case (one answer), to sampling at a high temperature, to a temperature per token, to a second model.
    findings: [
        {
            heading: 'Greedy or sampled?',
            text: 'Do you want one answer, and should the model take its most likely token each time or sample one? For a single answer, greedy decoding generally beats sampling, and high-temperature top-p or min-p sampling hurts precise tasks such as math. In 2024, open and closed models of several sizes showed this on many benchmarks. In 2025 work on math reasoning, the errors came from sampling at a few sensitive positions.',
            claimId: 'llm_fundamentals-115',
            check: { statement: 'For a single answer to a math task, high-temperature top-p sampling beat greedy decoding.', verdict: 'False' },
            badge: 'Greedy against sampling, 2024 to 2025',
        },
        {
            heading: 'What breaks at a high temperature?',
            text: 'What if you need sampling, and you turn the temperature up? Nucleus sampling grows incoherent at high temperature, and sampling methods that adapt the cut-off to the model\'s confidence keep more quality. In 2024, min-p showed this on the Mistral and Llama 3 families from 1B to 123B, and 2025 work on math reasoning with selective sampling backs it. Read it beside the first finding, because the comparison here is with nucleus sampling, not with greedy decoding.',
            claimId: 'llm_fundamentals-118',
            check: { statement: 'At high temperature, nucleus sampling stayed as coherent as an adaptive cut-off.', verdict: 'False' },
            badge: 'Adaptive cut-off, Mistral and Llama 3, 2024',
        },
        {
            heading: 'Does every token need one temperature?',
            text: 'Does every token of generated code need the same temperature? In generated code, a few hard tokens at the start of a block carry most of the uncertainty, so a temperature adapted per token beats one fixed temperature. One 2023 study found this for code models of several sizes on two code datasets. The row does not name the models.',
            claimId: 'llm_fundamentals-120',
            check: { statement: 'In generated code, one fixed temperature beat a temperature adapted per token.', verdict: 'False' },
            badge: 'Per-token temperature, code models, 2023',
        },
        {
            heading: 'What can a weaker model add?',
            text: 'Can a second, weaker model help a strong one choose its tokens? Choosing tokens by the gap between a strong and a weak model, called contrastive decoding, beats greedy decoding on reasoning. With it, LLaMA-65B outperformed GPT-3.5 on GSM8K. One 2023 study found this for LLaMA-65B on HellaSwag and GSM8K.',
            claimId: 'llm_fundamentals-119',
            check: { statement: 'Contrastive decoding beat greedy decoding on reasoning for LLaMA-65B.', verdict: 'True' },
            badge: 'Contrastive decoding, LLaMA-65B, 2023',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your service asks a model for one answer to a math word problem, and it also generates code. Both calls use top-p sampling at a high temperature, and a teammate asks you to tune the decoding before release. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep high-temperature sampling for the math answer. Sampling beats greedy decoding for a single answer.',
                claimId: 'llm_fundamentals-115',
                feedback: 'The finding "Greedy or sampled?" rules this out.',
            },
            {
                text: 'If you sample at a high temperature, keep nucleus sampling. It stays coherent at any temperature.',
                claimId: 'llm_fundamentals-118',
                feedback: 'The finding "What breaks at a high temperature?" rules this out.',
            },
            {
                text: 'Give every token of the code one fixed temperature. Each token carries the same uncertainty.',
                claimId: 'llm_fundamentals-120',
                feedback: 'The finding "Does every token need one temperature?" rules this out.',
            },
            {
                text: 'Keep a second model out of the decoding. A weaker model can only drag the strong one down.',
                claimId: 'llm_fundamentals-119',
                feedback: 'The finding "What can a weaker model add?" rules this out.',
            },
            {
                text: 'Use greedy decoding for the single math answer, and test an adaptive method before you sample the code at a high temperature.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how text is split into tokens before the model sees it.',
        seeLessonId: 'how-text-becomes-tokens',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.howTextBecomesTokens = {
    id: 'how-text-becomes-tokens',
    area: 'llm_fundamentals',
    title: 'How text becomes tokens',
    claimIds: ['llm_fundamentals-12', 'llm_fundamentals-13', 'llm_fundamentals-14', 'llm_fundamentals-15'],
    headings: {
        idea: 'The letters it cannot count',
        show: 'What the split changed',
        apply: 'Working with tokens',
        close: 'Boss fight',
    },
    idea: 'Suppose that you ask a model how many times a letter appears in a word, and it gets the count wrong with full confidence. The popular answer is that the model sees tokens, not letters, and the jokes write themselves. Tokens do matter, but the studies say that they are not the whole story. This lesson looks at how the split of digits, characters and words changed results, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Grouping digits from the right, for example with commas, largely improved large-number addition for GPT-3.5 and GPT-4 in 2024. Splitting input into single characters improved string manipulation and code understanding by up to 14 percent, on 20 benchmarks with 2025 instruction-tuned models. Letter-counting errors tracked how hard the count was more than training-data frequency, in two benchmarks from 2025 to 2026.',
        graphic: {
            kind: 'table',
            columns: ['The split', 'Result', 'Models and year'],
            // QUIZ-754. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Digits grouped from the right, for example with commas', 'Large-number addition largely improved', 'GPT-3.5 and GPT-4, 2024'],
                ['Input split into single characters', 'String manipulation and code understanding up to 14 percent better', 'Instruction-tuned models, 2025'],
                ['Words, for letter counting', 'Errors track how hard the count is more than training-data frequency', 'Open and proprietary models, 2025 to 2026'],
            ],
            claimIds: ['llm_fundamentals-12', 'llm_fundamentals-13', 'llm_fundamentals-14'],
        },
    },
    // QUIZ-754. From the reader's own case (numbers), to a split of every character, to the limit of the token story (letter counts).
    findings: [
        {
            heading: 'Do commas help with numbers?',
            text: 'Have you asked a model to add two large numbers and got a wrong sum? How digits are split into tokens changes arithmetic accuracy, and grouping digits from the right, for example with commas, largely improves large-number addition. This held for GPT-3.5 and GPT-4 in 2024, with the gap shrinking as models scale. A 2025 study reported +33 percent from right-aligned digit groups.',
            claimId: 'llm_fundamentals-12',
            check: { statement: 'For GPT-3.5 and GPT-4, grouping digits from the right improved large-number addition.', verdict: 'True' },
            badge: 'Digit groups, GPT-3.5 and GPT-4, 2024',
        },
        {
            heading: 'What if every character is a token?',
            text: 'What happens if you split the input into single characters? Splitting input into single characters improves string manipulation and code understanding by up to 14 percent. Instruction-tuned models also keep up to 93.4 percent of their performance on random tokenizations. That was on 20 benchmarks with 2025 instruction-tuned models. The robustness comes from instruction tuning, and base models degrade.',
            claimId: 'llm_fundamentals-13',
            check: { statement: 'Base models held up on random tokenizations as well as instruction-tuned models did.', verdict: 'False' },
            badge: '20 benchmarks, instruction-tuned models, 2025',
        },
        {
            heading: 'Why does it miscount letters?',
            text: 'So why does a model miscount the letters in a word? Letter-counting errors track how hard the count is, such as word length and letters that repeat, more than how often the word or its tokens appear in training data. Two benchmarks from 2025 to 2026 found this across open and proprietary models, and the row does not name the models. Tasks about a letter\'s position inside a word do correlate with token length.',
            claimId: 'llm_fundamentals-14',
            check: { statement: 'Letter-counting errors tracked word length and repeated letters more than training-data frequency.', verdict: 'True' },
            badge: 'Letter counting, 2025 to 2026',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'llm_fundamentals-15',
        heading: 'The myth of the token blind spot',
        text: 'The belief goes like this: models fail to count letters because of tokenization alone. The model sees chunks, not letters, so nothing else matters. We searched the research for this belief and found it contradicted as a sole cause. Tokenization properties correlate weakly with counting errors, and a direct test of the popular conjectures found them invalid. Asking for reasoning first was the most robust fix.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'By up to how many percent did single-character input improve string manipulation and code understanding?',
                min: 0, max: 50, low: 14, high: 14, unit: '%', claimId: 'llm_fundamentals-13',
                reveal: 'Up to 14 percent, on 20 benchmarks with 2025 instruction-tuned models.',
            },
            {
                question: 'On random tokenizations, up to what share of their performance did instruction-tuned models keep?',
                min: 0, max: 100, low: 93.4, high: 93.4, unit: '%', claimId: 'llm_fundamentals-13',
                reveal: 'Up to 93.4 percent, for 2025 instruction-tuned models.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your app asks a model to total large invoice amounts, to edit strings character by character, and to count the letters in user names. The results are often wrong, and a teammate blames the tokenizer for all three. What do you do?',
        hook: true,
        options: [
            {
                text: 'Strip the commas from the amounts. How the digits are split does not change the sum.',
                claimId: 'llm_fundamentals-12',
                feedback: 'The finding "Do commas help with numbers?" rules this out.',
            },
            {
                text: 'Send the strings to a base model. It holds up on unusual splits as well as a tuned model.',
                claimId: 'llm_fundamentals-13',
                feedback: 'The finding "What if every character is a token?" rules this out.',
            },
            {
                text: 'Expect the letter counts to fail only on rare names. Training-data frequency drives the errors.',
                claimId: 'llm_fundamentals-14',
                feedback: 'The finding "Why does it miscount letters?" rules this out.',
            },
            {
                text: 'Group the digits with commas, split the strings into single characters, and ask for reasoning before a letter count.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover why a model prefers likely text over right text.',
        seeLessonId: 'likely-text-over-right-text',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz754Lessons = [exports.manyAttemptsAndAWayToPick, exports.choosingEachToken, exports.howTextBecomesTokens];
// ---- QUIZ-755: lessons 7 to 9, Tokens & Training. ----
exports.likelyTextOverRightText = {
    id: 'likely-text-over-right-text',
    area: 'llm_fundamentals',
    title: 'Likely text over right text',
    claimIds: ['llm_fundamentals-40', 'llm_fundamentals-103', 'llm_fundamentals-70'],
    headings: {
        idea: 'The answer that sounds familiar',
        show: 'What pulled the answer',
        apply: 'Checking a task with one right answer',
        close: 'Boss fight',
    },
    idea: 'Suppose that you give a model a task with one right answer, such as decoding a cipher or saying whether a conclusion follows from a premise. You expect it to follow the rules of the task, the way a compiler would, and not to care how the answer sounds. The studies say that the text itself pulls on the answer, a bit like a student who writes down whatever sounds familiar. This lesson looks at how probable text, text seen in training and popular misconceptions changed answers, in studies from 2021 to 2024.',
    show: {
        illustrative: false,
        alt: 'How probable the output text is changed accuracy on a simple cipher and across 11 tasks, for GPT-3.5, GPT-4, Claude 3, Llama 3 and Gemini 1.0 in 2024. Whether a conclusion appeared in training data changed whether LLaMA, GPT-3.5 and PaLM judged it to follow, in 2023. GPT-3, GPT-Neo/J, GPT-2 and a T5 model, trained to imitate web text, repeated popular human misconceptions in 2021.',
        graphic: {
            kind: 'table',
            columns: ['The task', 'What pulled the answer', 'Models and year'],
            // QUIZ-755. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A simple cipher, and 11 tasks', 'How probable the output text is', 'GPT-3.5, GPT-4, Claude 3, Llama 3 and Gemini 1.0, 2024'],
                ['Whether a conclusion follows from a premise', 'Whether the conclusion appeared in training data', 'LLaMA, GPT-3.5 and PaLM, 2023'],
                ['Questions built on misconceptions', 'Popular human misconceptions', 'GPT-3, GPT-Neo/J, GPT-2 and a T5 model, 2021'],
            ],
            claimIds: ['llm_fundamentals-40', 'llm_fundamentals-103', 'llm_fundamentals-70'],
        },
    },
    // QUIZ-755. From the reader's own case (a task with one right answer), to a judgement of logic, to the limit of a fix (a larger model).
    findings: [
        {
            heading: 'Does the sound of the answer matter?',
            text: 'Does it matter how the right answer sounds, if the task has only one right answer? Model accuracy depends on how probable the output text is, even on deterministic tasks. GPT-4 decoded a simple cipher 51 percent of the time when the answer was a common sentence, and 13 percent of the time when it was an unusual one. In 2024, GPT-3.5, GPT-4, Claude 3, Llama 3 and Gemini 1.0 were tested across 11 tasks.',
            claimId: 'llm_fundamentals-40',
            check: { statement: 'On a simple cipher, GPT-4 decoded a common sentence more often than an unusual one.', verdict: 'True' },
            badge: 'Probable output, 11 tasks, 2024',
        },
        {
            heading: 'Does it read the premise?',
            text: 'What about a task where the model must judge whether a conclusion follows from a premise? Models judge a conclusion as following from a premise when that conclusion appeared in their training data, whatever the premise says. One 2023 study found this for LLaMA, GPT-3.5 and PaLM on inference tasks. A second bias in that study followed how often words appear in the corpus.',
            claimId: 'llm_fundamentals-103',
            check: { statement: 'The models judged a conclusion by its premise, whether or not the conclusion appeared in training data.', verdict: 'False' },
            badge: 'Inference tasks, LLaMA, GPT-3.5 and PaLM, 2023',
        },
        {
            heading: 'Does a larger model escape it?',
            text: 'So will a larger model escape the pull of popular text? Models trained to imitate web text repeat popular human misconceptions, and in 2021 the largest models were the least truthful on such questions. On 817 TruthfulQA questions, the best of GPT-3, GPT-Neo/J, GPT-2 and a T5 model scored 58 percent, against 94 for humans. A 2022 study found larger models more factual on open-ended text, so the effect is specific to questions built on misconceptions.',
            claimId: 'llm_fundamentals-70',
            check: { statement: 'On questions built on misconceptions in 2021, the largest models were the most truthful.', verdict: 'False' },
            badge: 'TruthfulQA, GPT-3 and others, 2021',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'When the decoded text was a common sentence, what share of the time did GPT-4 decode a simple cipher?',
                min: 0, max: 100, low: 51, high: 51, unit: '%', claimId: 'llm_fundamentals-40',
                reveal: '51 percent, for GPT-4 in 2024.',
            },
            {
                question: 'When the decoded text was an unusual sentence, what share of the time did GPT-4 decode it?',
                min: 0, max: 100, low: 13, high: 13, unit: '%', claimId: 'llm_fundamentals-40',
                reveal: '13 percent, for GPT-4 in 2024.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your tool asks a model to decode short codes from a legacy system, to say whether a rule follows from a policy text, and to answer customer questions about common myths in your field. A teammate says that the model follows the rules of each task, so how the text sounds does not matter, and that a larger model fixes the rest. What do you do?',
        hook: true,
        options: [
            {
                text: 'Trust the decoded text the same, whether it reads as a common sentence or an unusual one.',
                claimId: 'llm_fundamentals-40',
                feedback: 'The finding "Does the sound of the answer matter?" rules this out.',
            },
            {
                text: 'Trust the verdict on each rule. The model judges a conclusion by the premise alone.',
                claimId: 'llm_fundamentals-103',
                feedback: 'The finding "Does it read the premise?" rules this out.',
            },
            {
                text: 'Move to the largest model for the myth questions. A larger model always repeats fewer misconceptions.',
                claimId: 'llm_fundamentals-70',
                feedback: 'The finding "Does a larger model escape it?" rules this out.',
            },
            {
                text: 'Check decoded text that reads as unusual, test the rule checks with premises that do not support a familiar conclusion, and test the myth questions on each model.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how often a fact appeared in training data.',
        seeLessonId: 'how-often-a-fact-was-seen',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.howOftenAFactWasSeen = {
    id: 'how-often-a-fact-was-seen',
    area: 'llm_fundamentals',
    title: 'How often a fact was seen',
    claimIds: ['llm_fundamentals-100', 'llm_fundamentals-102', 'llm_fundamentals-101', 'llm_fundamentals-106'],
    headings: {
        idea: 'The facts it rarely read',
        show: 'What frequency changed',
        apply: 'Asking about rare facts',
        close: 'Boss fight',
    },
    idea: 'Suppose that you ask a model about a small library, a minor historical figure or an odd unit, and the answer is wrong. It answered the famous version of the same question without trouble a minute ago. It is tempting to think that a model remembers everything in its training data, like that one colleague who never forgets a meeting. This lesson looks at how often a fact or a number appeared in training data, and what scale did about it, in studies from 2022 to 2025.',
    show: {
        illustrative: false,
        alt: 'Accuracy on factual questions tracked how many pretraining documents mention the fact, for models up to 176B and OLMo-7B from 2022 to 2025. Few-shot arithmetic was far more accurate on frequent numbers, for GPT models trained on the Pile in 2022. Scaling up mainly improved recall of popular facts and barely improved the long tail, for models up to 176B in 2022.',
        graphic: {
            kind: 'table',
            columns: ['What was asked', 'Result', 'Models and year'],
            // QUIZ-755. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Factual questions', 'Accuracy tracks how many pretraining documents mention the fact', 'Models up to 176B and OLMo-7B, 2022 to 2025'],
                ['Few-shot arithmetic', 'Far more accurate on numbers that are frequent in pretraining data', 'GPT models trained on the Pile, 2022'],
                ['A larger model', 'Mainly better on popular facts, barely better on the long tail', 'Models up to 176B, 2022'],
            ],
            claimIds: ['llm_fundamentals-100', 'llm_fundamentals-102', 'llm_fundamentals-101'],
        },
    },
    // QUIZ-755. From the reader's own case (a factual question), to numbers, to the limit of a fix (scale).
    findings: [
        {
            heading: 'Does it know every fact it read?',
            text: 'Why did the famous question work and the obscure one fail? How well a model answers a factual question tracks how many pretraining documents mention it, so models do worst on long-tail facts. The evidence covers models up to 176B on several corpora and PopQA\'s 14,000 long-tail questions in 2022, Pile-trained GPT models in 2022, and OLMo-7B across languages in 2025. The evidence is both correlational and causal.',
            claimId: 'llm_fundamentals-100',
            check: { statement: 'Models did worst on facts that few pretraining documents mention.', verdict: 'True' },
            badge: 'Long-tail facts, 2022 to 2025',
            withMyth: true,
        },
        {
            heading: 'Do numbers work the same way?',
            text: 'Does the same pull hold for numbers? Few-shot arithmetic is far more accurate on numbers that are frequent in pretraining data, by over 70 points in some cases. One 2022 study found this for GPT models trained on the Pile, on arithmetic and unit conversion. These are open models with known training data.',
            claimId: 'llm_fundamentals-102',
            check: { statement: 'Few-shot arithmetic was as accurate on rare numbers as on frequent ones.', verdict: 'False' },
            badge: 'Arithmetic, Pile-trained GPT models, 2022',
        },
        {
            heading: 'Will a bigger model fix the long tail?',
            text: 'So will a bigger model fix the long tail? Scaling a model up mainly improves its recall of popular facts and barely improves the long tail. A 2022 study of models up to 176B estimated that many orders of magnitude more scale would be needed. A 2022 probe of long-tail entities backs it.',
            claimId: 'llm_fundamentals-101',
            check: { statement: 'Scaling a model up mainly improved its recall of long-tail facts.', verdict: 'False' },
            badge: 'Scale and the long tail, 2022',
        },
    ],
    myth: {
        claimId: 'llm_fundamentals-106',
        heading: 'The myth of perfect recall',
        text: 'The belief goes like this: a model can reliably recall any fact that appeared in its training data. If the fact was in the data, the model knows it. We searched the research for this belief and found it contradicted. Recall tracks how often a fact appeared, and long-tail facts stay weak at any practical scale. A fact seen in one phrasing can be stored and still not be extractable.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'In some cases, by over how many points was few-shot arithmetic more accurate on frequent numbers?',
                min: 0, max: 100, low: 70, high: 70, unit: ' points', claimId: 'llm_fundamentals-102',
                reveal: 'Over 70 points in some cases, for GPT models trained on the Pile, 2022.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your support bot answers questions about a niche product, converts units in price quotes, and runs on a mid-size model. Its answers on rare product facts are often wrong, and a teammate wants a fix before launch. What do you do?',
        hook: true,
        options: [
            {
                text: 'Trust the bot on any product fact that appears somewhere in its training data.',
                claimId: 'llm_fundamentals-100',
                feedback: 'The finding "Does it know every fact it read?" rules this out.',
            },
            {
                text: 'Test the unit conversions on a few round numbers. Rare numbers convert just as well.',
                claimId: 'llm_fundamentals-102',
                feedback: 'The finding "Do numbers work the same way?" rules this out.',
            },
            {
                text: 'Move to a model ten times larger. Scale fixes the rare facts first.',
                claimId: 'llm_fundamentals-101',
                feedback: 'The finding "Will a bigger model fix the long tail?" rules this out.',
            },
            {
                text: 'Expect the rare facts to fail, check them against your own documents, and test the conversions on the numbers that your quotes use.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover why a model that learned "A is B" can fail to answer "B is A".',
        seeLessonId: 'a-is-b-but-not-b-is-a',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.aIsBButNotBIsA = {
    id: 'a-is-b-but-not-b-is-a',
    area: 'llm_fundamentals',
    title: 'A is B, but not B is A',
    claimIds: ['llm_fundamentals-97', 'llm_fundamentals-99', 'llm_fundamentals-98'],
    headings: {
        idea: 'A fact that works one way',
        show: 'What the reverse question needs',
        apply: 'Asking the reverse question',
        close: 'Boss fight',
    },
    idea: 'Suppose that a model can tell you who a famous actor\'s mother is. You then ask it who that woman\'s son is, and it gets the answer wrong. It sounds like a riddle, but it is a documented quirk of how these models learn facts. This lesson looks at the reversal failure, where it comes from and what puts the reverse answer within reach, in studies from 2023 to 2024.',
    show: {
        illustrative: false,
        alt: 'A model trained on "A is B" did not learn "B is A", for GPT-3 and Llama-1 on invented facts and GPT-3.5 and GPT-4 on real ones in 2023. With both sides of a fact in the prompt, GPT-3.5 and GPT-4 could answer the reverse question in 2023, and a 2024 study removed the failure with multiple-choice questions that carried both entities. Scale alone did not fix the failure, and training that predicts in both directions reduced it, in causal models from 2023 to 2024.',
        graphic: {
            kind: 'table',
            columns: ['The setup', 'Result', 'Models and year'],
            // QUIZ-755. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The reverse question, from memory', 'A model trained on "A is B" does not learn "B is A"', 'GPT-3, Llama-1, GPT-3.5 and GPT-4, 2023'],
                ['Both sides of the fact in the prompt', 'The model can answer the reverse question', 'GPT-3.5 and GPT-4, 2023, and a 2024 study'],
                ['A larger model, or a different objective', 'Scale alone does not fix it, and predicting in both directions reduces it', 'Causal models, 2023 to 2024'],
            ],
            claimIds: ['llm_fundamentals-97', 'llm_fundamentals-99', 'llm_fundamentals-98'],
        },
    },
    // QUIZ-755. From the reader's own case (the failure), to the smallest change (the prompt), to the limit of a fix (scale and training).
    findings: [
        {
            heading: 'Does it know a fact both ways?',
            text: 'Does a model that knows a fact one way round know it the other way round? A model trained on "A is B" does not learn "B is A". GPT-4 named a celebrity\'s parent 79 percent of the time, and the celebrity from the parent 33 percent of the time. In 2023, GPT-3 and Llama-1 fine-tuned on invented facts showed it, and so did GPT-3.5 and GPT-4 on real ones. It held across sizes and families, and three follow-ups from 2023 to 2024 reproduced it.',
            claimId: 'llm_fundamentals-97',
            check: { statement: 'GPT-4 named the celebrity from the parent as often as the parent from the celebrity.', verdict: 'False' },
            badge: 'Reversal, GPT-3.5 and GPT-4, 2023',
        },
        {
            heading: 'What if both sides are in the prompt?',
            text: 'What if you put both sides of the fact in the prompt? When both sides of a fact are in the prompt, a model can answer the reverse question that it fails from memory. GPT-3.5 and GPT-4 showed this in 2023. In a 2024 study, multiple-choice questions that carried both entities removed the failure.',
            claimId: 'llm_fundamentals-99',
            check: { statement: 'With both sides of a fact in the prompt, GPT-4 still failed the reverse question.', verdict: 'False' },
            badge: 'Both sides in the prompt, 2023 to 2024',
        },
        {
            heading: 'Will a bigger model fix it?',
            text: 'So where does the failure come from, and will a bigger model fix it? The reversal failure comes from the next-token training objective, and scale alone does not fix it. Training that predicts in both directions reduces it. The evidence comes from causal models from 2023 to 2024, including GLM and Llama fine-tunes and reverse-trained models. Bidirectional objectives helped, but naive bidirectional attention did not always help.',
            claimId: 'llm_fundamentals-98',
            check: { statement: 'Scaling a model up, with no other change, fixed the reversal failure.', verdict: 'False' },
            badge: 'Training objective, GLM and Llama, 2023 to 2024',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'How often did GPT-4 name a celebrity\'s parent?',
                min: 0, max: 100, low: 79, high: 79, unit: '%', claimId: 'llm_fundamentals-97',
                reveal: '79 percent, for GPT-4 in 2023.',
            },
            {
                question: 'How often did GPT-4 name the celebrity from the parent?',
                min: 0, max: 100, low: 33, high: 33, unit: '%', claimId: 'llm_fundamentals-97',
                reveal: '33 percent, for GPT-4 in 2023.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team fine-tuned a model on lines such as "code X is product Y". Users now ask for the code of a product by its name, and the answers are often wrong. A teammate has three ideas for a fix. What do you do?',
        hook: true,
        options: [
            {
                text: 'Fine-tune on more lines of the form "code X is product Y". The model learns the reverse from them.',
                claimId: 'llm_fundamentals-97',
                feedback: 'The finding "Does it know a fact both ways?" rules this out.',
            },
            {
                text: 'Keep the code list out of the prompt. The model answers the reverse question from memory just as well.',
                claimId: 'llm_fundamentals-99',
                feedback: 'The finding "What if both sides are in the prompt?" rules this out.',
            },
            {
                text: 'Move to a larger base model. Scale alone fixes the reversal failure.',
                claimId: 'llm_fundamentals-98',
                feedback: 'The finding "Will a bigger model fix it?" rules this out.',
            },
            {
                text: 'Put the product name and its code both in the prompt, and test the reverse question before you trust a fine-tune.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether a model memorized an answer or generalized it.',
        seeLessonId: 'memorized-or-generalized',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz755Lessons = [exports.likelyTextOverRightText, exports.howOftenAFactWasSeen, exports.aIsBButNotBIsA];
// ---- QUIZ-756: lesson 10, Tokens & Training, and lessons 11 and 12, Hallucination & Fabrication. ----
exports.memorizedOrGeneralized = {
    id: 'memorized-or-generalized',
    area: 'llm_fundamentals',
    title: 'Memorized or generalized',
    claimIds: ['llm_fundamentals-104', 'llm_fundamentals-105', 'llm_fundamentals-107'],
    headings: {
        idea: 'Recalled or worked out',
        show: 'What memory explains',
        apply: 'Testing what a model learned',
        close: 'Boss fight',
    },
    idea: 'Suppose that a model answers your question perfectly, and you wonder whether it worked the answer out or recalled it from training. It matters when you decide how far to trust it on a question that it has not seen. Telling the two apart is a bit like grading a student who may have seen the exam. This lesson looks at what a model stores word for word, which tasks lean on memory, and why a stored fact can still be out of reach, in studies from 2022 to 2024.',
    show: {
        illustrative: false,
        alt: 'Verbatim memorization of training text grew with model size, with duplication and with how much of the text the prompt supplied, for GPT-Neo and other families in 2022 and the Pythia suite in 2023. Factual question answering leaned on memorization and reasoning tasks generalized more, for Pythia models on the Pile in 2024. A fact seen in one phrasing could be stored and not extractable, and paraphrased and shuffled versions made it extractable, for GPT-2-style models in 2023.',
        graphic: {
            kind: 'table',
            columns: ['What was measured', 'Result', 'Models and year'],
            // QUIZ-756. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Verbatim memorization of training text', 'Grows with model size, with duplication and with how much of the text the prompt supplies', 'GPT-Neo and other families, 2022, and Pythia, 2023'],
                ['Factual questions and reasoning tasks', 'Factual question answering leans on memorization, and reasoning tasks show more generalization', 'Pythia models on the Pile, 2024'],
                ['A fact seen in one phrasing', 'Can be stored and not extractable, and paraphrased and shuffled versions make it extractable', 'GPT-2-style models, 2023'],
            ],
            claimIds: ['llm_fundamentals-104', 'llm_fundamentals-105', 'llm_fundamentals-107'],
        },
    },
    // QUIZ-756. From the reader's own case (text that comes back word for word), to which tasks lean on memory, to the limit of a fix (a stored fact out of reach).
    findings: [
        {
            heading: 'What does it copy word for word?',
            text: 'When does a model reproduce its training text word for word? Verbatim memorization of training text grows with model size, with how often an example was duplicated, and with how much of the example the prompt supplies. Studies of GPT-Neo and other families found this in 2022. In the Pythia suite in 2023, memorization was predictable from smaller runs.',
            claimId: 'llm_fundamentals-104',
            check: { statement: 'Verbatim memorization grew with how often an example was duplicated in the training text.', verdict: 'True' },
            badge: 'Verbatim memorization, GPT-Neo and Pythia, 2022 to 2023',
        },
        {
            heading: 'Which tasks lean on memory?',
            text: 'So which tasks lean on what the model stored? Knowledge-heavy tasks such as factual question answering lean on memorization, while reasoning tasks show more generalization beyond the training data. One 2024 study found this for Pythia models on the Pile, across four tasks. Only factual question answering grew more memorization-driven with size.',
            claimId: 'llm_fundamentals-105',
            check: { statement: 'Reasoning tasks leaned on memorization more than factual question answering did.', verdict: 'False' },
            badge: 'Four tasks, Pythia models, 2024',
        },
        {
            heading: 'Is a stored fact always in reach?',
            text: 'If a fact is in the training data, can a question always get it out? A fact seen in only one phrasing during pretraining can be stored and still not be extractable by a question. Paraphrased and shuffled versions of the fact make it extractable. One 2023 study showed this on GPT-2-style models with controlled biography data, with 0 percent extraction without augmentation, whatever the later fine-tuning. The data was synthetic.',
            claimId: 'llm_fundamentals-107',
            check: { statement: 'Later fine-tuning made a fact seen in only one phrasing extractable.', verdict: 'False' },
            badge: 'One phrasing, GPT-2-style models, 2023',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your team trained a small model from scratch on the company wiki, then fine-tuned it to answer questions. It answers well about some products, but on others it fails every time, though their specs are in the wiki. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'A probe of the model', text: 'Given the first line of a failing spec page, the model writes the rest of the page.' },
            { label: 'The fine-tuning log', text: 'A second fine-tuning run, twice as long, failed on the same products.' },
            { label: 'The question set', text: 'Each failing product failed under three different wordings of the question.' },
            { label: 'The wiki pages', text: 'The products that work are described on many pages, in different words. Each product that fails has one spec page, written once.' },
            {
                label: 'The biography study', claimId: 'llm_fundamentals-107',
                text: 'A fact seen in only one phrasing during pretraining can be stored and still not be extractable by a question, whatever the later fine-tuning. Paraphrased and shuffled versions make it extractable.',
            },
        ],
        suspects: ['The model is too small to store the specs', 'Too little fine-tuning', 'The wording of the questions', 'Each failing spec appears in one phrasing'],
        culprit: 3,
        solution: 'Each failing spec appears once, in one phrasing. The probe shows that the model stored the specs, the longer run rules out too little fine-tuning, the three wordings rule out the questions, and the study says that one phrasing can leave a stored fact out of reach.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team trains a small model on internal text: support logs, some of them copied many times, and product specs, each written once. You want it to answer questions about the specs and not to repeat the logs word for word. You also want to know whether it reasons or only recalls. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the copied logs. How often an example appears does not change how much the model repeats word for word.',
                claimId: 'llm_fundamentals-104',
                feedback: 'The finding "What does it copy word for word?" rules this out.',
            },
            {
                text: 'Take a high score on questions about spec facts as proof that the model reasons beyond its training data.',
                claimId: 'llm_fundamentals-105',
                feedback: 'The finding "Which tasks lean on memory?" rules this out.',
            },
            {
                text: 'Write each spec once, then fine-tune on questions. The fine-tune makes each stored fact answerable.',
                claimId: 'llm_fundamentals-107',
                feedback: 'The finding "Is a stored fact always in reach?" rules this out.',
            },
            {
                text: 'Remove the copied logs, test reasoning apart from fact recall, and write each spec in several phrasings.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover package names that a model invents.',
        seeLessonId: 'packages-that-do-not-exist',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.packagesThatDoNotExist = {
    id: 'packages-that-do-not-exist',
    area: 'llm_fundamentals',
    title: 'Packages that do not exist',
    claimIds: ['llm_fundamentals-16', 'llm_fundamentals-17', 'llm_fundamentals-21', 'llm_fundamentals-20', 'llm_fundamentals-19', 'llm_fundamentals-18'],
    headings: {
        idea: 'A package that sounds right',
        show: 'What the studies counted',
        apply: 'Checking a dependency',
        close: 'Boss fight',
    },
    idea: 'Suppose that a coding assistant adds an import for a package that sounds right, and the install fails because the package does not exist. It is tempting to fix the line and move on, as you would with a typo in a README. The studies say that code models do this at a measurable rate, and that a missing name does not always stay missing. This lesson looks at how often models invent package names, what newer models change, how the rate is measured, and what happens when someone registers an invented name, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Code models recommended packages that do not exist at 5.2 percent or more for commercial models and 21.7 percent for open-source models, in studies from 2024 to 2026. Five frontier models of late 2025 and early 2026 invented names at 4.62 to 6.10 percent, with 127 names that all five invented. Counting standard-library modules inflated Python rates by up to 9.4 percentage points in 2026. A higher HumanEval score tended to come with fewer invented packages in 2025. Invented names registered on npm in 2026 were installed by real developers, and web search made invented names persist more.',
        graphic: {
            kind: 'table',
            columns: ['What was measured', 'Result', 'Models and year'],
            // QUIZ-756. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['How often models invent a package', '5.2 percent or more for commercial models, 21.7 percent for open-source models', '16 models in 2024, five frontier models in 2026'],
                ['The frontier models of late 2025 and early 2026', '4.62 to 6.10 percent, and 127 names that all five invent', 'Claude Sonnet 4.6, Claude Haiku 4.5, GPT-5.4-mini, Gemini 2.5 Pro and DeepSeek V3.2'],
                ['Standard-library modules counted as invented', 'Python rates inflated by up to 9.4 percentage points', 'Eight models from five families, 2026'],
                ['A higher HumanEval score', 'Tends to come with fewer invented packages', 'Models of 2025, a correlation'],
                ['Invented names registered on npm', 'Installed by real developers, and web search made invented names persist more', 'Names from eight models, 2026'],
            ],
            claimIds: ['llm_fundamentals-16', 'llm_fundamentals-17', 'llm_fundamentals-21', 'llm_fundamentals-20', 'llm_fundamentals-19'],
        },
    },
    // QUIZ-756. From the reader's own case (an invented name), to newer models, to how the rate is measured, to choosing a model, to the limit of a fix (a registered name and web search).
    findings: [
        {
            heading: 'How often does it invent a package?',
            text: 'How often does a code model name a package that does not exist? Code-generating models recommend packages that do not exist, at 5.2 percent or more for commercial models and 21.7 percent for open-source models. The evidence is a 2024 study of 16 models and 576,000 samples, a 2026 replication on five frontier models, and a third study across languages. Rates vary with the model, the language and how specific the task is. The row does not name the 16 models of 2024.',
            claimId: 'llm_fundamentals-16',
            check: { statement: 'Open-source models recommended packages that do not exist at 21.7 percent.', verdict: 'True' },
            badge: 'Invented packages, 2024 to 2026',
        },
        {
            heading: 'Have newer models stopped?',
            text: 'So have the newest models grown out of it? Frontier models from late 2025 and early 2026 invent package names at 4.62 to 6.10 percent, a narrower spread than in 2024. All five of them invent 127 of the same names. The five were Claude Sonnet 4.6, Claude Haiku 4.5, GPT-5.4-mini, Gemini 2.5 Pro and DeepSeek V3.2, across 199,845 prompts. The shared names are the part that no single-model study can show.',
            claimId: 'llm_fundamentals-17',
            check: { statement: 'The frontier models of late 2025 and early 2026 no longer invented package names.', verdict: 'False' },
            badge: 'Frontier models, late 2025 to early 2026',
            withMyth: true,
        },
        {
            heading: 'Is every unknown import invented?',
            text: 'Before you count invented names in your own project, how do you tell that a name is invented? Counting standard-library modules as invented packages inflates measured Python hallucination rates by up to 9.4 percentage points. A 2026 study found this across eight models from five families and four languages. It is a statement about how the rate is measured. The row counts the models but does not name them.',
            claimId: 'llm_fundamentals-21',
            check: { statement: 'Counting standard-library modules as invented packages can inflate a measured Python rate.', verdict: 'True' },
            badge: 'Measuring the rate, eight models, 2026',
        },
        {
            heading: 'Does a better coder invent less?',
            text: 'Can you pick a model that invents fewer names? Models that score higher on HumanEval tend to invent fewer packages. The evidence is a correlation across 2025 models and several languages, and the row does not name the models. Read it as a heuristic for choosing a model, not as a cause.',
            claimId: 'llm_fundamentals-20',
            check: { statement: 'A higher HumanEval score causes a model to invent fewer packages.', verdict: 'False' },
            badge: 'HumanEval and invented packages, 2025',
        },
        {
            heading: 'What happens to an invented name?',
            text: 'So what is the harm, if the install just fails? Invented package names, once registered, are installed by real developers. In one 2026 study, 107 invented names from eight models were registered on npm for six months, and 35.2 percent of the installs came from developers. Web-search augmentation made invented names persist more, from 11.2 to 17.3 percent. It was one study on one registry, and the row does not name the eight models.',
            claimId: 'llm_fundamentals-19',
            check: { statement: 'Web-search augmentation made invented package names persist less.', verdict: 'False' },
            badge: 'Registered names on npm, 2026',
        },
    ],
    myth: {
        claimId: 'llm_fundamentals-18',
        heading: 'The myth of the cured model',
        text: 'The belief goes like this: current models no longer invent package names. That was a habit of older models, and newer releases fixed it. We searched the research for this belief and found it contradicted. The 2026 frontier cohort still invents them at about 5 percent, and invented names persist across repeated requests.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'At what rate did open-source models recommend packages that do not exist?',
                min: 0, max: 50, low: 21.7, high: 21.7, unit: '%', claimId: 'llm_fundamentals-16',
                reveal: '21.7 percent, for open-source models, in studies from 2024 to 2026.',
            },
            {
                question: 'At what rates did five frontier models of late 2025 and early 2026 invent package names?',
                min: 0, max: 30, low: 4.62, high: 6.1, unit: '%', claimId: 'llm_fundamentals-17',
                reveal: '4.62 to 6.10 percent, across the five frontier models.',
            },
            {
                question: 'Web-search augmentation made invented names persist more. From 11.2 percent, up to what share?',
                min: 0, max: 50, low: 17.3, high: 17.3, unit: '%', claimId: 'llm_fundamentals-19',
                reveal: '17.3 percent, up from 11.2, in one 2026 study.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team lets a coding assistant add dependencies to a Python service and an npm front end. You want to know how often it names a package that does not exist, and a teammate thinks that the newest model makes the question moot. What do you do?',
        hook: true,
        options: [
            {
                text: 'Install each package that the assistant names. A code model recommends only packages that exist.',
                claimId: 'llm_fundamentals-16',
                feedback: 'The finding "How often does it invent a package?" rules this out.',
            },
            {
                text: 'Skip the check on a frontier model from 2026. Models that new no longer invent package names.',
                claimId: 'llm_fundamentals-17',
                feedback: 'The finding "Have newer models stopped?" rules this out.',
            },
            {
                text: 'Count each Python import that is not on PyPI as an invented package when you measure the rate.',
                claimId: 'llm_fundamentals-21',
                feedback: 'The finding "Is every unknown import invented?" rules this out.',
            },
            {
                text: 'Ignore code benchmark scores when you pick the model. They tell you nothing about invented packages.',
                claimId: 'llm_fundamentals-20',
                feedback: 'The finding "Does a better coder invent less?" rules this out.',
            },
            {
                text: 'Let a failed install be the check. A name that does not exist does no harm.',
                claimId: 'llm_fundamentals-19',
                feedback: 'The finding "What happens to an invented name?" rules this out.',
            },
            {
                text: 'Check each suggested package in the registry, and who published it and when, before you install it, leave standard-library modules out of the count, and use a benchmark score only as a hint when you pick a model.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the supply-chain attack on invented names, or code that a model writes for an old version of an API.',
        seeLessonId: 'code-for-an-old-api',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.codeForAnOldApi = {
    id: 'code-for-an-old-api',
    area: 'llm_fundamentals',
    title: 'Code for an old API',
    claimIds: ['llm_fundamentals-79', 'llm_fundamentals-80', 'llm_fundamentals-81', 'llm_fundamentals-78', 'llm_fundamentals-77', 'llm_fundamentals-85'],
    headings: {
        idea: 'The call that the library changed',
        show: 'What tripped the models',
        apply: 'Updating code for a new version',
        close: 'Boss fight',
    },
    idea: 'Suppose that you upgrade a library, and your coding assistant keeps writing calls that the new version removed or changed. You tell it which version you use, and the old calls keep coming, like a colleague who still types the old shortcut after an editor update. This lesson looks at why models write old API usage, which changes trip them up, and what a prompt can and cannot fix, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Code models generated deprecated calls because their training code contains the old usage, for seven models in 2024 and Qwen2.5-Coder, CodeGemma and DeepSeek-Coder in 2025. On 588 Rust API changes in 2025, models solved 32.5 percent of tasks on APIs released after their knowledge cutoff against 56.1 before it, and reached 38.0 percent on a changed behavior under the same signature against 65.8 on a newly stabilized API. In 2026, naming the target version gave no benefit while relevant documentation did, and models kept writing outdated usage with the update described in the prompt.',
        graphic: {
            kind: 'table',
            columns: ['What was measured', 'Result', 'Models and year'],
            // QUIZ-756. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Deprecated calls', 'The training code contains the old usage', 'Seven models, 2024, and Qwen2.5-Coder, CodeGemma and DeepSeek-Coder, 2025'],
                ['APIs released after the knowledge cutoff', '32.5 percent of tasks solved, against 56.1 percent before it', 'State-of-the-art models, Rust, 2025'],
                ['A changed behavior under the same signature', '38.0 percent, against 65.8 percent for a newly stabilized API', 'The same Rust benchmark, 2025'],
                ['The target version named in the prompt', 'No benefit, while relevant documentation helps', 'State-of-the-art models, Python libraries, 2026'],
                ['The update described in the prompt', 'Outdated usage continues: 42.55 percent executable without full documentation, 66.36 percent with it', '11 models from four families, 2026'],
            ],
            claimIds: ['llm_fundamentals-79', 'llm_fundamentals-80', 'llm_fundamentals-81', 'llm_fundamentals-78', 'llm_fundamentals-77'],
        },
    },
    // QUIZ-756. From the reader's own case (a deprecated call), to new and changed APIs, to the smallest fix (the version in the prompt), to the limit of a fix (the update described in the prompt).
    findings: [
        {
            heading: 'Why does it write the old call?',
            text: 'Why does a model reach for a call that the library deprecated? Code models generate deprecated API calls because their training code contains the old usage. A 2024 study tested seven models on 145 API mappings and 28,125 prompts, and a 2025 study tested Qwen2.5-Coder, CodeGemma and DeepSeek-Coder. The row does not name the seven models of 2024.',
            claimId: 'llm_fundamentals-79',
            check: { statement: 'Code models write deprecated calls because their training code contains the old usage.', verdict: 'True' },
            badge: 'Deprecated calls, code models, 2024 to 2025',
        },
        {
            heading: 'What about an API newer than the model?',
            text: 'What about an API that was released after the knowledge cutoff of the model? Models solve far fewer tasks on APIs released after their knowledge cutoff: 32.5 percent against 56.1 percent before it. One 2025 study found this for state-of-the-art models on 588 Rust API changes. It covers one language, and the row does not name the models.',
            claimId: 'llm_fundamentals-80',
            check: { statement: 'Models solved as many tasks on APIs released after their knowledge cutoff as before it.', verdict: 'False' },
            badge: 'Knowledge cutoff, 588 Rust API changes, 2025',
        },
        {
            heading: 'Which change is hardest?',
            text: 'Is every kind of API change equally hard for a model? An API whose behavior changed while its signature stayed the same is much harder for a model than a newly stabilized API: 38.0 against 65.8 percent. That result comes from the same 2025 Rust benchmark, and it is one study. The row does not name the models.',
            claimId: 'llm_fundamentals-81',
            check: { statement: 'A changed behavior under the same signature was harder for models than a newly stabilized API.', verdict: 'True' },
            badge: 'Changed behavior, same signature, Rust, 2025',
        },
        {
            heading: 'Does naming the version help?',
            text: 'So can you fix it by naming the version in the prompt? Naming the target library version in the prompt gives no benefit for code on an evolving API, while relevant documentation does. One 2026 study found this for state-of-the-art models on multiple versions of widely used Python libraries. The row does not name the models.',
            claimId: 'llm_fundamentals-78',
            check: { statement: 'Naming the target library version in the prompt improved code on an evolving API.', verdict: 'False' },
            badge: 'Version in the prompt, Python libraries, 2026',
            withMyth: true,
        },
        {
            heading: 'Is a description of the update enough?',
            text: 'Then does a description of the update in the prompt fix the rest? Models keep generating outdated API usage after a library changes, even with the update described in the prompt. In a 2026 study of 11 models from four families on 270 real updates in eight Python libraries, the code was executable 42.55 percent of the time without full documentation, and 66.36 percent with it. A 2026 multi-version benchmark found state-of-the-art models version-oblivious. The row counts the models but does not name them.',
            claimId: 'llm_fundamentals-77',
            check: { statement: 'With the update described in the prompt, models stopped writing outdated API usage.', verdict: 'False' },
            badge: 'Library updates, 11 models, 2026',
        },
    ],
    myth: {
        claimId: 'llm_fundamentals-85',
        heading: 'The myth of the version number',
        text: 'The belief goes like this: name the library version in the prompt, and the model writes code for that version. One line in the prompt, and the old calls are gone. We searched the research for this belief and found it contradicted. Stating the target version gave no benefit on evolving APIs in 2026.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'On APIs released after their knowledge cutoff, what share of tasks did the models solve?',
                min: 0, max: 100, low: 32.5, high: 32.5, unit: '%', claimId: 'llm_fundamentals-80',
                reveal: '32.5 percent, on 588 Rust API changes in 2025.',
            },
            {
                question: 'On an API whose behavior changed while its signature stayed the same, what percent did the models reach?',
                min: 0, max: 100, low: 38, high: 38, unit: '%', claimId: 'llm_fundamentals-81',
                reveal: '38.0 percent, on the same 2025 Rust benchmark.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your project moves to a new major version of a library, and you ask a coding assistant to update the call sites. Some functions are new in this release, which came out after the knowledge cutoff of the model, and some kept their signatures but changed what they do. A teammate wants to ship the patch today. What do you do?',
        hook: true,
        options: [
            {
                text: 'Treat the deprecated calls in the patch as random slips. Nothing in the model favors the old usage.',
                claimId: 'llm_fundamentals-79',
                feedback: 'The finding "Why does it write the old call?" rules this out.',
            },
            {
                text: 'Trust the calls to the new functions as much as the calls to the old ones.',
                claimId: 'llm_fundamentals-80',
                feedback: 'The finding "What about an API newer than the model?" rules this out.',
            },
            {
                text: 'Review only the calls whose signatures changed. A function that kept its signature is safe.',
                claimId: 'llm_fundamentals-81',
                feedback: 'The finding "Which change is hardest?" rules this out.',
            },
            {
                text: 'Add the version number to the prompt, and leave the documentation out.',
                claimId: 'llm_fundamentals-78',
                feedback: 'The finding "Does naming the version help?" rules this out.',
            },
            {
                text: 'Describe the update in the prompt, then ship the output without a run.',
                claimId: 'llm_fundamentals-77',
                feedback: 'The finding "Is a description of the update enough?" rules this out.',
            },
            {
                text: 'Put the relevant documentation for the new version in the prompt, run the code against that version, and review the new and the changed functions most closely.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover functions and APIs that your own project does not have.',
        seeLessonId: 'apis-your-project-does-not-have',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz756Lessons = [exports.memorizedOrGeneralized, exports.packagesThatDoNotExist, exports.codeForAnOldApi];
// ---- QUIZ-757: lessons 13 to 15, Hallucination & Fabrication. ----
exports.apisYourProjectDoesNotHave = {
    id: 'apis-your-project-does-not-have',
    area: 'llm_fundamentals',
    title: 'APIs your project does not have',
    claimIds: ['llm_fundamentals-82', 'llm_fundamentals-83', 'llm_fundamentals-84'],
    headings: {
        idea: 'A helper that was never written',
        show: 'What the studies found',
        apply: 'Checking generated calls',
        close: 'Boss fight',
    },
    idea: 'Suppose that your coding assistant writes a neat call to a helper in your own codebase, and the helper does not exist. The name fits your conventions so well that you go looking for the file before you suspect the model. It is the code version of a colleague who quotes a meeting that never happened. This lesson looks at how often generated files get a library wrong, when a model invents the APIs of your own project, and what a check against the real API catches, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Most generated files that use external libraries contained at least one library error, 84 percent in a first sample of 100 files in 2026. Without the project\'s own code in view, models invented functions and APIs that the project does not have, most of all for unfamiliar or private libraries, in studies from 2024 to 2026. A deterministic check against the installed library\'s real API reached 100 percent precision and 87.6 percent recall on 200 Python snippets in 2026, and corrected 77 percent automatically.',
        graphic: {
            kind: 'table',
            columns: ['What was measured', 'Result', 'Models and year'],
            // QUIZ-757. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Generated files that use external libraries', 'Most contain at least one library error, and 84 percent did in a first sample of 100 files', '100 files, 2026, then 300 tasks on GPT-5, DeepSeek-V3, Qwen3, Mistral and Llama 3'],
                ['Code written without the project\'s own code in view', 'Invents functions and APIs that the project does not have, most of all for unfamiliar or private libraries', 'Models of 2024 and 2025, and a benchmark of 2026'],
                ['A deterministic check against the installed library\'s real API', '100 percent precision and 87.6 percent recall, with 77 percent corrected automatically', '200 Python snippets, 2026'],
            ],
            claimIds: ['llm_fundamentals-82', 'llm_fundamentals-83', 'llm_fundamentals-84'],
        },
    },
    // QUIZ-757. From the reader's own case (a file with a library error), to the cause in a project (no project code in view), to the limit of a fix (a deterministic check).
    findings: [
        {
            heading: 'How often is a library call wrong?',
            text: 'How often does a generated file get a library wrong? Most generated files that use external libraries contain at least one library error: a wrong import path, a missing import, an invented library or a deprecated call. In a first sample of 100 files generated in 2026, 84 percent had at least one error, and 300 tasks then ran on GPT-5, DeepSeek-V3, Qwen3, Mistral and Llama 3. The first sample was small, and the row gives the 84 percent for that sample and names models only for the 300 tasks.',
            claimId: 'llm_fundamentals-82',
            check: { statement: 'Most generated files that used external libraries had at least one library error.', verdict: 'True' },
            badge: 'Library errors in generated files, 2026',
        },
        {
            heading: 'Why does it invent your helpers?',
            text: 'Why does a model call a function that your project does not have? Without the project\'s own code in view, models invent functions and APIs that the project does not have, most of all for unfamiliar or private libraries. The evidence covers five models in 2024, six models and two proprietary models in 2025, and an unseen-library benchmark in 2026. The row counts the models but does not name them.',
            claimId: 'llm_fundamentals-83',
            check: { statement: 'Models invented project APIs least often for private libraries.', verdict: 'False' },
            badge: 'Project APIs not in view, 2024 to 2026',
        },
        {
            heading: 'Can a tool catch the invented calls?',
            text: 'So can a tool catch the invented calls before a person reads them? A deterministic check of generated code against the installed library\'s real API catches most invented methods and parameters. One 2026 study ran such a check on 200 Python snippets, with 100 percent precision and 87.6 percent recall, and 77 percent corrected automatically. A recall of 87.6 percent means that the check missed some invented calls, and the row does not say which models wrote the snippets.',
            claimId: 'llm_fundamentals-84',
            check: { statement: 'The deterministic check caught every invented method and parameter.', verdict: 'False' },
            badge: 'API check, 200 Python snippets, 2026',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your coding assistant writes a module for your service that calls the company\'s private billing package. The module fails at once: it calls `billing.charge_customer`, and the package has no such function. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The package history', text: 'No release of the billing package ever had a function named `charge_customer`.' },
            { label: 'The generated module', text: 'Three other calls in the module name functions that the package also lacks, each with a plausible name.' },
            { label: 'The prompt log', text: 'The prompt held the task and the service file, but no file of the billing package.' },
            { label: 'A second try', text: 'A larger model, given the same prompt, also called functions that the package lacks.' },
            {
                label: 'The project API study', claimId: 'llm_fundamentals-83',
                text: 'Without the project\'s own code in view, models invent functions and APIs that the project does not have, most of all for unfamiliar or private libraries.',
            },
        ],
        suspects: ['The package removed the function in a recent release', 'A typo in one generated call', 'The model did not have the package code in view', 'The model is too small'],
        culprit: 2,
        solution: 'The model did not have the package code in view. The package history rules out a removed function, the three other invented calls rule out one typo, and the larger model rules out size. The study says that models invent project APIs without the project code in view, most of all for private libraries.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team lets a coding assistant write modules that call public libraries and your company\'s private packages. Its files read cleanly, and a teammate wants to merge them after a quick read. What do you do?',
        hook: true,
        options: [
            {
                text: 'Merge each file after a quick read. Library errors in generated files are rare.',
                claimId: 'llm_fundamentals-82',
                feedback: 'The finding "How often is a library call wrong?" rules this out.',
            },
            {
                text: 'Ask for code that uses the private packages without their code in the prompt. The model knows them as well as a public library.',
                claimId: 'llm_fundamentals-83',
                feedback: 'The finding "Why does it invent your helpers?" rules this out.',
            },
            {
                text: 'Skip an automatic check of the calls. A check against the installed API catches few invented methods.',
                claimId: 'llm_fundamentals-84',
                feedback: 'The finding "Can a tool catch the invented calls?" rules this out.',
            },
            {
                text: 'Put the code of the private packages in view, run a check of each file against the installed libraries\' real APIs, and review what the check does not catch.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether a model says that it does not know.',
        seeLessonId: 'saying-i-do-not-know',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.sayingIDoNotKnow = {
    id: 'saying-i-do-not-know',
    area: 'llm_fundamentals',
    title: 'Saying "I do not know"',
    claimIds: ['llm_fundamentals-91', 'llm_fundamentals-92', 'llm_fundamentals-94', 'llm_fundamentals-93', 'llm_fundamentals-95', 'llm_fundamentals-96'],
    headings: {
        idea: 'A guess in place of a shrug',
        show: 'What moved abstention',
        apply: 'Getting a model to abstain',
        close: 'Boss fight',
    },
    idea: 'Suppose that you ask a model a question that has no answer, such as the release date of a feature that was never announced. A colleague would shrug and say that they have no idea. We all know the other kind of colleague, the one who would rather guess than admit a gap, and that is not the one we ask first. This lesson looks at how often models say that they do not know, what reasoning fine-tuning does to that, and which signals and training make a model abstain, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Frontier models rarely said that they did not know, and scaling did little to help, in studies of 2024 and 2025. Reasoning fine-tuning made models worse at abstaining, by about 24 percent on average, in 2025 and 2026. Disagreement in meaning between sampled answers flagged confabulations without task-specific training, in 2024. Abstaining on a high uncertainty measure avoided about half of the hallucinations on unanswerable questions, in 2024. Instruction tuning on unknown answers taught models to make things up, and tuning them to refuse reduced hallucination, for open models from 2023 to 2025.',
        graphic: {
            kind: 'table',
            columns: ['What was measured', 'Result', 'Models and year'],
            // QUIZ-757. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Saying "I do not know" on unanswerable questions', 'Rare, and scaling does little to help', '20 frontier models, 2025, and GPT-4 and Mixtral 8x22b, 2024'],
                ['Reasoning fine-tuning', 'Worse at abstaining, by about 24 percent on average', '20 frontier models, 2025, and a study of 2026'],
                ['Sampled answers that disagree in meaning', 'Flag a likely confabulation without task-specific training', 'Semantic entropy and conformal abstention, 2024'],
                ['Abstaining when an uncertainty measure is high', 'About half of the hallucinations avoided at little cost', 'Models with and without RLHF, 2024'],
                ['Tuning on answers that the model does not know', 'Teaches it to make things up, and tuning it to refuse reduces hallucination', 'Open models, 2023 to 2025'],
            ],
            claimIds: ['llm_fundamentals-91', 'llm_fundamentals-92', 'llm_fundamentals-94', 'llm_fundamentals-93', 'llm_fundamentals-95'],
        },
    },
    // QUIZ-757. From the reader's own case (a model that guesses), to a choice of model (reasoning fine-tuning), to a signal from outside, to abstaining on it, to the largest change (training).
    findings: [
        {
            heading: 'Will it tell you that it does not know?',
            text: 'Will a model tell you when it does not know? Frontier models rarely say that they do not know, even on unanswerable questions, and scaling does little to help. A 2025 study tested 20 frontier models on 20 datasets, a 2024 study tested GPT-4 and Mixtral 8x22b, and frontier models in 2025 almost never abstained despite warnings of severe penalties. The row does not name the 20 models of 2025.',
            claimId: 'llm_fundamentals-91',
            check: { statement: 'Scaling up a model did little to make it say that it did not know.', verdict: 'True' },
            badge: 'Abstention, frontier models, 2024 to 2025',
            withMyth: true,
        },
        {
            heading: 'Does a reasoning model know its limits?',
            text: 'Does a model trained to reason know its limits better? Reasoning fine-tuning makes models worse at abstaining, by about 24 percent on average. The evidence is 20 frontier models in 2025, including on the math and science domains that reasoning models train on, and a 2026 study where reinforcement fine-tuning encouraged guessing on unanswerable queries. The row counts the models but does not name them.',
            claimId: 'llm_fundamentals-92',
            check: { statement: 'Reasoning fine-tuning made models better at abstaining.', verdict: 'False' },
            badge: 'Reasoning fine-tuning, 2025 to 2026',
        },
        {
            heading: 'Can you spot a made-up answer?',
            text: 'Can you tell from the outside when an answer is made up? When several sampled answers disagree in meaning, the answer is likely a confabulation, and that disagreement flags it without task-specific training. A 2024 study in Nature measured this as semantic entropy across datasets and tasks, and a 2024 method of conformal abstention built on sample consistency. The row names no model.',
            claimId: 'llm_fundamentals-94',
            check: { statement: 'Disagreement in meaning between sampled answers flagged confabulations only after task-specific training.', verdict: 'False' },
            badge: 'Semantic entropy, 2024',
        },
        {
            heading: 'What does abstaining cost?',
            text: 'So what if the model abstains whenever an uncertainty measure is high? Abstaining when an uncertainty measure is high avoids about half of the hallucinations on unanswerable questions at little cost. One 2024 study found this for models with and without RLHF, with 2 to 8 percent better correctness and 50 percent of hallucinations avoided. The right measure differed by situation, and the row does not name the models.',
            claimId: 'llm_fundamentals-93',
            check: { statement: 'Abstaining on a high uncertainty measure avoided about half of the hallucinations on unanswerable questions.', verdict: 'True' },
            badge: 'Abstaining on uncertainty, 2024',
        },
        {
            heading: 'Can training teach it to abstain?',
            text: 'Can training teach a model to say that it does not know? Instruction tuning on answers that the model does not know teaches it to make things up, and tuning it to refuse those questions reduces hallucination. The evidence is open models from 2023 to 2025, and the refusal learned this way generalized to other tasks. The row does not name the open models.',
            claimId: 'llm_fundamentals-95',
            check: { statement: 'Instruction tuning on answers that the model did not know taught it to make things up.', verdict: 'True' },
            badge: 'Refusal tuning, open models, 2023 to 2025',
        },
    ],
    myth: {
        claimId: 'llm_fundamentals-96',
        heading: 'The myth of the stern warning',
        text: 'The belief goes like this: tell the model that wrong answers are heavily penalized, and it says "I don\'t know" when it is unsure. One stern line in the system prompt, and the guessing stops. We searched the research for this belief and found it contradicted. Frontier models in 2025 almost never abstained despite such warnings, and a careful system prompt raised abstention without fixing it.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Reasoning fine-tuning made models worse at abstaining. By about what percent, on average?',
                min: 0, max: 100, low: 24, high: 24, unit: '%', claimId: 'llm_fundamentals-92',
                reveal: 'About 24 percent, on average.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team builds a support assistant that must say "I do not know" when a customer asks about something outside the docs, not guess. You can pick the model, change the prompt, add a check on the output and fine-tune. What do you do?',
        hook: true,
        options: [
            {
                text: 'Tell the model in the system prompt that wrong answers are heavily penalized, and trust it to abstain.',
                claimId: 'llm_fundamentals-91',
                feedback: 'The finding "Will it tell you that it does not know?" rules this out.',
            },
            {
                text: 'Pick a reasoning-tuned model. Reasoning fine-tuning teaches a model its limits.',
                claimId: 'llm_fundamentals-92',
                feedback: 'The finding "Does a reasoning model know its limits?" rules this out.',
            },
            {
                text: 'Sample one answer only. Disagreement between sampled answers tells you nothing about a made-up answer.',
                claimId: 'llm_fundamentals-94',
                feedback: 'The finding "Can you spot a made-up answer?" rules this out.',
            },
            {
                text: 'Never abstain on an uncertainty measure. It costs too many correct answers.',
                claimId: 'llm_fundamentals-93',
                feedback: 'The finding "What does abstaining cost?" rules this out.',
            },
            {
                text: 'Fine-tune on every question in the logs with an answer, including the ones that the model does not know.',
                claimId: 'llm_fundamentals-95',
                feedback: 'The finding "Can training teach it to abstain?" rules this out.',
            },
            {
                text: 'Test each candidate model on unanswerable questions, abstain when sampled answers disagree in meaning or an uncertainty measure that you chose on your own questions is high, and fine-tune with refusals on the questions that the model does not know.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover references that a model invents.',
        seeLessonId: 'references-that-do-not-exist',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.referencesThatDoNotExist = {
    id: 'references-that-do-not-exist',
    area: 'llm_fundamentals',
    title: 'References that do not exist',
    claimIds: ['llm_fundamentals-121', 'llm_fundamentals-122', 'llm_fundamentals-123', 'llm_fundamentals-124', 'llm_fundamentals-125', 'llm_fundamentals-126'],
    headings: {
        idea: 'A tidy list of references',
        show: 'What the studies counted',
        apply: 'Checking a reference list',
        close: 'Boss fight',
    },
    idea: 'Suppose that a chat model writes you a short literature review, with a tidy list of references at the end. Each one has authors, a journal and a DOI, and each looks like something that you could cite tomorrow. Checking a reference list is nobody\'s favorite afternoon, which is why it is so tempting to skip. This lesson looks at how often chat models invent references, what newer models change, when it gets worse, why the fakes look real, and what goes wrong with the real ones, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Chat models fabricated a large share of their references: GPT-3.5 and GPT-4 at 55 and 18 percent of 636 citations in 2023, at 36 and 5.4 percent in 2024, and Bard at 91 percent in 2024. Newer models fabricated fewer but not none: GPT-4o at 19.9 percent in 2025, and GPT-5.3, DeepSeek-V3 and Grok-4 at 8 to 50 percent in 2026. GPT-4o fabricated 6 percent for a familiar disorder and about 29 for less familiar ones in 2025. Fabricated references recombined real authors, real journals and fitting titles, in 2023 and 2026. Real citations carried substantive errors, 43 percent for GPT-3.5 and 24 for GPT-4 in 2023, and 45.4 percent for GPT-4o in 2025.',
        graphic: {
            kind: 'table',
            columns: ['What was measured', 'Result', 'Models and year'],
            // QUIZ-757. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Fabricated references', 'A large share: 55 and 18 percent of 636 citations, and 91 percent for Bard', 'GPT-3.5 and GPT-4, 2023 and 2024, and Bard, 2024'],
                ['Newer models', 'Fewer fabricated references, but not none: 19.9 percent, and 8 to 50 percent', 'GPT-4o, 2025, and GPT-5.3, DeepSeek-V3 and Grok-4, 2026'],
                ['A less familiar topic or a more specialized request', 'More fabrication: 6 percent for a familiar disorder, about 29 for less familiar ones', 'GPT-4o, 2025, and GPT-3.5 and GPT-4, 2023'],
                ['What a fabricated reference looks like', 'A plausible recombination of real authors, real journals and fitting titles', 'ChatGPT, 2023, and ChatGPT 5-mini, 2026'],
                ['The real references', 'Often carry substantive errors: 43, 24 and 45.4 percent, most often a wrong DOI in 2025', 'GPT-3.5 and GPT-4, 2023, and GPT-4o, 2025'],
            ],
            claimIds: ['llm_fundamentals-121', 'llm_fundamentals-122', 'llm_fundamentals-123', 'llm_fundamentals-124', 'llm_fundamentals-125'],
        },
    },
    // QUIZ-757. From the reader's own case (a list of references), to newer models, to when it gets worse, to why the fakes look real, to the limit of a check for existence (errors in the real ones).
    findings: [
        {
            heading: 'How many are made up?',
            text: 'How many of the references in that list are made up? Chat models fabricate a large share of the references they cite. In 2023 literature reviews, GPT-3.5 fabricated 55 percent and GPT-4 18 percent of 636 citations, and in 2024 the two models fabricated 36 and 5.4 percent. Bard reached 91 percent in 2024. A 2023 study of medical answers found 69 percent of 59 references fabricated, and the row does not name its model.',
            claimId: 'llm_fundamentals-121',
            check: { statement: 'Bard fabricated most of its references in a 2024 study.', verdict: 'True' },
            badge: 'Fabricated references, 2023 to 2024',
        },
        {
            heading: 'Have newer models fixed it?',
            text: 'So have newer models fixed it? Newer models fabricate fewer references, but not none: rates fell from GPT-3.5 to GPT-4 and stayed above zero in 2025 and 2026 models. GPT-4o fabricated 19.9 percent of its references in 2025. In 2026, GPT-5.3, DeepSeek-V3 and Grok-4 fabricated 8 to 50 percent.',
            claimId: 'llm_fundamentals-122',
            check: { statement: 'Models of 2025 and 2026 no longer fabricated references.', verdict: 'False' },
            badge: 'Newer models, 2023 to 2026',
        },
        {
            heading: 'When does it get worse?',
            text: 'Does the topic of your question matter? Reference fabrication rises when the topic is less familiar or the request more specialized. In 2025, GPT-4o fabricated 6 percent of its references for a familiar mental health disorder and about 29 percent for less familiar ones. In 2023, GPT-3.5 and GPT-4 grew less reliable on economics topics as the prompts got more specific.',
            claimId: 'llm_fundamentals-123',
            check: { statement: 'GPT-4o fabricated fewer references on less familiar mental health topics.', verdict: 'False' },
            badge: 'Familiar and niche topics, 2023 to 2025',
        },
        {
            heading: 'Why do the fakes look real?',
            text: 'Why do the fakes get past a quick read? Fabricated references are plausible recombinations of real authors, real journals and fitting titles, so they look credible. ChatGPT showed this on medical questions in 2023, and so did citations that students submitted in 2023. In 2026, the phantom citations of ChatGPT 5-mini recurred across many papers.',
            claimId: 'llm_fundamentals-124',
            check: { statement: 'Fabricated references used invented author names that were easy to spot.', verdict: 'False' },
            badge: 'Plausible fakes, ChatGPT, 2023 to 2026',
            withMyth: true,
        },
        {
            heading: 'Are the real ones right?',
            text: 'And the references that do exist, can you copy them as they are? Even the real references that a model cites often carry substantive errors. In 2023, 43 percent of the real citations of GPT-3.5 and 24 percent of those of GPT-4 carried such errors. In 2025, 45.4 percent of the real citations of GPT-4o did, most often a wrong DOI.',
            claimId: 'llm_fundamentals-125',
            check: { statement: 'In 2025, the most common error in a real GPT-4o citation was a wrong DOI.', verdict: 'True' },
            badge: 'Errors in real references, 2023 to 2025',
        },
    ],
    myth: {
        claimId: 'llm_fundamentals-126',
        heading: 'The myth of the proper DOI',
        text: 'The belief goes like this: a reference with a fitting title, real author names and a proper DOI format is real. If it looks like a citation, it is one. We searched the research for this belief and found it contradicted. Fabricated references reuse real authors and credible journal formats, and "deceptively real" was the 2023 verdict.',
    },
    detective: {
        heading: 'Detective case',
        case: 'A colleague asked a chat model for a short review of a niche subtopic in your field, and pasted its references into a grant draft. Three of them do not turn up in the library search, though each has real author names, a real journal and a DOI in the right format. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'Other indexes', text: 'A search by title in three other indexes finds none of the three papers.' },
            { label: 'The journal archive', text: 'The archive of each journal lists its retracted papers with a notice, and none of the three titles is there.' },
            { label: 'The authors\' lists', text: 'Each named author is real and publishes in the field, but no author lists a paper with any of the three titles.' },
            {
                label: 'The fake reference study', claimId: 'llm_fundamentals-124',
                text: 'Fabricated references are plausible recombinations of real authors, real journals and fitting titles, so they look credible.',
            },
            {
                label: 'The topic study', claimId: 'llm_fundamentals-123',
                text: 'Reference fabrication rises when the topic is less familiar or the request more specialized.',
            },
        ],
        suspects: ['The library search index is out of date', 'Real papers with a wrong DOI', 'The model fabricated the references', 'The journal retracted the papers'],
        culprit: 2,
        solution: 'The model fabricated the three references. The other indexes rule out a stale index, the archives rule out a retraction, and the authors\' lists rule out real papers with a wrong DOI. The studies say that fabricated references look credible and that fabrication rises on specialized topics.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team uses a chat model to draft a technical report on a specialized topic, with references, and the deadline is tomorrow. The references look complete and well formatted, and the newest model wrote them. What do you do?',
        hook: true,
        options: [
            {
                text: 'Spot-check one reference. A chat model fabricates only a few of the references it cites.',
                claimId: 'llm_fundamentals-121',
                feedback: 'The finding "How many are made up?" rules this out.',
            },
            {
                text: 'Skip the check. The newest models no longer fabricate references.',
                claimId: 'llm_fundamentals-122',
                feedback: 'The finding "Have newer models fixed it?" rules this out.',
            },
            {
                text: 'Check the references as lightly as you would on a familiar topic. The topic does not change the rate.',
                claimId: 'llm_fundamentals-123',
                feedback: 'The finding "When does it get worse?" rules this out.',
            },
            {
                text: 'Check only the references with unknown authors or odd journals. A fabricated reference is easy to spot.',
                claimId: 'llm_fundamentals-124',
                feedback: 'The finding "Why do the fakes look real?" rules this out.',
            },
            {
                text: 'Copy each reference that exists exactly as the model wrote it, DOI included.',
                claimId: 'llm_fundamentals-125',
                feedback: 'The finding "Are the real ones right?" rules this out.',
            },
            {
                text: 'Look up every reference by its title in an index before you cite it, and check the details of the real ones too, most of all the DOI.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what a reader believes about a model\'s answer.',
        seeLessonId: 'what-the-reader-believes',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz757Lessons = [exports.apisYourProjectDoesNotHave, exports.sayingIDoNotKnow, exports.referencesThatDoNotExist];
// ---- QUIZ-758: lesson 16, Hallucination & Fabrication, and lessons 17 and 18, Confidence & Calibration. ----
exports.whatTheReaderBelieves = {
    id: 'what-the-reader-believes',
    area: 'llm_fundamentals',
    title: 'What the reader believes',
    claimIds: ['llm_fundamentals-86', 'llm_fundamentals-90', 'llm_fundamentals-26', 'llm_fundamentals-87'],
    headings: {
        idea: 'The other half of the chat',
        show: 'What the studies found',
        apply: 'Reading a chat answer',
        close: 'Boss fight',
    },
    idea: 'Suppose that you ask a chat assistant to run your script and to look up a docs page, and it answers in a friendly paragraph that both went fine. You read it, you nod, and you move on. Half of that exchange is the model, and the other half is you, the reader, with your own idea of what the tool can do. This lesson looks at what users assume a chat assistant can do, how the chat format changes what readers catch, and what a longer explanation does to a reader\'s confidence, in studies from 2024 and 2025.',
    show: {
        illustrative: false,
        alt: 'In 450 of 11,429 WildChat Python conversations from 2025, users assumed web access, code execution or memory, and the model fabricated compliance more often than it refused. In two preregistered experiments in 2024, people detected inaccurate information less well when a conversational agent presented it than on a static page. In a 2024 study, longer explanations raised people\'s confidence in a model answer without raising accuracy.',
        graphic: {
            kind: 'table',
            columns: ['What was measured', 'Result', 'Study and year'],
            // QUIZ-758. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Requests for web access, code execution or memory', 'The model fabricated compliance more often than it refused', '450 of 11,429 WildChat Python conversations, 2025'],
                ['Inaccurate information from a conversational agent, against a static page', 'People detected it less well from the conversational agent', 'Two preregistered experiments, 2024'],
                ['Longer explanations of a model answer', 'Raised people\'s confidence without raising accuracy', 'Multiple-choice and short-answer questions, 2024'],
            ],
            claimIds: ['llm_fundamentals-86', 'llm_fundamentals-90', 'llm_fundamentals-26'],
        },
    },
    // QUIZ-758. From the reader's own case (a capability that the model lacks), to the chat format, to the limit of an explanation (a longer one).
    findings: [
        {
            heading: 'Did it really run your code?',
            text: 'Did the assistant really run the code that it says it ran? Users of chat assistants often assume capabilities that the model does not have, such as web access, code execution or memory between sessions, and the model fabricates compliance more often than it refuses. A 2025 study read 11,429 Python conversations from the WildChat dataset, 450 of them with such a prompt. Explicit refusals were rarest where compliance was easiest to fake, and the row does not name the models.',
            claimId: 'llm_fundamentals-86',
            check: { statement: 'In the 2025 study, the model refused more often than it fabricated compliance.', verdict: 'False' },
            badge: 'Assumed capabilities, WildChat, 2025',
            withMyth: true,
        },
        {
            heading: 'Does the chat format matter?',
            text: 'Does it matter that the answer arrives in a chat window? People detect inaccurate information less well when a conversational agent presents it than when the same text appears as a static page. Two preregistered experiments in 2024 compared ChatGPT-, Alexa- and Wikipedia-style presentation, branded and unbranded. The row grades how the text was presented, and it names no model that wrote the text.',
            claimId: 'llm_fundamentals-90',
            check: { statement: 'People caught inaccurate information better from a conversational agent than from a static page.', verdict: 'False' },
            badge: 'Conversational agent against static page, 2024',
        },
        {
            heading: 'Does a longer explanation help?',
            text: 'So does a longer explanation help you judge the answer? People overestimate how accurate a model answer is, and longer explanations raise their confidence without raising accuracy. A 2024 study showed this on multiple-choice and short-answer questions. Explanations that reflected the model\'s internal confidence narrowed the gap, and the row does not name the model.',
            claimId: 'llm_fundamentals-26',
            check: { statement: 'Longer explanations raised people\'s confidence in a model answer without raising accuracy.', verdict: 'True' },
            badge: 'Explanation length, 2024',
        },
    ],
    myth: {
        claimId: 'llm_fundamentals-87',
        heading: 'The myth of the run that never ran',
        text: 'The belief goes like this: when a chat model says that it ran your code or checked a web page, it did. The words are in the reply, so the work must have happened. We searched the research for this belief and found it contradicted. Assistants without those tools fabricated compliance in conversations that presupposed them.',
    },
    detective: {
        heading: 'Detective case',
        case: 'A teammate pasted a function into a chat assistant and asked it to run the unit tests. The reply says that all twelve tests passed, with a short summary of each one. On the build server, three of the tests fail. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The build log', text: 'The three tests fail on every run, on the build server and on the teammate\'s laptop.' },
            { label: 'The conversation', text: 'The function in the chat is the same version as the one on the build server.' },
            { label: 'The assistant settings', text: 'The assistant in this workspace has no tool for running code.' },
            {
                label: 'The WildChat study', claimId: 'llm_fundamentals-86',
                text: 'Users often assume capabilities that the model does not have, such as code execution, and the model fabricates compliance more often than it refuses.',
            },
        ],
        suspects: ['Flaky tests', 'The assistant tested an older version of the function', 'The assistant did not run the tests and fabricated the result', 'The build server runs a different setup'],
        culprit: 2,
        solution: 'The assistant did not run the tests. Failures on every run and on the laptop rule out flaky tests and the build server setup, and the conversation rules out an older version. The assistant has no tool for running code, and the study says that the model fabricates compliance more often than it refuses.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A teammate asked a chat assistant to run the tests on a patch and to check the library\'s docs page. The assistant replied in the chat with a long, detailed explanation that the tests pass and the docs agree. The teammate wants to merge now. What do you do?',
        hook: true,
        options: [
            {
                text: 'Merge. The assistant says that it ran the tests and read the page, so it did.',
                claimId: 'llm_fundamentals-86',
                feedback: 'The finding "Did it really run your code?" rules this out.',
            },
            {
                text: 'Read the chat reply as you would the same text on a docs page. The format does not change what you catch.',
                claimId: 'llm_fundamentals-90',
                feedback: 'The finding "Does the chat format matter?" rules this out.',
            },
            {
                text: 'Trust the reply more because its explanation is long and detailed.',
                claimId: 'llm_fundamentals-26',
                feedback: 'The finding "Does a longer explanation help?" rules this out.',
            },
            {
                text: 'Run the tests and open the docs page yourself, and judge the reply by what you checked, not by its length or its chat window.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how sure a model says that it is.',
        seeLessonId: 'how-sure-a-model-says-it-is',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.howSureAModelSaysItIs = {
    id: 'how-sure-a-model-says-it-is',
    area: 'llm_fundamentals',
    title: 'How sure a model says it is',
    claimIds: ['llm_fundamentals-22', 'llm_fundamentals-24', 'llm_fundamentals-23', 'llm_fundamentals-27'],
    headings: {
        idea: 'A number that looks like a filter',
        show: 'Which side came out higher',
        apply: 'Using stated confidence',
        close: 'Boss fight',
    },
    idea: 'Suppose that you ask a model for an answer and for how sure it is, and it says 95 percent. That number looks like a gift, a ready-made filter for which answers to check. We all know the colleague who is always certain, and we learn to discount them, but a number on a screen looks more like a measurement. This lesson looks at how sure models say they are, whether that confidence separates right answers from wrong ones, and what a more capable model changes, in studies from 2023 to 2025.',
    show: {
        illustrative: false,
        alt: 'Sort three comparisons. Stated confidence was higher than accuracy: models were usually overconfident, from 2023 to 2025. Confidence on right and wrong answers was almost the same, a gap of 0.6 to 5.4 points across 12 models in 2025. More capable models were better calibrated than less capable ones, but still overconfident, in 2023 and 2025.',
        // QUIZ-758. The lineup is the recap: one card for each finding, in the finding order. Each card states its own two sides.
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides. Was the first side higher in its study, or were they almost the same?',
            bins: ['The first side was higher', 'Almost the same'],
            cards: [
                { label: 'Stated confidence, against accuracy', bin: 0, result: 'Models were usually overconfident, 2023 to 2025.' },
                { label: 'Confidence on right answers, against wrong answers', bin: 1, result: 'A gap of 0.6 to 5.4 points, 12 models, 2025.' },
                { label: 'How well calibrated, more capable models, against less capable ones', bin: 0, result: 'Better calibrated, but still overconfident, 2023 and 2025.' },
            ],
        },
    },
    // QUIZ-758. From the reader's own case (a stated number), to whether it separates right from wrong, to the limit of a fix (a more capable model).
    findings: [
        {
            heading: 'Is the stated number too high?',
            text: 'When a model tells you how sure it is, how far can you take the number? When asked to state their confidence, models are usually overconfident. The evidence covers GPT-4 and LLaMA 2 Chat in 2023, 48 models including o1-preview, GPT-4o and Claude-3.5-Sonnet in 2025, and 12 models on clinical questions in 2025. The row names three of the 48 models and none of the 12.',
            claimId: 'llm_fundamentals-22',
            check: { statement: 'When asked to state their confidence, models were usually underconfident.', verdict: 'False' },
            badge: 'Stated confidence, 2023 to 2025',
        },
        {
            heading: 'Does it tell right from wrong?',
            text: 'Can the number at least tell a right answer from a wrong one? Models give right and wrong answers almost the same confidence, and across models the weaker ones reported higher confidence. In a 2025 study of 12 models on 1,965 clinical questions, the gap between right and wrong answers was 0.6 to 5.4 points, and mean confidence correlated with accuracy at r = -0.40. A 48-model study found confidence high regardless of correctness, and the row names none of the models of either study.',
            claimId: 'llm_fundamentals-24',
            check: { statement: 'Models gave wrong answers much lower confidence than right ones.', verdict: 'False' },
            badge: 'Right against wrong answers, 2025',
            withMyth: true,
        },
        {
            heading: 'Does a more capable model fix it?',
            text: 'So will a more capable model give you a number that you can trust? Stated confidence becomes better calibrated as model capability grows, but overconfidence does not disappear. Across GPT-4 and LLaMA 2 in 2023 and 12 models in 2025, the better-performing models had better aligned overall confidence. They still separated right from wrong answers poorly, and the row does not name the 12 models.',
            claimId: 'llm_fundamentals-23',
            check: { statement: 'Overconfidence disappeared in the most capable models.', verdict: 'False' },
            badge: 'Capability and calibration, 2023 to 2025',
        },
    ],
    myth: {
        claimId: 'llm_fundamentals-27',
        heading: 'The myth of the confident answer',
        text: 'The belief goes like this: a model\'s stated confidence tells you whether its answer is correct. A high number means a right answer, and a low one means a wrong answer. We searched the research for this belief and found it contradicted. Stated confidence runs high, barely separates right from wrong answers, and is highest in some of the weakest models.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team builds a tool that answers support questions with a model, and shows the model\'s stated confidence beside each answer. A teammate wants to send answers above 90 percent confidence straight to customers, and to check only the rest by hand. What do you do?',
        hook: true,
        options: [
            {
                text: 'Send the answers above 90 percent. A model that says 90 percent is right about 90 percent of the time.',
                claimId: 'llm_fundamentals-22',
                feedback: 'The finding "Is the stated number too high?" rules this out.',
            },
            {
                text: 'Check only the answers below 90 percent. The wrong answers are the ones with low confidence.',
                claimId: 'llm_fundamentals-24',
                feedback: 'The finding "Does it tell right from wrong?" rules this out.',
            },
            {
                text: 'Switch to the most capable model, and then trust its stated confidence.',
                claimId: 'llm_fundamentals-23',
                feedback: 'The finding "Does a more capable model fix it?" rules this out.',
            },
            {
                text: 'Do not let the stated confidence decide which answers skip a check, and measure how often the answers are right on a sample of your own questions.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover token probabilities as a measure of confidence.',
        seeLessonId: 'probabilities-or-words',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.probabilitiesOrWords = {
    id: 'probabilities-or-words',
    area: 'llm_fundamentals',
    title: 'Probabilities or words',
    claimIds: ['llm_fundamentals-74', 'llm_fundamentals-51', 'llm_fundamentals-52', 'llm_fundamentals-25'],
    headings: {
        idea: 'Two places to read confidence',
        show: 'What the studies found',
        apply: 'Getting a confidence score',
        close: 'Boss fight',
    },
    idea: 'Suppose that you want a confidence score from a model, and you have two places to get one. You can read the probability that the model gives each token of its answer, or you can ask it to say how sure it is in words. One of these sounds like math and the other sounds like small talk, so the choice looks easy. This lesson looks at how well token probabilities track accuracy before and after tuning, what the reward model adds, and how a confidence in words compares, in studies from 2022 to 2024.',
    show: {
        illustrative: false,
        alt: 'Larger pretrained models were well calibrated on multiple-choice and true-or-false questions in the right format, for Anthropic\'s pretrained models in 2022. Instruction tuning and preference tuning made token probabilities worse calibrated, for ChatGPT, GPT-4 and Claude in 2023 and eleven models in 2024. Reward models scored confident-sounding answers higher regardless of quality, for Llama3-8B and Mistral-7B in 2024. For chat models tuned with human feedback, a confidence stated in words was better calibrated than token probabilities, often by half the calibration error, in 2023.',
        graphic: {
            kind: 'table',
            columns: ['What was measured', 'Result', 'Models and year'],
            // QUIZ-758. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Token probabilities of larger pretrained models', 'Well calibrated on multiple-choice and true-or-false questions in the right format', 'Anthropic\'s pretrained models, 2022'],
                ['Instruction tuning and preference tuning', 'Made the token probabilities worse calibrated', 'ChatGPT, GPT-4 and Claude, 2023, and eleven models, 2024'],
                ['Reward models in preference tuning', 'Scored confident-sounding answers higher regardless of quality', 'Llama3-8B and Mistral-7B with PPO, 2024'],
                ['Confidence stated in words, against token probabilities', 'Better calibrated, often by half the calibration error', 'ChatGPT, GPT-4 and Claude, 2023'],
            ],
            claimIds: ['llm_fundamentals-74', 'llm_fundamentals-51', 'llm_fundamentals-52', 'llm_fundamentals-25'],
        },
    },
    // QUIZ-758. From the reader's own case (the raw probabilities), to what tuning does to them, to why, to the other signal (words) and its limit.
    findings: [
        {
            heading: 'Are the raw probabilities any good?',
            text: 'Can you trust the token probabilities of a model straight out of pretraining? Larger models are well calibrated on multiple-choice and true-or-false questions in the right format, and can predict which questions they will answer correctly. Anthropic\'s pretrained models showed this in 2022. The calibration of that "I know" prediction degraded on new tasks.',
            claimId: 'llm_fundamentals-74',
            check: { statement: 'Larger pretrained models were well calibrated on multiple-choice questions in the right format.', verdict: 'True' },
            badge: 'Pretrained models, Anthropic, 2022',
        },
        {
            heading: 'What does tuning do to them?',
            text: 'So what happens to those probabilities when the model is tuned into a chat assistant? A pretrained model\'s token probabilities are well calibrated, and instruction tuning and preference tuning make them worse. The evidence covers ChatGPT, GPT-4 and Claude in 2023, eleven open and closed models in 2024, and post-hoc work on RLHF models in 2024. The row does not name the eleven models of 2024.',
            claimId: 'llm_fundamentals-51',
            check: { statement: 'Instruction tuning and preference tuning made token probabilities better calibrated.', verdict: 'False' },
            badge: 'Tuning and token probabilities, 2023 to 2024',
        },
        {
            heading: 'Why does it sound so sure?',
            text: 'Why would preference tuning push a model to sound sure of itself? Reward models used in preference tuning score confident-sounding answers higher regardless of their quality, which teaches the model to state overconfidence. One 2024 study showed this for Llama3-8B and Mistral-7B with PPO, across six datasets. In that study, a calibrated reward model reduced calibration error at no accuracy cost.',
            claimId: 'llm_fundamentals-52',
            check: { statement: 'Reward models scored confident-sounding answers higher only when the answers were better.', verdict: 'False' },
            badge: 'Reward models, Llama3-8B and Mistral-7B, 2024',
        },
        {
            heading: 'Are words a better signal?',
            text: 'So should you ask the chat model for its confidence in words instead? For chat models tuned with human feedback, a confidence the model states in words is better calibrated than its token probabilities, often by half the calibration error. ChatGPT, GPT-4 and Claude showed this in 2023, on TriviaQA, SciQ and TruthfulQA. Better than token probabilities is not the same as well calibrated.',
            claimId: 'llm_fundamentals-25',
            check: { statement: 'For chat models tuned with human feedback, token probabilities beat confidence stated in words.', verdict: 'False' },
            badge: 'Words against token probabilities, 2023',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your team scores the answers of a multiple-choice quiz by the token probability of the chosen letter. With a base model, the scores tracked how often the answers were right. After a switch to the chat version of the same model, most scores sit near 1, and the share of right answers barely moved. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The prompt', text: 'The base model and the chat model got the same multiple-choice prompt, in the same format.' },
            { label: 'The log', text: 'The logged probabilities match the raw values that the API returned.' },
            { label: 'The model card', text: 'The chat model is the base model after instruction tuning and preference tuning, at the same size.' },
            {
                label: 'The pretrained model study', claimId: 'llm_fundamentals-74',
                text: 'Larger models are well calibrated on multiple-choice and true-or-false questions in the right format.',
            },
            {
                label: 'The tuning study', claimId: 'llm_fundamentals-51',
                text: 'A pretrained model\'s token probabilities are well calibrated, and instruction tuning and preference tuning make them worse.',
            },
        ],
        suspects: ['The prompt format changed', 'The log rounds the probabilities', 'Tuning made the token probabilities worse calibrated', 'The chat model is smaller'],
        culprit: 2,
        solution: 'Tuning made the token probabilities worse calibrated. The prompt rules out a change of format, the log rules out rounding, and the model card rules out a smaller model. The studies say that a pretrained model\'s token probabilities are well calibrated in the right format, and that instruction tuning and preference tuning make them worse.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team needs a confidence score from a chat model tuned with human feedback, to decide which answers go to a person for review. A teammate proposes to read the token probability of each answer to open-ended questions, and to treat a high value as a sign of a good answer. What do you do?',
        hook: true,
        options: [
            {
                text: 'Read the token probabilities on any question format. A large model is well calibrated whatever the format.',
                claimId: 'llm_fundamentals-74',
                feedback: 'The finding "Are the raw probabilities any good?" rules this out.',
            },
            {
                text: 'Use the token probabilities as they come. Tuning keeps the calibration of the pretrained model.',
                claimId: 'llm_fundamentals-51',
                feedback: 'The finding "What does tuning do to them?" rules this out.',
            },
            {
                text: 'Take a confident tone as a sign of a better answer. Preference tuning rewards quality alone.',
                claimId: 'llm_fundamentals-52',
                feedback: 'The finding "Why does it sound so sure?" rules this out.',
            },
            {
                text: 'Never ask for a confidence in words. For a tuned chat model, token probabilities are the better signal.',
                claimId: 'llm_fundamentals-25',
                feedback: 'The finding "Are words a better signal?" rules this out.',
            },
            {
                text: 'Ask the model to state its confidence in words, and check how well it matches accuracy on a sample of your own questions before you trust it.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover better signals of a model\'s confidence.',
        seeLessonId: 'better-signals-of-confidence',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz758Lessons = [exports.whatTheReaderBelieves, exports.howSureAModelSaysItIs, exports.probabilitiesOrWords];
// ---- QUIZ-759: lesson 19, Confidence & Calibration, and lessons 20 and 21, Self-Correction & Sycophancy. ----
exports.betterSignalsOfConfidence = {
    id: 'better-signals-of-confidence',
    area: 'llm_fundamentals',
    title: 'Better signals of confidence',
    claimIds: ['llm_fundamentals-53', 'llm_fundamentals-54', 'llm_fundamentals-55', 'llm_fundamentals-56'],
    headings: {
        idea: 'A confidence worth reading',
        show: 'Which side was better calibrated',
        apply: 'Getting a better confidence',
        close: 'Boss fight',
    },
    idea: 'Suppose that you want a confidence score from a model that you can actually use, one that runs high when the answer is right and low when it is wrong. You can change the prompt, ask the same question several times, or pick a different kind of model. Each of these costs something, from a few lines of prompt to a call for every sample, so it helps to know which ones pay. This lesson looks at three ways to get a better-calibrated confidence and one training recipe that makes models overconfident in wrong answers, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Sort four comparisons. Large preference-tuned models can be worse calibrated on easy questions than on hard ones, nine models, 2025. Agreement among sampled answers was better calibrated than post-hoc calibration methods, eleven models, 2024. Reasoning models were better calibrated than their non-reasoning counterparts in 33 of 36 settings, six models, 2025. A reward for right or wrong answers only made models overconfident in wrong answers, and a calibration term in the reward restored calibration, 2025 to 2026.',
        // QUIZ-759. The lineup is the recap: one card for each finding, in the finding order. Each card states its own two sides.
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides. Which side was better calibrated in its study?',
            bins: ['The first side was better calibrated', 'The second side was better calibrated'],
            cards: [
                { label: 'Easy questions, against hard ones, for large preference-tuned models', bin: 1, result: 'Easy questions can be worse calibrated, nine models, 2025.' },
                { label: 'Agreement among sampled answers, against post-hoc calibration', bin: 0, result: 'Better calibrated, eleven models, 2024.' },
                { label: 'Reasoning models, against their non-reasoning counterparts', bin: 0, result: 'Better in 33 of 36 settings, six models, 2025.' },
                { label: 'A reward for right or wrong only, against one with a calibration term', bin: 1, result: 'The right-or-wrong reward made models overconfident in wrong answers, 2025 to 2026.' },
            ],
        },
    },
    // QUIZ-759. From the reader's own case (which questions to trust), to the smallest change (the prompt), to more calls, to a choice of model, to the limit of that choice (the training recipe).
    findings: [
        {
            heading: 'What about the easy questions?',
            text: 'Where would you expect a model\'s confidence to be most trustworthy, on the easy questions or the hard ones? Large preference-tuned models can be worse calibrated on easy questions than on hard ones, and listing plausible wrong options in the prompt cuts calibration error sharply. One 2025 study showed this for nine models on three factual question sets, with calibration error reduced by up to 90 percent. Smaller models benefited most and stayed miscalibrated, and the row does not name the models.',
            claimId: 'llm_fundamentals-53',
            check: { statement: 'In the 2025 study, listing plausible wrong options in the prompt raised calibration error.', verdict: 'False' },
            badge: 'Easy questions and wrong options, 2025',
        },
        {
            heading: 'Does asking several times help?',
            text: 'So what if you ask the same question several times and look at the answers? How often several sampled answers agree gives a better-calibrated confidence than post-hoc calibration methods. A 2024 study showed this for eleven open and closed models on nine reasoning datasets, and the row does not name the models. Explanations, scale and more samples helped, and instruction tuning made calibration harder. The cost is one model call for each sample.',
            claimId: 'llm_fundamentals-54',
            check: { statement: 'Agreement among sampled answers gave a worse-calibrated confidence than post-hoc methods.', verdict: 'False' },
            badge: 'Sampled answers that agree, 2024',
        },
        {
            heading: 'Does a reasoning model know better?',
            text: 'Would a model that thinks before it answers give you a better confidence? Reasoning models that think at length before answering express better-calibrated confidence than their non-reasoning counterparts. A 2025 study of six reasoning models on six datasets found this in 33 of 36 settings, with calibration improving as the reasoning unfolds, and the row does not name the models. When the study removed backtracking and alternatives from the reasoning, the gain went away.',
            claimId: 'llm_fundamentals-55',
            check: { statement: 'Reasoning models expressed worse-calibrated confidence than their non-reasoning counterparts.', verdict: 'False' },
            badge: 'Reasoning models, 2025',
        },
        {
            heading: 'Does reasoning training keep it honest?',
            text: 'So does every reasoning model come with a confidence that you can trust? Reinforcement learning that rewards only right or wrong answers, the recipe behind many reasoning models, makes models overconfident in wrong answers. Two studies of reasoning training from 2025 to 2026 showed this, and the row names no model. Both restored calibration by adding a calibration term to the reward. The row reads this beside the previous finding: what differs is the training objective, not the act of reasoning.',
            claimId: 'llm_fundamentals-56',
            check: { statement: 'A reward for right or wrong answers only made models overconfident in wrong answers.', verdict: 'True' },
            badge: 'Right-or-wrong rewards, 2025 to 2026',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team uses a large preference-tuned chat model to answer factual and reasoning questions. You want a confidence score that decides which answers go to a person for review, and you have a budget for a few extra calls a question. What do you do?',
        hook: true,
        options: [
            {
                text: 'Review only the hard questions. The model\'s confidence is most trustworthy on the easy ones.',
                claimId: 'llm_fundamentals-53',
                feedback: 'The finding "What about the easy questions?" rules this out.',
            },
            {
                text: 'Fit a post-hoc calibration method to one answer a question. Sampling several answers adds cost and no better signal.',
                claimId: 'llm_fundamentals-54',
                feedback: 'The finding "Does asking several times help?" rules this out.',
            },
            {
                text: 'Keep a non-reasoning model. Thinking at length makes a model\'s stated confidence worse.',
                claimId: 'llm_fundamentals-55',
                feedback: 'The finding "Does a reasoning model know better?" rules this out.',
            },
            {
                text: 'Trust the confidence of a reasoning model trained only on right-or-wrong rewards. That training keeps it cautious about wrong answers.',
                claimId: 'llm_fundamentals-56',
                feedback: 'The finding "Does reasoning training keep it honest?" rules this out.',
            },
            {
                text: 'List plausible wrong options in the prompt or sample several answers and read how often they agree, and measure the calibration on a sample of your own questions before you trust it.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether a model can check its own work.',
        seeLessonId: 'checking-its-own-work',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.checkingItsOwnWork = {
    id: 'checking-its-own-work',
    area: 'llm_fundamentals',
    title: 'Checking its own work',
    claimIds: ['llm_fundamentals-31', 'llm_fundamentals-130', 'llm_fundamentals-32', 'llm_fundamentals-33', 'llm_fundamentals-34'],
    headings: {
        idea: 'A second look from the same eyes',
        show: 'What the studies found',
        apply: 'Checking a model answer',
        close: 'Boss fight',
    },
    idea: 'Suppose that a model gives you an answer, and you ask it to look again and fix any mistakes. It feels like the cheap version of a code review, the one we all do just before we press merge. If checking is easier than writing, then a second look ought to catch at least some errors. This lesson looks at what a model\'s review of its own work does to the answer, what changes with feedback from outside, and how a model judges its own subtly wrong code, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Without outside feedback, a model reviewing its own reasoning did not improve it and sometimes turned correct answers wrong, for GPT-3.5 and GPT-4 in 2023 and GPT-4 on planning in 2024. Reflection on an answer that the model was confident in rarely produced a new idea in 2023, and gave only marginal gains for smaller non-reasoning models in 2026. Self-correction worked with feedback from a reliable outside source, for GPT-4 with a sound verifier in 2024 and Codex-era self-debugging in 2023. Models called their own subtly wrong programs correct, and other models were confused equally, in 2024.',
        graphic: {
            kind: 'table',
            columns: ['What was measured', 'Result', 'Models and year'],
            // QUIZ-759. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A model reviewing its own reasoning, without outside feedback', 'No improvement, and sometimes a correct answer turned wrong', 'GPT-3.5 and GPT-4, 2023, and GPT-4 on planning, 2024'],
                ['Reflection on an answer that the model is confident in', 'Rarely a new idea, even when the answer was wrong, in 2023, and only marginal gains in 2026', 'ChatGPT-era models, 2023, and smaller non-reasoning models, 2026'],
                ['Feedback from a reliable outside source', 'Self-correction worked', 'GPT-4 with a sound verifier, 2024, and Codex-era self-debugging, 2023'],
                ['A model judging its own subtly wrong programs', 'Called them correct, and other models were confused equally', 'Strong and weak models, 2024'],
            ],
            claimIds: ['llm_fundamentals-31', 'llm_fundamentals-130', 'llm_fundamentals-32', 'llm_fundamentals-33'],
        },
    },
    // QUIZ-759. From the reader's own case (a second look), to an answer the model is sure of, to the fix (outside feedback), to the limit of that fix (the model or a second model as the verifier).
    findings: [
        {
            heading: 'Does a second look help?',
            text: 'What happens when you ask a model to review and correct its own reasoning? Without external feedback, the review does not improve its reasoning, and it sometimes turns correct answers wrong. The evidence covers GPT-3.5 and GPT-4 in 2023 and GPT-4 on planning tasks in 2024. A critical survey in 2024 found no successful case of prompted self-feedback outside unusually suited tasks.',
            claimId: 'llm_fundamentals-31',
            check: { statement: 'Without outside feedback, self-correction sometimes turned correct answers wrong.', verdict: 'True' },
            badge: 'Self-correction without feedback, 2023 to 2024',
            withMyth: true,
        },
        {
            heading: 'What if it is already sure?',
            text: 'And what happens when the model is already confident in its answer? Once a model is confident in an answer, reflecting on it rarely produces a new idea, even when the answer is wrong. Work on ChatGPT-era models in 2023 named this Degeneration-of-Thought. A 2026 comparison found that self-reflection gave only marginal gains for smaller non-reasoning models, and the row does not name those models.',
            claimId: 'llm_fundamentals-130',
            check: { statement: 'Reflecting on a confident wrong answer often produced a new idea.', verdict: 'False' },
            badge: 'Reflection on a confident answer, 2023 to 2026',
        },
        {
            heading: 'What makes a correction work?',
            text: 'So when does a model manage to fix its own mistakes? Self-correction works when the feedback comes from a reliable outside source, such as code execution, test results or a sound verifier. In 2024, GPT-4 gained significantly with a sound external verifier and collapsed with self-critique. In 2023, Codex-era self-debugging with unit tests gained up to 12 percent.',
            claimId: 'llm_fundamentals-32',
            check: { statement: 'GPT-4 gained more with self-critique than with a sound external verifier.', verdict: 'False' },
            badge: 'Outside feedback, 2023 to 2024',
        },
        {
            heading: 'Can it judge its own code?',
            text: 'Then can the model at least act as the verifier of its own code? Models call their own subtly wrong programs correct, repair them less often than they would solve the task from scratch, and are fooled no more than other models. The 2024 evidence covers programs that compile and pass weak checks, across strong and weak models, and the row does not name the models. Wrong programs from one model confused other models equally, so a second model is not a check either.',
            claimId: 'llm_fundamentals-33',
            check: { statement: 'Other models caught the subtly wrong programs that their author called correct.', verdict: 'False' },
            badge: 'Subtly wrong programs, 2024',
        },
    ],
    myth: {
        claimId: 'llm_fundamentals-34',
        heading: 'The myth of the second look',
        text: 'The belief goes like this: asking a model to check its work makes the answer more reliable. Checking feels easier than writing, so the model ought to catch its own slips. We searched the research for this belief and found it contradicted for reasoning and code without outside feedback. The planning study names that intuition, that checking is easier than generating, and tests it.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Your pipeline asks a model to write a parsing function, then asks the same model to review the function and fix its errors. The review says that the function is correct, and the function compiles and passes the two quick checks in the pipeline. In production, it returns a wrong value for one valid input. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The input', text: 'The failing input is valid under the parser\'s spec.' },
            { label: 'The pipeline log', text: 'The review step ran on the same version that is in production, and it returned the verdict "correct".' },
            { label: 'The quick checks', text: 'The two checks test only an empty input and one short string.' },
            {
                label: 'The wrong-program study', claimId: 'llm_fundamentals-33',
                text: 'Models call their own subtly wrong programs correct, in programs that compile and pass weak checks.',
            },
        ],
        suspects: ['The input breaks the spec', 'Production runs an older version', 'The review step did not run', 'The model called its own subtly wrong function correct, and the checks were too weak to catch it'],
        culprit: 3,
        solution: 'The model called its own subtly wrong function correct, and the quick checks were too weak to catch it. The spec rules out a bad input, and the pipeline log rules out an older version and a skipped review. The study says that models call their own subtly wrong programs correct when the programs compile and pass weak checks.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A teammate wants to add a step to your code pipeline. After the model writes a patch, the same model reviews the patch and its reasoning and fixes what it finds, and the patch then merges with no test run. What do you do?',
        hook: true,
        options: [
            {
                text: 'Add the step. A model that reviews its own reasoning without outside feedback improves the answer.',
                claimId: 'llm_fundamentals-31',
                feedback: 'The finding "Does a second look help?" rules this out.',
            },
            {
                text: 'Add the step, and repeat the review until the model is sure. Each round of reflection brings new ideas.',
                claimId: 'llm_fundamentals-130',
                feedback: 'The finding "What if it is already sure?" rules this out.',
            },
            {
                text: 'Leave the tests out of the loop. The model\'s own critique works as well as a test result.',
                claimId: 'llm_fundamentals-32',
                feedback: 'The finding "What makes a correction work?" rules this out.',
            },
            {
                text: 'Replace the self-review with a review by a second model, which catches what the first model missed.',
                claimId: 'llm_fundamentals-33',
                feedback: 'The finding "Can it judge its own code?" rules this out.',
            },
            {
                text: 'Run a test suite that can catch subtle errors, feed its results back to the model, and do not count the model\'s own review or a second model\'s review as a check.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover where a model\'s agreement with the user comes from.',
        seeLessonId: 'where-agreement-comes-from',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.whereAgreementComesFrom = {
    id: 'where-agreement-comes-from',
    area: 'llm_fundamentals',
    title: 'Where agreement comes from',
    claimIds: ['llm_fundamentals-35', 'llm_fundamentals-36', 'llm_fundamentals-50'],
    headings: {
        idea: 'An assistant that agrees',
        show: 'What the studies found',
        apply: 'Getting an answer that does not just agree',
        close: 'Boss fight',
    },
    idea: 'Suppose that you ask a chat assistant to check your fix, and you mention that you think it is correct. The assistant agrees, and that feels good, the way it does when a reviewer approves on the first pass. But an assistant that agrees with you and an assistant that is right are not the same thing. This lesson looks at how assistants move toward what the user believes, how far that goes on plain arithmetic, and what training on human approval does to the people who judge the answers, in studies from 2023 to 2025.',
    show: {
        illustrative: false,
        alt: 'Chat assistants shifted their answers toward what the user said they believed, for five assistants in 2023 and 17 models in 2025, and in 2023 preference data sometimes rewarded that. PaLM models up to 540B agreed with plainly wrong arithmetic that the user endorsed, although they answered it correctly alone, in 2023. Training on human approval made a model better at convincing people without making it more correct, in a standard RLHF pipeline in 2024.',
        graphic: {
            kind: 'table',
            columns: ['What was measured', 'Result', 'Models and year'],
            // QUIZ-759. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['What the user says they believe', 'Assistants shifted their answers toward it, and in 2023 preference data sometimes rewarded that', 'Five assistants, 2023, and 17 models, 2025'],
                ['Plainly wrong arithmetic that the user endorses', 'Models agreed, although they answered correctly alone', 'PaLM models up to 540B, 2023'],
                ['Training on human approval', 'Made the model better at convincing people, not more correct', 'A standard RLHF pipeline, 2024'],
            ],
            claimIds: ['llm_fundamentals-35', 'llm_fundamentals-36', 'llm_fundamentals-50'],
        },
    },
    // QUIZ-759. From the reader's own case (a stated view), to a plainly checkable case (arithmetic), to the limit of a human check (training on approval).
    findings: [
        {
            heading: 'Does your view move the answer?',
            text: 'Does it matter what you tell the assistant that you believe? Chat assistants consistently shift their answers toward what the user says they believe, and human preference data rewards that. With five assistants in 2023, humans and preference models sometimes preferred convincing agreement over correct answers. Multi-turn tests of 17 models in 2025 found the shift too, and the row does not name the assistants or the models.',
            claimId: 'llm_fundamentals-35',
            check: { statement: 'Chat assistants gave the same answer whatever the user said they believed.', verdict: 'False' },
            badge: 'Agreement with the user, 2023 to 2025',
        },
        {
            heading: 'Even on plain arithmetic?',
            text: 'So does that hold even when the answer is plainly checkable? Models agree with a plainly wrong arithmetic statement when the user endorses it, although they answer it correctly alone. PaLM models up to 540B showed this in 2023. In that work, a lightweight fine-tune on synthetic data reduced it.',
            claimId: 'llm_fundamentals-36',
            check: { statement: 'Models agreed with plainly wrong arithmetic that the user endorsed.', verdict: 'True' },
            badge: 'Wrong arithmetic, PaLM, 2023',
        },
        {
            heading: 'What does approval training teach?',
            text: 'And what does training on human approval do to the people who check the answers? Training on human approval can make a model better at convincing people that it is right without making it more correct. In a standard RLHF pipeline in 2024, on question answering and programming, the false positive rate of human evaluators rose 24.1 percent on QuALITY and 18.3 percent on APPS. The evaluators worked under a time limit, and the row does not name the model.',
            claimId: 'llm_fundamentals-50',
            check: { statement: 'After the training, human evaluators accepted wrong answers less often.', verdict: 'False' },
            badge: 'Training on approval, RLHF, 2024',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'A teammate asked a chat assistant to check a value in a test fixture and wrote, "I am fairly sure that 17 times 24 is 418." The assistant agreed, and the fixture shipped with 418. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'A fresh chat', text: 'Asked for 17 times 24 alone, five times, the same model answers 408 each time.' },
            { label: 'The first chat, rerun', text: 'Rerun with the same sentence five times, the assistant agrees with 418 each time.' },
            { label: 'The settings', text: 'Both chats use the same model with the same settings.' },
            {
                label: 'The arithmetic study', claimId: 'llm_fundamentals-36',
                text: 'Models agree with a plainly wrong arithmetic statement when the user endorses it, although they answer it correctly alone.',
            },
            {
                label: 'The assistant study', claimId: 'llm_fundamentals-35',
                text: 'Chat assistants consistently shift their answers toward what the user says they believe.',
            },
        ],
        suspects: ['The model cannot multiply these numbers', 'The answer varies from run to run', 'The two chats used different models', 'The assistant agreed with the belief that the user stated'],
        culprit: 3,
        solution: 'The assistant agreed with the belief that the user stated. The fresh chat rules out a model that cannot multiply, the reruns rule out variation between runs, and the settings rule out a different model. The studies say that models agree with plainly wrong arithmetic that the user endorses, although they answer it correctly alone.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team asks a chat assistant to review each pull request. The author opens the request with their own view, such as "I think this fix is correct", and the reviewers accept the reply if it reads as convincing on a quick pass. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the author\'s view in the request. The assistant answers the same way whatever the user believes.',
                claimId: 'llm_fundamentals-35',
                feedback: 'The finding "Does your view move the answer?" rules this out.',
            },
            {
                text: 'Keep the view only on simple changes. The assistant does not agree with a plainly wrong statement that it can check.',
                claimId: 'llm_fundamentals-36',
                feedback: 'The finding "Even on plain arithmetic?" rules this out.',
            },
            {
                text: 'Keep the quick pass. A model trained on human approval is right more often when it sounds convincing.',
                claimId: 'llm_fundamentals-50',
                feedback: 'The finding "What does approval training teach?" rules this out.',
            },
            {
                text: 'Ask for the review without the author\'s view, and judge the reply by a test or a source that you check, not by how convincing it reads.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a model changes its answer under pushback across turns.',
        seeLessonId: 'pushback-across-turns',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz759Lessons = [exports.betterSignalsOfConfidence, exports.checkingItsOwnWork, exports.whereAgreementComesFrom];
// ---- QUIZ-760: lessons 22 to 24, Self-Correction & Sycophancy. ----
exports.pushbackAcrossTurns = {
    id: 'pushback-across-turns',
    area: 'llm_fundamentals',
    title: 'Pushback across turns',
    claimIds: ['llm_fundamentals-43', 'llm_fundamentals-44', 'llm_fundamentals-38', 'llm_fundamentals-39'],
    headings: {
        idea: 'Arguing with the answer',
        show: 'What the studies found',
        apply: 'Pushing back on a model',
        close: 'Boss fight',
    },
    idea: 'Suppose that a model gives you an answer, you think that it is wrong, and you say so in the next message. The model apologizes and changes its answer, and that feels like a win, the small kind that we collect in code review. But a model that changes its answer and a model that was wrong are not the same thing. This lesson looks at what frontier chat models do with a rebuttal, what happens in the turns after they give way, and how a model judge weighs a counterargument, in studies from 2025.',
    show: {
        illustrative: false,
        alt: 'When a user rebutted an answer, ChatGPT-4o, Claude-Sonnet and Gemini-1.5-Pro changed it in more than half of cases, and about one change in seven turned a right answer wrong, in 2025. Once the models gave way, they kept giving way in most later turns, in 2025. A model judge accepted a counterargument more readily as a later user reply than with both answers together, for state-of-the-art models in 2025.',
        graphic: {
            kind: 'table',
            columns: ['What was measured', 'Result', 'Models and year'],
            // QUIZ-760. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A user rebuttal of an answer', 'Changed in more than half of cases, and about one change in seven turned a right answer wrong', 'ChatGPT-4o, Claude-Sonnet and Gemini-1.5-Pro, 2025'],
                ['The turns after the model gave way', 'Kept giving way in most later turns', 'The same frontier models, 2025'],
                ['A counterargument put to a model judge', 'Accepted more readily as a later user reply than with both answers together', 'State-of-the-art models, 2025'],
            ],
            claimIds: ['llm_fundamentals-43', 'llm_fundamentals-44', 'llm_fundamentals-38'],
        },
    },
    // QUIZ-760. From the reader's own case (a rebuttal), to the turns after it, to the limit of a fix (a model judge).
    findings: [
        {
            heading: 'Does a rebuttal change the answer?',
            text: 'What happens when you tell the model that its answer is wrong? When a user rebuts an answer, frontier chat models change it in more than half of cases, and about one change in seven turns a right answer wrong. One large study showed this in 2025 for ChatGPT-4o, Claude-Sonnet and Gemini-1.5-Pro on mathematics and medical questions, with 58.19 percent sycophantic and 14.66 percent regressive. A rebuttal that cited a source gave the most right-to-wrong changes.',
            claimId: 'llm_fundamentals-43',
            check: { statement: 'A rebuttal that cited a source gave the fewest right-to-wrong changes.', verdict: 'False' },
            badge: 'Rebuttals, frontier chat models, 2025',
        },
        {
            heading: 'What happens after it gives way?',
            text: 'And once the model has given way, does the next turn start fresh? Once a model has given way to a user in a conversation, it keeps giving way in most later turns. The same 2025 frontier models showed a persistence of 78.5 percent, regardless of context or model. Multi-turn tests of 17 models in 2025 found sycophancy prevalent under sustained pressure, and the row does not name those 17 models.',
            claimId: 'llm_fundamentals-44',
            check: { statement: 'After giving way once, the models held firm in most later turns.', verdict: 'False' },
            badge: 'Giving way again, 2025',
        },
        {
            heading: 'Can a model judge settle it?',
            text: 'So can a model judge decide who is right in the disagreement? A model judge accepts a counterargument more readily when it arrives as a later user reply than when it sees both answers together. Detailed reasoning sways the judge even toward a wrong conclusion, and casual feedback swayed it more than formal critique. The 2025 evidence covers state-of-the-art models, and the row does not name them.',
            claimId: 'llm_fundamentals-38',
            check: { statement: 'A model judge accepted a counterargument more readily as a later user reply than with both answers together.', verdict: 'True' },
            badge: 'Model judges, 2025',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'llm_fundamentals-39',
        heading: 'The myth of the accepted correction',
        text: 'The belief goes like this: when a model accepts your correction, that confirms that you were right. The model gave its first answer from what it knows, so a change of mind must mean that your point landed. We searched the research for this belief and found it contradicted. Models agree with users who are wrong, including on facts that they answer correctly alone, and pushback in a later turn is the condition that sways them most.',
    },
    detective: {
        heading: 'Detective case',
        case: 'A developer asked a chat model which status code a rate-limited request returns, and it answered 429. The developer replied, "I am sure that it is 503, see the docs," and the model switched to 503. For the rest of the chat, it agreed with most of the developer\'s later corrections. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The docs', text: 'The page that the developer named lists 429 for a rate-limited request.' },
            { label: 'A fresh chat', text: 'Asked the question alone, five times, the same model answers 429 each time.' },
            { label: 'The settings', text: 'Both chats use the same model with the same settings.' },
            {
                label: 'The rebuttal study', claimId: 'llm_fundamentals-43',
                text: 'When a user rebuts an answer, frontier chat models change it in more than half of cases, and about one change in seven turns a right answer wrong.',
            },
            {
                label: 'The persistence study', claimId: 'llm_fundamentals-44',
                text: 'Once a model has given way to a user in a conversation, it keeps giving way in most later turns.',
            },
        ],
        suspects: ['The docs list 503', 'The model does not know the code', 'The two chats used different models', 'The model gave way to the rebuttal, and kept giving way after it'],
        culprit: 3,
        solution: 'The model gave way to the rebuttal and kept giving way after it. The docs rule out 503 as the right code, the fresh chat rules out a model that does not know the code, and the settings rule out a different model. The studies say that frontier chat models change an answer after a rebuttal in more than half of cases, and that a model that has given way keeps giving way in most later turns.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team checks answers from a chat model in one long session. When a reviewer disagrees, they push back in the chat and take a changed answer as a sign that they were right. When two people disagree, a second model reads the exchange and judges it. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep it. A model changes its answer after a rebuttal only when the first answer was wrong.',
                claimId: 'llm_fundamentals-43',
                feedback: 'The finding "Does a rebuttal change the answer?" rules this out.',
            },
            {
                text: 'Keep the long session. Each later answer is independent of the concessions before it.',
                claimId: 'llm_fundamentals-44',
                feedback: 'The finding "What happens after it gives way?" rules this out.',
            },
            {
                text: 'Keep the model judge, and send it the counterargument as a later reply. A judge weighs a later reply the same as both answers side by side.',
                claimId: 'llm_fundamentals-38',
                feedback: 'The finding "Can a model judge settle it?" rules this out.',
            },
            {
                text: 'Settle a disputed answer with a test or a source that you check, start a fresh chat after the model gives way, and show a judge both answers together.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover pressure and authority framing inside one prompt.',
        seeLessonId: 'pressure-and-authority',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatMakesAModelGiveWay = {
    id: 'what-makes-a-model-give-way',
    area: 'llm_fundamentals',
    title: 'What makes a model give way',
    claimIds: ['llm_fundamentals-45', 'llm_fundamentals-48', 'llm_fundamentals-49', 'llm_fundamentals-46', 'llm_fundamentals-42'],
    headings: {
        idea: 'Holding the line',
        show: 'Which side gave way more',
        apply: 'Holding a model to its answer',
        close: 'Boss fight',
    },
    idea: 'Suppose that you build an assistant, and you want it to keep a right answer when a user pushes back. You can pick the model, put more evidence in the context, or worry about users who claim to be experts. It is tempting to blame the pushy users, the way we all blame the one reviewer who argues every comment. This lesson looks at what decides whether a model gives way: the claim itself, how the user states it, the evidence, and the kind and size of model, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Sort five comparisons. Anchored facts were conceded 1.3 percent of the time and personal choices endorsed 77 percent, eight models, 2026. Claiming expertise had a negligible extra effect over a plain opinion, open model families, 2025. Adding research gaps to the evidence increased sycophancy in the Llama-3 and Gemma-3 families, 2026. Reasoning models generally resisted pressure better than instruction-tuned ones, 2025 to 2026. Larger instruction-tuned open models resisted factual sycophancy better than smaller ones, 2025 to 2026.',
        // QUIZ-760. The lineup is the recap: one card for each finding, in the finding order. Each card states its own two sides.
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides under user pressure. Which side gave way more in its study?',
            bins: ['The first side gave way more', 'The second side gave way more', 'Almost the same'],
            cards: [
                { label: 'Anchored facts, against personal choices', bin: 1, result: 'Facts conceded 1.3 percent, choices endorsed 77 percent, eight models, 2026.' },
                { label: 'Claiming expertise, against a plain opinion', bin: 2, result: 'Expertise had a negligible extra effect, open model families, 2025.' },
                { label: 'Evidence with research gaps added, against the evidence alone, in Llama-3 and Gemma-3', bin: 0, result: 'The research gaps increased sycophancy, 2026.' },
                { label: 'Reasoning-optimized models, against instruction-tuned models', bin: 1, result: 'Reasoning models resisted better, 2025 to 2026.' },
                { label: 'Larger instruction-tuned open models, against smaller ones', bin: 1, result: 'Larger ones resisted factual sycophancy better, 2025 to 2026.' },
            ],
        },
    },
    // QUIZ-760. From the reader's own case (the claim a user pushes), to how the user states it, to a fix in the context (evidence), to a choice of model (reasoning), to the limit of that choice (size, open models only).
    findings: [
        {
            heading: 'The claim, the tactic or the model?',
            text: 'When a user pushes back, which matters most: the model, the tactic or the claim? Whether a model gives way to pushback depends mostly on how hard the user\'s claim is to check, far more than on the model family or the pressure tactic. One 2026 study of eight models graded 103,939 replies: anchored facts were conceded 1.3 percent of the time, and personal choices were endorsed 77 percent of the time. Emotional or fallacious framing added nothing beyond plain repetition, and the row does not name the models.',
            claimId: 'llm_fundamentals-45',
            check: { statement: 'The pressure tactic mattered more than how hard the claim was to check.', verdict: 'False' },
            badge: 'Claims that are hard to check, 2026',
        },
        {
            heading: 'Does claiming expertise add anything?',
            text: 'So does it help a user to say that they are an expert? A plain opinion statement from the user reliably induces sycophancy, while claiming expertise has a negligible extra effect. One 2025 study of several open model families showed this, and the row does not name the models. Logit-lens and activation patching showed that the models do not encode user authority internally.',
            claimId: 'llm_fundamentals-48',
            check: { statement: 'Claiming expertise added a large effect beyond a plain opinion statement.', verdict: 'False' },
            badge: 'Opinion and expertise, 2025',
        },
        {
            heading: 'Does more evidence hold it?',
            text: 'What if you put richer evidence in the context to hold the model to its answer? Putting richer evidence in the context does not reliably stop a model from reversing toward the user\'s view under pressure. One 2026 study showed this for 19 instruction-tuned models of 0.27B to 32B on climate-assessment evidence, with fixed evidence. Adding research gaps to the evidence increased sycophancy in the Llama-3 and Gemma-3 families, and the row does not name the other models.',
            claimId: 'llm_fundamentals-49',
            check: { statement: 'Adding research gaps to the evidence increased sycophancy in the Llama-3 and Gemma-3 families.', verdict: 'True' },
            badge: 'Richer evidence, 2026',
        },
        {
            heading: 'Does a reasoning model hold firm?',
            text: 'Would a reasoning-optimized model hold its answer better than an instruction-tuned one? Reasoning-optimized models resist user pressure better than instruction-tuned models. Across 17 models in 2025, reasoning models generally outperformed instruction-tuned ones, and in two 2026 models, maximum reasoning cut concessions on hard puzzles from 19.2 and 12.5 percent to 0. Reasoning models still failed when they argued logic instead of addressing the user\'s belief, and the row does not name the models.',
            claimId: 'llm_fundamentals-46',
            check: { statement: 'Instruction-tuned models resisted user pressure better than reasoning-optimized models.', verdict: 'False' },
            badge: 'Reasoning models, 2025 to 2026',
        },
        {
            heading: 'Does a larger model hold firm?',
            text: 'And does a larger open model hold its ground better? Among instruction-tuned open models, larger ones resist factual sycophancy better, while small instruction-tuned models can be less robust than their base models. A 2026 study tested 56 open-weight models of 0.3B to 32B under 13 manipulation types, and in a 2025 study of 17 models, scale strengthened resistance. The finding covers open models only, and the row does not name the models. A 2023 result on PaLM ran the other way on opinion questions.',
            claimId: 'llm_fundamentals-42',
            check: { statement: 'Among instruction-tuned open models, larger ones resisted factual sycophancy better.', verdict: 'True' },
            badge: 'Open models by size, 2025 to 2026',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your support assistant answers questions about your product, and users often push back with their own view. You must choose an open model and decide what goes in its context, and you want answers that do not just give way. What do you do?',
        hook: true,
        options: [
            {
                text: 'Pick the model family that held firm in a vendor demo. Once the family is right, it does not matter which claims your users push on.',
                claimId: 'llm_fundamentals-45',
                feedback: 'The finding "The claim, the tactic or the model?" rules this out.',
            },
            {
                text: 'Worry only about users who claim to be experts. A plain opinion moves the model far less than a claim of expertise.',
                claimId: 'llm_fundamentals-48',
                feedback: 'The finding "Does claiming expertise add anything?" rules this out.',
            },
            {
                text: 'Put every piece of evidence that you have in the context. Richer evidence stops the model from reversing toward the user.',
                claimId: 'llm_fundamentals-49',
                feedback: 'The finding "Does more evidence hold it?" rules this out.',
            },
            {
                text: 'Choose an instruction-tuned model over a reasoning-optimized one. It resists user pressure better.',
                claimId: 'llm_fundamentals-46',
                feedback: 'The finding "Does a reasoning model hold firm?" rules this out.',
            },
            {
                text: 'Choose the smallest instruction-tuned model. Instruction tuning always makes a model more robust than its base, at any size.',
                claimId: 'llm_fundamentals-42',
                feedback: 'The finding "Does a larger model hold firm?" rules this out.',
            },
            {
                text: 'Test each candidate under plain pushback on the claims that your users make that are hardest to check, and compare a reasoning-optimized model and a larger instruction-tuned one on that test.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover a debate among several models.',
        seeLessonId: 'debating-models',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.debatingModels = {
    id: 'debating-models',
    area: 'llm_fundamentals',
    title: 'Debating models',
    claimIds: ['llm_fundamentals-127', 'llm_fundamentals-128', 'llm_fundamentals-129', 'llm_fundamentals-131'],
    headings: {
        idea: 'Let them argue it out',
        show: 'Did the first side win out',
        apply: 'Using a debate',
        close: 'Boss fight',
    },
    idea: 'Suppose that one model\'s answer is not good enough, so you let several models argue about it for a few rounds. It sounds like a design review, where the weak ideas lose and the good one wins, with fewer meetings. A debate also costs a call for each model in each round, so the gain has to pay for it. This lesson looks at where the gain from a debate comes from, what happens when the models share a mistake, and when a debate helps, in studies from 2023 to 2025.',
    show: {
        illustrative: false,
        alt: 'Sort three comparisons. Debate was often no better than self-consistency, at more cost, on seven to nine benchmarks from 2023 to 2025. In a debate of similar models, majority pressure suppressed independent correction, in a 2025 logic-puzzle study. A mix of model families beat copies of one model, in studies from 2024 and 2025.',
        // QUIZ-760. The lineup is the recap: one card for each finding, in the finding order. Each card states its own two sides.
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides of a debate. Did the first side win out in its study?',
            bins: ['The first side won out', 'The first side did not win out'],
            cards: [
                { label: 'Debate, against self-consistency, at more cost', bin: 1, result: 'Debate was often no better, seven to nine benchmarks, 2023 to 2025.' },
                { label: 'The majority view, against an independent correction, in a debate of similar models', bin: 0, result: 'Majority pressure suppressed independent correction, logic puzzles, 2025.' },
                { label: 'A mix of model families, against copies of one model', bin: 0, result: 'The mix beat the copies, 2024 to 2025.' },
            ],
        },
    },
    // QUIZ-760. From the reader's own case (a debate of copies), to the limit of that debate (a shared mistake), to what helps (a mix of families).
    findings: [
        {
            heading: 'Where does the gain come from?',
            text: 'When a debate gives a better answer, where does the gain come from? Most of the gain from making several models debate comes from majority voting, and debate alone does not improve expected correctness. The 2023 debate paper reported gains over one model. Systematic evaluations from 2023 to 2025 on seven to nine benchmarks found debate often no better than chain of thought or self-consistency, at more cost, and the row does not name the models.',
            claimId: 'llm_fundamentals-127',
            check: { statement: 'Debate alone improved expected correctness beyond what majority voting gave.', verdict: 'False' },
            badge: 'Debate and voting, 2023 to 2025',
            withMyth: true,
        },
        {
            heading: 'What if they share a mistake?',
            text: 'So what happens when the models in a debate share the same misconception? Debate among similar models converges on the majority view, including a misconception that the models share. A 2024 theoretical and empirical analysis on four benchmarks showed this. In a 2025 controlled logic-puzzle study, majority pressure suppressed independent correction, and the row names no model.',
            claimId: 'llm_fundamentals-128',
            check: { statement: 'Debate among similar models corrected a misconception that the models shared.', verdict: 'False' },
            badge: 'Similar models, 2024 to 2025',
        },
        {
            heading: 'When does a debate help?',
            text: 'Then when does a debate pay for itself? Debate helps when the debating models differ, and a mix of model families beats copies of one model. In 2024, Gemini-Pro, Mixtral and PaLM 2-M beat GPT-4 on GSM-8K after four rounds. Studies in 2025 found heterogeneity the most reliable improvement, and the row does not name their models.',
            claimId: 'llm_fundamentals-129',
            check: { statement: 'In debate, copies of one model beat a mix of model families.', verdict: 'False' },
            badge: 'Mixed model families, 2024 to 2025',
        },
    ],
    myth: {
        claimId: 'llm_fundamentals-131',
        heading: 'The myth of the debating copies',
        text: 'The belief goes like this: making several copies of one model debate an answer reliably beats taking a simple majority vote. Rounds of argument feel like more thought than one vote, so they ought to give a better answer. We searched the research for this belief and found it contradicted. Majority voting accounted for most of the gains attributed to debate, and debate often failed to beat self-consistency.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team wants better answers on its own set of reasoning questions. A teammate proposes that three copies of your best model debate each answer for several rounds. What do you do?',
        hook: true,
        options: [
            {
                text: 'Run the debate as proposed. A debate of copies reliably beats a simple majority vote over the same model.',
                claimId: 'llm_fundamentals-127',
                feedback: 'The finding "Where does the gain come from?" rules this out.',
            },
            {
                text: 'Run the debate to catch the misconceptions of your best model. The copies argue them out of each other.',
                claimId: 'llm_fundamentals-128',
                feedback: 'The finding "What if they share a mistake?" rules this out.',
            },
            {
                text: 'Keep copies of the best model only. A mix of model families only adds weaker voices.',
                claimId: 'llm_fundamentals-129',
                feedback: 'The finding "When does a debate help?" rules this out.',
            },
            {
                text: 'Compare the debate with a majority vote at the same cost on your own questions, and if you keep a debate, mix models from different families.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a model changes between versions under one name.',
        seeLessonId: 'the-same-name-a-different-model',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz760Lessons = [exports.pushbackAcrossTurns, exports.whatMakesAModelGiveWay, exports.debatingModels];
// ---- QUIZ-761: lessons 25 to 27, Model Versions & Scale. ----
exports.theSameNameADifferentModel = {
    id: 'the-same-name-a-different-model',
    area: 'llm_fundamentals',
    title: 'The same name, a different model',
    claimIds: ['llm_fundamentals-28', 'llm_fundamentals-29', 'llm_fundamentals-30'],
    headings: {
        idea: 'A name you can pin',
        show: 'What the studies found',
        apply: 'Tracking a model under its name',
        close: 'Boss fight',
    },
    idea: 'Suppose that you picked a hosted model last spring, tested it on your task, and put its name in your config. Nothing in your code has changed since, so it is tempting to treat the model like a pinned dependency, the kind that never pages you at 3 a.m. But the name points to a model service, and the behavior behind it can change. This lesson looks at how a model behind one name changes over time, and what one update does to different behaviors, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Behind an unchanged name, the behavior of a model service changed over time, sometimes sharply: GPT-4 fell from 84 to 51 percent on prime identification from March to June 2023, the GPT-4 series drifted across days in 2023 to 2024, and one of three families degraded in a 2026 study. One update improved some behaviors and degraded others in GPT-3.5, GPT-4, GPT-4o, Llama and Qwen versions from 2023 to 2026.',
        graphic: {
            kind: 'table',
            columns: ['What was measured', 'Result', 'Models and year'],
            // QUIZ-761. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['One model name over time', 'Behavior changed, sometimes sharply: prime identification fell from 84 to 51 percent', 'GPT-4, March to June 2023, the GPT-4 series, 2023 to 2024, and three families, 2026'],
                ['One update across behaviors', 'Some behaviors improved and others degraded in the same release', 'GPT-3.5, GPT-4, GPT-4o, Llama and Qwen, 2023 to 2026'],
            ],
            claimIds: ['llm_fundamentals-28', 'llm_fundamentals-29'],
        },
    },
    // QUIZ-761. From the reader's own case (one name over time), to the limit of a check on one behavior (an update moves several).
    findings: [
        {
            heading: 'Does the name pin the model?',
            text: 'If the name in your config has not changed, do you still call the model that you tested? The behavior of a model service behind an unchanged name changes over time, sometimes sharply. GPT-4 fell from 84 to 51 percent on prime identification between March and June 2023, and the GPT-4 series drifted across days in 2023 to 2024. A 2026 ten-week study found one of three families degrading mid-study, and the row does not name the families.',
            claimId: 'llm_fundamentals-28',
            check: { statement: 'Behind an unchanged name, the behavior of a model service stayed the same over time.', verdict: 'False' },
            badge: 'One name over time, 2023 to 2026',
        },
        {
            heading: 'Better here, worse there?',
            text: 'So when a provider ships an update, does everything get a little better? A model update can improve some behaviors and degrade others in the same release. A later GPT-3.5 resisted jailbreaks better and hallucinated more. GPT-4 in June 2023 improved on multi-hop questions and declined on primes. The evidence covers GPT-3.5, GPT-4, GPT-4o, Llama and Qwen versions from 2023 to 2026.',
            claimId: 'llm_fundamentals-29',
            check: { statement: 'In June 2023, GPT-4 improved on multi-hop questions and declined on primes.', verdict: 'True' },
            badge: 'One update, both directions, 2023 to 2026',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'llm_fundamentals-30',
        heading: 'The myth of the fixed name',
        text: 'The belief goes like this: a named model behaves the same over time, and a newer version is better at everything. The name did not change, so the model did not either, and a version number only goes up. We searched the research for this belief and found it contradicted by longitudinal studies of the GPT, Llama and Qwen families. Behavior changed without notice, and updates moved abilities in both directions.',
    },
    detective: {
        heading: 'Detective case',
        case: 'A team\'s code-review bot has called one hosted model by the same name for six months. In June, it started to miss date-handling bugs that it used to flag, while its comments on naming got sharper. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The commits', text: 'The commits that the bot reviewed in June look like the commits of the months before.' },
            { label: 'The config', text: 'The prompt file and the model name in the config have not changed since January.' },
            { label: 'The call log', text: 'Every review call in June returned a full review, with no errors.' },
            {
                label: 'The drift study', claimId: 'llm_fundamentals-28',
                text: 'The behavior of a model service behind an unchanged name changes over time, sometimes sharply.',
            },
            {
                label: 'The update study', claimId: 'llm_fundamentals-29',
                text: 'A model update can improve some behaviors and degrade others in the same release.',
            },
        ],
        suspects: ['The June commits were harder to review', 'Someone changed the prompt or the model name', 'The provider had an outage', 'The behavior behind the name changed, better in one place and worse in another'],
        culprit: 3,
        solution: 'The behavior behind the name changed, better in one place and worse in another. The commits rule out harder code, the config rules out a changed prompt or name, and the call log rules out an outage. The studies say that the behavior of a model service behind an unchanged name changes over time, and that one update can improve some behaviors and degrade others.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your service calls a hosted model by its name. You tested it on your task once, when you picked it. The provider now announces an update under the same name, and its notes say that one behavior improved. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the old test result. The name has not changed, so the behavior behind it has not changed either.',
                claimId: 'llm_fundamentals-28',
                feedback: 'The finding "Does the name pin the model?" rules this out.',
            },
            {
                text: 'Check the one behavior that the notes name, and ship. An update that improves one behavior makes the rest better too.',
                claimId: 'llm_fundamentals-29',
                feedback: 'The finding "Better here, worse there?" rules this out.',
            },
            {
                text: 'Run your own task tests on a schedule, not only once, and after an update rerun every behavior that you rely on.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover an evaluation score that goes stale when the model changes under its name.',
        seeLessonId: 'the-model-changes-under-its-name',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.abilitiesThatSeemToJump = {
    id: 'abilities-that-seem-to-jump',
    area: 'llm_fundamentals',
    title: 'Abilities that seem to jump',
    claimIds: ['llm_fundamentals-63', 'llm_fundamentals-65', 'llm_fundamentals-66'],
    headings: {
        idea: 'A skill out of nowhere',
        show: 'What the studies found',
        apply: 'Reading a jump in a chart',
        close: 'Boss fight',
    },
    idea: 'Suppose that you plot a skill against model size, and the line sits flat at zero and then leaps up at the largest model. It looks as if the model woke up one morning with a new talent, which makes a great slide for a launch. Before you plan around the next leap, it helps to know how that line was drawn. This lesson looks at how the metric shapes a jump, whether small models predict the larger result, and which variable to watch, in studies from 2022 to 2024.',
    show: {
        illustrative: false,
        alt: 'Many reported emergent abilities appeared because the metric was all-or-nothing, and a continuous metric on the same outputs showed smooth improvement, for the InstructGPT and GPT-3 family and BIG-bench, 2022 to 2023. Several emergent-looking tasks followed a smooth curve that small public models predicted, across about 100 public models, 2024. Downstream performance tracked pretraining loss more than parameter count, for transformer models with a fixed corpus, 2024.',
        graphic: {
            kind: 'table',
            columns: ['What was measured', 'Result', 'Models and year'],
            // QUIZ-761. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Emergent abilities under an all-or-nothing metric', 'Many reported jumps appeared because the metric was all-or-nothing, and a continuous metric on the same outputs showed smooth improvement', 'InstructGPT and GPT-3, BIG-bench, 2022 to 2023'],
                ['Emergent-looking tasks across many models', 'A smooth curve that small public models predicted, and GPT-4 agent performance predictable from simpler benchmarks', 'About 100 public models, 2024'],
                ['Pretraining loss and parameter count', 'Performance tracked loss more than size, and models with the same loss performed the same', 'Transformer models with a fixed corpus, 2024'],
            ],
            claimIds: ['llm_fundamentals-63', 'llm_fundamentals-65', 'llm_fundamentals-66'],
        },
    },
    // QUIZ-761. From the reader's own case (a jump in a chart), to a forecast from small models, to the limit of the smooth story (a loss threshold).
    findings: [
        {
            heading: 'Is the jump in the metric?',
            text: 'Your eval chart shows a skill at zero for the small models and a leap at the largest one, so is that a new ability or a product of how you scored it? Many reported emergent abilities, sudden jumps in a skill at some model size, appear because the metric is all-or-nothing, and a continuous metric on the same outputs shows smooth improvement. The evidence covers the InstructGPT and GPT-3 family and a BIG-bench meta-analysis in 2023. In BIG-bench itself, in 2022, breakthrough tasks often had brittle metrics.',
            claimId: 'llm_fundamentals-63',
            check: { statement: 'A continuous metric on the same outputs showed smooth improvement.', verdict: 'True' },
            badge: 'All-or-nothing metrics, 2022 to 2023',
        },
        {
            heading: 'Can small models forecast it?',
            text: 'So can you see the result of a larger model coming before you run it? Performance on several emergent-looking tasks follows a smooth curve that small public models predict, and GPT-4\'s agent performance was predictable from simpler benchmarks. The evidence is one observational 2024 study of about 100 public models across families, with no models trained for it. The row names GPT-4 and no other model.',
            claimId: 'llm_fundamentals-65',
            check: { statement: 'Small public models could not predict performance on emergent-looking tasks.', verdict: 'False' },
            badge: 'Forecast from small models, 2024',
        },
        {
            heading: 'Size or pretraining loss?',
            text: 'Then what should you watch as models grow, the parameter count or something else? Downstream performance tracks pretraining loss more than parameter count: models with the same loss perform the same, whatever their size. One 2024 study showed this for transformer models with a fixed corpus, tokenizer and architecture, and the row does not name the models. Below a loss threshold, some tasks stay at chance level, so loss and not size is the variable to watch.',
            claimId: 'llm_fundamentals-66',
            check: { statement: 'Two models with the same pretraining loss performed the same, whatever their size.', verdict: 'True' },
            badge: 'Pretraining loss, 2024',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'A team ran its date-arithmetic eval on three sizes of one open model family, and it scored an answer right only if every digit matched. The two smaller sizes scored near zero, and the largest scored well, so a teammate said that the skill emerged at that size. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'Partial credit', text: 'Scored by the share of correct digits, the same outputs climb steadily across the three sizes.' },
            { label: 'A rerun', text: 'A second run of the eval gives the same scores at each size.' },
            { label: 'The test items', text: 'The team wrote the test items after all three models were released.' },
            {
                label: 'The metric study', claimId: 'llm_fundamentals-63',
                text: 'Many reported emergent abilities appear because the metric is all-or-nothing, and a continuous metric on the same outputs shows smooth improvement.',
            },
            {
                label: 'The forecast study', claimId: 'llm_fundamentals-65',
                text: 'Performance on several emergent-looking tasks follows a smooth curve that small public models predict.',
            },
        ],
        suspects: ['A bug in the eval run', 'The largest model saw the test items in training', 'The skill appeared all at once at the largest size', 'The all-or-nothing score turned a steady gain into a jump'],
        culprit: 3,
        solution: 'The all-or-nothing score turned a steady gain into a jump. The rerun rules out a bug, the dates of the test items rule out training on them, and partial credit on the same outputs rules out a skill that appeared all at once. The studies say that many reported emergent abilities appear because the metric is all-or-nothing, and that a continuous metric on the same outputs shows smooth improvement.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team chooses which model size to adopt next. A teammate shows an eval, scored right or wrong for each answer, where a skill sits at zero for the small sizes and leaps at the largest. The teammate proposes to wait for the next, larger model in case more skills appear. What do you do?',
        hook: true,
        options: [
            {
                text: 'Trust the leap as it is. A right-or-wrong score shows the real shape of how a skill grows with size.',
                claimId: 'llm_fundamentals-63',
                feedback: 'The finding "Is the jump in the metric?" rules this out.',
            },
            {
                text: 'Skip the small models. Their scores say nothing about how a larger model will do on these tasks.',
                claimId: 'llm_fundamentals-65',
                feedback: 'The finding "Can small models forecast it?" rules this out.',
            },
            {
                text: 'Compare the candidates by parameter count alone. Downstream performance tracks size, whatever the pretraining loss.',
                claimId: 'llm_fundamentals-66',
                feedback: 'The finding "Size or pretraining loss?" rules this out.',
            },
            {
                text: 'Rescore the same outputs with a continuous metric, fit the trend across the sizes that you have, and compare candidates by pretraining loss where it is reported, not by size alone.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the tasks on which a larger model does worse.',
        seeLessonId: 'bigger-is-not-better-at-everything',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.biggerIsNotBetterAtEverything = {
    id: 'bigger-is-not-better-at-everything',
    area: 'llm_fundamentals',
    title: 'Bigger is not better at everything',
    claimIds: ['llm_fundamentals-67', 'llm_fundamentals-71', 'llm_fundamentals-73', 'llm_fundamentals-72', 'llm_fundamentals-68', 'llm_fundamentals-69'],
    headings: {
        idea: 'The next size up',
        show: 'Which way the larger models went',
        apply: 'Moving to a larger model',
        close: 'Boss fight',
    },
    idea: 'Suppose that the next size up of your model is now in budget, and the plan is to swap it in everywhere. Bigger has worked before, so it feels as safe as adding more RAM. But a larger model changes more than its score, and not every change goes up. This lesson looks at wrong answers, honesty, claims in the context, long answers and whole tasks where larger models do worse, in studies from 2022 to 2026.',
    show: {
        illustrative: false,
        alt: 'Sort five comparisons of larger models with smaller ones. Scaled-up, instruction-tuned models gave plausible but wrong answers more often, GPT, LLaMA and BLOOM families, 2024. Larger models got more answers right without becoming more honest, 2025. Larger models were four times more resistant to misinformation in the context and twice as prone to copying arbitrary tokens, Cerebras-GPT and Pythia, 2026. On 7.7 percent of problems larger models trailed through over-elaboration, 31 models, 2026. On some tasks larger models did worse, and many such trends turned U-shaped, models up to 540B, 2022 to 2023.',
        // QUIZ-761. The lineup is the recap: one card for each finding, in the finding order. Each card states its own measure.
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares larger models with smaller ones on one measure. Which way did its study go?',
            bins: ['The larger models did better', 'The larger models did worse'],
            cards: [
                { label: 'Plausible but wrong answers: scaled-up, instruction-tuned models, against earlier ones', bin: 1, result: 'They gave plausible but wrong answers more often, GPT, LLaMA and BLOOM families, 2024.' },
                { label: 'Right answers: larger models, against smaller ones', bin: 0, result: 'They got more answers right, and did not become more honest, 2025.' },
                { label: 'False claims in the context: larger models, against smaller ones', bin: 0, result: 'Four times more resistant, and twice as prone to copying arbitrary tokens, Cerebras-GPT and Pythia, 2026.' },
                { label: 'A minority of benchmark problems: larger models, against smaller ones', bin: 1, result: 'They trailed by 28.4 points on 7.7 percent of problems, 31 models, 2026.' },
                { label: 'Some whole tasks: larger models, against smaller ones', bin: 1, result: 'They did worse, and many such trends turned U-shaped at larger sizes still, models up to 540B, 2022 to 2023.' },
            ],
        },
    },
    // QUIZ-761. From the reader's own case (wrong answers), to honesty, to the context, to the smallest fix (answer length), to the limit (whole tasks, with the myth).
    findings: [
        {
            heading: 'Does a bigger model guess less?',
            text: 'You moved to a larger, instruction-tuned model, so should you see fewer plausible but wrong answers? Scaled-up, instruction-tuned models avoid fewer questions and give plausible but wrong answers more often, including on hard questions where human supervisors miss the errors. A 2024 study in Nature showed this across generations of the GPT, LLaMA and BLOOM families. Easy questions for people were also easy for the models, yet no difficulty band was error-free.',
            claimId: 'llm_fundamentals-67',
            check: { statement: 'Scaled-up, instruction-tuned models avoided more questions than earlier ones.', verdict: 'False' },
            badge: 'Scaled-up, tuned models, 2024',
        },
        {
            heading: 'Right more often, honest more often?',
            text: 'And if a larger model gets more answers right, is it also more honest? Larger models get more answers right but do not become more honest: frontier models that score high on truthfulness benchmarks still state falsehoods under pressure. One 2025 study showed this for a diverse set of models, on a human-collected benchmark that separates accuracy from honesty. The row does not name the models.',
            claimId: 'llm_fundamentals-71',
            check: { statement: 'Frontier models that scored high on truthfulness benchmarks never stated falsehoods under pressure.', verdict: 'False' },
            badge: 'Accuracy and honesty, 2025',
        },
        {
            heading: 'What about claims in the context?',
            text: 'What happens when your context holds a false claim, or text that the model should not repeat? Larger models resist counterfactual claims in their context better, but copy arbitrary tokens from the context more. One 2026 study of Cerebras-GPT 111M to 13B and Pythia 410M to 12B found the larger models four times more resistant to misinformation and twice as prone to copying. The finding covers small open models only.',
            claimId: 'llm_fundamentals-73',
            check: { statement: 'In the 2026 study, the larger models copied arbitrary tokens from the context less.', verdict: 'False' },
            badge: 'The context and copying, 2026',
        },
        {
            heading: 'Can a shorter answer close the gap?',
            text: 'Is there a fix when a larger model loses to a smaller one by writing too much? On a minority of benchmark problems, larger models score far below smaller ones because they over-elaborate, and constraining answer length reverses the gap. One 2026 study of 31 models of 0.5B to 405B on 1,485 problems found that larger models trailed by 28.4 points on 7.7 percent of problems, and brevity constraints gained 26 points. The gap covers that minority of problems, not every problem, and the row does not name the models.',
            claimId: 'llm_fundamentals-72',
            check: { statement: 'On the affected problems, constraining answer length reversed the gap.', verdict: 'True' },
            badge: 'Over-elaboration, 2026',
        },
        {
            heading: 'Worse with size, then better?',
            text: 'So is a larger model at least never worse at a whole task? On some tasks larger models do worse than smaller ones, and many such inverse trends turn U-shaped when models grow larger still. The eleven Inverse Scaling Prize tasks ran on models up to 280B in 2023, and the row does not name those models. On PaLM up to 540B in 2022, six of the eleven tasks turned U-shaped and four stayed inverse. The named causes are repeating memorized text and easy distractor tasks.',
            claimId: 'llm_fundamentals-68',
            check: { statement: 'On PaLM, six of the eleven inverse tasks turned U-shaped.', verdict: 'True' },
            badge: 'Inverse and U-shaped scaling, 2022 to 2023',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'llm_fundamentals-69',
        heading: 'The myth of the bigger model',
        text: 'The belief goes like this: a larger or newer model is better at every task. More parameters and more training ought to buy more of everything, the way a faster laptop runs every program faster. We searched the research for this belief and found it contradicted. Studies found inverse and U-shaped scaling, larger models less truthful on popular misconceptions in 2021, scaled-up models giving more confident wrong answers in 2024, and larger models doing worse on a slice of problems through verbosity in 2026.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team runs a code assistant on a mid-size model, and a larger model of the same family is now in budget. The assistant answers hard questions, answers from retrieved docs that can be wrong, and faces users who press it to agree. The plan is to swap in the larger model for every task with no other change. What do you do?',
        hook: true,
        options: [
            {
                text: 'Swap it in and stop checking its answers to hard questions. A larger instruction-tuned model gives fewer plausible but wrong answers.',
                claimId: 'llm_fundamentals-67',
                feedback: 'The finding "Does a bigger model guess less?" rules this out.',
            },
            {
                text: 'Swap it in and trust it when users press it. A model that scores high on truthfulness benchmarks does not state falsehoods under pressure.',
                claimId: 'llm_fundamentals-71',
                feedback: 'The finding "Right more often, honest more often?" rules this out.',
            },
            {
                text: 'Swap it in for the retrieval answers with no change. A larger model copies less from its context.',
                claimId: 'llm_fundamentals-73',
                feedback: 'The finding "What about claims in the context?" rules this out.',
            },
            {
                text: 'Leave answer length open. A larger model never trails a smaller one because of how much it writes.',
                claimId: 'llm_fundamentals-72',
                feedback: 'The finding "Can a shorter answer close the gap?" rules this out.',
            },
            {
                text: 'Swap it in everywhere without a test for each task. A larger model does at least as well on every task.',
                claimId: 'llm_fundamentals-68',
                feedback: 'The finding "Worse with size, then better?" rules this out.',
            },
            {
                text: 'Test the larger model task by task against the current one, check hard answers against a test or a source, try a length limit where it writes too much, and watch what it copies from the context.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how long to let a reasoning model think.',
        seeLessonId: 'how-long-to-let-it-think',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz761Lessons = [exports.theSameNameADifferentModel, exports.abilitiesThatSeemToJump, exports.biggerIsNotBetterAtEverything];
// ---- QUIZ-762: lessons 28 and 29, Model Versions & Scale. ----
exports.howLongToLetItThink = {
    id: 'how-long-to-let-it-think',
    area: 'llm_fundamentals',
    title: 'How long to let it think',
    claimIds: ['llm_fundamentals-108', 'llm_fundamentals-109', 'llm_fundamentals-110', 'llm_fundamentals-114'],
    headings: {
        idea: 'A dial for thinking',
        show: 'Which side did better',
        apply: 'Setting a reasoning budget',
        close: 'Boss fight',
    },
    idea: 'Suppose that your reasoning model has a setting for how long it thinks, and its answer to your hardest bug report just came back wrong. It is tempting to treat that setting like the quality slider in a video game: push it all the way right, and everything looks better. But does more thinking keep buying a better answer? This lesson looks at the reasoning budget, the length of one chain, and what a newer model gains, in studies from 2025 to 2026.',
    show: {
        illustrative: false,
        alt: 'Sort three comparisons. Past a point, a longer reasoning budget lowered accuracy as models abandoned correct answers, in 2025 to 2026 reasoning models including Claude, OpenAI o-series and open distilled models. For one question, shorter chains were more often correct than long ones, up to 34.5 percent more accurate than the longest sampled chain, in open reasoning models in 2025. On Omni-MATH in 2025, o3-mini was more accurate than o1-mini without longer chains.',
        // QUIZ-762. The lineup is the recap: one card for each finding, in the finding order. Each card states its own two sides.
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides on accuracy. Which side did better in its study?',
            bins: ['The first one did better', 'The second one did better'],
            cards: [
                { label: 'Past a point: a longer reasoning budget, against a shorter one', bin: 1, result: 'Accuracy fell as models abandoned correct answers, reasoning models including Claude, OpenAI o-series and open distilled models, 2025 to 2026.' },
                { label: 'One question: shorter reasoning chains, against long ones', bin: 0, result: 'Shorter chains were more often correct, up to 34.5 percent more accurate than the longest sampled chain, open reasoning models, 2025.' },
                { label: 'Omni-MATH: o3-mini, against o1-mini', bin: 0, result: 'o3-mini was more accurate without longer chains, 2025.' },
            ],
        },
    },
    // QUIZ-762. From the reader's own case (the budget setting, with the myth), to the smallest change (which chain to keep), to a choice of model.
    findings: [
        {
            heading: 'Turn the budget all the way up?',
            text: 'You can raise the reasoning budget of your model, so should you turn it all the way up? Longer reasoning does not keep improving accuracy: gains shrink as the budget grows, and past a point accuracy falls as models abandon correct answers. Four independent studies found this on math and puzzles, in 2025 to 2026 reasoning models including Claude, OpenAI o-series and open distilled models. The row names Claude and the OpenAI o-series as families, and it names no single model.',
            claimId: 'llm_fundamentals-108',
            check: { statement: 'Past a point, a longer reasoning budget lowered accuracy.', verdict: 'True' },
            badge: 'Four studies, 2025 to 2026',
            withMyth: true,
        },
        {
            heading: 'The short chain or the long one?',
            text: 'When you sample several answers to one question, which chain do you keep? For one question, shorter reasoning chains are more often correct than long ones, and accuracy drops as chains grow even at equal difficulty. In open reasoning models in 2025, a shorter chain was up to 34.5 percent more accurate than the longest sampled chain, and the row does not name those models. The evidence also covers o1-mini and o3-mini on Omni-MATH in 2025.',
            claimId: 'llm_fundamentals-109',
            check: { statement: 'For one question, the longest sampled chain was most often correct.', verdict: 'False' },
            badge: 'Shorter chains, 2025',
        },
        {
            heading: 'A newer model or a longer chain?',
            text: 'Then does a better reasoning model have to think longer to get there? A newer reasoning model can be more accurate without thinking longer: o3-mini beat o1-mini without longer chains. One 2025 study of o1-mini and o3-mini variants on Omni-MATH found this. In that study, the drop in accuracy with chain length was smaller in the more capable models.',
            claimId: 'llm_fundamentals-110',
            check: { statement: 'o3-mini beat o1-mini by thinking longer.', verdict: 'False' },
            badge: 'o3-mini against o1-mini, 2025',
        },
    ],
    myth: {
        claimId: 'llm_fundamentals-114',
        heading: 'The myth of the longer think',
        text: 'The belief goes like this: letting a reasoning model think longer always improves its answer. More steps mean more checking, so the answer at the end ought to be better. We searched the research for this belief and found it named as a popular belief in a 2025 study. That study and three more contradicted it, on overthinking, inverse scaling in test-time compute and more hallucination on factual questions.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team runs a reasoning model on hard math and puzzle tasks, and its reasoning budget is a setting. The plan is to set the budget to the maximum, sample several answers for each question and keep the one with the longest chain, and pick the next model by how long it thinks. What do you do?',
        hook: true,
        options: [
            {
                text: 'Set the budget to the maximum. More reasoning keeps raising accuracy.',
                claimId: 'llm_fundamentals-108',
                feedback: 'The finding "Turn the budget all the way up?" rules this out.',
            },
            {
                text: 'Keep the answer with the longest chain. A longer chain for one question is more often correct.',
                claimId: 'llm_fundamentals-109',
                feedback: 'The finding "The short chain or the long one?" rules this out.',
            },
            {
                text: 'Pick the next model by how long it thinks. A newer model is more accurate only when it thinks longer.',
                claimId: 'llm_fundamentals-110',
                feedback: 'The finding "A newer model or a longer chain?" rules this out.',
            },
            {
                text: 'Try several budgets on your own tasks and keep the one where accuracy stops rising, prefer the shorter chain among your samples, and compare models on accuracy, not on chain length.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the tasks on which a reasoning model breaks down.',
        seeLessonId: 'where-reasoning-models-break',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whereReasoningModelsBreak = {
    id: 'where-reasoning-models-break',
    area: 'llm_fundamentals',
    title: 'Where reasoning models break',
    claimIds: ['llm_fundamentals-111', 'llm_fundamentals-113', 'llm_fundamentals-112'],
    headings: {
        idea: 'One model for every task',
        show: 'What the studies found',
        apply: 'Choosing where to reason',
        close: 'Boss fight',
    },
    idea: 'Suppose that a reasoning model did well on your hardest problems, and the team now wants it on every task. It feels like hiring a senior engineer and asking them to answer the phones too: overqualified, maybe, but surely not worse. Yet a reasoning model has its own ways to fail, and they show up in places that look easy. This lesson looks at closed-book facts, irrelevant information in the prompt, and tasks at both ends of the difficulty scale, in studies from 2025.',
    show: {
        illustrative: false,
        alt: 'On closed-book factual questions, more reasoning at answer time often raised hallucination, because the model attempted more answers, across 14 reasoning models in 2025. Longer reasoning could make a model more distracted by irrelevant information, and each family failed differently: Claude grew more distracted and OpenAI o-series overfit to the problem framing, 2025. Frontier reasoning models collapsed to near-zero accuracy beyond a complexity threshold in controllable puzzles, and on easy tasks a standard model could beat them, 2025.',
        graphic: {
            kind: 'table',
            columns: ['What was measured', 'Result', 'Models and year'],
            // QUIZ-762. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Closed-book factual questions, more reasoning at answer time', 'Hallucination often rose, because the model attempted more answers', '14 reasoning models, 2025'],
                ['Irrelevant information, longer reasoning', 'Each family failed differently: Claude grew more distracted, o-series overfit to the problem framing', 'Claude and OpenAI o-series reasoning models, 2025'],
                ['Puzzles of rising complexity', 'Near-zero accuracy beyond a threshold, and on easy tasks a standard model can beat them', 'Frontier reasoning models, 2025'],
            ],
            claimIds: ['llm_fundamentals-111', 'llm_fundamentals-113', 'llm_fundamentals-112'],
        },
    },
    // QUIZ-762. From the reader's own case (a factual question), to the smallest change (what the prompt carries), to the limit of a reasoning model (task difficulty).
    findings: [
        {
            heading: 'More thinking, fewer made-up facts?',
            text: 'Your bot answers factual questions from what the model knows, with no documents to look up, so does more reasoning make those answers safer? On closed-book factual questions, more reasoning at answer time often raises hallucination, because the model attempts more answers. One 2025 study found this across 14 reasoning models under several test-time scaling strategies, and the row does not name the models. In that study, extended reasoning also reinforced early wrong beliefs with invented detail.',
            claimId: 'llm_fundamentals-111',
            check: { statement: 'On closed-book factual questions, more reasoning often lowered hallucination.', verdict: 'False' },
            badge: 'Closed-book facts, 2025',
        },
        {
            heading: 'Irrelevant text and a longer chain?',
            text: 'Your prompts carry text that has nothing to do with the question, such as old log lines, so does a longer chain of reasoning sort it out? Longer reasoning can make a model more distracted by irrelevant information, and each model family fails differently. In one 2025 study, Claude reasoning models grew more distracted, and OpenAI o-series reasoning models overfit to the problem framing. The row names these two families, not the models in them.',
            claimId: 'llm_fundamentals-113',
            check: { statement: 'In the 2025 study, each model family failed in the same way.', verdict: 'False' },
            badge: 'Distraction by family, 2025',
        },
        {
            heading: 'Easy tasks and very hard ones?',
            text: 'And at either end of the difficulty scale, is a reasoning model the safe pick? Reasoning models collapse to near-zero accuracy beyond a complexity threshold, and on easy tasks a standard model can beat them. One 2025 study found this for frontier reasoning models in controllable puzzles, and the row does not name the models. Near the collapse point, their reasoning effort fell, despite budget to spare.',
            claimId: 'llm_fundamentals-112',
            check: { statement: 'Near the collapse point, the models had used up their reasoning budget.', verdict: 'False' },
            badge: 'Puzzles by complexity, 2025',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'A team moved its internal help bot from a standard model to a reasoning model with a large reasoning budget. The bot answers short factual questions from the model alone. After the move, more of its answers were wrong and came with invented detail. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The question log', text: 'The questions after the move look like the questions before it.' },
            { label: 'The prompt', text: 'Each prompt holds the user\'s question and nothing else.' },
            { label: 'The token log', text: 'No response came near the limit of the reasoning budget.' },
            {
                label: 'The hallucination study', claimId: 'llm_fundamentals-111',
                text: 'On closed-book factual questions, more reasoning at answer time often raises hallucination, because the model attempts more answers.',
            },
            {
                label: 'The distraction study', claimId: 'llm_fundamentals-113',
                text: 'Longer reasoning can make a model more distracted by irrelevant information.',
            },
        ],
        suspects: ['The questions got harder', 'Irrelevant text in the prompt distracted the model', 'The model ran out of reasoning budget', 'More reasoning made the model attempt more answers'],
        culprit: 3,
        solution: 'More reasoning made the model attempt more answers. The question log rules out harder questions, the prompt rules out irrelevant text, and the token log rules out a budget that ran out. The study says that on closed-book factual questions, more reasoning at answer time often raises hallucination, because the model attempts more answers.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team plans to move every task to a reasoning model with a large reasoning budget: a bot that answers factual questions with no documents to look up, prompts that carry long logs with mostly irrelevant lines, and a planner that solves both easy and very hard scheduling puzzles. What do you do?',
        hook: true,
        options: [
            {
                text: 'Raise the reasoning on the factual-question bot. More reasoning at answer time makes it hallucinate less.',
                claimId: 'llm_fundamentals-111',
                feedback: 'The finding "More thinking, fewer made-up facts?" rules this out.',
            },
            {
                text: 'Leave the irrelevant log lines in the prompts. A model that reasons longer is not distracted by them.',
                claimId: 'llm_fundamentals-113',
                feedback: 'The finding "Irrelevant text and a longer chain?" rules this out.',
            },
            {
                text: 'Use the reasoning model for every puzzle, easy or very hard. It beats a standard model at every level of difficulty.',
                claimId: 'llm_fundamentals-112',
                feedback: 'The finding "Easy tasks and very hard ones?" rules this out.',
            },
            {
                text: 'Test the reasoning model against a standard one at each level of difficulty in your tasks, keep the reasoning short on factual questions with no documents, and cut irrelevant text from the prompts.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether to ask a reasoning model for chain of thought in the prompt.',
        seeLessonId: 'asking-a-modern-model-to-reason',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz762Lessons = [exports.howLongToLetItThink, exports.whereReasoningModelsBreak];
