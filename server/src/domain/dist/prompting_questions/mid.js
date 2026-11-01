"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midPromptingQuestions = [
    {
        setup: 'You keep adding rules to a system prompt, from 10 up to 160, across five 2026 models.',
        question: 'What happened to fully compliant responses by 80 rules?',
        a: 'Stayed near perfect',
        b: 'Rose steadily',
        c: 'Fell to zero',
        e: 'Dipped slightly',
        mmr: 200,
        tags: ['Instructions & Examples', 'Instruction Following'],
        explanation: 'The rate of responses that obeyed every rule collapsed to zero by 80 rules, for every model, every ' +
            'format and every placement tested. Where the rules went mattered at least as much as how they were ' +
            'formatted. A longer list of instructions is not a more controlled model.'
    },
    {
        setup: 'You write every system prompt in markdown, believing models follow markdown best.',
        question: 'What did a five-model 2026 comparison of formats find?',
        a: 'Markdown clearly best',
        b: 'Prose clearly best',
        c: 'Varies by model',
        e: 'Tables clearly best',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'System Prompts'],
        explanation: 'No model showed a reliable markdown advantage, and one 35B model preferred plain text. Markdown ' +
            'also cost 22 to 37 percent more tokens than plain text. Format choice is an empirical question for each ' +
            'model, not a rule.'
    },
    {
        setup: 'A reasoning question is padded with irrelevant text, still far below the context limit, on 2024 models.',
        question: 'What happens to accuracy?',
        a: 'It stays unaffected',
        b: 'It improves slightly',
        c: 'It degrades noticeably',
        e: 'Only near limit',
        mmr: 200,
        tags: ['Instructions & Examples', 'Prompt Length'],
        explanation: 'A controlled study padded the same samples to several lengths and found reasoning degraded at ' +
            'input lengths much shorter than the technical maximum, in every version of the dataset. The advertised ' +
            'context window is a capacity, not a quality guarantee.'
    },
    {
        setup: 'You add one worked example to a zero-shot prompt for an open model.',
        question: 'What happens to its sensitivity to wording?',
        a: 'It rises sharply',
        b: 'It stays unchanged',
        c: 'It drops substantially',
        e: 'It vanishes entirely',
        mmr: 200,
        tags: ['Instructions & Examples', 'Few-Shot Prompting'],
        explanation: 'Across open models, adding even one few-shot example almost always reduced prompt sensitivity ' +
            'substantially. It reduced the sensitivity and did not remove it. Larger models and instruction tuning did ' +
            'not reliably have the same effect.'
    },
    {
        setup: 'You add test cases for the target function to a Python code-generation prompt, across eight models.',
        question: 'What happened to code accuracy?',
        a: 'It fell consistently',
        b: 'It stayed flat',
        c: 'It rose consistently',
        e: 'Results were mixed',
        mmr: 200,
        tags: ['Instructions & Examples', 'Specification'],
        explanation: 'Including test cases improved accuracy in all 16 model and dataset combinations, by 6.09 percent ' +
            'on average. The proposed mechanism is that the tests clarify the specification. The study covered Python ' +
            'benchmarks only.'
    },
    {
        setup: 'On a 2022-era model, you sample several reasoning paths and keep the most common final answer.',
        question: 'Against one greedy chain of thought, what happens?',
        a: 'Accuracy falls',
        b: 'Identical accuracy',
        c: 'Accuracy rises markedly',
        e: 'Only cost changes',
        mmr: 200,
        tags: ['Chain of Thought & Faithfulness', 'Self-Consistency'],
        explanation: 'This technique, called self-consistency, gained 3.9 to 17.9 points across six arithmetic and ' +
            'commonsense benchmarks. The cost is one model call for each sampled path, so the gain is bought, not free.'
    },
    {
        setup: 'An agent runs a tool loop of 16 dependent steps, and each step usually succeeds on its own.',
        question: 'What did a nine-model 2026 study find for whole-task success?',
        a: 'Stayed near perfect',
        b: 'Fell to half',
        c: 'Fell near zero',
        e: 'Rose with steps',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Long-Horizon Tasks'],
        explanation: 'Success followed a geometric law set by per-step reliability, and every model tested fell from ' +
            'near-perfect success to near zero within sixteen steps on the agentic task. Per-step reliability rose with ' +
            'scale but stayed well below 1, so a long enough task eventually collapses.'
    },
    {
        setup: 'Your agent drifts on long runs, so you cap its context window shorter to keep it focused.',
        question: 'What did a nine-model 2026 study find about bounding context?',
        a: 'Decay stopped',
        b: 'Decay eased',
        c: 'Decay steepened',
        e: 'Unchanged decay',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Context Length'],
        explanation: 'Bounding the context window made the decay steeper, not shallower, because the degradation follows ' +
            'the number of steps rather than context length. The study names this as a common production shortcut that ' +
            'the data contradicts.'
    },
    {
        setup: 'In turn two of a long chat, a top 2025 model makes a wrong assumption about what you want.',
        question: 'What usually happens afterwards?',
        a: 'It self-corrects',
        b: 'It asks back',
        c: 'It rarely recovers',
        e: 'It restarts cleanly',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Reliability'],
        explanation: 'Across more than 200,000 simulated conversations, models made assumptions in early turns, tried ' +
            'to give final solutions too soon, and then relied on them. When a model took a wrong turn, it got lost and ' +
            'did not recover. Starting a fresh conversation with the full request is often cheaper than steering.'
    },
    {
        setup: 'A prompt scores very differently under small formatting changes, such as separators and casing.',
        question: 'Which change made the sensitivity go away?',
        a: 'A larger model',
        b: 'More examples',
        c: 'None of these',
        e: 'Instruction tuning',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'Prompt Sensitivity'],
        explanation: 'Format sensitivity did not go away with a larger model, with more few-shot examples or with instruction ' +
            'tuning, in studies on open models. Larger models were somewhat more robust, but the effect stayed. Test ' +
            'a prompt across several formats before you trust one score.'
    },
    {
        setup: 'On MMLU, a broad multiple-choice benchmark, you compare direct answers with chain of thought.',
        question: 'When did chain of thought clearly help?',
        a: 'On history questions',
        b: 'On every question',
        c: 'When math symbols appear',
        e: 'On longer questions',
        mmr: 200,
        tags: ['Chain of Thought & Faithfulness', 'Benchmarks'],
        explanation: 'Within a 2024 meta-analysis, answering MMLU directly was almost exactly as accurate as chain of thought unless the question or the response contained an equals sign. The sign is a proxy for symbolic steps, not a rule about prompting.'
    },
    {
        setup: 'On Gemini 2.5, you sample 20 reasoning paths per question and take the majority answer.',
        question: 'What did a 2025 study find this bought on MATH-500?',
        a: 'About 20 points',
        b: 'About 10 points',
        c: 'About 1.6 points',
        e: 'About 40 points',
        mmr: 200,
        tags: ['Chain of Thought & Faithfulness', 'Self-Consistency'],
        explanation: 'On Gemini 2.5 models, 20 sampled paths added 0.4 points on HotpotQA and 1.6 on MATH-500 while the token cost grew almost linearly. The large 2022 gains came from much weaker models, and here the gains plateaued early.'
    },
    {
        setup: 'Self-consistency costs one model call per sample, and your monthly bill is too high.',
        question: 'What happens if you stop once answers agree?',
        a: 'Accuracy collapses',
        b: 'Costs rise',
        c: 'Accuracy mostly holds',
        e: 'Answers get longer',
        mmr: 200,
        tags: ['Chain of Thought & Faithfulness', 'Self-Consistency'],
        explanation: 'Stopping the sampling once the answers agree kept self-consistency\'s accuracy at a fraction of the cost: up to 7.9 times fewer samples with under 0.1 points lost in 2023, with similar savings from 2024 and 2025 methods.'
    },
    {
        setup: 'An arithmetic error is planted midway through a reasoning chain that a model must continue.',
        question: 'Which models lost the most accuracy in a 2026 study?',
        a: 'The largest models',
        b: 'All models equally',
        c: 'The smallest models',
        e: 'Only reasoning models',
        mmr: 200,
        tags: ['Chain of Thought & Faithfulness', 'Corrupted Reasoning'],
        explanation: 'Across 13 models spanning three orders of magnitude, an arithmetic error in the chain cost small models 50 to 60 percent accuracy, with strong scaling benefits for larger ones. Extra irrelevant steps cost only 0 to 6 percent.'
    },
    {
        setup: 'Your multiple-choice prompt tells the model that the option order was randomized.',
        question: 'Did that note remove the model\'s order bias?',
        a: 'It removed it',
        b: 'It halved it',
        c: 'It changed nothing',
        e: 'It reversed it',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'Option Order'],
        explanation: 'Across five full-factorial experiments on GPT-3, GPT-4 and Llama 3.1, telling the model that order and labels were randomized did not reduce order or label bias. Averaging the answers over a full set of prompt variants did remove it.'
    },
    {
        setup: 'Your pipeline scores a model by exact match on a one-word label, and someone rewords the prompt.',
        question: 'What often breaks first in a 2026 test?',
        a: 'The tokenizer',
        b: 'The model\'s knowledge',
        c: 'The answer format',
        e: 'The latency',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'Exact Match'],
        explanation: 'On five compact 2025 models, content-preserving rewordings of a closed-form prompt often pushed the model into conversational prose. About 78 percent of variant responses drifted out of the answer space, so exact-match scoring failed silently.'
    },
    {
        setup: 'Your few-shot examples for a classifier accidentally carry random labels instead of correct ones.',
        question: 'How much did that hurt 12 models in 2022?',
        a: 'It halved accuracy',
        b: 'It broke everything',
        c: 'It barely hurt',
        e: 'It doubled errors',
        mmr: 200,
        tags: ['Instructions & Examples', 'Example Labels'],
        explanation: 'Replacing the labels in the examples with random ones barely hurt performance on classification and multiple choice across 12 models including GPT-3. The label space, the input distribution and the format drove most of the gain.'
    },
    {
        setup: 'You add a role such as "You are a helpful lawyer" to the system prompt for factual questions.',
        question: 'What did tests of 162 roles find for accuracy?',
        a: 'Clear improvement',
        b: 'Large decline',
        c: 'Near-random effects',
        e: 'Perfect scores',
        mmr: 200,
        tags: ['Personas & Tone', 'System Prompts'],
        explanation: 'Across 162 roles, four model families and 2,410 factual questions in 2024, adding a persona to the system prompt did not improve accuracy. Which persona helped on a question looked close to random, and picking the best one automatically did no better than chance.'
    },
    {
        setup: 'You give Llama 3 a role-play persona before zero-shot reasoning questions, expecting better answers.',
        question: 'On how many of 12 datasets did accuracy drop?',
        a: 'None of them',
        b: 'One of them',
        c: 'Seven of them',
        e: 'All of them',
        mmr: 200,
        tags: ['Personas & Tone', 'Role-Play'],
        explanation: 'Role-play personas lowered zero-shot reasoning accuracy on 7 of 12 datasets for Llama 3 and on 4 of 12 even for GPT-4 in a 2024 study. Personas generated for each question were more stable than handcrafted ones.'
    },
    {
        setup: 'Your code-generation prompt says "This is urgent, the release ships in an hour".',
        question: 'What did urgency do to the code?',
        a: 'Faster, better code',
        b: 'No measurable change',
        c: 'Less correct, less secure',
        e: 'More secure code',
        mmr: 200,
        tags: ['Personas & Tone', 'Urgency'],
        explanation: 'Across five open-weight models on LiveCodeBench and SWE-bench Verified, prompt framings that emphasized urgency were associated with lower correctness and lower security of the generated code.'
    },
    {
        setup: 'One article says polite prompts score better, and another says rude prompts do.',
        question: 'Which direction held across models and languages?',
        a: 'Polite always wins',
        b: 'Rude always wins',
        c: 'Neither held',
        e: 'Tone never matters',
        mmr: 200,
        tags: ['Personas & Tone', 'Politeness'],
        explanation: '2024 work on English, Chinese and Japanese found rude prompts hurt, a 2025 test of ChatGPT-4o found very rude prompts scored higher, and a 2026 study across five models and three languages found no universal direction. Model, language and generation decide it.'
    },
    {
        setup: 'A chatbot\'s system prompt sets a persona and some rules, and the conversation runs on.',
        question: 'When did a 2024 study see instruction drift appear?',
        a: 'After 1,000 turns',
        b: 'Never, it held',
        c: 'Within eight rounds',
        e: 'Only after resets',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Instruction Drift'],
        explanation: 'In self-chats between two instructed chatbots, LLaMA2-chat-70B and GPT-3.5 showed significant instruction drift within eight rounds of conversation. The authors traced it to attention decaying over long exchanges.'
    },
    {
        setup: 'Your best prompt template for a 7B model moves to a 70B model from the same family.',
        question: 'Does the best template usually stay the best?',
        a: 'Yes, every time',
        b: 'Yes, within families',
        c: 'Often not, even there',
        e: 'Only for bigger models',
        mmr: 200,
        tags: ['Technique Choice & Portability', 'Prompt Portability'],
        explanation: 'Across 21 models from 770M to 70B parameters in 2024, the best template did not transfer between setups, or even between models of the same family. A 2025 study called the effect model drifting and found it common and severe.'
    },
    {
        setup: 'Your team compares models with one shared prompt template, while production tunes prompts per model.',
        question: 'What changes when each model gets its own optimized prompt?',
        a: 'Nothing at all',
        b: 'Only the latency',
        c: 'The model ranking',
        e: 'Only token costs',
        mmr: 200,
        tags: ['Technique Choice & Portability', 'Model Comparison'],
        explanation: 'A 2026 study on academic and internal industry benchmarks found that optimizing the prompt for each model greatly changed the final ranking of the models. Evaluating every model on one static template can pick the wrong one.'
    },
    {
        setup: 'Your company plans prompt training for novices, built around tricks like role-play and "think step by step".',
        question: 'What beat that training in a 2024 randomized experiment?',
        a: 'More trick drills',
        b: 'Longer prompts',
        c: 'Requirement writing',
        e: 'Model upgrades',
        mmr: 200,
        tags: ['Technique Choice & Portability', 'Prompt Training'],
        explanation: 'In a randomized experiment with 30 novices, training on writing clear, complete requirements gave 20 percent gains against 1 percent for conventional prompt-engineering training. The quality of the requirements tracked the quality of the outputs.'
    },
    {
        setup: 'You compare hand-engineered prompts with prompts from an automated optimizer on BIG-Bench Hard.',
        question: 'What did a 2023 evolutionary optimizer achieve?',
        a: 'Up to 25% worse',
        b: 'Exactly the same',
        c: 'Up to 25% better',
        e: 'Too unreadable to use',
        mmr: 200,
        tags: ['Technique Choice & Portability', 'Prompt Optimization'],
        explanation: 'An evolutionary prompt optimizer on GPT-3.5 and Alpaca beat human-engineered prompts by up to 25 percent on BIG-Bench Hard in 2023. A 2024 study found the best automatically optimized prompts often looked eccentric.'
    },
    {
        setup: 'A developer has written dozens of production prompts and says they now know how the model will react.',
        question: 'What did interviews with 20 prompt developers find?',
        a: 'Accurate mental models',
        b: 'Perfect predictions',
        c: 'Unreliable mental models',
        e: 'No need for testing',
        mmr: 200,
        tags: ['Technique Choice & Portability', 'Mental Models'],
        explanation: 'In 2024 interviews, developers who had built dozens of prompts still struggled to form a reliable mental model of how the model would respond. A 2023 study of non-experts found they overgeneralized from single successes.'
    },
    {
        setup: 'A study tracked 1,262 prompt changes across 243 GitHub repositories.',
        question: 'What share were explained in a commit message?',
        a: 'Nearly all',
        b: 'About half',
        c: 'About 22%',
        e: 'About 75%',
        mmr: 200,
        tags: ['Technique Choice & Portability', 'Prompt Maintenance'],
        explanation: 'Only 21.9 percent of the 1,262 prompt changes were explained in a commit message, and some changes introduced logical inconsistencies. A 2025 survey of 74 professionals found prompts are rarely reused and mostly refined by trial and error.'
    },
];
exports.default = midPromptingQuestions;
