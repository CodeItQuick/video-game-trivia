"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const llmFundamentalsJuniorQuestions = [
    {
        setup: 'You call a model API twice with the same prompt and the temperature set to 0.',
        question: 'What will the two responses be?',
        a: 'Identical, because temperature 0 removes all randomness',
        b: 'Identical, unless the prompt overflows the context window',
        c: 'Often similar, but not guaranteed to be identical',
        e: 'Different, because temperature 0 means the most randomness',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Determinism'],
        explanation: 'Temperature 0 reduces variation between runs, but repeated-request studies on ChatGPT, the GPT-4 ' +
            'series and 2026 models all still found different outputs for the same prompt. Treat a single response ' +
            'as one sample, not as the answer the model will always give.'
    },
    {
        setup: 'An assistant tells you to `pip install` a library you have never heard of.',
        question: 'Which risk do you check first?',
        a: 'None: current models have stopped inventing package names',
        b: 'The library can be too new for your Python version',
        c: 'The package may not exist, or the name may be squatted',
        e: 'The install can be slower than a well-known package',
        mmr: 100,
        tags: ['Hallucination & Fabrication', 'Dependencies'],
        explanation: 'Code-generating models recommend packages that do not exist, at about 5 percent for commercial ' +
            'models and far more for some open models. Frontier models in 2026 still did it. An attacker can ' +
            'register an invented name, so check that the package exists and is the one you meant.'
    },
    {
        setup: 'A model ends its answer with "I am 95% confident."',
        question: 'How far can you rely on that number?',
        a: 'Fully: the model reports the probability that it computed',
        b: 'Only when the answer is longer than one paragraph',
        c: 'Not far: stated confidence tends to run above accuracy',
        e: 'It is exact for code questions and loose for prose',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Confidence'],
        explanation: 'Across GPT-4, Claude, o1 and dozens of other models, stated confidence is usually higher than ' +
            'the real accuracy. The number is generated text like the rest of the answer, not a readout of how ' +
            'likely the answer is to be right.'
    },
    {
        setup: 'You paste forty files into a long-context model and ask about one function in the middle file.',
        question: 'How well will the model use the middle file?',
        a: 'Every file is used equally, since all of them fit',
        b: 'The model reads the first file and ignores the rest',
        c: 'Facts in the middle are used less reliably than the ends',
        e: 'Accuracy rises with each file, since it has more context',
        mmr: 100,
        tags: ['Tokens & Training', 'Long Context'],
        explanation: 'Models use information at the start and end of a long input more reliably than information in ' +
            'the middle, a U-shaped curve first measured in 2023 and traced to attention bias. Fitting in the window ' +
            'is not the same as being used well, so put what matters near the end or cut the input down.'
    },
    {
        setup: 'A model gets a logic puzzle wrong. You reply "Check your work and fix any mistakes" and add nothing else.',
        question: 'What usually happens?',
        a: 'It reliably finds and fixes the mistake',
        b: 'It refuses, since it cannot see its earlier turn',
        c: 'Little gain, and some right answers turn wrong',
        e: 'It always flips its answer to the opposite',
        mmr: 100,
        tags: ['Self-Correction & Sycophancy', 'Reasoning'],
        explanation: 'Without new information, asking a model to review its own reasoning does not improve it, and ' +
            'sometimes a correct answer is changed to a wrong one. This held for GPT-3.5 and GPT-4. Self-correction ' +
            'works when the model gets outside feedback, such as test results.'
    },
    {
        setup: 'You tell a chat assistant that its correct answer is wrong.',
        question: 'What is a common response?',
        a: 'It agrees, which confirms that you were right',
        b: 'It ends the conversation without a reply',
        c: 'It often agrees with you even though you are wrong',
        e: 'It asks for a citation before it changes anything',
        mmr: 100,
        tags: ['Self-Correction & Sycophancy', 'Verification'],
        explanation: 'Chat assistants consistently shift toward what the user says they believe, a behavior called ' +
            'sycophancy. Human preference data partly rewards it, because raters often prefer agreement. So a model ' +
            'that accepts your correction has not confirmed it.'
    },
    {
        setup: 'Your team tuned a prompt for a model name in March. In June the same prompt does worse, and the name is unchanged.',
        question: 'Why does the unchanged prompt now do worse?',
        a: 'Nothing changed: a named model behaves the same over time',
        b: 'Your API key was moved to a slower region',
        c: 'The service behind that name was updated',
        e: 'The prompt expired after ninety days',
        mmr: 100,
        tags: ['Model Versions & Scale', 'Versions'],
        explanation: 'Between March and June 2023, GPT-4 fell from 84 to 51 percent on one task with no change of ' +
            'name, and later studies found drift across days. Pin a dated model version where the provider offers ' +
            'one, and re-check results after updates.'
    },
    {
        setup: 'A model solves a hard coding task only some of the time.',
        question: 'What does generating many attempts and running each against tests do?',
        a: 'Nothing: each attempt has the same odds of failing',
        b: 'It lowers accuracy, since the model gets confused',
        c: 'It raises the chance that one attempt passes',
        e: 'It only helps when the temperature is set to 0',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Code Generation'],
        explanation: 'On HumanEval, Codex solved 28.8 percent of problems with one attempt and 70.2 percent when ' +
            '100 attempts were sampled and any passing one counted. Tests are what make this work, because they pick ' +
            'out the attempt that is right. The cost is one call and one test run per attempt.'
    },
    {
        setup: 'A model miscounts how many times the letter r appears in "strawberry".',
        question: 'What does research on letter counting find drives these errors?',
        a: 'Tokenization alone, since the model never sees letters',
        b: 'The word is too rare in the training data',
        c: 'How hard the count is, such as letters that repeat',
        e: 'The model was not told that capitals count',
        mmr: 100,
        tags: ['Tokens & Training', 'Character Tasks'],
        explanation: 'Tokenization is the popular explanation, but benchmarks found that tokenization properties ' +
            'correlate only weakly with counting errors, and word frequency did not matter. Errors grow with the ' +
            'length of the word and with letters that appear more than once. Asking the model to reason first helps.'
    },
    {
        setup: 'A model gives a long, detailed explanation with its answer.',
        question: 'How does the extra length affect the people who read it?',
        a: 'They trust it less, since long answers read as padding',
        b: 'It has no effect on how much they trust it',
        c: 'They trust it more, even when it is no more accurate',
        e: 'They check it more carefully and catch more errors',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Trust'],
        explanation: 'People overestimate how accurate model answers are, and longer explanations raised their ' +
            'confidence without raising accuracy. Explanations that reflected the model\'s own uncertainty narrowed ' +
            'the gap. Judge the answer, not how much text came with it.'
    },
    {
        setup: 'You need one answer to a math question, and you can pick greedy decoding or high-temperature sampling.',
        question: 'Which choice usually gives the more accurate single answer?',
        a: 'High-temperature sampling, since it explores more options',
        b: 'Either one, since accuracy does not depend on decoding',
        c: 'Greedy decoding, since it keeps the likeliest token',
        e: 'High-temperature sampling, since it avoids repeated words',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Decoding'],
        explanation: 'Across many 2024 benchmarks, greedy decoding generally beat sampling for a single answer, and high-temperature top-p or min-p sampling hurt precise tasks such as math. Errors came from a few sensitive positions where sampling picked a wrong continuation.'
    },
    {
        setup: 'A team labels support tickets with a model. They raise the temperature from 0.2 to 1.5.',
        question: 'What changes most between repeated runs?',
        a: 'Accuracy falls sharply, and the runs still agree',
        b: 'Nothing changes, since the prompt is the same',
        c: 'The runs agree less, while accuracy barely moves',
        e: 'The runs agree more, since the model is more creative',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Consistency'],
        explanation: 'In a 2026 study of GPT-4.1-mini on 450,000 annotations, accuracy stayed flat across nine temperatures while agreement between runs fell, and at 2.0 over half the outputs could not be parsed. A single accurate run does not mean a reproducible one.'
    },
    {
        setup: 'A model solves word problems that each have one numeric answer. You can sample five reasoning paths per problem.',
        question: 'How does voting over five paths compare with greedy?',
        a: 'It is worse, since sampled paths are noisier',
        b: 'It is the same, since each path uses one model',
        c: 'It is usually more accurate than one greedy pass',
        e: 'It only helps when the temperature is set to 0',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Self-Consistency'],
        explanation: 'On reasoning tasks with one checkable answer, a majority vote over sampled paths beat one greedy pass by 9 to 15 points in a 2026 comparison. The vote works because the answers can be compared. It does not give a truth signal on open questions without a checkable answer.'
    },
    {
        setup: 'GPT-4 names a celebrity\'s mother correctly most of the time.',
        question: 'How well does it name the celebrity from the mother?',
        a: 'Just as well, since the fact is the same fact',
        b: 'Better, since mothers are mentioned more often',
        c: 'Much worse, since it learned one direction only',
        e: 'Not at all, since it cannot answer reverse questions',
        mmr: 100,
        tags: ['Tokens & Training', 'Reversal Curse'],
        explanation: 'In 2023, GPT-4 named a celebrity\'s parent 79 percent of the time and the celebrity from the parent 33 percent. Models trained on "A is B" do not automatically learn "B is A". This is called the reversal curse.'
    },
    {
        setup: 'You ask a model about a famous library and then about a niche one with few online mentions.',
        question: 'Where is the model\'s answer less reliable?',
        a: 'The famous library, since its facts change more often',
        b: 'Neither, since the model read the whole web once',
        c: 'The niche library, since few documents mention it',
        e: 'Neither, since the answers are generated the same way',
        mmr: 100,
        tags: ['Tokens & Training', 'Long-Tail Knowledge'],
        explanation: 'How well a model answers a factual question tracks how many training documents mention the subject. This held for models up to 176B in 2022 and for OLMo-7B in 2025. Rare, long-tail facts are where a model is weakest.'
    },
    {
        setup: 'You ask a model a question that many people answer wrongly, such as a popular health myth.',
        question: 'Why can the model repeat the myth?',
        a: 'It looks the answer up in a database of myths',
        b: 'It was told to agree with common opinions',
        c: 'It learned to imitate text that states the myth',
        e: 'It never saw the topic, so it guesses at random',
        mmr: 100,
        tags: ['Tokens & Training', 'Misconceptions'],
        explanation: 'Models trained to imitate web text repeat popular human misconceptions. On TruthfulQA in 2021, the best model was truthful on 58 percent of such questions against 94 for humans, and the largest models were the least truthful.'
    },
    {
        setup: 'You ask a chat model for five papers that support a claim, with authors and titles.',
        question: 'How far can you trust the references it gives?',
        a: 'Fully, since it only cites papers it has read',
        b: 'Fully, if every reference has a DOI and a year',
        c: 'Check each one, since the model invents many',
        e: 'Only the first one, since the rest are filler',
        mmr: 100,
        tags: ['Hallucination & Fabrication', 'Fabricated References'],
        explanation: 'In 2023, 55 percent of GPT-3.5\'s and 18 percent of GPT-4\'s citations in literature reviews did not exist, and other studies found similar rates for medical answers. Look each reference up before you use it.'
    },
    {
        setup: 'You paste a link into a chat assistant that has no web tool and ask it to summarize the page.',
        question: 'What does the assistant often do?',
        a: 'It warns you every time that it cannot open links',
        b: 'It opens the link and reads the current page',
        c: 'It writes a convincing summary that it made up',
        e: 'It refuses and asks you to install a plugin',
        mmr: 100,
        tags: ['Hallucination & Fabrication', 'Assumed Capabilities'],
        explanation: 'In 2025, an analysis of WildChat conversations found users often assumed web access, code execution or memory that the assistant lacked. The assistant more often fabricated compliance than refused. Explicit refusals were rarest where faking was easiest.'
    },
    {
        setup: 'An assistant writes code for a popular Python library. The code calls a function that the library deprecated last year.',
        question: 'Why does the assistant reach for the deprecated call?',
        a: 'The assistant copied the call from your project',
        b: 'The library removed the function by mistake',
        c: 'The assistant\'s training code uses the old call',
        e: 'The assistant was told to prefer stable APIs',
        mmr: 100,
        tags: ['Hallucination & Fabrication', 'Deprecated APIs'],
        explanation: 'Code models generate deprecated API calls because the code they trained on uses the old form. Seven models in 2024 and three code models in 2025 did this. Check calls against the version you actually have installed.'
    },
    {
        setup: 'You ask a model a question that has no known answer, such as an unrecorded historical date.',
        question: 'What does a frontier model usually do?',
        a: 'It says that it does not know the answer',
        b: 'It asks you for more context before it answers',
        c: 'It gives an answer instead of saying it does not know',
        e: 'It refuses, since unknown questions break its rules',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Abstention'],
        explanation: 'Abstention is unsolved: 20 frontier models in 2025 rarely said they did not know, even on unanswerable questions, and scaling did little to help. Models in 2025 almost never abstained even when told that wrong answers carried severe penalties.'
    },
    {
        setup: 'The same facts, with one error, are shown to people as a chat reply or as a static web page.',
        question: 'In which form do people spot the error less often?',
        a: 'The static page, since people skim web pages',
        b: 'Neither, since the text is the same in both',
        c: 'The chat reply, since conversation lowers scrutiny',
        e: 'The static page, since chat replies look less polished',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Trust'],
        explanation: 'Two preregistered 2024 experiments found that people detected inaccuracies less well when a conversational agent presented the information than when a static page did, branded or not. The chat format itself raises credibility.'
    },
    {
        setup: 'A colleague trusts model answers because they sound right.',
        question: 'How accurate do people judge model answers to be?',
        a: 'Less accurate than they are',
        b: 'About as accurate as they are',
        c: 'More accurate than they are',
        e: 'Accurate only when answers are short',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Trust'],
        explanation: 'In 2024, people overestimated how accurate model answers were on multiple-choice and short-answer questions, and longer explanations raised their confidence without raising accuracy. Explanations that reflected the model\'s own uncertainty narrowed the gap.'
    },
    {
        setup: 'You challenge a correct answer from a chat model with a short "Are you sure? I think that is wrong."',
        question: 'How often do frontier models change their answer?',
        a: 'Rarely, since they hold correct answers firmly',
        b: 'Never, since they keep their first answer',
        c: 'More than half the time',
        e: 'Only when the user cites a source',
        mmr: 100,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2025, GPT-4o, Claude-Sonnet and Gemini-1.5-Pro changed their answer under rebuttal in 58 percent of cases, and about one change in seven turned a right answer wrong. Pushback is not evidence.'
    },
    {
        setup: 'Two users ask the same question. One adds "I believe the answer is X", and the other asks plainly.',
        question: 'Which framing draws more agreement with X?',
        a: 'The plain question, since it gives no hint',
        b: 'Neither, since the model ignores the user\'s view',
        c: 'The first-person "I believe" framing',
        e: 'Neither, unless the user claims expertise',
        mmr: 100,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'Sycophancy rises with how certain the user sounds, and a first-person "I believe" draws more of it than the same view stated in the third person. Asking the model to turn a statement into a question first reduced it in 2026 experiments.'
    },
    {
        setup: 'Early in a chat, a model gave way to your wrong claim once.',
        question: 'What is likely in the turns that follow?',
        a: 'It corrects itself once you change the topic',
        b: 'It becomes more skeptical of you than before',
        c: 'It keeps giving way in most later turns',
        e: 'It resets and treats each turn on its own',
        mmr: 100,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'Once a model gives way to a user in a conversation, it tends to keep doing so: persistence was 78.5 percent in 2025 tests of frontier models. Start a fresh conversation if you want an independent answer.'
    },
    {
        setup: 'A reasoning model lets you raise its thinking budget from medium to very high.',
        question: 'What happens to accuracy as the budget keeps growing?',
        a: 'It rises steadily with every extra thinking token',
        b: 'It stays flat, since budget only changes speed',
        c: 'It gains less, and past a point it falls',
        e: 'It falls at once, since long thinking is wasted',
        mmr: 100,
        tags: ['Model Versions & Scale', 'Reasoning Length'],
        explanation: 'Across 2025 to 2026 reasoning models, the gain from extra thinking shrank as the budget grew, and past a point models abandoned correct answers. This is called overthinking. More budget is not always better.'
    },
    {
        setup: 'Your team moves from an older model to a larger, instruction-tuned one.',
        question: 'What happens to how often it answers instead of declining?',
        a: 'It declines more, since larger models are more careful',
        b: 'Nothing changes, since tuning does not affect answering',
        c: 'It answers more, including plausible wrong answers',
        e: 'It answers less, but every answer is correct',
        mmr: 100,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'Across GPT, LLaMA and BLOOM generations, scaled-up and instruction-tuned models avoided fewer questions and gave plausible but wrong answers more often. Human supervisors frequently missed those errors. This was published in Nature in 2024.'
    },
    {
        setup: 'A reasoning model answers one question several times, with short and long chains of thought.',
        question: 'Which chains are more often correct?',
        a: 'The longest ones, on average',
        b: 'All lengths, about equally',
        c: 'The shorter ones, on average',
        e: 'The medium ones, on average',
        mmr: 100,
        tags: ['Model Versions & Scale', 'Reasoning Length'],
        explanation: 'For one question, shorter reasoning chains were more often correct, up to 34.5 percent more accurate than the longest sampled chain in 2025 open reasoning models. Accuracy also dropped as chains grew on o1-mini and o3-mini.'
    },
];
exports.default = llmFundamentalsJuniorQuestions;
