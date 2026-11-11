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
];
exports.default = juniorAiGovernanceQuestions;
