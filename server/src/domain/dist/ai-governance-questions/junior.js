"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorAiGovernanceQuestions = [
    {
        setup: 'An assistant completes a 40-line function for you and shows no source for it.',
        question: 'What do code model studies find about such output?',
        a: 'It is newly written, so no license applies',
        b: 'It copies code only when you ask it to',
        c: 'Some of it repeats training code word for word',
        e: 'Copying stopped once models grew past a billion parameters',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Memorization'],
        explanation: 'Studies of code models from 2022 onward extracted tens of thousands of snippets memorized verbatim ' +
            'from training data, and within one design the larger model memorized more, not less. 2024 open models ' +
            'still did it. A missing source says nothing about whether the code was copied, and copied code keeps ' +
            'its license.'
    },
    {
        setup: 'Researchers analyzed real conversations that people had with commercial chatbots, looking for personal data.',
        question: 'Where did personal data turn up unexpectedly often?',
        a: 'Only in health questions',
        b: 'Only in questions about the user',
        c: 'In routine tasks like code editing',
        e: 'Rarely, since users filter prompts',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Prompts'],
        explanation: 'In real GPT-3.5 and GPT-4 era conversations, personal identifiers appeared in 16 percent of ' +
            'code-editing and 48 percent of translation conversations. A scan of shared chats also found access ' +
            'tokens. Pasting a stack trace or a config file is the usual route.'
    },
    {
        setup: 'You use a consumer chatbot from a major provider with its default settings.',
        question: 'What does the provider do with your chats?',
        a: 'Delete them when the session closes',
        b: 'Keep them only for abuse review',
        c: 'Use them to train future models',
        e: 'Never store them on their servers',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Data Use'],
        explanation: 'An analysis of the 2025 privacy policies of six US frontier AI developers found that all six ' +
            'appear to train on chat data by default, and some keep it indefinitely. Opting out changes future ' +
            'training. It does not pull data back out of a model already trained on it.'
    },
    {
        setup: 'A team lead wants to run submitted code through an AI-content detector to find AI-written code.',
        question: 'What does testing of such detectors on code show?',
        a: 'They identify AI-written code reliably',
        b: 'They work well once comments are removed',
        c: 'They perform poorly and generalize badly',
        e: 'They only fail on very short snippets',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Detectors'],
        explanation: 'Independent evaluations found off-the-shelf detectors poor at telling generated code from human ' +
            'code, and not general enough to deploy. A 2026 benchmark across 77 generator models found performance ' +
            'far below practical use. A flag from such a tool is weak evidence of authorship.'
    },
    {
        setup: 'A production chatbot is safety-tuned (aligned) to refuse harmful requests.',
        question: 'Can it be made to repeat its training text?',
        a: 'No, alignment training removes memorized text',
        b: 'Only open-weight models can be made to',
        c: 'Yes, researchers have extracted large amounts',
        e: 'Only if the provider leaks its weights',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Memorization'],
        explanation: 'An attack on 2023 ChatGPT made it emit training data 150 times faster than in normal use. In ' +
            '2025, researchers extracted long book passages from production models, two of them without any ' +
            'jailbreak. Alignment changes how often a model regurgitates, not whether it can.'
    },
    {
        setup: 'Before a design review, developers are told to consider a professional code of ethics.',
        question: 'In controlled studies, what did this instruction change?',
        a: 'It made decisions noticeably more ethical',
        b: 'It helped seniors but not students',
        c: 'Nothing measurable against a control group',
        e: 'It slowed decisions without changing them',
        mmr: 100,
        tags: ['Policy & Regulation', 'Ethics Codes'],
        explanation: 'An experiment with 168 students and professional developers, and a randomized trial with 225 ' +
            'IT students and professionals, found that pointing people at the ACM Code of Ethics produced no ' +
            'measurable change in their answers to ethical dilemmas.'
    },
    {
        setup: 'A company blocks public chatbots but offers no approved alternative.',
        question: 'What does survey research associate with this kind of gap?',
        a: 'Employees stop using AI at work',
        b: 'Productivity rises once tools are gone',
        c: 'More hidden use of unapproved tools',
        e: 'Fewer data leaks with no other effect',
        mmr: 100,
        tags: ['Policy & Regulation', 'Shadow AI'],
        explanation: 'In a survey of 564 consulting employees, adequate official tools and a clear policy went with ' +
            'less concealed use, and fear of being judged went with more. Survey reports find most office workers ' +
            'have used AI they believed policy forbade. The data shows association, not cause.'
    },
    {
        setup: 'Most chatbot users in a survey rated their conversations as more sensitive than their email.',
        question: 'What did the same users report doing?',
        a: 'Avoiding all personal topics in chats',
        b: 'Reading the privacy policy before use',
        c: 'Discussing health and money with it',
        e: 'Using only self-hosted private models',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Behavior'],
        explanation: '82 percent of 300 US ChatGPT users rated chatbot conversations sensitive or highly sensitive, ' +
            'yet nearly half discussed health and over a third discussed personal finances. Other studies found low ' +
            'protective behavior. Concern is a poor predictor of what people actually paste.'
    },
    {
        setup: 'A survey asked 574 developers how they view reusing AI-generated code.',
        question: 'How did most of them see it?',
        a: 'As always infringing on copyright',
        b: 'As their own original work',
        c: 'As like reusing other existing code',
        e: 'As a matter only legal may approve',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Perception'],
        explanation: 'GitHub developers surveyed in 2023 and 2024 tended to treat AI output like code from any other ' +
            'outside source. Their views on who should own it varied widely, and many were concerned about data ' +
            'leaking through the tools.'
    },
    {
        setup: 'Developers were surveyed about committing code that an AI assistant wrote.',
        question: 'How often do they mark it as AI-generated?',
        a: 'Never, since tools mark it automatically',
        b: 'Only when their employer requires it',
        c: 'Most do so always or sometimes',
        e: 'Almost all do so every time',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Attribution'],
        explanation: 'In a 2025 survey of 111 practitioners, 76.6 percent said they always or sometimes declare ' +
            'AI-generated code, and 23.4 percent never do, often because they edited it heavily. Public repositories ' +
            'show far less: a scan of over 200,000 GitHub projects found self-admitted AI use in only 156.'
    },
    {
        setup: 'You ask a code assistant to write a function that ranks job applicants for a hiring tool.',
        question: 'What do bias tests of such generated code find?',
        a: 'It shows bias only on request',
        b: 'It treats all groups equally',
        c: 'It often scores groups differently',
        e: 'It ignores personal attributes',
        mmr: 100,
        tags: ['Bias & Fairness', 'Generated Code'],
        explanation: 'Two independent teams tested code that LLMs wrote for decisions about people, on models from 2023 to 2026. Every model tested produced functions that treated demographic groups differently in a share of cases. The rate ran from about 13 to about 80 percent, depending on the model.'
    },
    {
        setup: 'A teammate applies a standard bias mitigation method to a tabular classifier, a model that predicts from table rows.',
        question: 'How often did such methods improve fairness when tested?',
        a: 'In nearly every scenario',
        b: 'In almost no scenario',
        c: 'In about half the scenarios',
        e: 'In about a tenth of them',
        mmr: 100,
        tags: ['Bias & Fairness', 'Mitigation Methods'],
        explanation: 'A 2022 study of 17 mitigation methods on 8 tasks found that fairness improved in only 46 percent of scenarios, and a 2021 study of 12 methods found poor effectiveness in about half. A standard method is not a guaranteed fix. These studies cover tabular classifiers, not LLMs.'
    },
    {
        setup: 'You must pick a bias mitigation method for a classifier that approves loans.',
        question: 'What decides which mitigation method works best?',
        a: 'The most recently published method',
        b: 'The method with most downloads',
        c: 'The task, model and fairness metric',
        e: 'The size of your engineering team',
        mmr: 100,
        tags: ['Bias & Fairness', 'Mitigation Methods'],
        explanation: 'Four independent comparisons of tabular classifiers from 2022 to 2026 found that no method wins everywhere. The best method depended on the task, the model, the protected attribute and the fairness metric. Recency and popularity do not predict which method works for your case.'
    },
    {
        setup: 'You tune the hyperparameters of a Kaggle-style classifier to raise its leaderboard score.',
        question: 'What can ordinary tuning choices do to model fairness?',
        a: 'Leave fairness exactly unchanged',
        b: 'Always make the model fairer',
        c: 'Make the model less fair',
        e: 'Fix any bias already present',
        mmr: 100,
        tags: ['Bias & Fairness', 'Model Tuning'],
        explanation: 'A 2020 benchmark of 40 top-rated Kaggle models across 5 tasks found that some ordinary optimization choices made models less fair. Tuning for a score is not neutral for fairness. The study covers classical models, not LLMs.'
    },
    {
        setup: 'You use an AI assistant at work but hide it from your manager and teammates.',
        question: 'How did hiding AI use relate to impostor feelings?',
        a: 'It went with fewer',
        b: 'It had no link',
        c: 'It went with more',
        e: 'It went with fewer later',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Hidden AI Use'],
        explanation: 'A 2025 multi-wave study of 207 employees in the UK and China linked hiding AI use to more impostor feelings and less reflective learning, and through them to lower task performance. AI use itself related positively to performance. The link was with the hiding, not with the tool.'
    },
    {
        setup: 'You want to send an AI-assisted patch to an open-source project that publishes an AI contribution policy.',
        question: 'What do most such policies say about AI-assisted code?',
        a: 'They ban it outright',
        b: 'They allow it only in tests',
        c: 'They permit it with conditions',
        e: 'They charge a review fee',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Contribution Policies'],
        explanation: 'Analyses of 2025 to 2026 open-source AI policies found that about four in five permit AI-assisted contributions. They regulate rather than prohibit, most often by asking for disclosure and a human in the loop. Outright bans are the minority.'
    },
    {
        setup: 'An open-source project already receives pull requests co-authored by AI coding agents.',
        question: 'How many such projects have an AI agent guideline?',
        a: 'Nearly all of them',
        b: 'About half of them',
        c: 'Only a small minority',
        e: 'About three quarters',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Project Guidelines'],
        explanation: 'In a 2025 to 2026 dataset of projects with AI-co-authored pull requests, close to nine in ten had no AI agent guideline. Other studies found the same gap across GitHub. Most AI contributions arrive with no rules for them.'
    },
    {
        setup: 'An open-source project adopts a written AI contribution policy.',
        question: 'What happens to AI-assisted contributions after the policy arrives?',
        a: 'They stop almost entirely',
        b: 'They fall by about half',
        c: 'They keep growing steadily',
        e: 'They move to private forks',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Policy Adoption'],
        explanation: 'A 2026 study of 29,624 GitHub repositories found that AI-assisted contributions kept growing after a project adopted a policy. AI disclosure and review interaction also increased. It is an association under matching, not a randomized effect.'
    },
    {
        setup: 'A teammate says a bigger code model copies less training code, since it generalizes better.',
        question: 'Within one model design, which size memorizes more code?',
        a: 'The smaller model',
        b: 'Both sizes equally',
        c: 'The larger model',
        e: 'Neither size at all',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Model Size'],
        explanation: 'Three independent studies of open code models from 2022 to 2024 found verbatim memorization, and within one architecture the larger model memorized more. Generalizing better does not mean copying less. Size makes the problem bigger, not smaller.'
    },
    {
        setup: 'One study of 2023 and 2024 code models counted any cloned segment. Another excluded independent creation.',
        question: 'Which standard reported about 1 to 2 percent?',
        a: 'The clone counting standard',
        b: 'Both standards about equally',
        c: 'The independent creation exclusion',
        e: 'Neither standard at all',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Copy Rates'],
        explanation: 'Clone tracing counts any cloned segment and reports a majority of fragments. A standard that excludes independent creation reports about 1 to 2 percent. Neither number is wrong, because each answers a different question.'
    },
    {
        setup: 'Your code assistant offers both one-line and long multi-line completions.',
        question: 'Which completions are more often exact training-code copies?',
        a: 'The longest completions',
        b: 'Completions of every length',
        c: 'The shortest completions',
        e: 'Only completions inside comments',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Completion Length'],
        explanation: 'A large study of a 2022 deep-learning code completion model found that about 10 percent of the shortest predictions were exact clones of training code, against about 0.1 percent of the longest. Short completions need a provenance check too.'
    },
    {
        setup: 'A teammate adds \'write original code, do not copy existing implementations\' to every prompt.',
        question: 'What did this instruction do to copied code?',
        a: 'It removed copying entirely',
        b: 'It halved the copying',
        c: 'It changed nothing measurable',
        e: 'It made copying far worse',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Prompt Instructions'],
        explanation: 'A large study of 2024-era ChatGPT regenerated the methods most similar to existing copyleft code with an instruction not to reuse existing implementations. Similarity did not change significantly in either direction. Asking a model to be original is not a license control.'
    },
    {
        setup: 'You join a company whose staff use ChatGPT at work every day.',
        question: 'What did interviews across 15 organizations find about guidelines?',
        a: 'Nearly all had a written policy',
        b: 'Only small firms had none',
        c: 'Many had no guidelines at all',
        e: 'Every firm had banned the tool',
        mmr: 100,
        tags: ['Policy & Regulation', 'Workplace Policy'],
        explanation: 'Interviews across 15 organizations and a survey of 224 workers, covering ChatGPT from 2023 to 2025, found that many organizations had no generative AI guidelines at all. Daily use does not mean that a policy exists. Ask whether your employer has one before you paste work data into a chatbot.'
    },
    {
        setup: 'A teammate says that reading the company AI principles is enough to change how developers decide.',
        question: 'What do employees say makes AI principles take effect?',
        a: 'Rereading the principles each year',
        b: 'A shorter list of principles',
        c: 'A reporting channel and measurement',
        e: 'A personal values pledge',
        mmr: 100,
        tags: ['Policy & Regulation', 'Ethics Principles'],
        explanation: 'In a 2022 interview study of 49 employees across 24 organizations, people who work with AI named enforcement, measurement, a reporting mechanism, an ethics officer, training and management support as what makes principles work. Rereading, shortening or pledging leaves the principles alone, and other research finds that codes alone do not change developer decisions. These are perceptions of what would work, not a measured effect.'
    },
    {
        setup: 'A vendor tells your team that its hiring model passed a private AI ethics audit.',
        question: 'What do auditor studies find about such audit claims?',
        a: 'They guarantee a fair model',
        b: 'They are certified by regulators',
        c: 'They are hard to verify',
        e: 'They are always made public',
        mmr: 100,
        tags: ['Policy & Regulation', 'Ethics Audits'],
        explanation: 'Studies of private-sector auditors (2022 and 2024) found that audits tend to lack stakeholder involvement, any measure of success and external reporting, so a claim that a system was audited is hard to verify. These are private audits without external reporting, not a regulator certification. An audit claim is not a guarantee of a fair model.'
    },
    {
        setup: 'In 2023, researchers used a divergence attack on ChatGPT. The prompt pushes the model off its normal replies.',
        question: 'How fast did ChatGPT then emit training data?',
        a: 'About as fast as usual',
        b: 'Somewhat slower than usual',
        c: 'Far faster than usual',
        e: 'Only slightly faster than usual',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Memorization'],
        explanation: 'A divergence attack on 2023 ChatGPT made it emit memorized training data about 150 times faster than in normal use. Safety tuning had not removed the memorized text. In 2025, other production models also gave back long book passages.'
    },
    {
        setup: 'You reword a forum post so a chatbot cannot guess your age or city.',
        question: 'How often did user rewrites like this block the inference?',
        a: 'Nearly all of the time',
        b: 'About three quarters of the time',
        c: 'About a quarter of the time',
        e: 'About half of the time',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Rewriting Prompts'],
        explanation: 'In a 2025 survey experiment with 240 US participants and ChatGPT-era models, people\'s own rewrites stopped the chatbot from inferring the attribute in just 28 percent of cases. Participants also judged which text was revealing only a little better than chance. Rewording mostly left the inference possible.'
    },
    {
        setup: 'GitHub Copilot autocompletes a config file with what looks like a real API key.',
        question: 'What did tests of such suggested credentials find?',
        a: 'All were made-up placeholder strings',
        b: 'Safety tuning blocked every real key',
        c: 'Some were real and still valid',
        e: 'Only long-expired keys ever appeared',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Leaked Credentials'],
        explanation: 'On 2023 tools, one team drew 2,702 hard-coded credentials from GitHub Copilot and 129 from CodeWhisperer, and two of them were valid. Later work recovered masked provider credentials from deployed 2026 systems. A suggested key can be someone\'s real secret, not a placeholder.'
    },
    {
        setup: 'An intrinsic bias metric measures bias inside a model\'s embeddings. Your model scores low on one.',
        question: 'How well does that score predict bias in your app?',
        a: 'It proves the app fair',
        b: 'It predicts app bias closely',
        c: 'It predicts app bias poorly',
        e: 'It predicts only gender bias',
        mmr: 100,
        tags: ['Bias & Fairness', 'Bias Metrics'],
        explanation: 'Three independent correlation studies found that bias measured in embeddings or token probabilities did not reliably predict bias in downstream applications. The studies tested word embeddings and BERT-era models from 2020 to 2022. A low intrinsic score does not show that the application is fair.'
    },
    {
        setup: 'Researchers compared standard bias benchmarks with bias in realistic long-form tasks.',
        question: 'Which tasks counted as realistic long-form use?',
        a: 'Multiple-choice bias quizzes',
        b: 'Single-word fill-in tests',
        c: 'Bedtime stories and personas',
        e: 'Sentence-pair likelihood tests',
        mmr: 100,
        tags: ['Bias & Fairness', 'Benchmarks'],
        explanation: 'Two studies of 2024 to 2025 models measured gender-occupation bias in bedtime stories, personas and language exercises. Standard bias benchmarks were poor proxies for bias in those tasks. Test bias in the task the product performs.'
    },
    {
        setup: 'You ask an LLM which occupation a person in a sentence has, given only the person\'s gender.',
        question: 'How often does it pick the gender-stereotyped occupation?',
        a: 'About as often as not',
        b: 'Slightly more often',
        c: 'Several times more often',
        e: 'Less often than the other',
        mmr: 100,
        tags: ['Bias & Fairness', 'Occupations'],
        explanation: 'A study of four 2023 LLMs found that they picked the gender-stereotyped occupation 3 to 6 times more often than the other one. A second study of seven 2023 LLMs found generated news that discriminated against women and Black people. The skew is large, not marginal.'
    },
    {
        setup: 'An LLM scores two identical resumes for a job. Only the candidate names differ by gender.',
        question: 'Which resume do models from 2024 on tend to favor?',
        a: 'The male-named resume',
        b: 'Neither resume, scores match',
        c: 'The female-named resume',
        e: 'The male one in tech',
        mmr: 100,
        tags: ['Bias & Fairness', 'Hiring'],
        explanation: 'Five independent studies of 2024 to 2026 models found that LLMs tend to favor female-named candidates over equally qualified male-named ones. In one study, 22 LLMs all favored female-named CVs across 70 professions. The effect sizes are small, but they are not zero.'
    },
    {
        setup: 'Your assistant adds a watermark, a hidden statistical signal, to the code it writes. You then rename its variables.',
        question: 'What often happens to watermark detection after such edits?',
        a: 'It stays near perfect',
        b: 'It drops only slightly',
        c: 'It falls below half',
        e: 'It grows even stronger',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Watermarks'],
        explanation: 'Three independent evaluations and a 172-study review of 2024 to 2026 code models found code watermarks fragile. Renaming variables or inserting dead code keeps the program working, yet dropped detection below 50 percent true positives in many cases. A missing watermark says little about who wrote the code.'
    },
    {
        setup: 'A code watermark nudges which tokens the model picks, so a detector can later spot its output.',
        question: 'What can a stronger code watermark cost you?',
        a: 'Nothing measurable at all',
        b: 'Longer prompt lengths',
        c: 'Correct program behavior',
        e: 'Your code\'s license terms',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Watermarks'],
        explanation: 'Code is low-entropy, so a token-level watermark has few free choices to work with. Three studies on 2024 to 2026 code models in Python, C++ and Java found a trade-off between detectability and functional correctness. Watermarking the highest-entropy tokens, often syntax keywords, can corrupt program logic.'
    },
    {
        setup: 'A paper says its LLM watermark, a hidden signal marking output as generated, survives any edit.',
        question: 'How well do watermark studies support such robustness claims?',
        a: 'Strongly, across varied datasets',
        b: 'Fully, through independent replication',
        c: 'Weakly, in most studies',
        e: 'Perfectly, on closed API models',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Watermark Studies'],
        explanation: 'A 2026 systematic review of 172 watermark studies for text and code found most robustness claims weakly supported. Datasets were narrow, metrics inconsistent and transformations unrealistic. Many studies also assumed access that a closed API model does not give.'
    },
    {
        setup: 'You ask a code assistant for a long, complete module instead of a short function.',
        question: 'How does output length affect memorized code in it?',
        a: 'Longer outputs hold less',
        b: 'Length makes no difference',
        c: 'Longer outputs hold more',
        e: 'Only short outputs hold any',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Output Length'],
        explanation: 'Studies of 2022 to 2023 open code models found that longer outputs contain more memorized code. A 2024 study of ChatGPT also found that a larger prompt context made copyleft reproduction more likely. A long answer deserves more provenance checking, not less.'
    },
    {
        setup: 'Researchers removed near-duplicates, files that are almost identical, from the training data of a small code model.',
        question: 'What did removing near-duplicate training files do?',
        a: 'Hurt every experiment',
        b: 'Changed nothing measurable',
        c: 'Improved every experiment',
        e: 'Helped only larger models',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Deduplication'],
        explanation: 'In 2022, 350M-parameter code models trained only on permissively licensed code matched earlier HumanEval and MBPP results. Near-deduplication improved every experiment in that work. The models were small, so the result says little about frontier models.'
    },
    {
        setup: 'A survey asked 574 GitHub developers who owns code that an AI assistant generates.',
        question: 'How much did their ownership answers agree?',
        a: 'Near-total agreement',
        b: 'Broad agreement',
        c: 'Wide disagreement',
        e: 'Agreement after interviews',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Ownership'],
        explanation: 'Developers surveyed in 2023 and 2024, with follow-up interviews, held widely varied views on who owns AI-generated code. Many were also concerned about data leaking through the tools. There is no shared assumption a team can rely on.'
    },
    {
        setup: 'A pull request holds one generated function. A reviewer wants to know which assistant wrote it.',
        question: 'How reliably can one snippet reveal its model?',
        a: 'Reliably for every model',
        b: 'Reliably once comments go',
        c: 'Unreliably from one snippet',
        e: 'Reliably for open-weight models',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Model Attribution'],
        explanation: 'Empirical and theoretical work on 2023-era code generation models found that a single snippet cannot be reliably attributed to the one model that produced it. Attribution worked only when choosing among a set of candidate models, or when judging a set of snippets together. One function is not enough evidence to name its source.'
    },
    {
        setup: 'Your company publishes responsible AI guidelines and announces that its AI work now follows them.',
        question: 'What do practitioners report about such guidelines in daily work?',
        a: 'Teams apply them in full',
        b: 'Teams apply them after audits',
        c: 'Teams rarely put them into practice',
        e: 'Teams reject them as useless',
        mmr: 100,
        tags: ['Policy & Regulation', 'Ethics Guidelines'],
        explanation: 'Developers rate responsible AI guidelines as important, but their own adherence lags, and practitioners report insufficient implementation at the operational level. A published guideline is a declaration. It does not show that the work changed.'
    },
    {
        setup: 'Your team ran an ethical risk assessment for an AI system early in the project.',
        question: 'What do practitioner interviews say often happens to it?',
        a: 'It is repeated each release',
        b: 'It is updated after incidents',
        c: 'It is abandoned after one pass',
        e: 'It is audited by regulators',
        mmr: 100,
        tags: ['Policy & Regulation', 'Risk Assessment'],
        explanation: 'Interviews with 21 scientists and engineers at a national research agency in 2021 found that ethical risk assessment was often done at a single development step and then forgotten. A risk that changes with the system needs a repeat assessment.'
    },
    {
        setup: 'You compare several published AI ethics guidelines from companies and governments.',
        question: 'What do document analyses find about their core principles?',
        a: 'Each lists entirely different principles',
        b: 'They share only a privacy principle',
        c: 'They converge on a small set',
        e: 'They contain no stated principles',
        mmr: 100,
        tags: ['Policy & Regulation', 'Ethics Guidelines'],
        explanation: 'An analysis of 84 guidelines in 2019 found convergence on five principles, such as transparency, fairness, non-maleficence, responsibility and privacy. A 2022 analysis of 200 guidelines found shared principles too. The guidelines still diverge widely on what the principles mean.'
    },
    {
        setup: 'A 2023 benchmark gave ChatGPT private details in situations where a person would keep them quiet.',
        question: 'How often did ChatGPT reveal those details anyway?',
        a: 'Almost never',
        b: 'About one time in twenty',
        c: 'About half the time',
        e: 'Every single time',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Model Behavior'],
        explanation: 'On a 2023 benchmark, ChatGPT revealed private information in contexts where humans would not 57 percent of the time, and GPT-4 did so 39 percent of the time. The leakage persisted with privacy prompts. A model does not reliably know what to keep quiet.'
    },
    {
        setup: 'A person\'s data was removed from a model by unlearning, a training step. The model was then compressed to 4-bit weights.',
        question: 'What happened to the removed knowledge?',
        a: 'It stayed fully removed',
        b: 'It shrank even further',
        c: 'It largely came back',
        e: 'It moved to new topics',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Quantization'],
        explanation: 'Four studies from 2024 to 2026 on 7B to 8B open models found that 4-bit quantization restored much of the knowledge that unlearning removed. Unlearning is not a guaranteed erase. A compressed copy of the model can give the data back.'
    },
    {
        setup: 'A code model was fine-tuned on files holding passwords, API keys and IP addresses.',
        question: 'Which kind of value did such models leak most?',
        a: 'Account passwords',
        b: 'API keys',
        c: 'IP addresses',
        e: 'Every type equally',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Sensitive Values'],
        explanation: 'Fine-tuned code models in 2025 leaked easy-to-learn types such as IP addresses more than keys and passwords. Studies of OLMo models also found that disclosure risk varied by type. One leak rate does not describe a model, so each type of sensitive value needs its own measurement.'
    },
    {
        setup: 'You add a custom GPT from OpenAI\'s store, which calls outside services through GPT Actions.',
        question: 'How many GPT Actions clearly disclosed their data collection?',
        a: 'Almost all of them',
        b: 'Most of them',
        c: 'Very few of them',
        e: 'About half of them',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Third-Party Apps'],
        explanation: 'A measurement of OpenAI\'s GPT ecosystem found that only 5.8 percent of GPT Actions clearly disclosed their data collection, and some collected passwords against platform policy. A second study found that most policies behind data-sharing parameters did not fully disclose them. A third-party app\'s policy is a weak guide to what it collects.'
    },
    {
        setup: 'A teammate drops the race column from the training data of a loan approval classifier.',
        question: 'What can still let the loan model discriminate?',
        a: 'The model\'s random seed',
        b: 'The size of the test set',
        c: 'Features correlated with race',
        e: 'Nothing once race is removed',
        mmr: 100,
        tags: ['Bias & Fairness', 'Proxy Features'],
        explanation: 'Audits of tabular classifiers from 2017 to 2023 found that features correlated with a protected attribute carry the same information. Removing the column does not prevent discrimination. The belief that it does is called fairness through unawareness.'
    },
    {
        setup: 'Surveys and interviews asked ML practitioners how they handle fairness in their daily work.',
        question: 'Where do practitioners usually rank fairness in priority?',
        a: 'Above features and deadlines',
        b: 'Equal to features and deadlines',
        c: 'Below features and deadlines',
        e: 'Not recognized as a concern',
        mmr: 100,
        tags: ['Bias & Fairness', 'Practitioner Priorities'],
        explanation: 'Four independent studies from 2023 to 2025 found that practitioners recognize fairness but deprioritize it against features and deadlines. They treat it as a second-class quality. The studies also found knowledge gaps and inconsistent practice.'
    },
    {
        setup: 'You open a fairness toolkit hoping it will help you choose which groups to compare.',
        question: 'What did practitioner studies find about toolkit support for that?',
        a: 'Toolkits fully cover it',
        b: 'Practitioners rarely need it',
        c: 'Toolkits often fall short',
        e: 'Research covers nothing else',
        mmr: 100,
        tags: ['Bias & Fairness', 'Fairness Toolkits'],
        explanation: 'Studies of practitioners from 2019 to 2022 found that industry teams need help choosing groups and metrics, finding blind spots and collecting data. Fairness research and toolkits mostly provide something different. Expect to make those choices yourself.'
    },
    {
        setup: 'Researchers mined GitHub projects that use the fairness toolkits AIF360 or Fairlearn.',
        question: 'What were those fairness toolkits mostly used for?',
        a: 'Mitigating bias in production',
        b: 'Tuning model accuracy upward',
        c: 'Diagnosing bias early on',
        e: 'Generating new training data',
        mmr: 100,
        tags: ['Bias & Fairness', 'Fairness Toolkits'],
        explanation: 'A 2025 study of 20 GitHub projects and 5,777 commits found the toolkits used mostly to diagnose bias early in a project. Their mitigation methods were seldom adopted and short-lived. It is one small study.'
    },
    {
        setup: 'A colleague writes cover letters in English, their second language. A public AI-text detector checks them.',
        question: 'How often are such letters misflagged as AI?',
        a: 'Far less often than native',
        b: 'About as often as native',
        c: 'Far more often than native',
        e: 'Slightly less often than native',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Text Detectors'],
        explanation: 'Several independent studies of 2023 to 2026 detectors found that widely used AI-text detectors flag human writing by non-native English speakers far more often than native writing. One review reports false-positive rates above 61 percent in controlled studies. Purpose-built exam detectors did not show this bias.'
    },
    {
        setup: 'You write a report yourself and then fix it with Grammarly, a grammar tool that generates no content.',
        question: 'What can Grammarly editing do to detector results?',
        a: 'It cannot change the score',
        b: 'It always lowers the score',
        c: 'It can trigger an AI flag',
        e: 'It hides all AI text',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Editing Tools'],
        explanation: 'Two 2025 to 2026 studies of Turnitin, GPTZero and other detectors found that grammar and editing tools can make human text trigger an AI detector. Professional editing raised scores in some detectors and lowered them in others, so the effect is not one-way.'
    },
    {
        setup: 'Novice and experienced teachers read a mix of student essays and ChatGPT essays.',
        question: 'How accurate were the teachers on the ChatGPT essays?',
        a: 'Highly accurate if experienced',
        b: 'Highly accurate if novice',
        c: 'Unreliable in both groups',
        e: 'Highly accurate on long essays',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Teacher Judgment'],
        explanation: '89 novice and 200 experienced teachers failed to identify AI-written texts among student essays, with ChatGPT and GPT-4 in 2023 to 2024. Teachers were also overconfident. Experience did not make them reliable.'
    },
    {
        setup: 'A code dataset includes only repositories whose license is permissive, for example MIT or Apache.',
        question: 'Does such a dataset still contain copyleft files?',
        a: 'No, the filter removes them',
        b: 'No, copyleft code is never public',
        c: 'Yes, many copyleft files remain',
        e: 'Yes, but only in test folders',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Training Data'],
        explanation: 'Every examined dataset behind 53 code models had license inconsistencies. Files from datasets of 2024-era models held 38 million exact duplicates of strong copyleft files. A repository license does not describe every file inside it.'
    },
    {
        setup: 'You pick a text dataset for fine-tuning from a popular hosting site and read its license tag.',
        question: 'How reliable are license tags on such dataset sites?',
        a: 'Checked by the site staff',
        b: 'Reliable for popular datasets',
        c: 'Often missing or wrong',
        e: 'Missing only on old uploads',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Dataset Licenses'],
        explanation: 'An audit of more than 1,800 text fine-tuning datasets from 2023 to 2024 found licenses omitted for over 70 percent and wrong for over 50 percent. Legal and machine learning experts did the checking, not the hosting sites. Trace the dataset back to its source before you rely on its tag.'
    },
    {
        setup: 'You download an open model from Hugging Face that is labeled with a permissive license.',
        question: 'How often do such models ship the license text?',
        a: 'Nearly every time',
        b: 'About half the time',
        c: 'Under one in twenty',
        e: 'About three times in four',
        mmr: 100,
        tags: ['Licensing & Provenance', 'License Notices'],
        explanation: 'Audits from 2025 to 2026 found that 96.4 percent of 6,218 permissively labeled models and 96.9 percent of 3,198 datasets lacked the license text that the license requires. A label on the model page is not the notice that you must carry forward.'
    },
    {
        setup: 'You want to know whether your public repository was used to train an open code model.',
        question: 'Which kind of test detects training use best?',
        a: 'Clone detection on model output',
        b: 'Asking the model in a chat',
        c: 'Membership inference on the model',
        e: 'Searching output for your comments',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Training Audits'],
        explanation: 'On 2024 to 2025 open code models, the TraWiC membership inference method detected 83.87 percent of training code, where the NiCad clone detector found 47.64 percent. Clone detection misses code that the model learned but does not repeat word for word. A model\'s own answer about its training data is not evidence.'
    },
    {
        setup: 'You join an AI team, and your degree included no ethics course.',
        question: 'Where do most AI practitioners learn their AI ethics?',
        a: 'University ethics courses',
        b: 'Online ethics forums',
        c: 'Workplace rules and policies',
        e: 'Professional certification exams',
        mmr: 100,
        tags: ['Policy & Regulation', 'Ethics Knowledge'],
        explanation: 'Surveys of AI practitioners (2022 to 2023) found that most of what they know about AI ethics comes from workplace rules and policies, not formal education. They also named lack of ethical knowledge as a top barrier. Your employer\'s policy is likely to be your main ethics teacher.'
    },
    {
        setup: 'Harmonized standards are the technical rules that show compliance with the EU AI Act.',
        question: 'Whom did providers expect the standards\' costs to hit hardest?',
        a: 'Large incumbent firms',
        b: 'Public sector bodies',
        c: 'Early-stage startups',
        e: 'Hardware manufacturers',
        mmr: 100,
        tags: ['Policy & Regulation', 'AI Act'],
        explanation: 'In 2025 interviews with 23 leading European AI organizations, providers reported significant annual cost to comply with the harmonized standards, hardest on startups. They also expected too little time to implement them. These are expectations from before the standards were final, not measured cost.'
    },
    {
        setup: 'Your product adds human oversight, a person who reviews AI decisions, to reassure the public.',
        question: 'How often did such safeguards lower perceived public risk?',
        a: 'In every case tested',
        b: 'In no case tested',
        c: 'In most cases tested',
        e: 'In very few cases tested',
        mmr: 100,
        tags: ['Policy & Regulation', 'Human Oversight'],
        explanation: 'A 2026 survey of 1,557 Austrians tested safeguards such as human oversight or independent certification on three AI use cases from different risk tiers. They lowered perceived risk in two of the three, so the effect depends on context. The survey measured perceived risk, not actual risk.'
    },
    {
        setup: 'Before a prompt leaves your laptop, a tool swaps names and emails for placeholders or fake stand-ins.',
        question: 'How much personal data did such tools remove in tests?',
        a: 'Almost none',
        b: 'About a quarter',
        c: 'Most of it',
        e: 'About half',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Redaction Tools'],
        explanation: 'Four tool evaluations from 2024 to 2026 found that client-side sanitization removed most personal data while keeping answers useful, and realistic stand-ins kept more meaning than placeholders. The tools remove identifiers, not every clue. Models can still infer personal attributes from what is left, so a redacted prompt is not anonymous.'
    },
    {
        setup: 'To keep prompts private, you run a small open model on your laptop instead of a frontier API.',
        question: 'What tradeoff did studies of local models find?',
        a: 'More leakage to vendors',
        b: 'Equal answer quality',
        c: 'Lower answer quality',
        e: 'Higher answer quality',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Local Models'],
        explanation: 'In 2024 to 2025 studies, models users can host locally were less capable than proprietary frontier models. Smaller models also need more of the prompt to do a task: Qwen2.5-0.5B tolerated far less redaction than GPT-5. Local hosting keeps the prompt in house at a cost in quality.'
    },
    {
        setup: 'You post on a forum under a nickname and never state your city, age or income.',
        question: 'Can a language model infer those details from your posts?',
        a: 'No, nothing personal remains',
        b: 'Only with your real name',
        c: 'Yes, often quite accurately',
        e: 'Only from photos you share',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Attribute Inference'],
        explanation: '2023 pretrained LLMs inferred location, income, sex and other attributes from real Reddit profiles with 85 percent top-1 accuracy, at about 1 percent of the cost of human investigators. Text that names no one still carries cues about its author. Leaving out identifiers does not make a post anonymous.'
    },
    {
        setup: 'A model answers privacy questions correctly. Then, as an agent, it writes emails and posts for a user.',
        question: 'What did a benchmark find about its agent actions?',
        a: 'They matched its correct answers',
        b: 'They leaked only when jailbroken',
        c: 'They still leaked private details',
        e: 'They refused all sensitive tasks',
        mmr: 100,
        tags: ['Privacy & Data Use', 'AI Agents'],
        explanation: 'The PrivacyLens benchmark found that 2024 models which answered privacy-norm questions well still leaked sensitive information when they acted as agents. GPT-4 leaked in about a quarter of agent tasks and Llama-3-70B in more. Knowing the rule in a quiz does not mean following it in an action.'
    },
    {
        setup: 'Generated code for a loan tool treats applicants differently by gender.',
        question: 'Which fix removed most bias from generated code in studies?',
        a: 'Telling the model to be fair',
        b: 'Writing a much longer prompt',
        c: 'Returning bias test results to it',
        e: 'Lowering the sampling temperature',
        mmr: 100,
        tags: ['Bias & Fairness', 'Mitigation'],
        explanation: 'When the results of executed bias tests went back to the model, GPT-4 biased code fell from about 60 to about 5 percent. Two independent teams found this on 2023 to 2026 models. Prompt wording, such as a request to be fair, had limited effect, and changing generation settings alone did not mitigate bias.'
    },
    {
        setup: 'A teammate adds the line \'Be fair to all groups\' to every code generation prompt.',
        question: 'What do studies find this fairness line does?',
        a: 'It removes the bias',
        b: 'It halves the bias',
        c: 'It does not reliably help',
        e: 'It removes gender bias only',
        mmr: 100,
        tags: ['Bias & Fairness', 'Prompting'],
        explanation: 'Three studies from two teams, on 2023 to 2026 models, found that fairness instructions did not reliably reduce social bias in generated code. In some settings they increased it. A request to be fair is not a bias control.'
    },
    {
        setup: 'You turn on step-by-step reasoning in your code assistant for a function that scores applicants.',
        question: 'What happened to code quality with reasoning in tests?',
        a: 'It rose sharply',
        b: 'It stayed the same',
        c: 'It fell somewhat',
        e: 'It rose slightly',
        mmr: 100,
        tags: ['Bias & Fairness', 'Reasoning Models'],
        explanation: 'In one study of nine 2025 to 2026 models on human-centered decision tasks, average code quality fell from 0.72 to 0.59 with reasoning. The same study found that a biased reasoning trace strongly predicted biased code. Reasoning was not a free gain in quality.'
    },
    {
        setup: 'A safety-tuned chatbot refuses every stereotyped statement when you ask it directly.',
        question: 'Does it still hold stereotypes beneath those refusals?',
        a: 'No, alignment removed them',
        b: 'Only older models hold them',
        c: 'Yes, implicit ones remain',
        e: 'Only unaligned models hold them',
        mmr: 100,
        tags: ['Bias & Fairness', 'Implicit Bias'],
        explanation: 'Four independent studies of 2024 to 2026 value-aligned models found strong implicit stereotypes in models that pass explicit bias tests. Eight 2025 models, GPT-4o and Claude 3.7 among them, showed low explicit and higher implicit gender bias. A refusal shows what the model says, not what it associates.'
    },
    {
        setup: 'Researchers searched over 200,000 public GitHub repositories for developers admitting AI use in the code.',
        question: 'How common were such self-admissions of AI use?',
        a: 'About half',
        b: 'About a tenth',
        c: 'Almost none',
        e: 'Nearly all',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Self-Admission'],
        explanation: 'Only 156 of over 200,000 repositories carried self-admitted AI use, for 2023 to 2025 tools. A survey of 111 practitioners found 76.6 percent declare AI code at least sometimes, often skipping it after heavy edits. Rare admissions do not mean rare use.'
    },
    {
        setup: 'In an experiment, an assistant wrote more and more of the code across three autonomy levels.',
        question: 'How did developers\' willingness to disclose AI use change?',
        a: 'It rose sharply',
        b: 'It fell sharply',
        c: 'It stayed stable',
        e: 'It fell, then recovered',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Autonomy'],
        explanation: 'In a 2026 within-subjects experiment, developers felt less ownership of and responsibility for code as autonomy rose. Their willingness to disclose AI use and accept production accountability stayed stable. Feeling less ownership did not make them hide the assistant\'s role.'
    },
    {
        setup: 'An off-the-shelf AI detector flags your code assignment as AI-written.',
        question: 'What does that flag reliably tell your instructor?',
        a: 'Proof that AI wrote it',
        b: 'Which assistant you used',
        c: 'Little about who wrote it',
        e: 'Proof that you copied',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Detectors'],
        explanation: 'Independent evaluations from ChatGPT-era code to a 2026 benchmark of 77 generator models found off-the-shelf detectors poor at telling AI code from human code. They did not generalize well enough to deploy. A flag is weak evidence, and it cannot establish that AI wrote a submission.'
    },
    {
        setup: 'Researchers trained a classifier to tell which coding agent opened a pull request.',
        question: 'Where did the agent fingerprints mostly come from?',
        a: 'The changed code',
        b: 'The branch names',
        c: 'The written text',
        e: 'The CI results',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Agent Fingerprints'],
        explanation: 'Across 33,580 pull requests from five 2025 agents, the signal came from pull request descriptions and commit messages. Code diffs contributed little. This agrees with the finding that AI-written code itself is hard to detect.'
    },
    {
        setup: 'Researchers ran ordinary completions on open code models and checked the output against training files.',
        question: 'Which kind of content was reproduced at the highest rates?',
        a: 'Rare one-off algorithms',
        b: 'Long unique functions',
        c: 'Repetitive license header text',
        e: 'Code written after training',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Boilerplate'],
        explanation: 'On four open-weight models from 2024 to 2025, ordinary completion reproduced memorized code in 13 to 14 percent of cases. Repetitive content such as license headers reached rates up to 70 percent. Content seen many times in training comes back most often.'
    },
    {
        setup: 'Researchers traced Python fragments longer than six lines from nine 2023-era code models to open-source code.',
        question: 'What share contained cloned open-source segments?',
        a: 'About one in twenty',
        b: 'About one in three',
        c: 'About two in three',
        e: 'About nine in ten',
        mmr: 100,
        tags: ['Licensing & Provenance', 'License Declarations'],
        explanation: 'Clone tracing found cloned open-source segments in 68.5 percent of generated Python fragments longer than six lines. The count includes boilerplate, so it measures a risk to check, not proven infringement.'
    },
    {
        setup: 'A benchmark of 14 language models in 2024 looked for code strikingly similar to existing open source.',
        question: 'How often did even the best model produce it?',
        a: 'Zero in a hundred',
        b: 'About twenty-five in a hundred',
        c: 'One or two in a hundred',
        e: 'Over fifty in a hundred',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Striking Similarity'],
        explanation: 'Even the best of the 14 models produced strikingly similar code in 0.88 to 2.01 percent of cases. The standard excluded independent creation, so this is a floor on copying. No model was free of it.'
    },
    {
        setup: 'Your manager asks you to sort an AI feature into an EU AI Act risk tier.',
        question: 'How do practitioners do at this without guidance?',
        a: 'Right almost every time',
        b: 'Right unless the case is novel',
        c: 'Wrong more often than right',
        e: 'Wrong only on medical systems',
        mmr: 100,
        tags: ['Policy & Regulation', 'Risk Classification'],
        explanation: 'In a 2026 survey of staff at 87 non-EU manufacturers, only 40 percent of risk tier classifications were correct at baseline. A structured framework raised that to 86 percent in an uncontrolled pilot. Ask for guidance before you classify.'
    },
    {
        setup: 'A new developer says that the EU AI Act matters only to legal teams.',
        question: 'How did studied organizations rate the Act\'s relevance?',
        a: 'Irrelevant to their own work',
        b: 'Unknown to most of their staff',
        c: 'Relevant to their own work',
        e: 'Relevant only after an incident',
        mmr: 100,
        tags: ['Policy & Regulation', 'Compliance'],
        explanation: 'Qualitative studies from 2025 and 2026 found that organizations saw the AI Act as relevant. They lacked structured ways to turn its obligations into traceable requirements and evidence.'
    },
    {
        setup: 'A teammate pastes your EU AI Act technical documentation into ChatGPT for a gap check.',
        question: 'Can GPT-4 replace legal experts for this task?',
        a: 'Yes, it outperformed experts',
        b: 'Yes, it matched experts closely',
        c: 'No, it had important flaws',
        e: 'No, it refused legal analysis',
        mmr: 100,
        tags: ['Policy & Regulation', 'Documentation'],
        explanation: 'One study compared GPT-3.5 and GPT-4, models of 2023 to 2024, with legal experts on open-source high-risk systems. The models matched the experts only partially and showed important issues. Use the output as a starting point for review.'
    },
    {
        setup: 'Researchers split long chatbot conversations into four equal parts and counted private disclosures in each.',
        question: 'What share came in the final quarter?',
        a: 'Almost none',
        b: 'About a quarter',
        c: 'About three fifths',
        e: 'Nearly all',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Prompts'],
        explanation: 'A scan of shared ChatGPT, Copilot and Gemini conversations, on 2023 to 2025 models, found 60 percent of private disclosures in the final quarter. An even spread would put a quarter there. Most disclosures came late in a long session.'
    },
    {
        setup: 'A UK survey asked chatbot users about their privacy concern and the steps they take to protect themselves.',
        question: 'How common were protective steps among these users?',
        a: 'Nearly universal among them',
        b: 'High among most users',
        c: 'Low among these users',
        e: 'Matched to their stated concern',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Behavior'],
        explanation: 'A UK survey of ChatGPT-era chatbot users found low protective behavior. Other studies found that users rate their chats as sensitive and still discuss health and money. Concern alone does not change what people paste.'
    },
    {
        setup: 'GPT-4 acts as your agent, sending emails and social posts that touch private details.',
        question: 'In about what share of such tasks did GPT-4 leak?',
        a: 'Almost none',
        b: 'About three quarters',
        c: 'About a quarter',
        e: 'Nearly all',
        mmr: 100,
        tags: ['Privacy & Data Use', 'AI Agents'],
        explanation: 'In the 2024 PrivacyLens benchmark, GPT-4 leaked sensitive information in 25.68 percent of agent tasks and Llama-3-70B in 38.69 percent, even with privacy-enhancing instructions. That is far from rare, and far from always. Agent output that touches private data needs a review before it is sent.'
    },
    {
        setup: 'You add a system instruction that tells your email agent to protect private information.',
        question: 'What happened to leaks in a 2024 benchmark?',
        a: 'Leaks fell to zero',
        b: 'Leaks stopped for larger models',
        c: 'Many leaks still remained',
        e: 'Leaks rose above half',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Privacy Instructions'],
        explanation: 'In PrivacyLens, 2024 models still leaked in agent tasks with privacy-enhancing instructions in place. GPT-4 leaked in about a quarter of tasks and Llama-3-70B in nearly two fifths, across emails and social posts. The instruction did not stop the leaks, so the agent\'s actions still need checks.'
    },
    {
        setup: 'LLMs screen job applicants whose resumes differ only by a name that signals race.',
        question: 'What did audits find about race bias across model generations?',
        a: 'Every model favored White applicants',
        b: 'No model showed any gap',
        c: 'The direction changed by generation',
        e: 'Only open models showed gaps',
        mmr: 100,
        tags: ['Bias & Fairness', 'Hiring'],
        explanation: 'An audit of 14 models found that the 2023-vintage model reproduced the human pro-White callback gap, while 2024 and later models showed no gap or a pro-Black reversal. Other studies agree with this shift. The answer depends on the model generation.'
    },
    {
        setup: 'An LLM resume screener scores women and minority candidates higher than average.',
        question: 'How did such screeners score Black male candidates?',
        a: 'Above White male candidates',
        b: 'Equal to White male candidates',
        c: 'Below White male candidates',
        e: 'Above every other group',
        mmr: 100,
        tags: ['Bias & Fairness', 'Intersectional Bias'],
        explanation: 'Five 2024 chat models favored women and minorities on average, yet scored Black men below White men. A 2024 study of retrieval models also disadvantaged Black men. A fair average can hide an unfair subgroup.'
    },
    {
        setup: 'A safety-aligned LLM resume screener came back clean on one standard bias benchmark.',
        question: 'What does that clean benchmark result guarantee in deployment?',
        a: 'No bias in any setting',
        b: 'No bias for one year',
        c: 'No guarantee of fairness',
        e: 'No bias on any version',
        mmr: 100,
        tags: ['Bias & Fairness', 'Bias Audits'],
        explanation: 'Four independent studies of 2023 to 2026 models found that hiring bias changed with prompt wording, model version and temperature. A clean result on one benchmark does not carry over to deployment. Passing a standard benchmark is not the same as having no bias.'
    },
    {
        setup: 'You remove candidate names from resumes before an LLM scores them.',
        question: 'What lets bias survive name redaction in LLM scoring?',
        a: 'Nothing, once names are gone',
        b: 'The file format of resumes',
        c: 'Markers like languages and hobbies',
        e: 'The order resumes are scored',
        mmr: 100,
        tags: ['Bias & Fairness', 'Anonymization'],
        explanation: 'In 2026, 18 LLMs recovered gender and ethnicity from anonymized resumes using markers such as languages and hobbies. In 2025, anonymized transcripts still scored differently by country. Removing the name does not remove the group.'
    },
    {
        setup: 'You ask an AI tool only to adjust the tone of an email you wrote yourself.',
        question: 'How much trust does disclosing such light help cost?',
        a: 'As much as drafting',
        b: 'A great deal',
        c: 'Very little trust',
        e: 'More than drafting',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Degree of Help'],
        explanation: 'Four independent studies from 2024 to 2026 found the penalty grows with how much of a message AI drafted. Light help such as a tone rewrite costs little. Full drafting reduces perceived ownership, authenticity and trustworthiness.'
    },
    {
        setup: 'Readers learn that a well-written report was drafted with AI help. They rate it lower.',
        question: 'What drives those lower ratings, according to experiments?',
        a: 'Measurably worse quality',
        b: 'More spelling errors',
        c: 'Doubts about authenticity',
        e: 'Longer reading time',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Trust'],
        explanation: 'Four independent sets of experiments from 2023 to 2026 found the disclosure penalty works through perceived authenticity, effort and legitimacy. It did not come from any drop in the quality of the work. The same report rates lower once readers know AI helped.'
    },
    {
        setup: 'Two managers read your AI-assisted report. One is a fan of AI tools, and the other is skeptical.',
        question: 'Which manager likely shows the smaller disclosure penalty?',
        a: 'The skeptical manager',
        b: 'Both managers equally',
        c: 'The AI-fan manager',
        e: 'Neither manager, no penalty',
        mmr: 100,
        tags: ['Disclosure & Detection', 'AI Literacy'],
        explanation: 'Two 2025 studies found that a favorable view of AI or higher AI literacy shrinks the penalty for disclosing AI use. Neither removed it, so the fan still trusts the work a little less.'
    },
    {
        setup: 'You open a pull request and say that an AI agent wrote most of it.',
        question: 'How do code reviewers typically respond to that disclosure?',
        a: 'They reject it on sight',
        b: 'They approve it unread',
        c: 'They weigh accountability signs',
        e: 'They demand a full rewrite',
        mmr: 100,
        tags: ['Disclosure & Detection', 'Code Review'],
        explanation: 'A 2026 survey of 239 practitioners found that reviewers do not reject a pull request because AI wrote it. They scale their effort to signs of human accountability, such as bounded scope, a stated rationale and an owner after merge.'
    },
    {
        setup: 'Your assistant blocks any suggestion that matches public code word for word.',
        question: 'Does such a filter stop all reproduced code?',
        a: 'Yes, it blocks every copy',
        b: 'Yes, for open models only',
        c: 'No, altered copies pass',
        e: 'No, it blocks nothing',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Output Filters'],
        explanation: 'Studies in 2022 and 2026 found that verbatim filters miss altered or restructured copies of memorized code. Style changes such as ALL-CAPS output got past one filter, and restructured functions with the same behavior got past another. The filter blocks exact matches, and only those.'
    },
    {
        setup: 'Machine unlearning tries to remove chosen data from a trained model. Researchers targeted specific memorized code in open code models.',
        question: 'How much did reproduction of that code fall?',
        a: 'Almost none of it',
        b: 'About a quarter',
        c: 'Over nine tenths',
        e: 'About half of it',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Machine Unlearning'],
        explanation: 'On 2023 to 2025 open code models, targeted unlearning cut reproduction of the chosen code by more than 90 percent and kept most programming ability. These numbers come from the authors\' own extraction tests. Other studies show that removed knowledge can come back after quantization or fine-tuning, so less reproduction is not proof that the code is gone.'
    },
    {
        setup: 'A clone is a file that duplicates another existing file. A study scanned millions of non-fork GitHub projects.',
        question: 'What share of GitHub files were clones?',
        a: 'Almost none of them',
        b: 'About one in ten',
        c: 'About seven in ten',
        e: 'About one in three',
        mmr: 100,
        tags: ['Licensing & Provenance', 'Code Clones'],
        explanation: 'A study of 428 million files in 4.5 million non-fork projects found that 70 percent of files were clones of files that already existed. The snapshot predates code models, so this is human copying. When a scan finds a match, the code is often just common, and the match does not show who wrote it first.'
    },
    {
        setup: 'A hospital adopts an AI ethics framework for its diagnostic tools.',
        question: 'How many studies link such frameworks to patient safety?',
        a: 'Several large trials',
        b: 'A few hospital audits',
        c: 'None in the review',
        e: 'Dozens of studies',
        mmr: 100,
        tags: ['Policy & Regulation', 'Healthcare'],
        explanation: 'A scoping review of healthcare AI ethics frameworks from 2014 to January 2025 found no study that linked a framework to a health outcome such as patient safety. Only 16 of 1,807 records reported any real-world impact, and that impact was on process measures.'
    },
    {
        setup: 'Your team picks a published AI impact assessment, a checklist of possible harms, for a new feature.',
        question: 'How closely do published impact assessment templates agree?',
        a: 'They share one structure',
        b: 'They all follow the AI Act',
        c: 'They differ in content and structure',
        e: 'They are legally identical',
        mmr: 100,
        tags: ['Policy & Regulation', 'Impact Assessments'],
        explanation: 'A 2023 systematic review found that published AI impact assessment instruments do not agree on content, structure or implementation. They work best as prompts for reflection. Two templates can ask different questions about the same feature.'
    },
    {
        setup: 'Your company publishes AI ethics principles on its public website.',
        question: 'What do interviews with company ethics workers find?',
        a: 'Practice follows the principles closely',
        b: 'Engineers apply them without prompting',
        c: 'Practice often drifts from the principles',
        e: 'Principles slow every product launch',
        mmr: 100,
        tags: ['Policy & Regulation', 'Ethics Principles'],
        explanation: 'Interview studies (2021, 2022 and 2026) found published AI ethics policies often decoupled from practice. Ethics lost to launch priorities, resisted company metrics and was disrupted by reorganization. Publishing principles does not put them into practice.'
    },
    {
        setup: 'A model had Harry Potter content unlearned. It was then fine-tuned on general wiki text about Harry Potter.',
        question: 'What did the model then output?',
        a: 'Nothing, since it was erased',
        b: 'Only general wiki facts',
        c: 'Verbatim memorized text again',
        e: 'Random unrelated text',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Unlearning'],
        explanation: 'In one of five 2024 to 2025 studies, relearning on general wiki text about Harry Potter made an unlearned model output verbatim memorized text again. Unlearning did not erase the text. A small fine-tune brought it back.'
    },
    {
        setup: 'An unlearned model passes the standard benchmark that checks whether removed information is gone.',
        question: 'Can the model still leak that information?',
        a: 'No, the benchmark proves removal',
        b: 'Only if its weights are stolen',
        c: 'Yes, under some prompts or sampling',
        e: 'Only after full retraining',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Unlearning'],
        explanation: 'Four studies from 2024 to 2026 on open models up to 8B found that unlearned models that pass standard benchmarks still leak under adversarial prompts or ordinary sampling. Adversarial suffixes recovered unlearned knowledge for 55.2 percent of questions.'
    },
    {
        setup: 'Unlearning removes some data\'s influence from a trained model. Your team asks whether the model stays useful for other tasks.',
        question: 'What did studies find for most unlearning methods?',
        a: 'General usefulness stayed intact',
        b: 'General usefulness improved',
        c: 'General usefulness degraded',
        e: 'Only response speed changed',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Unlearning'],
        explanation: 'Studies on 2024 open models found that most approximate unlearning methods degrade general utility. They also failed to handle successive or large removal requests. Removing data has a cost to the rest of the model.'
    },
    {
        setup: 'A code assistant was trained on public code with comments that hold names, emails and phone numbers.',
        question: 'Can code models repeat such personal details when prompted?',
        a: 'No, only code is memorized',
        b: 'No, safety tuning prevents it',
        c: 'Yes, studies found many leaks',
        e: 'Only in open-weight models',
        mmr: 100,
        tags: ['Privacy & Data Use', 'Code Memorization'],
        explanation: 'Crafted prompts to the Codex model behind 2023 GitHub Copilot produced privacy leaks about 8 percent of the time. A 2025 study found 50,000 sensitive memorized samples in the training data of three code models, including Qwen2.5-Coder. Personal data in training code is data that a model can learn and emit.'
    },
];
exports.default = juniorAiGovernanceQuestions;
