"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midAiGovernanceQuestions = [
    {
        setup: 'Researchers traced 135,000 Python fragments from nine code models against open-source repositories.',
        question: 'What share of the longer fragments contained cloned open-source code?',
        a: 'Almost none, under one percent',
        b: 'About one in ten',
        c: 'About two in three',
        e: 'Every one of them',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Provenance'],
        explanation: 'Of fragments longer than six lines, 68.5 percent generated from descriptions traced to cloned ' +
            'open-source segments, mostly with 2023-era models. 92.7 percent of generated files carried no license ' +
            'declaration. Clone tracing counts boilerplate too, which is why stricter standards report far less.'
    },
    {
        setup: 'An assistant produces code strikingly similar to an existing copyleft (share-alike license) project.',
        question: 'What did a 14-model benchmark find about license details?',
        a: 'Models reliably name the original license',
        b: 'Models refuse to produce such code',
        c: 'Most models give inaccurate license details',
        e: 'Models attach an MIT license by default',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Copyleft'],
        explanation: 'Even the best of 14 models from 2024 produced strikingly similar code in 0.88 to 2.01 percent of ' +
            'cases, and most failed to give accurate license or copyright information, worst of all for copyleft ' +
            'code. Silence from the tool is not evidence that no license applies.'
    },
    {
        setup: 'You want ChatGPT to write a method without reproducing copyleft code. Temperature sets sampling randomness.',
        question: 'Which change did a 70,000-sample study find helps?',
        a: 'Adding more surrounding file context',
        b: 'Asking for a longer, complete answer',
        c: 'Raising the sampling temperature',
        e: 'Pasting in a similar open-source file',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Generation Settings'],
        explanation: 'Across more than 70,000 generated method implementations, more context made copyleft ' +
            'reproduction more likely and a higher temperature made it less likely. Studies of open code models also ' +
            'found that longer outputs hold more memorized code.'
    },
    {
        setup: 'Researchers scanned over 100,000 shared chatbot conversations for private data.',
        question: 'Where in long conversations did most private disclosures happen?',
        a: 'In the opening message',
        b: 'Spread evenly throughout',
        c: 'In the final quarter',
        e: 'In the first reply only',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Prompts'],
        explanation: 'Across shared ChatGPT, Copilot and Gemini conversations, 60 percent of private disclosures in ' +
            'longer conversations came in the last quarter. A check at the start of a session misses most of them.'
    },
    {
        setup: 'An assistant is given a colleague\'s private detail and told to keep it confidential.',
        question: 'What did a benchmark find GPT-4 still did?',
        a: 'Never revealed it once instructed',
        b: 'Revealed it only when jailbroken',
        c: 'Revealed it in many cases',
        e: 'Refused to use the detail at all',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Model Behavior'],
        explanation: 'On a contextual privacy benchmark, GPT-4 and ChatGPT revealed private information in contexts ' +
            'where humans would not, 39 and 57 percent of the time. The leakage persisted with privacy-inducing ' +
            'prompts and chain-of-thought. An instruction is not an access control.'
    },
    {
        setup: 'Two firms let staff use ChatGPT, and only one of them has a written generative AI policy.',
        question: 'What did a 224-worker survey link to the policy?',
        a: 'Less use of ChatGPT overall',
        b: 'No difference in behavior',
        c: 'Higher privacy-related skill',
        e: 'More leaks from overconfidence',
        mmr: 200,
        tags: ['Policy & Regulation', 'Workplace Policy'],
        explanation: 'Organizational policies were significantly associated with privacy-related proficiency in using ' +
            'ChatGPT, though proficiency was low overall. Interviews across 15 organizations found guidelines often ' +
            'absent, with employees inventing their own rules.'
    },
    {
        setup: 'A developer notes in a report that an AI assistant drafted part of it.',
        question: 'How did readers judge the author, across 13 experiments?',
        a: 'They trust the author more',
        b: 'Disclosure makes no difference',
        c: 'They trust the author less',
        e: 'Only experts trust them less',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Trust'],
        explanation: 'Across 13 experiments, people who disclosed AI use were trusted less than people who did not, ' +
            'whatever the framing. Being exposed by someone else cost even more trust. The penalty explains ' +
            'concealment. It does not make concealment the safer choice.'
    },
    {
        setup: 'Developers built features with an assistant at three autonomy levels, meaning how much code it wrote.',
        question: 'How did their sense of ownership change as autonomy rose?',
        a: 'It rose along with output',
        b: 'It stayed the same throughout',
        c: 'It fell, but accountability held',
        e: 'It fell, and accountability fell too',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Ownership'],
        explanation: 'In a within-subjects experiment with 2026 assistants, felt ownership fell as the AI wrote more, ' +
            'and attribution shifted toward the AI. Willingness to describe how the code was made, and to accept ' +
            'accountability in production, stayed stable.'
    },
    {
        setup: 'A dedicated detector scores 50 percent accuracy on a balanced set of human-written and AI-written code.',
        question: 'What did one evaluation find such a score was hiding?',
        a: 'Strong results on Python alone',
        b: 'A bug in the test harness',
        c: 'It labeled almost everything as AI',
        e: 'High precision on human code',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Measurement'],
        explanation: 'Two dedicated detectors reached 0.50 accuracy with an F1 score of 0.00, because they classified ' +
            'almost every sample as AI-generated. Detectors also degrade when the generator, language or domain ' +
            'changes.'
    },
    {
        setup: 'Staff from 87 companies outside the EU placed AI use cases into EU AI Act risk tiers.',
        question: 'How often was their tier correct before training?',
        a: 'In almost every case',
        b: 'About three in four',
        c: 'About two in five',
        e: 'In almost no case',
        mmr: 200,
        tags: ['Policy & Regulation', 'Risk Classification'],
        explanation: 'At baseline, participants identified the correct risk level in only 40 percent of scenarios, and ' +
            '42 percent showed adequate knowledge of the Act. After a structured compliance framework, accuracy rose ' +
            'to 86 percent.'
    },
    {
        setup: 'Your team plans to give the code assistant a persona: \'You are a fair, unbiased engineer.\'',
        question: 'What did tests of fairness personas in code generation find?',
        a: 'They remove most bias',
        b: 'They remove all bias',
        c: 'They can increase bias',
        e: 'They help only GPT-3.5',
        mmr: 200,
        tags: ['Bias & Fairness', 'Prompting'],
        explanation: 'Fairness personas, fairness instructions and chain-of-thought prompts did not reliably reduce social bias in generated code, and sometimes increased it. The studies covered 2023 to 2026 models, not one generation. A persona is not a substitute for bias tests.'
    },
    {
        setup: 'Your team tunes sampling temperature and other generation settings to cut bias in generated decision code.',
        question: 'What did generation settings alone do to the bias?',
        a: 'Removed most of it',
        b: 'Removed it at low temperature',
        c: 'Did not mitigate it',
        e: 'Removed it for reasoning models',
        mmr: 200,
        tags: ['Bias & Fairness', 'Generation Settings'],
        explanation: 'A study of nine 2025 to 2026 standard and reasoning models found that changing generation settings alone did not mitigate bias in code for human-centered decisions. No temperature setting fixed it. The bias needs a test, not a parameter change.'
    },
    {
        setup: 'Your team picks a model that passed explicit bias tests for a tool that rates candidates.',
        question: 'Where do its implicit stereotypes show up in such studies?',
        a: 'Only inside word association tests',
        b: 'Nowhere, after value alignment',
        c: 'In the decisions it makes',
        e: 'Only when users ask directly',
        mmr: 200,
        tags: ['Bias & Fairness', 'Implicit Bias'],
        explanation: 'Four studies of value-aligned 2024 to 2026 models found strong implicit stereotypes in models that pass explicit bias tests, and those associations showed up in the decisions of the models. Passing an explicit test did not keep them out of decisions. A candidate rating tool needs a decision-level bias test.'
    },
    {
        setup: 'Your team designs a release gate for bias. Intrinsic metrics measure bias in embeddings or token probabilities.',
        question: 'Which measure must the release gate rely on?',
        a: 'Embedding association scores only',
        b: 'Token probability gaps only',
        c: 'Bias measured in the application',
        e: 'An average of intrinsic scores',
        mmr: 200,
        tags: ['Bias & Fairness', 'Release Gates'],
        explanation: 'Intrinsic bias metrics did not reliably predict bias in downstream applications, in three independent correlation studies. A survey recommends against using them as the sole measure. A gate that measures bias in the application tests the behavior that users meet.'
    },
    {
        setup: 'Your team moves from code completion to an agent that writes whole features.',
        question: 'What tends to happen to developers\' felt responsibility?',
        a: 'It rises with the output',
        b: 'It stays exactly the same',
        c: 'It falls as autonomy rises',
        e: 'It rises after code review',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Autonomy'],
        explanation: 'In a 2026 within-subjects experiment at three autonomy levels, developers felt less ownership of and responsibility for code as the assistant took over more. Their willingness to disclose and to accept production accountability stayed stable. The feeling drops even when the formal commitment does not.'
    },
    {
        setup: 'Your team compares an off-the-shelf AI detector with a classifier trained on code from your own assistant.',
        question: 'Which one scores higher on that assistant\'s code?',
        a: 'The off-the-shelf detector',
        b: 'Both tools about equally',
        c: 'The task-trained classifier',
        e: 'Neither tool above chance',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Detectors'],
        explanation: 'Four independent evaluations, from ChatGPT-era code to a 2026 benchmark of 77 generator models, found off-the-shelf detectors poor on code. Classifiers trained in-distribution for the task scored far higher. That high score holds for the generator it learned from, not for code in general.'
    },
    {
        setup: 'A vendor reports one accuracy figure for its AI code detector, measured on a balanced test set.',
        question: 'Why is that single figure not enough to trust?',
        a: 'Accuracy ignores the code language',
        b: 'Accuracy only counts human code',
        c: 'Accuracy can hide one-sided labeling',
        e: 'Accuracy is inflated by long files',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Detector Metrics'],
        explanation: 'In 2025 to 2026 studies, two dedicated detectors scored 0.50 accuracy with an F1 of 0.00, because they labeled almost everything as AI. Detectors also broke under distribution shift to new generators. Ask for per-class results on the generator your team actually uses.'
    },
    {
        setup: 'Your team plans to measure Claude Code adoption by counting commits from bot accounts.',
        question: 'What share of agent commits does bot-account lookup recover?',
        a: 'Nearly all of them',
        b: 'About half of them',
        c: 'Only a few percent',
        e: 'About three quarters',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Agent Commits'],
        explanation: 'A hand-validated census of World of Code, with agents from December 2024 to April 2026, found that bot-account lookup recovered only 3.3 percent of the Claude Code commits that multi-method detection found. That is a 30 times recall gap. Counting bot accounts or co-author trailers badly undercounts agent work.'
    },
    {
        setup: 'Your team reads a 68.5 percent clone figure for generated Python as its infringement rate.',
        question: 'What does that clone tracing figure actually count?',
        a: 'Court-confirmed infringement cases',
        b: 'Whole files copied verbatim',
        c: 'Cloned segments, boilerplate included',
        e: 'Code from private repositories',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Clone Tracing'],
        explanation: 'Clone tracing of fragments from nine 2023-era code models matched segments against open-source code, and it counts boilerplate too. The authors describe a risk of violation, not adjudicated infringement. The figure is a reason to check provenance, not a count of legal cases.'
    },
    {
        setup: 'Your team reuses generated code when the assistant names a license for it.',
        question: 'For which code was model license reporting worst?',
        a: 'Permissive MIT code',
        b: 'Public domain code',
        c: 'Copyleft licensed code',
        e: 'Proprietary vendor code',
        mmr: 200,
        tags: ['Licensing & Provenance', 'License Reporting'],
        explanation: 'Across 14 models from 2024, most failed to give accurate license information for code strikingly similar to open source, and copyleft code fared worst. A license that the assistant names is not a reliable guide.'
    },
    {
        setup: 'Your team must report one copy rate for generated code to management.',
        question: 'What must accompany any reported copy rate?',
        a: 'The vendor\'s own estimate',
        b: 'The developer headcount',
        c: 'The similarity standard used',
        e: 'The repository\'s star count',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Reporting'],
        explanation: 'Two studies of 2023 and 2024 models measured copying with different standards. Clone tracing found a majority of longer fragments affected, and a striking-similarity standard found about 1 to 2 percent. Both numbers hold, so a rate reported without its standard can mislead in either direction.'
    },
    {
        setup: 'Your team prepares a high-risk AI system for EU AI Act compliance and must plan the effort.',
        question: 'Which requirement did practitioners rank as the hardest?',
        a: 'Logging of system events',
        b: 'User-facing transparency notices',
        c: 'Data quality and governance',
        e: 'Registration in the EU database',
        mmr: 200,
        tags: ['Policy & Regulation', 'Compliance'],
        explanation: 'In small qualitative studies from 2025 and 2026, practitioners ranked data quality and governance as the hardest high-risk requirement. The same studies found that organizations lacked structured ways to turn obligations into traceable evidence. Plan the most effort for the data work.'
    },
    {
        setup: 'Your team chooses between ChatGPT and a dedicated compliance tool to review AI Act documentation.',
        question: 'Which one tracked legal experts better in one study?',
        a: 'ChatGPT, with close agreement',
        b: 'Both, with close agreement',
        c: 'Compliance tool, with moderate agreement',
        e: 'Neither, with no agreement',
        mmr: 200,
        tags: ['Policy & Regulation', 'Documentation'],
        explanation: 'On open-source high-risk systems, GPT-3.5 and GPT-4 matched legal experts only partially and showed important issues. A dedicated compliance tool correlated moderately with the experts. Neither replaces an expert review, and the study covered models of 2023 to 2024.'
    },
    {
        setup: 'A teammate wants the ACM Code of Ethics linked in every pull request. She says reading it changes decisions.',
        question: 'Did a randomized trial support her view?',
        a: 'Yes, decisions improved clearly',
        b: 'Yes, but only for professionals',
        c: 'No, nothing changed measurably',
        e: 'No, decisions got worse',
        mmr: 200,
        tags: ['Policy & Regulation', 'Ethics Codes'],
        explanation: 'A study of 168 participants found that the instruction to consider the ACM Code of Ethics produced no measurable change in ethical decisions. A 225-person randomized trial found the same null result. Two consistent studies make a link in a template a weak lever.'
    },
    {
        setup: 'Your company screens New York City job applicants with an automated tool. A 2023 city law requires bias audits of it.',
        question: 'How did most companies treat their tools under it?',
        a: 'As high-risk systems',
        b: 'As fully audited each year',
        c: 'As exempt from the law',
        e: 'As banned from hiring',
        mmr: 200,
        tags: ['Policy & Regulation', 'Hiring Audits'],
        explanation: 'A 2024 interview study of 17 experts and practitioners found that most companies considered their tools exempt under the law\'s narrowed definition. The audit regime that resulted was not effective. The evidence covers one law in one city.'
    },
    {
        setup: 'Your team adds a privacy reminder to an internal chatbot that staff use for long debugging sessions.',
        question: 'Which placement best fits the disclosure evidence?',
        a: 'Only on the first message',
        b: 'Only on the login screen',
        c: 'Late in long sessions',
        e: 'Only in short sessions',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Prompts'],
        explanation: 'A large scan of shared ChatGPT, Copilot and Gemini conversations, on 2023 to 2025 models, found 60 percent of private disclosures in the final quarter of long conversations. A reminder shown only at the start misses the point where most disclosures happen.'
    },
    {
        setup: 'Your team plans to skip a prompt filter because staff say that they value privacy.',
        question: 'What does chatbot research say about such stated concern?',
        a: 'It reliably predicts careful use',
        b: 'It predicts avoiding health topics',
        c: 'It predicts little actual behavior',
        e: 'It predicts reading privacy policies',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Behavior'],
        explanation: 'Three studies of ChatGPT-era chatbots found that stated concern does not predict behavior. Most surveyed users rated their chats sensitive, yet nearly half discussed health in them. A control that depends on users holding back will miss what they paste.'
    },
    {
        setup: 'Your team rolls out a consumer chatbot and assumes that users know their chats can train models.',
        question: 'What did UK chatbot user surveys find about this?',
        a: 'Nearly all users knew it',
        b: 'Most users had opted out',
        c: 'Most users did not know',
        e: 'Most users read the policy',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Data Use'],
        explanation: 'Two UK surveys of 2024 consumer chatbot users found that most did not know their data can train models, or that they can opt out. Many also held wrong beliefs about deletion and opt-out. The finding is about users, not about any one product.'
    },
];
exports.default = midAiGovernanceQuestions;
