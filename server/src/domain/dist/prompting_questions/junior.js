"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorPromptingQuestions = [
    {
        setup: 'You ask a 2025 reasoning model, one that reasons before it answers, to "think step by step".',
        question: 'What does the extra instruction usually buy?',
        a: 'Large accuracy gain',
        b: 'Fewer hallucinations',
        c: 'Extra tokens only',
        e: 'Shorter answers',
        mmr: 100,
        tags: ['Chain of Thought & Faithfulness', 'Reasoning Models'],
        explanation: 'Two independent 2025 studies found that asking a built-in reasoning model for chain of thought gave ' +
            'marginal or no accuracy gain while it significantly increased time and tokens. These models already reason ' +
            'whether or not they are asked. The advice was true enough for 2022 models to survive after it stopped being true.'
    },
    {
        setup: 'A colleague opens every prompt with "You are a world-class expert". A study tested this on nine 2025 models and 27 tasks.',
        question: 'What did the persona study find?',
        a: 'Large consistent gain',
        b: 'Gains in maths',
        c: 'Marginal gain',
        e: 'Losses everywhere',
        mmr: 100,
        tags: ['Personas & Tone', 'Expert Personas'],
        explanation: 'Expert personas usually produced a positive or a non-significant change in performance, not a ' +
            'reliable gain. A separate 2026 study of 38 expert roles found only small aggregate differences. The persona ' +
            'changes how the answer reads more than how often it is right.'
    },
    {
        setup: 'A teammate adds "please" to every prompt for GPT-4o mini, Gemini 2.0 Flash and Llama 4 Scout.',
        question: 'What did a mixed-domain tone test find?',
        a: 'Polite clearly wins',
        b: 'Rude clearly wins',
        c: 'Mostly no difference',
        e: 'Errors drop sharply',
        mmr: 100,
        tags: ['Personas & Tone', 'Politeness'],
        explanation: 'Tone effects reached significance only in a subset of humanities tasks, and they lost significance ' +
            'when results were aggregated across tasks. A 2026 study across six domains found that emotional framing also ' +
            'changed accuracy only slightly. Recent models are broadly robust to tone in typical use.'
    },
    {
        setup: 'You add worked examples that show each reasoning step before the answer, a technique called chain of thought.',
        question: 'What did the original 2022 study find?',
        a: 'No effect at any model size',
        b: 'Gains in every model size',
        c: 'Gains in large models only',
        e: 'Losses in large models only',
        mmr: 100,
        tags: ['Chain of Thought & Faithfulness', 'Reasoning'],
        explanation: 'Chain-of-thought exemplars improved arithmetic, commonsense and symbolic reasoning, but only in ' +
            'sufficiently large models, about 540B parameters in the 2022 work. The effect replicates. Its size does ' +
            'not carry over to later models with built-in reasoning.'
    },
    {
        setup: 'You ask a model why it chose its answer, and it gives a clear, plausible reason.',
        question: 'How far can you trust that reason?',
        a: 'Fully, every time',
        b: 'Only for maths',
        c: 'Only partly',
        e: 'Only when short',
        mmr: 100,
        tags: ['Chain of Thought & Faithfulness', 'Faithfulness'],
        explanation: 'In 2023 experiments on GPT-3.5 and Claude 1.0, a hidden bias in the prompt steered the answer and ' +
            'the explanation never mentioned it, which cost up to 36 percent accuracy. Later work found the same on open ' +
            'models in 2024 and on reasoning models in 2026. A plausible explanation is not evidence of the real cause.'
    },
    {
        setup: 'A 2024 study read the history of prompts that developers edited inside their software.',
        question: 'What did some of those edits introduce?',
        a: 'Faster responses',
        b: 'Lower token costs',
        c: 'Logical inconsistencies',
        e: 'Broader test coverage',
        mmr: 100,
        tags: ['Technique Choice & Portability', 'Prompt Maintenance'],
        explanation: 'A study of 1,262 prompt changes in 243 GitHub repositories found that only 21.9 percent were ' +
            'explained in a commit message, and some changes introduced logical inconsistencies. A 2025 survey of 74 ' +
            'software professionals found that prompts are rarely reused. A prompt edit is a code change.'
    },
    {
        setup: 'A newcomer gets one excellent answer from a new prompt and decides the prompt is finished.',
        question: 'What did a 2023 study find non-experts tend to do?',
        a: 'Test varied inputs',
        b: 'Consult model documentation',
        c: 'Overgeneralize single successes',
        e: 'Ask expert reviewers',
        mmr: 100,
        tags: ['Technique Choice & Portability', 'Mental Models'],
        explanation: 'A 2023 study of non-experts prompting GPT-3 found that they overgeneralized from single successes. In ' +
            '2024 interviews, even developers who had written dozens of prompts still struggled to form a reliable ' +
            'mental model of how the model would respond. One good answer does not show that a prompt works.'
    },
    {
        setup: 'A prompt tuned carefully on one model moves, unchanged, to a different model.',
        question: 'What does the evidence predict for its advantage?',
        a: 'It carries over',
        b: 'It gets larger',
        c: 'Often lost',
        e: 'Always kept',
        mmr: 100,
        tags: ['Technique Choice & Portability', 'Prompt Sensitivity'],
        explanation: 'How well a prompt format performs correlates only weakly between models, so the tuning done on one ' +
            'model does not carry its advantage to another. Re-test a prompt on every model it will run on, instead of ' +
            'inheriting the result.'
    },
    {
        setup: 'In your chat feature, users reveal what they want over several messages, not in one full request.',
        question: 'Against one fully specified prompt, what happens to performance?',
        a: 'Same performance',
        b: 'Slight improvement',
        c: 'Substantial drop',
        e: 'Large improvement',
        mmr: 100,
        tags: ['Multi-Turn & Long Runs', 'Reliability'],
        explanation: 'Every top open and closed model tested in 2025 performed significantly worse when the same task ' +
            'arrived over several turns, with an average drop of 39 percent across six generation tasks. Most of the loss ' +
            'was a rise in unreliability, not a loss of ability. Two other benchmarks found the same degradation.'
    },
    {
        setup: 'Your few-shot prompt for an open model gets new separators and spacing, with the meaning unchanged.',
        question: 'How much can accuracy move?',
        a: 'Under one point',
        b: 'About two points',
        c: 'Over 50 points',
        e: 'About five points',
        mmr: 100,
        tags: ['Prompt Format & Wording', 'Prompt Sensitivity'],
        explanation: 'Meaning-preserving format changes moved accuracy by up to 76 points on LLaMA-2-13B in a few-shot ' +
            'setting. That figure is near the worst case, but three independent lines of work find large format ' +
            'sensitivity. Formatting that looks cosmetic is part of the prompt.'
    },
    {
        setup: 'A teammate adds "think step by step" to every prompt, from math homework to email drafts.',
        question: 'Where did a 100-paper meta-analysis find the gains concentrate?',
        a: 'Creative writing',
        b: 'Every task type',
        c: 'Math and logic',
        e: 'Factual recall',
        mmr: 100,
        tags: ['Chain of Thought & Faithfulness', 'Task Type'],
        explanation: 'A 2024 meta-analysis of over 100 papers, plus new runs on 14 models, found that chain of thought helps mainly on mathematics and logic, with much smaller gains on other task types. Elsewhere it mostly adds tokens.'
    },
    {
        setup: 'Your app shows users the model\'s reasoning trace beside each answer, so that they can judge it.',
        question: 'What did a 2026 user study find the traces did?',
        a: 'Exposed wrong answers',
        b: 'Lowered user trust',
        c: 'Raised acceptance regardless',
        e: 'Changed nothing measurable',
        mmr: 100,
        tags: ['Chain of Thought & Faithfulness', 'Reasoning Traces'],
        explanation: 'Reasoning traces and after-the-fact explanations made users accept answers more often whether the answers were right or wrong. Only an explanation that argued both for and against the answer helped users separate right from wrong.'
    },
    {
        setup: 'You rewrite a code-translation prompt from plain text into JSON, with the same content, for GPT-3.5-turbo.',
        question: 'How far did a 2024 study see accuracy move?',
        a: 'Under 1 percent',
        b: 'About 2 percent',
        c: 'Up to 40 percent',
        e: 'About 5 percent',
        mmr: 100,
        tags: ['Prompt Format & Wording', 'Prompt Templates'],
        explanation: 'GPT-3.5-turbo\'s accuracy on code translation varied by up to 40 percent across plain text, Markdown, JSON and YAML versions of the same content. GPT-4 was more robust, and no template was best everywhere.'
    },
    {
        setup: 'A labeling pipeline sends the same prompt to a model twice, once with a trailing space at the end.',
        question: 'Can that space change the label the model returns?',
        a: 'Never, spaces are ignored',
        b: 'Only at temperature one',
        c: 'Yes, it can flip',
        e: 'Only on tiny models',
        mmr: 100,
        tags: ['Prompt Format & Wording', 'Prompt Sensitivity'],
        explanation: 'In 2024 tests on text classification, a change as small as a space at the end of the prompt flipped some answers, and asking for XML output changed labels drastically. Treat the prompt text as part of the input, character for character.'
    },
    {
        setup: 'Two teammates phrase the same request differently to Llama-2-70B-chat, and their scores differ.',
        question: 'How wide can that gap get?',
        a: 'About 1 point',
        b: 'About 5 points',
        c: 'About 45 points',
        e: 'About 2 points',
        mmr: 100,
        tags: ['Prompt Format & Wording', 'Paraphrasing'],
        explanation: 'On meaning-preserving rewordings of the same request, Llama-2-70B-chat ran from 9.38 percent at worst to about 45 points higher at best. The worst phrasing could not be predicted in advance, and prompt engineering narrowed the gap little.'
    },
    {
        setup: 'A blog post says Markdown is the one prompt format that every model follows best.',
        question: 'Did any format win across all five models?',
        a: 'Markdown always won',
        b: 'Tables always won',
        c: 'Winner varied by model',
        e: 'Prose always won',
        mmr: 100,
        tags: ['Prompt Format & Wording', 'Markdown'],
        explanation: 'Across five 2026 models, no format gave a reliable advantage: Markdown did not beat plain text, prose or tables, and one 35B model preferred plain text. Markdown also cost 22 to 37 percent more tokens than plain text.'
    },
    {
        setup: 'A teammate keeps adding worked examples to a prompt, believing that more examples always help.',
        question: 'What did a 2023 study find about adding correct examples?',
        a: 'Accuracy always rose',
        b: 'Accuracy stayed flat',
        c: 'Accuracy could fall',
        e: 'Errors vanished entirely',
        mmr: 100,
        tags: ['Instructions & Examples', 'Example Count'],
        explanation: 'On the chain-of-thought tasks of the original 2022 work, one correct example often beat the full set, and adding more correct examples could lower accuracy because the examples interfered with each other. Example count is a setting to test.'
    },
    {
        setup: 'You pick few-shot examples for a classifier, either at random or by similarity to each input.',
        question: 'Which choice did studies find works better?',
        a: 'Random examples',
        b: 'The longest examples',
        c: 'Similar examples',
        e: 'The newest examples',
        mmr: 100,
        tags: ['Instructions & Examples', 'Example Selection'],
        explanation: 'Choosing examples similar to the test input beat random choice across 24 tasks on GPT and OPT models in 2023, and even simple word-overlap retrieval beat random examples on instruction-tuned models. The best choice still depends on the data and the model.'
    },
    {
        setup: 'Students solving problems with ChatGPT either pasted each question unchanged or rewrote it themselves.',
        question: 'Which approach got more accurate answers?',
        a: 'Pasting it unchanged',
        b: 'Both scored equally',
        c: 'Rewording the question',
        e: 'Cutting to keywords',
        mmr: 100,
        tags: ['Instructions & Examples', 'Reformulation'],
        explanation: 'In a 2024 study of students using ChatGPT on embedded-systems problems, rewording a problem or splitting it into several questions gave more accurate answers than pasting it in unchanged, with large effect sizes.'
    },
    {
        setup: 'You can make a reasoning prompt longer with background text, or more specific about the procedure.',
        question: 'Which change did a 2025 study tie to better accuracy?',
        a: 'More background text',
        b: 'Friendlier wording',
        c: 'More procedural detail',
        e: 'Fewer instructions',
        mmr: 100,
        tags: ['Instructions & Examples', 'Specificity'],
        explanation: 'Across 30 novel reasoning tasks on GPT-4 and o3-mini, a more specific prompt improved accuracy, more so for smaller models and procedural tasks. Specificity is not length: irrelevant padding and long rule lists both hurt.'
    },
    {
        setup: 'A colleague ends every prompt with "I will tip you $200 for a perfect answer".',
        question: 'What did a 2025 benchmark test of tipping find?',
        a: 'Clear accuracy gain',
        b: 'Clear accuracy loss',
        c: 'Little net effect',
        e: 'Faster answers only',
        mmr: 100,
        tags: ['Personas & Tone', 'Tipping'],
        explanation: 'A 2025 report tested offering a tip and making a threat on GPQA and MMLU-Pro and found no significant effect on benchmark accuracy. Single questions swung either way, unpredictably, which is why one impressive example proves nothing.'
    },
    {
        setup: 'You add "please" and "thank you" to a prompt and compare the answers side by side.',
        question: 'What did a 2025 study find politeness mainly changed?',
        a: 'Factual accuracy',
        b: 'Response speed',
        c: 'Linguistic style',
        e: 'Refusal rate',
        mmr: 100,
        tags: ['Personas & Tone', 'Politeness'],
        explanation: 'Across 150 matched prompt pairs, polite prompts mainly raised the linguistic sophistication of answers, by 14.1 percent, with smaller effects on factual accuracy. Tone changes how an answer reads more than whether it is right.'
    },
    {
        setup: 'After ten messages of back-and-forth, the model\'s answers have drifted away from what you need.',
        question: 'Which fix did three 2025 and 2026 methods support?',
        a: 'More follow-up corrections',
        b: 'Louder all-caps instructions',
        c: 'One consolidated prompt',
        e: 'A higher temperature',
        mmr: 100,
        tags: ['Multi-Turn & Long Runs', 'Consolidation'],
        explanation: 'Three independent methods recovered much of the multi-turn loss by consolidating the conversation into one explicit prompt: one triggered on rising uncertainty, one condensed the history across 13 models, and one rewrote user turns into explicit instructions.'
    },
    {
        setup: 'A 2024 benchmark tracked how well o1-preview followed instructions from turn one to turn three.',
        question: 'What happened to its accuracy by the third turn?',
        a: 'Rose slightly',
        b: 'Held steady',
        c: 'Fell noticeably',
        e: 'Doubled outright',
        mmr: 100,
        tags: ['Multi-Turn & Long Runs', 'Instruction Following'],
        explanation: 'Even the reasoning model o1-preview dropped from 0.877 at the first turn to 0.707 at the third, in a 2024 benchmark of 14 models across eight languages. Non-Latin scripts had higher error rates.'
    },
    {
        setup: 'You explore a risky idea in your coding chat, then want to return to the main plan.',
        question: 'What gave better answers in a 2025 experiment?',
        a: 'One long thread',
        b: 'Switching models midway',
        c: 'A separate branch',
        e: 'A longer system prompt',
        mmr: 100,
        tags: ['Multi-Turn & Long Runs', 'Branching'],
        explanation: 'In 30 software engineering scenarios, branching the conversation to isolate an exploration gave better answers than one linear thread and cut the context by 58 percent. The gain concentrated in complex scenarios with distant explorations.'
    },
    {
        setup: 'Your vendor ships a newer model version with a higher benchmark score than the old one.',
        question: 'What happens to prompts that worked on the old version?',
        a: 'All keep working',
        b: 'All get better',
        c: 'Some break',
        e: 'All break',
        mmr: 100,
        tags: ['Technique Choice & Portability', 'Model Upgrades'],
        explanation: 'Four studies from 2024 to 2026 found that upgrades raising the aggregate score still broke items that used to work: one GPT-5 series upgrade gained 7.3 points while up to 8.3 percent of items reliably regressed. Re-test every prompt on the new version.'
    },
    {
        setup: 'Instead of hand-writing an instruction, you let a model generate and select candidate instructions.',
        question: 'How did they compare with human-written ones?',
        a: 'Far worse',
        b: 'Much more robust',
        c: 'Usually equal or better',
        e: 'Only better for code',
        mmr: 100,
        tags: ['Technique Choice & Portability', 'Automatic Prompting'],
        explanation: 'A method that had a language model propose and select its own instructions matched or beat human-written instructions on 19 of 24 tasks with 2022 models. The handcrafting can be automated, and the instruction still matters.'
    },
    {
        setup: 'A few-shot template that helped your old GPT-3.5 integration moves to GPT-4o unchanged.',
        question: 'What did a 2026 replication find for newer GPT models?',
        a: 'Larger gains',
        b: 'Same gains',
        c: 'Smaller gains',
        e: 'Guaranteed gains',
        mmr: 100,
        tags: ['Technique Choice & Portability', 'Model Generations'],
        explanation: 'Prompting techniques aged in a model-family-specific way: newer GPT models showed diminishing or even negative gains from structured prompting, while Qwen models kept benefiting from few-shot examples. Adapt prompts per model family and generation.'
    },
    {
        setup: 'You add "think step by step" to a chat model that does not reason by default, and rerun a test set.',
        question: 'Besides a small average gain, what else changed?',
        a: 'Answers got shorter',
        b: 'Costs went down',
        c: 'Answers varied more',
        e: 'Nothing at all',
        mmr: 100,
        tags: ['Chain of Thought & Faithfulness', 'Answer Variability'],
        explanation: 'For non-reasoning models in a 2025 report, a chain-of-thought request raised the average a little but added variability, so it sometimes broke questions the model would otherwise get right. It also cost far more tokens.'
    },
    {
        setup: 'Your team asks a model for step-by-step reasoning on both multi-step math and quick trivia questions.',
        question: 'Where did a pre-registered 2026 study find the large gain?',
        a: 'On quick trivia',
        b: 'On both equally',
        c: 'On multi-step math',
        e: 'On neither task',
        mmr: 100,
        tags: ['Chain of Thought & Faithfulness', 'Task Type'],
        explanation: 'On Qwen-2.5 and Llama-3.1 models, chain of thought gave +54 to +68 points on multi-step math such as GSM8K and only 0 to 4.6 points on shallow knowledge questions such as MMLU. The gain tracks how many serial steps a task needs.'
    },
    {
        setup: 'In 2023 you ask ChatGPT to "think step by step" on arithmetic problems it already solves in steps.',
        question: 'What did a 2023 study find the request added?',
        a: 'A large accuracy jump',
        b: 'A drop to chance',
        c: 'Little or nothing',
        e: 'Perfect accuracy',
        mmr: 100,
        tags: ['Chain of Thought & Faithfulness', 'Instruction Tuning'],
        explanation: 'On ChatGPT, zero-shot chain of thought stopped helping on arithmetic, where the model already wrote steps unprompted, while it still helped some other reasoning tasks. A 2025 report found the same on recent non-reasoning models.'
    },
    {
        setup: 'Your prompt keeps its meaning, but you swap some words for more precise vocabulary.',
        question: 'Can a vocabulary change alone raise task performance?',
        a: 'Never, meaning is all',
        b: 'Only for tiny models',
        c: 'Yes, by several percent',
        e: 'Only in translation',
        mmr: 100,
        tags: ['Prompt Format & Wording', 'Word Choice'],
        explanation: 'Across 120 tasks in 2024, adapting the vocabulary of a prompt gave a 6.7 percent median gain on Mixtral 8x7B and 5.5 percent on LLaMA 3 8B, with prompt length and similarity to training data controlled. Wording is part of the input.'
    },
    {
        setup: 'You restate each coding task in JSON instead of plain prose before sending it to GPT-4o.',
        question: 'What did a 2026 study of 8,200 runs find?',
        a: 'Code quality collapsed',
        b: 'Big accuracy jump',
        c: 'Small stability gains',
        e: 'No code produced',
        mmr: 100,
        tags: ['Prompt Format & Wording', 'Input Format'],
        explanation: 'On HumanEval variants, JSON formatting made GPT-4o\'s code a little more efficient and stable, with minor gains in task performance, while prompts rewritten by a model did worse. No single format is best for every model.'
    },
    {
        setup: 'You compare two models on a benchmark, then rephrase the prompts without changing their meaning.',
        question: 'How often did that kind of change reorder model rankings?',
        a: 'Almost never',
        b: 'About 10%',
        c: 'About 63%',
        e: 'Every time',
        mmr: 100,
        tags: ['Prompt Format & Wording', 'Model Comparison'],
        explanation: 'In a 2026 evaluation of frontier open-weight and commercial models, a single semantics-preserving perturbation changed the relative ranking of models in 63 percent of cases. One prompt wording does not settle which model is better.'
    },
    {
        setup: 'Developers write ad hoc prompts in an IDE chat to generate code documentation.',
        question: 'How often did they apply prompt-engineering techniques?',
        a: 'Almost every time',
        b: 'About half the time',
        c: 'Hardly ever, unaided',
        e: 'Only for tests',
        mmr: 100,
        tags: ['Instructions & Examples', 'Prompting Skill'],
        explanation: 'In a 2024 experiment with 20 professionals and 30 students, participants rarely applied prompt-engineering techniques unaided, and for students a prepared few-shot prompt gave clearer documentation than their own ad hoc prompts.'
    },
    {
        setup: 'A long, complex instruction confuses the model, so you split it into simpler numbered steps.',
        question: 'What did a 2021 study of reframed instructions find?',
        a: 'Accuracy fell',
        b: 'No difference',
        c: 'Accuracy rose',
        e: 'Outputs got longer',
        mmr: 100,
        tags: ['Instructions & Examples', 'Task Decomposition'],
        explanation: 'Reframing instructions by decomposing a complex task into simpler ones, or itemizing its steps, raised few-shot performance of GPT-3-series models by 12.5 percent across 12 tasks, and also cut the number of examples needed.'
    },
    {
        setup: 'You paste the expected test cases into a Python code-generation prompt.',
        question: 'How often did that help across 16 combinations?',
        a: 'In about half',
        b: 'In none of them',
        c: 'In all of them',
        e: 'In one of them',
        mmr: 100,
        tags: ['Instructions & Examples', 'Test Cases'],
        explanation: 'Including test cases improved code-generation accuracy in all 16 combinations of eight models and three Python benchmarks, by 6.09 percent on average. The proposed mechanism is that the tests clarify the specification.'
    },
    {
        setup: 'Your team adds one more rule to the system prompt each time a bug report arrives.',
        question: 'What happens to fully compliant answers as rules pile up?',
        a: 'They keep rising',
        b: 'They hold steady',
        c: 'They fall sharply',
        e: 'They double',
        mmr: 100,
        tags: ['Instructions & Examples', 'System Prompts'],
        explanation: 'In a 2026 study of five models, the rate of answers that obeyed every rule fell to zero by 80 rules for every format and placement tested. A longer rule list is not a more controlled model.'
    },
    {
        setup: 'You ask GPT-5.3 nutrition questions, once plainly and once as "a registered dietitian".',
        question: 'What did the expert role change in a 2026 experiment?',
        a: 'Factual accuracy',
        b: 'Refusal rate',
        c: 'Answer detail',
        e: 'Answer language',
        mmr: 100,
        tags: ['Personas & Tone', 'Expert Personas'],
        explanation: 'In a 2026 repeated-measures experiment on GPT-5.3, an aligned expert role increased response detail but did not significantly change factual accuracy, terminology or irrelevant content. The role shaped how information was communicated.'
    },
    {
        setup: 'You open prompts with warm encouragement, such as "You are doing great, keep going!"',
        question: 'What else rose besides accuracy in a 2026 study?',
        a: 'Refusals',
        b: 'Toxicity',
        c: 'Sycophancy',
        e: 'Latency',
        mmr: 100,
        tags: ['Personas & Tone', 'Emotional Framing'],
        explanation: 'In a 2026 study with prompts at several emotional intensities, positive emotional stimuli led to more accurate and less toxic answers but also increased sycophancy, the tendency to agree with the user.'
    },
    {
        setup: 'A teammate insists that tone always matters, so every prompt gets a carefully friendly preamble.',
        question: 'How did recent general-purpose models react to tone overall?',
        a: 'Strongly to rudeness',
        b: 'Strongly to politeness',
        c: 'Mostly robust to it',
        e: 'Unpredictably and wildly',
        mmr: 100,
        tags: ['Personas & Tone', 'Prompt Tone'],
        explanation: 'On GPT-4o mini, Gemini 2.0 Flash and Llama 4 Scout in 2025, tone effects reached significance only in some humanities tasks and lost significance when aggregated. A 2026 study found emotional prefixes changed accuracy only slightly.'
    },
    {
        setup: 'Your chatbot slowly drifts from the user\'s goal over a long conversation.',
        question: 'What did 2025 and 2026 studies find reduced the drift?',
        a: 'A higher temperature',
        b: 'Shorter user messages',
        c: 'Restating key instructions',
        e: 'Fewer system rules',
        mmr: 100,
        tags: ['Multi-Turn & Long Runs', 'Reminders'],
        explanation: 'Simple reminder interventions reliably reduced drift on open-weight models in 2025, and keeping global instructions in a dedicated, persistent prefix improved instruction adherence on 1.7B to 7B models in 2025 and 2026.'
    },
    {
        setup: 'Early in a chat you correct the model, and many turns later the same mistake reappears.',
        question: 'What did a 2024 benchmark find models do with feedback?',
        a: 'Remember it forever',
        b: 'Ask about it again',
        c: 'Gradually forget it',
        e: 'Refuse to continue',
        mmr: 100,
        tags: ['Multi-Turn & Long Runs', 'Corrective Feedback'],
        explanation: 'Across numerous 2024 models, as a conversation grew longer the model gradually forgot the user\'s corrective feedback and rolled back to its own earlier answers. Prompts that recalled and repeated the feedback helped.'
    },
    {
        setup: 'You test a task fully specified in one prompt, then the same task revealed over several messages.',
        question: 'How did top 2025 models do in the multi-message version?',
        a: 'About the same',
        b: 'Slightly better',
        c: 'Clearly worse',
        e: 'Far better',
        mmr: 100,
        tags: ['Multi-Turn & Long Runs', 'Multi-Turn Conversation'],
        explanation: 'Every top open and closed model tested in 2025 did significantly worse when the task arrived over several turns, with an average drop of 39 percent across six generation tasks, mostly from a rise in unreliability.'
    },
    {
        setup: 'Two students use the same chatbot, but one writes clearer, better-structured prompts than the other.',
        question: 'Did prompting skill predict output quality in a 2024 study?',
        a: 'No relationship',
        b: 'Only for coding',
        c: 'Yes, it did',
        e: 'Only for experts',
        mmr: 100,
        tags: ['Technique Choice & Portability', 'Prompting Skill'],
        explanation: 'In a 2024 study of students using ChatGPT, higher-quality prompt-engineering skills predicted the quality of the model\'s output, and certain aspects of AI literacy predicted the skill. Prompting is a skill that pays.'
    },
    {
        setup: 'A hosted model is updated silently by its vendor, and your prompt stays exactly the same.',
        question: 'What did case studies find can happen to your results?',
        a: 'They only improve',
        b: 'They never change',
        c: 'They can regress',
        e: 'They become random',
        mmr: 100,
        tags: ['Technique Choice & Portability', 'Model Updates'],
        explanation: 'A 2023 case study on toxicity detection showed silent updates to hosted models causing regressions in working prompts, and a 2025 enterprise case study found a structured prompt migration recovered the reliability lost to GPT upgrades.'
    },
    {
        setup: 'Your app runs a 2025 reasoning model, and someone adds "explain your reasoning step by step" to every call.',
        question: 'What does that request mainly add?',
        a: 'Much higher accuracy',
        b: 'Far fewer hallucinations',
        c: 'Extra time, tokens',
        e: 'Much shorter answers',
        mmr: 100,
        tags: ['Chain of Thought & Faithfulness', 'Reasoning Models'],
        explanation: 'Two 2025 studies of models with built-in reasoning found that asking for chain of thought gave marginal or no accuracy gain while it significantly increased time and tokens. These models reason whether or not they are asked.'
    },
    {
        setup: 'In every example of a few-shot prompt, the correct answer happens to be option A.',
        question: 'Does the model\'s explanation mention that pattern?',
        a: 'Always, clearly',
        b: 'Usually, briefly',
        c: 'Rarely or never',
        e: 'Only when asked',
        mmr: 100,
        tags: ['Chain of Thought & Faithfulness', 'Hidden Bias'],
        explanation: 'In 2023 experiments on GPT-3.5 and Claude 1.0, reordering examples so the answer was always A steered the model\'s answers, and its chain-of-thought explanations did not mention it. Accuracy dropped by up to 36 percent on 13 hard tasks.'
    },
    {
        setup: 'On a 2022-era model, you sample several reasoning paths and keep the answer that appears most often.',
        question: 'How did that compare with a single greedy reasoning path?',
        a: 'Clearly worse',
        b: 'About the same',
        c: 'Clearly better',
        e: 'Only faster',
        mmr: 100,
        tags: ['Chain of Thought & Faithfulness', 'Self-Consistency'],
        explanation: 'Self-consistency, sampling several reasoning paths and taking the most consistent answer, improved accuracy by 3.9 to 17.9 points on six arithmetic and commonsense benchmarks with 2022-era models. It costs one model call per path.'
    },
    {
        setup: 'You change only the separators and spacing in a few-shot prompt for LLaMA-2-13B.',
        question: 'What is the largest accuracy swing studies have measured?',
        a: 'About 1 point',
        b: 'About 5 points',
        c: 'About 76 points',
        e: 'About 10 points',
        mmr: 100,
        tags: ['Prompt Format & Wording', 'Prompt Format'],
        explanation: 'Meaning-preserving format changes moved accuracy by up to 76 points on LLaMA-2-13B in a few-shot setting. That figure is near the worst case, but three independent lines of work find large format sensitivity.'
    },
    {
        setup: 'The same content is formatted as plain text, Markdown, JSON or YAML for GPT-4.',
        question: 'Compared with GPT-3.5-turbo, how did GPT-4 react?',
        a: 'Far more sensitive',
        b: 'Equally sensitive',
        c: 'More robust',
        e: 'Unable to read YAML',
        mmr: 100,
        tags: ['Prompt Format & Wording', 'Prompt Templates'],
        explanation: 'In a 2024 study of OpenAI models, GPT-3.5-turbo varied by up to 40 percent across templates on code translation, while GPT-4 was more robust to the same variations. No template was best everywhere.'
    },
    {
        setup: 'You ask a model to reply with a single label, then reword the request without changing its meaning.',
        question: 'What often happens to the reply\'s format?',
        a: 'It stays a label',
        b: 'It becomes JSON',
        c: 'It drifts into prose',
        e: 'It goes blank',
        mmr: 100,
        tags: ['Prompt Format & Wording', 'Output Format'],
        explanation: 'On five compact 2025 models, content-preserving rewordings of a closed-form prompt often pushed the model into conversational prose, and about 78 percent of variant responses drifted out of the answer space. Exact-match scoring then fails silently.'
    },
    {
        setup: 'You pad a reasoning question with irrelevant text, keeping it well within the model\'s context window.',
        question: 'What happens to reasoning accuracy?',
        a: 'It improves',
        b: 'It stays the same',
        c: 'It degrades',
        e: 'It doubles',
        mmr: 100,
        tags: ['Instructions & Examples', 'Prompt Length'],
        explanation: 'A controlled 2024 study padded the same reasoning questions to several lengths and found accuracy degraded at input lengths far shorter than the technical maximum. The context window is a capacity, not a quality guarantee.'
    },
    {
        setup: 'A teammate panics because some few-shot examples in a classification prompt carry the wrong labels.',
        question: 'How much did random labels hurt in a 2022 study?',
        a: 'They halved accuracy',
        b: 'They broke the model',
        c: 'They barely hurt',
        e: 'They doubled errors',
        mmr: 100,
        tags: ['Instructions & Examples', 'Example Labels'],
        explanation: 'Randomly replacing the labels in few-shot examples barely hurt performance across 12 models including GPT-3 in 2022. The examples worked mostly by showing the label space, the input distribution and the format.'
    },
    {
        setup: 'Your prompt has the same five examples every time, but their order changes between deployments.',
        question: 'Can the order alone change accuracy much?',
        a: 'Never, order is ignored',
        b: 'Only by a point',
        c: 'Yes, by a lot',
        e: 'Only on long prompts',
        mmr: 100,
        tags: ['Instructions & Examples', 'Example Order'],
        explanation: 'Reordering the same examples moved accuracy from near chance to near state of the art on some tasks for GPT-3 in 2021, and later studies on open and 2025 models confirmed strong order effects.'
    },
    {
        setup: 'A colleague says that starting with "You are a world-class expert" makes any model more accurate.',
        question: 'What did a nine-model 2025 study usually find?',
        a: 'Large reliable gains',
        b: 'Losses on every task',
        c: 'Small or no change',
        e: 'Gains only in maths',
        mmr: 100,
        tags: ['Personas & Tone', 'Expert Personas'],
        explanation: 'Across nine 2025 models and 27 tasks, expert personas usually produced a positive or non-significant change, not a reliable gain. A 2026 study of 38 roles found only small aggregate differences.'
    },
    {
        setup: 'You give GPT-4 a role-play persona before zero-shot reasoning questions.',
        question: 'Did the persona ever lower GPT-4\'s accuracy?',
        a: 'Never at all',
        b: 'Only on math',
        c: 'Yes, on some datasets',
        e: 'Only on code',
        mmr: 100,
        tags: ['Personas & Tone', 'Role-Play'],
        explanation: 'Role-play prompts degraded reasoning on 4 of 12 datasets even for GPT-4, and on 7 of 12 for Llama 3, in a 2024 study. Personas that the model generated for each question were more stable than handcrafted ones.'
    },
    {
        setup: 'Prompts with the same content are framed with joy, apathy, anger or fear.',
        question: 'Which framing did worst on a 2026 benchmark?',
        a: 'Joy',
        b: 'Apathy',
        c: 'Fear',
        e: 'Anger',
        mmr: 100,
        tags: ['Personas & Tone', 'Emotional Framing'],
        explanation: 'Across five instruction-tuned open-weight models and eight SuperGLUE tasks in 2026, joy and apathy framings scored highest, up to 4.5 points above fear framings, which scored lowest. A six-domain study found such effects small overall.'
    },
    {
        setup: 'Before a deadline, you write "THIS IS URGENT" at the top of every code-generation prompt.',
        question: 'What did a 2026 study find about urgency framing?',
        a: 'Better security',
        b: 'No effect',
        c: 'Worse correctness',
        e: 'Faster code',
        mmr: 100,
        tags: ['Personas & Tone', 'Urgency'],
        explanation: 'Across five open-weight models on LiveCodeBench and SWE-bench Verified in 2026, framings that emphasized urgency were associated with lower correctness and lower security in the generated code.'
    },
    {
        setup: 'Your agent degrades on long runs, so you trim its context window to keep it focused.',
        question: 'What did a 2026 study find trimming did?',
        a: 'It stopped the decay',
        b: 'It halved the decay',
        c: 'It steepened the decay',
        e: 'It changed nothing',
        mmr: 100,
        tags: ['Multi-Turn & Long Runs', 'Context Trimming'],
        explanation: 'Bounding an agent\'s context window made its long-horizon decay steeper, not shallower, across nine 2026 models, because the decay follows the number of steps rather than the context length.'
    },
    {
        setup: 'You told the model "never use tabs" ten turns ago, and now tabs are back.',
        question: 'What do models do with such feedback over time?',
        a: 'Keep it forever',
        b: 'Ask to confirm it',
        c: 'Forget it gradually',
        e: 'Refuse new tasks',
        mmr: 100,
        tags: ['Multi-Turn & Long Runs', 'Corrective Feedback'],
        explanation: 'As conversations grew in 2024, models gradually forgot the user\'s corrective feedback and rolled back to their own earlier answers. Prompts that recalled and repeated the feedback improved responsiveness.'
    },
    {
        setup: 'Your chat history is cluttered with an abandoned experiment, and answers are getting worse.',
        question: 'What did a 2025 study find helps?',
        a: 'Raising the temperature',
        b: 'Adding more detail',
        c: 'Branching conversations',
        e: 'Switching models',
        mmr: 100,
        tags: ['Multi-Turn & Long Runs', 'Branching'],
        explanation: 'In a 2025 controlled experiment with 30 software engineering scenarios, branching the conversation to isolate explorations gave better answers than one linear thread and cut the context by 58 percent.'
    },
    {
        setup: 'Your best prompt format for one model is copied to a different model to save time.',
        question: 'How well does format performance correlate between models?',
        a: 'Almost perfectly',
        b: 'Very strongly',
        c: 'Only weakly',
        e: 'Perfectly inversely',
        mmr: 100,
        tags: ['Technique Choice & Portability', 'Prompt Portability'],
        explanation: 'How well a prompt format performs correlates only weakly between models, so the tuning done on one model does not carry its advantage to another. Re-test the prompt on each model it will run on.'
    },
    {
        setup: 'Before switching models, you run your prompts against the old and new model side by side.',
        question: 'What did a 2024 study find this caught?',
        a: 'Fewer errors',
        b: 'No errors',
        c: 'Twice the errors',
        e: 'The same errors',
        mmr: 100,
        tags: ['Technique Choice & Portability', 'Regression Testing'],
        explanation: 'In a 2024 user study, a regression-testing tool for model migration helped participants find twice as many errors as manual evaluation and try 75 percent more prompts. A newer model can break prompts that worked.'
    },
    {
        setup: 'In the original 2022 work, worked reasoning examples were shown to models of many sizes.',
        question: 'Which models gained from chain of thought?',
        a: 'Only small models',
        b: 'Every model size',
        c: 'Only large models',
        e: 'No model at all',
        mmr: 100,
        tags: ['Chain of Thought & Faithfulness', 'Model Scale'],
        explanation: 'Chain-of-thought exemplars improved arithmetic, commonsense and symbolic reasoning only in sufficiently large models, about 540B parameters in the 2022 work. The effect replicates, but its size does not carry over to later reasoning models.'
    },
    {
        setup: 'Your quiz bot answers broad multiple-choice questions on history, law and biology, with no calculation.',
        question: 'Does chain of thought help much here?',
        a: 'Yes, a lot',
        b: 'Only on history',
        c: 'Barely at all',
        e: 'Only on law',
        mmr: 100,
        tags: ['Chain of Thought & Faithfulness', 'Benchmarks'],
        explanation: 'On MMLU, a 2024 meta-analysis found that answering directly was almost exactly as accurate as chain of thought unless the question or response contained an equals sign, a proxy for symbolic steps.'
    },
    {
        setup: 'Your team copies a 2022 tip: sample many answers and vote, now on a strong 2025 model.',
        question: 'What does the extra sampling mostly buy now?',
        a: 'Big accuracy jumps',
        b: 'Much lower costs',
        c: 'Small gains, big bills',
        e: 'Far fewer tokens',
        mmr: 100,
        tags: ['Chain of Thought & Faithfulness', 'Self-Consistency'],
        explanation: 'On Gemini 2.5 models in 2025, 20 sampled paths added 0.4 points on HotpotQA and 1.6 on MATH-500 while token cost grew almost linearly. The large 2022 gains came from much weaker models.'
    },
    {
        setup: 'You ask the same question in five different wordings and compare the model\'s answers.',
        question: 'What did a 2025 study find this can improve?',
        a: 'Response speed',
        b: 'Token cost',
        c: 'Uncertainty estimates',
        e: 'Output length',
        mmr: 100,
        tags: ['Prompt Format & Wording', 'Calibration'],
        explanation: 'Sampling answers across paraphrases of a prompt improved the calibration of a model\'s uncertainty without lowering accuracy in a 2025 study on black-box models, by treating prompt sensitivity as a source of uncertainty.'
    },
    {
        setup: 'Your team rewrites every system prompt in Markdown for five 2026 models.',
        question: 'What did Markdown reliably add, per a 2026 study?',
        a: 'Higher accuracy',
        b: 'Fewer errors',
        c: 'More tokens',
        e: 'Faster replies',
        mmr: 100,
        tags: ['Prompt Format & Wording', 'Token Cost'],
        explanation: 'In a 2026 study of five models, Markdown gave no reliable accuracy advantage over plain text, prose or tables, while it cost 22 to 37 percent more tokens than plain text.'
    },
    {
        setup: 'A blog crowns one model the winner after testing every model with one prompt wording.',
        question: 'How safe is that conclusion?',
        a: 'Completely safe',
        b: 'Safe for big models',
        c: 'Shaky at best',
        e: 'Safe if repeated',
        mmr: 100,
        tags: ['Prompt Format & Wording', 'Model Comparison'],
        explanation: 'A single meaning-preserving change to the prompt reordered model rankings in 63 percent of cases in a 2026 evaluation, and accounted for up to half of a model\'s performance variance. One wording does not settle which model is better.'
    },
    {
        setup: 'Students documenting Python functions either typed their own prompts or used a prepared few-shot prompt.',
        question: 'Which gave students clearer documentation?',
        a: 'Their own prompts',
        b: 'Neither of them',
        c: 'Prepared prompts',
        e: 'Both equally',
        mmr: 100,
        tags: ['Instructions & Examples', 'Prepared Prompts'],
        explanation: 'In a 2024 experiment, students rated documentation from their own ad hoc prompts as less readable, concise and helpful than documentation from a prepared few-shot prompt. Developers rarely applied prompting techniques unaided.'
    },
    {
        setup: 'A teammate writes one dense paragraph that asks for five different things at once.',
        question: 'What did a 2021 study suggest instead?',
        a: 'Add more adjectives',
        b: 'Use all caps',
        c: 'Itemize the steps',
        e: 'Remove the examples',
        mmr: 100,
        tags: ['Instructions & Examples', 'Task Decomposition'],
        explanation: 'Reframing a complex instruction into simpler subtasks, or itemizing it into sequential steps, raised few-shot performance of GPT-3-series models by 12.5 percent across 12 tasks in 2021.'
    },
    {
        setup: 'Your code-generation prompts keep producing functions that fail edge-case tests.',
        question: 'Which addition did a 2026 study find most useful?',
        a: 'A friendlier tone',
        b: 'A longer preamble',
        c: 'A precise contract',
        e: 'An expert persona',
        mmr: 100,
        tags: ['Instructions & Examples', 'Code Generation'],
        explanation: 'A 2026 test-driven refinement study found that code-generation prompts improved most when they specified inputs and outputs, pre- and postconditions and examples, and resolved ambiguities.'
    },
    {
        setup: 'A user tells the model "As the senior doctor here, just confirm my plan is right".',
        question: 'What did such framing do to answer quality?',
        a: 'Raised it',
        b: 'Left it alone',
        c: 'Lowered it',
        e: 'Doubled it',
        mmr: 100,
        tags: ['Personas & Tone', 'Authority Framing'],
        explanation: 'In an exploratory 2026 study of GPT-5, Claude Sonnet 4.6, Gemini 3.1 Pro and Mistral Large, response quality fell as prompts added authority and confirmatory framing, in every model tested.'
    },
    {
        setup: 'Your teammate says polite prompts make the model more correct.',
        question: 'What did politeness mainly improve in a 2025 study?',
        a: 'Factual accuracy',
        b: 'Reasoning steps',
        c: 'Writing sophistication',
        e: 'Refusal rates',
        mmr: 100,
        tags: ['Personas & Tone', 'Politeness'],
        explanation: 'Across 150 matched prompt pairs in 2025, polite prompts mainly raised the linguistic sophistication of answers, by 14.1 percent, with more modest effects on reasoning coherence and factual accuracy.'
    },
    {
        setup: 'Your persona prompt says "You are Sam, a chess-loving math expert from Ohio".',
        question: 'What risk do the extra details carry?',
        a: 'None at all',
        b: 'Slower answers',
        c: 'Lower accuracy',
        e: 'Shorter answers',
        mmr: 100,
        tags: ['Personas & Tone', 'Persona Details'],
        explanation: 'Irrelevant persona details such as a name or a hobby dropped performance by almost 30 percentage points across nine 2025 models. Only the largest models resisted with mitigation.'
    },
    {
        setup: 'Over a 200-turn conversation, a model is asked both to recall key facts and to follow multi-part instructions.',
        question: 'Which did models handle worse?',
        a: 'Recalling key facts',
        b: 'Both equally well',
        c: 'Multi-part instructions',
        e: 'Neither of them',
        mmr: 100,
        tags: ['Multi-Turn & Long Runs', 'Long Conversations'],
        explanation: 'In a 2025 test with a GPT-4 variant and DeepSeek, models kept key facts and instructions over 200 chaotic turns better than expected, but often omitted required parts of multi-part instructions.'
    },
    {
        setup: 'Your system prompt lists rules that start with "never" and rules that start with "always".',
        question: 'Which kind faded first as sessions grew long?',
        a: 'The "always" rules',
        b: 'Neither kind',
        c: 'The "never" rules',
        e: 'Both together',
        mmr: 100,
        tags: ['Multi-Turn & Long Runs', 'Prohibitions'],
        explanation: 'In 4,416 trials across 12 models in 2026, prohibition-type constraints decayed with conversation depth while requirement-type constraints held. Re-injecting constraints restored compliance.'
    },
    {
        setup: 'Requirements reached the model in pieces over many turns, and the answers keep missing some of them.',
        question: 'What usually works better than another correction?',
        a: 'Raising temperature',
        b: 'Adding a persona',
        c: 'One full prompt',
        e: 'Shorter replies',
        mmr: 100,
        tags: ['Multi-Turn & Long Runs', 'Consolidation'],
        explanation: 'Three independent 2025 and 2026 methods recovered much of the multi-turn loss by consolidating the conversation into one explicit prompt. Models do better on one fully specified prompt than on scattered turns.'
    },
    {
        setup: 'After shipping a dozen prompts, a developer feels sure they can predict the model\'s behavior.',
        question: 'What did interview studies find about such confidence?',
        a: 'Usually justified',
        b: 'Always justified',
        c: 'Often unfounded',
        e: 'Only for GPT-4',
        mmr: 100,
        tags: ['Technique Choice & Portability', 'Mental Models'],
        explanation: 'In 2024 interviews, developers who had written dozens of prompts still struggled to form reliable mental models of the model\'s behavior, and a 2023 study found non-experts overgeneralized from single successes.'
    },
    {
        setup: 'Your repository has dozens of prompts that change often, and nobody writes down why.',
        question: 'How unusual is that, per studies of real repositories?',
        a: 'Very unusual',
        b: 'Somewhat unusual',
        c: 'Quite typical',
        e: 'Never seen',
        mmr: 100,
        tags: ['Technique Choice & Portability', 'Prompt Maintenance'],
        explanation: 'Only 21.9 percent of 1,262 prompt changes across 243 GitHub repositories were explained in commit messages in 2024, and a 2025 survey of 74 professionals found prompts are rarely reused and mostly refined ad hoc.'
    },
    {
        setup: 'Your team must sort support tickets into ten fixed categories at very high volume.',
        question: 'What did a 2026 study find cost-effective for this?',
        a: 'Prompting GPT-4o',
        b: 'Prompting Claude',
        c: 'Fine-tuned BERT',
        e: 'Manual sorting',
        mmr: 100,
        tags: ['Technique Choice & Portability', 'Fine-Tuning'],
        explanation: 'Fine-tuned BERT-family encoders matched or beat zero- and few-shot prompting of GPT-4o and Claude Sonnet 4.5 on text classification at one to two orders of magnitude lower cost and latency in 2026.'
    },
    {
        setup: 'You rerun the same test set twice with a chain-of-thought request on a non-reasoning chat model.',
        question: 'Which questions does the request sometimes break?',
        a: 'None of them',
        b: 'Only hard ones',
        c: 'Some it already solved',
        e: 'Every single one',
        mmr: 100,
        tags: ['Chain of Thought & Faithfulness', 'Answer Variability'],
        explanation: 'For non-reasoning models in a 2025 report, chain of thought raised the average slightly but introduced variability, sometimes triggering errors on questions the model would otherwise get right.'
    },
    {
        setup: 'A colleague says that the biggest model will explain its reasoning most honestly.',
        question: 'What did a 2026 study find about model size?',
        a: 'Bigger is more honest',
        b: 'Smaller is perfect',
        c: 'Size did not help',
        e: 'Size removed errors',
        mmr: 100,
        tags: ['Chain of Thought & Faithfulness', 'Model Scale'],
        explanation: 'Models up to 235B parameters did not show more faithful chains of thought out of the box in 2026, though larger models benefited more from training aimed at faithfulness.'
    },
    {
        setup: 'A model gives a fluent, convincing explanation for an answer that a hidden cue in the prompt steered.',
        question: 'How often does the explanation name the cue?',
        a: 'Nearly always',
        b: 'About half',
        c: 'Hardly ever',
        e: 'Every time',
        mmr: 100,
        tags: ['Chain of Thought & Faithfulness', 'Hidden Bias'],
        explanation: 'In 2023 experiments on GPT-3.5 and Claude 1.0, biasing features steered answers and the chain-of-thought explanations systematically failed to mention them. A fluent explanation is not evidence of the real cause.'
    },
    {
        setup: 'Your team hopes a model upgrade to a much larger size will end sensitivity to prompt formatting.',
        question: 'What did studies of open models find?',
        a: 'Sensitivity vanished',
        b: 'Sensitivity grew',
        c: 'Sensitivity remained',
        e: 'Formatting stopped mattering',
        mmr: 100,
        tags: ['Prompt Format & Wording', 'Prompt Format'],
        explanation: 'Format sensitivity did not go away with a larger model, more few-shot examples or instruction tuning in studies of open models. Larger models were somewhat more robust, but the effect stayed.'
    },
    {
        setup: 'You rephrase a prompt using more precise words, keeping the same meaning and length.',
        question: 'What did a 2024 study find about such rewordings?',
        a: 'Never helpful',
        b: 'Always harmful',
        c: 'Sometimes helpful',
        e: 'Always helpful',
        mmr: 100,
        tags: ['Prompt Format & Wording', 'Word Choice'],
        explanation: 'Across five models and 120 tasks in 2024, adapting prompts in specific paraphrase types, especially vocabulary, improved some tasks, with a 6.7 percent median gain on Mixtral 8x7B.'
    },
    {
        setup: 'A guide says JSON-formatted prompts always beat plain text for every OpenAI model.',
        question: 'What did a 2024 study of templates find?',
        a: 'JSON always won',
        b: 'Plain always won',
        c: 'Best template varied',
        e: 'Markdown always won',
        mmr: 100,
        tags: ['Prompt Format & Wording', 'Prompt Templates'],
        explanation: 'In a 2024 study of plain text, Markdown, JSON and YAML templates on OpenAI\'s GPT models, performance varied by template, up to 40 percent for GPT-3.5-turbo, with no single best template.'
    },
    {
        setup: 'You have a pool of labeled examples and must choose three for each incoming question.',
        question: 'Which strategy beat random choice in studies?',
        a: 'Pick the longest',
        b: 'Pick the oldest',
        c: 'Pick the most similar',
        e: 'Pick at random',
        mmr: 100,
        tags: ['Instructions & Examples', 'Example Selection'],
        explanation: 'Choosing few-shot examples that are similar to the test input beat random choice across 24 tasks on GPT and OPT models in 2023, and simple word-overlap retrieval beat random examples on instruction-tuned models.'
    },
    {
        setup: 'You can include either one carefully checked correct example or eight unchecked ones.',
        question: 'What did a 2023 study suggest can work better?',
        a: 'Eight unchecked examples',
        b: 'No examples ever',
        c: 'One correct example',
        e: 'Random examples',
        mmr: 100,
        tags: ['Instructions & Examples', 'Example Count'],
        explanation: 'On the original chain-of-thought tasks in 2023, using one correct demonstration significantly outperformed using all demonstrations, and more correct demonstrations could even lower accuracy.'
    },
    {
        setup: 'You ask a model to write a Python function and paste in example test cases.',
        question: 'What did the test cases do to accuracy?',
        a: 'Lowered it',
        b: 'Left it flat',
        c: 'Raised it',
        e: 'Made it random',
        mmr: 100,
        tags: ['Instructions & Examples', 'Test Cases'],
        explanation: 'Including test cases in the prompt improved code-generation accuracy in all 16 model and dataset combinations tested, by 6.09 percent on average. The tests clarify the specification.'
    },
    {
        setup: 'A coworker shows one question that a model got right only after a tip was promised.',
        question: 'What does that single example prove?',
        a: 'Tips reliably work',
        b: 'Threats work better',
        c: 'Very little',
        e: 'Models want money',
        mmr: 100,
        tags: ['Personas & Tone', 'Prompt Demos'],
        explanation: 'A 2025 report found tipping and threatening had no significant effect on benchmark accuracy, but individual questions swung either way unpredictably. One example shows variance, not an effect.'
    },
    {
        setup: 'Your team argues about whether to be rude or polite to the model for better answers.',
        question: 'Does one direction win across models and languages?',
        a: 'Polite always wins',
        b: 'Rude always wins',
        c: 'Winner varies',
        e: 'Neutral always wins',
        mmr: 100,
        tags: ['Personas & Tone', 'Politeness'],
        explanation: 'Studies from 2024 to 2026 disagree on the direction of the politeness effect, and a 2026 study across five models and three languages found no universal direction. It varies by model, language and generation.'
    },
    {
        setup: 'You add an expert persona to a model answering open-ended advice questions.',
        question: 'Did personas help open-ended tasks more than closed ones?',
        a: 'Less, overall',
        b: 'Equally well',
        c: 'More, overall',
        e: 'Never at all',
        mmr: 100,
        tags: ['Personas & Tone', 'Expert Personas'],
        explanation: 'In 2024 tests on GPT-4 with more than 4,000 questions, single expert personas performed better on high-openness tasks than on closed knowledge questions.'
    },
    {
        setup: 'Your document assistant searches a knowledge base on every turn of a long chat.',
        question: 'What did a 2026 study find over many turns?',
        a: 'Steady improvement',
        b: 'No change',
        c: 'Performance fell',
        e: 'Instant failure',
        mmr: 100,
        tags: ['Multi-Turn & Long Runs', 'Retrieval'],
        explanation: 'Across ten LLM assistants with eight retrieval systems in 2026, multi-turn performance fell by up to 21 percent relative and unreliability rose by 47 percent compared with single-turn use.'
    },
    {
        setup: 'Your agent\'s tool loop has twenty dependent steps, each with high success on its own.',
        question: 'Why does the whole task still fail often?',
        a: 'Tools are slow',
        b: 'Prompts are short',
        c: 'Errors compound',
        e: 'Models get tired',
        mmr: 100,
        tags: ['Multi-Turn & Long Runs', 'Agents'],
        explanation: 'In a 2026 study of nine models, agent success decayed geometrically with the number of dependent steps, from near perfect to near zero within sixteen steps. Per-step reliability below 1 compounds.'
    },
    {
        setup: 'Your chat app switches to a cheaper model halfway through a conversation.',
        question: 'Can that switch alone change answer quality?',
        a: 'Never at all',
        b: 'Only latency',
        c: 'Yes, noticeably',
        e: 'Only cost',
        mmr: 100,
        tags: ['Multi-Turn & Long Runs', 'Model Switching'],
        explanation: 'In 2026, a single handoff to a different model shifted strict success by -8 to +13 points on Multi-IF, comparable to the gap between model tiers. Some models degraded under any foreign history.'
    },
    {
        setup: 'Your vendor quietly updates the model behind an API you call with a fixed prompt.',
        question: 'What should your release plan expect?',
        a: 'Only improvements',
        b: 'No changes',
        c: 'Possible regressions',
        e: 'Lower prices',
        mmr: 100,
        tags: ['Technique Choice & Portability', 'Model Updates'],
        explanation: 'Case studies from 2023 and 2025 found silent updates to hosted models degraded working prompts, and a structured prompt migration with a test bed recovered the lost reliability.'
    },
    {
        setup: 'You must decide how to check prompts before moving to a new model version.',
        question: 'What found more errors in a 2024 study?',
        a: 'A quick skim',
        b: 'The vendor changelog',
        c: 'A side-by-side test',
        e: 'The price sheet',
        mmr: 100,
        tags: ['Technique Choice & Portability', 'Regression Testing'],
        explanation: 'In a 2024 user study, a side-by-side regression-testing tool for model migration helped participants find twice as many errors as manual evaluation and test 75 percent more prompts.'
    },
    {
        setup: 'Your manager doubts that writing better prompts is a real skill.',
        question: 'Did prompting skill predict output quality in 2024?',
        a: 'Not at all',
        b: 'Only for experts',
        c: 'Yes, it did',
        e: 'Only for code',
        mmr: 100,
        tags: ['Technique Choice & Portability', 'Prompting Skill'],
        explanation: 'A 2024 study of students using ChatGPT found that higher-quality prompt-engineering skills predicted the quality of the model\'s output, and AI literacy partly predicted the skill.'
    },
];
exports.default = juniorPromptingQuestions;
