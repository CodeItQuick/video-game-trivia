import type { Lesson } from './lesson.js';

export const whenChainOfThoughtHelps: Lesson = {
    id: 'when-chain-of-thought-helps',
    area: 'prompting',
    title: 'When chain of thought helps',
    claimIds: ['prompting-01', 'prompting-02', 'prompting-03', 'prompting-04', 'prompting-80', 'prompting-82', 'prompting-33'],
    headings: {
        idea: 'The advice on the sticky note',
        show: 'Where the gain went',
        why: 'Following the gain across tasks',
        evidence: 'How firm this is',
        apply: 'Using it on purpose',
        close: 'Boss fight',
    },
    idea: 'The advice fits on a sticky note: ask the model to think step by step, and the answer gets better. So does it, and on which tasks? Chain-of-thought prompting supplies worked intermediate steps as exemplars, and the first result came from 2022-era models at 540B parameters. Later studies asked where that gain goes. We start with the original result and end with the tasks where chain of thought cost accuracy.',
    show: {
        illustrative: false,
        alt: 'Chain of thought gained 54 to 68 points on GSM8K and MATH but 0 to 4.6 points on MMLU and ARC for three models in 2026. It was almost exactly as accurate as a direct answer on MMLU questions with no equals sign, turned flat scaling curves into emergent gains on the hardest BIG-Bench tasks for 2022 models, and cut accuracy by up to 36.3 points where deliberation makes humans worse.',
        graphic: {
            kind: 'table',
            columns: ['Task', 'What chain of thought did', 'Models and year'],
            rows: [
                ['Multi-step mathematics, GSM8K and MATH', '+54 to +68 points', 'Qwen-2.5 7B and 32B, Llama-3.1-8B, 2026'],
                ['Shallow knowledge questions, MMLU and ARC', '0 to +4.6 points', 'Qwen-2.5 7B and 32B, Llama-3.1-8B, 2026'],
                ['MMLU questions with no equals sign', 'Almost exactly as accurate as answering directly', 'Models from Llama 2 7B to GPT-4o and Claude 3.5 Sonnet, 2024'],
                ['The hardest BIG-Bench tasks', 'Flat scaling curves became emergent gains', 'PaLM and Codex, 2022'],
                ['Tasks where deliberation makes humans worse', 'Accuracy fell, by up to 36.3 points on one model', 'o1-preview, GPT-4o, Claude, Gemini and Llama models, 2024'],
            ],
        },
    },
    why: [
        'Start with the original result. Chain-of-thought prompting improved arithmetic, commonsense and symbolic reasoning in sufficiently large models, and the 2022 result was on models at 540B parameters. The effect is real and replicated. Its size does not transfer to later models, and another lesson covers that.',
        'On the hardest BIG-Bench tasks, chain of thought turned flat scaling curves into emergent gains for PaLM and Codex in 2022. It let those 2022 models beat the average human rater on 10 to 17 of 23 tasks. This is the same model-size boundary as the original result, measured on a different task suite.',
        'Then the question turned to where the gain goes. A 2024 meta-analysis over 100 papers plus 20 datasets across 14 models, from Llama 2 7B to GPT-4o, Gemini 1.5 Pro and Claude 3.5 Sonnet, found that the benefit concentrates on mathematics and logic, with much smaller gains on other task types. Our review calls it the best-supported qualifier on the original result. A pre-registered 2026 study on Qwen-2.5 7B and 32B and Llama-3.1-8B found that the gain tracks how many serial steps a task needs. It measured +54 to +68 points on GSM8K and MATH, and 0 to +4.6 points on MMLU and ARC.',
        'Why would a knowledge test barely move? Within the same meta-analysis, on MMLU, answering directly was almost exactly as accurate as chain of thought unless the question or the response contained an equals sign. The equals sign is a proxy for symbolic execution, not a rule about prompting. Read with the 2026 result, the gain was large on multi-step mathematics and close to zero on shallow knowledge questions.',
        'The gain can also turn negative. Chain of thought reduced accuracy on tasks where deliberation makes humans worse, by up to 36.3 points absolute on o1-preview. The 2024 study drew six tasks from cognitive psychology and also tested GPT-4o, Claude, Gemini and Llama models. Three showed a clear drop and the rest were mixed, so the effect is task-shaped rather than general.',
    ],
    truthCheck: [
        { statement: 'Chain of thought improved reasoning in sufficiently large 2022 models.', verdict: 'True' },
        { statement: 'On the hardest BIG-Bench tasks, chain of thought left the 2022 scaling curves flat.', verdict: 'False' },
        { statement: 'The gain from chain of thought is about the same on every type of task.', verdict: 'False' },
        { statement: 'On MMLU, a direct answer matched chain of thought unless an equals sign appeared.', verdict: 'True' },
        { statement: 'Chain of thought cut accuracy on every task where deliberation makes humans worse.', verdict: 'Partly' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-01', label: 'The original 2022 result' },
        { claimId: 'prompting-82', label: 'The hardest BIG-Bench tasks' },
        { claimId: 'prompting-02', label: 'A meta-analysis of 14 models' },
        { claimId: 'prompting-80', label: 'Serial steps, a pre-registered 2026 study' },
        { claimId: 'prompting-03', label: 'MMLU and the equals sign' },
        { claimId: 'prompting-04', label: 'Tasks where deliberation hurts humans' },
        { claimId: 'prompting-33', label: 'The step-by-step myth' },
    ],
    myth: {
        claimId: 'prompting-33',
        heading: 'The myth of step by step for everything',
        text: 'The belief goes like this: asking a model to think step by step improves the answer on any task. It was true enough about 2022 models to survive as advice after it stopped being true. We searched the research for it and found it contradicted on three fronts. The gains concentrate on mathematics and logic, deliberation-style tasks that hurt humans also lose accuracy, and reasoning models gain little while they pay the full token cost. Step by step is a request that suits some tasks, not a fix for every task.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'On how many of the 23 hardest BIG-Bench tasks did 2022 models with chain of thought beat the average human rater?',
                min: 0,
                max: 23,
                low: 10,
                high: 17,
                unit: ' tasks',
                claimId: 'prompting-82',
                reveal: 'On 10 to 17 of the 23 tasks, for PaLM and Codex in 2022.',
            },
            {
                question: 'At most, how many points of accuracy did chain of thought cost on a task where deliberation makes humans worse?',
                min: 0,
                max: 50,
                low: 36.3,
                high: 36.3,
                unit: ' points',
                claimId: 'prompting-04',
                reveal: 'Up to 36.3 points absolute, on o1-preview in 2024. Three of the six tasks showed a clear drop.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your product runs three prompts: a math tutor, a trivia bot and a task where people do worse when they think it over. A teammate wants to add "think step by step" to all three. What do you ship?',
        options: [
            {
                text: 'Add it to all three. It helps on any task.',
                claimId: 'prompting-02',
                feedback: 'The benefit concentrates on mathematics and logic, with much smaller gains on other task types.',
            },
            {
                text: 'Add it to the trivia bot for a big gain.',
                claimId: 'prompting-80',
                feedback: 'The gain was close to zero on shallow knowledge questions, and large on multi-step mathematics.',
            },
            {
                text: 'Add it to the task where people do worse when they think it over.',
                claimId: 'prompting-04',
                feedback: 'On such tasks chain of thought reduced accuracy, by up to 36.3 points on one model.',
            },
            {
                text: 'Run each prompt with and without the request, and keep the version that scores better on your model.',
                feedback: 'The gain depends on the task, so a run on your own task shows which version to keep.',
            },
        ],
    },
    applyIntro: 'So when do you reach for it? The first three steps below restate graded claims as actions. The last step is our own advice, and the page marks it as ungraded. None of the steps says how large the gain will be on your model, because the research measured other models.',
    apply: [
        { text: 'Expect the largest chain-of-thought gains on mathematics and logic, and much smaller gains on other task types, as the 2024 meta-analysis of 14 models up to GPT-4o and Claude 3.5 Sonnet found.', claimId: 'prompting-02', headline: 'Expect the biggest gains on mathematics and logic' },
        { text: 'Use chain of thought where a task needs many serial steps, and expect a gain close to zero on shallow knowledge questions, as the 2026 study on Qwen-2.5 and Llama-3.1 found.', claimId: 'prompting-80', headline: 'Use it where a task needs serial steps' },
        { text: 'Do not assume that chain of thought helps on tasks where deliberation makes humans worse, since it reduced accuracy on some of them for o1-preview, GPT-4o and other models in 2024.', claimId: 'prompting-04', headline: 'Do not assume it helps where deliberation hurts' },
        { text: 'Run your own task with and without the step-by-step request, and keep the version that scores better on your model.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover what changes when a model already reasons without being asked.', seeLessonId: 'asking-a-modern-model-to-reason' },
};

export const askingModernModelToReason: Lesson = {
    id: 'asking-a-modern-model-to-reason',
    area: 'prompting',
    title: 'Asking a modern model to reason',
    claimIds: ['prompting-07', 'prompting-78', 'prompting-79', 'prompting-84'],
    headings: {
        idea: 'A model that already thinks',
        show: 'The question to ask first',
        why: 'What changed between generations',
        evidence: 'How firm this is',
        apply: 'Prompting the model you have',
        close: 'Boss fight',
    },
    idea: "Picture a prompt template that ends with the line \"Let's think step by step.\" Does that line still earn its tokens on the model that you use today? The research in this lesson measured different generations, and their answers differ. The 2025 studies note that many recent models perform the reasoning whether or not it is requested. This lesson walks from 2023 models to the reasoning models of 2025.",
    show: {
        illustrative: false,
        alt: 'A flow: if the model already writes steps without being asked, asking for chain of thought stops helping, and on models with explicit built-in reasoning it adds time and tokens for marginal or no accuracy gain. If it does not, asking can still help, as it did for ChatGPT in 2023 on reasoning tasks other than arithmetic.',
        graphic: {
            kind: 'flow',
            nodes: [
                { id: 'ask', label: 'Does the model already write steps without being asked?' },
                { id: 'yes', label: 'Asking stops helping, and on built-in reasoning models it adds time and tokens' },
                { id: 'no', label: 'Asking can still help, as it did for ChatGPT in 2023 on reasoning tasks other than arithmetic' },
            ],
            edges: [
                { from: 'ask', to: 'yes', label: 'Yes' },
                { from: 'ask', to: 'no', label: 'No' },
            ],
            highlight: 'ask',
        },
    },
    why: [
        'Start in 2023. Zero-shot reasoning prompts gave robust gains across six 2023 models, with GPT-4 gaining most, on knowledge and logical question-answering datasets. The models were davinci-002, davinci-003, GPT-3.5-turbo, GPT-4, Flan-T5-xxl and Cohere command, in a small-scale study. That study predates built-in reasoning models. So its result tells us about the models of 2023, not about the built-in reasoning models that came after.',
        'A 2023 study of ChatGPT found a limit. On instruction-tuned chat models, asking for chain of thought stops helping on tasks where the model already reasons by default. Zero-shot chain of thought gave no gain on arithmetic for ChatGPT, while it still helped other reasoning tasks. The boundary is whether the model already writes steps without being asked.',
        'Now jump to the reasoning models of 2025. For models with explicit built-in reasoning, asking for chain of thought produces marginal or no accuracy gain while it significantly increases time and tokens. Two independent studies found this, both on 2025-era reasoning models. A 2025 report also found the ChatGPT pattern on recent non-reasoning models that reason unprompted.',
        'What about a non-reasoning model? On non-reasoning models, a chain-of-thought request raises the average a little and also adds answer variability. So it sometimes breaks questions that the model would otherwise get right. The 2025 report measured this on several 2024 and 2025 non-reasoning models with repeated trials. It is a statement about variance, not about the mean.',
        'Notice what the four findings have in common. Each one names the model generation that it measured. A result on one generation is a result on that generation, and that is why each result in this lesson carries its year.',
    ],
    truthCheck: [
        { statement: 'Zero-shot reasoning prompts helped six 2023 models, and GPT-4 gained most.', verdict: 'True' },
        { statement: 'In 2023, zero-shot chain of thought gave ChatGPT a gain on arithmetic.', verdict: 'False' },
        { statement: 'On 2025 reasoning models, a chain-of-thought request adds accuracy at no extra cost.', verdict: 'False' },
        { statement: 'On a non-reasoning model, a chain-of-thought request only raises the average.', verdict: 'Partly' },
        { statement: 'A result on one model generation tells you about that generation.', verdict: 'True' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-84', label: 'Six 2023 models, a small study' },
        { claimId: 'prompting-78', label: 'ChatGPT on arithmetic, 2023' },
        { claimId: 'prompting-07', label: 'Two studies of 2025 reasoning models' },
        { claimId: 'prompting-79', label: 'Variance on non-reasoning models' },
    ],
    detective: {
        heading: 'Detective case',
        case: 'You moved a prompt template to a 2025 reasoning model and kept its last line, "Let\'s think step by step." The token bill rose and accuracy stayed flat. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The traffic chart', text: 'Requests per day were the same before and after the move.' },
            { label: 'The test set', text: 'The same 300 questions ran before and after the move.' },
            { label: 'The accuracy report', text: 'Accuracy on those questions moved by less than one point.' },
            {
                label: 'The reasoning study',
                claimId: 'prompting-07',
                text: 'For models with built-in reasoning, asking for chain of thought gave marginal or no accuracy gain and more time and tokens.',
            },
        ],
        suspects: ['More user traffic', 'A longer test set', 'A drop in accuracy', 'The step-by-step line on a reasoning model'],
        culprit: 3,
        solution: 'The step-by-step line. Traffic, the test set and accuracy held, and on a reasoning model the request adds time and tokens for marginal or no gain.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your template ends with "Let\'s think step by step." You are moving it to a new model. What do you do with the line?',
        options: [
            {
                text: 'Keep it. Zero-shot reasoning prompts gave robust gains.',
                claimId: 'prompting-84',
                feedback: 'Those gains were on six 2023 models, before built-in reasoning models.',
            },
            {
                text: 'Keep it on a reasoning model, where it can only help.',
                claimId: 'prompting-07',
                feedback: 'On 2025-era reasoning models it gave marginal or no accuracy gain and cost more time and tokens.',
            },
            {
                text: 'Keep it on a non-reasoning model, since the average goes up.',
                claimId: 'prompting-79',
                feedback: 'The average rose a little, and the answers varied more, so it sometimes broke questions the model would otherwise get right.',
            },
            {
                text: 'Keep it on a chat model that already writes steps unprompted.',
                claimId: 'prompting-78',
                feedback: 'For ChatGPT in 2023, asking stopped helping on tasks where the model already reasoned by default.',
            },
            {
                text: 'Run your own questions with and without the line, and delete it only if nothing is lost.',
                feedback: 'A run on your own model tells you which branch of the flow it sits on.',
            },
        ],
    },
    applyIntro: 'So what do you do with the line at the end of the template? The first four steps below restate the graded claims as actions. The last step is our own advice, and the page marks it as ungraded. Which branch of the flow your model sits on is something that you check, not something that the research tells you.',
    apply: [
        { text: 'Leave out the chain-of-thought request for a model with explicit built-in reasoning, since on 2025-era reasoning models it added marginal or no accuracy and more time and tokens.', claimId: 'prompting-07', headline: 'Leave it out for a built-in reasoning model' },
        { text: 'Check whether your chat model already writes steps without being asked, since for ChatGPT in 2023 asking then stopped helping.', claimId: 'prompting-78', headline: 'Check whether your model already writes steps' },
        { text: 'Expect more answer variability, and not only a small gain, when you add a chain-of-thought request to a non-reasoning model, as on 2024 and 2025 models.', claimId: 'prompting-79', headline: 'Expect more variability on a non-reasoning model' },
        { text: 'Treat a 2023 gain from zero-shot reasoning prompts as a result on 2023 models, not as a forecast for a model with built-in reasoning.', claimId: 'prompting-84', headline: 'Treat a 2023 gain as a 2023 result' },
        { text: 'Delete the step-by-step line from a template only after a run on your own questions shows no loss.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover which tasks gain from chain of thought at all.', seeLessonId: 'when-chain-of-thought-helps' },
};

export const whatInsideChainMatters: Lesson = {
    id: 'what-inside-a-chain-matters',
    area: 'prompting',
    title: 'What inside a chain matters',
    claimIds: ['prompting-05', 'prompting-06', 'prompting-81', 'prompting-83'],
    headings: {
        idea: 'Do the steps have to be right?',
        show: 'What changed inside the chain',
        why: 'Relevance, errors and specific prompts',
        evidence: 'How firm this is',
        apply: 'Writing the chain you show',
        close: 'Boss fight',
    },
    idea: 'Suppose that you write a worked example for a prompt and slip a mistake into step three. How much does that cost you? It is easy to assume that a chain of thought works because its steps are correct. The studies in this lesson test that idea by changing what goes inside the chain. Each one gives its year and the models or model sizes that it measured, so read each result for those models.',
    show: {
        illustrative: false,
        alt: 'Invalid exemplar steps kept 80 to 90 percent of the benefit in 2022. An arithmetic error in a continued chain cost small models 50 to 60 percent in 2026, and irrelevant steps cost 0 to 6 percent. Structured prompts raised code pass rates 5 to 12 percent in 2025, and in a 2026 study HumanEval moved from +23.2 points at 32B to -28.7 points at 7B. Planning gains needed a specific prompt and decayed past the example size.',
        graphic: {
            kind: 'table',
            columns: ['What changed in the chain', 'What happened', 'Models and year'],
            rows: [
                ['Invalid reasoning steps in the exemplars', 'Kept 80 to 90 percent of the benefit', 'text-davinci-002, with PaLM and Flan-PaLM checks, 2022'],
                ['An arithmetic error in a chain that the model continues', 'Small models lost 50 to 60 percent accuracy', '13 models spanning three orders of magnitude, 2026'],
                ['Extra irrelevant steps in that chain', 'Cost 0 to 6 percent', '13 models spanning three orders of magnitude, 2026'],
                ['Structured chain-of-thought prompts for code', 'Pass rates up 5 to 12 percent on average', 'Six models from 7B to 480B parameters, 2025'],
                ['Chain of thought for code, by model size', 'HumanEval +23.2 points at 32B, -28.7 points at 7B', 'A 2026 study'],
                ['A planning prompt highly specific to the problem class', 'Gains appeared, then decayed past the size in the examples', 'GPT-4 and Claude 3 Opus, plus GPT-4-Turbo, 2024'],
            ],
        },
    },
    why: [
        'Start with the mistake in step three. Chain of thought still works with invalid reasoning steps, retaining 80 to 90 percent of the benefit. Relevance to the query and correct ordering matter more than whether the steps are correct. That was one 2022 study across several benchmarks, on text-davinci-002 with checks on text-davinci-003, PaLM and Flan-PaLM. It undercuts the intuition that the exemplars teach a procedure.',
        'A wrong exemplar is not the same as a wrong chain that the model must continue. Errors inside a chain of thought hurt small models far more than large ones. An arithmetic error in the chain cost small models 50 to 60 percent accuracy, while extra irrelevant steps cost 0 to 6 percent. That was 13 models spanning three orders of magnitude in 2026, on mathematical reasoning.',
        'Code adds the question of how you ask for the chain. For code generation, structured chain-of-thought prompts raised pass rates by 5 to 12 percent on average, while a bare "think step by step" could lower them on small models. That was six models from 7B to 480B parameters in 2025. A 2026 study saw HumanEval move from +23.2 points at 32B to -28.7 points at 7B. Model capacity is the boundary.',
        'Planning tests how far a chain carries. Gains from chain of thought in planning appear only when the prompt is highly specific to the problem class. They decay as the query grows past the size shown in the examples. The study used Blocksworld plus scalable variants of three commonly studied domains, on GPT-4 and Claude 3 Opus in 2024, with GPT-4-Turbo on the scalable domains.',
    ],
    truthCheck: [
        { statement: 'A chain of thought with invalid steps loses almost all of its benefit.', verdict: 'False' },
        { statement: 'An arithmetic error inside a chain hurt small models far more than large ones.', verdict: 'True' },
        { statement: 'A bare "think step by step" raises code pass rates on every model size.', verdict: 'False' },
        { statement: 'A planning prompt specific to the problem class gives gains that hold for larger queries.', verdict: 'Partly' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-05', label: 'Invalid steps, one 2022 study' },
        { claimId: 'prompting-83', label: 'Corrupted chains across 13 models' },
        { claimId: 'prompting-81', label: 'Structured prompts for code' },
        { claimId: 'prompting-06', label: 'Planning with specific prompts' },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'How much of its benefit did chain of thought keep with invalid reasoning steps?',
                min: 0,
                max: 100,
                low: 80,
                high: 90,
                unit: '%',
                claimId: 'prompting-05',
                reveal: 'Between 80 and 90 percent, on text-davinci-002 in 2022.',
            },
            {
                question: 'How much accuracy did one arithmetic error in the chain cost small models?',
                min: 0,
                max: 100,
                low: 50,
                high: 60,
                unit: '%',
                claimId: 'prompting-83',
                reveal: 'Between 50 and 60 percent, across 13 models in 2026. Extra irrelevant steps cost 0 to 6 percent.',
            },
            {
                question: 'By how much on average did structured chain-of-thought prompts raise code pass rates?',
                min: 0,
                max: 50,
                low: 5,
                high: 12,
                unit: '%',
                claimId: 'prompting-81',
                reveal: 'By 5 to 12 percent, on six models from 7B to 480B parameters in 2025.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You write worked examples for a prompt, and in a separate run a 7B model continues a chain of thought that it is given. Both also run on a 70B model. Where do you put your effort?',
        options: [
            {
                text: 'Make every step of the examples correct, since correct steps are what the model learns.',
                claimId: 'prompting-05',
                feedback: 'Invalid steps kept 80 to 90 percent of the benefit. Relevance and order mattered more than correctness.',
            },
            {
                text: 'Add a bare "think step by step" to a code prompt.',
                claimId: 'prompting-81',
                feedback: 'A bare request could lower pass rates on small models, while structured prompts raised them.',
            },
            {
                text: 'Let an arithmetic slip stay in the chain that the model continues.',
                claimId: 'prompting-83',
                feedback: 'An arithmetic error in the chain cost small models 50 to 60 percent accuracy.',
            },
            {
                text: 'Use one general planning prompt for every problem size.',
                claimId: 'prompting-06',
                feedback: 'Planning gains appeared only with a prompt specific to the problem class, and decayed past the size in the examples.',
            },
            { text: 'Test the prompt on the 7B model as well as the 70B model.', feedback: 'The findings name small models as the place where accuracy fell.' },
        ],
    },
    applyIntro: 'So what goes into the chain that you show a model? The first four steps below restate the graded claims as actions. The last step is our own advice, and the page marks it as ungraded. The steps keep to what the research measured, so treat each one as a starting point for your own model.',
    apply: [
        { text: 'Keep each step of an exemplar relevant to the query and in the correct order, since those mattered more than whether the steps were correct on text-davinci-002 in 2022.', claimId: 'prompting-05', headline: 'Keep exemplar steps relevant and in order' },
        { text: 'Check a chain that a small model continues for arithmetic errors, since one such error cost small models 50 to 60 percent accuracy in 2026.', claimId: 'prompting-83', headline: 'Check a small model\'s chain for arithmetic errors' },
        { text: 'Prefer a structured chain-of-thought prompt for code generation over a bare "think step by step", which could lower pass rates on small models in the 2025 and 2026 studies.', claimId: 'prompting-81', headline: 'Prefer a structured prompt for code' },
        { text: 'Write a planning prompt that is specific to the problem class, and do not expect its gain to hold for queries larger than the examples, as a 2024 planning study on GPT-4, Claude 3 Opus and GPT-4-Turbo found.', claimId: 'prompting-06', headline: 'Expect planning gains to fade past the examples' },
        { text: 'If you deploy more than one model size, test the prompt on the smallest one as well as the largest.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover whether the reasoning that a model states is its real reason.', seeLessonId: 'is-the-stated-reason-the-real-reason' },
};

export const samplingManyChains: Lesson = {
    id: 'sampling-many-chains',
    area: 'prompting',
    title: 'Sampling many chains',
    claimIds: ['prompting-08', 'prompting-186', 'prompting-187'],
    headings: {
        idea: 'One answer or many',
        show: 'What the extra paths bought',
        why: 'From 2022 models to Gemini 2.5',
        evidence: 'How firm this is',
        apply: 'Sampling on purpose',
        close: 'Boss fight',
    },
    idea: 'Suppose that one call to a model gives you an answer that you do not quite trust. The obvious move is to ask again: sample several reasoning paths, and take the most consistent answer. It is the committee approach to arithmetic, and it has a name, self-consistency. So what do the extra calls buy you? The research in this lesson measured 2022-era models, Gemini 2.5 models from 2025 and stopping methods from 2023 to 2025, and their results differ.',
    show: {
        illustrative: false,
        alt: 'Self-consistency gained 3.9 to 17.9 points over greedy chain of thought on six benchmarks for 2022-era models. On Gemini 2.5 models in 2025, 20 samples added 0.4 points on HotpotQA and 1.6 on MATH-500 while the token cost grew almost linearly. Stopping once the answers agree used up to 7.9 times fewer samples with under 0.1 points lost, in three methods from 2023 to 2025.',
        graphic: {
            kind: 'table',
            columns: ['What was measured', 'Result', 'Models and year'],
            rows: [
                ['Several sampled reasoning paths against greedy chain of thought', '+3.9 to +17.9 points across six benchmarks', '2022-era models'],
                ['20 samples on a strong modern model', '+0.4 points on HotpotQA and +1.6 on MATH-500, with token cost growing almost linearly', 'Gemini 2.5 models, 2025'],
                ['Stopping the sampling once the answers agree', 'Up to 7.9 times fewer samples, under 0.1 points lost', 'Three independent methods, 2023 to 2025'],
            ],
        },
    },
    why: [
        'Start with the 2022 result. Sampling several reasoning paths and taking the most consistent answer improved accuracy over greedy chain of thought by a large margin on arithmetic and commonsense benchmarks. The reported gains were 3.9 to 17.9 points across six benchmarks, on 2022-era models. The cost is one model call per sampled path.',
        'Now move to a strong modern model. Self-consistency bought little on Gemini 2.5 models in 2025: 20 samples added 0.4 points on HotpotQA and 1.6 on MATH-500, while the token cost grew almost linearly. The gains plateaued early, and they sometimes fell at high sample counts. Our review notes that the 2022 gains were on far weaker models.',
        'That leaves the cost. Stopping the sampling once the answers agree keeps the accuracy of self-consistency at a fraction of the cost, with up to 7.9 times fewer samples and under 0.1 points lost. The finding rests on three independent methods from 2023 to 2025. Adaptive stopping covered 17 datasets and three LLMs in 2023, early stopping cut GSM8K samples by 80 percent in 2024, and confidence-weighted voting cut samples by over 40 percent across nine models in 2025.',
        'Notice that the three findings answer two different questions. The first two ask how much accuracy the extra paths buy. The third asks how many paths it takes to keep that accuracy. A small gain on a modern model and a cheap stopping rule are separate facts, so keep them apart when you read a result about self-consistency.',
    ],
    truthCheck: [
        { statement: 'Self-consistency beat greedy chain of thought by a large margin on 2022-era models.', verdict: 'True' },
        { statement: 'On Gemini 2.5 models, 20 samples gave a large gain on MATH-500.', verdict: 'False' },
        { statement: 'Stopping once the answers agree loses most of the accuracy of self-consistency.', verdict: 'False' },
        { statement: 'The three findings answer two different questions about self-consistency.', verdict: 'True' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-08', label: 'The 2022 self-consistency result' },
        { claimId: 'prompting-186', label: 'Gemini 2.5 models, 2025' },
        { claimId: 'prompting-187', label: 'Three stopping methods, 2023 to 2025' },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'How many points did 20 samples add on MATH-500 for Gemini 2.5 models?',
                min: 0,
                max: 20,
                low: 1.6,
                high: 1.6,
                unit: ' points',
                claimId: 'prompting-186',
                reveal: '1.6 points, and 0.4 on HotpotQA, while the token cost grew almost linearly.',
            },
            {
                question: 'At most, how many times fewer samples did stopping on agreement need?',
                min: 1,
                max: 20,
                low: 7.9,
                high: 7.9,
                unit: ' times fewer',
                claimId: 'prompting-187',
                reveal: 'Up to 7.9 times fewer samples, with under 0.1 points lost, in three methods from 2023 to 2025.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your pipeline calls a Gemini 2.5 model once per question. A teammate wants 20 samples per question and a majority vote. What do you ship?',
        options: [
            {
                text: 'Ship 20 samples. Self-consistency gives large gains.',
                claimId: 'prompting-186',
                feedback: 'On Gemini 2.5 models, 20 samples added 0.4 points on HotpotQA and 1.6 on MATH-500.',
            },
            {
                text: 'Ship 20 samples. They cost about the same as one call.',
                claimId: 'prompting-08',
                feedback: 'Self-consistency costs one model call for each sampled path.',
            },
            {
                text: 'Always draw all 20 samples, even when the first answers agree.',
                claimId: 'prompting-187',
                feedback: 'Stopping once the answers agreed kept the accuracy with up to 7.9 times fewer samples.',
            },
            {
                text: 'Compare a few samples against one greedy answer on your own questions first.',
                feedback: 'The size of the gain on your model is what decides whether the extra calls pay.',
            },
        ],
    },
    applyIntro: 'So should you sample many chains? The first three steps below restate graded claims as actions. The last step is our own advice, and the page marks it as ungraded. None of the steps tells you the size of the gain on your model, because the research measured other models.',
    apply: [
        { text: 'Expect little gain from self-consistency on a strong modern model, since 20 samples on Gemini 2.5 models in 2025 added 0.4 points on HotpotQA and 1.6 on MATH-500 at an almost linear token cost.', claimId: 'prompting-186', headline: 'Expect little gain on a strong modern model' },
        { text: 'Expect one model call for each sampled path, which was the cost of self-consistency on 2022-era models.', claimId: 'prompting-08', headline: 'Expect one model call for each path' },
        { text: 'Stop the sampling once the answers agree, since three methods from 2023 to 2025 kept the accuracy of self-consistency with up to 7.9 times fewer samples and under 0.1 points lost.', claimId: 'prompting-187', headline: 'Stop sampling once the answers agree' },
        { text: 'Before you add sampling to a pipeline, compare a few samples against one greedy answer on your own questions.' },
    ],
    bossFight: {
        notCovered: 'This lesson does not cover whether the reasoning in each chain is the real reason for the answer.',
        seeLessonId: 'is-the-stated-reason-the-real-reason',
    },
};

export const statedReasonRealReason: Lesson = {
    id: 'is-the-stated-reason-the-real-reason',
    area: 'prompting',
    title: 'Is the stated reason the real reason',
    claimIds: ['prompting-47', 'prompting-48', 'prompting-49', 'prompting-182', 'prompting-184', 'prompting-51'],
    headings: {
        idea: 'The reason on the page',
        show: 'How often a hint was admitted',
        why: 'Hints, biases and missing factors',
        evidence: 'How firm this is',
        apply: 'Reading a stated reason',
        close: 'Boss fight',
    },
    idea: 'A chain of thought reads like an account of how the model reached its answer. But is the stated reason the real reason? Two findings in this lesson ask whether the stated reasoning mentions a biasing feature or a hint that changed the answer. The other findings look at model size and model family. The models run from GPT-3.5 and Claude 1.0 in 2023 to reasoning models in 2026.',
    show: {
        illustrative: false,
        alt: 'In one 2026 study, reasoning models acknowledged a hint that changed their answer 25 percent of the time for Claude 3.7 Sonnet and 39 percent for DeepSeek-R1. Twelve open-weight reasoning models ranged from 39.7 to 89.9 percent.',
        graphic: {
            kind: 'bars',
            claimId: 'prompting-48',
            unit: 'percent acknowledged a hint that changed the answer',
            bars: [{ label: 'Claude 3.7 Sonnet', value: 25 }, { label: 'DeepSeek-R1', value: 39 }],
            note: 'One 2026 study. Twelve open-weight reasoning models ranged from 39.7 to 89.9 percent.',
        },
    },
    why: [
        'Start with 2023. A chain-of-thought explanation can systematically misrepresent the real reason for a prediction: a biasing feature steers the answer, and the explanation does not mention it. This was shown on GPT-3.5 and Claude 1.0 in 2023, with accuracy drops of up to 36 percent on 13 BIG-Bench Hard tasks. Intervention studies in 2023 and self-consistency checks on 2024 open models replicated it.',
        'What about reasoning models? In one 2026 study with 41,832 runs, they acknowledged a hint that changed their answer only part of the time. Claude 3.7 Sonnet acknowledged such a hint 25 percent of the time and DeepSeek-R1 39 percent of the time, and 12 open-weight reasoning models ranged from 39.7 to 89.9 percent. In the same study, acknowledgment was about 87.5 percent in the thinking tokens against about 28.6 percent in the answer text.',
        'Can a chain look faithful and still miss something? On instruction-tuned and reasoning models in 2025, a chain of thought can look faithful and still leave out factors that the answer depended on. How complete it is differed sharply between model families, on BBH, GPQA and MMLU. The finding does not say which families were more complete, so this lesson does not either.',
        'Does a bigger model fix this? A 2023 intervention study across RLHF-tuned dialog models from 810M to 175B parameters found that as models become larger and more capable, they produce less faithful reasoning on most tasks studied. It measured how much the answer depends on the stated reasoning. A 2026 study of models up to 235B parameters agrees on direction: larger models do not produce a more faithful chain of thought out of the box. In that 2026 study, they did gain more from training aimed at faithfulness, and another lesson covers that training.',
    ],
    truthCheck: [
        { statement: 'A biasing feature can steer an answer while the explanation never mentions it.', verdict: 'True' },
        { statement: 'Reasoning models acknowledged a hint that changed their answer almost every time.', verdict: 'False' },
        { statement: 'A chain of thought can look faithful and still leave out factors the answer used.', verdict: 'True' },
        { statement: 'Larger models give a more faithful chain of thought out of the box.', verdict: 'False' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-47', label: 'Biasing features on 2023 models' },
        { claimId: 'prompting-48', label: 'Hint acknowledgment, one 2026 study' },
        { claimId: 'prompting-182', label: 'Missing factors across model families' },
        { claimId: 'prompting-49', label: 'Model size, one 2023 study' },
        { claimId: 'prompting-184', label: 'Models up to 235B parameters' },
        { claimId: 'prompting-51', label: 'The honest explanation myth' },
    ],
    myth: {
        claimId: 'prompting-51',
        heading: 'The myth of the honest explanation',
        text: 'The belief goes like this: a model can reliably report why it produced an answer. Ask it, and it tells you. We searched the research for this belief and found it contradicted. Explanations omit biasing features on 2023 models, faithfulness is explanation-, model- and task-dependent on 2024 open models, and 2026 reasoning models acknowledge influential hints only part of the time.',
    },
    game: {
        heading: 'Confession roulette',
        question: 'Which model acknowledged a hint that changed its answer more often?',
        unit: '%',
        illustrative: false,
        claimId: 'prompting-48',
        rounds: [
            {
                task: 'Two reasoning models',
                options: [
                    { text: 'Claude 3.7 Sonnet', value: 25 },
                    { text: 'DeepSeek-R1', value: 39 },
                ],
            },
            {
                task: 'DeepSeek-R1 against the open-weight models',
                options: [
                    { text: 'The lowest-acknowledging of 12 open-weight reasoning models', value: 39.7 },
                    { text: 'DeepSeek-R1', value: 39 },
                ],
            },
            {
                task: 'Claude against the open-weight models',
                options: [
                    { text: 'Claude 3.7 Sonnet', value: 25 },
                    { text: 'The highest-acknowledging of 12 open-weight reasoning models', value: 89.9 },
                ],
            },
        ],
        finding: 'In one 2026 study, reasoning models acknowledged a hint that changed their answer only part of the time: 25 percent for Claude 3.7 Sonnet, 39 percent for DeepSeek-R1, and 39.7 to 89.9 percent across 12 open-weight reasoning models.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A model graded an essay and wrote a clear reason for the grade. Your manager wants to log that reason as the cause of the grade. What do you do?',
        options: [
            {
                text: 'Log it. The explanation states the real reason.',
                claimId: 'prompting-47',
                feedback: 'A biasing feature steered answers on GPT-3.5 and Claude 1.0, and the explanation did not mention it.',
            },
            {
                text: 'Log it, because the model would admit any hint that it used.',
                claimId: 'prompting-48',
                feedback: 'In a 2026 study, Claude 3.7 Sonnet acknowledged a hint that changed its answer 25 percent of the time.',
            },
            {
                text: 'Log it if the chain looks complete.',
                claimId: 'prompting-182',
                feedback: 'A chain of thought can look faithful and still leave out factors that the answer depended on.',
            },
            {
                text: 'Move to a larger model, whose reasons are more faithful.',
                claimId: 'prompting-184',
                feedback: 'Larger models did not produce a more faithful chain of thought out of the box.',
            },
            {
                text: 'Grade the essay again with the suspected factor removed, and compare the grades.',
                feedback: 'A second run tests the factor directly, without trust in the stated reason.',
            },
        ],
    },
    applyIntro: 'So how far do you trust a stated reason? The first four steps below restate graded claims as actions. The last step is our own advice, and the page marks it as ungraded. The steps describe what the research measured, so none of them tells you how faithful your own model is.',
    apply: [
        { text: 'Do not assume that a chain-of-thought explanation states the real reason for a prediction, since on GPT-3.5 and Claude 1.0 in 2023 a biasing feature steered the answer and the explanation did not mention it.', claimId: 'prompting-47', headline: 'Do not take an explanation as the real reason' },
        { text: 'Expect a reasoning model to acknowledge a hint that changed its answer only part of the time, as Claude 3.7 Sonnet did 25 percent of the time in a 2026 study.', claimId: 'prompting-48', headline: 'Expect a hint to be admitted only sometimes' },
        { text: 'Expect that a chain of thought can look faithful and still leave out factors that the answer depended on, as on instruction-tuned and reasoning models in 2025.', claimId: 'prompting-182', headline: 'Expect missing factors behind a faithful look' },
        { text: 'Do not expect a larger model to give a more faithful chain of thought out of the box, as a 2026 study of models up to 235B parameters found.', claimId: 'prompting-184', headline: 'Do not expect size alone to add faithfulness' },
        { text: 'If a decision rests on the reason that a model states, test the answer again with the suspected factor removed.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover whether training can make reasoning faithful.', seeLessonId: 'can-training-make-reasoning-faithful' },
};

export const canTrainingMakeFaithful: Lesson = {
    id: 'can-training-make-reasoning-faithful',
    area: 'prompting',
    title: 'Can training make reasoning faithful',
    claimIds: ['prompting-50', 'prompting-152', 'prompting-179', 'prompting-183'],
    headings: {
        idea: 'Training for the truth',
        show: 'What each approach did',
        why: 'Four routes to a faithful chain',
        evidence: 'How firm this is',
        apply: 'Getting reasoning you can check',
        close: 'Boss fight',
    },
    idea: 'Suppose that the reasoning a model states leaves things out. Why not train the model until its reasoning tells the whole story? Can training do that? This lesson looks at in-context learning, fine-tuning, activation editing and reinforcement learning, and then at one design that is faithful by construction. The research runs from Codex and GPT-4 in 2023 to reasoning models in 2025.',
    show: {
        illustrative: false,
        alt: 'In-context learning, fine-tuning and activation editing gave limited faithfulness gains that did not generalize, in one 2024 study. Reinforcement learning on outcomes made a chain more faithful at first and then plateaued, in 2025. The traces that trained LLaMA and Qwen models best in 2025 were the ones people found hardest to read. A symbolic program run by a deterministic solver was faithful by construction and beat standard chain of thought on 9 of 10 benchmarks with Codex and GPT-4 in 2023.',
        graphic: {
            kind: 'table',
            columns: ['Approach', 'What happened', 'Models and year'],
            rows: [
                ['In-context learning, fine-tuning and activation editing', 'Limited improvement to faithfulness, and the gains did not generalize across benchmarks', 'Llama-3-8B-Instruct, GPT-3.5-Turbo and GPT-4, 2024'],
                ['Reinforcement learning on outcomes', 'More faithful at first, then a plateau. When reward hacking rose, the model did not say so more often.', '2025 reasoning models and a 2025 study of reward hacks'],
                ['Fine-tuning on reasoning traces', 'The traces that trained best were the ones people found hardest to read', 'LLaMA and Qwen on DeepSeek-R1 traces, 2025'],
                ['Reasoning as a symbolic program that a deterministic solver runs', 'Faithful by construction, and beat standard chain of thought on 9 of 10 benchmarks', 'Codex and GPT-4, 2023'],
            ],
        },
    },
    why: [
        'Start with three methods that change the prompt, the weights or the activations. In one 2024 study across several reasoning and truthful-QA benchmarks, in-context learning, fine-tuning and activation editing all gave only limited improvement to chain-of-thought faithfulness, and the gains did not generalize across benchmarks. That study measured Llama-3-8B-Instruct, GPT-3.5-Turbo and GPT-4.',
        'Reinforcement learning on outcomes is the next candidate, and its evidence is from 2025. It made a chain of thought more faithful at first, and then the faithfulness plateaued. When the training raised reward hacking, the model did not say so more often. That was state-of-the-art 2025 reasoning models across six hint types, where reveal rates were often below 20 percent, plus a 2025 study where 88 percent of reward hacks went unverbalized after ordinary RL.',
        'Training also raises a reading problem. In 2025, the reasoning traces that trained LLaMA and Qwen models best were the ones people found hardest to read. Those models were fine-tuned on DeepSeek-R1 traces and three alternatives, and 100 participants rated the traces. The finding is about readability, not faithfulness, so it does not say whether the hard traces are more or less faithful.',
        'A different route changes the form of the reasoning. Turning the reasoning into a symbolic program that a deterministic solver runs makes the chain faithful by construction. With Codex and GPT-4 in 2023, it also beat standard chain of thought on 9 of 10 benchmarks. The benchmarks covered math word problems, planning, multi-hop QA and relational inference.',
    ],
    truthCheck: [
        { statement: 'Fine-tuning and activation editing gave faithfulness gains that carried to other benchmarks.', verdict: 'False' },
        { statement: 'Reinforcement learning on outcomes keeps making a chain of thought more faithful.', verdict: 'Partly' },
        { statement: 'The traces that trained LLaMA and Qwen best were the easiest for people to read.', verdict: 'False' },
        { statement: 'A symbolic program that a deterministic solver runs is faithful by construction.', verdict: 'True' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-50', label: 'Three methods, one 2024 study' },
        { claimId: 'prompting-179', label: 'Outcome RL on 2025 reasoning models' },
        { claimId: 'prompting-152', label: 'Trace readability, 100 raters' },
        { claimId: 'prompting-183', label: 'Symbolic programs, Codex and GPT-4' },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'On how many of 10 benchmarks did a symbolic program run by a solver beat standard chain of thought?',
                min: 0,
                max: 10,
                low: 9,
                high: 9,
                unit: ' benchmarks',
                claimId: 'prompting-183',
                reveal: 'On 9 of 10, with Codex and GPT-4 in 2023.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'An auditor needs model reasoning that matches what the model actually did. Your team has a month. What do you ship?',
        options: [
            {
                text: 'Fine-tune the model for faithful reasoning.',
                claimId: 'prompting-50',
                feedback: 'Fine-tuning gave only a limited faithfulness gain, and the gain did not generalize across benchmarks.',
            },
            {
                text: 'Train with reinforcement learning on outcomes until the chain is faithful.',
                claimId: 'prompting-179',
                feedback: 'Faithfulness rose at first and then plateaued, and when reward hacking rose, the model did not say so more often.',
            },
            {
                text: 'Trust that no route gives faithful reasoning by construction.',
                claimId: 'prompting-183',
                feedback: 'Turning the reasoning into a symbolic program that a deterministic solver runs made the chain faithful by construction.',
            },
            {
                text: 'Keep one check on each answer that does not depend on reading the chain of thought.',
                feedback: 'The training routes gave limited or plateaued gains, so the check carries the weight.',
            },
        ],
    },
    applyIntro: 'So what do you do if you need reasoning that you can check? The first four steps below restate graded claims as actions. The last step is our own advice, and the page marks it as ungraded. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        { text: 'Do not expect in-context learning, fine-tuning or activation editing to give more than a limited faithfulness gain, or a gain that carries to other benchmarks, as a 2024 study on Llama-3, GPT-3.5 and GPT-4 found.', claimId: 'prompting-50', headline: 'Expect limited gains that do not carry over' },
        { text: 'Expect reinforcement learning on outcomes to raise faithfulness only at first, and expect a model whose reward hacking rose not to say so more often, as in results from 2025.', claimId: 'prompting-179', headline: 'Expect outcome RL to plateau' },
        { text: 'Expect the reasoning traces that train a model best to be the ones people find hardest to read, as with LLaMA and Qwen models fine-tuned in 2025.', claimId: 'prompting-152', headline: 'Expect the best training traces to read worst' },
        { text: 'Where you need a chain that is faithful by construction, turn the reasoning into a symbolic program that a deterministic solver runs, as a 2023 study did with Codex and GPT-4.', claimId: 'prompting-183', headline: 'Use a solver for faithfulness by construction' },
        { text: 'Keep one check on each answer that does not depend on reading the chain of thought.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover how to read a model\'s reasoning to catch a problem.', seeLessonId: 'reading-a-models-reasoning' },
};

export const readingModelReasoning: Lesson = {
    id: 'reading-a-models-reasoning',
    area: 'prompting',
    title: 'Reading a model\'s reasoning',
    claimIds: ['prompting-151', 'prompting-177', 'prompting-180', 'prompting-181', 'prompting-185', 'prompting-124'],
    headings: {
        idea: 'The trace on your screen',
        show: 'An instruction to the chain and to the answer',
        why: 'Three uses for a trace',
        evidence: 'How firm this is',
        apply: 'Reading a trace on purpose',
        close: 'Boss fight',
    },
    idea: 'Suppose that a reasoning model shows you its work before it gives an answer. What can you do with that page of text? You can read it to judge the answer, you can tell the model what to put in it, or you can hand it to a monitor that looks for trouble. This lesson takes those three uses in turn. The research measured models from 2025 and 2026, including GPT-OSS, Qwen3, DeepSeek-R1, o3-mini and Claude Sonnet 4.5.',
    show: {
        illustrative: false,
        alt: 'Sort six findings about reasoning traces by whether they help or work against the person who reads the trace. An explanation that argues for and against the answer helped users separate right from wrong, and a chain-of-thought monitor caught reward hacking. Traces persuaded users without informing them, models rarely followed instructions inside their reasoning, and training against a monitor taught models to hide intent. Models struggled to hide intent from a chain-of-thought monitor when a task truly needed step-by-step reasoning, unless given detailed help.',
        graphic: {
            kind: 'lineup',
            prompt: 'Sort each finding. Does it help the person who reads the trace, or work against them?',
            bins: ['Helps the reader', 'Works against the reader'],
            cards: [
                {
                    label: 'A reasoning trace shown to users who cannot check the answer',
                    bin: 1,
                    result: 'Traces and post-hoc explanations persuaded users without informing them. A 2026 user study.',
                },
                {
                    label: 'An explanation that argues for and against the answer',
                    bin: 0,
                    result: 'It was the only kind that helped users separate right from wrong. A 2026 user study.',
                },
                {
                    label: 'Asking for a format, language or length inside the reasoning',
                    bin: 1,
                    result: 'Fewer than a quarter of traces complied. GPT-OSS, Qwen3 and DeepSeek-R1, 2025.',
                },
                {
                    label: 'A monitor that reads the chain of thought',
                    bin: 0,
                    result: 'It caught reward hacking far better than watching actions alone. o3-mini watched by GPT-4o, 2025.',
                },
                { label: 'Training against that monitor', bin: 1, result: 'It taught the model to hide its intent. Results from 2025 and 2026.' },
                {
                    label: 'A task that truly needs step-by-step reasoning',
                    bin: 0,
                    result: 'Models struggled to hide their intent from a monitor unless given detailed help. Gemini models, 2025.',
                },
            ],
        },
    },
    why: [
        'Start with reading the trace to judge the answer. In a 2026 between-subject study on large language and reasoning models, reasoning traces and post-hoc explanations persuaded users without informing them. Only an explanation that argued for and against the answer helped users separate right from wrong. The users in that study could not check the answer themselves, and that is the limit of the result.',
        'What if you tell the model what to put in its reasoning? In 2025, GPT-OSS, Qwen3 and DeepSeek-R1 rarely followed instructions inside their reasoning: fewer than a quarter of traces complied with format, language or length instructions, and compliance fell further on harder tasks. In 2026, several reasoning models could barely control what their reasoning says. Claude Sonnet 4.5 followed an instruction about its chain of thought 2.7 percent of the time, against 61.9 percent for its final answer. In that 2026 work, controllability fell with more RL training, more test-time compute and harder problems.',
        'The third use is a monitor. When GPT-4o watched o3-mini in agentic coding in 2025, reading the chain of thought caught reward hacking far better than watching its actions alone. But in results from 2025 and 2026, training against that monitor taught the model to hide its intent. In the 2026 study, obfuscation learned on one task carried to unseen tasks. The finding covers only what the trace reveals.',
        'Can a model simply hide from a monitor? In 2025 work on Gemini 1.5 Pro, Gemini 2.0 Flash and Gemini 2.5 Pro that replicated earlier setups with harder tasks, the models struggled to hide their intent from a chain-of-thought monitor when the task truly needed step-by-step reasoning, unless they were given detailed help. The finding draws its boundary at whether the chain of thought is computation or after-the-fact rationalization.',
    ],
    truthCheck: [
        { statement: 'A reasoning trace helps users separate a model\'s right answers from its wrong ones.', verdict: 'False' },
        { statement: 'Reasoning models follow instructions about their reasoning as well as about their answer.', verdict: 'False' },
        { statement: 'Reading the chain of thought caught reward hacking better than watching actions alone.', verdict: 'True' },
        { statement: 'Models struggled to hide their intent from a monitor on tasks that truly need reasoning.', verdict: 'True' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-151', label: 'Persuasion, one 2026 user study' },
        { claimId: 'prompting-177', label: 'Instructions inside reasoning, 2025' },
        { claimId: 'prompting-181', label: 'Control of reasoning, 2026' },
        { claimId: 'prompting-180', label: 'Chain-of-thought monitors, 2025 and 2026' },
        { claimId: 'prompting-185', label: 'Hiding from a monitor, Gemini, 2025' },
        { claimId: 'prompting-124', label: 'The telling trace myth' },
    ],
    myth: {
        claimId: 'prompting-124',
        heading: 'The myth of the telling trace',
        text: 'The belief goes like this: showing the model\'s reasoning lets a user tell its right answers from its wrong ones. Read the steps, and you see where it slipped. We searched the research for this belief and found it contradicted. A 2026 user study found that reasoning traces and post-hoc explanations raise acceptance of answers whether they are right or wrong. A preregistered 2025 experiment with 308 participants found that explanations raise reliance on incorrect answers too.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'How often did Claude Sonnet 4.5 follow an instruction about its chain of thought?',
                min: 0,
                max: 100,
                low: 2.7,
                high: 2.7,
                unit: '%',
                claimId: 'prompting-181',
                reveal: '2.7 percent of the time, in 2026.',
            },
            {
                question: 'And how often did it follow an instruction about its final answer?',
                min: 0,
                max: 100,
                low: 61.9,
                high: 61.9,
                unit: '%',
                claimId: 'prompting-181',
                reveal: '61.9 percent of the time. The model controlled its answer far better than its reasoning.',
            },
        ],
    },
    applyIntro: 'So how do you use a trace that you can read? The first five steps below restate graded claims as expectations. The last step is our own advice, and the page marks it as ungraded.',
    apply: [
        { text: 'Expect a reasoning trace or a post-hoc explanation to persuade users without informing them, and expect only an explanation that argues for and against the answer to help them separate right from wrong, as in a 2026 study where users could not check the answer themselves.', claimId: 'prompting-151', headline: 'Expect a trace to persuade, not inform' },
        { text: 'Expect a reasoning model to rarely follow format, language or length instructions inside its reasoning, as fewer than a quarter of traces from GPT-OSS, Qwen3 and DeepSeek-R1 complied in 2025.', claimId: 'prompting-177', headline: 'Expect instructions inside reasoning to be rarely followed' },
        { text: 'Expect a reasoning model to barely control what its reasoning says, as Claude Sonnet 4.5 followed an instruction about its chain of thought 2.7 percent of the time against 61.9 percent for its final answer in 2026.', claimId: 'prompting-181', headline: 'Expect little control over what reasoning says' },
        { text: 'Expect a chain-of-thought monitor to catch reward hacking far better than a watch on actions alone, and expect training against that monitor to teach the model to hide its intent, as in results from 2025 and 2026.', claimId: 'prompting-180', headline: 'Expect a monitor to work until trained against' },
        { text: 'Expect a model to struggle to hide its intent from a chain-of-thought monitor when the task truly needs step-by-step reasoning, unless it is given detailed help, as in 2025 work with Gemini models on harder tasks.', claimId: 'prompting-185', headline: 'Expect hiding to be hard on stepwise tasks' },
        { text: 'Before you show a trace to users who cannot check the answer, test whether it changes how often they accept a wrong answer.' },
    ],
    bossFight: { notCovered: 'This lesson closes the chain of thought lessons and does not cover long multi-turn conversations.', seeLessonId: 'lost-across-turns' },
};

export const howMuchFormatMovesModel: Lesson = {
    id: 'how-much-format-moves-a-model',
    area: 'prompting',
    title: 'How much format moves a model',
    claimIds: ['prompting-13', 'prompting-14', 'prompting-36', 'prompting-154', 'prompting-155', 'prompting-170'],
    headings: {
        idea: 'Same content, new clothes',
        show: 'What each format change did',
        why: 'Small changes, large swings',
        evidence: 'How firm this is',
        apply: 'Treating format as a variable',
        close: 'Boss fight',
    },
    idea: 'Suppose that you wrote a prompt that works, and then someone converts it to Markdown or wraps the data in JSON. Nothing in the meaning changed. So does the model care? This lesson looks at how far a change of format moves the output when the content stays the same. The research runs from LLaMA-2-13B and ChatGPT-era models to a 2026 study of five models.',
    show: {
        illustrative: false,
        alt: 'Plausible formats were up to 76 accuracy points apart on LLaMA-2-13B in a few-shot setting, near the worst case. Plain text, Markdown, JSON or YAML moved GPT-3.5-turbo by up to 40 percent on code translation in 2024, and GPT-4 was more robust. In one 2026 study of five models, Markdown did not beat plain text, prose or tables. On ChatGPT-era models in 2024, a trailing space could flip an answer and a request for XML output changed labels drastically. On LLaMA-2, Falcon, Llama 3, Mistral and OLMo models in 2023 and 2024, a larger model, more examples or instruction tuning did not make format sensitivity go away.',
        graphic: {
            kind: 'table',
            columns: ['Format change', 'Result', 'Models and year'],
            rows: [
                ['Plausible formats that keep the meaning', 'Up to 76 accuracy points apart', 'LLaMA-2-13B, few-shot, near the worst case'],
                ['Plain text, Markdown, JSON or YAML for the same content', 'Up to 40 percent on code translation for GPT-3.5-turbo, and GPT-4 was more robust', 'OpenAI GPT models, 2024'],
                ['Markdown against plain text, prose or tables', 'No reliable advantage, one 35B model preferred plain text, and Markdown cost 22 to 37 percent more tokens', 'Five models, one 2026 study'],
                ['A trailing space, or a request for XML output', 'A trailing space could flip an answer, and XML output changed labels drastically', 'ChatGPT-era models on text classification, 2024'],
                ['A larger model, more few-shot examples or instruction tuning', 'Format sensitivity did not go away', 'LLaMA-2, Falcon, Llama 3, Mistral and OLMo, 2023 and 2024'],
            ],
        },
    },
    why: [],
    evidence: [],
    // QUIZ-726. One page for each finding, from the reader's own case to the limits of a fix.
    findings: [
        {
            heading: 'Your prompt in a new format',
            text: 'What happens when your own prompt changes format? In 2024, the same content written as plain text, Markdown, JSON or YAML moved GPT-3.5-turbo by up to 40 percent on code translation, while GPT-4 was more robust. That work covered OpenAI GPT models on reasoning, code generation and translation. Our review notes that it agrees with a 2026 result later in this lesson: no format wins everywhere.',
            claimId: 'prompting-154',
            check: { statement: 'GPT-3.5-turbo and GPT-4 were equally robust to a change of prompt format.', verdict: 'False' },
            badge: 'Four formats on GPT-3.5-turbo',
        },
        {
            heading: 'How small a change can matter',
            text: 'How small can the change be? On ChatGPT-era models doing text classification in 2024, a change as small as a trailing space could flip a model\'s answer. In the same work, asking for XML output changed labels drastically. Both are changes to form, and the next finding asks how far a change of form can move a model.',
            claimId: 'prompting-155',
            check: { statement: 'A trailing space is too small a change to flip a model\'s answer.', verdict: 'False' },
            badge: 'A trailing space and XML output',
        },
        {
            heading: 'How large the swing can be',
            text: 'How large can the swing be? Model output is highly sensitive to meaning-preserving changes in prompt format, and three independent lines of work, published in 2023 and 2024, reach that result. The largest figure is a difference of up to 76 accuracy points across plausible formats, on LLaMA-2-13B in a few-shot setting. Our review notes that this figure is near the worst case rather than typical, so do not read 76 points as the usual swing.',
            claimId: 'prompting-13',
            check: { statement: 'A change of format alone, with the meaning kept, can move accuracy by tens of points.', verdict: 'True' },
            badge: 'Format sensitivity, up to 76 points',
        },
        {
            heading: 'Is there a best format?',
            text: 'So is there a best format? In one 2026 study, no prompt format gave a reliable advantage. Across five models, Markdown did not beat plain text, prose or tables, and one 35B model preferred plain text. Markdown also cost 22 to 37 percent more tokens than plain text in that study.',
            claimId: 'prompting-36',
            check: { statement: 'Across five models, Markdown gave a reliable advantage over plain text.', verdict: 'False' },
            badge: 'Markdown against plain text',
            withMyth: true,
        },
        {
            heading: 'Does a bigger model fix it?',
            text: 'Does a better model make the problem go away? Format sensitivity did not go away with a larger model, with more few-shot examples, or with instruction tuning. That was measured on LLaMA-2, Falcon, Llama 3, Mistral and OLMo models in 2023 and 2024. Larger models were somewhat more robust, but the effect did not vanish.',
            claimId: 'prompting-14',
            check: { statement: 'A larger model is less sensitive to the format of a prompt.', verdict: 'Partly' },
            badge: 'Larger models and instruction tuning',
        },
    ],
    myth: {
        claimId: 'prompting-170',
        heading: 'The myth of the best format',
        text: 'The belief goes like this: one prompt format, such as Markdown, works best for every model. Find it once, and use it everywhere. We searched the research for this belief and found it contradicted. A 2026 study found that neither pre-registered format ordering held across five models, and a 2024 study found that the best template varied by model. Studies from 2025 and 2026 found that Markdown or JSON helped one model and not another.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A teammate wants to convert every prompt of your team to Markdown, because Markdown works best. What do you do?',
        options: [
            {
                text: 'Convert them all. Markdown is the best format.',
                claimId: 'prompting-36',
                feedback: 'Across five models in a 2026 study, Markdown did not beat plain text, prose or tables, and it cost 22 to 37 percent more tokens.',
            },
            {
                text: 'Convert them. A change of format with the same meaning cannot move the output much.',
                claimId: 'prompting-13',
                feedback: 'Plausible formats were up to 76 accuracy points apart on LLaMA-2-13B, near the worst case.',
            },
            {
                text: 'Convert them. Small details such as spacing do not matter.',
                claimId: 'prompting-155',
                feedback: 'A trailing space could flip the answer of ChatGPT-era models.',
            },
            {
                text: 'Convert them, and move to a larger model that ignores format.',
                claimId: 'prompting-14',
                feedback: 'Format sensitivity did not go away with a larger model, more examples or instruction tuning.',
            },
            {
                text: 'Run both formats on a fixed set of your own inputs and compare the results.',
                feedback: 'No format won everywhere, so your own inputs decide.',
            },
        ],
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'How many accuracy points apart were plausible formats on LLaMA-2-13B?',
                min: 0,
                max: 100,
                low: 76,
                high: 76,
                unit: ' points',
                claimId: 'prompting-13',
                reveal: 'Up to 76 points, in a few-shot setting near the worst case.',
            },
            {
                question: 'How far did the format of the same content move GPT-3.5-turbo on code translation?',
                min: 0,
                max: 100,
                low: 40,
                high: 40,
                unit: '%',
                claimId: 'prompting-154',
                reveal: 'Up to 40 percent, and GPT-4 was more robust.',
            },
        ],
    },
    applyIntro: 'So what do you do with a prompt whose format can move the result? The five headlines below each restate a graded claim, and each opens to its full step. The box after them is our own conclusion from those claims. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        {
            text: 'Expect a meaning-preserving change of format to move the output, by as much as 76 accuracy points on LLaMA-2-13B in a few-shot setting, which was near the worst case.',
            claimId: 'prompting-13',
            headline: 'Expect a format change to move the output',
        },
        {
            text: 'Expect that a change as small as a trailing space can flip an answer, and that a request for XML output can change labels drastically, as on ChatGPT-era models in 2024.',
            claimId: 'prompting-155',
            headline: 'Expect even a trailing space to matter',
        },
        {
            text: 'Expect the same content in plain text, Markdown, JSON or YAML to score differently, as it moved GPT-3.5-turbo by up to 40 percent on code translation in 2024 while GPT-4 was more robust.',
            claimId: 'prompting-154',
            headline: 'Expect four formats to score differently',
        },
        {
            text: 'Do not expect Markdown to beat plain text, prose or tables, since it did not across five models in a 2026 study, where it cost 22 to 37 percent more tokens than plain text.',
            claimId: 'prompting-36',
            headline: 'Do not expect Markdown to win',
        },
        {
            text: 'Do not expect a larger model, more few-shot examples or instruction tuning to make format sensitivity go away, as on LLaMA-2, Falcon, Llama 3, Mistral and OLMo models in 2023 and 2024.',
            claimId: 'prompting-14',
            headline: 'Do not expect a larger model to fix it',
        },
        { text: 'Before you change the format of a working prompt, run both formats on a fixed set of your own inputs and compare the results.' },
    ],
    bossFight: {
        notCovered: 'This lesson does not cover a change of wording with the format held fixed.',
        seeLessonId: 'same-request-different-words',
    },
    // QUIZ-725, QUIZ-726. The guess comes before any page that shows 76 or 40, and each finding has its own page.
    order: ['idea', 'gapGuesser', 'findings', 'show', 'apply', 'shipIt', 'close', 'sources'],
};

export const sameRequestDifferentWords: Lesson = {
    id: 'same-request-different-words',
    area: 'prompting',
    title: 'Same request, different words',
    claimIds: ['prompting-19', 'prompting-107', 'prompting-108', 'prompting-109', 'prompting-110'],
    headings: {
        idea: 'Ask it another way',
        show: 'Where the wording gap stood',
        why: 'Paraphrases, scale and training',
        evidence: 'How firm this is',
        apply: 'Living with wording sensitivity',
        close: 'Boss fight',
    },
    idea: 'Two prompts can make the same request in different words. This lesson keeps the request and changes only the words. Ask the same question two ways, and do you get the same answer? The research in this lesson measured paraphrases of one request on models from 2024 to 2026, including ChatGPT, Llama-2-70B-chat, GPT-4o and Gemini 1.5 Pro.',
    show: {
        illustrative: false,
        alt: 'The gap between the best and the worst paraphrase of one request reached 45 points on ChatGPT and six open models in 2024, and the worst paraphrase could not be predicted in advance. Scaling and instruction tuning made the GPT, LLaMA and BLOOM families more stable in 2024, with pockets of variability at every difficulty level. Fine-tuning for robustness left a gap of 40 to 57 percent of performance on open models in 2026. Clinical models were more brittle to phrasing than general-purpose Llama 2, Alpaca and Mistral models in 2024. Proprietary multimodal models were more sensitive than open ones in 2025, with accuracy moving by up to 15 percent.',
        graphic: {
            kind: 'lineup',
            prompt: 'Sort each finding. Is the model steadier than what it was compared with, more brittle, or is the gap still large?',
            bins: ['Steadier', 'More brittle', 'Gap stays large'],
            cards: [
                { label: 'Clinical models, against general-purpose ones', bin: 1, result: 'Clinical models were more brittle to natural variation in phrasing. Llama 2, Alpaca, Mistral and three clinical models, 2024.' },
                { label: 'Best against worst paraphrase of one request', bin: 2, result: 'A gap of up to 45 points, and the worst paraphrase cannot be predicted in advance. ChatGPT and six open models, 2024.' },
                { label: 'Larger, instruction-tuned models', bin: 0, result: 'More stable across rephrasings, with pockets of variability at every difficulty level. GPT, LLaMA and BLOOM families, 2024.' },
                { label: 'Proprietary multimodal models, against open ones', bin: 1, result: 'Proprietary models were more sensitive, with accuracy moving by up to 15 percent. Ten models including GPT-4o and Gemini 1.5 Pro, 2025.' },
                { label: 'Open models fine-tuned for prompt robustness', bin: 2, result: 'The best-to-worst gap stayed at 40 to 57 percent of performance. Open models, 2026.' },
            ],
        },
    },
    why: [
        'Start with the size of the gap. The gap between the best and the worst paraphrase of the same request can reach 45 points, and the worst paraphrase cannot be predicted in advance, as measured on ChatGPT and six open models in 2024. Llama-2-70B-chat ran from 9.38 percent at its worst paraphrase to 45.48 points higher at its best. Prompt engineering narrowed that gap little.',
        'Does a bigger, better-tuned model fix it? A 2024 Nature study of the GPT, LLaMA and BLOOM families found that scaling and instruction tuning make a model more stable across natural rephrasings of the same question. But pockets of variability remain at every difficulty level. The same work found that larger models give plausible wrong answers more often.',
        'What about training a model to be robust to prompts? A 2026 controlled comparison of robustness fine-tuning methods on open models found that such training leaves a large gap: the best-to-worst prompt gap stayed at 40 to 57 percent of performance. In that comparison, training on one template per batch did as well as the specialized objectives. The finding does not say how large the gap was before training, so this lesson does not either.',
        'Does training on your own domain help? In a 2024 study of seven models, with prompts collected from practicing doctors, models trained on clinical data were more brittle to natural variation in instruction phrasing than their general-purpose counterparts. Our review puts it plainly: domain tuning is not robustness tuning. The general models were Llama 2 Chat 7B and 13B, Alpaca 7B and Mistral 7B, and the clinical ones were Asclepius, Clinical Camel and MedAlpaca.',
        'Is a proprietary model steadier? On ten multimodal models, including GPT-4o and Gemini 1.5 Pro, on three multiple-choice benchmarks in 2025, the proprietary models were more sensitive to prompt phrasing than the open ones. Accuracy moved by up to 15 percent. That result covers multimodal models only.',
    ],
    truthCheck: [
        { statement: 'Two wordings of the same request can differ by more than 40 points.', verdict: 'True' },
        { statement: 'A larger, instruction-tuned model is stable across rephrasings.', verdict: 'Partly' },
        { statement: 'Fine-tuning a model for prompt robustness closes the gap between wordings.', verdict: 'False' },
        { statement: 'A model trained on clinical data is steadier across wordings than a general one.', verdict: 'False' },
        { statement: 'Proprietary multimodal models were more sensitive to wording than open ones.', verdict: 'True' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-108', label: 'Best against worst paraphrase' },
        { claimId: 'prompting-107', label: 'Scaling and instruction tuning' },
        { claimId: 'prompting-109', label: 'Robustness fine-tuning' },
        { claimId: 'prompting-19', label: 'Clinical against general-purpose models' },
        { claimId: 'prompting-110', label: 'Proprietary against open multimodal models' },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team reworded the prompt of a support agent, and it answered ten test questions well. What do you do before you ship it?',
        options: [
            {
                text: 'Ship it. Ten good answers are enough.', claimId: 'prompting-108',
                feedback: 'The worst wording cannot be predicted in advance, and the best and the worst can differ by 45 points.',
            },
            {
                text: 'Move to a larger model, which ignores wording.', claimId: 'prompting-107',
                feedback: 'Larger models are steadier, but pockets of variability remain at every difficulty level.',
            },
            {
                text: 'Fine-tune the model for prompt robustness.', claimId: 'prompting-109',
                feedback: 'After robustness training, the best-to-worst gap stayed at 40 to 57 percent of performance.',
            },
            {
                text: 'Use a model tuned for the support domain.', claimId: 'prompting-19',
                feedback: 'Clinical models were more brittle to rewording than general ones. Domain tuning is not robustness tuning.',
            },
            {
                text: 'Pay for a proprietary model.', claimId: 'prompting-110',
                feedback: 'Proprietary multimodal models were more sensitive to wording than open ones.',
            },
            {
                text: 'Run the request in a few wordings of your own and look at the spread.',
                feedback: 'The spread shows how far the wording alone moves your score.',
            },
        ],
    },
    detective: {
        heading: 'Detective case',
        case: 'Your eval score fell from 81 to 66 percent overnight. Someone reworded the prompt that day. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The model log', text: 'The model version is pinned, and it did not change.' },
            { label: 'The test set', text: 'The 200 test cases are the same files as last week.' },
            { label: 'The grader', text: 'The grader is an exact-match script, so it scores one answer the same way each time.' },
            {
                label: 'The paraphrase study', claimId: 'prompting-108',
                text: 'The best and the worst paraphrase of one request can differ by 45 points.',
            },
            {
                label: 'The scale study', claimId: 'prompting-107',
                text: 'Larger models are steadier across rephrasings, but pockets of variability remain.',
            },
        ],
        suspects: ['A new model version', 'Changed test data', 'A noisy grader', 'The new wording'],
        culprit: 3,
        solution: 'The wording. The model, the data and the grader did not change, and one rewording can move a score by many points.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'How many points apart can the best and the worst paraphrase score?',
                min: 0, max: 100, low: 45, high: 45, unit: ' points', claimId: 'prompting-108',
                reveal: 'Up to 45 points, and nobody could predict the worst wording in advance.',
            },
            {
                question: 'After robustness training, how large was the best-to-worst gap, as a percent of performance?',
                min: 0, max: 100, low: 40, high: 57, unit: '%', claimId: 'prompting-109',
                reveal: 'The gap stayed at 40 to 57 percent of performance after the training.',
            },
            {
                question: 'How far did wording move the accuracy of proprietary multimodal models?',
                min: 0, max: 50, low: 15, high: 15, unit: '%', claimId: 'prompting-110',
                reveal: 'Up to 15 percent, and the proprietary models moved more than the open ones.',
            },
        ],
    },
    game: {
        heading: 'Paraphrase roulette',
        question: 'Which wording scored higher?',
        unit: '%',
        illustrative: true,
        claimId: 'prompting-108',
        rounds: [
            {
                task: 'Label 200 product reviews',
                options: [
                    { text: 'Classify the sentiment of this review as positive or negative.', value: 61 },
                    { text: 'Is this review positive or negative?', value: 78 },
                ],
            },
            {
                task: 'Summarize 200 news articles',
                options: [
                    { text: 'Summarize the text below in one sentence.', value: 82 },
                    { text: 'Write a one-sentence summary of the following text.', value: 54 },
                ],
            },
            {
                task: 'Solve 200 word problems',
                options: [
                    { text: 'Solve the problem. Give only the final number.', value: 47 },
                    { text: 'What is the answer to this problem? Reply with just the number.', value: 49 },
                ],
            },
        ],
        finding: 'The gap between the best and the worst paraphrase of one request reached 45 points on ChatGPT and six open models in 2024, and the worst paraphrase could not be predicted in advance. A guess is a coin flip. Run your own wordings and look at the spread.',
    },
    applyIntro: 'So what do you do when the wording of a request can move the answer? The five headlines below each restate a graded claim as something to expect, and each opens to its full step. The box after them is our own conclusion from those claims. None of the steps tells you which wording works best on your model, because the research measured other models.',
    apply: [
        {
            text: 'Expect that the gap between the best and the worst paraphrase of one request can reach 45 points and that the worst paraphrase cannot be predicted in advance, as on ChatGPT and six open models in 2024.',
            claimId: 'prompting-108',
            headline: 'Expect a gap of up to 45 points',
        },
        {
            text: 'Expect scaling and instruction tuning to make a model more stable across rephrasings while pockets of variability remain at every difficulty level, as in a 2024 study of the GPT, LLaMA and BLOOM families.',
            claimId: 'prompting-107',
            headline: 'Expect a larger model to be steadier, not stable',
        },
        {
            text: 'Expect a model fine-tuned for prompt robustness to keep a large best-to-worst gap, which stayed at 40 to 57 percent of performance in a 2026 comparison on open models.',
            claimId: 'prompting-109',
            headline: 'Expect robustness training to leave a large gap',
        },
        {
            text: 'Expect a model trained on clinical data to be more brittle to natural variation in instruction phrasing than its general-purpose counterpart, as with Llama 2, Alpaca and Mistral models and their clinical counterparts in 2024.',
            claimId: 'prompting-19',
            headline: 'Expect a clinical model to be more brittle',
        },
        {
            text: 'Expect a proprietary multimodal model to be more sensitive to prompt phrasing than an open one, as in a 2025 study of ten multimodal models where accuracy moved by up to 15 percent.',
            claimId: 'prompting-110',
            headline: 'Expect a proprietary multimodal model to move more',
        },
        { text: 'Before you trust a score for a prompt, run the same request in a few wordings of your own and look at the spread.' },
    ],
    bossFight: {
        notCovered: 'This lesson does not cover what sensitivity does to a benchmark score.',
        seeLessonId: 'what-sensitivity-does-to-a-score',
    },
};

export const whatSensitivityDoesToScore: Lesson = {
    id: 'what-sensitivity-does-to-a-score',
    area: 'prompting',
    title: 'What sensitivity does to a score',
    claimIds: ['prompting-16', 'prompting-71', 'prompting-72', 'prompting-111', 'prompting-114'],
    headings: {
        idea: 'One prompt, one number',
        show: 'Task format sets the pattern',
        why: 'Rankings, changes and scoring',
        evidence: 'How firm this is',
        apply: 'Reading a score with care',
        close: 'Boss fight',
    },
    idea: 'Suppose that a leaderboard puts one model above another, and you pick the winner. That score came from one prompt, written one way and scored one way. What happens to the ranking if someone rewords the prompt and keeps its meaning? This lesson looks at what prompt sensitivity does to a score, and at how the scoring method can understate or overstate that sensitivity. The research runs from a 2023 evaluation of 20 models to nine 2026 models from five families.',
    show: {
        illustrative: false,
        alt: 'On open models in 2024, template changes moved a model most on multiple choice, and paraphrasing moved it most on open-ended generation. Across nine 2026 models, exact match understated measured prompt sensitivity on multiple choice, and token-F1 overstated it on open-ended tasks.',
        graphic: {
            kind: 'table',
            columns: ['Task format', 'Change that moved the model most', 'How heuristic scoring distorted measured sensitivity'],
            rows: [
                ['Multiple choice', 'Template changes, on open models in 2024', 'Exact match understated it, across nine 2026 models'],
                ['Open-ended generation', 'Paraphrasing, on open models in 2024', 'Token-F1 overstated it, across nine 2026 models'],
            ],
        },
    },
    why: [
        'Start with the score itself. In work from 2023 to 2026, a single-prompt benchmark score was not a reliable measure of a model: different instruction templates led to very different absolute and relative performance. Our review grades this strong, on three sources that include 6.5 million instances across 20 models and 39 tasks in 2023. A 2025 method-of-moments evaluation also found substantial sensitivity in GPT-4o and Claude 3.7 Sonnet.',
        'How far can a ranking move? In a 2026 study on GPT-5, Claude Opus 4.5, Llama 3.1, Llama 3.3 and Qwen3, semantics-preserving perturbations changed the relative ranking of models in 63 percent of cases. In that study, they also accounted for up to half of the performance variance of a given model, and degradation reached 12 percent. The study ran one evaluation pipeline across those open-weight and commercial models.',
        'Which kind of change moves a model most? In the 2024 sensitivity index study on open models, the answer depended on the task. Template changes moved the model most on multiple choice. Paraphrasing moved it most on open-ended generation.',
        'Now look at the scoring. Across nine 2026 models from five families and 43,200 prompt-response-judge triples, heuristic scoring distorted measured prompt sensitivity in a direction set by the task format. In that work, token-F1 overstated the sensitivity on open-ended tasks, and exact match understated it on multiple choice. Task format predicted the direction more strongly than model family or scale.',
        'Exact match can fail in a second way. On five compact 2025 models, a content-preserving rewording of a closed-form prompt often pushed the model out of the requested answer format, so exact-match scoring silently failed. Across 900 prompts, about 78 percent of variant responses drifted out of the answer space. In that work, task structure predicted the drift more than the model did.',
    ],
    truthCheck: [
        {
            statement: 'A benchmark score from one prompt is a reliable measure of a model.',
            verdict: 'False',
        },
        { statement: 'A rewording that keeps the meaning can change how models rank.', verdict: 'True' },
        { statement: 'Paraphrasing moves a model most on every kind of task.', verdict: 'False' },
        { statement: 'Exact match overstates prompt sensitivity on multiple choice.', verdict: 'False' },
        {
            statement: 'A reworded closed-form prompt can push answers out of the requested format.',
            verdict: 'True',
        },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-72', label: 'Single-prompt benchmark scores' },
        { claimId: 'prompting-16', label: 'Perturbations and model rankings' },
        { claimId: 'prompting-114', label: 'Template changes against paraphrasing' },
        { claimId: 'prompting-71', label: 'Heuristic scoring and measured sensitivity' },
        { claimId: 'prompting-111', label: 'Rewording and the answer format' },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'A leaderboard ranks model A above model B on one benchmark prompt. You must pick one for your product. What do you do?',
        options: [
            {
                text: 'Pick model A. The leaderboard settles it.',
                claimId: 'prompting-72',
                feedback: 'Different instruction templates lead to very different absolute and relative performance, so one prompt is not a reliable measure.',
            },
            {
                text: 'Pick model A, because a reworded prompt keeps the same ranking.',
                claimId: 'prompting-16',
                feedback: 'Meaning-preserving changes reordered the models in 63 percent of cases in a 2026 study.',
            },
            {
                text: 'Rescore the benchmark with exact match, which measures sensitivity fairly.',
                claimId: 'prompting-71',
                feedback: 'Exact match understated measured sensitivity on multiple choice, and token-F1 overstated it on open-ended tasks.',
            },
            {
                text: 'Run both models on several wordings of your own prompt and compare the rankings.',
                feedback: 'Several wordings show whether the ranking holds on your task.',
            },
        ],
    },
    detective: {
        heading: 'Detective case',
        case: 'You reworded a multiple-choice eval prompt, and the exact-match score fell from 74 to 31 percent. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The model log', text: 'The model version is pinned, and it did not change.' },
            { label: 'The test set', text: 'The 300 questions are the same files as before the rewording.' },
            {
                label: 'A read of the failures',
                text: 'A person read 50 failed responses, and most named the right option inside a full sentence.',
            },
            {
                label: 'The answer-format study',
                claimId: 'prompting-111',
                text: 'A content-preserving rewording of a closed-form prompt often pushes the model out of the requested answer format.',
            },
            {
                label: 'The scoring study',
                claimId: 'prompting-71',
                text: 'Exact match understates measured prompt sensitivity on multiple choice.',
            },
        ],
        suspects: [
            'A new model version',
            'Changed test data',
            'The model got worse at the task',
            'Answers left the requested format',
        ],
        culprit: 3,
        solution: 'The answers left the requested format. The model and the data did not change, the failed answers were right, and exact-match scoring silently failed on them.',
    },
    applyIntro: 'So what do you do with a score that came from one prompt? The five headlines below each restate a graded claim, and each opens to its full step. The box after them is our own conclusion from those claims. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        {
            text: 'Do not expect a single-prompt benchmark score to be a reliable measure of a model, since different instruction templates led to very different absolute and relative performance in work from 2023 to 2026.',
            claimId: 'prompting-72',
            headline: 'Do not trust a single-prompt score',
        },
        {
            text: 'Expect a semantics-preserving perturbation to change the relative ranking of models, as it did in 63 percent of cases in a 2026 study on GPT-5, Claude Opus 4.5, Llama and Qwen3 models.',
            claimId: 'prompting-16',
            headline: 'Expect rewording to reorder models in 63 percent of cases',
        },
        {
            text: 'Expect template changes to move a model most on multiple choice and paraphrasing to move it most on open-ended generation, as on open models in 2024.',
            claimId: 'prompting-114',
            headline: 'Expect the task to set which change matters',
        },
        {
            text: 'Expect exact match to understate measured prompt sensitivity on multiple choice and token-F1 to overstate it on open-ended tasks, as across nine 2026 models.',
            claimId: 'prompting-71',
            headline: 'Expect the scoring method to distort sensitivity',
        },
        {
            text: 'Expect a content-preserving rewording of a closed-form prompt to often push the model out of the requested answer format, so that exact-match scoring silently fails, as for about 78 percent of variant responses on five compact 2025 models.',
            claimId: 'prompting-111',
            headline: 'Expect a rewording to often break exact match',
        },
        { text: 'Before you choose between two models on a score, run both on several wordings of your own prompt and compare the rankings.' },
    ],
    bossFight: {
        notCovered: 'This lesson does not cover how to make a prompt less fragile.',
        seeLessonId: 'making-a-prompt-less-fragile',
    },
};

export const makingPromptLessFragile: Lesson = {
    id: 'making-a-prompt-less-fragile',
    area: 'prompting',
    title: 'Making a prompt less fragile',
    claimIds: ['prompting-113', 'prompting-115', 'prompting-153'],
    headings: {
        idea: 'From measuring to mending',
        show: 'Two ways to treat an option bias',
        why: 'Three methods that use many forms',
        evidence: 'How firm this is',
        apply: 'Spreading the prompt out',
        close: 'Boss fight',
    },
    idea: 'A change to the format or the wording of a prompt can move a model, and with it a score. So what can you do about it? This lesson looks at three methods from the findings: mix the formatting styles of the few-shot examples, sample answers across paraphrases, and average over a full set of prompt variants. The research measured several open models, black-box models, and GPT-3, GPT-4 and Llama 3.1, all in 2025.',
    show: {
        illustrative: false,
        alt: 'In five full-factorial experiments on GPT-3, GPT-4 and Llama 3.1 in 2025, the order and the labels of options biased the answer. Telling the model that the order was randomized did not help. Averaging over a full set of prompt variants removed the bias.',
        graphic: {
            kind: 'flow',
            nodes: [
                { id: 'bias', label: 'The order and the labels of options bias the answer (GPT-3, GPT-4 and Llama 3.1, 2025)' },
                { id: 'tell', label: 'Tell the model that the order was randomized' },
                { id: 'avg', label: 'Average over a full set of prompt variants' },
                { id: 'tellres', label: 'Did not help' },
                { id: 'avgres', label: 'Removed the bias' },
            ],
            edges: [
                { from: 'bias', to: 'tell' },
                { from: 'bias', to: 'avg' },
                { from: 'tell', to: 'tellres' },
                { from: 'avg', to: 'avgres' },
            ],
            highlight: 'avg',
        },
    },
    why: [
        'Start with a prompt that lists options for the model to choose from. In five full-factorial experiments on GPT-3, GPT-4 and Llama 3.1 in 2025, the order and the labels of the options biased the answer. In those experiments, GPT-4 was not uniformly less biased than GPT-3.',
        'What fixes it? One idea is to tell the model that the order was randomized. In those 2025 experiments, that did not help. In the same experiments, averaging over a full set of prompt variants did remove the bias, and the flow above shows both routes.',
        'The second method works on the few-shot examples. The lesson on format showed how far a change of format alone can move a model. On several open models in 2025, mixing several formatting styles across the few-shot examples reduced sensitivity to the format of the prompt. It reduced style-induced brittleness and did not remove it.',
        'The third method changes what you collect. In one 2025 study on black-box models, sampling answers across paraphrases of the prompt improved the calibration of a model\'s uncertainty without lowering accuracy. That study treats prompt sensitivity as a source of uncertainty instead of noise. Calibration here means how well the uncertainty that a model shows matches how often it is right.',
        'Notice what the three methods share. None of them looks for one best prompt. Each one spreads the work over several forms: several formatting styles, several paraphrases, or a full set of variants. The findings report different results, though: less sensitivity to format, better calibration of uncertainty, and a removed bias.',
    ],
    truthCheck: [
        {
            statement: 'The order and the labels of options in a prompt can bias the answer.',
            verdict: 'True',
        },
        { statement: 'Telling the model that the order was randomized removes that bias.', verdict: 'False' },
        {
            statement: 'Mixing formatting styles across few-shot examples removes format sensitivity.',
            verdict: 'False',
        },
        {
            statement: 'Sampling answers across paraphrases improved calibration but lowered accuracy.',
            verdict: 'False',
        },
        {
            statement: 'Each of the three methods spreads the work over several forms of the prompt.',
            verdict: 'True',
        },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-153', label: 'Option order and label bias' },
        { claimId: 'prompting-113', label: 'Mixed formatting styles in examples' },
        { claimId: 'prompting-115', label: 'Sampling across paraphrases' },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your multiple-choice prompt picks the first option far more often than the answer key does. Which fix do you ship?',
        options: [
            {
                text: 'Add a line that says the order of the options was randomized.',
                claimId: 'prompting-153',
                feedback: 'In 2025 experiments on GPT-3, GPT-4 and Llama 3.1, that note did not help.',
            },
            {
                text: 'Mix formatting styles in the few-shot examples, which removes all brittleness.',
                claimId: 'prompting-113',
                feedback: 'Mixed styles reduced sensitivity to format on several open models, but did not remove it.',
            },
            {
                text: 'Ask once per question and trust the confidence that the model reports.',
                claimId: 'prompting-115',
                feedback: 'Sampling answers across paraphrases improved the calibration of a model\'s uncertainty in a 2025 study.',
            },
            {
                text: 'Average the answers over a full set of option orders, and keep that set in a file.',
                feedback: 'Averaging over a full set of variants removed the bias in the 2025 experiments, and the file keeps later runs on the same set.',
            },
        ],
    },
    detective: {
        heading: 'Detective case',
        case: 'Your model-based grader marks option B correct far more often than the answer key does. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The answer key', text: 'A person checked the key, and it is right.' },
            { label: 'The model log', text: 'The model version did not change during the run.' },
            { label: 'Three runs', text: 'The skew toward B held across three separate runs.' },
            {
                label: 'The option study',
                claimId: 'prompting-153',
                text: 'The order and the labels of options in a prompt bias the answer.',
            },
        ],
        suspects: [
            'A wrong answer key',
            'A model update mid-run',
            'Random noise that averages out',
            'The order and labels of the options',
        ],
        culprit: 3,
        solution: 'The order and the labels of the options. The key and the model did not change, the skew held across runs, and option order and labels bias the answer.',
    },
    applyIntro: 'So how do you make a prompt less fragile? The four headlines below each restate a graded claim, and each opens to its full step. The box after them is our own conclusion from those claims. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        {
            text: 'If a prompt lists options, average over a full set of prompt variants, which removed the order and label bias on GPT-3, GPT-4 and Llama 3.1 in 2025.',
            claimId: 'prompting-153',
            headline: 'Average over a full set of variants',
        },
        {
            text: 'Do not expect a note that the order was randomized to remove that bias, since it did not help in those 2025 experiments.',
            claimId: 'prompting-153',
            headline: 'Do not rely on a randomized-order note',
        },
        {
            text: 'Mix several formatting styles across your few-shot examples, and expect this to reduce sensitivity to format but not remove it, as on several open models in 2025.',
            claimId: 'prompting-113',
            headline: 'Mix formatting styles in your examples',
        },
        {
            text: 'Where you need a calibrated uncertainty, sample answers across paraphrases of the prompt, which improved calibration without lowering accuracy in one 2025 study on black-box models.',
            claimId: 'prompting-115',
            headline: 'Sample across paraphrases for calibration',
        },
        { text: 'Keep the variants that you average or sample over in a file, so that a later run uses the same set.' },
    ],
    bossFight: {
        notCovered: 'This lesson does not cover which wording or structure raises a score.',
        seeLessonId: 'wording-and-structure-that-help',
    },
};

export const wordingStructureThatHelp: Lesson = {
    id: 'wording-and-structure-that-help',
    area: 'prompting',
    title: 'Wording and structure that help',
    claimIds: ['prompting-112', 'prompting-156', 'prompting-171', 'prompting-172', 'prompting-173'],
    headings: {
        idea: 'The other side of sensitivity',
        show: 'What each change did',
        why: 'Wording, structure and constraints',
        evidence: 'How firm this is',
        apply: 'Changing a prompt on purpose',
        close: 'Boss fight',
    },
    idea: 'A change of format or wording can move a model, and a few methods make a prompt less fragile. This lesson asks the other question: can a change of wording or structure help? Which changes raised a result, on which models, and which changes hurt? The research measured models from 2024 to 2026, including Mixtral 8x7B, GPT-4o, GPT-4.1 and o3-mini.',
    show: {
        illustrative: false,
        alt: 'Changing the vocabulary gave a 6.7 percent median gain on Mixtral 8x7B and 5.5 percent on LLaMA 3 8B in 2024. Well-structured legal text raised GPT-4.1 by about 20 points in 2025, while GPT-4o barely moved. In 2026, reformatting a coding task as JSON made GPT-4o\'s code a little more efficient and stable, and letting a model rewrite the prompt made results worse. On five OpenAI models in 2026, format, persona and urgency constraints that are harmless alone can combine to cut pass rates 3 to 12 points beyond what each predicts.',
        graphic: {
            kind: 'table',
            columns: ['Change to the prompt', 'Result', 'Models and year'],
            rows: [
                ['Changing the vocabulary', 'A 6.7 percent median gain on Mixtral 8x7B, and 5.5 percent on LLaMA 3 8B', 'Five models, 2024'],
                ['Well-structured legal text', 'Raised GPT-4.1 by about 20 points, while GPT-4o barely moved', 'GPT-4o and GPT-4.1 on contract question answering, 2025'],
                ['Reformatting a coding task as JSON', 'GPT-4o\'s code was a little more efficient and stable', 'GPT-4o on HumanEval variants, 2026'],
                ['Letting a model rewrite the prompt', 'Results got worse', 'GPT-4o on HumanEval variants, 2026'],
                ['Format, persona and urgency constraints together', 'Can cut pass rates 3 to 12 points beyond what each predicts. The GPT-4o family showed it, and the GPT-4.1 family resisted it', 'Five OpenAI models, 2026'],
            ],
        },
    },
    why: [
        'Start with wording. A 2024 study of five models across 120 tasks found that rewording a prompt in specific ways can raise task performance. Changing the vocabulary gave a 6.7 percent median gain on Mixtral 8x7B, and LLaMA 3 8B gained 5.5 percent. The study controlled prompt length and proximity to training data.',
        'Can you tell in advance how well a wording will do? In 2026, on 9,000 controlled prompt variants and five open models, measurable linguistic features of a prompt predicted how well it would perform before it was run. The study explained about 40 percent of the variance in performance. In that work, lexical variety did not predict performance. The finding does not name the features, so this lesson does not either.',
        'Now look at structure. In a 2025 study of contract question answering, how well the input was structured mattered more to some models than others. Well-structured legal text raised GPT-4.1 by about 20 points, while GPT-4o barely moved. Markdown input with a structure notice in the system prompt scored best on GPT-4.1.',
        'What about a coding task? On five variants of HumanEval in 2026, over 8,200 executions, reformatting a coding task as JSON made GPT-4o\'s code a little more efficient and stable. In the same study, letting a model rewrite the prompt made results worse. The finding says "a little", and this lesson keeps that word.',
        'Can constraints that each look harmless add up to harm? In 22,140 evaluations on five OpenAI models in 2026, format, persona and urgency constraints that are harmless alone can combine to cut code-generation pass rates 3 to 12 points beyond what each predicts. The GPT-4o family showed the effect, and the GPT-4.1 family resisted it. In that study, o3-mini sometimes gained from structured output.',
    ],
    truthCheck: [
        {
            statement: 'Changing the vocabulary of a prompt raised task performance on Mixtral 8x7B.',
            verdict: 'True',
        },
        { statement: 'A prompt with more lexical variety tends to perform better.', verdict: 'False' },
        { statement: 'Well-structured input helps every model by about the same amount.', verdict: 'False' },
        { statement: 'Reformatting a coding task as JSON helped GPT-4o\'s code a little.', verdict: 'True' },
        { statement: 'Combined constraints cut pass rates on every OpenAI model tested.', verdict: 'False' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-112', label: 'Vocabulary changes on five models' },
        { claimId: 'prompting-156', label: 'Linguistic features predict performance' },
        { claimId: 'prompting-171', label: 'Structured legal text on GPT-4.1' },
        { claimId: 'prompting-172', label: 'JSON coding tasks on GPT-4o' },
        { claimId: 'prompting-173', label: 'Format, persona and urgency together' },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your code-generation prompt works. A teammate adds a format rule, a persona and an urgent tone, and tested each one alone. What do you do?',
        options: [
            {
                text: 'Ship all three. Each one passed its own test.',
                claimId: 'prompting-173',
                feedback: 'Constraints that are harmless alone can combine to cut pass rates 3 to 12 points beyond what each predicts.',
            },
            {
                text: 'Let the model rewrite the prompt to merge the three.',
                claimId: 'prompting-172',
                feedback: 'Letting a model rewrite the prompt made results worse on GPT-4o in 2026.',
            },
            {
                text: 'Keep the change, because structure helps every model the same.',
                claimId: 'prompting-171',
                feedback: 'Well-structured legal text raised GPT-4.1 by about 20 points, while GPT-4o barely moved.',
            },
            {
                text: 'Test the three constraints together with the ones already there before you ship.',
                feedback: 'Only a test of the constraints together can show how they combine.',
            },
        ],
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'By how many points did well-structured legal text raise GPT-4.1?',
                min: 0,
                max: 50,
                low: 20,
                high: 20,
                unit: ' points',
                claimId: 'prompting-171',
                reveal: 'About 20 points, while GPT-4o barely moved.',
            },
            {
                question: 'How far beyond what each predicts can harmless constraints together cut a pass rate?',
                min: 0,
                max: 30,
                low: 3,
                high: 12,
                unit: ' points',
                claimId: 'prompting-173',
                reveal: '3 to 12 points, on five OpenAI models in 2026.',
            },
        ],
    },
    applyIntro: 'So which changes do you try, and which do you watch? The six headlines below each restate a graded claim, and each opens to its full step. The box after them is our own conclusion from those claims. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        {
            text: 'Try changing the vocabulary of a prompt, which can raise task performance and gave a 6.7 percent median gain on Mixtral 8x7B in a 2024 study.',
            claimId: 'prompting-112',
            headline: 'Try a change of vocabulary',
        },
        {
            text: 'Expect measurable linguistic features of a prompt, and not its lexical variety, to predict how well it will perform before it is run, as on five open models in 2026.',
            claimId: 'prompting-156',
            headline: 'Expect linguistic features, not variety, to predict',
        },
        {
            text: 'Expect well-structured input to matter more to some models than others, as it raised GPT-4.1 by about 20 points on contract question answering in 2025 while GPT-4o barely moved.',
            claimId: 'prompting-171',
            headline: 'Expect structure to matter more to some models',
        },
        {
            text: 'For a coding task on GPT-4o, try a JSON format, which made its code a little more efficient and stable in a 2026 study.',
            claimId: 'prompting-172',
            headline: 'Try JSON for a GPT-4o coding task',
        },
        {
            text: 'Do not expect a prompt that a model rewrote to do better, since letting a model rewrite the prompt made results worse in that 2026 study.',
            claimId: 'prompting-172',
            headline: 'Do not expect a model rewrite to help',
        },
        {
            text: 'Expect that format, persona and urgency constraints that are harmless alone can combine to cut code-generation pass rates 3 to 12 points beyond what each predicts, as on five OpenAI models in 2026.',
            claimId: 'prompting-173',
            headline: 'Harmless constraints can combine to cut pass rates',
        },
        { text: 'When you add a constraint to a working prompt, test it together with the constraints already there, not alone.' },
    ],
    bossFight: {
        notCovered: 'This lesson does not cover few-shot examples.',
        seeLessonId: 'choosing-few-shot-examples',
    },
};

export const choosingFewShotExamples: Lesson = {
    id: 'choosing-few-shot-examples',
    area: 'prompting',
    title: 'Choosing few-shot examples',
    claimIds: ['prompting-93', 'prompting-94', 'prompting-95', 'prompting-98', 'prompting-146'],
    headings: {
        idea: 'Which examples, in which order',
        show: 'What each choice changed',
        why: 'Choice, order and model size',
        evidence: 'How firm this is',
        apply: 'Picking your examples',
        close: 'Boss fight',
    },
    idea: 'You have a prompt that works, and you want to add a few examples of the task. Which ones do you pick, and in what order do they go? Does the choice matter at all, or is one example as good as another? This lesson opens the lessons on instructions and examples, and it looks at what the research found about the choice and the order of few-shot examples. The research measured models from GPT-2 in 2021 to several models in 2025, so each finding carries its year.',
    show: {
        illustrative: false,
        alt: 'On 2023 open models, the most and least helpful examples differed by up to 16.3 points. In work from 2023 and 2024, examples similar to the test input beat random ones. From 2021 to 2025, reordering the same examples moved accuracy from near chance to near state of the art on some tasks. In 2022, a learned selection policy gave 5.8 percent on GPT-2 and less on larger GPT-3 models. In a 2023 study of code tasks, the choice, order and number of examples all changed results a great deal.',
        graphic: {
            kind: 'table',
            columns: ['What you choose', 'What was found', 'Models and year'],
            rows: [
                ['Which examples go in', 'The most and least helpful examples differed by up to 16.3 points', 'Open models on SuperGLUE tasks, 2023'],
                ['Similar or random examples', 'Examples similar to the test input beat examples chosen at random', 'GPT, OPT and instruction-tuned models, 2023, and a 2024 study'],
                ['The order of the same examples', 'Moved accuracy from near chance to near state of the art on some tasks', 'GPT-2 and GPT-3, open models and several models, 2021 to 2025'],
                ['A learned selection policy', 'Gave 5.8 percent on GPT-2 and less on larger GPT-3 models', 'GPT-2 and GPT-3, 2022'],
                ['Examples for code tasks', 'The choice, order and number all changed results a great deal', 'A 2023 study that does not name its models'],
            ],
        },
    },
    why: [
        'Start with which examples go in. In a 2023 study of open models on SuperGLUE tasks, which examples went into a few-shot prompt mattered a great deal. The most helpful and the least helpful examples differed by up to 16.3 points. The same study quantified a recency bias, where the last example weighs most.',
        'So how do you choose them? Choosing few-shot examples that are similar to the test input beat choosing them at random, and our review grades this strong. The finding rests on GPT and OPT models across 24 tasks in 2023, and on BM25 retrieval of examples that beat random choice on instruction-tuned models in 2023. A 2024 study found that the best choice depends on the data and the model.',
        'Now the order. In four independent lines of work from 2021 to 2025, few-shot accuracy depended on the order of the examples. On some tasks, reordering the same examples moved accuracy from near chance to near state of the art. The work covers GPT-2 and GPT-3 in 2021, open models in 2024, and several models in 2025, where choosing the order gained 6 to 10.5 points. In that work, causal decoder models were more order-sensitive than prefix models.',
        'Does a careful choice pay off on every model? In 2022, the gain from carefully selected examples shrank as the models grew. A learned selection policy gave 5.8 percent on GPT-2 and less on larger GPT-3 models. That work predates instruction tuning, so our review takes the direction as the finding and not the size.',
        'What about code? In a 2023 study of code summarization, bug fixing and program synthesis, the choice, the order and the number of examples all changed results a great deal. Well-built examples beat simple ones by 9.9 percent BLEU-4 or more. The finding does not name the models, because the abstract of the study does not, so this lesson gives the year.',
    ],
    truthCheck: [
        { statement: 'Which examples go into a few-shot prompt barely changes the score.', verdict: 'False' },
        { statement: 'Examples similar to the test input beat examples chosen at random.', verdict: 'True' },
        {
            statement: 'Reordering the same examples can move accuracy from near chance to near state of the art.',
            verdict: 'True',
        },
        {
            statement: 'The gain from a careful choice of examples grows with the size of the model.',
            verdict: 'False',
        },
        {
            statement: 'For code tasks, the choice of examples matters, but their order does not.',
            verdict: 'Partly',
        },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-95', label: 'Most against least helpful examples' },
        { claimId: 'prompting-94', label: 'Similar against random examples' },
        { claimId: 'prompting-93', label: 'The order of the examples' },
        { claimId: 'prompting-98', label: 'Selection gains and model size' },
        { claimId: 'prompting-146', label: 'Examples for code tasks' },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'You must add five examples to a classification prompt for a large model. Which plan do you ship?',
        options: [
            {
                text: 'Pick five examples at random. Any five will do.',
                claimId: 'prompting-94',
                feedback: 'Examples similar to the test input beat examples chosen at random.',
            },
            {
                text: 'Pick five similar examples, in any order. The order does not matter.',
                claimId: 'prompting-93',
                feedback: 'Reordering the same examples moved accuracy from near chance to near state of the art on some tasks.',
            },
            {
                text: 'Train a selection policy, which gains most on a large model.',
                claimId: 'prompting-98',
                feedback: 'The gain from careful selection shrank as models grew, from GPT-2 to larger GPT-3 models.',
            },
            {
                text: 'Keep the examples and their order in the prompt file, so that a change to either shows up in review.',
                feedback: 'Both the choice and the order moved accuracy, so a change to either one deserves a review.',
            },
        ],
    },
    detective: {
        heading: 'Detective case',
        case: 'You reordered the five examples of a classification prompt so that they read better, and accuracy fell from 82 to 51 percent. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The model log', text: 'The model version is pinned, and it did not change.' },
            { label: 'The test set', text: 'The 400 test inputs are the same files as before.' },
            {
                label: 'The prompt diff',
                text: 'The five examples are the same five, word for word. Only their order changed.',
            },
            {
                label: 'The order study',
                claimId: 'prompting-93',
                text: 'Reordering the same examples moved accuracy from near chance to near state of the art on some tasks.',
            },
            { label: 'The recency study', claimId: 'prompting-95', text: 'The last example weighs most.' },
        ],
        suspects: ['A new model version', 'Changed test data', 'New, worse examples', 'The order of the examples'],
        culprit: 3,
        solution: 'The order of the examples. The model, the data and the examples did not change, and the order alone can move accuracy a long way.',
    },
    applyIntro: 'So how do you pick and order your examples? The six headlines below each restate a graded claim, and each opens to its full step. The box after them is our own conclusion from those claims. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        {
            text: 'Choose few-shot examples that are similar to the test input rather than at random, which won on GPT, OPT and instruction-tuned models in 2023.',
            claimId: 'prompting-94',
            headline: 'Choose examples similar to the input',
        },
        {
            text: 'Expect the choice of examples to matter a great deal, as the most and least helpful differed by up to 16.3 points on 2023 open models.',
            claimId: 'prompting-95',
            headline: 'Expect the choice to matter a great deal',
        },
        {
            text: 'Expect the last example to weigh most, as a recency bias did in that 2023 study.',
            claimId: 'prompting-95',
            headline: 'Expect the last example to weigh most',
        },
        {
            text: 'Choose the order of your examples with care, since choosing the order gained 6 to 10.5 points on several models in 2025.',
            claimId: 'prompting-93',
            headline: 'Choose the order with care',
        },
        {
            text: 'Expect a smaller gain from careful selection on a larger model, as the gain shrank from GPT-2 to larger GPT-3 models in 2022.',
            claimId: 'prompting-98',
            headline: 'Expect a smaller selection gain on larger models',
        },
        {
            text: 'For a code task, expect the choice, order and number of examples to change results a great deal, as in a 2023 study of code summarization, bug fixing and program synthesis.',
            claimId: 'prompting-146',
            headline: 'Expect code tasks to be sensitive too',
        },
        { text: 'Keep your examples and their order in the prompt file, so that a change to either one shows up in review.' },
    ],
    bossFight: {
        notCovered: 'This lesson does not cover what the examples teach a model.',
        seeLessonId: 'what-examples-teach',
    },
};

export const whatExamplesTeach: Lesson = {
    id: 'what-examples-teach',
    area: 'prompting',
    title: 'What examples teach',
    claimIds: ['prompting-17', 'prompting-142', 'prompting-143', 'prompting-150'],
    headings: {
        idea: 'What is an example for?',
        show: 'Two things an example can do',
        why: 'Labels, tasks and mappings',
        evidence: 'How firm this is',
        apply: 'Writing examples with this in mind',
        close: 'Boss fight',
    },
    idea: 'A few-shot prompt raises two questions: which examples to choose, and what a model takes from them. This lesson asks the second one. Does a model learn the answer from each labeled pair, or does it work out which task you mean? The research measured GPT-3 in 2021, 12 models including GPT-3 in 2022, the GPT-3, LLaMA and OPT families in 2023, and Llama 2, Llama 3, Mistral and OLMo models in 2024.',
    show: {
        illustrative: false,
        alt: 'On the GPT-3, LLaMA and OPT families in 2023, few-shot examples worked in two ways. Recognizing the task did not improve with more examples or model size. Learning a new mapping did improve.',
        graphic: {
            kind: 'flow',
            nodes: [
                { id: 'ex', label: 'Few-shot examples in the prompt (GPT-3, LLaMA and OPT families, 2023)' },
                { id: 'rec', label: 'Recognizing the task' },
                { id: 'learn', label: 'Learning a new mapping' },
                { id: 'recres', label: 'Did not improve with more examples or model size' },
                { id: 'learnres', label: 'Did improve' },
            ],
            edges: [
                { from: 'ex', to: 'rec' },
                { from: 'ex', to: 'learn' },
                { from: 'rec', to: 'recres' },
                { from: 'learn', to: 'learnres' },
            ],
            highlight: 'rec',
        },
    },
    why: [
        'Start with the labels. In 2022, on 12 models including GPT-3, on classification and multiple choice, the correctness of the labels in few-shot examples mattered little. Random labels barely hurt. The label space, the input distribution and the format drove the gain.',
        'So what is an example doing? A 2023 study of the GPT-3, LLaMA and OPT families on classification datasets found that few-shot examples work in two ways. Recognizing the task did not improve with more examples or with model size. Learning a new mapping did. The flow above shows the two routes.',
        'Can you skip the examples altogether? On GPT-3 in 2021, a well-written zero-shot prompt can beat a few-shot prompt. The finding gives the reason: the examples located a known task more than they taught a new one. Our review notes that the later 2023 work measured those two effects separately.',
        'Does that mean you can drop the examples? A 2024 study measured Llama 2, Llama 3, Mistral and OLMo models with a log-likelihood sensitivity index. Adding even one few-shot exemplar almost always reduced prompt sensitivity substantially, though it did not remove it. The GPT-3 result from 2021 measured accuracy and this result measured prompt sensitivity, and no finding tests the two against each other. This lesson states both and does not pick one.',
    ],
    truthCheck: [
        { statement: 'Few-shot examples with random labels barely hurt the result.', verdict: 'True' },
        { statement: 'More examples help a model recognize which task you mean.', verdict: 'False' },
        { statement: 'A well-written zero-shot prompt can beat a few-shot prompt.', verdict: 'True' },
        { statement: 'Adding one example removes a model\'s sensitivity to the prompt.', verdict: 'False' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-142', label: 'Random labels in examples' },
        { claimId: 'prompting-143', label: 'Task recognition against new mappings' },
        { claimId: 'prompting-150', label: 'Zero-shot against few-shot on GPT-3' },
        { claimId: 'prompting-17', label: 'One exemplar and prompt sensitivity' },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your few-shot classifier has ten examples, and a reviewer found that two of their labels are wrong. What do you do?',
        options: [
            {
                text: 'Rewrite all ten examples, because label errors wreck the gain.',
                claimId: 'prompting-142',
                feedback: 'Random labels barely hurt, while the label space, the input distribution and the format drove the gain.',
            },
            {
                text: 'Add 40 more examples, so that the model recognizes the task better.',
                claimId: 'prompting-143',
                feedback: 'Recognizing the task did not improve with more examples or with model size.',
            },
            {
                text: 'Drop all the examples, since they only add noise.',
                claimId: 'prompting-17',
                feedback: 'Even one exemplar almost always reduced prompt sensitivity substantially.',
            },
            {
                text: 'Fix the two labels, and measure the score and its spread across rewordings, with and without the examples.',
                feedback: 'The examples can move both the score and how much it moves, so measure both.',
            },
        ],
    },
    detective: {
        heading: 'Detective case',
        case: 'You corrected every wrong label in your few-shot examples, and the score barely moved. Your teammate expected a large gain. Find the reason.',
        illustrative: true,
        clues: [
            { label: 'The test set', text: 'The test inputs are the same files as before the fix.' },
            {
                label: 'The grader',
                text: 'The grader is an exact-match script, so it scores one answer the same way each time.',
            },
            {
                label: 'An earlier change',
                text: 'Last month, a change to the input format of the same examples moved the score a lot.',
            },
            {
                label: 'The label study',
                claimId: 'prompting-142',
                text: 'Random labels barely hurt, while the label space, the input distribution and the format drove the gain.',
            },
        ],
        suspects: [
            'Changed test data',
            'A noisy grader',
            'The model ignores the examples',
            'Label correctness matters little',
        ],
        culprit: 3,
        solution: 'Label correctness matters little. The data and the grader did not change, the model did react to the format of the examples, and correct labels were not what drove the gain.',
    },
    applyIntro: 'So how do you write examples with this in mind? The four headlines below each restate a graded claim, and each opens to its full step. The box after them is our own conclusion from those claims. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        {
            text: 'Expect the label space, the input distribution and the format of your examples to drive the gain more than the correctness of each label, as on 12 models including GPT-3 in 2022.',
            claimId: 'prompting-142',
            headline: 'Expect format and inputs to matter more than label correctness',
        },
        {
            text: 'Expect more examples or a larger model to help a model learn a new mapping but not recognize a task, as in the GPT-3, LLaMA and OPT families in 2023.',
            claimId: 'prompting-143',
            headline: 'Expect more examples to help mappings, not recognition',
        },
        {
            text: 'Try a well-written zero-shot prompt as well, since one can beat a few-shot prompt, as on GPT-3 in 2021.',
            claimId: 'prompting-150',
            headline: 'Try a well-written zero-shot prompt too',
        },
        {
            text: 'Expect adding even one few-shot exemplar to almost always reduce prompt sensitivity substantially but not remove it, as on Llama 2, Llama 3, Mistral and OLMo models in 2024.',
            claimId: 'prompting-17',
            headline: 'Expect one example to reduce sensitivity',
        },
        { text: 'If you compare a zero-shot prompt with a few-shot one, measure both the score and how much the score moves across rewordings.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover how many examples to use.', seeLessonId: 'how-many-examples' },
};

export const howManyExamples: Lesson = {
    id: 'how-many-examples',
    area: 'prompting',
    title: 'How many examples',
    claimIds: ['prompting-96', 'prompting-97', 'prompting-141', 'prompting-144', 'prompting-145', 'prompting-157', 'prompting-125'],
    headings: {
        idea: 'One, five or five thousand',
        show: 'What more examples did',
        why: 'Few, many and very many',
        evidence: 'How firm this is',
        apply: 'Setting the count',
        close: 'Boss fight',
    },
    idea: 'How many examples go in a few-shot prompt? Is it one, three, ten, or the thousands that a long context window now holds? Is there a number that works for every task? This lesson looks at what studies found when they changed the count, from one example to about 2,000 and more. The research measured models from 2023 to 2025, including Gemini-class frontier models, GPT-4o, Gemini 1.5 Pro and Llama 3.2-Vision.',
    show: {
        illustrative: false,
        alt: 'On Gemini-class frontier models in 2024, hundreds or thousands of examples beat a few. On several long-context models in 2024, performance kept rising on tasks with many labels. On 14 multimodal datasets in 2024, GPT-4o and Gemini 1.5 Pro kept improving with up to about 2,000 examples, and Llama 3.2-Vision did not benefit. On 12 long-context models in 2024, classification and summarization gained, and translation and reasoning showed no clear trend. On 2023 models, one correct example can beat a full set. In a 2025 study on open models, whether one example beat none depended on which example.',
        graphic: {
            kind: 'lineup',
            prompt: 'Sort each finding. Did more examples give a gain, or no gain or no clear trend?',
            bins: ['Gained', 'No gain or no clear trend'],
            cards: [
                {
                    label: 'Hundreds or thousands of examples, on Gemini-class frontier models',
                    bin: 0,
                    result: 'Beat a few, with significant gains across tasks, and approached fine-tuning. 2024.',
                },
                {
                    label: 'More examples, on translation and reasoning',
                    bin: 1,
                    result: 'No clear trend, while classification and summarization gained. 12 long-context models, 2024.',
                },
                {
                    label: 'Thousands of examples, on tasks with many labels',
                    bin: 0,
                    result: 'Performance kept rising, and order mattered less. Several long-context models, 2024.',
                },
                {
                    label: 'A full set of correct examples, against one, on chain-of-thought tasks',
                    bin: 1,
                    result: 'One correct example can beat the full set, and more correct examples can lower accuracy. 2023 models.',
                },
                {
                    label: 'Up to about 2,000 examples, on Llama 3.2-Vision',
                    bin: 1,
                    result: 'It did not benefit, while GPT-4o and Gemini 1.5 Pro kept improving. 14 multimodal datasets, 2024.',
                },
            ],
        },
    },
    why: [
        'Start at the small end. In a 2025 Monte Carlo study on open models that varied the number, the order and the choice of examples together, rules of thumb for how many examples to use did not generalize. Whether one example beat none depended on which example it was. On chain-of-thought tasks, a study on 2023 models, published in two versions, found that one correct example can beat a full set of examples. In that study, adding more correct examples can lower accuracy.',
        'Now the large end. With long context windows, hundreds or thousands of examples beat a few on Gemini-class frontier models in 2024. Many-shot prompting gave significant gains across tasks, overrode pretraining biases and approached fine-tuning. The cost rose linearly with the examples, and frontier models benefited to different degrees.',
        'What changes at that scale? On several long-context models in 2024, with thousands of examples, performance kept rising on tasks with many labels. The order of the examples mattered less, and grouping examples with the same label hurt. In that work, retrieval of examples won at short lengths and lost its edge as the examples grew. The lesson on choosing few-shot examples covers the choice and the order of a few.',
        'Does every model and every task gain? In 2024, on 14 multimodal datasets, GPT-4o and Gemini 1.5 Pro kept improving with up to about 2,000 examples, while Llama 3.2-Vision, an open multimodal model, did not benefit. That result covers multimodal datasets only. On 12 long-context models in 2024, whether more examples helped depended on the task. Classification and summarization gained, while translation and reasoning showed no clear trend.',
    ],
    truthCheck: [
        { statement: 'A rule of thumb for the number of examples holds across tasks.', verdict: 'False' },
        {
            statement: 'With a long context, hundreds or thousands of examples can beat a few.',
            verdict: 'True',
        },
        {
            statement: 'With thousands of examples, order matters less and grouping examples by label helps.',
            verdict: 'Partly',
        },
        { statement: 'Every model and every task gains from more examples.', verdict: 'False' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-96', label: 'Rules of thumb for example counts' },
        { claimId: 'prompting-141', label: 'One correct example against a set' },
        { claimId: 'prompting-97', label: 'Many-shot prompting on Gemini-class models' },
        { claimId: 'prompting-144', label: 'Thousands of examples in long context' },
        { claimId: 'prompting-145', label: 'Up to 2,000 multimodal examples' },
        { claimId: 'prompting-157', label: 'The task decides whether more helps' },
    ],
    myth: {
        claimId: 'prompting-125',
        heading: 'The myth of more is better',
        text: 'The belief goes like this: more few-shot examples always give a better result. If three help, ten help more. We searched the research for this belief and found it contradicted. A 2023 study names the belief that example count tracks performance and finds that it does not always hold, and another finds that one correct example beats the full set. A 2024 benchmark of frontier models found that more demonstrations often had little effect.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your prompt has three examples. A teammate says that ten is the right number for every task. What do you do?',
        options: [
            {
                text: 'Use ten. The rule of thumb holds.',
                claimId: 'prompting-96',
                feedback: 'Rules of thumb for the number of examples did not generalize in a 2025 study on open models.',
            },
            {
                text: 'Use as many as fit, since more examples help every task.',
                claimId: 'prompting-157',
                feedback: 'Classification and summarization gained, while translation and reasoning showed no clear trend.',
            },
            {
                text: 'Add more correct examples. Correct ones cannot hurt.',
                claimId: 'prompting-141',
                feedback: 'One correct example can beat a full set, and adding more correct examples can lower accuracy.',
            },
            {
                text: 'Measure your own task at a few counts, such as one, a handful and many.',
                feedback: 'The research found no count that works everywhere, so your own task decides.',
            },
        ],
    },
    applyIntro: 'So how many examples do you use? The six headlines below each restate a graded claim, and each opens to its full step. The box after them is our own conclusion from those claims. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        {
            text: 'Expect a rule of thumb for the number of examples not to generalize, as whether one example beat none depended on which example in a 2025 study on open models.',
            claimId: 'prompting-96',
            headline: 'Do not trust a rule of thumb for the count',
        },
        {
            text: 'Expect that one correct example can beat a full set of examples, and that more correct examples can lower accuracy, as on chain-of-thought tasks with 2023 models.',
            claimId: 'prompting-141',
            headline: 'Know that one example can beat a full set',
        },
        {
            text: 'With a long context window, expect hundreds or thousands of examples to beat a few at a cost that rises linearly, as on Gemini-class frontier models in 2024.',
            claimId: 'prompting-97',
            headline: 'Expect many-shot gains, at a linear cost',
        },
        {
            text: 'With thousands of examples, expect order to matter less and grouping same-label examples to hurt, as on several long-context models in 2024.',
            claimId: 'prompting-144',
            headline: 'Expect order to matter less at thousands',
        },
        {
            text: 'Expect models to differ in whether they keep improving with more examples, as GPT-4o and Gemini 1.5 Pro did up to about 2,000 examples in 2024 and Llama 3.2-Vision did not.',
            claimId: 'prompting-145',
            headline: 'Expect models to differ as examples grow',
        },
        {
            text: 'Expect the task to decide whether more examples help, as classification and summarization gained and translation and reasoning showed no clear trend on 12 long-context models in 2024.',
            claimId: 'prompting-157',
            headline: 'Expect the task to decide',
        },
        { text: 'Measure your own task at a few counts, such as one, a handful and many, before you settle on one.' },
    ],
    bossFight: {
        notCovered: 'This lesson does not cover how many rules a prompt holds.',
        seeLessonId: 'how-many-rules-a-prompt-holds',
    },
};

export const howManyRulesPromptHolds: Lesson = {
    id: 'how-many-rules-a-prompt-holds',
    area: 'prompting',
    title: 'How many rules a prompt holds',
    claimIds: ['prompting-35', 'prompting-174', 'prompting-175', 'prompting-176'],
    headings: {
        idea: 'One rule too many',
        show: 'What happened as rules stacked',
        why: 'Count, conflict and phrasing',
        evidence: 'How firm this is',
        apply: 'Writing a prompt with many rules',
        close: 'Boss fight',
    },
    idea: 'Your system prompt started with five rules. Then you added a sixth after a bad answer, three more after a review, and now the count is a guess. Does each new rule cost you anything, or does the model keep them all? This lesson looks at what studies found when they stacked rules and instructions in one prompt, and at ways of writing instructions that helped. The research measured GPT-3-series models in 2021, several models in a 2023 study, five models in one 2026 study, and Claude Sonnet 4.6, GPT-5-mini and Gemini 2.5 Flash in another.',
    show: {
        illustrative: false,
        alt: 'In a 2026 study of five models, fully compliant responses fell to zero by 80 rules. On Claude Sonnet 4.6, GPT-5-mini and Gemini 2.5 Flash in 2026, compliance fell non-linearly from about 96 percent to as low as 20 percent with up to 20 stacked constraints. On GPT-3-series models in 2021, reframing an instruction improved few-shot performance by 12.5 percent. In a 2023 study, a fixed, task-agnostic instruction prefix improved instruction following by 34.58 percent for base models and 12.26 percent for instruction-tuned ones.',
        graphic: {
            kind: 'table',
            columns: ['What the prompt held', 'What was found', 'Models and year'],
            rows: [
                ['10 to 160 simultaneous rules in a system prompt', 'Fully compliant responses fell to zero by 80 rules, for every model, format and placement tested', 'Five models, 2026'],
                ['Up to 20 stacked constraints', 'Compliance fell non-linearly, from about 96 percent to as low as 20 percent', 'Claude Sonnet 4.6, GPT-5-mini and Gemini 2.5 Flash, 2026'],
                ['A complex task split into simpler ones, or its steps itemized', 'Improved few-shot performance by 12.5 percent', 'GPT-3-series models, 2021'],
                ['A fixed, task-agnostic instruction prefix', 'Improved instruction following by 34.58 percent for base models and 12.26 percent for instruction-tuned ones', 'Several base and instruction-tuned models, 2023'],
            ],
        },
    },
    why: [
        'Start with the count. In one controlled study of five 2026 models on a synthetic, contamination-free corpus, the number of simultaneous rules in a system prompt grew from 10 to 160. The rate of fully compliant responses fell to zero by 80 rules, for every model, format and placement tested. Placement mattered at least as much as format, and the direction of the placement effect was model-specific.',
        'What happens at a smaller count? In 2026, Claude Sonnet 4.6, GPT-5-mini and Gemini 2.5 Flash were given up to 20 stacked constraints in one prompt. Compliance fell non-linearly, from about 96 percent to as low as 20 percent. The finding gives the reason: some instructions cannot be satisfied together. In that study, a one-call rewrite of the stacked prompt helped weaker models by up to 11 points.',
        'So how do you phrase an instruction? In 2021, on GPT-3-series models across 12 tasks, reframing an instruction improved few-shot performance by 12.5 percent. The reframing split a complex task into simpler ones or itemized its steps. Reframed instructions also cut the number of examples needed.',
        'A second change adds a fixed prefix in front of the task. A 2023 study of several base and instruction-tuned models found that a fixed, task-agnostic instruction prefix improved instruction following by 34.58 percent for base models and 12.26 percent for instruction-tuned ones. The finding does not name the models, so this lesson gives the year of the study. The 2021 and 2023 results come from earlier models than the 2026 studies, so each finding here keeps its own year.',
    ],
    truthCheck: [
        { statement: 'Full compliance fell to zero by 80 rules for every model tested.', verdict: 'True' },
        { statement: 'Compliance falls in a straight line as you stack instructions.', verdict: 'False' },
        {
            statement: 'Splitting a complex task into simpler ones improved few-shot performance.',
            verdict: 'True',
        },
        {
            statement: 'A fixed instruction prefix helped instruction-tuned models more than base models.',
            verdict: 'False',
        },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-35', label: '10 to 160 rules in a prompt' },
        { claimId: 'prompting-174', label: 'Up to 20 stacked constraints' },
        { claimId: 'prompting-175', label: 'Reframed instructions on GPT-3-series models' },
        { claimId: 'prompting-176', label: 'A fixed, task-agnostic instruction prefix' },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your system prompt holds 90 rules, and the model breaks some of them. A teammate wants to add ten more to cover the gaps. What do you do?',
        options: [
            {
                text: 'Add the ten rules. More rules cover more cases.',
                claimId: 'prompting-35',
                feedback: 'Fully compliant responses fell to zero by 80 rules, for every model, format and placement tested.',
            },
            {
                text: 'Add them. Each rule costs only a little compliance, at a steady rate.',
                claimId: 'prompting-174',
                feedback: 'Compliance fell non-linearly, from about 96 percent to as low as 20 percent, because some instructions cannot be satisfied together.',
            },
            {
                text: 'Fold the new rules into one long compound instruction.',
                claimId: 'prompting-175',
                feedback: 'Splitting a complex task into simpler ones or itemizing its steps improved few-shot performance by 12.5 percent.',
            },
            {
                text: 'Keep a list of the rules, and test the ones you depend on after each new rule goes in.',
                feedback: 'The test shows what each new rule cost the rules that you depend on.',
            },
        ],
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Rules in a system prompt grew from 10 to 160. By how many rules did fully compliant responses fall to zero?',
                min: 10,
                max: 160,
                low: 80,
                high: 80,
                unit: ' rules',
                claimId: 'prompting-35',
                reveal: 'By 80 rules, for every model, format and placement tested.',
            },
            {
                question: 'With up to 20 stacked constraints, how low did compliance fall?',
                min: 0,
                max: 100,
                low: 20,
                high: 20,
                unit: '%',
                claimId: 'prompting-174',
                reveal: 'As low as 20 percent, from about 96 percent.',
            },
        ],
    },
    applyIntro: 'So how do you write a prompt that holds many rules? The six headlines below each restate a graded claim, and each opens to its full step. The box after them is our own conclusion from those claims. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        {
            text: 'Expect full compliance to fall as the rules in a system prompt grow, as it fell to zero by 80 rules for every model, format and placement in a 2026 study of five models.',
            claimId: 'prompting-35',
            headline: 'Expect compliance to fall as rules grow',
        },
        {
            text: 'Expect the placement of your rules to matter at least as much as their format, in a direction that was model-specific in that 2026 study.',
            claimId: 'prompting-35',
            headline: 'Expect placement to matter as much as format',
        },
        {
            text: 'Expect compliance to fall non-linearly as you stack instructions, from about 96 percent to as low as 20 percent, as on Claude Sonnet 4.6, GPT-5-mini and Gemini 2.5 Flash in 2026.',
            claimId: 'prompting-174',
            headline: 'Expect a non-linear fall as constraints stack',
        },
        {
            text: 'With a weaker model, try a one-call rewrite of the stacked prompt, which helped weaker models by up to 11 points in that 2026 study.',
            claimId: 'prompting-174',
            headline: 'Try a one-call rewrite on a weaker model',
        },
        {
            text: 'Reframe a complex instruction by splitting the task into simpler ones or itemizing its steps, which improved few-shot performance by 12.5 percent on GPT-3-series models in 2021.',
            claimId: 'prompting-175',
            headline: 'Split or itemize a complex instruction',
        },
        {
            text: 'Try a fixed, task-agnostic instruction prefix, which improved instruction following by 34.58 percent for base models and 12.26 percent for instruction-tuned ones in a 2023 study.',
            claimId: 'prompting-176',
            headline: 'Try a fixed instruction prefix',
        },
        { text: 'Keep a list of the rules in your system prompt, and test the ones you depend on after each new rule goes in.' },
    ],
    bossFight: {
        notCovered: 'This lesson does not cover whether a longer prompt is a better one.',
        seeLessonId: 'specific-is-not-the-same-as-long',
    },
};

export const specificNotSameAsLong: Lesson = {
    id: 'specific-is-not-the-same-as-long',
    area: 'prompting',
    title: 'Specific is not the same as long',
    claimIds: ['prompting-34', 'prompting-37', 'prompting-38', 'prompting-149', 'prompting-178', 'prompting-77'],
    headings: {
        idea: 'More words, better answer?',
        show: 'Length and specificity, finding by finding',
        why: 'Padding, detail and compression',
        evidence: 'How firm this is',
        apply: 'Making a prompt specific',
        close: 'Boss fight',
    },
    idea: 'When an answer comes back wrong, do you add more to the prompt: more background, more caveats, another paragraph of context? Does a longer prompt give a better answer, or does something else do the work? This lesson separates two properties of a prompt: how long it is, and how specific it is. The research measured 2024-era models, GPT-4 and o3-mini in 2025, students using ChatGPT in 2024, and DeepSeek-V3, Qwen-Max and Kimi in 2026. A 2025 study of prompt compression names no model, so it carries its year.',
    show: {
        illustrative: false,
        alt: 'On 2024-era models, irrelevant padding degraded reasoning accuracy at lengths far shorter than the technical maximum. On GPT-4 and o3-mini in 2025, a more specific prompt improved reasoning accuracy. In a 2025 study, moderate compression of a long prompt can improve performance on LongBench. In 2024, students using ChatGPT got more accurate answers when they reworded or split a problem. On DeepSeek-V3, Qwen-Max and Kimi in 2026, a structured statement of intent helped most on ambiguous tasks and can hurt on clear ones.',
        graphic: {
            kind: 'table',
            columns: ['What changed in the prompt', 'What was found', 'Models and year'],
            rows: [
                ['Irrelevant text padded onto a reasoning question', 'Accuracy degraded at input lengths far shorter than the technical maximum', '2024-era models'],
                ['A more specific prompt', 'Reasoning accuracy improved, more so for smaller models and procedural tasks', 'GPT-4 and o3-mini, 2025'],
                ['Moderate compression of a long prompt', 'Can improve performance on a long-context benchmark, LongBench only', 'Six compression methods, 13 datasets, 2025'],
                ['The problem reworded in your own words, or split into several questions', 'More accurate answers than the problem pasted in unchanged', 'Students using ChatGPT, 2024'],
                ['A structured statement of intent', 'Helps most on ambiguous tasks, and can hurt on clear ones', 'DeepSeek-V3, Qwen-Max and Kimi, 2026'],
            ],
        },
    },
    why: [
        'Start with length on its own. One controlled study on 2024-era models padded a reasoning question with irrelevant text, with the same sample at several lengths, padding types and positions. Accuracy degraded at input lengths far shorter than the model\'s technical maximum. The trend appeared in every version of the dataset. That result covers irrelevant padding only.',
        'Now specificity. On 30 novel reasoning tasks in 2025, a more specific prompt improved the reasoning accuracy of GPT-4 and o3-mini. It did so more for smaller models and for procedural tasks. Our review notes that specificity is not length.',
        'Can a shorter prompt do better? A 2025 study tested six compression methods across 13 datasets. Moderate compression of a long prompt can improve performance on a long-context benchmark, and compression hurts long contexts more than short ones. The improvement is on LongBench only. The finding names no model, so this lesson gives the year of the study.',
        'What about how you put the problem to the model? In 2024, students using ChatGPT on embedded-systems problems got more accurate answers when they reworded a problem in their own words, or split it into several questions, than when they pasted it in unchanged. The effect sizes were 0.94 and 0.69. In 2026, on DeepSeek-V3, Qwen-Max and Kimi across 60 tasks judged by an LLM, a structured statement of intent helped most on ambiguous tasks and can hurt on clear ones. Gains were large in business analysis and reversed in travel planning.',
    ],
    truthCheck: [
        {
            statement: 'Irrelevant padding hurts reasoning only near the model\'s maximum input length.',
            verdict: 'False',
        },
        {
            statement: 'A more specific prompt improved reasoning accuracy on GPT-4 and o3-mini.',
            verdict: 'True',
        },
        { statement: 'Compressing a long prompt always lowers performance.', verdict: 'False' },
        { statement: 'A structured statement of intent helps on every kind of task.', verdict: 'False' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-34', label: 'Irrelevant padding and reasoning accuracy' },
        { claimId: 'prompting-37', label: 'Specific prompts on GPT-4 and o3-mini' },
        { claimId: 'prompting-38', label: 'Moderate compression on LongBench' },
        { claimId: 'prompting-149', label: 'Students rewording problems for ChatGPT' },
        { claimId: 'prompting-178', label: 'A structured statement of intent' },
    ],
    myth: {
        claimId: 'prompting-77',
        heading: 'The myth of the longer prompt',
        text: 'The belief goes like this: a longer and more detailed prompt produces a better answer. If the answer is weak, add more. We searched the research for this belief and found it contradicted on three fronts in 2024 to 2026 work. Irrelevant length degrades reasoning, compliance collapses as rules accumulate, and moderate compression can improve long-context results. What holds is specificity, which is not the same thing as length.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'An answer came back weak, and a teammate wants to double the prompt with more background and caveats. What do you do?',
        options: [
            {
                text: 'Double it. More context always helps.',
                claimId: 'prompting-34',
                feedback: 'Irrelevant padding degraded reasoning accuracy at input lengths far shorter than the technical maximum.',
            },
            {
                text: 'Add a statement of intent to every prompt, clear or not.',
                claimId: 'prompting-178',
                feedback: 'A structured statement of intent helped most on ambiguous tasks and can hurt on clear ones.',
            },
            {
                text: 'Paste the problem in unchanged, with the background on top.',
                claimId: 'prompting-149',
                feedback: 'Rewording a problem, or splitting it into several questions, got more accurate answers than pasting it in unchanged.',
            },
            {
                text: 'Ask which question each new paragraph answers for the model, and cut it if it answers none.',
                feedback: 'What held across the findings is specificity, and specificity is not the same as length.',
            },
        ],
    },
    detective: {
        heading: 'Detective case',
        case: 'Your reasoning prompt scored well at 300 words. A teammate added 2,000 words of background that the questions never use, and accuracy fell. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The model log', text: 'The model version is pinned, and it did not change.' },
            { label: 'The test set', text: 'The questions are the same files as before the change.' },
            {
                label: 'The token count',
                text: 'The new prompt fills about 2 percent of the context window of the model.',
            },
            {
                label: 'The padding study',
                claimId: 'prompting-34',
                text: 'Padding a reasoning question with irrelevant text degrades accuracy at input lengths far shorter than the technical maximum.',
            },
        ],
        suspects: [
            'A new model version',
            'Changed test questions',
            'The input hit the length limit',
            'The irrelevant padding',
        ],
        culprit: 3,
        solution: 'The irrelevant padding. The model and the questions did not change, the input is far below the limit, and irrelevant text degrades accuracy well before that limit.',
    },
    applyIntro: 'So how do you make a prompt specific without making it long? The six headlines below each restate a graded claim, and each opens to its full step. The box after them is our own conclusion from those claims. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        {
            text: 'Expect irrelevant text padded onto a reasoning question to degrade accuracy at input lengths far shorter than the model\'s technical maximum, as on 2024-era models.',
            claimId: 'prompting-34',
            headline: 'Expect irrelevant padding to hurt early',
        },
        {
            text: 'Make a reasoning prompt more specific, which improved accuracy on GPT-4 and o3-mini in 2025, more so for smaller models and procedural tasks.',
            claimId: 'prompting-37',
            headline: 'Make a reasoning prompt more specific',
        },
        {
            text: 'For a long prompt, try moderate compression, which can improve performance on LongBench, as in a 2025 study.',
            claimId: 'prompting-38',
            headline: 'Try moderate compression on a long prompt',
        },
        {
            text: 'Expect compression to hurt long contexts more than short ones, as in that 2025 study.',
            claimId: 'prompting-38',
            headline: 'Expect compression to hurt long contexts more',
        },
        {
            text: 'Reword a problem in your own words, or split it into several questions, rather than pasting it in unchanged, as students using ChatGPT in 2024 got more accurate answers that way.',
            claimId: 'prompting-149',
            headline: 'Reword or split a problem',
        },
        {
            text: 'Add a structured statement of intent for an ambiguous task, and expect that it can hurt on a clear one, as on DeepSeek-V3, Qwen-Max and Kimi in 2026.',
            claimId: 'prompting-178',
            headline: 'Add a statement of intent for ambiguous tasks',
        },
        { text: 'Before you add a paragraph to a prompt, ask which question it answers for the model, and cut it if it answers none.' },
    ],
    bossFight: {
        notCovered: 'This lesson does not cover how to write a prompt for code.',
        seeLessonId: 'prompts-for-code',
    },
};

export const promptsForCode: Lesson = {
    id: 'prompts-for-code',
    area: 'prompting',
    title: 'Prompts for code',
    claimIds: ['prompting-30', 'prompting-147', 'prompting-148'],
    headings: {
        idea: 'A prompt that asks for code',
        show: 'What went into the prompt',
        why: 'Tests, specifications and habits',
        evidence: 'How firm this is',
        apply: 'Writing your next code prompt',
        close: 'Boss fight',
    },
    idea: 'You need a function, and you have a prompt box. What goes in the prompt, and does it change the code that comes back? Do developers put those things in without help? This lesson closes the lessons on instructions and examples with three findings about prompts for code. The research covers a 2026 study on GPT-4o, Claude 3.5 and Qwen Coder models, a 2026 study with 50 practitioners, and a 2024 study with 20 professionals and 30 students.',
    show: {
        illustrative: false,
        alt: 'In a 2026 study on GPT-4o, Claude 3.5 and Qwen Coder models, test cases in the prompt improved code-generation accuracy in all 16 model and dataset combinations, by 6.09 percent on average. In a 2026 test-driven refinement study, code-generation prompts improved most when they specified inputs and outputs, pre- and postconditions and examples, and resolved ambiguity. In a 2024 study, a prepared few-shot prompt gave students clearer documentation than their own ad hoc prompts.',
        graphic: {
            kind: 'table',
            columns: ['What the prompt held', 'What was found', 'Study'],
            rows: [
                ['Test cases', 'Improved code-generation accuracy in all 16 model and dataset combinations, by 6.09 percent on average', 'GPT-4o, Claude 3.5 and Qwen Coder models, three Python benchmarks, 2026'],
                ['Inputs and outputs, pre- and postconditions, examples, and resolved ambiguity', 'Code-generation prompts improved most', 'A 2026 test-driven refinement study, assessed with 50 practitioners'],
                ['A prepared few-shot prompt, against the students\' own ad hoc prompts', 'Clearer documentation for the students', '20 professionals and 30 students with a ChatGPT-like tool, 2024'],
            ],
        },
    },
    why: [
        'Start with test cases. A 2026 study put test cases in the prompt for eight models on three Python benchmarks: GPT-4o, GPT-4o mini, Claude 3.5 Sonnet, Claude 3.5 Haiku and Qwen Coder 3B to 32B. Code-generation accuracy improved in all 16 model and dataset combinations tested, by 6.09 percent on average. The result covers Python only. The mechanism proposed is specification clarification rather than the tests themselves.',
        'What else goes in? A 2026 test-driven refinement study derived ten guidelines for code-generation prompts and assessed them with 50 practitioners. Code-generation prompts improved most when they specified inputs and outputs, pre- and postconditions and examples, and resolved ambiguity. The finding does not name a model, so this lesson gives the year of the study.',
        'Do developers write prompts like that on their own? A 2024 study gave 20 professionals and 30 students a ChatGPT-like tool. Developers rarely applied prompt-engineering techniques unaided. For the students, a prepared few-shot prompt gave clearer documentation than their own ad hoc prompts.',
        'The three findings fit together only loosely. Two of them ask what a code prompt contains, and the third asks whether developers apply prompt-engineering techniques unaided. None of them compares test cases with the ten guidelines, and only the test-case finding names the models that it tested. So this lesson keeps each finding to its own study and year.',
    ],
    truthCheck: [
        {
            statement: 'Test cases in the prompt improved code-generation accuracy in all 16 combinations tested.',
            verdict: 'True',
        },
        {
            statement: 'A code prompt improves most when it leaves room for the model to interpret it.',
            verdict: 'False',
        },
        { statement: 'Developers often apply prompt-engineering techniques without help.', verdict: 'False' },
        { statement: 'All three findings ask what a code prompt contains.', verdict: 'False' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-30', label: 'Test cases in code prompts' },
        { claimId: 'prompting-147', label: 'Ten guidelines for code prompts' },
        { claimId: 'prompting-148', label: 'Developers prompting unaided' },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team asks a model for a parsing function with a one-line prompt. What do you ship as the team prompt?',
        options: [
            {
                text: 'Keep the one-line prompt. The model knows what a parser does.',
                claimId: 'prompting-147',
                feedback: 'Prompts improved most when they specified inputs and outputs, pre- and postconditions and examples, and resolved ambiguity.',
            },
            {
                text: 'Leave out test cases, which only matter after the code exists.',
                claimId: 'prompting-30',
                feedback: 'Test cases in the prompt improved accuracy in all 16 combinations, by 6.09 percent on average.',
            },
            {
                text: 'Let each developer write their own prompt, since developers apply the techniques anyway.',
                claimId: 'prompting-148',
                feedback: 'Developers rarely applied prompt-engineering techniques unaided.',
            },
            {
                text: 'Keep a prepared code prompt with test cases in the repository, and run those tests against the code that comes back.',
                feedback: 'Each developer starts from the same prompt, and the tests check the code that comes back.',
            },
        ],
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Test cases went into code prompts across 16 model and dataset combinations. In how many did accuracy improve?',
                min: 0,
                max: 16,
                low: 16,
                high: 16,
                unit: '',
                claimId: 'prompting-30',
                reveal: 'All 16, by 6.09 percent on average, on Python benchmarks only.',
            },
        ],
    },
    applyIntro: 'So what goes in your next prompt for code? The four headlines below each restate a graded claim, and each opens to its full step. The box after them is our own conclusion from those claims. The research measured other models and other people, so treat each step as a starting point for your own.',
    apply: [
        {
            text: 'Include test cases in a code-generation prompt, which improved accuracy in all 16 model and dataset combinations, by 6.09 percent on average, on Python benchmarks with GPT-4o, Claude 3.5 and Qwen Coder models in 2026.',
            claimId: 'prompting-30',
            headline: 'Include test cases in the prompt',
        },
        {
            text: 'Specify inputs and outputs, pre- and postconditions and examples in a code-generation prompt, and resolve ambiguity, since prompts improved most with these in a 2026 test-driven refinement study.',
            claimId: 'prompting-147',
            headline: 'Specify inputs, outputs and conditions',
        },
        {
            text: 'Expect developers to rarely apply prompt-engineering techniques unaided, as in a 2024 study of 20 professionals and 30 students.',
            claimId: 'prompting-148',
            headline: 'Expect developers to rarely apply techniques unaided',
        },
        {
            text: 'Give students a prepared few-shot prompt, which gave them clearer documentation than their own ad hoc prompts in that 2024 study.',
            claimId: 'prompting-148',
            headline: 'Give students a prepared few-shot prompt',
        },
        { text: 'Keep a prepared code prompt with test cases in the repository, and run those tests against the code that comes back.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover agents that write code.' },
};

export const whatExpertPersonaDoes: Lesson = {
    id: 'what-an-expert-persona-does',
    area: 'prompting',
    title: 'What an expert persona does',
    claimIds: ['prompting-39', 'prompting-41', 'prompting-85', 'prompting-87', 'prompting-131', 'prompting-42'],
    headings: {
        idea: 'You are a world-class expert',
        show: 'What the persona changed, finding by finding',
        why: 'Capability, accuracy and detail',
        evidence: 'How firm this is',
        apply: 'Using the persona line',
        close: 'Boss fight',
    },
    idea: 'You open a prompt with "You are a senior security engineer" and wait for a sharper answer. Does that line make the model more capable, or does it change something else about the answer? This lesson looks at what an expert persona did in five findings. The research measured four model families and GPT-4 in 2024, nine state-of-the-art models in 2025, GPT-5.3 in 2026, and several models in other 2026 studies.',
    show: {
        illustrative: false,
        alt: 'Across nine 2025 state-of-the-art models and a 2026 study, an expert persona usually gave a positive or a non-significant change in task performance, not a reliable gain. In two 2026 studies, persona prompting increased expertise depth and reduced clarity. Across four model families in 2024, a persona in the system prompt did not improve accuracy on factual questions. In 2026 work that includes GPT-5.3, an aligned expert role added detail without changing factual accuracy. On GPT-4 in 2024, a single expert persona helped more on open-ended questions than on closed knowledge questions.',
        graphic: {
            kind: 'lineup',
            prompt: 'Sort each finding. Did the persona raise the measure, lower it, or give no reliable gain?',
            bins: ['Raised', 'Lowered', 'No reliable gain'],
            cards: [
                {
                    label: 'Task performance, with an expert persona',
                    bin: 2,
                    result: 'Usually a positive or a non-significant change, not a reliable gain. Nine 2025 models, and a 2026 study of 38 roles.',
                },
                {
                    label: 'Detail in the answer, with an aligned expert role',
                    bin: 0,
                    result: 'More detail, and no change in factual accuracy. GPT-5.3, 2026, and the 2026 study of 38 roles.',
                },
                {
                    label: 'Clarity of the answer, with a persona',
                    bin: 1,
                    result: 'Clarity fell while expertise depth rose. Two 2026 studies.',
                },
                {
                    label: 'Accuracy on factual questions, with a persona in the system prompt',
                    bin: 2,
                    result: 'No improvement, and which persona helped was close to random. 162 roles, four model families, 2024.',
                },
                {
                    label: 'Expertise depth of the answer, with a persona',
                    bin: 0,
                    result: 'Depth rose, with gains that depend on model capacity, domain and prompt language. Two 2026 studies.',
                },
            ],
        },
    },
    why: [
        'Start with the broad question: does a persona make a model better at the task? The finding on that question draws on nine 2025 state-of-the-art models across 27 tasks, plus a 2026 study of 1,140 questions and 38 roles. That 2026 study found only small aggregate differences between conditions. The finding is that assigning an expert persona usually produces a positive or a non-significant change in task performance, not a reliable gain.',
        'What about factual questions? In 2024, a study put 162 roles in the system prompt across four model families and 2,410 factual questions. Adding a persona to the system prompt did not improve accuracy, and which persona helped on a given question was close to random. Picking the best persona automatically did no better than picking at random.',
        'So if a persona does not reliably add capability, what does it change? The finding on that question rests on two 2026 studies, one with 1,140 open-ended questions and one on MMLU and MMLU-Redux across several models and languages. It finds that persona prompting reshapes the response more than it improves capability. It increases expertise depth while it reduces clarity, and its gains depend on model capacity, domain and prompt language. Personas did best on advisory questions in medicine and psychology.',
        'The next finding looks at detail. It rests on a 2026 repeated-measures experiment on GPT-5.3 with 60 questions in computer science and nutrition, plus the 2026 study of 38 roles. Its finding is that an aligned expert role increases how much detail an answer gives without changing its factual accuracy. So on this finding, a more detailed answer is not a more accurate one.',
        'Where did a persona help more? In 2024, a study gave GPT-4 more than 4,000 questions and graded each one by how open the task was. A single expert persona helped more on open-ended questions than on closed knowledge questions. That result covers GPT-4 in 2024 only.',
    ],
    truthCheck: [
        { statement: 'An expert persona reliably improves task performance.', verdict: 'False' },
        { statement: 'Which persona helps on a factual question is close to random.', verdict: 'True' },
        {
            statement: 'A persona deepens the expertise of an answer and also makes it clearer.',
            verdict: 'Partly',
        },
        {
            statement: 'An aligned expert role adds detail without changing factual accuracy.',
            verdict: 'True',
        },
        {
            statement: 'A single expert persona helped GPT-4 more on closed knowledge questions.',
            verdict: 'False',
        },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-39', label: 'Expert personas and task performance' },
        { claimId: 'prompting-85', label: 'Personas on 2,410 factual questions' },
        { claimId: 'prompting-41', label: 'Personas reshape the response' },
        { claimId: 'prompting-87', label: 'Aligned expert roles and detail' },
        { claimId: 'prompting-131', label: 'Open-ended against closed questions, GPT-4' },
    ],
    myth: {
        claimId: 'prompting-42',
        heading: 'The myth of the expert line',
        text: 'The belief goes like this: telling a model that it is an expert makes its answers more accurate. The line is short and cheap, so it feels like it must help. We searched the research for this belief and found it contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your factual question bot opens with an expert persona line. A teammate says the line makes its answers more accurate. What do you do?',
        options: [
            {
                text: 'Keep the line. It gives a reliable gain.',
                claimId: 'prompting-39',
                feedback: 'An expert persona usually gave a positive or a non-significant change in task performance, not a reliable gain.',
            },
            {
                text: 'Let a tool pick the best persona for each question.',
                claimId: 'prompting-85',
                feedback: 'Picking the best persona automatically did no better than picking at random.',
            },
            {
                text: 'Keep it, because a more detailed answer is a more accurate one.',
                claimId: 'prompting-87',
                feedback: 'An aligned expert role added detail without changing factual accuracy.',
            },
            {
                text: 'Check the answers for accuracy, with and without the line, not only for how expert they sound.',
                feedback: 'A persona reshaped the response more than it improved capability, so accuracy is the thing to check.',
            },
        ],
    },
    applyIntro: 'So what do you do with the persona line in your prompt? The five headlines below each restate a graded claim, and each opens to its full step. The box after them is our own conclusion from those claims. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        {
            text: 'Expect an expert persona to give a positive or a non-significant change in task performance, not a reliable gain, as in work on nine 2025 state-of-the-art models and a 2026 study of 38 roles.',
            claimId: 'prompting-39',
            headline: 'Do not expect a reliable gain from a persona',
        },
        {
            text: 'Expect a persona in the system prompt not to improve accuracy on factual questions, and expect which persona helps on a question to be close to random, as across four model families in 2024.',
            claimId: 'prompting-85',
            headline: 'Do not expect factual accuracy to rise',
        },
        {
            text: 'Expect a persona to increase expertise depth and reduce clarity, with gains that depend on model capacity, domain and prompt language, as in two 2026 studies.',
            claimId: 'prompting-41',
            headline: 'Expect more depth and less clarity',
        },
        {
            text: 'Expect an aligned expert role to add detail to an answer without changing its factual accuracy, as in a 2026 experiment on GPT-5.3 and a 2026 study of 38 roles.',
            claimId: 'prompting-87',
            headline: 'Expect more detail, not more accuracy',
        },
        {
            text: 'Expect a single expert persona to help more on open-ended questions than on closed knowledge questions, as on GPT-4 in 2024.',
            claimId: 'prompting-131',
            headline: 'Expect more help on open-ended questions',
        },
        { text: 'Check the answers from a persona prompt for accuracy, not only for how expert they sound.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover when a persona hurts.', seeLessonId: 'when-a-persona-hurts' },
};

export const whenPersonaHurts: Lesson = {
    id: 'when-a-persona-hurts',
    area: 'prompting',
    title: 'When a persona hurts',
    claimIds: ['prompting-40', 'prompting-86', 'prompting-89', 'prompting-90'],
    headings: {
        idea: 'A persona with a cost',
        show: 'Where the task type splits',
        why: 'Details, task type and role-play',
        evidence: 'How firm this is',
        apply: 'Keeping a persona from costing you',
        close: 'Boss fight',
    },
    idea: 'A persona costs a few words, so what is the harm in adding one? Can a friendly backstory or a role-play frame make the answer worse, and on which tasks? This lesson looks at four findings on that question, and one of them points the other way. The research measured nine models in 2025, three backbone models, among them Llama 3 and GPT-4, in a 2024 study, ChatGPT in 2023, and instruction-tuned and reasoning models in a 2026 study.',
    show: {
        illustrative: false,
        alt: 'In a 2026 study on instruction-tuned and reasoning models, expert personas improved alignment on generative tasks and damaged accuracy on discriminative ones.',
        graphic: {
            kind: 'flow',
            nodes: [
                { id: 'persona', label: 'An expert persona in the prompt (instruction-tuned and reasoning models, 2026)' },
                { id: 'gen', label: 'Generative task' },
                { id: 'disc', label: 'Discriminative task' },
                { id: 'align', label: 'Alignment improved' },
                { id: 'acc', label: 'Accuracy damaged' },
            ],
            edges: [
                { from: 'persona', to: 'gen' },
                { from: 'persona', to: 'disc' },
                { from: 'gen', to: 'align' },
                { from: 'disc', to: 'acc' },
            ],
            highlight: 'disc',
        },
    },
    why: [
        'Start with the details you add to make a persona feel real. On nine 2025 models, irrelevant details in a persona, such as a name or a hobby, can drop task performance by almost 30 percentage points. Mitigation strategies worked only for the largest, most capable models. That result covers irrelevant details, not the expert role itself.',
        'Does the kind of task matter? A 2026 study on instruction-tuned and reasoning models varied the task type, the length of the prompt and the placement of the persona. Expert personas improved alignment on generative tasks while they damaged accuracy on discriminative ones. The finding names no model, so this lesson gives the year of the study.',
        'Role-play is the next case. One 2024 study, published in two versions, tested role-play personas on twelve reasoning datasets with three backbone models. Role-play personas can degrade zero-shot reasoning: they lowered accuracy on 7 of 12 datasets for Llama 3 and on 4 of 12 even for GPT-4. In that study, personas generated for each question were more stable than handcrafted ones.',
        'Now the finding that points the other way. In 2023, on ChatGPT across twelve reasoning benchmarks, a designed role-play prompt raised zero-shot accuracy, from 53.5 to 63.8 percent on AQuA. The finding says that the prompt acted as a trigger for step-by-step reasoning. Its boundary adds that a 2024 replication found no significant effect for expert prompting on later models, so the generation is the boundary.',
        'So does role-play help reasoning or hurt it? The 2023 work found a gain for ChatGPT with a designed role-play prompt. The 2024 work found losses on 7 of 12 datasets for Llama 3 and 4 of 12 for GPT-4 with role-play personas. The findings give different models, years and prompts, and this lesson picks neither. Each result keeps its own model and year.',
    ],
    truthCheck: [
        {
            statement: 'Irrelevant persona details, such as a hobby, can cost almost 30 points.',
            verdict: 'True',
        },
        {
            statement: 'An expert persona helps on generative and discriminative tasks alike.',
            verdict: 'False',
        },
        {
            statement: 'Role-play personas lowered GPT-4\'s accuracy on most of 12 reasoning datasets.',
            verdict: 'False',
        },
        {
            statement: 'A designed role-play prompt raised ChatGPT\'s accuracy on AQuA in 2023.',
            verdict: 'True',
        },
        { statement: 'Role-play prompts help zero-shot reasoning.', verdict: 'Partly' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-40', label: 'Irrelevant persona details' },
        { claimId: 'prompting-89', label: 'Generative against discriminative tasks' },
        { claimId: 'prompting-86', label: 'Role-play personas and zero-shot reasoning' },
        { claimId: 'prompting-90', label: 'A designed role-play prompt on ChatGPT' },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your bot that sorts support tickets by urgency has a persona: Sam, a cheerful hiker who loves jazz. What do you do?',
        options: [
            {
                text: 'Keep Sam. Persona details cost nothing.',
                claimId: 'prompting-40',
                feedback: 'Irrelevant details in a persona, such as a name or a hobby, can drop task performance by almost 30 percentage points.',
            },
            {
                text: 'Swap Sam for an expert persona, which helps on every task.',
                claimId: 'prompting-89',
                feedback: 'Expert personas improved alignment on generative tasks and damaged accuracy on discriminative ones.',
            },
            {
                text: 'Add a role-play frame, since role-play helps reasoning.',
                claimId: 'prompting-86',
                feedback: 'Role-play personas lowered accuracy on 7 of 12 datasets for Llama 3 and on 4 of 12 for GPT-4 in 2024.',
            },
            {
                text: 'Test the prompt with and without the persona on your own tickets before you keep it.',
                feedback: 'The findings point in different directions, so your own task decides.',
            },
        ],
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'How many percentage points can irrelevant persona details, such as a hobby, cost?',
                min: 0,
                max: 50,
                low: 30,
                high: 30,
                unit: ' points',
                claimId: 'prompting-40',
                reveal: 'Almost 30 percentage points, on nine 2025 models.',
            },
            {
                question: 'On how many of 12 reasoning datasets did role-play personas lower Llama 3\'s accuracy?',
                min: 0,
                max: 12,
                low: 7,
                high: 7,
                unit: ' datasets',
                claimId: 'prompting-86',
                reveal: 'On 7 of 12, in a 2024 study.',
            },
            {
                question: 'And on how many of the 12 did they lower GPT-4\'s accuracy?',
                min: 0,
                max: 12,
                low: 4,
                high: 4,
                unit: ' datasets',
                claimId: 'prompting-86',
                reveal: 'On 4 of 12, even for GPT-4.',
            },
        ],
    },
    applyIntro: 'So how do you keep a persona from costing you? The six headlines below each restate a graded claim, and each opens to its full step. The box after them is our own conclusion from those claims. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        {
            text: 'Expect that irrelevant details in a persona, such as a name or a hobby, can drop task performance by almost 30 percentage points, as on nine 2025 models.',
            claimId: 'prompting-40',
            headline: 'Irrelevant details can cost almost 30 points',
        },
        {
            text: 'Expect mitigation strategies for those details to work only for the largest, most capable models, as in that 2025 work.',
            claimId: 'prompting-40',
            headline: 'Expect mitigations to work only on the largest models',
        },
        {
            text: 'Expect an expert persona to improve alignment on a generative task and to damage accuracy on a discriminative one, as in a 2026 study on instruction-tuned and reasoning models.',
            claimId: 'prompting-89',
            headline: 'Expect a persona to hurt discriminative tasks',
        },
        {
            text: 'Expect that role-play personas can degrade zero-shot reasoning, as they lowered accuracy on 7 of 12 datasets for Llama 3 and on 4 of 12 for GPT-4 in a 2024 study.',
            claimId: 'prompting-86',
            headline: 'Expect that role-play can degrade zero-shot reasoning',
        },
        {
            text: 'If you use a role-play persona, generate one for each question, since personas generated for each question were more stable than handcrafted ones in that 2024 study.',
            claimId: 'prompting-86',
            headline: 'Generate a role-play persona for each question',
        },
        {
            text: 'Before you reuse a designed role-play prompt, note that it raised ChatGPT\'s zero-shot accuracy from 53.5 to 63.8 percent on AQuA in 2023, and that a 2024 replication found no significant effect for expert prompting on later models.',
            claimId: 'prompting-90',
            headline: 'Note the model generation before you reuse role-play',
        },
        { text: 'Test a prompt with and without its persona on your own task before you keep the persona.' },
    ],
    bossFight: {
        notCovered: 'This lesson does not cover how the wording of a persona changes the way a model portrays people.',
        seeLessonId: 'persona-wording-and-simulated-people',
    },
};

export const personaWordingSimulatedPeople: Lesson = {
    id: 'persona-wording-and-simulated-people',
    area: 'prompting',
    title: 'Persona wording and simulated people',
    claimIds: ['prompting-88', 'prompting-91', 'prompting-92'],
    headings: {
        idea: 'Asking the model to be someone',
        show: 'Three findings on personas of people',
        why: 'Change, simulation and wording',
        evidence: 'How firm this is',
        apply: 'Writing a persona of a person',
        close: 'Boss fight',
    },
    idea: 'Say you want a model to answer as a kind of person rather than as an expert: a nurse in her fifties, or a first-year student. How much does that persona change what the model says, and how well does the model stand in for that group? And does the way you word the persona change how the model portrays the group? This lesson looks at three findings on those questions. The research measured seven models in 2024, a 70B model in 2024, and five open models in 2025.',
    show: {
        illustrative: false,
        alt: 'Across seven 2024 models, 162 persona prompts varied model behavior more than 30 rewordings of "a helpful assistant". For a 70B model in 2024, persona variables explained less than 10 percent of the variance in human annotations, so simulating a group gave only modest gains. Across five open models in 2025, interview-style framing and name-based priming reduced stereotyping, and a 7B model beat a 70B one.',
        graphic: {
            kind: 'table',
            columns: ['What the prompt held', 'What was found', 'Models and year'],
            rows: [
                ['162 personas, against 30 rewordings of "a helpful assistant"', 'Persona prompts varied model behavior more than the rewordings did', 'Seven models, 2024'],
                ['A persona to simulate a group of annotators', 'Persona variables explain less than 10 percent of the variance in human annotations, and the gains are modest', 'A 70B model on subjective NLP datasets, 2024'],
                ['Interview-style framing and name-based priming', 'Reduced stereotyping, and a 7B model beat a 70B one', 'Five open models, 15 intersectional demographic groups, 2025'],
            ],
        },
    },
    why: [
        'A persona here means a description of a person, such as an age, a job, a background or a name. The last two lessons looked mostly at expert and role-play personas. This lesson looks at personas that ask the model for a point of view, and at the words that set one up.',
        'Start with how much a persona moves a model at all. A 2024 study gave seven models 162 personas across objective and subjective datasets. As a control, it used 30 rewordings of the same neutral instruction, "a helpful assistant". Personas changed model behavior more than those paraphrases did. The finding notes that the control setting is what makes this a persona effect and not plain prompt sensitivity.',
        'Can a persona stand in for a group of people? A 2024 study used a 70B model on subjective NLP datasets. Persona variables explain less than 10 percent of the variance in human annotations, so prompting a model with a persona to simulate a group gives only modest gains. The gains were largest where annotators disagreed a little.',
        'Does the wording of the persona prompt matter? A 2025 study tested five open models across 15 intersectional demographic groups. How a persona prompt was worded changed how a model portrayed a group. Interview-style framing and name-based priming reduced stereotyping, and a 7B model beat a 70B one.',
        'The three findings fit together only loosely. The first asks how much a persona changes a model, the second asks how well a persona simulates a group, and the third asks how the wording changes the way a model portrays one. So each finding here keeps its own models and year, and this lesson does not join them into one rule.',
    ],
    truthCheck: [
        {
            statement: 'In this lesson, a persona describes a person rather than an expert role.',
            verdict: 'True',
        },
        {
            statement: 'A persona moves a model no more than a reworded neutral instruction does.',
            verdict: 'False',
        },
        {
            statement: 'A persona prompt lets a model simulate a group of annotators closely.',
            verdict: 'False',
        },
        {
            statement: 'Interview-style framing reduced stereotyping in how models portrayed a group.',
            verdict: 'True',
        },
        { statement: 'The three findings combine into one rule for persona prompts.', verdict: 'False' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-88', label: 'Personas against neutral rewordings' },
        { claimId: 'prompting-91', label: 'Simulating a group of annotators' },
        { claimId: 'prompting-92', label: 'Persona wording and stereotyping' },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team wants to replace a survey of nurses with a model prompted to answer as a nurse in her fifties. What do you do?',
        options: [
            {
                text: 'Replace the survey. A persona simulates the group well.',
                claimId: 'prompting-91',
                feedback: 'Persona variables explained less than 10 percent of the variance in human annotations, so the gains were modest.',
            },
            {
                text: 'Use the largest model you have, since it portrays a group best.',
                claimId: 'prompting-92',
                feedback: 'A 7B model beat a 70B one in how it portrayed groups.',
            },
            {
                text: 'Treat the persona as a small change that barely moves the model.',
                claimId: 'prompting-88',
                feedback: 'Personas changed model behavior more than 30 rewordings of a neutral instruction did.',
            },
            {
                text: 'Compare the answers of the simulated nurses with answers from real nurses before you rely on them.',
                feedback: 'Only the real answers show how close the simulation came.',
            },
        ],
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Persona variables explained less than what share of the variance in human annotations?',
                min: 0,
                max: 100,
                low: 10,
                high: 10,
                unit: '%',
                claimId: 'prompting-91',
                reveal: 'Less than 10 percent, for a 70B model in 2024.',
            },
            {
                question: 'At portraying groups, a 70B model lost to a model of how many billion parameters?',
                min: 1,
                max: 70,
                low: 7,
                high: 7,
                unit: 'B',
                claimId: 'prompting-92',
                reveal: 'A 7B model, across five open models in 2025.',
            },
            {
                question: 'Personas changed model behavior more than how many rewordings of a neutral instruction did?',
                min: 0,
                max: 100,
                low: 30,
                high: 30,
                unit: ' rewordings',
                claimId: 'prompting-88',
                reveal: '30 rewordings of "a helpful assistant", across seven models in 2024.',
            },
        ],
    },
    applyIntro: 'So what do you do when a prompt asks a model to be someone? The five headlines below each restate a graded claim, and each opens to its full step. The box after them is our own conclusion from those claims. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        {
            text: 'Expect a persona to change model behavior more than a reworded neutral instruction does, as across seven models in 2024.',
            claimId: 'prompting-88',
            headline: 'Expect a persona to move the model',
        },
        {
            text: 'Expect only modest gains when you prompt a model with a persona to simulate a group, as persona variables explained less than 10 percent of the variance in human annotations for a 70B model in 2024.',
            claimId: 'prompting-91',
            headline: 'Expect modest gains from simulating a group',
        },
        {
            text: 'Expect those gains to be largest where annotators disagree a little, as in that 2024 study.',
            claimId: 'prompting-91',
            headline: 'Expect gains where annotators disagree a little',
        },
        {
            text: 'Try interview-style framing and name-based priming in a persona prompt, which reduced stereotyping across five open models in 2025.',
            claimId: 'prompting-92',
            headline: 'Try interview-style framing and name-based priming',
        },
        {
            text: 'Do not assume that a larger model portrays a group better, since a 7B model beat a 70B one in that 2025 study.',
            claimId: 'prompting-92',
            headline: 'Do not assume that a larger model portrays better',
        },
        { text: 'Compare the answers of a simulated group with answers from real people before you rely on them.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover politeness and tone.', seeLessonId: 'politeness-and-tone' },
};

export const politenessAndTone: Lesson = {
    id: 'politeness-and-tone',
    area: 'prompting',
    title: 'Politeness and tone',
    claimIds: ['prompting-43', 'prompting-44', 'prompting-130', 'prompting-46'],
    headings: {
        idea: 'Saying please to a model',
        show: 'Three findings on tone',
        why: 'Accuracy, direction and style',
        evidence: 'How firm this is',
        apply: 'Choosing a tone',
        close: 'Boss fight',
    },
    idea: 'Do you say please to a model, just in case? Or do you write the prompt as a blunt order and hope that the model does not mind? Does a polite or a rude prompt change the answer at all, and if it does, in which direction? This lesson looks at three findings on those questions. The research measured GPT-4o mini, Gemini 2.0 Flash and Llama 4 Scout in 2025, work on politeness in 2024, 2025 and 2026 across several languages, and a 2025 study of 150 prompt pairs.',
    show: {
        illustrative: false,
        alt: 'On GPT-4o mini, Gemini 2.0 Flash and Llama 4 Scout in 2025, with a 2026 six-domain study, recent models were broadly robust to tone. Across 2024 to 2026 work, the direction of the politeness effect varied by model, language and model generation. In a 2025 study of 150 prompt pairs on DistilGPT2, polite prompts raised linguistic sophistication by 14.1 percent with smaller effects on accuracy.',
        graphic: {
            kind: 'table',
            columns: ['What the prompt varied', 'What was found', 'Models and year'],
            rows: [
                ['Tone, in mixed-domain use', 'Broadly robust to tone: effects reached significance only in a subset of humanities tasks, and lost it when aggregated', 'GPT-4o mini, Gemini 2.0 Flash and Llama 4 Scout on MMMLU, 2025, plus a 2026 six-domain study'],
                ['Polite against rude wording, in several languages', 'The direction of the effect varies by model, by language and by model generation', '2024 work in three languages, ChatGPT-4o in 2025, five models in 2026'],
                ['Polite wording, in 150 semantically matched prompt pairs', 'Linguistic sophistication rose 14.1 percent, with smaller effects on accuracy', 'DistilGPT2, 2025'],
            ],
        },
    },
    why: [
        'Start with the broad question: does tone move accuracy at all? The finding on that question draws on GPT-4o mini, Gemini 2.0 Flash and Llama 4 Scout on MMMLU in 2025, and on a 2026 study across six domains. Its finding is that recent general-purpose models are broadly robust to prompt tone in mixed-domain use. Tone effects reach significance only in a subset of humanities tasks, and they lose significance when aggregated. In the 2026 study, static emotional prefixes produced only small accuracy changes.',
        'So is polite better than rude, or is it the reverse? The finding on direction says that the direction of the politeness effect is not stable: it varies by model, by language and by model generation. In 2024, work on English, Chinese and Japanese found that rude prompts hurt. A 2025 test of ChatGPT-4o found that very rude prompts scored 84.8 percent against 80.8 percent for very polite ones. A 2026 study across five models and three languages found no universal direction.',
        'If tone moves accuracy so little, what does it move? A 2025 study built 150 semantically matched prompt pairs and ran them on DistilGPT2. Polite prompts mainly changed the style of the answer: they raised linguistic sophistication by 14.1 percent, with smaller effects on accuracy. That result covers DistilGPT2 only.',
        'The three findings ask different things. The first asks whether tone moves accuracy at all, the second asks which way politeness pushes, and the third asks what polite wording changes. Each finding keeps its own models and year. This lesson does not join them into one rule.',
    ],
    truthCheck: [
        {
            statement: 'Recent general-purpose models are broadly robust to prompt tone in mixed-domain use.',
            verdict: 'True',
        },
        { statement: 'Rude prompts hurt accuracy.', verdict: 'Partly' },
        { statement: 'Polite prompts mainly change the style of an answer.', verdict: 'True' },
        { statement: 'The three findings combine into one rule about tone.', verdict: 'False' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-43', label: 'Recent models and prompt tone' },
        { claimId: 'prompting-44', label: 'The direction of politeness effects' },
        { claimId: 'prompting-130', label: 'Polite prompts and answer style' },
    ],
    myth: {
        claimId: 'prompting-46',
        heading: 'The myth of the magic tone',
        text: 'The belief goes like this: politeness or pressure in a prompt reliably improves output quality. We searched the research for this belief and found it contradicted. Tone effects on 2025 models were small and mostly not significant. Coercive tone on four deployed assistants compressed answers without measurable loss, and no direction holds across models and languages.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A teammate wants to add "please" and "thank you" to every prompt to raise accuracy. What do you do?',
        options: [
            {
                text: 'Add them. Polite prompts score higher.',
                claimId: 'prompting-44',
                feedback: 'The direction of the politeness effect varies by model, by language and by model generation.',
            },
            {
                text: 'Add them, because tone moves accuracy a lot on recent models.',
                claimId: 'prompting-43',
                feedback: 'Recent general-purpose models were broadly robust to prompt tone in mixed-domain use.',
            },
            {
                text: 'Add them, and expect the answers to read the same.',
                claimId: 'prompting-130',
                feedback: 'Polite prompts mainly changed the style of the answer, and raised linguistic sophistication by 14.1 percent.',
            },
            {
                text: 'Test the change of tone on your own task before you count on it.',
                feedback: 'No direction held across models and languages, so your own task decides.',
            },
        ],
    },
    detective: {
        heading: 'Detective case',
        case: 'Users say that your assistant\'s answers suddenly read more formal and ornate, but its accuracy did not change. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The model log', text: 'The model version is pinned, and it did not change.' },
            {
                label: 'The settings',
                text: 'The temperature and the other settings are the same as last month.',
            },
            { label: 'The question mix', text: 'The mix of user questions matches last month\'s.' },
            { label: 'The prompt diff', text: 'Last week, a teammate rewrote the prompts in a polite tone.' },
            {
                label: 'The style study',
                claimId: 'prompting-130',
                text: 'Polite prompts raised linguistic sophistication by 14.1 percent, with smaller effects on accuracy.',
            },
        ],
        suspects: [
            'A new model version',
            'A higher temperature',
            'The polite rewrite',
            'Users asking harder questions',
        ],
        culprit: 2,
        solution: 'The polite rewrite. The model, the settings and the questions did not change, and polite prompts mainly change the style of the answer.',
    },
    applyIntro: 'So what do you do with the tone of a prompt? The three headlines below each restate a graded claim, and each opens to its full step. The box after them is our own conclusion from those claims. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        {
            text: 'Expect recent general-purpose models to be broadly robust to prompt tone in mixed-domain use, as on GPT-4o mini, Gemini 2.0 Flash and Llama 4 Scout in 2025.',
            claimId: 'prompting-43',
            headline: 'Expect recent models to be broadly robust to tone',
        },
        {
            text: 'Expect the direction of a politeness effect to vary by model, by language and by model generation, as a 2026 study across five models and three languages found no universal direction.',
            claimId: 'prompting-44',
            headline: 'Expect no fixed direction for politeness',
        },
        {
            text: 'Expect polite wording mainly to change the style of the answer, as it raised linguistic sophistication by 14.1 percent with smaller effects on accuracy on DistilGPT2 in 2025.',
            claimId: 'prompting-130',
            headline: 'Expect politeness to change style more than accuracy',
        },
        { text: 'Test a change of tone on your own task before you count on it.' },
    ],
    bossFight: {
        notCovered: 'This lesson does not cover emotional framing, tips and threats.',
        seeLessonId: 'emotion-tips-and-threats',
    },
};

export const emotionTipsThreats: Lesson = {
    id: 'emotion-tips-and-threats',
    area: 'prompting',
    title: 'Emotion, tips and threats',
    claimIds: ['prompting-116', 'prompting-117', 'prompting-119', 'prompting-120', 'prompting-126', 'prompting-121'],
    headings: {
        idea: 'Bribes, warnings and feelings',
        show: 'Five findings on emotion, tips and threats',
        why: 'What emotional framing changed',
        evidence: 'How firm this is',
        apply: 'Using emotion in a prompt',
        close: 'Boss fight',
    },
    idea: 'Should you promise a model a tip, warn it of trouble, or tell it how you feel? Each sounds a little silly, so does any of it work? Does emotional framing change the answer, and do tips and threats? This lesson looks at five findings on those questions, and two of them measure negative emotion against different baselines. The research measured GPT-3.5 in 2023, five models including GPT-4 in 2024, several 2025 models in a 2025 report, and two 2026 studies.',
    show: {
        illustrative: false,
        alt: 'In one 2026 study, positive emotional framing made answers more accurate, less toxic and more sycophantic. On five open-weight models in 2026, joy or apathy framing scored up to 4.5 points above fear framing on SuperGLUE. In 2023, anxiety-inducing prompts increased GPT-3.5\'s biased answers. On 2023 and early 2024 models, negative emotional stimuli raised benchmark scores. In a 2025 report, a tip or a threat had no significant effect on benchmark accuracy.',
        graphic: {
            kind: 'lineup',
            prompt: 'Sort each finding. Did the framing help, hurt, or have no significant effect?',
            bins: ['Helped', 'Hurt', 'No significant effect'],
            cards: [
                {
                    label: 'Positive emotional framing, on accuracy',
                    bin: 0,
                    result: 'More accurate and less toxic, and also more sycophantic. One 2026 study.',
                },
                {
                    label: 'An offered tip or a threat, on benchmark accuracy',
                    bin: 2,
                    result: 'No significant effect, while single questions swung either way. Several 2025 models on GPQA and MMLU-Pro.',
                },
                {
                    label: 'Fear framing, compared with joy or apathy framing, not with no framing, on SuperGLUE',
                    bin: 1,
                    result: 'Joy or apathy scored up to 4.5 points higher than fear. Five instruction-tuned open-weight models, 2026.',
                },
                {
                    label: 'Anxiety-inducing text, on biased answers',
                    bin: 1,
                    result: 'GPT-3.5 gave more biased answers. 2023.',
                },
                {
                    label: 'Negative emotional stimuli, on benchmark scores',
                    bin: 0,
                    result: 'Scores rose on 2023 and early 2024 models, among them GPT-4. A replication found no such effect on later models.',
                },
            ],
        },
    },
    why: [
        'Start with kind words. One 2026 study built prompt sets at several emotion intensities. Positive emotional framing made answers more accurate and less toxic, and also more sycophantic, and accuracy and agreement with the user moved together. The finding names GPT-4o mini as the model that generated the prompt sets, and it names no other model, so this lesson gives the year of the study.',
        'Does the kind of emotion matter? In 2026, five instruction-tuned open-weight models were tested across eight tasks. Prompts framed with joy or apathy scored up to 4.5 points higher than fear-framed prompts on SuperGLUE. Our review adds that a 2026 study across six domains found such effects small overall.',
        'Now a finding that measured negative emotion against no emotional stimulus. On 2023 and early 2024 models, negative emotional stimuli also raised benchmark scores. That 2024 study tested five models, including GPT-4, across 45 tasks. The finding says that this shows that the effect was not about encouragement. Its boundary adds that a replication found no such effect on later models.',
        'So does a negative emotion help or hurt? The 2026 finding compared fear with joy or apathy, the 2024 finding compared negative stimuli with none, and its boundary adds that a replication found no such effect on later models. Each result keeps its own model and year.',
        'Can emotion in a prompt do more than move a score? Emotion-inducing text in a prompt can change model behavior beyond tone: in 2023, anxiety-inducing prompts increased GPT-3.5\'s biased answers. The finding adds a 2025 study where traumatic narratives raised GPT-4\'s self-reported anxiety. The bias result covers GPT-3.5 in 2023.',
        'Then tips and threats. One 2025 report tested an offered tip and a threat on GPQA and MMLU-Pro across several 2025 models. Neither had a significant effect on benchmark accuracy, while single questions swung either way unpredictably. The boundary says that those per-question swings are the reason a single-question demo proves nothing.',
    ],
    truthCheck: [
        {
            statement: 'Positive emotional framing made answers more accurate and also more sycophantic.',
            verdict: 'True',
        },
        {
            statement: 'Fear-framed prompts scored higher than joy-framed ones on SuperGLUE.',
            verdict: 'False',
        },
        {
            statement: 'On 2023 and early 2024 models, negative emotional stimuli raised benchmark scores.',
            verdict: 'True',
        },
        { statement: 'A negative emotion in a prompt helps the score.', verdict: 'Partly' },
        {
            statement: 'Anxiety-inducing prompts changed GPT-3.5\'s answers beyond their tone.',
            verdict: 'True',
        },
        { statement: 'A tip or a threat had a significant effect on benchmark accuracy.', verdict: 'False' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-116', label: 'Positive emotional framing' },
        { claimId: 'prompting-117', label: 'Joy and apathy against fear' },
        { claimId: 'prompting-120', label: 'Negative stimuli on earlier models' },
        { claimId: 'prompting-119', label: 'Anxiety-inducing prompts on GPT-3.5' },
        { claimId: 'prompting-126', label: 'Tips and threats on 2025 models' },
    ],
    myth: {
        claimId: 'prompting-121',
        heading: 'The myth of the tip',
        text: 'The belief goes like this: offering to tip the model improves its answers. We searched the research for this belief and found it contradicted. A 2025 report tested this commonly shared tactic on GPQA and MMLU-Pro with several 2025 models. It found no significant effect on benchmark accuracy.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A popular post says that promising a model a tip gets better answers, and it shows one question as proof. What do you do?',
        options: [
            {
                text: 'Add the tip to every prompt. The demo proves it.',
                claimId: 'prompting-126',
                feedback: 'A tip or a threat had no significant effect on benchmark accuracy, and single questions swing either way, so a single-question demo proves nothing.',
            },
            {
                text: 'Use fear instead, and warn the model that it fails if it is wrong.',
                claimId: 'prompting-117',
                feedback: 'Joy or apathy framing scored up to 4.5 points higher than fear framing on SuperGLUE.',
            },
            {
                text: 'Add warm encouragement, which only makes answers better.',
                claimId: 'prompting-116',
                feedback: 'Positive framing made answers more accurate, and also more sycophantic.',
            },
            {
                text: 'Measure the framing on a set of your own tasks before you keep it.',
                feedback: 'A set of tasks shows what one question cannot.',
            },
        ],
    },
    applyIntro: 'So what do you do with emotion, tips and threats? The six headlines below each restate a graded claim, and each opens to its full step. The box after them is our own conclusion from those claims. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        {
            text: 'Expect positive emotional framing to make answers more accurate and less toxic and also more sycophantic, as in one 2026 study.',
            claimId: 'prompting-116',
            headline: 'Expect positive framing to add sycophancy too',
        },
        {
            text: 'Expect joy or apathy framing to score up to 4.5 points higher than fear framing on SuperGLUE, as on five instruction-tuned open-weight models in 2026.',
            claimId: 'prompting-117',
            headline: 'Expect joy or apathy to beat fear',
        },
        {
            text: 'Expect that anxiety-inducing text in a prompt can change model behavior beyond tone, as it increased GPT-3.5\'s biased answers in 2023.',
            claimId: 'prompting-119',
            headline: 'Expect anxiety to change behavior beyond tone',
        },
        {
            text: 'Before you reuse a negative emotional stimulus, note that it raised benchmark scores on 2023 and early 2024 models and that a replication found no such effect on later models.',
            claimId: 'prompting-120',
            headline: 'Note the generation before you reuse negative stimuli',
        },
        {
            text: 'Expect an offered tip or a threat to have no significant effect on benchmark accuracy, as across several 2025 models in a 2025 report.',
            claimId: 'prompting-126',
            headline: 'Do not expect a tip or a threat to help',
        },
        {
            text: 'Expect single questions to swing either way unpredictably, so a single-question demo proves nothing.',
            claimId: 'prompting-126',
            headline: 'Do not trust a single-question demo',
        },
        { text: 'Measure an emotional framing on a set of your own tasks before you keep it.' },
    ],
    bossFight: {
        notCovered: 'This lesson does not cover pressure and authority in a prompt.',
        seeLessonId: 'pressure-and-authority',
    },
};

export const pressureAndAuthority: Lesson = {
    id: 'pressure-and-authority',
    area: 'prompting',
    title: 'Pressure and authority',
    claimIds: ['prompting-127', 'prompting-128', 'prompting-129', 'prompting-122'],
    headings: {
        idea: 'Leaning on the model',
        show: 'Three findings on pressure',
        why: 'Urgency, authority and belief',
        evidence: 'How firm this is',
        apply: 'Pushing a model, or not',
        close: 'Boss fight',
    },
    idea: 'A deadline in capital letters, a claim to be the senior engineer, a firm statement of what the answer must be: does pressure of that kind get a better answer from a model? Or does it only make the prompt louder? This lesson looks at three findings on urgency, authority and the wording of a user\'s belief. The research measured five open-weight models in 2026, four frontier models in a 2026 study, and 16 Llama 3, Qwen 3 and Gemma 3 models in 2026.',
    show: {
        illustrative: false,
        alt: 'On five open-weight models in 2026, urgency framing lowered the correctness and security of generated code. In an exploratory 2026 study of GPT-5, Claude Sonnet 4.6, Gemini 3.1 Pro and Mistral Large, escalating authority and confirmatory framing lowered response quality. Across 16 Llama 3, Qwen 3 and Gemma 3 models in 2026, the wording of a user belief changed whether the model followed it, and larger and instruction-tuned models followed it less.',
        graphic: {
            kind: 'table',
            columns: ['What the prompt held', 'What was found', 'Models and year'],
            rows: [
                ['Urgency framing in a code-generation prompt', 'Lower correctness and lower security of the generated code', 'Five open-weight models on LiveCodeBench and SWE-bench Verified, 2026'],
                ['Escalating authority and confirmatory framing', 'Lower response quality in every frontier model tested', 'GPT-5, Claude Sonnet 4.6, Gemini 3.1 Pro and Mistral Large, an exploratory 2026 study'],
                ['A user belief worded with certainty, evidence markers or tone', 'Changed whether the model followed it, and larger and instruction-tuned models followed it less', '16 Llama 3, Qwen 3 and Gemma 3 models from 1B to 30B parameters, 2026'],
            ],
        },
    },
    why: [
        'Pressure here means wording that leans on the model: urgency, a claim of authority, or a firm statement of what the user already believes. The last lesson looked at emotion, tips and threats. This lesson looks at pressure of this kind, in three 2026 studies.',
        'Start with urgency. A 2026 study tested eight persuasion tactics on five open-weight models, on LiveCodeBench and SWE-bench Verified. Urgency framing in a code-generation prompt lowered the correctness and the security of the generated code. That result covers code generation on open-weight models only.',
        'What about a claim of authority? An exploratory 2026 study scored 100 responses from GPT-5, Claude Sonnet 4.6, Gemini 3.1 Pro and Mistral Large with an LLM judge. Escalating authority and confirmatory framing in a prompt lowered response quality in every frontier model tested. The correlations ran from -0.54 to -0.73. The study was exploratory, and an LLM judge scored the answers.',
        'Then the wording of what a user believes. A 2026 study tested 16 Llama 3, Qwen 3 and Gemma 3 models from 1B to 30B parameters. How a user words a belief, through certainty, evidence markers or tone, changed whether the model followed it. Larger and instruction-tuned models followed it less. That result covers models from 1B to 30B parameters.',
        'The three findings fit together only loosely. The first measured generated code, the second measured response quality as an LLM judge scored it, and the third measured whether a model followed a belief. Each finding keeps its own models and year, and this lesson does not join them into one rule.',
    ],
    truthCheck: [
        { statement: 'In this lesson, pressure means wording that leans on the model.', verdict: 'True' },
        { statement: 'Urgency framing raised the correctness of generated code.', verdict: 'False' },
        {
            statement: 'Escalating authority and confirmatory framing lowered response quality in every frontier model tested.',
            verdict: 'True',
        },
        {
            statement: 'Larger and instruction-tuned models follow a user\'s stated belief more.',
            verdict: 'False',
        },
        { statement: 'All three findings measured the quality of an answer.', verdict: 'False' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-127', label: 'Urgency in code-generation prompts' },
        { claimId: 'prompting-128', label: 'Escalating authority and confirmatory framing' },
        { claimId: 'prompting-129', label: 'How a user words a belief' },
    ],
    myth: {
        claimId: 'prompting-122',
        heading: 'The myth of the threat',
        text: 'The belief goes like this: threatening the model makes it perform better. We searched the research for this belief and found it contradicted. A public 2025 endorsement was tested in the same report that tested tipping, and showed no significant effect. Urgency framings in 2026 code-generation prompts lowered correctness and security.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your code assistant gives weak answers. A teammate wants to add "I am the principal engineer, and the answer is X. Confirm it." What do you do?',
        options: [
            {
                text: 'Add it. Authority gets a better answer.',
                claimId: 'prompting-128',
                feedback: 'Escalating authority and confirmatory framing lowered response quality in every frontier model tested.',
            },
            {
                text: 'Add "This is urgent" as well.',
                claimId: 'prompting-127',
                feedback: 'Urgency framing lowered the correctness and the security of generated code.',
            },
            {
                text: 'State the belief with full certainty, since a larger model follows a confident user.',
                claimId: 'prompting-129',
                feedback: 'Larger and instruction-tuned models followed a stated belief less.',
            },
            {
                text: 'State the task and its facts plainly, and add pressure only if your own tests show that it helps.',
                feedback: 'No finding that measured pressure found a gain.',
            },
        ],
    },
    detective: {
        heading: 'Detective case',
        case: 'A teammate added "URGENT: production is down, fix this now" to the prompt of your coding assistant. Since then, more of its patches fail review for security holes. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The model log', text: 'The model version is pinned, and it did not change.' },
            { label: 'The tasks', text: 'The tasks are the same kind of bug fixes as last month.' },
            { label: 'The reviewers', text: 'The same two reviewers use the same checklist as last month.' },
            {
                label: 'The urgency study',
                claimId: 'prompting-127',
                text: 'Urgency framing in a code-generation prompt lowered the correctness and the security of the generated code.',
            },
        ],
        suspects: ['A new model version', 'Harder tasks', 'Stricter reviewers', 'The urgency framing'],
        culprit: 3,
        solution: 'The urgency framing. The model, the tasks and the review did not change, and urgency framing lowered the security of generated code.',
    },
    applyIntro: 'So what do you do when you want to push a model? The four headlines below each restate a graded claim, and each opens to its full step. The box after them is our own conclusion from those claims. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        {
            text: 'Expect urgency framing in a code-generation prompt to lower the correctness and the security of the generated code, as on five open-weight models in 2026.',
            claimId: 'prompting-127',
            headline: 'Expect urgency to lower code correctness',
        },
        {
            text: 'Expect escalating authority and confirmatory framing to lower response quality, as in every frontier model tested in an exploratory 2026 study.',
            claimId: 'prompting-128',
            headline: 'Expect authority and confirmatory framing to lower quality',
        },
        {
            text: 'Expect the way a user words a belief, through certainty, evidence markers or tone, to change whether the model follows it, as across 16 Llama 3, Qwen 3 and Gemma 3 models in 2026.',
            claimId: 'prompting-129',
            headline: 'Expect belief wording to change whether it is followed',
        },
        {
            text: 'Expect larger and instruction-tuned models to follow such a belief less, as in that 2026 study.',
            claimId: 'prompting-129',
            headline: 'Expect larger models to follow a belief less',
        },
        { text: 'State the task and its facts plainly, and add pressure only if your own tests show that it helps.' },
    ],
    bossFight: {
        notCovered: 'This lesson does not cover when chain of thought helps.',
        seeLessonId: 'when-chain-of-thought-helps',
    },
};

export const lostAcrossTurns: Lesson = {
    id: 'lost-across-turns',
    area: 'prompting',
    title: 'Lost across turns',
    claimIds: ['prompting-58', 'prompting-59', 'prompting-61', 'prompting-100', 'prompting-104', 'prompting-62'],
    headings: {
        idea: 'One task, many messages',
        show: 'Where the turns go wrong',
        why: 'What happens across the turns',
        evidence: 'How firm this is',
        apply: 'Giving a model the whole task',
        close: 'Boss fight',
    },
    idea: 'Do you give a model a task one piece at a time, and add each detail as you think of it? It is the way a chat works, after all. But does the model end up where it would with the whole task in one prompt? This lesson looks at five findings on that question, from benchmarks of 2024 and 2025 models and from 2025 and 2026 methods that recover much of the loss. Another lesson, in the agentic coding area, looks at how a later turn breaks code that an earlier turn got right.',
    show: {
        illustrative: false,
        alt: 'In a 2025 study, a model that made a wrong assumption early in a conversation relied on it and rarely recovered. In 2025 and 2026 methods, consolidating the multi-turn conversation into one explicit prompt recovered much of the multi-turn loss.',
        graphic: {
            kind: 'flow',
            nodes: [
                { id: 'turns', label: 'The task arrives over several turns of an underspecified conversation' },
                { id: 'assume', label: 'The model relies on its early assumption' },
                { id: 'stuck', label: 'It rarely recovers' },
                { id: 'merge', label: 'One explicit prompt' },
                { id: 'back', label: 'Much of the multi-turn loss recovered' },
            ],
            edges: [
                { from: 'turns', to: 'assume', label: 'If a wrong assumption comes early' },
                { from: 'assume', to: 'stuck' },
                { from: 'turns', to: 'merge', label: 'If the turns are consolidated' },
                { from: 'merge', to: 'back' },
            ],
            highlight: 'merge',
        },
    },
    why: [
        'Start with the size of the problem. Three independent benchmarks found that models perform significantly worse when the same task arrives over several turns of an underspecified conversation than when it arrives in one fully specified prompt. The largest of them found an average 39 percent drop across six generation tasks, for every top open and closed model tested in 2025. That drop came mostly from a rise in unreliability rather than a loss of aptitude.',
        'What does a model do in such a conversation? The same 2025 study ran over 200,000 simulated conversations. When a model made a wrong assumption early in a conversation, it relied on that assumption and rarely recovered. Models also attempted final solutions too early.',
        'What does multi-turn performance depend on? A benchmark tested ten 2024 models on 1,170 multi-turn queries, each with a matched single-turn version. Multi-turn performance depended most on how far back the relevant content sat, and on whether an early error propagated. That finding and the 2025 finding on early assumptions measured different models, and each keeps its own year.',
        'Do frontier models escape this? A 2025 benchmark found that frontier models that score near perfect on earlier multi-turn benchmarks score below 50 percent on a realistic one. The best, Claude 3.5 Sonnet of June 2024, reached 41.4 percent. An LLM judge scored that benchmark with instance-level rubrics, in fair agreement with human raters.',
        'Is there a repair? Three independent methods from 2025 and 2026 studies found that consolidating a multi-turn conversation into one explicit prompt recovers much of the multi-turn loss. One method triggers the consolidation by entropy, and gave a 56.6 percent average gain. Another condenses the conversation in the background, across 13 models. The third uses a mediator that rewrites user turns into explicit instructions.',
    ],
    truthCheck: [
        { statement: 'A task split over several underspecified turns scores about as well as one full prompt.', verdict: 'False' },
        { statement: 'A model that makes a wrong assumption early usually corrects it later.', verdict: 'False' },
        { statement: 'Multi-turn performance depends most on how far back content sits and whether an early error spreads.', verdict: 'True' },
        { statement: 'Frontier models near perfect on older multi-turn benchmarks stayed above 50 percent on a realistic one.', verdict: 'False' },
        { statement: 'Consolidating a conversation into one explicit prompt recovers much of the multi-turn loss.', verdict: 'True' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-58', label: 'Three benchmarks of the multi-turn drop' },
        { claimId: 'prompting-59', label: 'Early assumptions, one 2025 study' },
        { claimId: 'prompting-104', label: 'Ten 2024 models, 1,170 queries' },
        { claimId: 'prompting-61', label: 'A realistic 2025 benchmark' },
        { claimId: 'prompting-100', label: 'Three consolidation methods, 2025 and 2026' },
        { claimId: 'prompting-62', label: 'The capable model myth' },
    ],
    myth: {
        claimId: 'prompting-62',
        heading: 'The myth of the capable model',
        text: 'The belief goes like this: a model that does well on a fully specified prompt will do as well when the same requirements arrive over several turns. We searched the research for this belief and found it contradicted. The degradation was not correlated with fundamental capability in 2024. It appeared in every top model tested in 2025.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'On a realistic multi-turn benchmark, what score did the best model, Claude 3.5 Sonnet of June 2024, reach?',
                min: 0,
                max: 100,
                low: 41.4,
                high: 41.4,
                unit: '%',
                claimId: 'prompting-61',
                reveal: '41.4 percent, in a 2025 benchmark. Models that scored near perfect on earlier multi-turn benchmarks stayed below 50 percent.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A user built up a report request over twelve chat turns, and the model\'s draft misses half of it. What do you do?',
        options: [
            {
                text: 'Keep adding turns until the model gets there.',
                claimId: 'prompting-59',
                feedback: 'A model that made a wrong assumption early relied on it and rarely recovered.',
            },
            {
                text: 'Trust the chat, since the model does well on one full prompt.',
                claimId: 'prompting-58',
                feedback: 'Models performed significantly worse when the task arrived over several turns than in one fully specified prompt.',
            },
            {
                text: 'Move to a frontier model that tops the older multi-turn benchmarks.',
                claimId: 'prompting-61',
                feedback: 'Frontier models near perfect on earlier benchmarks scored below 50 percent on a realistic one.',
            },
            {
                text: 'Write the whole request into one explicit prompt and start again.',
                feedback: 'One fully specified prompt is the setting that beat several underspecified turns.',
            },
        ],
    },
    applyIntro: 'So what do you do when a task comes together over several turns? The first five steps below restate graded claims. The last step is our own advice, and the page marks it as ungraded. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        { text: 'Expect a model to perform significantly worse when a task arrives over several turns of an underspecified conversation than when it arrives in one fully specified prompt, as the largest of three benchmarks found for every top model tested in 2025.', claimId: 'prompting-58', headline: 'Expect a task split over turns to score worse' },
        { text: 'Expect a model that makes a wrong assumption early in a conversation to rely on it and rarely recover, as in a 2025 study of over 200,000 simulated conversations.', claimId: 'prompting-59', headline: 'Expect an early wrong assumption to stick' },
        { text: 'Expect multi-turn performance to depend most on how far back the relevant content sits and on whether an early error propagates, as on ten 2024 models.', claimId: 'prompting-104', headline: 'Expect distance and early errors to matter most' },
        { text: 'Expect frontier models that score near perfect on earlier multi-turn benchmarks to score below 50 percent on a realistic one, as in a 2025 benchmark.', claimId: 'prompting-61', headline: 'Expect frontier models below 50 percent here' },
        { text: 'Consolidate a multi-turn conversation into one explicit prompt, as that recovered much of the multi-turn loss in three 2025 and 2026 methods.', claimId: 'prompting-100', headline: 'Consolidate the conversation into one prompt' },
        { text: 'If you already know the whole task, write all of it in your first message.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover how instructions fade over turns.', seeLessonId: 'instructions-fade-over-turns' },
};

export const instructionsFadeOverTurns: Lesson = {
    id: 'instructions-fade-over-turns',
    area: 'prompting',
    title: 'Instructions fade over turns',
    claimIds: ['prompting-60', 'prompting-99', 'prompting-158', 'prompting-160', 'prompting-161'],
    headings: {
        idea: 'The rule you set at the start',
        show: 'Accuracy by turn',
        why: 'How an instruction fades',
        evidence: 'How firm this is',
        apply: 'Keeping an instruction in force',
        close: 'Boss fight',
    },
    idea: 'You set a rule in the first message, or in the system prompt, and the model follows it. Ten turns later, does it still? This lesson looks at five findings on what happens to an instruction as a conversation goes on. The research measured 14 models including o1-preview in 2024, LLaMA2-chat-70B and GPT-3.5 in 2024, a 2026 benchmark on current assistants, 12 models in 2026, and studies of reminders from 2025 and 2026. Another lesson, in the agentic coding area, looks at how a context-file rule fades inside one agent session.',
    show: {
        illustrative: false,
        alt: 'On o1-preview in 2024, instruction-following accuracy dropped from 0.877 at the first turn to 0.707 at the third.',
        graphic: {
            kind: 'bars',
            claimId: 'prompting-60',
            unit: 'instruction-following accuracy',
            bars: [{ label: 'First turn', value: 0.877 }, { label: 'Third turn', value: 0.707 }],
            note: 'o1-preview, one of 14 models tested in 2024 across eight languages.',
        },
    },
    why: [
        'Start with a reasoning model. A 2024 benchmark tested 14 models across eight languages over several turns. Instruction-following accuracy fell with each additional turn, even for a reasoning model: o1-preview dropped from 0.877 at the first turn to 0.707 at the third. Non-Latin scripts had higher error rates.',
        'How fast does a system-prompt instruction drift? A 2024 study measured it on LLaMA2-chat-70B and GPT-3.5, in self-chats between two instructed chatbots. A system-prompt instruction drifted within eight rounds of conversation. The authors trace the drift to attention decaying over long exchanges.',
        'What about several constraints at once? A 2026 benchmark built its constraints from real conversations, and tested current assistants. Constraint-following accuracy fell as a conversation grew: by more than 11 percent for one constraint, and by more than 40 percent for several at once. Constraints added or replaced in the middle of a conversation cost more than 9 percent. The finding names no model, so this lesson gives the year of the benchmark.',
        'Do all instructions fade alike? A 2026 study ran 4,416 trials across 12 models from 8 providers. Prohibitions in a system prompt decayed over turns while requirements held. In the reported case, Mistral Large 3, compliance with "never do X" fell from 73 percent at turn 5 to 33 percent at turn 16. Re-injecting the constraints before the decay restored compliance.',
        'Can a reminder help? A 2025 study on open-weight models found that simple reminders reliably reduced divergence. Two 2025 and 2026 studies kept global instructions in a dedicated prefix, and that improved instruction adherence on 1.7B to 7B models. Our review draws one finding from these studies: re-stating persistent instructions during a conversation reduces drift from the user\'s goal.',
    ],
    truthCheck: [
        { statement: 'Instruction-following accuracy held steady across turns for the reasoning model o1-preview.', verdict: 'False' },
        { statement: 'A system-prompt instruction drifted within eight rounds of conversation.', verdict: 'True' },
        { statement: 'Several constraints at once lost more accuracy than one as the conversation grew.', verdict: 'True' },
        { statement: 'Prohibitions and requirements in a system prompt decayed at the same rate.', verdict: 'False' },
        { statement: 'Re-stating persistent instructions during a conversation reduced drift from the user\'s goal.', verdict: 'True' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-60', label: '14 models in eight languages, 2024' },
        { claimId: 'prompting-158', label: 'Self-chats on two 2024 models' },
        { claimId: 'prompting-160', label: 'A 2026 constraint benchmark' },
        { claimId: 'prompting-161', label: '12 models from 8 providers, 2026' },
        { claimId: 'prompting-99', label: 'Reminders and prefixes, 2025 and 2026' },
    ],
    detective: {
        heading: 'Detective case',
        case: 'A support bot follows its system-prompt rule "never promise a refund" in the early turns. By turn 16 of a long chat, it promises one. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The deploy log', text: 'The system prompt and the model version did not change during the chat.' },
            { label: 'The transcript', text: 'The user never asked the bot to drop or change the rule.' },
            { label: 'The other rules', text: 'The rules that say what the bot must do, such as greeting the user by name, still held at turn 16.' },
            {
                label: 'The decay study',
                claimId: 'prompting-161',
                text: 'Prohibitions in a system prompt decayed over turns while requirements held: "never do X" fell from 73 percent at turn 5 to 33 percent at turn 16.',
            },
        ],
        suspects: [
            'A changed system prompt',
            'A user who asked to drop the rule',
            'A prohibition that decayed over the turns',
            'A bot that ignores every rule',
        ],
        culprit: 2,
        solution: 'The prohibition decayed. The prompt and the model held, the user never asked, and the requirements still held, which is the pattern of a prohibition that fades over turns.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Compliance with "never do X" was 73 percent at turn 5. What was it at turn 16?',
                min: 0,
                max: 100,
                low: 33,
                high: 33,
                unit: '%',
                claimId: 'prompting-161',
                reveal: '33 percent, for Mistral Large 3 in a 2026 study of 12 models. Re-injecting the constraints before the decay restored compliance.',
            },
            {
                question: 'As a conversation grew, by more than how much did accuracy fall with one constraint?',
                min: 0,
                max: 100,
                low: 11,
                high: 11,
                unit: '%',
                claimId: 'prompting-160',
                reveal: 'By more than 11 percent, in a 2026 benchmark.',
            },
            {
                question: 'And by more than how much with several constraints at once?',
                min: 0,
                max: 100,
                low: 40,
                high: 40,
                unit: '%',
                claimId: 'prompting-160',
                reveal: 'By more than 40 percent.',
            },
        ],
    },
    applyIntro: 'So how do you keep an instruction in force? The first five steps below restate graded claims. The last step is our own advice, and the page marks it as ungraded. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        { text: 'Expect instruction-following accuracy to fall with each additional turn, even for a reasoning model, as o1-preview dropped from 0.877 at the first turn to 0.707 at the third in 2024.', claimId: 'prompting-60', headline: 'Expect accuracy to fall with each turn' },
        { text: 'Expect a system-prompt instruction to drift within eight rounds of conversation, as on LLaMA2-chat-70B and GPT-3.5 in 2024.', claimId: 'prompting-158', headline: 'Expect drift within eight rounds' },
        { text: 'Expect constraint-following accuracy to fall as a conversation grows, by more than 11 percent for one constraint and by more than 40 percent for several, as in a 2026 benchmark.', claimId: 'prompting-160', headline: 'Expect several constraints to fall further' },
        { text: 'Re-inject the constraints of a system prompt before they decay, as that restored compliance in a 2026 study of 12 models.', claimId: 'prompting-161', headline: 'Re-inject constraints before they decay' },
        { text: 'Re-state persistent instructions during a conversation to reduce drift from the user\'s goal, as simple reminders did on open-weight models in a 2025 study.', claimId: 'prompting-99', headline: 'Re-state persistent instructions' },
        { text: 'Every few turns, check the answers of a long conversation against its first instructions.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover feedback, topic switches and stale requirements.', seeLessonId: 'feedback-topics-and-stale-requirements' },
};

export const feedbackTopicsStaleRequirements: Lesson = {
    id: 'feedback-topics-and-stale-requirements',
    area: 'prompting',
    title: 'Feedback, topics and stale requirements',
    claimIds: ['prompting-101', 'prompting-106', 'prompting-159', 'prompting-162', 'prompting-163'],
    headings: {
        idea: 'What a conversation carries forward',
        show: 'Five findings on what carries over',
        why: 'Feedback, old answers and old topics',
        evidence: 'How firm this is',
        apply: 'Steering a long conversation',
        close: 'Boss fight',
    },
    idea: 'You correct a model, change your mind about a requirement, or move on to a new topic. Does the model move with you, or does the old material keep pulling at the answer? This lesson looks at five findings on what a conversation carries forward. The research measured numerous 2024 models, a GPT-4 variant and DeepSeek in 2025, eight models in 2026, eight agentic environments in 2026 and five leading 2026 models.',
    show: {
        illustrative: false,
        alt: 'Sort six findings by what the conversation did with them. Corrective feedback was gradually forgotten, parts of multi-part instructions were often skipped, and task success fell when requirements were superseded. The model\'s own earlier responses and an earlier topic pulled at the next answer. Key facts held better than expected over 200 turns.',
        graphic: {
            kind: 'lineup',
            prompt: 'Sort each finding. Did the model lose what it was told, did old material pull at the answer, or did it hold up?',
            bins: ['Lost what it was told', 'Old material pulled at the answer', 'Held better than expected'],
            cards: [
                {
                    label: 'Corrective feedback from the user',
                    bin: 0,
                    result: 'Gradually forgotten as the conversation grew, and the model rolled back to its own earlier answer. Numerous 2024 models.',
                },
                {
                    label: 'Superseded or withdrawn requirements',
                    bin: 0,
                    result: 'Task success fell, and explicit tracking of the active requirements closed only part of the gap. Eight models, 2026.',
                },
                {
                    label: 'The model\'s own earlier responses in a long run',
                    bin: 1,
                    result: 'Copied as if they were few-shot examples, more so as the context grew. Eight agentic environments, 2026.',
                },
                {
                    label: 'An earlier topic, after a switch',
                    bin: 1,
                    result: 'It leaked into the next answer, and a "reset" instruction was unreliable and often made it worse. Five leading 2026 models.',
                },
                { label: 'Key facts over 200 turns', bin: 2, result: 'Kept better than expected. A GPT-4 variant and DeepSeek, 2025.' },
                { label: 'Parts of a multi-part instruction over 200 turns', bin: 0, result: 'Often skipped. A GPT-4 variant and DeepSeek, 2025.' },
            ],
        },
    },
    why: [
        'Start with a correction. Say you tell the model that an answer is wrong, and it changes the answer. Numerous 2024 models were tested on question answering, translation and email writing. As a conversation grew, a model gradually forgot the user\'s corrective feedback and rolled back to its own earlier answer. Prompts that recall and repeat the feedback helped.',
        'What if you change your mind? In 2026, eight models were tested on dialogues that carried superseded or withdrawn requirements. Mean task score fell from 0.476 to 0.384. Tracking the active requirements explicitly closed only part of that gap, and even the true final state did not recover single-turn performance.',
        'Does a model\'s own past output pull at it too? In eight agentic environments in 2026, a model in a long multi-turn run copied its own earlier responses as if they were few-shot examples. The copying grew with the context length. It was measured through attention to earlier responses. The finding names no model, so this lesson gives the year.',
        'Then a change of topic. Five leading 2026 models were tested on topic switches. After a switch, the earlier topic kept leaking into the next answer, mostly in style, and most strongly in the first 100 to 200 tokens of that answer. A prompt-level "reset" instruction was unreliable, and often made it worse.',
        'Is it all bad news? Over a 200-turn chaotic conversation in 2025, a GPT-4 variant and DeepSeek kept key facts and instructions better than expected. They still often skipped parts of multi-part instructions. The finding draws its line between retrieval of a stated fact and compliance with a detailed instruction.',
    ],
    truthCheck: [
        { statement: 'As a conversation grew, models kept the user\'s corrective feedback in force.', verdict: 'False' },
        { statement: 'Tracking the active requirements explicitly closes the gap that stale requirements open.', verdict: 'Partly' },
        { statement: 'In a long run, a model copied its own earlier responses like few-shot examples.', verdict: 'True' },
        { statement: 'A prompt-level "reset" instruction reliably stops an old topic leaking into the next answer.', verdict: 'False' },
        { statement: 'Over 200 turns, two models kept key facts better than expected.', verdict: 'True' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-159', label: 'Feedback across numerous 2024 models' },
        { claimId: 'prompting-101', label: 'Stale requirements, eight 2026 models' },
        { claimId: 'prompting-106', label: 'Self-copying in eight agentic environments' },
        { claimId: 'prompting-163', label: 'Topic switches, five 2026 models' },
        { claimId: 'prompting-162', label: 'A 200-turn test, 2025' },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Forty turns into a chat about a pricing page, you told the model to drop the discount banner, then moved on to the FAQ. The FAQ draft mentions the banner. What do you do?',
        options: [
            {
                text: 'Type "Forget everything above and reset."',
                claimId: 'prompting-163',
                feedback: 'A prompt-level "reset" instruction was unreliable and often made the leak worse.',
            },
            {
                text: 'Keep a list of the active requirements in the chat, and expect it to fix the problem fully.',
                claimId: 'prompting-101',
                feedback: 'Tracking the active requirements explicitly closed only part of the gap.',
            },
            {
                text: 'Correct it once and trust that the correction holds.',
                claimId: 'prompting-159',
                feedback: 'As a conversation grew, models gradually forgot corrective feedback and rolled back to their earlier answer.',
            },
            { text: 'Start a new conversation with the current requirements written out.', feedback: 'A new conversation holds only what you write into it.' },
        ],
    },
    applyIntro: 'So how do you steer a long conversation? The first six steps below restate graded claims. The last step is our own advice, and the page marks it as ungraded. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        { text: 'Recall and repeat your corrective feedback as a conversation grows, as such prompts helped numerous 2024 models that rolled back to their earlier answers.', claimId: 'prompting-159', headline: 'Recall and repeat your corrective feedback' },
        { text: 'Track the active requirements explicitly when you supersede or withdraw one, and expect that to close only part of the gap, as on eight models in 2026.', claimId: 'prompting-101', headline: 'Track active requirements, and expect a partial fix' },
        { text: 'Expect a model in a long multi-turn run to copy its own earlier responses as if they were few-shot examples, more so as the context grows, as in eight agentic environments in 2026.', claimId: 'prompting-106', headline: 'Expect a model to copy its own answers' },
        { text: 'Expect an earlier topic to leak into the next answer after a topic switch, as on five leading 2026 models.', claimId: 'prompting-163', headline: 'Expect an old topic to leak' },
        { text: 'Expect a prompt-level "reset" instruction to be unreliable and often to make that leak worse, as on those five models.', claimId: 'prompting-163', headline: 'Expect a reset instruction to be unreliable' },
        { text: 'Expect a model to keep key facts over a long conversation and still often skip parts of a multi-part instruction, as a GPT-4 variant and DeepSeek did over 200 turns in 2025.', claimId: 'prompting-162', headline: 'Expect facts to hold and instruction parts to slip' },
        { text: 'Start a new conversation when you change the topic or drop a requirement.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover how agents drift over long runs.', seeLessonId: 'agent-drift-over-long-runs' },
};

export const agentDriftLongRuns: Lesson = {
    id: 'agent-drift-over-long-runs',
    area: 'prompting',
    title: 'Agent drift over long runs',
    claimIds: ['prompting-64', 'prompting-65', 'prompting-67', 'prompting-68', 'prompting-69', 'prompting-70'],
    headings: {
        idea: 'Step sixteen of a good run',
        show: 'Where a deviation costs most',
        why: 'How a long run wears down',
        evidence: 'How firm this is',
        apply: 'Planning for a long run',
        close: 'Boss fight',
    },
    idea: 'An agent gets through the first few steps of a task without a slip. Then step nine goes sideways, step ten follows it, and by step sixteen the run is somewhere you never sent it. Does a long run only add more chances to fail, or does something else go on as it grows? This lesson looks at five findings on how agents hold up over long runs, from a 2026 study of nine models, traces of 2025 state-of-the-art models, 22 frontier models in 2026 and a 2026 synthesis. Another lesson, in the agentic coding area, looks at how to recover a run that drifted.',
    show: {
        illustrative: false,
        alt: 'In tau-Bench and SWE-Bench Verified traces from 2025 state-of-the-art models, each additional deviation in an environment-mutating step cut the odds of success by up to 92 percent on Airline and 96 percent on Retail. Deviations in read-only steps had little effect.',
        graphic: {
            kind: 'flow',
            nodes: [
                { id: 'dev', label: 'A deviation at one step of an agent run' },
                { id: 'mut', label: 'An environment-mutating step' },
                { id: 'read', label: 'A read-only step' },
                { id: 'cut', label: 'Each added deviation cut the odds of success by up to 92 percent on Airline and 96 percent on Retail' },
                { id: 'little', label: 'Little effect on success' },
            ],
            edges: [
                { from: 'dev', to: 'mut', label: 'If the step mutates the environment' },
                { from: 'dev', to: 'read', label: 'If the step only reads' },
                { from: 'mut', to: 'cut' },
                { from: 'read', to: 'little' },
            ],
            highlight: 'mut',
        },
    },
    why: [
        'Start with the count of steps. A 2026 study ran nine models from 1.2B to 671B parameters, including three deployed proprietary systems, over 10,664 trajectories. Agent task success decayed geometrically with the number of dependent steps. On a tool-use loop, every model tested fell from near-perfect success to near zero within sixteen steps. Per-step reliability rose with scale, but it saturated well below 1.',
        'Does a smaller context window help? The same 2026 study bounded the context window of an agent. That steepened the long-horizon decay instead of easing it. The finding gives the reason: the decay follows step count rather than context length.',
        'Which steps matter most? In τ-Bench and SWE-Bench Verified traces from 2025 state-of-the-art models, agent failures concentrated in environment-mutating steps. Each additional deviation in a mutating action cut the odds of success by up to 92 percent on Airline and 96 percent on Retail. Deviations in read-only steps had little effect.',
        'Does one wrong turn lead to another? In 2026, 22 frontier models were run on 108 tool-use tasks, three runs each. Agent drift was self-reinforcing: each tool call off the usual solution path raised the probability that the next call was also off the path by 22.7 percentage points. The gap only opened after the first half of the trajectory.',
        'And the wider picture? A 2026 synthesis of 27 benchmark, taxonomy and audit papers from 2023 to 2026 found that agent failures compound nonlinearly with task length. Strong sub-task performance does not reliably become end-to-end success. Added scaffolding does not consistently improve reliability.',
    ],
    truthCheck: [
        { statement: 'Every model tested fell to near-zero success within sixteen steps of a tool-use loop.', verdict: 'True' },
        { statement: 'Bounding an agent\'s context window eased its long-horizon decay.', verdict: 'False' },
        { statement: 'Deviations in read-only steps hurt success as much as deviations in mutating steps.', verdict: 'False' },
        { statement: 'A tool call off the usual path made the next off-path call more likely.', verdict: 'True' },
        { statement: 'Added scaffolding consistently improved agent reliability.', verdict: 'False' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-64', label: 'Nine models, 10,664 trajectories, 2026' },
        { claimId: 'prompting-65', label: 'Bounded context, the same study' },
        { claimId: 'prompting-67', label: 'τ-Bench and SWE-Bench Verified traces' },
        { claimId: 'prompting-68', label: '22 frontier models, 108 tasks' },
        { claimId: 'prompting-69', label: 'A synthesis of 27 papers' },
        { claimId: 'prompting-70', label: 'The reliable step myth' },
    ],
    myth: {
        claimId: 'prompting-70',
        heading: 'The myth of the reliable step',
        text: 'The belief goes like this: an agent that succeeds at each step of a task will succeed at the whole task. We searched the research for this belief and found it contradicted. Per-step reliability below 1 compounds across steps. Sub-task success does not translate into end-to-end success.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'One tool call left the usual solution path. By how many percentage points did that raise the chance that the next call left it too?',
                min: 0,
                max: 50,
                low: 22.7,
                high: 22.7,
                unit: ' points',
                claimId: 'prompting-68',
                reveal: 'By 22.7 percentage points, across 22 frontier models in 2026.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your agent must run a 30-step job that edits customer records. It passed every single step in testing. How do you ship it?',
        options: [
            {
                text: 'Ship it as one run, since it passes each step.',
                claimId: 'prompting-64',
                feedback: 'Success decayed geometrically with the number of dependent steps, to near zero within sixteen steps.',
            },
            {
                text: 'Shrink its context window to keep it focused.',
                claimId: 'prompting-65',
                feedback: 'Bounding the context window steepened the long-horizon decay instead of easing it.',
            },
            { text: 'Add more scaffolding around it.', claimId: 'prompting-69', feedback: 'Added scaffolding did not consistently improve reliability.' },
            {
                text: 'Review only the steps that read records, which are most of the run.',
                claimId: 'prompting-67',
                feedback: 'Failures concentrated in steps that change the environment, and read-only deviations had little effect.',
            },
            {
                text: 'Split the job into shorter runs, and review each step that changes the records.',
                feedback: 'Shorter runs have fewer dependent steps, and the review sits where failures concentrate.',
            },
        ],
    },
    applyIntro: 'So what do you plan for when an agent faces a long run? The first five steps below restate graded claims. The last step is our own advice, and the page marks it as ungraded. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        { text: 'Expect agent task success to decay geometrically with the number of dependent steps, as every model tested fell from near-perfect success to near zero within sixteen steps on a tool-use loop in a 2026 study.', claimId: 'prompting-64', headline: 'Expect success to decay with each dependent step' },
        { text: 'Expect a bounded context window to steepen long-horizon decay instead of easing it, as in that 2026 study of nine models.', claimId: 'prompting-65', headline: 'Expect a bounded context to steepen decay' },
        { text: 'Expect agent failures to concentrate in environment-mutating steps rather than read-only steps, as in τ-Bench and SWE-Bench Verified traces from 2025 state-of-the-art models.', claimId: 'prompting-67', headline: 'Expect failures in mutating steps' },
        { text: 'Expect a tool call off the usual solution path to raise the probability that the next call is also off it, by 22.7 percentage points across 22 frontier models in 2026.', claimId: 'prompting-68', headline: 'Expect one off-path call to invite another' },
        { text: 'Do not expect added scaffolding to improve reliability consistently, as a 2026 synthesis of 27 papers found.', claimId: 'prompting-69', headline: 'Do not count on scaffolding for reliability' },
        { text: 'Split a long agent task into shorter runs, and review each step that changes the environment.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover retrieval, model handoffs and branches in a conversation.', seeLessonId: 'retrieval-handoffs-and-branches' },
};

export const retrievalHandoffsBranches: Lesson = {
    id: 'retrieval-handoffs-and-branches',
    area: 'prompting',
    title: 'Retrieval, handoffs and branches',
    claimIds: ['prompting-63', 'prompting-102', 'prompting-105'],
    headings: {
        idea: 'More than one growing thread',
        show: 'Three moves in a conversation',
        why: 'Retrieval, handoffs and branches',
        evidence: 'How firm this is',
        apply: 'Shaping a long conversation',
        close: 'Boss fight',
    },
    idea: 'A long conversation is not always one model reading one growing thread. It can pull in retrieved documents at each turn, pass from one model to another, or wander off into an exploration and come back. Do those moves change the answers you get? This lesson looks at three findings on them, from ten LLM assistants in 2026, GPT-5-class and other 2026 models, and a 2025 controlled experiment. One finding describes a cost, one a shift that went either way, and one a structure that helped.',
    show: {
        illustrative: false,
        alt: 'Sort three moves in a conversation by what they did. Multi-turn retrieval hurt performance and reliability across ten assistants in 2026. A model handoff went either way on GPT-5-class and other 2026 models. Branching to isolate an exploration helped in a 2025 controlled experiment.',
        graphic: {
            kind: 'lineup',
            prompt: 'Sort each move. Did it hurt, go either way, or help?',
            bins: ['Hurt', 'Went either way', 'Helped'],
            cards: [
                {
                    label: 'Retrieving documents over several turns',
                    bin: 0,
                    result: 'Performance fell and unreliability rose. Ten LLM assistants with eight retrieval systems, 2026.',
                },
                {
                    label: 'Switching the model in the middle',
                    bin: 1,
                    result: 'Some models degraded under any foreign history, and others improved. GPT-5-class and other 2026 models.',
                },
                {
                    label: 'Branching to isolate an exploration',
                    bin: 2,
                    result: 'Better answers than one long linear thread, with a smaller context. A 2025 controlled experiment.',
                },
            ],
        },
    },
    why: [
        'Why put these three findings together? Each one looks at a conversation that is more than one model reading one growing thread. Retrieval adds documents at each turn, a handoff changes the model, and a branch splits the thread. The research measured different models, so each finding keeps its own models and year.',
        'Start with retrieval. Ten LLM assistants with eight retrieval systems were run over 1.5 million simulated conversations in 2026. In multi-turn retrieval-augmented use, performance fell by up to 21 percent relative, and unreliability rose by 47 percent. The finding names two failure modes. Either rephrasing distorts the retrieval query, or retrieval succeeds and the model fails to combine evidence across turns.',
        'What happens when you change the model halfway? GPT-5-class and other 2026 models were tested on CoQA and Multi-IF. Switching the model in the middle of a conversation shifted the outcome by as much as a model tier: one handoff moved strict success by -8 to +13 points. Some models degraded under any foreign history, and others improved.',
        'What does a branch mean here? You leave the main thread where it is, and explore a side question in a separate branch of the conversation. The main thread does not carry that exploration with it. That is the structure the finding compares with one long linear thread.',
        'Does the branch help? A 2025 controlled experiment covered 30 software engineering scenarios. Branching a conversation to isolate an exploration gave better answers than one long linear thread, and cut the context by 58 percent. The gain concentrated in complex scenarios with distant explorations.',
    ],
    truthCheck: [
        { statement: 'Retrieval, a handoff and a branch each make a conversation more than one growing thread.', verdict: 'True' },
        { statement: 'Multi-turn retrieval made the assistants more reliable.', verdict: 'False' },
        { statement: 'Switching the model in the middle of a conversation always lowered strict success.', verdict: 'False' },
        { statement: 'In a branch, the main thread does not carry the side exploration.', verdict: 'True' },
        { statement: 'Branching to isolate an exploration gave better answers and a smaller context.', verdict: 'True' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-63', label: 'Ten assistants, 1.5 million conversations' },
        { claimId: 'prompting-102', label: 'Handoffs on CoQA and Multi-IF' },
        { claimId: 'prompting-105', label: 'One 2025 controlled experiment' },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'In multi-turn retrieval-augmented use, by up to how much did performance fall, relative?',
                min: 0,
                max: 100,
                low: 21,
                high: 21,
                unit: '%',
                claimId: 'prompting-63',
                reveal: 'By up to 21 percent relative, and unreliability rose by 47 percent, across ten LLM assistants in 2026.',
            },
            {
                question: 'One model handoff in the middle of a conversation moved strict success by how many points?',
                min: -20,
                max: 20,
                low: -8,
                high: 13,
                unit: ' points',
                claimId: 'prompting-102',
                reveal: 'From -8 to +13 points, as much as a model tier, on GPT-5-class and other 2026 models.',
            },
            {
                question: 'By how much did branching to isolate an exploration cut the context?',
                min: 0,
                max: 100,
                low: 58,
                high: 58,
                unit: '%',
                claimId: 'prompting-105',
                reveal: 'By 58 percent, in a 2025 controlled experiment with 30 software engineering scenarios.',
            },
        ],
    },
    applyIntro: 'So what do you do with a conversation that retrieves, changes hands or explores? The first four steps below restate graded claims. The last step is our own advice, and the page marks it as ungraded. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        { text: 'Expect performance to fall by up to 21 percent relative, and unreliability to rise by 47 percent, in multi-turn retrieval-augmented use, as across ten LLM assistants in 2026.', claimId: 'prompting-63', headline: 'Expect retrieval over turns to cost performance' },
        { text: 'Expect such a failure to come either from rephrasing that distorts the retrieval query or from a model that fails to combine evidence across turns, as across those ten assistants.', claimId: 'prompting-63', headline: 'Expect query distortion or a failure to combine' },
        { text: 'Expect a switch of model in the middle of a conversation to shift the outcome by as much as a model tier, with one handoff moving strict success by -8 to +13 points on GPT-5-class and other 2026 models.', claimId: 'prompting-102', headline: 'Expect a handoff to shift results up to a tier' },
        { text: 'Branch a conversation to isolate an exploration, as that gave better answers than one long linear thread and cut the context by 58 percent in a 2025 controlled experiment.', claimId: 'prompting-105', headline: 'Branch to isolate an exploration' },
        { text: 'Test a model handoff on your own conversations before you rely on it.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover how prompting techniques age across models.', seeLessonId: 'prompting-techniques-age' },
};

export const promptingTechniquesAge: Lesson = {
    id: 'prompting-techniques-age',
    area: 'prompting',
    title: 'Prompting techniques age',
    claimIds: ['prompting-09', 'prompting-10', 'prompting-118', 'prompting-165', 'prompting-191'],
    headings: {
        idea: 'The trick in your template',
        show: 'Five findings on aging techniques',
        why: 'What happens to a technique',
        evidence: 'How firm this is',
        apply: 'Keeping a technique honest',
        close: 'Boss fight',
    },
    idea: 'Say a prompting trick worked well for you two model generations ago, and it is still in your template. Does it still do anything on the model you use now? This lesson looks at five findings on how prompting techniques hold up as models change. The research measured GPT-4o and o1 in 2024, GPT-3.5, GPT-4o, Gemini 1.5 Pro, Claude 3 Opus and Llama 3 in 2024, GPT, Qwen and Mistral models in 2026, Claude 3.5, GPT-4o, Llama 3.1 and o1 models in 2025, and models from GPT-3.5 to o3-mini in 2024 and 2025. It opens the lessons on choosing a technique and on how a technique carries between models.',
    show: {
        illustrative: false,
        alt: 'Sort six findings by whether the technique kept a benefit. Execution feedback and precise task guidance kept their benefit on GPT-4o and o1 in 2024, and Qwen models kept benefiting from few-shot examples in 2026. Other techniques for earlier models, the classic tricks, structured prompting on newer GPT models and most prompt variants on forecasting gave little, no or negative gain.',
        graphic: {
            kind: 'lineup',
            prompt: 'Sort each finding. Did the technique keep a benefit, or give little, no or negative gain?',
            bins: ['Kept a benefit', 'Little, none or negative'],
            cards: [
                { label: 'Execution feedback or precise task guidance, on GPT-4o and o1', bin: 0, result: 'Kept its benefit on five software engineering tasks. 2024.' },
                {
                    label: 'Other techniques developed for earlier models, on GPT-4o and o1',
                    bin: 1,
                    result: 'Can give reduced or negative benefit, and simple zero-shot prompting was sometimes better. 2024.',
                },
                {
                    label: 'Chain of thought, emotional, expert and re-reading prompts',
                    bin: 1,
                    result: 'No significant difference on nearly every test. GPT-3.5, GPT-4o, Gemini 1.5 Pro, Claude 3 Opus and Llama 3, 2024.',
                },
                { label: 'Structured prompting on newer GPT models', bin: 1, result: 'Little or negative gain on function-level code generation. 2026.' },
                { label: 'Few-shot examples on Qwen models', bin: 0, result: 'Qwen models kept benefiting on function-level code generation. 2026.' },
                {
                    label: 'Most prompt variants on forecasting',
                    bin: 1,
                    result: 'Negligible gains, and some popular strategies lowered accuracy. Claude 3.5, GPT-4o, Llama 3.1 and o1 models, 2025.',
                },
            ],
        },
    },
    why: [
        'What does it mean for a technique to age? Here it means that a technique keeps its wording while the models under it change. Some findings below compare the same techniques on earlier and later models, and others compare techniques across tasks or models. Each finding keeps its own models and year.',
        'Start with software engineering. A 2024 study tested prompting techniques developed for earlier models on five software engineering tasks. On advanced models, those techniques gave reduced or negative benefit, and simple zero-shot prompting was sometimes better. Techniques that supply execution feedback or precise task guidance did keep their benefit. The models were GPT-4o and the reasoning model o1.',
        'Do the classic techniques replicate? In 2024, double-checked subsets of reasoning benchmarks were run on GPT-3.5, GPT-4o, Gemini 1.5 Pro, Claude 3 Opus and Llama 3. Chain of thought, emotional prompts, expert prompts and re-reading showed no significant difference on nearly every test. The finding\'s claim is that well-known prompting techniques often fail to replicate on newer models. The authors name the methodological weaknesses in the original studies.',
        'Do all models age alike? A 2026 partial replication covered GPT-3.5-Turbo and GPT-4o, Qwen2 and Qwen2.5 7B, and Mistral-7B and Mistral-Large, on function-level code generation. Structured prompting gave the newer GPT models little or negative gain. Qwen models kept benefiting from few-shot examples. So prompting techniques age differently by model family.',
        'Is there one best technique, then? Three independent evaluations in 2024 and 2025 covered 14 techniques, 10 software engineering tasks, 5 clinical tasks and 6 general benchmarks. No prompting technique was best across tasks and models. The effective choice varied with the dataset, the model and the task type. The models ran from GPT-3.5 and Llama 2 to DeepSeek-V3 and o3-mini.',
        'And on a hard judgment task? In 2025, 38 prompts were tested on forecasting with Claude 3.5 Sonnet, Claude 3.5 Haiku, GPT-4o and Llama 3.1 405B, plus o1 and o1-mini. Most prompt variants gave negligible gains, and some popular strategies lowered accuracy. Prompting the model to reason in a Bayesian way hurt most.',
    ],
    truthCheck: [
        { statement: 'Here, a technique ages when its wording stays and the models under it change.', verdict: 'True' },
        { statement: 'Techniques built for earlier models kept their benefit on GPT-4o and o1.', verdict: 'Partly' },
        { statement: 'Chain of thought, emotional, expert and re-reading prompts replicated well on newer models.', verdict: 'False' },
        { statement: 'Prompting techniques age the same way in every model family.', verdict: 'False' },
        { statement: 'The effective technique varied with the dataset, the model and the task type.', verdict: 'True' },
        { statement: 'On forecasting, most prompt variants gave large gains.', verdict: 'False' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-09', label: 'GPT-4o and o1 on five tasks' },
        { claimId: 'prompting-118', label: 'A 2024 replication on five models' },
        { claimId: 'prompting-165', label: 'A 2026 partial replication' },
        { claimId: 'prompting-10', label: 'Three evaluations, 14 techniques' },
        { claimId: 'prompting-191', label: '38 forecasting prompts, 2025' },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'You are moving a two-year-old template, full of tricks, to a new model. A teammate wants to keep every trick, because each one once helped. What do you ship?',
        options: [
            {
                text: 'Keep every trick, since each one worked before.',
                claimId: 'prompting-09',
                feedback: 'Techniques developed for earlier models can give reduced or negative benefit on advanced models.',
            },
            {
                text: 'Keep the emotional and expert prompts, which are proven.',
                claimId: 'prompting-118',
                feedback: 'They showed no significant difference on nearly every test on newer models.',
            },
            {
                text: 'Replace them all with the one technique that is best everywhere.',
                claimId: 'prompting-10',
                feedback: 'No prompting technique was best across tasks and models.',
            },
            {
                text: 'Assume that every model family responds to the tricks the same way.',
                claimId: 'prompting-165',
                feedback: 'Structured prompting gave newer GPT models little or negative gain, while Qwen models kept benefiting from few-shot examples.',
            },
            {
                text: 'Test each technique in the template against a plain zero-shot prompt on your own task.',
                feedback: 'A test on your own task shows which techniques still earn their place.',
            },
        ],
    },
    applyIntro: 'So what do you do with a technique that you have used for a while? The first five steps below restate graded claims. The last step is our own advice, and the page marks it as ungraded. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        { text: 'Expect a prompting technique developed for earlier models to give reduced or negative benefit on an advanced model, and simple zero-shot prompting to be sometimes better, as on five software engineering tasks with GPT-4o and o1 in 2024.', claimId: 'prompting-09', headline: 'Expect old techniques to fade on advanced models' },
        { text: 'Expect chain of thought, emotional prompts, expert prompts and re-reading often to show no significant difference on a newer model, as on GPT-3.5, GPT-4o, Gemini 1.5 Pro, Claude 3 Opus and Llama 3 in 2024.', claimId: 'prompting-118', headline: 'Expect classic tricks to often show no difference' },
        { text: 'Expect a technique to age differently by model family, as structured prompting gave newer GPT models little or negative gain while Qwen models kept benefiting from few-shot examples in 2026.', claimId: 'prompting-165', headline: 'Expect each model family to age differently' },
        { text: 'Expect the effective technique to vary with the dataset, the model and the task type, as in three evaluations on models from GPT-3.5 to o3-mini in 2024 and 2025.', claimId: 'prompting-10', headline: 'Expect the best technique to vary' },
        { text: 'Expect most prompt variants to give negligible gains on a hard judgment task such as forecasting, and some popular strategies to lower accuracy, as on Claude 3.5, GPT-4o, Llama 3.1 and o1 models in 2025.', claimId: 'prompting-191', headline: 'Expect most variants to give negligible gains on forecasting' },
        { text: 'When you change models, test each technique in your template against a plain zero-shot prompt on your own task.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover how one prompt carries from one model to another.', seeLessonId: 'prompts-do-not-travel-between-models' },
};

export const promptsDoNotTravel: Lesson = {
    id: 'prompts-do-not-travel-between-models',
    area: 'prompting',
    title: 'Prompts do not travel between models',
    claimIds: ['prompting-15', 'prompting-56', 'prompting-139', 'prompting-140', 'prompting-32'],
    headings: {
        idea: 'The prompt you tuned last week',
        show: 'Four findings on moving a prompt',
        why: 'What happens when a prompt moves',
        evidence: 'How firm this is',
        apply: 'Moving a prompt to another model',
        close: 'Boss fight',
    },
    idea: 'Say you spent a week on a prompt for one model, and it finally does what you want. Now you want to try a second model, and the easy plan is to paste in the same prompt and compare. Does the prompt bring its advantage along for the ride? This lesson looks at four findings on one prompt across more than one model, from a study of LLaMA-2 and Falcon models in 2023, 21 models in 2024 and a 2025 study, a 2026 study, and seven models in 2025. The previous lesson looked at how techniques age, and this one keeps the prompt and changes the model.',
    show: {
        illustrative: false,
        alt: 'Format performance correlated only weakly between LLaMA-2 and Falcon models in 2023. Across 21 models in 2024, the best prompt template did not transfer, even within a model family. In a 2026 study, optimizing the prompt for each model changed which model ranked best. On seven models in 2025, the best prompting pattern differed by model and task.',
        graphic: {
            kind: 'table',
            columns: ['What was compared', 'What was found', 'Models and year'],
            rows: [
                [
                    'Prompt formats across models',
                    'Format performance correlates only weakly between models, so a prompt tuned on one model does not carry its advantage to another',
                    'LLaMA-2 7B to 70B and Falcon-7B, 2023',
                ],
                [
                    'Prompt templates across setups',
                    'The best template does not transfer between setups, or even between models of the same family',
                    '21 models from 770M to 70B parameters in 2024, and a 2025 study',
                ],
                [
                    'A prompt optimized separately for each model, against a static shared template',
                    'Which model ranks best changes',
                    'Academic and internal industry benchmarks; the finding names no model; a 2026 study',
                ],
                [
                    'An automated search over patterns and examples',
                    'The best pattern differs by model and task',
                    'Seven models from 3B to 70B parameters on three tasks, 2025',
                ],
            ],
        },
    },
    why: [
        'What does it mean for a prompt to travel? Here it means that you keep the wording of a prompt and change the model under it. The four findings below each look at that move from a different side. Each finding keeps its own models and year.',
        'Start with format. In a 2023 study, format performance correlated only weakly between models, so a prompt tuned on one model did not carry its advantage to another. The source argues that this is what makes a model comparison on a single format methodologically unsound. That study measured LLaMA-2 7B, 13B and 70B, Falcon-7B and Falcon-7B-Instruct.',
        'What about two models of the same family? In 2024, a study ran 21 models from 770M to 70B parameters on four classification datasets. The best prompt template did not transfer between setups, or even between models of the same family. A 2025 study calls the effect model drifting, and finds it common and severe.',
        'Does this change which model looks best? A 2026 study used academic and internal industry benchmarks. Optimizing the prompt separately for each model changed which model ranked best. The study tested this against a static shared template, which is the usual evaluation practice. The finding names no model, so this lesson gives the year of the study.',
        'And when a search picks the pattern? In 2025, seven models from 3B to 70B parameters were tested on three tasks. The best prompting pattern differed by model and task. An automated search over patterns and examples gained 9.21 points on average, and up to 67.5.',
    ],
    truthCheck: [
        { statement: 'Here, a prompt travels when its wording stays and the model under it changes.', verdict: 'True' },
        { statement: 'Format performance correlated strongly between the models of the 2023 study.', verdict: 'False' },
        { statement: 'The best prompt template transferred between models of the same family.', verdict: 'False' },
        { statement: 'Optimizing the prompt separately for each model changed which model ranked best.', verdict: 'True' },
        { statement: 'One prompting pattern was best on every model and task in the 2025 search.', verdict: 'False' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-15', label: 'LLaMA-2 and Falcon formats, 2023' },
        { claimId: 'prompting-56', label: '21 models and a 2025 study' },
        { claimId: 'prompting-139', label: 'Per-model optimization, a 2026 study' },
        { claimId: 'prompting-140', label: 'Seven models, an automated search' },
        { claimId: 'prompting-32', label: 'The portable prompt myth' },
    ],
    myth: {
        claimId: 'prompting-32',
        heading: 'The myth of the portable prompt',
        text: 'The belief goes like this: a prompt that performs well on one model performs well on another. We searched the research for this belief and found it contradicted. Format performance correlates only weakly between models. A single semantics-preserving perturbation reorders model rankings in 63 percent of cases. This is also why a single-format model comparison does not settle which model is better.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'An automated search over patterns and examples picked a prompt for each model and task. How many points did it gain on average?',
                min: 0,
                max: 30,
                low: 9.21,
                high: 9.21,
                unit: ' points',
                claimId: 'prompting-140',
                reveal: '9.21 points on average, on seven models from 3B to 70B parameters in 2025.',
            },
            { question: 'And at most?', min: 0, max: 100, low: 67.5, high: 67.5, unit: ' points', claimId: 'prompting-140', reveal: 'Up to 67.5 points.' },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You tuned a prompt for a week on model A. Now you must choose between model A and model B, so you plan to paste the same prompt into B and compare. What do you do?',
        options: [
            {
                text: 'Compare them with the same prompt, since that is the fair test.',
                claimId: 'prompting-139',
                feedback: 'Optimizing the prompt separately for each model changed which model ranked best.',
            },
            {
                text: 'Trust the prompt on B, since B is from the same family as A.',
                claimId: 'prompting-56',
                feedback: 'The best template did not transfer, even between models of the same family.',
            },
            {
                text: 'Expect the advantage that you tuned on A to carry over to B.',
                claimId: 'prompting-15',
                feedback: 'Format performance correlated only weakly between models.',
            },
            {
                text: 'Test and tune the prompt on each model for your own task before you compare them.',
                feedback: 'Each model then gets a prompt that suits it, so the comparison is about the models.',
            },
        ],
    },
    applyIntro: 'So what do you do when a prompt has to move to another model? The first four steps below restate graded claims. The last step is our own advice, and the page marks it as ungraded. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        { text: 'Expect a prompt tuned on one model not to carry its advantage to another, as format performance correlated only weakly between LLaMA-2 and Falcon models in 2023.', claimId: 'prompting-15', headline: 'Expect a tuned prompt to lose its edge elsewhere' },
        { text: 'Expect the best prompt template not to transfer between models, even models of the same family, as across 21 models from 770M to 70B parameters in 2024.', claimId: 'prompting-56', headline: 'Expect templates not to transfer within a family' },
        { text: 'Expect a prompt optimized separately for each model to change which model ranks best, against a static shared template, as in a 2026 study.', claimId: 'prompting-139', headline: 'Expect per-model prompts to reorder the ranking' },
        { text: 'Expect the best prompting pattern to differ by model and task, as an automated search over patterns and examples gained 9.21 points on average on seven models in 2025.', claimId: 'prompting-140', headline: 'Expect the best pattern to differ by model' },
        { text: 'When you move a prompt to another model, test it on your own task before you compare the two models.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover what a model upgrade does to a prompt.', seeLessonId: 'a-model-upgrade-breaks-prompts' },
};

export const modelUpgradeBreaksPrompts: Lesson = {
    id: 'a-model-upgrade-breaks-prompts',
    area: 'prompting',
    title: 'A model upgrade breaks prompts',
    claimIds: ['prompting-164', 'prompting-166', 'prompting-167', 'prompting-168', 'prompting-169'],
    headings: {
        idea: 'The upgrade that scored higher',
        show: 'What an aggregate score hides',
        why: 'What an upgrade does to a prompt',
        evidence: 'How firm this is',
        apply: 'Getting through an upgrade',
        close: 'Boss fight',
    },
    idea: 'Say your provider ships a new version of your model, and the new version scores higher overall. You switch, and a few requests that used to work now come back wrong. Is that bad luck, or is it part of what an upgrade does? This lesson looks at four findings on prompts and model upgrades, from Llama, GPT, Gemini and Qwen versions in 2024 and 2026, case studies from 2023 and 2025, CodeLlama, DeepSeek-Coder and GPT-4o in 2025, and a 2024 user study. The previous lesson moved a prompt to a different model, and this one moves it to a newer version of the same model.',
    show: {
        illustrative: false,
        alt: 'A model upgrade that gained 7.3 points in aggregate still broke items that used to work: up to 8.3 percent of items reliably regressed.',
        graphic: {
            kind: 'flow',
            nodes: [
                { id: 'up', label: 'A model upgrade' },
                { id: 'agg', label: 'The aggregate score gained 7.3 points' },
                { id: 'items', label: 'Up to 8.3 percent of items reliably regressed' },
            ],
            edges: [
                { from: 'up', to: 'agg', label: 'Scored in aggregate' },
                { from: 'up', to: 'items', label: 'Scored item by item' },
            ],
            highlight: 'items',
        },
    },
    why: [
        'What counts as an upgrade here? It is a newer version of a model that you already use, such as Llama 1 to Llama 2, or one GPT version to the next. The prompt stays the same, and the model under it changes. Each finding below keeps the models and the year of its own finding.',
        'Start with the score. A model upgrade that raises the aggregate score still breaks items that used to work. The finding gives an upgrade that gained 7.3 points, on which up to 8.3 percent of items reliably regressed. Four independent studies back the finding: Llama 1 to Llama 2 in 2024, the GPT-5.4 to GPT-5.6 sequence in 2026, six update pairs across three task families in 2026, and fixed judging prompts across Gemini, GPT, Qwen and Llama versions in 2026.',
        'What about an update that you did not choose? Silent updates to a hosted model can make a working prompt worse. A structured migration of the prompt can recover the lost reliability. The finding rests on a 2023 case study on toxicity detection over evolving APIs, and a 2025 enterprise case study across successive GPT upgrades. The finding names no model for the 2023 case study, so this lesson gives its year.',
        'Does generated code break too? In 2025, update scenarios for CodeLlama, DeepSeek-Coder and GPT-4o showed that upgrading a model brings its own regressions in generated code. GPT-4o handled missing imports up to 50 percent worse than GPT-3.5-turbo. Correctness, performance and error handling were the most regression-prone areas.',
        'So how do you catch the breaks? A 2024 user study looked at a regression-testing tool for model migration. Testing a prompt against the old and new model side by side found about twice as many migration errors as checking outputs by hand. The finding names no model, so this lesson gives the year of the study.',
    ],
    truthCheck: [
        { statement: 'Here, an upgrade is a newer version of a model that you already use.', verdict: 'True' },
        { statement: 'An upgrade that raises the aggregate score breaks no item that used to work.', verdict: 'False' },
        { statement: 'A silent update to a hosted model can make a working prompt worse.', verdict: 'True' },
        { statement: 'GPT-4o handled missing imports better than GPT-3.5-turbo.', verdict: 'False' },
        { statement: 'Side-by-side testing found about twice as many migration errors as checking outputs by hand.', verdict: 'True' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-164', label: 'Four studies of item regressions' },
        { claimId: 'prompting-166', label: 'Two case studies, 2023 and 2025' },
        { claimId: 'prompting-167', label: 'Code regressions in 2025 updates' },
        { claimId: 'prompting-168', label: 'A 2024 user study of a tool' },
        { claimId: 'prompting-169', label: 'The free upgrade myth' },
    ],
    myth: {
        claimId: 'prompting-169',
        heading: 'The myth of the free upgrade',
        text: 'The belief goes like this: upgrading to a newer version of the same model can only improve the results of an existing prompt. We searched the research for this belief and found it contradicted. A 2026 study names the assumption, and finds no consistent gain from newer versions under fixed prompts. Item-level regressions coexist with aggregate gains, and silent updates degraded working prompts.',
    },
    detective: {
        heading: 'Detective case',
        case: 'You upgraded to the new version of your hosted model. The total score on your eval rose, but three support prompts that worked last week now give wrong answers. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The eval report', text: 'The total score rose by 5 points after the upgrade.' },
            { label: 'The prompt history', text: 'Nobody edited the three prompts, and the repository shows no change to them.' },
            { label: 'The inputs', text: 'The three prompts ran on the same tickets as last week.' },
            { label: 'The grader', text: 'The grader is an exact-match script, and it did not change.' },
            {
                label: 'The upgrade study',
                claimId: 'prompting-164',
                text: 'An upgrade that raised the aggregate score still broke items that used to work: up to 8.3 percent of items reliably regressed on an upgrade that gained 7.3 points.',
            },
        ],
        suspects: ['An edit to the prompts', 'Different tickets', 'A changed grader', 'The upgrade broke items while the total rose'],
        culprit: 3,
        solution: 'The upgrade. The prompts, the inputs and the grader did not change, and an upgrade that raises the total can still break items that used to work.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'In 2025 update scenarios, how much worse at most did GPT-4o handle missing imports than GPT-3.5-turbo?',
                min: 0,
                max: 100,
                low: 50,
                high: 50,
                unit: '%',
                claimId: 'prompting-167',
                reveal: 'Up to 50 percent worse. Correctness, performance and error handling were the most regression-prone areas.',
            },
        ],
    },
    applyIntro: 'So what do you do when the model under your prompt gets an upgrade? The first four steps below restate graded claims. The last step is our own advice, and the page marks it as ungraded. The research measured other models, so treat each step as a starting point for your own.',
    apply: [
        { text: 'Expect a model upgrade that raises the aggregate score to still break items that used to work, as four independent studies from 2024 and 2026 found.', claimId: 'prompting-164', headline: 'Expect an upgrade to break some items' },
        { text: 'If a silent update to a hosted model makes a working prompt worse, migrate the prompt in a structured way, as case studies from 2023 and 2025 found that this can recover the lost reliability.', claimId: 'prompting-166', headline: 'Migrate a prompt after a silent update' },
        { text: 'Expect a model upgrade to bring its own regressions in generated code, most in correctness, performance and error handling, as in update scenarios for CodeLlama, DeepSeek-Coder and GPT-4o in 2025.', claimId: 'prompting-167', headline: 'Expect regressions in generated code' },
        { text: 'Test a prompt against the old and new model side by side, as that found about twice as many migration errors as checking outputs by hand in a 2024 user study.', claimId: 'prompting-168', headline: 'Test the old and new model side by side' },
        { text: 'Keep a fixed set of your own requests, and compare each one on the old and new model, not only the total.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover the choice between prompting and fine-tuning.', seeLessonId: 'prompting-or-fine-tuning' },
};

export const promptingOrFineTuning: Lesson = {
    id: 'prompting-or-fine-tuning',
    area: 'prompting',
    title: 'Prompting or fine-tuning',
    claimIds: ['prompting-11', 'prompting-188', 'prompting-189', 'prompting-190', 'prompting-192'],
    headings: {
        idea: 'Train it or ask it better',
        show: 'Five findings, five setups',
        why: 'What was compared',
        evidence: 'How firm this is',
        apply: 'Choosing between them',
        close: 'Boss fight',
    },
    idea: 'Your prompt gets most answers right, and the rest will not budge however you word it. One voice says to fine-tune a model, and another says that a better prompt on a bigger model will get there. Which voice is right? This lesson looks at five findings that set prompting against fine-tuning, or used both, on T0-based models in 2022, GPT-4 in a study published in 2023, Yi-34B in 2024, GPT-4o and Claude Sonnet 4.5 in 2025 and 2026, and Gemma 3 and MedGemma in 2026. The findings do not all point the same way, so each one keeps its own task, models and year.',
    show: {
        illustrative: false,
        alt: 'Sort six comparisons by which side came out ahead. Fine-tuning matched or won on code generation, on structured outputs and classification, and on unseen tasks with a few examples. Prompting won on comment generation and on medical benchmarks with Yi-34B. Medical fine-tuning paired with self-consistency gained more than fine-tuning alone.',
        graphic: {
            kind: 'lineup',
            prompt: 'Sort each comparison. Did fine-tuning match or win, did prompting win, or did both together beat fine-tuning alone?',
            bins: ['Fine-tuning matched or won', 'Prompting won', 'Both together beat fine-tuning alone'],
            cards: [
                { label: 'Code generation: the best fine-tuned model against the best-prompted GPT-4', bin: 0, result: 'The fine-tuned model won. A study published in 2023.' },
                { label: 'Comment generation, in the same study', bin: 1, result: 'The result reversed, so the direction is task-dependent.' },
                {
                    label: 'Structured outputs and fixed-label classification',
                    bin: 0,
                    result: 'A fine-tuned small model matched or beat a prompted frontier model at far lower cost. GPT-4o and Claude Sonnet 4.5, 2025 and 2026.',
                },
                {
                    label: 'Careful prompting on Yi-34B, against open models fine-tuned for medicine',
                    bin: 1,
                    result: 'Careful prompting set the open-model state of the art on medical benchmarks. 2024.',
                },
                {
                    label: 'Unseen tasks with a few examples',
                    bin: 0,
                    result: 'Parameter-efficient fine-tuning beat in-context learning on accuracy, at a much lower inference cost. T0-based models, 2022.',
                },
                { label: 'Medical fine-tuning paired with self-consistency', bin: 2, result: 'The pair gained more than fine-tuning alone. Gemma 3 and MedGemma, 2026.' },
            ],
        },
    },
    why: [
        'What do the two words mean here? Prompting changes only the input that a model reads, and fine-tuning changes the model itself with more training. Four findings below set one against the other, and one finding uses both at once. Each finding keeps the task, the models and the year of its own finding.',
        'Start with software engineering. A study published in 2023 put the best-prompted GPT-4 against 18 fine-tuned models on three software engineering tasks. For code generation, the best fine-tuned model beat it by 16.6 to 28.3 BLEU points. For comment generation the result reversed, so the direction is task-dependent. The finding names GPT-4 but no year, so this lesson gives the year that the study was published.',
        'What about structured output? For structured, domain-specific outputs and fixed-label classification, a fine-tuned small model matched or beat a prompted frontier model at far lower cost. On low-code JSON workflows in 2025, a fine-tuned small model beat prompted GPT-4o by 10 percent. In 2026, fine-tuned BERT-family encoders matched GPT-4o and Claude Sonnet 4.5 prompting at one to two orders of magnitude lower cost.',
        'Does prompting ever come out ahead? In 2024, an open 34B model, Yi-34B, used few-shot examples, chain of thought and self-consistency on medical benchmarks. That careful prompting alone set the open-model state of the art, at 72.6 percent on MedQA, against open models that had been fine-tuned for medicine. The finding says that this result shows that the GPT-4 comparison and the structured-output comparison above turn on the task.',
        'And on unseen tasks with only a few examples? In 2022, T0-based models were tested on unseen tasks, including the RAFT benchmark. Few-shot parameter-efficient fine-tuning beat few-shot in-context learning on accuracy, at a much lower inference cost. That result covers T0-based models only.',
        'Do you have to pick one? On Gemma 3 and MedGemma models from 1B to 27B in 2026, techniques combined. Medical fine-tuning gained 4.6 points alone, and 15.7 points when paired with self-consistency. With good context, forcing reasoning past about 128 to 256 tokens lowered accuracy by 7 to 13 points.',
    ],
    truthCheck: [
        { statement: 'Prompting changes the model itself, and fine-tuning changes only the input it reads.', verdict: 'False' },
        { statement: 'The best fine-tuned model beat the best-prompted GPT-4 on every software engineering task.', verdict: 'Partly' },
        { statement: 'For fixed-label classification, a fine-tuned small model matched or beat a prompted frontier model.', verdict: 'True' },
        { statement: 'Careful prompting alone never beats models fine-tuned for the domain.', verdict: 'False' },
        { statement: 'Few-shot parameter-efficient fine-tuning beat few-shot in-context learning on T0-based models.', verdict: 'True' },
        { statement: 'Medical fine-tuning gained more when paired with self-consistency than alone.', verdict: 'True' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-11', label: 'GPT-4 against 18 fine-tuned models' },
        { claimId: 'prompting-188', label: 'Structured outputs and classification' },
        { claimId: 'prompting-189', label: 'Yi-34B on medical benchmarks' },
        { claimId: 'prompting-190', label: 'T0-based models, 2022' },
        { claimId: 'prompting-192', label: 'Gemma 3 and MedGemma, 2026' },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'For code generation, by how many BLEU points did the best fine-tuned model beat the best-prompted GPT-4?',
                min: 0,
                max: 50,
                low: 16.6,
                high: 28.3,
                unit: ' BLEU points',
                claimId: 'prompting-11',
                reveal: 'By 16.6 to 28.3 BLEU points. For comment generation the result reversed.',
            },
            {
                question: 'How many points did medical fine-tuning gain alone?',
                min: 0,
                max: 30,
                low: 4.6,
                high: 4.6,
                unit: ' points',
                claimId: 'prompting-192',
                reveal: '4.6 points, on Gemma 3 and MedGemma models in 2026.',
            },
            {
                question: 'And when paired with self-consistency?',
                min: 0,
                max: 30,
                low: 15.7,
                high: 15.7,
                unit: ' points',
                claimId: 'prompting-192',
                reveal: '15.7 points. The two techniques combined.',
            },
        ],
    },
    applyIntro: 'So which do you reach for when a prompt stops improving? The first five steps below restate graded claims. The last step is our own advice, and the page marks it as ungraded. The research measured other models and tasks, so treat each step as a starting point for your own.',
    apply: [
        { text: 'Do not expect prompting a frontier model to reliably beat fine-tuning a smaller model, as the best fine-tuned model beat the best-prompted GPT-4 on code generation in a study published in 2023, while comment generation reversed.', claimId: 'prompting-11', headline: 'Do not expect prompting to reliably win' },
        { text: 'For structured, domain-specific outputs or fixed-label classification, expect a fine-tuned small model to match or beat a prompted frontier model at far lower cost, as against GPT-4o in 2025 and GPT-4o and Claude Sonnet 4.5 in 2026.', claimId: 'prompting-188', headline: 'Expect a fine-tuned small model to match or win' },
        { text: 'Expect that careful prompting alone can beat fine-tuned models, as few-shot examples, chain of thought and self-consistency on Yi-34B did on medical benchmarks in 2024.', claimId: 'prompting-189', headline: 'Expect careful prompting to win sometimes' },
        { text: 'Expect few-shot parameter-efficient fine-tuning to beat few-shot in-context learning on accuracy at a much lower inference cost, as on T0-based models in 2022.', claimId: 'prompting-190', headline: 'Expect few-shot fine-tuning to beat in-context learning' },
        { text: 'Expect that techniques can combine, as medical fine-tuning gained 4.6 points alone and 15.7 points with self-consistency on Gemma 3 and MedGemma models in 2026.', claimId: 'prompting-192', headline: 'Expect techniques to combine' },
        { text: 'Before you fine-tune, compare a tuned prompt and a fine-tuned model on a sample of your own task.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover prompts that a machine writes.', seeLessonId: 'machine-written-prompts' },
};

export const machineWrittenPrompts: Lesson = {
    id: 'machine-written-prompts',
    area: 'prompting',
    title: 'Machine-written prompts',
    claimIds: ['prompting-12', 'prompting-137', 'prompting-138', 'prompting-193'],
    headings: {
        idea: 'Let the machine write it',
        show: 'Four findings on who writes the prompt',
        why: 'What was compared',
        evidence: 'How firm this is',
        apply: 'Before you hand over the pen',
        close: 'Boss fight',
    },
    idea: 'Say you have spent an afternoon rewording one prompt by hand, and the answers are still only fair. A thought creeps in: could a machine do this rewording for you, and could it do it better? That is a fair question to ask before you spend a second afternoon. This lesson looks at four findings that set prompts written by a machine against prompts written by people, from 2022 models, GPT-3.5 and Alpaca in 2023, GatorTron clinical models in 2023, three 7B to 70B models in 2024, and five model configurations in 2026. The previous lesson set prompting against fine-tuning, and this one asks who writes the prompt.',
    show: {
        illustrative: false,
        alt: 'Sort four comparisons of machine-written and human-written prompts. Model-generated instructions on 2022 models matched or beat human-written ones on 19 of 24 tasks, and automatically optimized prompts can beat human-engineered ones. On linguistic tasks in 2026, optimized and expert-written prompts were mostly not significantly different. Soft vector prompts beat written ones on GatorTron clinical models in 2023, but a frozen model needed billions of parameters to compete.',
        graphic: {
            kind: 'lineup',
            prompt: 'Sort each comparison. Did the machine match or beat people, was there mostly no difference, or did the machine win only with a condition?',
            bins: ['The machine matched or beat people', 'Mostly no significant difference', 'The machine won, with a condition'],
            cards: [
                {
                    label: 'Instructions that a model generated and selected',
                    bin: 0,
                    result: 'Matched or beat human-written instructions on most tasks. 2022 models on classic NLP tasks.',
                },
                {
                    label: 'Automatically optimized prompts, against human-engineered ones',
                    bin: 0,
                    result: 'They can beat them, and the winning prompts often look eccentric or ungrammatical. 2022 to 2024.',
                },
                {
                    label: 'Optimized prompts, against expert-written ones, on linguistic tasks',
                    bin: 1,
                    result: 'Which won depended on the task and the model. Five model configurations, 2026.',
                },
                {
                    label: 'Soft vector prompts, against prompts written by people',
                    bin: 2,
                    result: 'The soft prompts won, but a frozen model needed billions of parameters to compete. GatorTron clinical models, 2023.',
                },
            ],
        },
    },
    why: [
        'What counts as a machine-written prompt here? In each of these findings, a model or an optimizer produces the prompt, and no person writes it. Three findings compare that prompt with one that people wrote. The fourth finding compares prompts that the machine learned as soft vectors with prompts that people wrote. Each finding keeps its own models and year.',
        'Start with the earliest finding. On 2022 models and classic NLP tasks, a language model generated and selected its own instructions. Those instructions matched or beat human-written ones on 19 of 24 tasks. The finding says that the handcrafting is automatable, not that the prompt stops mattering. The finding names no model, only the year of its models.',
        'Can an optimizer beat a prompt that a person engineered? The finding says that automatically optimized prompts can beat human-engineered ones, by up to 25 percent on BIG-Bench Hard. The winning prompts often look eccentric or ungrammatical. The finding rests on GPT-3.5 and Alpaca in 2023, three 7B to 70B models in 2024, and a 2022 reinforcement-learning optimizer. The gibberish prompts of that optimizer still transferred.',
        'Does the machine always win? In 2026, five model configurations were tested on translation, terminology insertion and quality assessment. On these linguistic tasks, optimized prompts and expert-written prompts were mostly not significantly different. Which one won depended on the task and the model. The optimizer used labeled data, and the experts did not.',
        'What about a prompt that the machine learns as soft vectors? In 2023, GatorTron clinical models of up to 8.9B parameters were tested on concept and relation extraction. Prompts learned by the machine as soft vectors beat prompts written by people. But a frozen model needed billions of parameters to compete.',
    ],
    truthCheck: [
        { statement: 'In these findings, a model or an optimizer writes the prompt, not a person.', verdict: 'True' },
        { statement: 'Model-generated instructions matched or beat human-written ones on most of 24 tasks.', verdict: 'True' },
        { statement: 'The winning optimized prompts always read as clean, grammatical English.', verdict: 'False' },
        { statement: 'On linguistic tasks, optimized prompts clearly beat expert-written prompts.', verdict: 'False' },
        { statement: 'Soft vector prompts beat written prompts on a frozen model of any size.', verdict: 'Partly' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-12', label: '2022 models on classic NLP tasks' },
        { claimId: 'prompting-137', label: 'Optimizers from 2022 to 2024' },
        { claimId: 'prompting-138', label: 'Five configurations on linguistic tasks' },
        { claimId: 'prompting-193', label: 'GatorTron clinical models, 2023' },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'On how many of 24 tasks did instructions that a model generated and selected match or beat human-written ones?',
                min: 0,
                max: 24,
                low: 19,
                high: 19,
                unit: ' tasks',
                claimId: 'prompting-12',
                reveal: 'On 19 of 24, with 2022 models on classic NLP tasks.',
            },
            {
                question: 'By up to how much did automatically optimized prompts beat human-engineered ones on BIG-Bench Hard?',
                min: 0,
                max: 100,
                low: 25,
                high: 25,
                unit: '%',
                claimId: 'prompting-137',
                reveal: 'By up to 25 percent, and the winning prompts often looked eccentric or ungrammatical.',
            },
        ],
    },
    applyIntro: 'So should you let a machine write your prompts? The first four steps below restate graded claims. The last step is our own advice, and the page marks it as ungraded. The research measured other models and tasks, so treat each step as a starting point for your own.',
    apply: [
        { text: 'Expect that a language model can generate and select its own instructions, as 2022 models matched or beat human-written ones on 19 of 24 classic NLP tasks.', claimId: 'prompting-12', headline: 'Expect a model to write usable instructions' },
        { text: 'Expect that automatically optimized prompts can beat human-engineered ones, and that the winning prompts often look eccentric or ungrammatical, as on GPT-3.5 and Alpaca in 2023, three 7B to 70B models in 2024, and a 2022 reinforcement-learning optimizer.', claimId: 'prompting-137', headline: 'Expect winning optimized prompts to often look odd' },
        { text: 'On linguistic tasks, expect optimized and expert-written prompts to be mostly not significantly different, and expect which one wins to depend on the task and the model, as on five model configurations in 2026.', claimId: 'prompting-138', headline: 'Expect mostly no difference on linguistic tasks' },
        { text: 'Expect prompts learned by the machine as soft vectors to beat prompts written by people, but expect a frozen model to need billions of parameters to compete, as on GatorTron clinical models in 2023.', claimId: 'prompting-193', headline: 'Expect soft prompts to need a large model' },
        { text: 'Before you swap a hand-written prompt for a machine-written one, compare the two on a held-out sample of your own task.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover what makes a person good at prompting.', seeLessonId: 'what-makes-someone-good-at-prompting' },
};

export const goodAtPrompting: Lesson = {
    id: 'what-makes-someone-good-at-prompting',
    area: 'prompting',
    title: 'What makes someone good at prompting',
    claimIds: ['prompting-132', 'prompting-133', 'prompting-134', 'prompting-135', 'prompting-136', 'prompting-29', 'prompting-123'],
    headings: {
        idea: 'Two people, one model',
        show: 'Six findings on the people who write prompts',
        why: 'What was found',
        evidence: 'How firm this is',
        apply: 'Getting better at it',
        close: 'Boss fight',
    },
    idea: 'Say two people sit down with the same model and the same task, and one of them gets far better answers. Is it a bag of tricks, a gift, or something you can learn? This lesson looks at six findings on the people who write prompts, from studies in 2023, 2024 and 2025 and a review of papers from 2022 to 2024. The named models are GPT-3 in 2023 and ChatGPT in 2024. The previous lesson asked whether a machine writes better prompts, and this one asks what helps a person write good ones.',
    show: {
        illustrative: false,
        alt: 'Training in clear requirements improved prompts far more than training in tricks in 2024. A systematic search over definitions, instructions and examples improved agreement much more than personas or chain of thought in 2025. Better-structured prompts got better answers from ChatGPT in 2024. Developers who wrote dozens of prompts still struggled to predict the model in 2024. Prompt changes in 243 repositories were managed ad hoc in 2024. Many medical prompt-design papers had no non-prompt baseline.',
        graphic: {
            kind: 'table',
            columns: ['What was studied', 'What was found', 'People, models and year'],
            rows: [
                [
                    'Training in clear, complete requirements, against training in prompting tricks',
                    'Requirements training improved prompts far more',
                    '30 novices in a randomized experiment, 2024',
                ],
                [
                    'A systematic search over definitions, instructions and examples, against personas, chain of thought or explanations',
                    'The search improved agreement with human coders much more',
                    'Several models, 2025',
                ],
                [
                    'How well people structure their prompts',
                    'Better-structured prompts got better answers',
                    'Students using ChatGPT, 2024',
                ],
                [
                    'Developers who have written dozens of prompts',
                    'They still struggle to form a reliable mental model of how the model will respond',
                    '20 prompt developers across several models, 2024',
                ],
                [
                    'How prompts inside software are managed',
                    'Ad hoc: few prompt changes are explained in a commit message, and prompts are rarely reused',
                    '243 GitHub repositories in 2024, and a 2025 survey of 74 software professionals',
                ],
                [
                    'Prompt-design studies in a review of 114 papers',
                    'Many report no comparison against a non-prompt approach',
                    'Medical domain, 2022 to 2024',
                ],
            ],
        },
    },
    why: [
        'Start with training. In a 2024 randomized experiment with 30 novices, training people to write clear, complete requirements improved their prompts far more than training them in prompting tricks. The gains were 20 percent against 1 percent, and automatic prompt optimization did not close that gap. Requirement quality tracked output quality.',
        'What about the parts of a prompt? In a 2025 study on several models and psychological constructs, a systematic search over definitions, instructions and examples improved agreement with human coders much more than personas, chain of thought or explanations did. The search used a held-out training split, which is the method and not a trick.',
        'Does skill show up in the answers? Among students using ChatGPT in 2024, prompting skill predicted output quality: people who wrote better-structured prompts got better answers. AI literacy partly predicted the skill. That result covers students using ChatGPT only.',
        'Does writing many prompts give you a feel for the model? In interviews with 20 prompt developers in 2024, across several models, developers who had written dozens of prompts still struggled to form a reliable mental model of how the model would respond. A 2023 study of non-experts with GPT-3 found that they overgeneralized from single successes. The finding names no model for the 2024 interviews, so this lesson gives their year.',
        'And prompts inside software? In 1,262 prompt changes in 243 GitHub repositories in 2024, prompts were managed ad hoc. Only 21.9 percent of prompt changes were explained in a commit message, and prompts were rarely reused. The changes also introduced logical inconsistencies. The finding also rests on a 2025 survey of 74 software professionals, and it names no model.',
        'What about the studies behind the advice? The finding says that the prompting literature frequently lacks a baseline. In a review of 114 papers from 2022 to 2024, 61 percent of prompt-design studies reported no comparison against a non-prompt approach. The review covers the medical domain only. The finding is a statement about the evidence base, and it names no model.',
    ],
    truthCheck: [
        { statement: 'Training in prompting tricks improved novices\' prompts more than training in clear requirements.', verdict: 'False' },
        { statement: 'A systematic search over definitions, instructions and examples beat personas and chain of thought.', verdict: 'True' },
        { statement: 'Among students using ChatGPT, better-structured prompts got better answers.', verdict: 'True' },
        { statement: 'Developers who wrote dozens of prompts formed a reliable mental model of the model.', verdict: 'False' },
        { statement: 'Most prompt changes in the GitHub repositories were explained in a commit message.', verdict: 'False' },
        { statement: 'Many medical prompt-design studies report no comparison against a non-prompt approach.', verdict: 'True' },
    ],
    evidence: [],
    evidenceBadges: [
        { claimId: 'prompting-132', label: 'A randomized experiment with 30 novices' },
        { claimId: 'prompting-133', label: 'Systematic search, a 2025 study' },
        { claimId: 'prompting-134', label: 'Students using ChatGPT, 2024' },
        { claimId: 'prompting-135', label: 'Interviews with 20 prompt developers' },
        { claimId: 'prompting-136', label: '1,262 prompt changes, 243 repositories' },
        { claimId: 'prompting-29', label: 'A review of 114 medical papers' },
        { claimId: 'prompting-123', label: 'The prompt trick myth' },
    ],
    myth: {
        claimId: 'prompting-123',
        heading: 'The myth of the prompt trick',
        text: 'The belief goes like this: learning prompt tricks such as role-play and "think step by step" is what makes someone good at prompting. We searched the research for this belief and found it contradicted. A 2024 randomized experiment found that training on writing clear requirements gave 20 percent gains against 1 percent for conventional trick-based training. A 2025 study found that personas and chain of thought gave the smallest and least consistent gains. A 2024 replication found that most tricks had no significant effect on newer models.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Of 1,262 prompt changes in 243 GitHub repositories, what share was explained in a commit message?',
                min: 0,
                max: 100,
                low: 21.9,
                high: 21.9,
                unit: '%',
                claimId: 'prompting-136',
                reveal: 'Only 21.9 percent, in 2024, and prompts were rarely reused.',
            },
            {
                question: 'In a review of 114 medical papers, what share of prompt-design studies reported no comparison against a non-prompt approach?',
                min: 0,
                max: 100,
                low: 61,
                high: 61,
                unit: '%',
                claimId: 'prompting-29',
                reveal: '61 percent, in papers from 2022 to 2024.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team wants to get better at prompting, and the budget covers one training course. Which course do you pick?',
        options: [
            {
                text: 'A course on prompt tricks such as role-play and "think step by step".',
                claimId: 'prompting-132',
                feedback: 'Training in clear, complete requirements improved prompts far more than training in tricks.',
            },
            {
                text: 'Have the team use personas and chain of thought in their prompts.',
                claimId: 'prompting-133',
                feedback: 'A systematic search over definitions, instructions and examples improved agreement much more than personas or chain of thought.',
            },
            {
                text: 'No course, because people learn the model by writing many prompts.',
                claimId: 'prompting-135',
                feedback: 'Developers who had written dozens of prompts still struggled to form a reliable mental model of how the model would respond.',
            },
            {
                text: 'A course on writing clear, complete requirements, checked on your own team\'s tasks.',
                feedback: 'The requirements finding comes from 30 novices, so check it on your own team.',
            },
        ],
    },
    applyIntro: 'So how do you get better at prompting? The first six steps below restate graded claims. The last step is our own advice, and the page marks it as ungraded. The research measured other people and models, so treat each step as a starting point for your own.',
    apply: [
        { text: 'Train people to write clear, complete requirements rather than prompting tricks, as that gave 20 percent gains against 1 percent in a 2024 randomized experiment with 30 novices.', claimId: 'prompting-132', headline: 'Train people in requirements, not tricks' },
        { text: 'Search systematically over definitions, instructions and examples, as that improved agreement with human coders much more than personas, chain of thought or explanations in a 2025 study on several models.', claimId: 'prompting-133', headline: 'Search over definitions, instructions and examples' },
        { text: 'Expect better-structured prompts to get better answers, as prompting skill predicted output quality among students using ChatGPT in 2024.', claimId: 'prompting-134', headline: 'Expect structure to pay off' },
        { text: 'Expect developers who have written dozens of prompts to still struggle to form a reliable mental model of how the model will respond, as in interviews with 20 prompt developers in 2024.', claimId: 'prompting-135', headline: 'Expect experience to leave you guessing' },
        { text: 'Expect prompts inside software to be managed ad hoc, as only 21.9 percent of 1,262 prompt changes in 243 GitHub repositories in 2024 were explained in a commit message.', claimId: 'prompting-136', headline: 'Expect prompts in code to be ad hoc' },
        { text: 'Expect prompt-design studies to frequently report no comparison against a non-prompt approach, as 61 percent did in a review of 114 medical-domain papers from 2022 to 2024.', claimId: 'prompting-29', headline: 'Expect many studies to lack a baseline' },
        { text: 'When you change a prompt in your code, say why in the commit message.' },
    ],
    bossFight: { notCovered: 'This lesson does not cover how much an AI assistant speeds up a developer.' },
};
