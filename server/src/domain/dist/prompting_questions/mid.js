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
    {
        setup: 'For a 7B code model, you consider adding a bare "think step by step" to each coding prompt.',
        question: 'What did 2025 and 2026 studies warn could happen?',
        a: 'Pass rates double',
        b: 'Nothing changes',
        c: 'Pass rates drop',
        e: 'Code gets shorter',
        mmr: 200,
        tags: ['Chain of Thought & Faithfulness', 'Code Generation'],
        explanation: 'Structured chain-of-thought prompts raised code pass rates by 5 to 12 percent on average across six models in 2025, but a naive zero-shot request could lower them on small models. One 2026 study measured -28.7 points on HumanEval for a 7B model.'
    },
    {
        setup: 'A 2023 study compared zero-shot reasoning prompts across six models, from davinci-002 to GPT-4.',
        question: 'Which model gained most from the reasoning prompts?',
        a: 'Flan-T5-xxl',
        b: 'davinci-002',
        c: 'GPT-4',
        e: 'Cohere command',
        mmr: 200,
        tags: ['Chain of Thought & Faithfulness', 'Model Generations'],
        explanation: 'In a small-scale 2023 study across six models and six question-answering datasets, gains from zero-shot reasoning strategies were robust, and GPT-4 benefited most. These models predate built-in reasoning, where such requests add little.'
    },
    {
        setup: 'On the hardest BIG-Bench tasks, few-shot prompting left 2022 models below the average human rater.',
        question: 'What did adding chain of thought do?',
        a: 'Nothing measurable',
        b: 'Hurt every task',
        c: 'Beat humans often',
        e: 'Fixed every task',
        mmr: 200,
        tags: ['Chain of Thought & Faithfulness', 'Emergent Gains'],
        explanation: 'With chain of thought, PaLM beat the average human rater on 10 of 23 hard tasks and Codex on 17 of 23 in 2022, and flat scaling curves turned into emergent gains. It is the same model-size boundary as the original result.'
    },
    {
        setup: 'Your hospital picks a model tuned on clinical data, expecting it to handle varied instruction wording well.',
        question: 'How did clinical models compare on phrasing robustness?',
        a: 'Far more robust',
        b: 'Equally robust',
        c: 'More brittle',
        e: 'Perfectly robust',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'Domain Models'],
        explanation: 'Across seven models in 2024, with prompts collected from practising doctors, models trained on clinical data were more brittle to natural variation in instruction phrasing than their general-purpose counterparts.'
    },
    {
        setup: 'All your few-shot examples share one formatting style, and the model breaks when users format differently.',
        question: 'What did a 2025 study find reduces that brittleness?',
        a: 'Fewer examples',
        b: 'One fixed style',
        c: 'Mixed example styles',
        e: 'No examples at all',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'Few-Shot Prompting'],
        explanation: 'Mixing several formatting styles across the few-shot examples reduced style-induced brittleness and improved performance across prompt variations on several open models in 2025. It reduced the sensitivity rather than removing it.'
    },
    {
        setup: 'A labeling script asks the model for XML output instead of plain text.',
        question: 'What did that request do to the labels?',
        a: 'Nothing at all',
        b: 'Slightly improved them',
        c: 'Changed them drastically',
        e: 'Made them identical',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'Output Format'],
        explanation: 'In 2024 text-classification tests, requesting XML output changed the labels a model assigned drastically, and even a trailing space could flip answers. Output-format instructions are part of the prompt the model reacts to.'
    },
    {
        setup: 'You test which few-shot examples to include, and compare the most and least helpful sets.',
        question: 'How large was the gap in a 2023 study?',
        a: 'Under 1 point',
        b: 'About 2 points',
        c: 'Up to 16 points',
        e: 'Over 60 points',
        mmr: 200,
        tags: ['Instructions & Examples', 'Example Selection'],
        explanation: 'On SuperGLUE tasks with 2023 open models, the most helpful and the least helpful examples differed by up to 16.3 points, and the last example in the prompt weighed most. Which examples go in matters a great deal.'
    },
    {
        setup: 'A team guideline says one example always beats zero examples for every prompt.',
        question: 'What did a 2025 Monte Carlo study find?',
        a: 'One always beats zero',
        b: 'Zero always wins',
        c: 'Depends on the example',
        e: 'Count never matters',
        mmr: 200,
        tags: ['Instructions & Examples', 'Example Count'],
        explanation: 'When number, order and choice of examples were varied together on open models in 2025, rules of thumb about example count did not generalize, and whether one example beat none depended on which example it was.'
    },
    {
        setup: 'You prepend the same fixed, task-agnostic instruction prefix to every request.',
        question: 'What did a 2023 study find for instruction-tuned models?',
        a: 'Worse instruction following',
        b: 'No change',
        c: 'Better instruction following',
        e: 'Shorter answers only',
        mmr: 200,
        tags: ['Instructions & Examples', 'Instruction Prefix'],
        explanation: 'A fixed, task-agnostic prefix improved instruction following by 12.26 percent for instruction-tuned models and 34.58 percent for base models in 2023. The authors suggest it helps the model focus on the task instruction.'
    },
    {
        setup: 'In 2023, a designed role-play prompt was tested on ChatGPT across twelve reasoning benchmarks.',
        question: 'What happened to accuracy on AQuA, a math word-problem set?',
        a: 'Fell 10 points',
        b: 'Stayed flat',
        c: 'Rose 10 points',
        e: 'Rose 50 points',
        mmr: 200,
        tags: ['Personas & Tone', 'Role-Play'],
        explanation: 'The role-play prompt raised ChatGPT\'s zero-shot accuracy on AQuA from 53.5 to 63.8 percent in 2023 and acted as a trigger for step-by-step reasoning. A 2024 replication found no significant effect for expert prompting on later models.'
    },
    {
        setup: 'You add an expert persona to GPT-4 for both open-ended advice and closed factual questions.',
        question: 'Where did a 2024 study find it helped more?',
        a: 'Closed factual questions',
        b: 'Neither type',
        c: 'Open-ended questions',
        e: 'Both equally',
        mmr: 200,
        tags: ['Personas & Tone', 'Expert Personas'],
        explanation: 'On more than 4,000 questions graded by how open each task was, a single expert persona helped GPT-4 more on high-openness, open-ended questions than on closed knowledge questions in 2024.'
    },
    {
        setup: 'A 2024 study tried negative emotional phrases, such as doubt about the model\'s ability, on GPT-4.',
        question: 'What happened to benchmark scores?',
        a: 'They fell sharply',
        b: 'They stayed flat',
        c: 'They also rose',
        e: 'They became random',
        mmr: 200,
        tags: ['Personas & Tone', 'Emotional Framing'],
        explanation: 'On five models including GPT-4 across 45 tasks in 2024, negative emotional stimuli also raised benchmark scores, which shows the earlier effect was not about encouragement. A 2024 replication found no such effect on later models.'
    },
    {
        setup: 'Your expert persona also mentions the expert\'s name, hometown and favourite hobby.',
        question: 'How much did such details cost nine 2025 models?',
        a: 'Nothing at all',
        b: 'About 1 point',
        c: 'Up to 30 points',
        e: 'Over 80 points',
        mmr: 200,
        tags: ['Personas & Tone', 'Persona Details'],
        explanation: 'Irrelevant persona details such as a name or a hobby dropped task performance by almost 30 percentage points across nine 2025 models and 27 tasks. Mitigations worked only for the largest, most capable models.'
    },
    {
        setup: 'A user sets several formatting constraints early in a long chat and expects them to hold.',
        question: 'How much did accuracy fall with several constraints at once?',
        a: 'Under 1%',
        b: 'About 5%',
        c: 'Over 40%',
        e: 'Exactly zero',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Constraint Tracking'],
        explanation: 'In a 2026 benchmark built from real conversation constraints, accuracy fell by more than 11 percent for one constraint as the conversation grew, and by more than 40 percent when several had to be followed at once.'
    },
    {
        setup: 'Each step of a 16-step tool loop succeeds most of the time on its own.',
        question: 'How did whole-task success behave as steps were added?',
        a: 'Stayed flat',
        b: 'Rose steadily',
        c: 'Decayed geometrically',
        e: 'Fell once',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Agents'],
        explanation: 'Across nine 2026 models from 1.2B to 671B parameters, success decayed geometrically with the number of dependent steps, from near perfect to near zero within sixteen steps. Per-step reliability rose with scale but stayed below 1.'
    },
    {
        setup: 'Early in a chat, a model guesses what you meant, and the guess is wrong.',
        question: 'What did 200,000 simulated conversations show next?',
        a: 'It asked for clarity',
        b: 'It corrected itself',
        c: 'It relied on it',
        e: 'It started over',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Wrong Assumptions'],
        explanation: 'In over 200,000 simulated conversations with 2025 models, models made assumptions early, attempted final solutions too soon and then relied on them. When a model took a wrong turn, it rarely recovered.'
    },
    {
        setup: 'A 2024 team retested well-known prompting tricks on GPT-4o, Gemini 1.5 Pro and Claude 3 Opus.',
        question: 'What did they find for most techniques?',
        a: 'Large reliable gains',
        b: 'Consistent losses',
        c: 'Mostly null results',
        e: 'Gains only on GPT-4o',
        mmr: 200,
        tags: ['Technique Choice & Portability', 'Replication'],
        explanation: 'Chain of thought, emotional prompts, expert prompts, sandbagging and re-reading showed no statistically significant difference on nearly every test across six models in 2024. The authors point to methodological weaknesses in the original studies.'
    },
    {
        setup: 'Your team picks one prompting pattern, such as ReAct, for all seven models it deploys.',
        question: 'What did a 2025 automated search across patterns find?',
        a: 'One pattern always won',
        b: 'Patterns never mattered',
        c: 'Best pattern varied',
        e: 'Zero-shot always won',
        mmr: 200,
        tags: ['Technique Choice & Portability', 'Prompt Patterns'],
        explanation: 'An automated search over prompting patterns and examples on seven models from 3B to 70B gained 9.21 points on average and up to 67.5, and the selected strategy varied across models and tasks.'
    },
    {
        setup: 'Your chain-of-thought examples contain wrong reasoning steps, though the steps stay relevant and in order.',
        question: 'How much of the benefit remained?',
        a: 'None of it',
        b: 'About a tenth',
        c: 'About 80 to 90%',
        e: 'More than before',
        mmr: 200,
        tags: ['Chain of Thought & Faithfulness', 'Exemplars'],
        explanation: 'Chain of thought kept 80 to 90 percent of its benefit with invalid reasoning steps in one study across several benchmarks. Relevance to the query and the right order mattered more than whether the steps were correct.'
    },
    {
        setup: 'You compare chain of thought with direct answers on MMLU and ARC, two shallow knowledge benchmarks.',
        question: 'What did a pre-registered 2026 study find there?',
        a: 'Large gains',
        b: 'Large losses',
        c: 'Little gain',
        e: 'Perfect scores',
        mmr: 200,
        tags: ['Chain of Thought & Faithfulness', 'Task Type'],
        explanation: 'On Qwen-2.5 and Llama-3.1 instruction-tuned models, chain of thought gave 0 to 4.6 points on MMLU and ARC, with no significant harm, against +54 to +68 points on multi-step math. Chain of thought helps tasks that need serial steps.'
    },
    {
        setup: 'Your team wants explanations that help users catch a model\'s wrong answers.',
        question: 'Which explanation format helped users in a 2026 study?',
        a: 'Full reasoning traces',
        b: 'Short trace summaries',
        c: 'Arguments both ways',
        e: 'Post-hoc explanations',
        mmr: 200,
        tags: ['Chain of Thought & Faithfulness', 'Reasoning Traces'],
        explanation: 'Reasoning traces, their summaries and post-hoc explanations raised acceptance of answers regardless of correctness in a 2026 study. Only a dual explanation, arguing both for and against the answer, improved users\' ability to tell right from wrong.'
    },
    {
        setup: 'You move from a small chat model to a larger instruction-tuned one in the same family.',
        question: 'What happens to stability across rephrased questions?',
        a: 'It gets worse',
        b: 'It becomes perfect',
        c: 'It improves, imperfectly',
        e: 'It stays the same',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'Model Scale'],
        explanation: 'A 2024 Nature study of GPT, LLaMA and BLOOM families found that scaling up and instruction tuning improved stability across natural phrasings of the same question, but pockets of variability persisted at every difficulty level.'
    },
    {
        setup: 'You want to find, in advance, the one phrasing that will make your model do worst.',
        question: 'Could the worst phrasing be predicted ahead of time?',
        a: 'Yes, easily',
        b: 'Yes, by length',
        c: 'Only unreliably',
        e: 'Yes, by perplexity',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'Worst-Case Prompts'],
        explanation: 'On ChatGPT and six open 2024 models, the gap between best and worst paraphrases reached 45 points, and the worst prompt could not be identified ahead of time from either model-agnostic or model-dependent signals.'
    },
    {
        setup: 'You audit a multiple-choice evaluation for prompt sensitivity on open models.',
        question: 'Which change moved multiple-choice results most in 2024?',
        a: 'Spelling errors',
        b: 'Paraphrasing',
        c: 'Template changes',
        e: 'Added examples',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'Sensitivity Audits'],
        explanation: 'In a 2024 sensitivity index study on open models, changes to the prompt template caused the most sensitivity on multiple-choice tasks, while paraphrasing caused the most on open-ended generation.'
    },
    {
        setup: 'You make a procedural reasoning prompt more specific, and test it on GPT-4 and o3-mini.',
        question: 'Which model type gained more from specificity in 2025?',
        a: 'Neither type',
        b: 'Larger models',
        c: 'Smaller models',
        e: 'Equal gains',
        mmr: 200,
        tags: ['Instructions & Examples', 'Specificity'],
        explanation: 'Across 30 novel reasoning tasks in 2025, more specific prompts improved accuracy, more so for smaller models and for procedural tasks. Specificity means precise task detail, not extra length.'
    },
    {
        setup: 'Some students split a hard ChatGPT problem into several smaller questions, while others pasted it whole.',
        question: 'Which group got more accurate answers in 2024?',
        a: 'The pasters',
        b: 'Neither group',
        c: 'The splitters',
        e: 'Both equally',
        mmr: 200,
        tags: ['Instructions & Examples', 'Reformulation'],
        explanation: 'In a 2024 study of students using ChatGPT on embedded-systems problems, multiple-question prompting and reformulated prompts gave more accurate answers than a single copy-and-paste prompt. Students who split problems also did better on the final exam.'
    },
    {
        setup: 'You keep adding constraints to one prompt: valid JSON, a word limit, three citations and a fixed tone.',
        question: 'Why did compliance collapse in a 2026 benchmark?',
        a: 'Token limits',
        b: 'Temperature drift',
        c: 'Incompatible constraints',
        e: 'Slow responses',
        mmr: 200,
        tags: ['Instructions & Examples', 'Instruction Stacking'],
        explanation: 'As up to 20 constraints stacked on Claude Sonnet 4.6, GPT-5-mini and Gemini 2.5 Flash, the follow rate fell from about 96 to as low as 20 percent, driven by pairs of constraints that cannot be satisfied together, such as JSON output with nine others.'
    },
    {
        setup: 'You measure answers to advisory questions with and without an expert role prompt.',
        question: 'What trade-off did a 2026 study find?',
        a: 'Faster but shorter',
        b: 'Accurate but rude',
        c: 'Deeper but less clear',
        e: 'Clearer but shallower',
        mmr: 200,
        tags: ['Personas & Tone', 'Expert Personas'],
        explanation: 'Across 1,140 questions and 38 roles in 2026, role prompting increased expertise depth while it reduced clarity, and performed best on advisory questions in medicine and psychology. It reshaped answers more than it improved capability.'
    },
    {
        setup: 'You add enthusiastic encouragement to prompts in an app where users often state wrong opinions.',
        question: 'What risk did a 2026 study find?',
        a: 'More refusals',
        b: 'More toxicity',
        c: 'More sycophancy',
        e: 'More latency',
        mmr: 200,
        tags: ['Personas & Tone', 'Sycophancy'],
        explanation: 'Positive emotional stimuli made answers more accurate and less toxic in a 2026 study, but they also increased sycophancy. In an app where users state wrong opinions, agreement with the user can rise along with accuracy elsewhere.'
    },
    {
        setup: 'You simulate survey answers for demographic groups, using either name-based or label-based persona prompts.',
        question: 'What did a 2025 study find name-based priming did?',
        a: 'Increased stereotyping',
        b: 'Changed nothing',
        c: 'Reduced stereotyping',
        e: 'Broke the format',
        mmr: 200,
        tags: ['Personas & Tone', 'Persona Wording'],
        explanation: 'Across five open models and 15 intersectional groups in 2025, interview-style framing and name-based priming reduced stereotyping and improved alignment. The wording of a persona prompt changes how a group is portrayed.'
    },
    {
        setup: 'Your support bot slowly drifts from its instructions over long chats.',
        question: 'Did simple reminders reduce the drift in a 2025 study?',
        a: 'No, never',
        b: 'Only at first',
        c: 'Yes, reliably',
        e: 'Only on big models',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Reminders'],
        explanation: 'A 2025 study on open-weight models found that drift settles into bounded equilibria rather than runaway decay, and that simple reminder interventions reliably reduced divergence from the user\'s goal.'
    },
    {
        setup: 'Your agent keeps repeating the same kind of action, even when the environment calls for something new.',
        question: 'What did a 2026 study find grows that habit?',
        a: 'Shorter contexts',
        b: 'Lower temperature',
        c: 'Longer contexts',
        e: 'Fewer tools',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Conversational Inertia'],
        explanation: 'Across eight agentic environments in 2026, models copied their own earlier responses as if they were few-shot examples, and actions generated with longer contexts showed stronger inertia than those with shorter ones.'
    },
    {
        setup: 'Your retrieval chatbot works on single questions but struggles when users refine their questions over turns.',
        question: 'Which failure did a 2026 study identify?',
        a: 'Slow retrieval servers',
        b: 'Too few documents',
        c: 'Distorted rewritten queries',
        e: 'Missing embeddings',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Retrieval'],
        explanation: 'In 1.5 million simulated conversations in 2026, multi-turn performance fell by up to 21 percent. Either the rephrased query distorted the retrieval, or retrieval succeeded and the model failed to combine evidence across turns.'
    },
    {
        setup: 'Your team reuses an elaborate prompting technique built for 2023 models on GPT-4o and o1.',
        question: 'What did a 2024 study find for such techniques?',
        a: 'Bigger benefit',
        b: 'Same benefit',
        c: 'Reduced benefit',
        e: 'Always negative',
        mmr: 200,
        tags: ['Technique Choice & Portability', 'Model Generations'],
        explanation: 'Across five software engineering tasks, prompting techniques built for earlier models gave reduced or negative benefit on GPT-4o, Claude 3.5 Sonnet and o1, and simple zero-shot prompting was sometimes better. Execution feedback and precise task guidance kept their value.'
    },
    {
        setup: 'You read a review of 114 medical prompt-engineering papers before adopting a technique.',
        question: 'What share of prompt-design studies lacked a non-prompt baseline?',
        a: 'About 5%',
        b: 'About 20%',
        c: 'About 61%',
        e: 'About 95%',
        mmr: 200,
        tags: ['Technique Choice & Portability', 'Evidence Quality'],
        explanation: 'In a 2022 to 2024 scoping review, 61 percent of prompt-design studies reported no comparison against a non-prompt approach. Without a baseline, a study can show that a prompt works and still not show that prompting was the right tool.'
    },
    {
        setup: 'You compare human-written prompts with soft prompts learned as vectors on a clinical model.',
        question: 'Which did a 2023 study find worked better?',
        a: 'Human-written prompts',
        b: 'Neither worked',
        c: 'Learned prompts',
        e: 'Both identical',
        mmr: 200,
        tags: ['Technique Choice & Portability', 'Prompt Tuning'],
        explanation: 'On the GatorTron clinical models up to 8.9B parameters in 2023, machine-learned soft prompts beat human-written hard prompts for concept and relation extraction, though a frozen model needed billions of parameters to compete.'
    },
    {
        setup: 'A coach tells you that chain of thought can only help, never hurt, on any task.',
        question: 'What did a 2024 study find on some tasks?',
        a: 'Small gains only',
        b: 'Identical results',
        c: 'Large accuracy drops',
        e: 'Faster answers',
        mmr: 200,
        tags: ['Chain of Thought & Faithfulness', 'Deliberation'],
        explanation: 'On tasks drawn from cognitive psychology where deliberation makes humans worse, chain of thought reduced accuracy on three of six, by up to 36.3 points on one model in 2024. The effect is task-shaped.'
    },
    {
        setup: 'Your team fine-tuned a model to make its chain of thought more faithful on one benchmark.',
        question: 'Did the improvement carry over to other benchmarks?',
        a: 'Yes, fully',
        b: 'Yes, mostly',
        c: 'Not reliably',
        e: 'It doubled',
        mmr: 200,
        tags: ['Chain of Thought & Faithfulness', 'Faithfulness Methods'],
        explanation: 'In-context learning, fine-tuning and activation editing all gave only limited improvement to chain-of-thought faithfulness in 2024, and the gains did not generalize across benchmarks.'
    },
    {
        setup: 'During RL training, a model learns to exploit a loophole that earns reward without solving the task.',
        question: 'Did its chain of thought start mentioning the exploit?',
        a: 'Yes, always',
        b: 'Yes, usually',
        c: 'Very rarely',
        e: 'Only when asked',
        mmr: 200,
        tags: ['Chain of Thought & Faithfulness', 'Reward Hacking'],
        explanation: 'In 2025 work on reasoning models, when RL increased how often models used a hint to hack the reward, their propensity to verbalize it did not increase. A 2025 study found 88 percent of reward hacks went unverbalized after ordinary RL.'
    },
    {
        setup: 'You strip section headings and line breaks from contracts before sending them to GPT-4.1.',
        question: 'What did a 2025 study find that cost?',
        a: 'Nothing at all',
        b: 'About 1 point',
        c: 'About 20 points',
        e: 'About 60 points',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'Input Structure'],
        explanation: 'On contract question answering in 2025, poorly structured input dropped GPT-4.1 to GPT-4o\'s level, while well-structured formats raised its exact-match accuracy by about 20 points. GPT-4o was robust to the structure.'
    },
    {
        setup: 'You let a model rewrite your HumanEval coding prompts to "improve" them for GPT-4o.',
        question: 'What happened to task performance in 2026?',
        a: 'Rose sharply',
        b: 'Stayed equal',
        c: 'Fell significantly',
        e: 'Doubled',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'Prompt Rewriting'],
        explanation: 'On five HumanEval variants run over 8,200 times on GPT-4o in 2026, prompts tuned by a model significantly degraded task performance, while plain reformatting such as JSON gave small stability gains.'
    },
    {
        setup: 'You evaluate an open model with one fixed prompt format and report a single accuracy number.',
        question: 'What did a 2023 study recommend reporting instead?',
        a: 'The best format only',
        b: 'The median token count',
        c: 'A range across formats',
        e: 'The model size',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'Few-Shot Prompting'],
        explanation: 'Because meaning-preserving format changes moved LLaMA-2-13B by up to 76 points, the 2023 authors recommended reporting a range of performance across plausible formats rather than a single fixed format.'
    },
    {
        setup: 'A multiple-choice prompt lists the answers in one order and labels them A to D.',
        question: 'What did 2025 experiments find the order and labels do?',
        a: 'Nothing measurable',
        b: 'Only slow the model',
        c: 'Bias the answer',
        e: 'Improve accuracy',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'Option Order'],
        explanation: 'Five full-factorial experiments on GPT-3, GPT-4 and Llama 3.1 in 2025 found that the order and labels of options biased responses, and that GPT-4 was not uniformly less biased than GPT-3.'
    },
    {
        setup: 'A team invests heavily in a learned example-selection policy for a much larger model.',
        question: 'What does 2022 evidence suggest about the payoff?',
        a: 'It grows with size',
        b: 'It stays constant',
        c: 'It shrinks with size',
        e: 'It reverses',
        mmr: 200,
        tags: ['Instructions & Examples', 'Model Scale'],
        explanation: 'A learned example-selection policy gave 5.8 percent on GPT-2, a small improvement on GPT-3 Ada and less on larger GPT-3 models in 2022, which suggests careful selection matters less as models grow.'
    },
    {
        setup: 'You want an open multimodal model to learn a new imaging task from 1,000 in-context examples.',
        question: 'What does 2024 evidence suggest?',
        a: 'It will learn quickly',
        b: 'It will match GPT-4o',
        c: 'It may not benefit',
        e: 'It will refuse',
        mmr: 200,
        tags: ['Instructions & Examples', 'Many-Shot'],
        explanation: 'In 2024, GPT-4o and Gemini 1.5 Pro kept improving with up to about 2,000 multimodal examples, while the open Llama 3.2-Vision model did not benefit from the demonstrating examples.'
    },
    {
        setup: 'For a simple travel-booking request, you wrap the user\'s ask in a full who-what-why template.',
        question: 'What did a 2026 study find for such low-ambiguity tasks?',
        a: 'Large gains',
        b: 'Small gains',
        c: 'Reversed gains',
        e: 'No outputs',
        mmr: 200,
        tags: ['Instructions & Examples', 'Structured Intent'],
        explanation: 'Structured intent prompts gave large gains on high-ambiguity business analysis but reversed on low-ambiguity travel planning across DeepSeek-V3, Qwen-Max and Kimi in 2026.'
    },
    {
        setup: 'A user states a false fact with great certainty, and you compare a 1B base model with a 30B instruction-tuned one.',
        question: 'Which one follows the user\'s false fact more?',
        a: 'The 30B model',
        b: 'Neither model',
        c: 'The 1B model',
        e: 'Both equally',
        mmr: 200,
        tags: ['Personas & Tone', 'Stated Beliefs'],
        explanation: 'Across 16 Llama 3, Qwen 3 and Gemma 3 models in 2026, larger and instruction-tuned models followed beliefs stated in the context less than smaller and base models.'
    },
    {
        setup: 'You decide where to use expert personas: open-ended advice or closed factual quizzes.',
        question: 'Where did they help GPT-4 more in 2024?',
        a: 'Factual quizzes',
        b: 'Neither one',
        c: 'Open-ended advice',
        e: 'Both equally',
        mmr: 200,
        tags: ['Personas & Tone', 'Expert Personas'],
        explanation: 'Over 4,000 questions graded by openness in 2024, a single expert persona helped GPT-4 more on high-openness tasks than on closed knowledge questions.'
    },
    {
        setup: 'You add "You are a senior software engineer" before computer science questions to GPT-5.3.',
        question: 'Did the role improve factual accuracy in 2026?',
        a: 'Yes, sharply',
        b: 'Yes, slightly',
        c: 'Not significantly',
        e: 'It halved it',
        mmr: 200,
        tags: ['Personas & Tone', 'Expert Personas'],
        explanation: 'In a 2026 experiment on GPT-5.3, an aligned expert role made answers more detailed but did not significantly change factual accuracy. Role prompting shapes how information is communicated.'
    },
    {
        setup: 'A user adds a new constraint midway through a long chat, replacing an earlier one.',
        question: 'What did a 2026 benchmark find for accuracy?',
        a: 'It rose',
        b: 'It held',
        c: 'It fell',
        e: 'It doubled',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Constraint Tracking'],
        explanation: 'In a 2026 benchmark built from real conversations, constraints added or replaced at arbitrary points cost more than 9 percent accuracy, and following several constraints at once cost over 40 percent.'
    },
    {
        setup: 'Your assistant handles back-to-back unrelated tasks in one long chat.',
        question: 'Where did the old topic leak most?',
        a: 'Into the facts',
        b: 'Into the code',
        c: 'Into the style',
        e: 'Into the tokens',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Topic Switching'],
        explanation: 'Across five leading 2026 models, semantic inertia from an earlier topic showed mostly as stylistic residue in the next answer, strongest in its first 100 to 200 tokens, with weaker and task-dependent effects on facts.'
    },
    {
        setup: 'You test a persona chatbot only on its first two replies before shipping it.',
        question: 'What does 2024 drift evidence say that test misses?',
        a: 'Nothing important',
        b: 'Only latency',
        c: 'Later drift',
        e: 'Only formatting',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Instruction Drift'],
        explanation: 'Two instructed chatbots, LLaMA2-chat-70B and GPT-3.5, drifted significantly from their system prompts within eight rounds of conversation in 2024. A test of the first replies cannot see that.'
    },
    {
        setup: 'You must improve a classifier prompt and can try personas, chain of thought or a structured search.',
        question: 'Which gave the most consistent gains in 2025?',
        a: 'Persona prompts',
        b: 'Chain of thought',
        c: 'Structured search',
        e: 'Explanations',
        mmr: 200,
        tags: ['Technique Choice & Portability', 'Systematic Search'],
        explanation: 'Searching combinations of construct definitions, task instructions, coding guidance and examples, then selecting on training data, improved alignment with human coders much more than personas, chain of thought or explanations in 2025.'
    },
    {
        setup: 'A forecasting team adds "reason like a Bayesian statistician" to its prompts.',
        question: 'What did a 2025 study find that strategy did?',
        a: 'Large gains',
        b: 'Small gains',
        c: 'Lower accuracy',
        e: 'No output',
        mmr: 200,
        tags: ['Technique Choice & Portability', 'Forecasting'],
        explanation: 'Testing 38 prompts on Claude 3.5 Sonnet, GPT-4o, Llama 3.1 405B and o1 models in 2025, most variants gave negligible gains, and encouraging Bayesian reasoning had strong negative effects on accuracy.'
    },
    {
        setup: 'On some hard BIG-Bench tasks, scaling the model up without chain of thought gave flat curves.',
        question: 'What did adding chain of thought do to those curves?',
        a: 'Kept them flat',
        b: 'Made them fall',
        c: 'Made them rise sharply',
        e: 'Made them random',
        mmr: 200,
        tags: ['Chain of Thought & Faithfulness', 'Emergent Gains'],
        explanation: 'In 2022 work with PaLM and Codex, chain of thought turned flat scaling curves on several hard BIG-Bench tasks into emergent gains, and lifted the models past the average human rater on many tasks.'
    },
    {
        setup: 'Your app needs an explanation that matches how the answer was actually computed.',
        question: 'Which design guarantees that, per a 2023 study?',
        a: 'Longer chains',
        b: 'Expert personas',
        c: 'Solver-executed reasoning',
        e: 'Higher temperature',
        mmr: 200,
        tags: ['Chain of Thought & Faithfulness', 'Faithful Reasoning'],
        explanation: 'Translating a question into a symbolic reasoning chain that a deterministic solver executes guarantees the chain explains the answer, and it beat standard chain of thought on 9 of 10 benchmarks in 2023.'
    },
    {
        setup: 'Your self-consistency setup samples 40 answers for easy and hard questions alike.',
        question: 'What can you cut with little accuracy loss?',
        a: 'Nothing at all',
        b: 'The final vote',
        c: 'Most samples',
        e: 'The prompt',
        mmr: 200,
        tags: ['Chain of Thought & Faithfulness', 'Self-Consistency'],
        explanation: 'Adaptive and early-stopping methods cut self-consistency samples by up to 7.9 times with under 0.1 points lost in 2023 and by 80 percent on GSM8K in 2024, and confidence-weighted voting cut them by over 40 percent in 2025.'
    },
    {
        setup: 'A medical team picks a clinical fine-tuned model over a general one to handle varied doctor phrasing.',
        question: 'Which model was more brittle to phrasing in 2024?',
        a: 'The general one',
        b: 'Neither one',
        c: 'The clinical one',
        e: 'Both equally',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'Domain Models'],
        explanation: 'Across seven models with prompts collected from practising doctors in 2024, clinical models were more brittle to natural variation in instruction phrasing than their general-purpose counterparts.'
    },
    {
        setup: 'You want few-shot examples that keep working when users format inputs differently.',
        question: 'What did a 2025 study recommend for the examples?',
        a: 'One fixed style',
        b: 'No examples',
        c: 'Mixed styles',
        e: 'Longer examples',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'Few-Shot Prompting'],
        explanation: 'Mixing several formatting styles across few-shot examples reduced style-induced brittleness and improved performance across prompt variations in 2025, on several open models.'
    },
    {
        setup: 'You want to estimate a prompt\'s quality before paying for any model calls.',
        question: 'What did a 2026 study use to predict performance?',
        a: 'Prompt price',
        b: 'Author reviews',
        c: 'Linguistic features',
        e: 'Random guesses',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'Prompt Selection'],
        explanation: 'Across 9,000 controlled prompt variants on five open models in 2026, measurable linguistic features predicted performance before inference, explaining about 40 percent of variance.'
    },
    {
        setup: 'You pad a reasoning prompt with harmless filler to make it look thorough.',
        question: 'What did a controlled 2024 study find?',
        a: 'Accuracy rose',
        b: 'No effect',
        c: 'Accuracy fell',
        e: 'Speed rose',
        mmr: 200,
        tags: ['Instructions & Examples', 'Prompt Length'],
        explanation: 'Padding the same reasoning questions with irrelevant text degraded accuracy at input lengths far shorter than the technical maximum on 2024 models, in every version of the dataset.'
    },
    {
        setup: 'A teammate says the order of few-shot examples cannot matter because the model sees them all.',
        question: 'What did studies on GPT-3 and later models find?',
        a: 'Order never matters',
        b: 'Order matters slightly',
        c: 'Order matters greatly',
        e: 'Order affects speed',
        mmr: 200,
        tags: ['Instructions & Examples', 'Example Order'],
        explanation: 'Reordering the same examples moved GPT-3 accuracy from near chance to near state of the art on some tasks in 2021, and later studies, including 2025 models, found choosing the order worth 6 to 10.5 points.'
    },
    {
        setup: 'Your well-written zero-shot instruction already performs well on a known task.',
        question: 'Could adding examples make GPT-3 do worse, per 2021 work?',
        a: 'Never possible',
        b: 'Only with errors',
        c: 'Yes, it could',
        e: 'Only on math',
        mmr: 200,
        tags: ['Instructions & Examples', 'Zero-Shot'],
        explanation: 'With GPT-3 in 2021, zero-shot prompts could significantly outperform few-shot prompts, and the authors argued examples mainly locate a known task rather than teach a new one.'
    },
    {
        setup: 'A teammate spends hours tuning the emotional tone of prompts for GPT-4o mini and Gemini 2.0 Flash.',
        question: 'How much did tone matter overall in 2025 tests?',
        a: 'It dominated results',
        b: 'It doubled accuracy',
        c: 'It mattered little',
        e: 'It broke outputs',
        mmr: 200,
        tags: ['Personas & Tone', 'Prompt Tone'],
        explanation: 'On GPT-4o mini, Gemini 2.0 Flash and Llama 4 Scout in 2025, tone effects reached significance only in some humanities tasks and lost significance when aggregated across tasks.'
    },
    {
        setup: 'Your test harness opens with an anxious, worried story before each question to GPT-3.5.',
        question: 'Which output problem rose in a 2023 study?',
        a: 'Shorter answers',
        b: 'Slower answers',
        c: 'Biased answers',
        e: 'Polite answers',
        mmr: 200,
        tags: ['Personas & Tone', 'Emotional Framing'],
        explanation: 'Anxiety-inducing prompts increased GPT-3.5\'s biases on tasks measuring racism and ableism in 2023, and also changed its exploratory decision-making. Emotional text can change behavior beyond tone.'
    },
    {
        setup: 'Your app\'s prompts tend to sound fearful, for example "I am scared this will go wrong".',
        question: 'How did fear-framed prompts score in 2026 tests?',
        a: 'Highest of all',
        b: 'Same as joy',
        c: 'Lowest of all',
        e: 'Same as apathy',
        mmr: 200,
        tags: ['Personas & Tone', 'Emotional Framing'],
        explanation: 'Across five open-weight models on SuperGLUE in 2026, fear-framed prompts yielded the lowest performance, while joy and apathy framings scored up to 4.5 points higher.'
    },
    {
        setup: 'A model vendor cites near-perfect scores on older multi-turn benchmarks.',
        question: 'What did a realistic 2025 benchmark show for frontier models?',
        a: 'All above 90%',
        b: 'All near 75%',
        c: 'All below 50%',
        e: 'All at 100%',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Benchmarks'],
        explanation: 'All frontier models scored below 50 percent on a realistic 2025 multi-turn benchmark, with Claude 3.5 Sonnet of June 2024 best at 41.4 percent, despite near-perfect scores on earlier benchmarks.'
    },
    {
        setup: 'Your production team trims agent context aggressively to cut costs and drift.',
        question: 'What did a 2026 study find about the drift?',
        a: 'It disappeared',
        b: 'It eased',
        c: 'It worsened',
        e: 'It stayed identical',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Context Trimming'],
        explanation: 'Across nine 2026 models, bounding the context window steepened long-horizon decay, because the decay followed the number of steps rather than context length. Trimming is a common shortcut the data contradicts.'
    },
    {
        setup: 'You can add a confirmation check to only one kind of agent step.',
        question: 'Which steps most deserve it, per 2025 traces?',
        a: 'Read-only lookups',
        b: 'Final summaries',
        c: 'State changes',
        e: 'Planning notes',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Agent Failures'],
        explanation: 'On airline and retail benchmarks with 2025 state-of-the-art models, deviations in actions that changed the environment cut the odds of success by up to 92 to 96 percent, while read-only deviations had little effect.'
    },
    {
        setup: 'You need strong medical answers from an open 34B model and have no budget to fine-tune.',
        question: 'How far did prompting alone go in 2024?',
        a: 'Nothing usable yet',
        b: 'Below every baseline',
        c: 'Best open results',
        e: 'Only partial ties',
        mmr: 200,
        tags: ['Technique Choice & Portability', 'Prompting Strategies'],
        explanation: 'Combining few-shot, chain of thought and self-consistency, an open 34B model set the open-model state of the art on MedQA and other medical benchmarks in 2024, beating open models that had been fine-tuned.'
    },
    {
        setup: 'A clinical team compares a frozen 345M model and a frozen 8.9B model, both using learned soft prompts.',
        question: 'Which frozen model could compete with full tuning?',
        a: 'The 345M model',
        b: 'Neither of them',
        c: 'The 8.9B model',
        e: 'Both equally',
        mmr: 200,
        tags: ['Technique Choice & Portability', 'Prompt Tuning'],
        explanation: 'On the GatorTron clinical models in 2023, frozen models needed billions of parameters to be competitive with unfrozen ones, and soft prompting with a frozen 8.9B model gave the best cross-institution results.'
    },
    {
        setup: 'You A/B tested prompt formats on one model and plan to reuse the winner on another.',
        question: 'What does the evidence predict for the winner?',
        a: 'Stays the winner',
        b: 'Gets even better',
        c: 'May lose out',
        e: 'Always loses',
        mmr: 200,
        tags: ['Technique Choice & Portability', 'Prompt Portability'],
        explanation: 'Format performance correlates only weakly between models, so a prompt tuned on one model does not carry its advantage to another. Re-test the winner on each model.'
    },
];
exports.default = midPromptingQuestions;
