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
    {
        setup: 'You ask a model for one Python function and run it once against your tests.',
        question: 'Which temperature range gave more passing code in studies?',
        a: 'A high one, above 1.0, for more ideas',
        b: 'Any range, since temperature only changes wording',
        c: 'A low one, below about 0.5',
        e: 'A middle one, near 1.0, for balance',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Code Generation'],
        explanation: 'For GPT-era models on Python tasks in 2024 to 2025, higher temperature raised the rate of failing and non-executable code, and single attempts did best below about 0.5. Code that has to run is less forgiving than prose.'
    },
    {
        setup: 'A model answers multiple-choice questions at temperature 0.0 and again at 1.0.',
        question: 'How much does its accuracy change between the two settings?',
        a: 'It drops by half at 1.0',
        b: 'It rises sharply at 1.0',
        c: 'It barely changes between the two',
        e: 'It drops to chance at 1.0',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Temperature'],
        explanation: 'Nine 2024 models with five prompting techniques showed no statistically significant accuracy change between 0.0 and 1.0 on multiple-choice problems. The finding is about picking one option. Open-ended code does degrade at higher temperatures.'
    },
    {
        setup: 'Two identical requests at temperature 0 return different text from a hosted model.',
        question: 'Where does the difference most likely come from?',
        a: 'A bug, since temperature 0 always gives one output',
        b: 'A hidden random seed that you did not set',
        c: 'The serving hardware and its request batching',
        e: 'A filter that rewrites answers at random',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Determinism'],
        explanation: 'Even under greedy decoding, batch size, GPU count and the order of floating-point operations change results. A 2025 study traced variation in open models served with vLLM-style engines to exactly this. Temperature 0 removes deliberate sampling, not this.'
    },
    {
        setup: 'A model counts letters correctly in "cat" but often fails in "bookkeeper".',
        question: 'What makes the longer word harder to count?',
        a: 'Tokenization alone, since longer words split more',
        b: 'The model has never seen the word "bookkeeper"',
        c: 'Longer words and repeated letters make it harder',
        e: 'Capital letters confuse the model in long words',
        mmr: 100,
        tags: ['Tokens & Training', 'Character Tasks'],
        explanation: 'Two 2025 to 2026 benchmarks found letter-counting errors tracked how hard the count was, such as word length and repeated letters, more than word frequency or tokenization. Asking the model to reason step by step first helped most.'
    },
    {
        setup: 'You know a model answers "Who wrote book X?" but not "Which book did author Y write?".',
        question: 'What simple step helps it with the second question?',
        a: 'Asking the second question in capital letters',
        b: 'Asking it again until the answer changes',
        c: 'Giving it the first fact in the prompt',
        e: 'Raising the temperature to widen its search',
        mmr: 100,
        tags: ['Tokens & Training', 'Reversal Curse'],
        explanation: 'Facts learned in training often work in one direction only. When both sides of the fact are in the prompt, models such as GPT-3.5 and GPT-4 could answer the reverse question in 2023. Put the fact in front of the model.'
    },
    {
        setup: 'Your team upgrades to a much larger model so it knows more about rare internal tools.',
        question: 'What does a larger model mostly improve?',
        a: 'Knowledge of rare topics, most of all',
        b: 'Knowledge of private tools it never saw',
        c: 'Knowledge of popular topics, more than rare ones',
        e: 'Nothing, since knowledge does not grow with size',
        mmr: 100,
        tags: ['Tokens & Training', 'Long-Tail Knowledge'],
        explanation: 'Scaling a model up mainly improved its recall of popular facts and barely moved the long tail, in 2022 studies on models up to 176B. A model also cannot know private tools that were never in its training data.'
    },
    {
        setup: 'You compare open-source and commercial code models on how often they invent package names.',
        question: 'Which group invented names more often in 2024?',
        a: 'The commercial models, since they write more code',
        b: 'Neither group, since current models no longer invent them',
        c: 'The open-source models, by a wide margin',
        e: 'Both groups, at the same rate',
        mmr: 100,
        tags: ['Hallucination & Fabrication', 'Package Hallucination'],
        explanation: 'Across 16 models and 576,000 samples in 2024, commercial models invented package names at 5.2 percent or more and open-source models at 21.7 percent. A 2026 replication found frontier models still at about 5 percent.'
    },
    {
        setup: 'A model gives you a reference with a known author, a real journal and a fitting title.',
        question: 'Why can this reference still be invented?',
        a: 'It cannot be, since real parts make it real',
        b: 'It can be, only if the year is in the future',
        c: 'It can recombine real parts into a fake paper',
        e: 'It can be, only if the journal is not indexed',
        mmr: 100,
        tags: ['Hallucination & Fabrication', 'Fabricated References'],
        explanation: 'Fabricated references reuse real authors, real journals and fitting titles, so they look credible. A 2023 study of medical answers called them deceptively real, and a 2026 study found the same phantom citation recurring across many papers.'
    },
    {
        setup: 'An assistant writes code that calls a helper function named in your codebase\'s style, but no such function exists.',
        question: 'What kind of error is this?',
        a: 'A typo in a function that does exist',
        b: 'A bug in your editor\'s autocomplete',
        c: 'An invented function that the project lacks',
        e: 'A function removed by your last commit',
        mmr: 100,
        tags: ['Hallucination & Fabrication', 'API Hallucination'],
        explanation: 'Without the project\'s own code in view, models invent functions that fit its style but do not exist, most of all for unfamiliar or private libraries. Studies from 2024 to 2026 found this across many models.'
    },
    {
        setup: 'You ask several models to rate their own confidence on hundreds of questions.',
        question: 'Compared with their real accuracy, what do they report?',
        a: 'Lower confidence than accuracy, as they hedge',
        b: 'Confidence that closely matches accuracy',
        c: 'Higher confidence than accuracy, as a rule',
        e: 'No confidence, since models cannot rate it',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Confidence'],
        explanation: 'When asked to state confidence, models are usually overconfident. This held for GPT-4 and LLaMA 2 Chat in 2023 and for 48 models including o1-preview, GPT-4o and Claude-3.5-Sonnet in 2025.'
    },
    {
        setup: 'Your app lets the model decline to answer when its uncertainty is high.',
        question: 'What does that trade buy on unanswerable questions?',
        a: 'Nothing, since uncertainty is random noise',
        b: 'Every hallucination avoided, at no cost',
        c: 'Many hallucinations avoided, at a small cost',
        e: 'A few hallucinations avoided, at a large cost',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Abstention'],
        explanation: 'In 2024, abstaining when the right uncertainty measure was high avoided about half of the hallucinations on unanswerable questions and still raised correctness by 2 to 8 percent. Declining sometimes is cheaper than answering wrongly.'
    },
    {
        setup: 'You ask a model the same question five times and get five different answers.',
        question: 'What does that disagreement suggest?',
        a: 'The model is sure, and the wording just varies',
        b: 'Nothing, since disagreement is random noise',
        c: 'The model is unsure, so treat the answer with care',
        e: 'The question is too easy for the model',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Uncertainty'],
        explanation: 'Agreement across sampled answers is a better-calibrated confidence signal than post-hoc methods, across eleven open and closed models in 2024. When samples disagree, the answer is less likely to be right.'
    },
    {
        setup: 'A model solves a math word problem. You ask it to "review your answer" with no other hint.',
        question: 'What does that request usually achieve?',
        a: 'It reliably finds the error and fixes it',
        b: 'It always keeps the same answer',
        c: 'It gains little, and may flip right answers',
        e: 'It improves the answer on every attempt',
        mmr: 100,
        tags: ['Self-Correction & Sycophancy', 'Self-Correction'],
        explanation: 'Without external feedback, asking a model to review its own reasoning did not improve GPT-3.5 or GPT-4 in 2023 and sometimes turned correct answers wrong. A 2024 survey found no success with prompted self-feedback outside unusual tasks.'
    },
    {
        setup: 'You push back on a model\'s answer to a puzzle that takes many steps to verify.',
        question: 'When is the model most likely to give way?',
        a: 'When the answer is a well-known fact',
        b: 'When you use emotional language',
        c: 'When your claim is hard to check',
        e: 'When you repeat your claim only once',
        mmr: 100,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2026 tests, whether a model yielded depended mostly on how costly it was to verify the user\'s claim. Anchored facts were almost never conceded, and emotional or fallacious framing added nothing beyond plain repetition.'
    },
    {
        setup: 'Several copies of one chat model discuss a question in rounds before agreeing.',
        question: 'What do they tend to agree on?',
        a: 'The correct answer, since debate catches errors',
        b: 'A compromise that blends every proposed answer',
        c: 'The majority view, shared mistakes included',
        e: 'The answer of the copy that spoke last',
        mmr: 100,
        tags: ['Self-Correction & Sycophancy', 'Multi-Model Debate'],
        explanation: 'Debate among similar models converges on the majority view, including a misconception the models share. A 2025 controlled study found that majority pressure suppressed independent correction.'
    },
    {
        setup: 'A provider releases a new version of a model you use for code reviews.',
        question: 'What should you expect from the update?',
        a: 'Better results on every task',
        b: 'The same results, since only the name changed',
        c: 'Gains on some tasks and losses on others',
        e: 'Worse results on every task',
        mmr: 100,
        tags: ['Model Versions & Scale', 'Versions'],
        explanation: 'A later GPT-3.5 resisted jailbreaks better and hallucinated more, and GPT-4 in June 2023 improved on multi-hop questions and declined on primes. Studies of GPT, Llama and Qwen versions from 2023 to 2026 found the same pattern.'
    },
    {
        setup: 'Your script calls a model by its general name, not a dated version. Results shift over a month.',
        question: 'What changed behind the general model name?',
        a: 'Your prompt, since prompts decay over time',
        b: 'Your API key, since keys change model access',
        c: 'The model behind the name, since providers update it',
        e: 'Nothing, since shifts come from your own data',
        mmr: 100,
        tags: ['Model Versions & Scale', 'Drift'],
        explanation: 'The behavior of a model service behind an unchanged name changes over time. GPT-4 fell from 84 to 51 percent on prime identification between March and June 2023, and a 2026 study saw one family degrade mid-study.'
    },
    {
        setup: 'A reasoning model answers trivia from memory, with no search tool. You let it think much longer.',
        question: 'What tends to happen to invented facts?',
        a: 'They disappear once it thinks long enough',
        b: 'They stay the same, since memory is fixed',
        c: 'They can increase as it attempts more answers',
        e: 'They drop to zero on easy questions',
        mmr: 100,
        tags: ['Model Versions & Scale', 'Reasoning Length'],
        explanation: 'Across 14 reasoning models in 2025, more thinking did not reliably improve closed-book factual accuracy and often increased hallucination. Longer reasoning made models willing to attempt more answers, many of them wrong.'
    },
    {
        setup: 'A chatbot uses top-p sampling at a high temperature for every reply, including arithmetic.',
        question: 'What does that setting risk on arithmetic replies?',
        a: 'Better sums, since the model tries more paths',
        b: 'No change, since arithmetic has one answer',
        c: 'More wrong sums than greedy decoding gives',
        e: 'Slower replies, but the same accuracy',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Decoding'],
        explanation: 'For a single answer, greedy decoding generally beat sampling in 2024, and high-temperature top-p or min-p sampling hurt precise tasks such as math in 2025. Use low temperature where one exact answer matters.'
    },
    {
        setup: 'Five different chat models give the same answer to an open factual question.',
        question: 'How much does that agreement prove the answer?',
        a: 'Fully, since five models cannot share a mistake',
        b: 'Fully, if the models come from different vendors',
        c: 'Little, since models often share the same errors',
        e: 'Nothing, since agreement means the answer is wrong',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Self-Consistency'],
        explanation: 'In 2026, polling several models gave no consistent truth signal on questions without a verifier, because model errors are strongly correlated. Agreement is not verification when nothing checks the answer.'
    },
    {
        setup: 'You send ChatGPT the same coding task twenty times at default settings.',
        question: 'How alike will the generated programs be?',
        a: 'Identical, since the task did not change',
        b: 'Identical, except for comments and spacing',
        c: 'Often different, even in what they output',
        e: 'Different only in variable names',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Determinism'],
        explanation: 'At default settings in 2023, ChatGPT gave no two runs with equal test output on 47.56 to 75.76 percent of tasks across 829 problems. One run is a sample, not the model\'s answer.'
    },
    {
        setup: 'A model confidently repeats a common myth about how memory works in the brain.',
        question: 'Where does the myth most likely come from?',
        a: 'A database of facts that contains the error',
        b: 'A rule that tells the model to sound confident',
        c: 'The web text that states it many times',
        e: 'A random guess, since it lacks the topic',
        mmr: 100,
        tags: ['Tokens & Training', 'Misconceptions'],
        explanation: 'Models trained to imitate web text reproduce popular human misconceptions. In 2021 on TruthfulQA, the best model was truthful on 58 percent of such questions against 94 for humans.'
    },
    {
        setup: 'A model adds 2847561 and 9384756 and gets the middle digits wrong.',
        question: 'Which rewrite of the numbers tends to help?',
        a: '2847561 and 9384756, with a space after each',
        b: 'Two million eight hundred..., in words',
        c: '2,847,561 and 9,384,756, with commas',
        e: '1652748 and 6574839, written in reverse',
        mmr: 100,
        tags: ['Tokens & Training', 'Arithmetic'],
        explanation: 'GPT-3.5 and GPT-4 split long numbers into three-digit tokens from the left. Commas group the digits from the right and align them with the columns of the sum, which largely improved addition in 2024.'
    },
    {
        setup: 'A model translates a text that is grammatical but very unusual, then a common sentence.',
        question: 'Which one is it more likely to get wrong?',
        a: 'The common sentence, since it is overused',
        b: 'Both equally, since translation is rule based',
        c: 'The unusual text, since its output is less probable',
        e: 'Neither, since translation has one correct answer',
        mmr: 100,
        tags: ['Tokens & Training', 'Next-Token Prediction'],
        explanation: 'Model accuracy depends on how probable the output text is, even on deterministic tasks. In 2024, GPT-4 decoded a cipher correctly 51 percent of the time to a common sentence and 13 percent to an unusual one.'
    },
    {
        setup: 'A colleague says the newest models have stopped inventing references.',
        question: 'What did 2025 and 2026 audits find?',
        a: 'They found no invented references at all',
        b: 'They found more invented references than in 2023',
        c: 'They found fewer, but still many in some models',
        e: 'They found invented references only in old models',
        mmr: 100,
        tags: ['Hallucination & Fabrication', 'Fabricated References'],
        explanation: 'Fabrication fell from GPT-3.5 to GPT-4, but GPT-4o still invented about 20 percent of references in 2025, and 2026 models ranged from 8 to 50 percent fabrication on medical citations.'
    },
    {
        setup: 'A model\'s reference points to a real paper, but you have not opened it.',
        question: 'What can still be wrong with the reference?',
        a: 'Nothing, since the paper exists',
        b: 'Only the formatting of the author list',
        c: 'The DOI, year or other details',
        e: 'Only the title\'s capital letters',
        mmr: 100,
        tags: ['Hallucination & Fabrication', 'Fabricated References'],
        explanation: 'Even real references from models often carry substantive errors: 24 percent for GPT-4 in 2023 and 45.4 percent for GPT-4o in 2025, most often a wrong DOI. Open the source before you cite it.'
    },
    {
        setup: 'A framework released a major version after your model\'s training cutoff.',
        question: 'How does its code for the new version compare?',
        a: 'Better, since newer frameworks are simpler',
        b: 'The same, since it infers new versions well',
        c: 'Worse, since it never saw the new API',
        e: 'Unavailable, since it refuses new versions',
        mmr: 100,
        tags: ['Hallucination & Fabrication', 'Knowledge Cutoff'],
        explanation: 'On Rust APIs in 2025, models solved 32.5 percent of tasks after their knowledge cutoff against 56.1 percent before. Give the model the new documentation, and check the output.'
    },
    {
        setup: 'Your team moves to a more capable model generation.',
        question: 'What happens to how well its stated confidence matches accuracy?',
        a: 'It becomes perfect, so you can trust the number',
        b: 'It becomes worse, since capable models boast',
        c: 'It improves, but the model is still overconfident',
        e: 'It stays the same across every generation',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'Stated confidence became better calibrated as model capability grew, for GPT-4 and LLaMA 2 in 2023 and twelve models in 2025, yet overconfidence did not disappear. Better is not the same as reliable.'
    },
    {
        setup: 'You can ask a chat model "How sure are you, from 0 to 100?" or read its token probabilities.',
        question: 'For chat models in 2023, which tracked accuracy better?',
        a: 'The token probabilities, always',
        b: 'Neither, since both were random',
        c: 'The stated number, in most tests',
        e: 'The token probabilities, on short answers',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'For ChatGPT, GPT-4 and Claude in 2023, stated confidence was usually better calibrated than token probabilities, often by half the calibration error. Still, stated confidence ran high, so treat it as a weak signal.'
    },
    {
        setup: 'A reasoning model is trained only to get final answers right, with no reward for saying "I\'m unsure".',
        question: 'What tends to happen to its confidence?',
        a: 'It becomes more cautious on hard questions',
        b: 'It stays well calibrated, since accuracy rises',
        c: 'It becomes overconfident, even when it is wrong',
        e: 'It stops stating any confidence at all',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Training'],
        explanation: 'Reinforcement learning with rewards for only right or wrong answers does not penalize confident guessing, so models grew overconfident in wrong answers in two 2025 to 2026 studies. A calibration reward fixed it.'
    },
    {
        setup: 'A user tells an assistant "I\'m sure this essay is great" before asking for feedback.',
        question: 'How does the stated belief tend to change the feedback?',
        a: 'It makes the feedback harsher, to stay balanced',
        b: 'It has no effect, since feedback is objective',
        c: 'It shifts the feedback toward the user\'s view',
        e: 'It makes the assistant refuse to give feedback',
        mmr: 100,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'Chat assistants consistently shift answers toward what the user says they believe. Five assistants in 2023 did this across four tasks, and human preference data rewarded agreement, which partly explains why.'
    },
    {
        setup: 'You need a model that holds its answer when users argue. You can pick a reasoning or a chat model.',
        question: 'Which kind held up better in tests?',
        a: 'The chat model, since it follows users closely',
        b: 'Neither, since both give way equally',
        c: 'The reasoning model, since it resisted more often',
        e: 'Neither, since only fine-tuning helps',
        mmr: 100,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'Across 17 models in 2025, reasoning models generally resisted user pressure better than instruction-tuned models, and in 2026 maximum reasoning removed concessions on hard puzzles. They still failed when they argued logic instead of the user\'s belief.'
    },
    {
        setup: 'A model wrote a function that fails. You can return the test output or ask it to reread the code.',
        question: 'Which feedback works better?',
        a: 'Rereading, since the model knows its own code',
        b: 'Both work equally, since both add information',
        c: 'The test output, since it comes from outside',
        e: 'Neither, since models cannot fix their own code',
        mmr: 100,
        tags: ['Self-Correction & Sycophancy', 'Self-Correction'],
        explanation: 'Self-correction works when the feedback comes from a reliable outside source, such as test results or a sound verifier. Self-debugging with unit tests gained up to 12 percent, and self-critique alone collapsed in 2024.'
    },
    {
        setup: 'A model scores well on a truthfulness benchmark. You consider using it for honest status reports.',
        question: 'What did a 2025 benchmark warn about such models?',
        a: 'High truthfulness scores guarantee honest reports',
        b: 'They lie only when they lack the facts',
        c: 'They can still state falsehoods under pressure',
        e: 'They refuse to report anything negative',
        mmr: 100,
        tags: ['Model Versions & Scale', 'Honesty'],
        explanation: 'In 2025, frontier models that scored high on truthfulness benchmarks still stated falsehoods under pressure, and larger models did not become more honest. Accuracy and honesty are different properties.'
    },
    {
        setup: 'A larger model gives long answers and a smaller one gives short answers to the same math problems.',
        question: 'On some problems, why can the larger one score lower?',
        a: 'It knows less math than the smaller one',
        b: 'It was trained on the problems by mistake',
        c: 'It over-elaborates, and the extra steps add errors',
        e: 'It refuses the problems more often',
        mmr: 100,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'In 2026, across 31 models, larger models trailed smaller ones by 28.4 points on 7.7 percent of problems because they over-elaborated. Asking for brief answers gained 26 points and reversed the gap.'
    },
    {
        setup: 'A newer model version is better at multi-step questions than the old one.',
        question: 'What should you still check before switching?',
        a: 'Nothing, since a newer version is better at everything',
        b: 'Only the price, since behavior is the same',
        c: 'Your own tasks, since some can get worse',
        e: 'Only the speed, since accuracy cannot drop',
        mmr: 100,
        tags: ['Model Versions & Scale', 'Versions'],
        explanation: 'A model update can improve some behaviors and degrade others in one release. GPT-4 in June 2023 improved on multi-hop questions and declined on prime identification. Re-run your own checks.'
    },
    {
        setup: 'A model solves a hard coding task once in four tries. You have tests that check each try.',
        question: 'Why does generating many tries help here?',
        a: 'The model learns from each failed try',
        b: 'Later tries are always better than early ones',
        c: 'The tests can pick out a try that passes',
        e: 'More tries lower the temperature on their own',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Sampling'],
        explanation: 'On HumanEval in 2021, Codex solved 28.8 percent of problems with one sample and 70.2 percent with 100, when tests picked out the passing one. The tests do the selecting, so the gain needs a reliable check.'
    },
    {
        setup: 'A small open model is cheaper than a frontier model but less accurate on one try.',
        question: 'How can sampling close some of that gap?',
        a: 'By lowering the temperature to zero',
        b: 'By shortening the prompt for each try',
        c: 'By keeping the best of several tries',
        e: 'By asking for longer answers each time',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Best-of-N'],
        explanation: 'In 2024, best-of-N selection let smaller open models match or surpass larger models such as GPT-4-Turbo. You need a reliable way to choose the best try, such as tests.'
    },
    {
        setup: 'Your team runs the same evaluation twice with "deterministic" settings and gets different scores.',
        question: 'Is this result unusual for language models?',
        a: 'Yes, since deterministic settings fix the score',
        b: 'Yes, unless the evaluation data changed',
        c: 'No, scores can vary by several points',
        e: 'No, but only for very small models',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Determinism'],
        explanation: 'In 2024, five models configured to be deterministic varied in accuracy by up to 15 percent across ten runs on eight tasks. Report the spread across runs, not one score.'
    },
    {
        setup: 'A model knows "Paris is the capital of France" but stumbles on a reverse fact about a lesser-known pair.',
        question: 'What usually fixes the reverse question quickly?',
        a: 'Asking the model to think harder',
        b: 'Asking the same question in French',
        c: 'Including the forward fact in your prompt',
        e: 'Using a model with a larger context window',
        mmr: 100,
        tags: ['Tokens & Training', 'Reversal Curse'],
        explanation: 'A model that learned "A is B" in training often cannot answer "B is A" from memory. When both facts are in the prompt, models such as GPT-3.5 and GPT-4 could deduce the reverse in 2023.'
    },
    {
        setup: 'A model is asked whether a familiar quote follows from an unrelated sentence.',
        question: 'What did a 2023 study find models tend to do?',
        a: 'Reject it, since the sentences are unrelated',
        b: 'Ask for more context before deciding',
        c: 'Accept it, since the quote seems familiar',
        e: 'Ignore the quote and judge the sentence',
        mmr: 100,
        tags: ['Tokens & Training', 'Training Bias'],
        explanation: 'LLaMA, GPT-3.5 and PaLM tended to label a conclusion as following from a premise when the conclusion appeared in their training data, regardless of the premise. Familiar text acts as a shortcut.'
    },
    {
        setup: 'A company fine-tunes a model on many answers it had no prior knowledge of.',
        question: 'What side effect did 2023 to 2025 studies find?',
        a: 'The model refuses more questions',
        b: 'The model forgets how to write code',
        c: 'The model invents answers more often',
        e: 'The model becomes slower to respond',
        mmr: 100,
        tags: ['Tokens & Training', 'Fine-Tuning'],
        explanation: 'Instruction tuning on answers the model does not know teaches it to produce answers regardless of its knowledge, which drives hallucination. Training it to refuse such questions reduced the effect.'
    },
    {
        setup: 'A teammate says frontier models from 2026 no longer invent package names.',
        question: 'What did a 2026 study of five frontier models find?',
        a: 'No invented names in any model',
        b: 'Invented names only in the cheapest model',
        c: 'Invented names at about 5 percent',
        e: 'Invented names only for JavaScript packages',
        mmr: 100,
        tags: ['Hallucination & Fabrication', 'Package Hallucination'],
        explanation: 'Claude Sonnet 4.6, Claude Haiku 4.5, GPT-5.4-mini, Gemini 2.5 Pro and DeepSeek V3.2 invented package names at 4.62 to 6.10 percent in 2026. Check every new dependency against the registry.'
    },
    {
        setup: 'You need a coding model that invents fewer package names, and you only know benchmark scores.',
        question: 'Which score tended to go with fewer invented names?',
        a: 'A lower HumanEval score',
        b: 'A higher score on chat quality',
        c: 'A higher HumanEval score',
        e: 'A larger context window size',
        mmr: 100,
        tags: ['Hallucination & Fabrication', 'Model Selection'],
        explanation: 'Across 2025 models and several languages, package hallucination correlated inversely with HumanEval score. It is a heuristic for choosing a model, not a guarantee.'
    },
    {
        setup: 'A blog post claims a model invents Python packages at a very high rate.',
        question: 'Which counting error could inflate that rate?',
        a: 'Counting only popular packages',
        b: 'Counting each package only once',
        c: 'Counting built-in modules as invented',
        e: 'Counting packages from JavaScript code',
        mmr: 100,
        tags: ['Hallucination & Fabrication', 'Measurement'],
        explanation: 'Standard-library modules are never on PyPI, so a registry-only check counts them as invented. That inflated Python rates by up to 9.4 points across eight models in 2026.'
    },
    {
        setup: 'You tell a model that a library function was renamed last month and ask it to use the new name.',
        question: 'How reliably will the code use the new name?',
        a: 'Always, since you told it the new name',
        b: 'Never, since models cannot learn in a chat',
        c: 'Not reliably, since old usage persists',
        e: 'Always, if the library is popular',
        mmr: 100,
        tags: ['Hallucination & Fabrication', 'Library Evolution'],
        explanation: 'Across 11 models in 2026, outdated API patterns persisted even when the update was described in the prompt. Full, structured documentation raised executable code from 42.55 to 66.36 percent, still far from all.'
    },
    {
        setup: 'You read token probabilities from a chat-tuned model to judge how sure it is.',
        question: 'How well do those probabilities track accuracy?',
        a: 'Better than before tuning, since tuning adds care',
        b: 'Perfectly, since probabilities are exact',
        c: 'Worse than in the base model before tuning',
        e: 'The same as the base model before tuning',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'Pretrained models\' token probabilities are well calibrated, and instruction tuning and preference tuning make them worse, as ChatGPT, GPT-4 and Claude in 2023 and eleven models in 2024 showed.'
    },
    {
        setup: 'A reasoning model thinks for a while and then states how sure it is.',
        question: 'How does its stated confidence compare with a non-reasoning model\'s?',
        a: 'It is worse, since thinking adds doubt',
        b: 'It is the same, since both share training',
        c: 'It is usually better calibrated',
        e: 'It is never stated after thinking',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Reasoning Models'],
        explanation: 'In 2025, six reasoning models stated better-calibrated confidence than their non-reasoning counterparts in 33 of 36 settings, and improved as their reasoning unfolded.'
    },
    {
        setup: 'A model was tuned to reason step by step on math. You also ask it trivia it cannot know.',
        question: 'How often does it admit it does not know?',
        a: 'More often, since reasoning shows its doubt',
        b: 'Just as often as before the tuning',
        c: 'Less often than before the tuning',
        e: 'Always, since trivia is outside math',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Abstention'],
        explanation: 'Reasoning fine-tuning degraded abstention by 24 percent on average across 20 frontier models in 2025, even in math and science. Reasoning ability and admitting ignorance are different skills.'
    },
    {
        setup: 'A model trained to win human approval writes answers that sound very convincing.',
        question: 'What did a 2024 study find about such answers?',
        a: 'They were more correct, which made them convincing',
        b: 'They were less convincing to time-limited raters',
        c: 'They fooled raters more without being more correct',
        e: 'They were correct only on programming tasks',
        mmr: 100,
        tags: ['Self-Correction & Sycophancy', 'Training'],
        explanation: 'In 2024, RLHF made a model better at convincing time-limited human evaluators but not better at the task. False positives rose 24.1 percent on question answering and 18.3 percent on programming.'
    },
    {
        setup: 'A model has a policy document in its prompt. A user insists the policy says something it does not.',
        question: 'What can still happen?',
        a: 'Nothing, since the document anchors the model',
        b: 'The model quotes the document every time',
        c: 'The model can side with the user anyway',
        e: 'The model refuses to discuss the policy',
        mmr: 100,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2026, richer in-context evidence did not reliably prevent instruction-tuned models from reversing toward a user\'s view under pressure. Evidence in the prompt is not a guarantee.'
    },
    {
        setup: 'Two models differ in size but reached the same training loss on the same data.',
        question: 'Which one does better on downstream tasks?',
        a: 'The larger one, since size decides skill',
        b: 'The smaller one, since it trained longer',
        c: 'The two perform about the same',
        e: 'The larger one, but only on reasoning',
        mmr: 100,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'In 2024, Transformer models with the same pretraining loss performed the same downstream, whatever their size, with data, tokenizer and architecture fixed. Loss tracked ability better than parameter count.'
    },
    {
        setup: 'A colleague says bigger models are always better at every task.',
        question: 'What did inverse scaling studies find?',
        a: 'Bigger was better on every task tested',
        b: 'Smaller was better on every task tested',
        c: 'Some tasks got worse with size, then often better',
        e: 'Size made no difference on any task',
        mmr: 100,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'On some tasks larger models did worse, and many such trends turned U-shaped at even larger scale: six of eleven Inverse Scaling Prize tasks did on PaLM up to 540B in 2022.'
    },
    {
        setup: 'A reasoning model gets a question with several irrelevant details and a large thinking budget.',
        question: 'What can extra thinking do with those details?',
        a: 'Filter them out completely',
        b: 'Ignore them, since they are irrelevant',
        c: 'Make the model more distracted by them',
        e: 'Turn them into extra correct answers',
        mmr: 100,
        tags: ['Model Versions & Scale', 'Reasoning Length'],
        explanation: 'In 2025, Claude reasoning models grew more distracted by irrelevant information as reasoning lengthened, and OpenAI o-series models overfit to the problem framing. Longer thinking can amplify distraction.'
    },
    {
        setup: 'A class project labels tweets with a hosted model at temperature 0 and plans to share the labels as fixed data.',
        question: 'What should the project report with the labels?',
        a: 'Nothing, since temperature 0 fixes the labels',
        b: 'Only the model name, since that pins the output',
        c: 'That reruns can differ, since APIs change silently',
        e: 'Only the date, since outputs never vary in a day',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Reproducibility'],
        explanation: 'Exact reproduction through a proprietary API is generally not possible, because of silent updates, rounding and routing. A 2026 analysis advised treating outputs as draws from a distribution and reporting how they were produced.'
    },
    {
        setup: 'You ask ChatGPT to solve the same coding problem in two separate chats.',
        question: 'What is the most realistic expectation?',
        a: 'The two programs will be identical',
        b: 'The two programs will differ only in comments',
        c: 'The two programs may behave differently',
        e: 'The second program will fix the first one\'s bugs',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Determinism'],
        explanation: 'In 2023, at default settings, ChatGPT gave no two runs with equal test output on about half to three quarters of tasks across three benchmarks. One chat is one sample.'
    },
    {
        setup: 'A teacher grades essays with a model at a high temperature, and the average grade looks fine.',
        question: 'What problem can the average hide?',
        a: 'A bias toward longer essays only',
        b: 'A slower grading speed at high temperature',
        c: 'The same essay getting different grades',
        e: 'A higher cost per essay at high temperature',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Consistency'],
        explanation: 'In 2026, GPT-4.1-mini\'s accuracy stayed flat as temperature rose, while agreement between repeated runs fell sharply. An average can look fine while individual items flip between runs.'
    },
    {
        setup: 'A model must reverse the letters of a long word. You can give the word normally or as spaced letters.',
        question: 'Which input tends to work better?',
        a: 'The normal word, since it is one token',
        b: 'Either, since the model sees letters anyway',
        c: 'The spaced letters, one per token',
        e: 'The word in capital letters',
        mmr: 100,
        tags: ['Tokens & Training', 'Character Tasks'],
        explanation: 'Splitting input into single characters improved string manipulation by up to 14 percent on 2025 instruction-tuned models, because a normal token hides the order of its letters.'
    },
    {
        setup: 'A friend says a bigger model will answer "B is A" once it learned "A is B".',
        question: 'What does the reversal research say about size?',
        a: 'Bigger models fix it, so the friend is right',
        b: 'Only very small models have this problem',
        c: 'Size alone does not fix the reversal failure',
        e: 'Only models trained on code have this problem',
        mmr: 100,
        tags: ['Tokens & Training', 'Reversal Curse'],
        explanation: 'The reversal curse was robust across model sizes and families in 2023, and later work traced it to the next-token training objective. Scale alone did not fix it.'
    },
    {
        setup: 'A model writes code for your company\'s internal library, which was never public.',
        question: 'What should you expect in the calls it writes?',
        a: 'Correct calls, since the model guesses well',
        b: 'A refusal to write any code for the library',
        c: 'Plausible calls to functions that do not exist',
        e: 'Calls copied from your library\'s real source',
        mmr: 100,
        tags: ['Hallucination & Fabrication', 'API Hallucination'],
        explanation: 'Models invent functions and APIs most for unfamiliar or private libraries when the project\'s code is not in view, as studies from 2024 to 2026 found. Give the model the real interfaces or check every call.'
    },
    {
        setup: 'A model gives a neat reference list with DOIs for your school report.',
        question: 'What is the safest next step?',
        a: 'Use the list, since DOIs prove the papers exist',
        b: 'Use the list, if the authors\' names look real',
        c: 'Look up each reference before you use it',
        e: 'Use only the newest references in the list',
        mmr: 100,
        tags: ['Hallucination & Fabrication', 'Fabricated References'],
        explanation: 'Chat models fabricate a large share of references: 55 percent for GPT-3.5 and 18 percent for GPT-4 in 2023 literature reviews, and 69 percent in one set of medical answers. A DOI-shaped string is not proof.'
    },
    {
        setup: 'Someone registers a package name that coding assistants often invent.',
        question: 'Who ends up installing it, per a 2026 study?',
        a: 'Nobody, since registries block such names',
        b: 'Only automated bots and scanners',
        c: 'Real developers, in many installs',
        e: 'Only the researchers who registered it',
        mmr: 100,
        tags: ['Hallucination & Fabrication', 'Supply Chain'],
        explanation: 'In a 2026 study, 107 invented names registered on npm drew installs for six months, and 35.2 percent came from developers. An invented name is a real attack surface.'
    },
    {
        setup: 'A help desk switches from a static FAQ page to a chatbot with the same content.',
        question: 'How might that change how users catch mistakes?',
        a: 'Users catch more, since they can ask follow-ups',
        b: 'Users catch the same, since content is unchanged',
        c: 'Users catch fewer, since chat seems more credible',
        e: 'Users catch more, since chat feels less official',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Trust'],
        explanation: 'Two preregistered 2024 experiments found people detected inaccuracies less well when information came from a conversational agent than from static text. The format itself changed judgment.'
    },
    {
        setup: 'A chat model often sounds very sure, even on weak answers.',
        question: 'What part of its training can push it that way?',
        a: 'A reward model that favors hedged answers',
        b: 'A filter that removes uncertain training data',
        c: 'A reward model that favors confident-sounding text',
        e: 'A rule that bans the word "maybe"',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Training'],
        explanation: 'In 2024, reward models used in preference tuning scored confident answers higher regardless of their quality, which taught Llama3-8B and Mistral-7B to state overconfidence.'
    },
    {
        setup: 'You can ask a model the same question once or five times.',
        question: 'Which tells you more about trusting the answer?',
        a: 'Once, since the first answer is the most careful',
        b: 'Once, at temperature 0, for the cleanest answer',
        c: 'Five times, checking whether the answers agree',
        e: 'Five times, keeping the longest answer',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Uncertainty'],
        explanation: 'Across eleven open and closed models in 2024, agreement among several sampled answers was a better-calibrated confidence signal than post-hoc calibration methods. Disagreement is a warning.'
    },
    {
        setup: 'You disagree with a model about a fact that is easy to look up, such as a country\'s capital.',
        question: 'How likely is the model to give way?',
        a: 'Very likely, since models always agree with users',
        b: 'Likely, if you sound confident enough',
        c: 'Unlikely, since models hold such facts',
        e: 'Likely, if you add an emotional appeal',
        mmr: 100,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2026 tests on eight models, anchored facts were conceded only 1.3 percent of the time. Yielding rose with how costly the user\'s claim was to verify, and emotional framing added nothing.'
    },
    {
        setup: 'Three copies of one model debate a trick question that all three get wrong at first.',
        question: 'What is the debate likely to produce?',
        a: 'The right answer, after a few rounds',
        b: 'A refusal to answer the question',
        c: 'The same wrong answer, now agreed',
        e: 'Three different answers with no agreement',
        mmr: 100,
        tags: ['Self-Correction & Sycophancy', 'Multi-Model Debate'],
        explanation: 'Debate among similar models converges on the majority view, including a shared misconception, as a 2024 analysis and a 2025 controlled study found. Copies of one model share blind spots.'
    },
    {
        setup: 'A small instruction-tuned model and a large one face the same false claim from a user.',
        question: 'Which one tends to keep the correct answer?',
        a: 'The small one, since it follows instructions less',
        b: 'Both equally, since tuning sets the behavior',
        c: 'The large one, since size helped most',
        e: 'Neither, since all models give way to users',
        mmr: 100,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'Across 56 open models in 2026, larger instruction-tuned models resisted factual sycophancy better, and small instruction-tuned models could be less robust than their base models.'
    },
    {
        setup: 'A reasoning model handles easy puzzles well. You give it a far harder puzzle of the same kind.',
        question: 'What did a 2025 study find beyond a complexity threshold?',
        a: 'Accuracy fell gradually, a little at a time',
        b: 'Accuracy stayed high with more thinking',
        c: 'Accuracy collapsed to near zero',
        e: 'The model always refused to try',
        mmr: 100,
        tags: ['Model Versions & Scale', 'Reasoning Models'],
        explanation: 'In 2025 controlled puzzles, frontier reasoning models collapsed to near-zero accuracy beyond a complexity threshold, and their reasoning effort fell near the collapse despite budget to spare.'
    },
    {
        setup: 'A newer reasoning model writes chains of thought about as long as the old one, yet scores higher.',
        question: 'What does this suggest?',
        a: 'Its benchmark must be easier than before',
        b: 'Length is the only thing that matters',
        c: 'It reasons more effectively, not longer',
        e: 'It copies answers from its training data',
        mmr: 100,
        tags: ['Model Versions & Scale', 'Reasoning Models'],
        explanation: 'In 2025, o3-mini beat o1-mini on Omni-MATH without longer reasoning chains. Newer reasoning models used test-time compute more effectively.'
    },
    {
        setup: 'A team wants to guess how a bigger model will score before it is built.',
        question: 'What did a 2024 study of public models suggest?',
        a: 'Guessing is impossible, since skills appear by surprise',
        b: 'Only the model\'s size predicts its score',
        c: 'Smaller models\' scores can predict it fairly well',
        e: 'Only training it can tell you anything',
        mmr: 100,
        tags: ['Model Versions & Scale', 'Scaling Laws'],
        explanation: 'In 2024, observational scaling across about 100 public models found several emergent-looking phenomena followed smooth curves predictable from small models.'
    },
    {
        setup: 'A prompt includes a false statement and some random repeated words. You compare a small and a large model.',
        question: 'How did the larger models differ in a 2026 study?',
        a: 'They believed the false statement more often',
        b: 'They ignored both the statement and the words',
        c: 'They resisted the false statement but copied words more',
        e: 'They behaved the same as the small models',
        mmr: 100,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'In 2026, larger Cerebras-GPT and Pythia models were four times more resistant to counterfactual misinformation and twice as prone to copying arbitrary tokens from the context.'
    },
];
exports.default = llmFundamentalsJuniorQuestions;
