"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz753Lessons = exports.oneRunIsOneDraw = exports.temperatureZeroStillVaries = exports.whatTemperatureChanges = void 0;
// The lessons of How LLMs Work, in ten batches (E53). The plan is
// docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md.
// ---- QUIZ-753: lessons 1 to 3, Sampling & Reproducibility. ----
exports.whatTemperatureChanges = {
    id: 'what-temperature-changes',
    area: 'llm_fundamentals',
    title: 'What temperature changes',
    claimIds: ['llm_fundamentals-06', 'llm_fundamentals-07', 'llm_fundamentals-41', 'llm_fundamentals-61'],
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
        hook: true,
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
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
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
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz753Lessons = [exports.whatTemperatureChanges, exports.temperatureZeroStillVaries, exports.oneRunIsOneDraw];
