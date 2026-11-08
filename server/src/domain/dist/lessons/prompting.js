"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.whatInsideChainMatters = exports.askingModernModelToReason = exports.whenChainOfThoughtHelps = void 0;
exports.whenChainOfThoughtHelps = {
    id: 'when-chain-of-thought-helps',
    area: 'prompting',
    title: 'When chain of thought helps',
    claimIds: ['prompting-01', 'prompting-02', 'prompting-03', 'prompting-04', 'prompting-80', 'prompting-82', 'prompting-33'],
    headings: {
        idea: 'The Advice on the Sticky Note',
        show: 'Where the Gain Went',
        why: 'Following the Gain Across Tasks',
        evidence: 'How Firm This Is',
        apply: 'Using It on Purpose',
        close: 'The Short Version',
    },
    idea: 'The advice fits on a sticky note: ask the model to think step by step, and the answer gets better. So does it, and on which tasks? Chain-of-thought prompting supplies worked intermediate steps as exemplars, and the first result came from 2022-era models at 540B parameters. Later studies asked where that gain goes. We start with the original result and end with the tasks where chain of thought cost accuracy.',
    show: {
        illustrative: false,
        alt: 'Chain of thought gained 54 to 68 points on GSM8K and MATH but 0 to 4.6 points on MMLU and ARC for three models in 2026. It matched direct answers on MMLU questions with no equals sign, turned flat scaling into gains on the hardest BIG-Bench tasks for 2022 models, and cut accuracy by up to 36.3 points where deliberation makes humans worse.',
        graphic: {
            kind: 'table',
            columns: ['Task', 'What chain of thought did', 'Models and year'],
            rows: [
                ['Multi-step mathematics, GSM8K and MATH', '+54 to +68 points', 'Qwen-2.5 7B and 32B, Llama-3.1-8B, 2026'],
                ['Shallow knowledge questions, MMLU and ARC', '0 to +4.6 points', 'Qwen-2.5 7B and 32B, Llama-3.1-8B, 2026'],
                ['MMLU questions with no equals sign', 'Almost exactly as accurate as answering directly', '14 models in a meta-analysis published in 2024'],
                ['The hardest BIG-Bench tasks', 'Flat scaling curves became emergent gains', 'PaLM and Codex, 2022'],
                ['Tasks where deliberation makes humans worse', 'Accuracy fell, by up to 36.3 points on one model', 'Six tasks, in a study published in 2024'],
            ],
        },
    },
    why: [
        'Start with the original result. Chain-of-thought prompting improved arithmetic, commonsense and symbolic reasoning in sufficiently large models, and the 2022 result was on models at 540B parameters. The effect is real and replicated. Its size does not transfer to later models, and another lesson covers that.',
        'On the hardest BIG-Bench tasks, chain of thought turned flat scaling curves into emergent gains for PaLM and Codex in 2022. It let those 2022 models beat the average human rater on 10 to 17 of 23 tasks. This is the same model-size boundary as the original result, measured on a different task suite.',
        'Then the question turned to where the gain goes. A meta-analysis over 100 papers plus 20 datasets across 14 models, published in 2024, found that the benefit concentrates on mathematics and logic, with much smaller gains on other task types. The ledger calls it the best-supported qualifier on the original result. A pre-registered 2026 study on Qwen-2.5 7B and 32B and Llama-3.1-8B found that the gain tracks how many serial steps a task needs. It measured +54 to +68 points on GSM8K and MATH, and 0 to +4.6 points on MMLU and ARC.',
        'Why would a knowledge test barely move? Within the same meta-analysis, on MMLU, answering directly was almost exactly as accurate as chain of thought unless the question or the response contained an equals sign. The equals sign is a proxy for symbolic execution, not a rule about prompting. Read with the 2026 result, the gain was large on multi-step mathematics and close to zero on shallow knowledge questions.',
        'The gain can also turn negative. Chain of thought reduced accuracy on tasks where deliberation makes humans worse, by up to 36.3 points absolute on one model. The study, published in 2024, drew six tasks from cognitive psychology. Three showed a clear drop and the rest were mixed, so the effect is task-shaped rather than general.',
    ],
    evidence: [
        {
            text: 'How firm is this? The ledger grades the original 2022 result and the meta-analysis strong, and the other four findings moderate. The MMLU result is one benchmark within the meta-analysis. The rows for the meta-analysis and the deliberation study name no model, so this lesson dates them by the year that they were published.',
        },
    ],
    myth: {
        claimId: 'prompting-33',
        heading: 'The Myth of Step by Step for Everything',
        text: 'The belief goes like this: asking a model to think step by step improves the answer on any task. It was true enough about 2022 models to survive as advice after it stopped being true. The ledger searched for it and found it contradicted on three fronts. The gains concentrate on mathematics and logic, deliberation-style tasks that hurt humans also lose accuracy, and reasoning models gain little while they pay the full token cost. Step by step is a request that suits some tasks, not a fix for every task.',
    },
    applyIntro: 'So when do you reach for it? The first three steps below restate graded claims as actions. The last step is our own advice, and the page marks it as ungraded. None of the steps says how large the gain will be on your model, because the rows measured other models.',
    apply: [
        { text: 'Expect the largest chain-of-thought gains on mathematics and logic, and much smaller gains on other task types, as the meta-analysis published in 2024 found.', claimId: 'prompting-02' },
        { text: 'Use chain of thought where a task needs many serial steps, and expect a gain close to zero on shallow knowledge questions, as the 2026 study on Qwen-2.5 and Llama-3.1 found.', claimId: 'prompting-80' },
        { text: 'Do not assume that chain of thought helps on tasks where deliberation makes humans worse, since it reduced accuracy on some of them in a study published in 2024.', claimId: 'prompting-04' },
        { text: 'Run your own task with and without the step-by-step request, and keep the version that scores better on your model.' },
    ],
    close: 'Chain of thought improved reasoning in sufficiently large 2022 models, and on the hardest BIG-Bench tasks it turned flat scaling curves into gains for PaLM and Codex. A meta-analysis published in 2024 found that the benefit concentrates on mathematics and logic, and a 2026 study on Qwen-2.5 and Llama-3.1 models found that it tracks how many serial steps a task needs. In a study published in 2024, it reduced accuracy on tasks where deliberation makes humans worse. This lesson does not cover what changes when a model already reasons without being asked, because another lesson covers that.',
};
exports.askingModernModelToReason = {
    id: 'asking-a-modern-model-to-reason',
    area: 'prompting',
    title: 'Asking a modern model to reason',
    claimIds: ['prompting-07', 'prompting-78', 'prompting-79', 'prompting-84'],
    headings: {
        idea: 'A Model That Already Thinks',
        show: 'The Question to Ask First',
        why: 'What Changed Between Generations',
        evidence: 'How Firm This Is',
        apply: 'Prompting the Model You Have',
        close: 'The Short Version',
    },
    idea: "Picture a prompt template that ends with the line \"Let's think step by step.\" Does that line still earn its tokens on the model that you use today? The rows in this lesson measured different generations, and their answers differ. The 2025 studies note that many recent models perform the reasoning whether or not it is requested. This lesson walks from 2023 models to the reasoning models of 2025.",
    show: {
        illustrative: false,
        alt: 'A flow: if the model already writes steps without being asked, asking for chain of thought gives marginal or no accuracy gain and costs time and tokens. If it does not, asking can still help, as it did for ChatGPT in 2023 on reasoning tasks other than arithmetic.',
        graphic: {
            kind: 'flow',
            nodes: [
                { id: 'ask', label: 'Does the model already write steps without being asked?' },
                { id: 'yes', label: 'Asking for chain of thought: marginal or no accuracy gain, more time and tokens' },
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
        'Start in 2023. Zero-shot reasoning prompts gave robust gains across six 2023 models, with GPT-4 gaining most, on knowledge and logical question-answering datasets. The models were davinci-002, davinci-003, GPT-3.5-turbo, GPT-4, Flan-T5-xxl and Cohere command, in a small-scale study. That study predates built-in reasoning models. So its result tells us about the models of 2023, not about the models that came after.',
        'A 2023 study of ChatGPT found a limit. On instruction-tuned chat models, asking for chain of thought stops helping on tasks where the model already reasons by default. Zero-shot chain of thought gave no gain on arithmetic for ChatGPT, while it still helped other reasoning tasks. The boundary is whether the model already writes steps without being asked.',
        'Now jump to the reasoning models of 2025. For models with explicit built-in reasoning, asking for chain of thought produces marginal or no accuracy gain while it significantly increases time and tokens. Two independent studies found this, both on 2025-era reasoning models. A 2025 report also found the ChatGPT pattern on recent non-reasoning models that reason unprompted.',
        'What about a non-reasoning model? On non-reasoning models, a chain-of-thought request raises the average a little and also adds answer variability. So it sometimes breaks questions that the model would otherwise get right. The 2025 report measured this on several 2024 and 2025 non-reasoning models with repeated trials. It is a statement about variance, not about the mean.',
        'Notice what the four rows have in common. Each one names the models that it measured. A result on one generation is a result on that generation, and that is why every sentence in this lesson carries its year.',
    ],
    evidence: [
        {
            text: 'How firm is this? The ledger grades all four findings moderate. The built-in reasoning result rests on two independent studies, both on 2025-era reasoning models. The ChatGPT result is from 2023, and the six-model result is a small-scale 2023 study. The variance result comes from the 2025 report, with repeated trials on several 2024 and 2025 non-reasoning models.',
        },
    ],
    applyIntro: 'So what do you do with the line at the end of the template? The first four steps below restate the graded claims as actions. The last step is our own advice, and the page marks it as ungraded. Which branch of the flow your model sits on is something that you check, not something that the rows tell you.',
    apply: [
        { text: 'Leave out the chain-of-thought request for a model with explicit built-in reasoning, since on 2025-era reasoning models it added marginal or no accuracy and more time and tokens.', claimId: 'prompting-07' },
        { text: 'Check whether your chat model already writes steps without being asked, since for ChatGPT in 2023 asking then stopped helping.', claimId: 'prompting-78' },
        { text: 'Expect more answer variability, and not only a small gain, when you add a chain-of-thought request to a non-reasoning model, as on 2024 and 2025 models.', claimId: 'prompting-79' },
        { text: 'Treat a 2023 gain from zero-shot reasoning prompts as a result on 2023 models, not as a forecast for a model with built-in reasoning.', claimId: 'prompting-84' },
        { text: 'Delete the step-by-step line from a template only after a run on your own questions shows no loss.' },
    ],
    close: 'Zero-shot reasoning prompts helped six 2023 models, and GPT-4 gained most. A 2023 study of ChatGPT found that asking stops helping where the model already reasons by default, and two studies on 2025-era reasoning models found marginal or no gain at a higher cost in time and tokens. On 2024 and 2025 non-reasoning models, the request raised the average a little and added variability. This lesson does not cover which tasks gain from chain of thought at all, because another lesson covers that.',
};
exports.whatInsideChainMatters = {
    id: 'what-inside-a-chain-matters',
    area: 'prompting',
    title: 'What inside a chain matters',
    claimIds: ['prompting-05', 'prompting-06', 'prompting-81', 'prompting-83'],
    headings: {
        idea: 'Do the Steps Have to Be Right?',
        show: 'What Changed Inside the Chain',
        why: 'Relevance, Errors and Specific Prompts',
        evidence: 'How Firm This Is',
        apply: 'Writing the Chain You Show',
        close: 'The Short Version',
    },
    idea: 'Suppose that you write a worked example for a prompt and slip a mistake into step three. How much does that cost you? It is easy to assume that a chain of thought works because its steps are correct. The studies in this lesson test that idea by changing what goes inside the chain. Each one names its models and its year, so read each result for the models that it measured.',
    show: {
        illustrative: false,
        alt: 'Invalid exemplar steps kept 80 to 90 percent of the benefit in 2022. An arithmetic error in a continued chain cost small models 50 to 60 percent in 2026, and irrelevant steps cost 0 to 6 percent. Structured prompts raised code pass rates 5 to 12 percent in 2025, and a bare request moved HumanEval from +23.2 points at 32B to -28.7 points at 7B in 2026. Planning gains needed a specific prompt and decayed past the example size.',
        graphic: {
            kind: 'table',
            columns: ['What changed in the chain', 'What happened', 'Models and year'],
            rows: [
                ['Invalid reasoning steps in the exemplars', 'Kept 80 to 90 percent of the benefit', 'One study across several benchmarks, published in 2022'],
                ['An arithmetic error in a chain that the model continues', 'Small models lost 50 to 60 percent accuracy', '13 models spanning three orders of magnitude, 2026'],
                ['Extra irrelevant steps in that chain', 'Cost 0 to 6 percent', '13 models spanning three orders of magnitude, 2026'],
                ['Structured chain-of-thought prompts for code', 'Pass rates up 5 to 12 percent on average', 'Six models from 7B to 480B parameters, 2025'],
                ['A bare "think step by step" for code', 'HumanEval +23.2 points at 32B, -28.7 points at 7B', 'A 2026 study'],
                ['A planning prompt highly specific to the problem class', 'Gains appeared, then decayed past the size in the examples', 'Two frontier models of the time, published in 2024'],
            ],
        },
    },
    why: [
        'Start with the mistake in step three. Chain of thought still works with invalid reasoning steps, retaining 80 to 90 percent of the benefit. Relevance to the query and correct ordering matter more than whether the steps are correct. That was one study across several benchmarks, published in 2022. It undercuts the intuition that the exemplars teach a procedure.',
        'A wrong exemplar is not the same as a wrong chain that the model must continue. Errors inside a chain of thought hurt small models far more than large ones. An arithmetic error in the chain cost small models 50 to 60 percent accuracy, while extra irrelevant steps cost 0 to 6 percent. That was 13 models spanning three orders of magnitude in 2026, on mathematical reasoning.',
        'Code adds the question of how you ask for the chain. For code generation, structured chain-of-thought prompts raised pass rates by 5 to 12 percent on average, while a bare "think step by step" could lower them on small models. That was six models from 7B to 480B parameters in 2025. A 2026 study saw HumanEval move from +23.2 points at 32B to -28.7 points at 7B. Model capacity is the boundary.',
        'Planning tests how far a chain carries. Gains from chain of thought in planning appear only when the prompt is highly specific to the problem class. They decay as the query grows past the size shown in the examples. The study used Blocksworld plus scalable variants of three commonly studied domains, on two frontier models of the time, and it was published in 2024.',
    ],
    evidence: [
        {
            text: 'How firm is this? The ledger grades all four findings moderate. The invalid-step result is one study, and the planning result covers two frontier models of the time. The corrupted-chain result and the code result both span model sizes, and both name small models as the place where accuracy fell. The rows for the invalid-step study and the planning study name no year, so this lesson dates them by the year that they were published.',
        },
    ],
    applyIntro: 'So what goes into the chain that you show a model? The first four steps below restate the graded claims as actions. The last step is our own advice, and the page marks it as ungraded. The steps keep to what each row measured, so treat each one as a starting point for your own model.',
    apply: [
        { text: 'Keep each step of an exemplar relevant to the query and in the correct order, since those mattered more than whether the steps were correct in a study published in 2022.', claimId: 'prompting-05' },
        { text: 'Check a chain that a small model continues for arithmetic errors, since one such error cost small models 50 to 60 percent accuracy in 2026.', claimId: 'prompting-83' },
        { text: 'Prefer a structured chain-of-thought prompt for code generation over a bare "think step by step", which could lower pass rates on small models in the 2025 and 2026 studies.', claimId: 'prompting-81' },
        { text: 'Write a planning prompt that is specific to the problem class, and do not expect its gain to hold for queries larger than the examples, as a planning study published in 2024 found.', claimId: 'prompting-06' },
        { text: 'If you deploy more than one model size, test the prompt on the smallest one as well as the largest.' },
    ],
    close: 'In a study published in 2022, chain of thought kept 80 to 90 percent of its benefit with invalid steps, and relevance and order mattered more than correctness. In 2026, an arithmetic error in a chain cost small models 50 to 60 percent accuracy, while extra irrelevant steps cost 0 to 6 percent. For code in 2025, structured prompts raised pass rates while a bare request could lower them on small models, and in a planning study published in 2024 the gains needed a specific prompt and decayed past the example size. This lesson does not cover whether the reasoning that a model states is its real reason, because another lesson covers that.',
};
