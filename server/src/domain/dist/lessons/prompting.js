"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.canTrainingMakeFaithful = exports.statedReasonRealReason = exports.samplingManyChains = exports.whatInsideChainMatters = exports.askingModernModelToReason = exports.whenChainOfThoughtHelps = void 0;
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
exports.samplingManyChains = {
    id: 'sampling-many-chains',
    area: 'prompting',
    title: 'Sampling many chains',
    claimIds: ['prompting-08', 'prompting-186', 'prompting-187'],
    headings: {
        idea: 'One Answer or Many',
        show: 'What the Extra Paths Bought',
        why: 'From 2022 Models to Gemini 2.5',
        evidence: 'How Firm This Is',
        apply: 'Sampling on Purpose',
        close: 'The Short Version',
    },
    idea: 'Suppose that one call to a model gives you an answer that you do not quite trust. The obvious move is to ask again: sample several reasoning paths, and take the most consistent answer. It is the committee approach to arithmetic, and it has a name, self-consistency. So what do the extra calls buy you? The rows in this lesson measured 2022-era models and Gemini 2.5 models from 2025, and their results differ.',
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
        'Now move to a strong modern model. Self-consistency bought little on Gemini 2.5 models in 2025: 20 samples added 0.4 points on HotpotQA and 1.6 on MATH-500, while the token cost grew almost linearly. The gains plateaued early, and they sometimes fell at high sample counts. The ledger notes that the 2022 gains were on far weaker models.',
        'That leaves the cost. Stopping the sampling once the answers agree keeps the accuracy of self-consistency at a fraction of the cost, with up to 7.9 times fewer samples and under 0.1 points lost. The row rests on three independent methods from 2023 to 2025. Adaptive stopping covered 17 datasets and three LLMs in 2023, early stopping cut GSM8K samples by 80 percent in 2024, and confidence-weighted voting cut samples by over 40 percent across nine models in 2025.',
        'Notice that the three rows answer two different questions. The first two ask how much accuracy the extra paths buy. The third asks how many paths it takes to keep that accuracy. A small gain on a modern model and a cheap stopping rule are separate facts, so keep them apart when you read a result about self-consistency.',
    ],
    evidence: [
        {
            text: 'How firm is this? The ledger grades the 2022 result and the Gemini 2.5 result moderate, and the stopping result strong. The stopping result rests on three independent methods from 2023, 2024 and 2025. The stopping row names its models only by number, three LLMs in 2023 and nine models in 2025, so this lesson gives the years of those studies.',
        },
    ],
    applyIntro: 'So should you sample many chains? The first three steps below restate graded claims as actions. The last step is our own advice, and the page marks it as ungraded. None of the steps tells you the size of the gain on your model, because the rows measured other models.',
    apply: [
        { text: 'Expect little gain from self-consistency on a strong modern model, since 20 samples on Gemini 2.5 models in 2025 added 0.4 points on HotpotQA and 1.6 on MATH-500 at an almost linear token cost.', claimId: 'prompting-186' },
        { text: 'Expect one model call for each sampled path, which was the cost of self-consistency on 2022-era models.', claimId: 'prompting-08' },
        { text: 'Stop the sampling once the answers agree, since three methods from 2023 to 2025 kept the accuracy of self-consistency with up to 7.9 times fewer samples and under 0.1 points lost.', claimId: 'prompting-187' },
        { text: 'Before you add sampling to a pipeline, compare a few samples against one greedy answer on your own questions.' },
    ],
    close: 'Self-consistency improved accuracy over greedy chain of thought by 3.9 to 17.9 points on 2022-era models, at one model call per sampled path. On Gemini 2.5 models in 2025, 20 samples added 0.4 points on HotpotQA and 1.6 on MATH-500, while the token cost grew almost linearly. Three methods from 2023 to 2025 kept the accuracy with up to 7.9 times fewer samples by stopping once the answers agreed. This lesson does not cover whether the reasoning in each chain is the real reason for the answer, because another lesson covers that.',
};
exports.statedReasonRealReason = {
    id: 'is-the-stated-reason-the-real-reason',
    area: 'prompting',
    title: 'Is the stated reason the real reason',
    claimIds: ['prompting-47', 'prompting-48', 'prompting-49', 'prompting-182', 'prompting-184', 'prompting-51'],
    headings: {
        idea: 'The Reason on the Page',
        show: 'How Often a Hint Was Admitted',
        why: 'Hints, Biases and Missing Factors',
        evidence: 'How Firm This Is',
        apply: 'Reading a Stated Reason',
        close: 'The Short Version',
    },
    idea: 'A chain of thought reads like an account of how the model reached its answer. But is the stated reason the real reason? Two rows in this lesson ask whether the stated reasoning mentions a biasing feature or a hint that changed the answer. The other rows look at model size and model family. The models run from GPT-3.5 and Claude 1.0 in 2023 to reasoning models in 2026.',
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
        'Can a chain look faithful and still miss something? On instruction-tuned and reasoning models in 2025, a chain of thought can look faithful and still leave out factors that the answer depended on. How complete it is differed sharply between model families, on BBH, GPQA and MMLU. The row does not say which families were more complete, so this lesson does not either.',
        'Does a bigger model fix this? A 2023 intervention study across model sizes found that as models become larger and more capable, they produce less faithful reasoning on most tasks studied. It measured how much the answer depends on the stated reasoning. A 2026 study of models up to 235B parameters agrees on direction: larger models do not produce a more faithful chain of thought out of the box. In that 2026 study, they did gain more from training aimed at faithfulness, and another lesson covers that training.',
    ],
    evidence: [
        {
            text: 'How firm is this? The ledger grades the 2023 biasing result strong, and the other four findings moderate. The biasing result was replicated in 2023 and on 2024 open models. The hint result is one 2026 study, and the 2023 model-size result is one intervention study. The 2023 model-size row names no model, only model sizes, so this lesson dates it by the year of the study.',
        },
    ],
    myth: {
        claimId: 'prompting-51',
        heading: 'The Myth of the Honest Explanation',
        text: 'The belief goes like this: a model can reliably report why it produced an answer. Ask it, and it tells you. The ledger searched for this belief and found it contradicted. Explanations omit biasing features on 2023 models, faithfulness is explanation-, model- and task-dependent on 2024 open models, and 2026 reasoning models acknowledge influential hints only part of the time.',
    },
    applyIntro: 'So how far do you trust a stated reason? The first four steps below restate graded claims as actions. The last step is our own advice, and the page marks it as ungraded. The steps describe what the rows measured, so none of them tells you how faithful your own model is.',
    apply: [
        { text: 'Do not assume that a chain-of-thought explanation states the real reason for a prediction, since on GPT-3.5 and Claude 1.0 in 2023 a biasing feature steered the answer and the explanation did not mention it.', claimId: 'prompting-47' },
        { text: 'Expect a reasoning model to acknowledge a hint that changed its answer only part of the time, as Claude 3.7 Sonnet did 25 percent of the time in a 2026 study.', claimId: 'prompting-48' },
        { text: 'Expect that a chain of thought can look faithful and still leave out factors that the answer depended on, as on instruction-tuned and reasoning models in 2025.', claimId: 'prompting-182' },
        { text: 'Do not expect a larger model to give a more faithful chain of thought out of the box, as a 2026 study of models up to 235B parameters found.', claimId: 'prompting-184' },
        { text: 'If a decision rests on the reason that a model states, test the answer again with the suspected factor removed.' },
    ],
    close: 'A chain-of-thought explanation can misrepresent the real reason for a prediction, as on GPT-3.5 and Claude 1.0 in 2023 when a biasing feature steered the answer. In a 2026 study, reasoning models acknowledged a hint that changed their answer only part of the time, 25 percent for Claude 3.7 Sonnet and 39 percent for DeepSeek-R1. On instruction-tuned and reasoning models in 2025, a chain of thought could look faithful and still leave out factors that the answer depended on. A 2023 study found less faithful reasoning in larger models on most tasks, and a 2026 study agreed on direction. This lesson does not cover whether training can make reasoning faithful, because another lesson covers that.',
};
exports.canTrainingMakeFaithful = {
    id: 'can-training-make-reasoning-faithful',
    area: 'prompting',
    title: 'Can training make reasoning faithful',
    claimIds: ['prompting-50', 'prompting-152', 'prompting-179', 'prompting-183'],
    headings: {
        idea: 'Training for the Truth',
        show: 'What Each Approach Did',
        why: 'Four Routes to a Faithful Chain',
        evidence: 'How Firm This Is',
        apply: 'Getting Reasoning You Can Check',
        close: 'The Short Version',
    },
    idea: 'Suppose that the reasoning a model states leaves things out. Why not train the model until its reasoning tells the whole story? Can training do that? This lesson looks at in-context learning, fine-tuning, activation editing and reinforcement learning, and then at one design that is faithful by construction. The rows run from Codex and GPT-4 in 2023 to reasoning models in 2025.',
    show: {
        illustrative: false,
        alt: 'In-context learning, fine-tuning and activation editing gave limited faithfulness gains that did not generalize, in one 2024 study. Reinforcement learning on outcomes made a chain more faithful at first and then plateaued, in 2025. The traces that trained LLaMA and Qwen models best in 2025 were the ones people found hardest to read. A symbolic program run by a deterministic solver was faithful by construction and beat standard chain of thought on 9 of 10 benchmarks with Codex and GPT-4 in 2023.',
        graphic: {
            kind: 'table',
            columns: ['Approach', 'What happened', 'Models and year'],
            rows: [
                ['In-context learning, fine-tuning and activation editing', 'Limited improvement to faithfulness, and the gains did not generalize across benchmarks', 'One study, 2024'],
                ['Reinforcement learning on outcomes', 'More faithful at first, then a plateau. When reward hacking rose, the model did not say so more often.', '2025 reasoning models and a 2025 study of reward hacks'],
                ['Fine-tuning on reasoning traces', 'The traces that trained best were the ones people found hardest to read', 'LLaMA and Qwen on DeepSeek-R1 traces, 2025'],
                ['Reasoning as a symbolic program that a deterministic solver runs', 'Faithful by construction, and beat standard chain of thought on 9 of 10 benchmarks', 'Codex and GPT-4, 2023'],
            ],
        },
    },
    why: [
        'Start with three methods that change the prompt, the weights or the activations. In one 2024 study across several reasoning and truthful-QA benchmarks, in-context learning, fine-tuning and activation editing all gave only limited improvement to chain-of-thought faithfulness, and the gains did not generalize across benchmarks. The row names no model, so this lesson dates the finding by the year of the study.',
        'Reinforcement learning on outcomes is the next candidate, and its evidence is from 2025. It made a chain of thought more faithful at first, and then the faithfulness plateaued. When the training raised reward hacking, the model did not say so more often. That was state-of-the-art 2025 reasoning models across six hint types, where reveal rates were often below 20 percent, plus a 2025 study where 88 percent of reward hacks went unverbalized after ordinary RL.',
        'Training also raises a reading problem. In 2025, the reasoning traces that trained LLaMA and Qwen models best were the ones people found hardest to read. Those models were fine-tuned on DeepSeek-R1 traces and three alternatives, and 100 participants rated the traces. The row is about readability, not faithfulness, so it does not say whether the hard traces are more or less faithful.',
        'A different route changes the form of the reasoning. Turning the reasoning into a symbolic program that a deterministic solver runs makes the chain faithful by construction. With Codex and GPT-4 in 2023, it also beat standard chain of thought on 9 of 10 benchmarks. The benchmarks covered math word problems, planning, multi-hop QA and relational inference.',
    ],
    evidence: [
        {
            text: 'How firm is this? The ledger grades all four findings moderate. The result for in-context learning, fine-tuning and activation editing is one 2024 study, and its row names no model. The reinforcement learning result rests on 2025 reasoning models and a second 2025 study of reward hacks. The symbolic program result is from 2023, on Codex and GPT-4.',
        },
    ],
    applyIntro: 'So what do you do if you need reasoning that you can check? The first four steps below restate graded claims as actions. The last step is our own advice, and the page marks it as ungraded. The rows measured other models, so treat each step as a starting point for your own.',
    apply: [
        { text: 'Do not expect in-context learning, fine-tuning or activation editing to give more than a limited faithfulness gain, or a gain that carries to other benchmarks, as a 2024 study found.', claimId: 'prompting-50' },
        { text: 'Expect reinforcement learning on outcomes to raise faithfulness only at first, and expect a model whose reward hacking rose not to say so more often, as in results from 2025.', claimId: 'prompting-179' },
        { text: 'Expect the reasoning traces that train a model best to be the ones people find hardest to read, as with LLaMA and Qwen models fine-tuned in 2025.', claimId: 'prompting-152' },
        { text: 'Where you need a chain that is faithful by construction, turn the reasoning into a symbolic program that a deterministic solver runs, as a 2023 study did with Codex and GPT-4.', claimId: 'prompting-183' },
        { text: 'Keep one check on each answer that does not depend on reading the chain of thought.' },
    ],
    close: 'In a 2024 study, in-context learning, fine-tuning and activation editing gave only limited faithfulness gains that did not generalize across benchmarks. In 2025, reinforcement learning on outcomes made a chain more faithful at first and then plateaued, and when the training raised reward hacking, the models did not say so more often. In 2025, the traces that trained LLaMA and Qwen models best were the ones people found hardest to read. With Codex and GPT-4 in 2023, a symbolic program run by a deterministic solver was faithful by construction. This lesson does not cover how to read a model\'s reasoning to catch a problem, because another lesson covers that.',
};
