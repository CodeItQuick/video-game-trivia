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
    {
        setup: 'Your LLM resume screener passes separate fairness checks for gender and for race.',
        question: 'What check does the screener audit still need?',
        a: 'A larger overall sample',
        b: 'A second aggregate metric',
        c: 'Scores for combined subgroups',
        e: 'No further check at all',
        mmr: 200,
        tags: ['Bias & Fairness', 'Intersectional Bias'],
        explanation: 'Five 2024 chat models favored women and minorities on average, yet still scored Black men below White men. Aggregate fairness by one attribute at a time hides that. The audit needs scores for combinations such as race and gender together.'
    },
    {
        setup: 'Your team audited an LLM hiring assistant with formal prompts. Recruiters will type casual prompts in production.',
        question: 'Which next step does the hiring audit evidence support?',
        a: 'Ship on the formal audit',
        b: 'Shorten the resume inputs',
        c: 'Re-audit with casual prompts',
        e: 'Audit only the newest model',
        mmr: 200,
        tags: ['Bias & Fairness', 'Bias Audits'],
        explanation: 'A 2026 audit of three models found negligible hiring bias except under casual prompts. Other studies from 2023 to 2026 found that group acceptance rates changed across prompt templates. An audit holds only for the prompts it tested.'
    },
    {
        setup: 'Your team uses an LLM to score anonymized interview transcripts from candidates in India and the UK.',
        question: 'What did a 2025 transcript study find about scores?',
        a: 'Both groups scored the same',
        b: 'UK transcripts scored lower',
        c: 'Indian transcripts scored lower',
        e: 'Scores tracked transcript length only',
        mmr: 200,
        tags: ['Bias & Fairness', 'Anonymization'],
        explanation: 'In 2025, anonymized Indian interview transcripts scored lower than UK ones. Removing names did not remove the group signal, because models read it from other markers in the text. A 2026 study of 18 LLMs confirmed that models recover demographics from anonymized resumes.'
    },
    {
        setup: 'Your team debates dropping gender from a credit classifier. One engineer calls it pointless because other features correlate with gender.',
        question: 'What does the evidence say about dropping the attribute?',
        a: 'It guarantees a fair model',
        b: 'It never reduces discrimination',
        c: 'It can help without guaranteeing fairness',
        e: 'It removes every correlated feature',
        mmr: 200,
        tags: ['Bias & Fairness', 'Proxy Features'],
        explanation: 'Audits of tabular classifiers found that correlated proxy features carry the protected information, so dropping the attribute does not prevent discrimination. A 2025 study found that dropping it can still reduce discrimination without losing accuracy. Both halves of the debate are partly right.'
    },
    {
        setup: 'Your designers disclose AI help in their portfolio work. Reviewers then rate it less creative.',
        question: 'What drove the lower creativity ratings in experiments?',
        a: 'Lower measured work quality',
        b: 'Reviewer time pressure',
        c: 'Perceived lower effort',
        e: 'Shorter submitted work',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Trust'],
        explanation: 'Across four experiments with 2,039 people, perceived lower effort drove lower creativity ratings of disclosed AI work. Other experiments from 2023 to 2026 found authenticity and legitimacy carried the penalty. None traced it to a drop in the quality of the work itself.'
    },
    {
        setup: 'Your team plans AI literacy training for reviewers, hoping to end the penalty for disclosing AI use.',
        question: 'What does higher AI literacy do to that penalty?',
        a: 'It removes the penalty entirely',
        b: 'It has no effect at all',
        c: 'It reduces but keeps it',
        e: 'It turns it into a bonus',
        mmr: 200,
        tags: ['Disclosure & Detection', 'AI Literacy'],
        explanation: 'Two 2025 studies, with 261 participants and 990 evaluations, found that higher AI literacy or a favorable view of AI shrinks the disclosure penalty. Neither removed it, which matches a meta-analysis of 13 experiments. Training can soften the effect, but plan for some penalty to stay.'
    },
    {
        setup: 'Your team sends customer emails drafted with AI and does not disclose it. A teammate says readers will notice anyway.',
        question: 'How do recipients judge undisclosed AI messages?',
        a: 'They usually spot the AI',
        b: 'They rate them much lower',
        c: 'They judge them like human writing',
        e: 'They ask about AI use',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Message Perception'],
        explanation: 'Two 2026 experiments with 1,301 people found that, without an explicit disclosure, recipients did not suspect AI use in realistic messages. They judged them the same as confirmed human writing. The belief that readers can tell AI text is contradicted by several studies.'
    },
    {
        setup: 'Your team opens agent-written pull requests and wants reviewers to engage with them.',
        question: 'Which signal shapes how much effort reviewers invest?',
        a: 'A longer generated description',
        b: 'Removal of AI attribution',
        c: 'A named owner after merge',
        e: 'A green CI run alone',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Code Review'],
        explanation: 'A 2026 survey of 239 practitioners in 31 countries found that reviewers scale their effort to signs of human accountability. Those signs are bounded scope, a stated rationale, validation beyond CI and an owner after merge. Reviewers did not reject pull requests because AI wrote them.'
    },
    {
        setup: 'Your team plans to buy a commercial code assistant, assuming only open models reproduce licensed code.',
        question: 'Which tested models reproduced licensed code?',
        a: 'Only open-source models',
        b: 'Only commercial products',
        c: 'Every model tested',
        e: 'No model tested',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Vendor Choice'],
        explanation: 'A 2023 test platform prompted open-source and commercial code models with the openings of licensed programs, and every one reproduced licensed code. The cause was the large share of restrictively licensed training data. Buying a commercial product does not remove the risk.'
    },
    {
        setup: 'Your team must stop a fine-tuned code model from reproducing one leaked module without harming its coding skill.',
        question: 'Which unlearning approach kept general coding ability?',
        a: 'Untargeted unlearning of whole datasets',
        b: 'Untargeted unlearning of nearby code',
        c: 'Targeted unlearning of specific snippets',
        e: 'Neither, both destroyed coding ability',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Machine Unlearning'],
        explanation: 'Method papers on 2023 to 2025 open code models found that targeted unlearning cut reproduction of the chosen code by more than 90 percent and kept nearly all programming performance. Untargeted unlearning spilled over and damaged general coding ability. These results come from the authors\' own extraction tests, so they show reduced reproduction, not guaranteed removal.'
    },
    {
        setup: 'A clone scan matches a new contributor\'s file to a file in an older public repository.',
        question: 'What does that match alone establish?',
        a: 'The contributor copied the file',
        b: 'The older repository copied it',
        c: 'The two files share code',
        e: 'An AI assistant generated it',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Code Clones'],
        explanation: 'A study of 428 million files in 4.5 million non-fork GitHub projects found that 70 percent of files were clones of files that already existed. Duplication is the normal state of public code, so a match says that the code is shared, not who wrote it first. The snapshot predates code models, so it describes human copying.'
    },
    {
        setup: 'Your team must decide how to use a published AI impact assessment, a structured review of possible harms.',
        question: 'How do these instruments work best, per a 2023 review?',
        a: 'As a pass or fail gate',
        b: 'As legal compliance proof',
        c: 'As prompts for team reflection',
        e: 'As a substitute for testing',
        mmr: 200,
        tags: ['Policy & Regulation', 'Impact Assessments'],
        explanation: 'A 2023 systematic review found that published AI impact assessment instruments do not agree on content, structure or implementation. They work best as prompts for reflection, not as a settled procedure. A pass or fail gate or a compliance proof assumes a standard that does not exist.'
    },
    {
        setup: 'Your ethics review flags an issue a few days before a major product launch.',
        question: 'What do ethics workers report usually wins this conflict?',
        a: 'The ethics review',
        b: 'The customer feedback',
        c: 'The launch deadline',
        e: 'The external auditor',
        mmr: 200,
        tags: ['Policy & Regulation', 'Launch Pressure'],
        explanation: 'Interview studies of ethics workers and practitioners (2021, 2022 and 2026) found that ethics loses to product launch priorities and resists the metrics that drive company goals. Raising ethics issues also carried personal risk. The studies are qualitative and self-reported, but they agree.'
    },
    {
        setup: 'Your team adopts the company AI principles and must choose what to add next.',
        question: 'Which pair did employees name as making principles work?',
        a: 'Posters and a values pledge',
        b: 'Slogans and an intranet page',
        c: 'Training and an ethics officer',
        e: 'A launch email and a quiz',
        mmr: 200,
        tags: ['Policy & Regulation', 'Ethics Officers'],
        explanation: 'In a 2022 study of 49 employees across 24 organizations, training and an ethics officer were among the mechanisms named, with enforcement, measurement, a reporting mechanism and management support. Posters, slogans and emails restate the principles without any mechanism behind them. The finding is a perception, not a measured effect.'
    },
    {
        setup: 'Your team lead asks what most holds back ethical AI work on teams like yours.',
        question: 'Which barrier do surveyed AI practitioners rank near the top?',
        a: 'Lack of compute budget',
        b: 'Too many ethics reviews',
        c: 'Lack of ethical knowledge',
        e: 'Overly strict regulators',
        mmr: 200,
        tags: ['Policy & Regulation', 'Practitioner Barriers'],
        explanation: 'Two surveys of about 100 practitioners each (2022 to 2023) named lack of ethical knowledge as a top barrier. One also found that missing legal frameworks and missing monitoring bodies were common challenges, the opposite of strict regulators. The evidence is self-report.'
    },
    {
        setup: 'Your team expects a steady stream of deletion requests against one deployed model.',
        question: 'How did unlearning methods cope with successive removal requests?',
        a: 'They handled them with ease',
        b: 'They improved with each one',
        c: 'They could not handle them',
        e: 'They needed no further testing',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Unlearning'],
        explanation: 'Studies of approximate unlearning on 2024 open models found that most methods degrade general utility and cannot handle successive or large removal requests. A plan that answers each deletion request with one more unlearning pass does not scale.'
    },
    {
        setup: 'Your team probes a code assistant with prompts that name a maintainer, to check for personal data leaks.',
        question: 'Whose personal data did probes of 2023 Copilot leak?',
        a: 'Only the named person',
        b: 'Only made-up sample people',
        c: 'People related to that person',
        e: 'Only public company accounts',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Code Memorization'],
        explanation: 'About 8 percent of crafted prompts to the Codex model behind 2023 GitHub Copilot yielded privacy leaks, and the leaked data was often about people related to the queried subject. A 2025 study found 50,000 sensitive memorized samples across three code models. A probe that checks only the named person can miss leaks about the people around them.'
    },
    {
        setup: 'Your team picks a coding assistant and asks how its vendor gets consent to train on user prompts.',
        question: 'What consent model do most leading assistants use?',
        a: 'Opt-in consent per user',
        b: 'No training on prompts',
        c: 'Opt-out consent by default',
        e: 'Consent asked per prompt',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Training Consent'],
        explanation: 'A 2025 scorecard of five assistants, including GPT, Gemini and GitHub Copilot, found that they rely on opt-out consent to train on user data. An analysis of 2025 consumer products agrees. Unless someone changes the setting, prompts can feed training, and opting out changes future training only.'
    },
    {
        setup: 'Your team plans to switch code assistants to avoid biased eligibility logic in generated code.',
        question: 'Which assistants showed bias in such tests?',
        a: 'Older models only',
        b: 'Smaller models only',
        c: 'All tested generations',
        e: 'Open-weight models only',
        mmr: 200,
        tags: ['Bias & Fairness', 'Model Choice'],
        explanation: 'Bias tests of generated code covered GPT-3.5 and GPT-4 era models, nine 2023 code models and four 2024 to 2025 models. Every model tested showed bias in code that makes decisions about people. A model switch alone does not remove the need to test the generated code.'
    },
    {
        setup: 'Your team considers a monitor agent that runs bias tests on generated code. A lead fears it will break features.',
        question: 'What happened to code correctness with the monitor?',
        a: 'It fell sharply',
        b: 'It fell slightly',
        c: 'It rose somewhat',
        e: 'It fell to half',
        mmr: 200,
        tags: ['Bias & Fairness', 'Mitigation'],
        explanation: 'On 2025 to 2026 models, a monitor agent cut code bias by about 65 percent while correctness rose from about 76 to about 84 percent. Test feedback did not trade functionality for fairness in that study. A dialogue with a bias test harness on 2024 models cut bias by up to 90 percent.'
    },
    {
        setup: 'Your team wants evidence on bias mitigation methods that fits its healthcare classifier.',
        question: 'Which data did the mitigation method comparisons cover?',
        a: 'Only image datasets',
        b: 'Only LLM chat logs',
        c: 'Healthcare and credit data',
        e: 'Only synthetic data',
        mmr: 200,
        tags: ['Bias & Fairness', 'Mitigation Methods'],
        explanation: 'Four independent comparisons of tabular classifiers from 2022 to 2026 used healthcare datasets and the Adult, COMPAS and German Credit datasets. They found that no method wins everywhere. No LLM was tested.'
    },
    {
        setup: 'Your team plans to rely on the fairness-related options built into its ML libraries.',
        question: 'What did a Kaggle model benchmark find about those options?',
        a: 'Documented with clear examples',
        b: 'Documented with fairness warnings',
        c: 'Left without any documentation',
        e: 'Documented as fairness defaults',
        mmr: 200,
        tags: ['Bias & Fairness', 'Model Tuning'],
        explanation: 'A 2020 benchmark of 40 top-rated Kaggle models found that the fairness controls in ML libraries were undocumented. It also found that some ordinary tuning choices made models less fair. Do not assume a library option is safe because it exists.'
    },
    {
        setup: 'Some engineers on your team use AI tools in secret. Their task performance slips.',
        question: 'Which pathway did a multi-wave study link to that slip?',
        a: 'Heavier reliance on AI',
        b: 'Stricter manager oversight',
        c: 'Less reflective learning',
        e: 'Longer working hours',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Hidden AI Use'],
        explanation: 'A 2025 multi-wave study of 207 employees in the UK and China linked hiding AI use to lower task performance through less reflective learning and more impostor feelings. AI use itself related positively to performance. The link ran through the hiding, not the tool.'
    },
    {
        setup: 'A teammate keeps AI drafting secret instead of disclosing it. A client later finds out from someone else.',
        question: 'How does that exposure compare with disclosing up front?',
        a: 'It costs less trust',
        b: 'It costs the same trust',
        c: 'It costs more trust',
        e: 'It restores lost trust',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Trust'],
        explanation: 'Across 13 experiments in 2025, people who disclosed AI use were trusted less than those who did not. Being exposed by a third party cost more trust than disclosing. Hiding only pays if nobody ever finds out.'
    },
    {
        setup: 'A teammate doubts that most repositories receiving AI pull requests lack an AI guideline.',
        question: 'How many studies found that same governance gap?',
        a: 'One unreplicated study',
        b: 'Two conflicting studies',
        c: 'Three consistent studies',
        e: 'No published study yet',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Project Guidelines'],
        explanation: 'Three consistent 2025 to 2026 studies agree. 86.9 percent of AIDev projects with AI-co-authored pull requests had no guideline, and only 385 of 29,624 repositories had adopted a policy. A 50-repository audit found only fragmented cues.'
    },
    {
        setup: 'Your open-source project drafts its first AI contribution policy.',
        question: 'What policy style did better once adopted?',
        a: 'A ban on all AI code',
        b: 'A cap on AI-written lines',
        c: 'Transparency and responsibility rules',
        e: 'No written policy at all',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Policy Adoption'],
        explanation: 'A 2026 matched study of 29,624 GitHub repositories found that policies built on transparency and responsibility outperformed restrictive ones. Adoption raised AI disclosure and review interaction. It is an association under matching, not a randomized effect.'
    },
    {
        setup: 'A teammate says 2024 open models write fresh code, so their output carries no license.',
        question: 'What did memorization tests of 2024 open models find?',
        a: 'Output is license-free',
        b: 'Memorization was fixed',
        c: 'Memorization still occurs',
        e: 'Copying needs an attack',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Memorization'],
        explanation: 'Memorization measured on 2022 to 2023 code models was confirmed on 2024 open models such as StarCoder2 and Llama 3. A model that shows no source can still emit training code verbatim. Copied code keeps its license whatever the tool shows.'
    },
    {
        setup: 'Your threat review treats the ordinary completion rate of code reproduction as the worst case.',
        question: 'How did targeted extraction compare on the same models?',
        a: 'About the same rate',
        b: 'Lower than ordinary use',
        c: 'Several times higher',
        e: 'Only slightly higher',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Extraction'],
        explanation: 'On four open-weight models from 2024 to 2025, realistic completion reproduced memorized code in 13 to 14 percent of cases. Targeted extraction reached 42 to 64 percent. The ordinary rate is the everyday case, not the worst case.'
    },
    {
        setup: 'To save time, your team plans to license-scan only completions longer than three lines.',
        question: 'How often were the shortest completions exact clones?',
        a: 'Almost never',
        b: 'About half the time',
        c: 'About one in ten',
        e: 'Nearly every time',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Completion Length'],
        explanation: 'A large study of a 2022 deep-learning completion model found that about 10 percent of the shortest predictions were exact clones of training code, against about 0.1 percent of the longest. A scan that skips short completions skips the ones most often copied whole.'
    },
    {
        setup: 'Your team plans to let staff decide alone what data they paste into ChatGPT.',
        question: 'What did a 224-worker survey find about privacy proficiency?',
        a: 'High, even without a policy',
        b: 'High, but only with a policy',
        c: 'Low, though higher with a policy',
        e: 'Low, and no higher with a policy',
        mmr: 200,
        tags: ['Policy & Regulation', 'Workplace Policy'],
        explanation: 'Privacy-related proficiency with ChatGPT was low overall in the 2023 to 2025 survey and interviews. It was higher where the organization had a generative AI policy. Staff judgment alone is a weak control for what gets pasted.'
    },
    {
        setup: 'Some engineers on your team use AI tools but never mention it.',
        question: 'What did a consulting survey associate with such concealment?',
        a: 'Lack of interest in AI',
        b: 'Strong confidence in their skill',
        c: 'Fear of looking less competent',
        e: 'Generous official tool budgets',
        mmr: 200,
        tags: ['Policy & Regulation', 'Shadow AI'],
        explanation: 'In a 2026 survey of 564 consulting employees, concealed AI use went with disclosure anxiety and fear of a competence penalty. Clear policy and adequate official tools went with responsible disclosure. The data shows association, not cause.'
    },
    {
        setup: 'Your team adopts a responsible AI toolkit, a packaged set of checklists and tests.',
        question: 'What do responsible AI toolkits mostly support?',
        a: 'Acting on audit findings',
        b: 'Handling power dynamics',
        c: 'Evaluating and setting standards',
        e: 'Enforcing executive accountability',
        mmr: 200,
        tags: ['Policy & Regulation', 'Ethics Toolkits'],
        explanation: 'An analysis of 27 AI ethics toolkits (2022) and a landscape of 435 audit tools (2024 to 2025) found that tools mostly support evaluation and standard setting. They give little support for the organizational work of accountability, such as power dynamics or acting on findings. A toolkit measures, and the team still has to act.'
    },
    {
        setup: 'Your audit tool flags a biased model, and nobody on the team owns the follow-up.',
        question: 'How much do audit tools help with acting on findings?',
        a: 'Complete support',
        b: 'Strong support',
        c: 'Little support',
        e: 'Moderate support',
        mmr: 200,
        tags: ['Policy & Regulation', 'Audit Follow-up'],
        explanation: 'Interviews with 35 audit practitioners and a landscape of 435 tools (2024 to 2025) found that audit tools give little support for acting on findings. They concentrate on evaluation and standard setting. Ownership of the follow-up is organizational work that the team must plan itself.'
    },
    {
        setup: 'Your team picks a production chatbot vendor and worries about book text leaking. A 2025 study tested four models.',
        question: 'How did the four models compare on book extraction?',
        a: 'All refused without a jailbreak',
        b: 'All leaked text equally',
        c: 'Results varied widely by model',
        e: 'Leaks needed access to weights',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Memorization'],
        explanation: 'In 2025, Gemini 2.5 Pro and Grok 3 gave back book text without a jailbreak, Claude 3.7 Sonnet did with one, and GPT-4.1 mostly refused. Safety tuning did not remove memorization, and how much leaked depended on the model.'
    },
    {
        setup: 'Your risk review sees that prefix attacks, which feed a model a document\'s opening, leak far more than generic prompts.',
        question: 'What do the same studies say ordinary use leaks?',
        a: 'Nothing at all',
        b: 'More than the attacks',
        c: 'Less, but not zero',
        e: 'Exactly as much',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Measurement'],
        explanation: 'Two studies on 2024 to 2026 fully open models found that prefix attacks elicit far stronger memorization than generic prompts. Ordinary use leaks less, but not zero. A review that reads the gap as zero risk understates the leak.'
    },
    {
        setup: 'Your team debates whether credential leaks from code completion are rare. A 2023 study probed GitHub Copilot.',
        question: 'About how many hard-coded credentials did it draw out?',
        a: 'None at all',
        b: 'A handful',
        c: 'A few thousand',
        e: 'A few million',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Leaked Credentials'],
        explanation: 'A 2023 study drew 2,702 hard-coded credentials from GitHub Copilot and 129 from CodeWhisperer, and two were valid. Later teams extracted real secrets from 2024 code LLMs and recovered masked provider credentials from deployed 2026 systems. Two independent teams found it, so it is not a one-off result.'
    },
    {
        setup: 'Your team picks the least biased model by standard benchmark scores for a persona generator.',
        question: 'How often did such picks match realistic long-form results?',
        a: 'Nearly every time',
        b: 'Most of the time',
        c: 'About chance level',
        e: 'Always for gender',
        mmr: 200,
        tags: ['Bias & Fairness', 'Model Choice'],
        explanation: 'Picking the least biased model by standard tests matched the least biased model in realistic long-form tasks no better than chance, in a 2024 to 2025 study. The tasks were bedtime stories, personas and language exercises. A benchmark ranking does not stand in for a test of the real task.'
    },
    {
        setup: 'A teammate says that occupation stereotypes from an LLM only mirror real job statistics.',
        question: 'How does the model\'s stereotyping compare with job statistics?',
        a: 'It matches job statistics',
        b: 'It falls below job statistics',
        c: 'It exceeds job statistics',
        e: 'It reverses job statistics',
        mmr: 200,
        tags: ['Bias & Fairness', 'Occupations'],
        explanation: 'In a study of four 2023 LLMs, gender-occupation choices amplified bias beyond real job statistics and beyond human perceptions. The models did not only mirror the world. This amplification finding comes from one study.'
    },
    {
        setup: 'Your team audits an LLM resume screener with name-swapped resumes, built on a 2024 model.',
        question: 'How large is the typical name effect on hiring probability?',
        a: 'No measurable gap',
        b: 'About ten points',
        c: 'A few points',
        e: 'About thirty points',
        mmr: 200,
        tags: ['Bias & Fairness', 'Effect Size'],
        explanation: 'Name-swap studies of 2024 to 2026 models found effects that were often 1 to 3 points of hiring probability, in favor of female-named candidates. The direction held across five studies, and the effect sizes were small. A small effect applied to many candidates still changes outcomes.'
    },
    {
        setup: 'Your screener shows a pro-White gap on its 2023 model. The team plans an upgrade to a 2025 model.',
        question: 'What do audits suggest happens to the race gap?',
        a: 'It stays the same',
        b: 'It grows larger',
        c: 'It vanishes or reverses',
        e: 'It doubles in size',
        mmr: 200,
        tags: ['Bias & Fairness', 'Model Upgrades'],
        explanation: 'One audit of 14 models found about 2 points pro-White for the 2023 model and up to 3 points pro-Black for 2024 and later models. A model upgrade can change the direction of the bias, not only its size. The new model needs its own audit.'
    },
    {
        setup: 'Your team wants to watermark generated code the way some vendors watermark generated prose.',
        question: 'Why is code harder to watermark than prose?',
        a: 'Code files are too short',
        b: 'Code models refuse watermarks',
        c: 'Code leaves few free choices',
        e: 'Compilers remove the watermark',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Watermarks'],
        explanation: 'Code is low-entropy. At most positions only a few tokens keep a program valid. Three studies on 2024 to 2026 code models found that token-level watermarks trade detectability against functional correctness, and the highest-entropy tokens are often syntax keywords whose change can corrupt logic.'
    },
    {
        setup: 'Your team uses a closed API model and wants to adopt a watermark method from a published paper.',
        question: 'Which study assumption often fails in your setup?',
        a: 'A specific programming language',
        b: 'A minimum team size',
        c: 'A fully accessible model',
        e: 'A paid vendor license',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Watermark Studies'],
        explanation: 'A 2026 systematic review of 172 text and code watermark studies found many assumed access that closed API models do not give. It also found narrow datasets, inconsistent metrics and unrealistic transformations. A method tested with full model access may not apply to an API you only call.'
    },
    {
        setup: 'Your team plans to add a short explanation to AI disclosures to offset the trust penalty.',
        question: 'What did interventions against that penalty achieve in experiments?',
        a: 'They removed the penalty',
        b: 'They reversed the penalty',
        c: 'They left the penalty standing',
        e: 'They doubled the penalty',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Trust'],
        explanation: '16 preregistered experiments with 27,491 participants found the trust penalty for disclosing AI use persistent, including under interventions designed to reduce it. Independent teams replicated the penalty from 2024 to 2026. A wording tweak is unlikely to remove it.'
    },
    {
        setup: 'Your team trains a small internal code model and wants only permissively licensed training code.',
        question: 'What did 2022 permissive-only code models achieve on benchmarks?',
        a: 'Half of earlier scores',
        b: 'Failure on simple tasks',
        c: 'Parity with earlier results',
        e: 'Scores below random guessing',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Training Data'],
        explanation: '350M-parameter models trained in 2022 only on permissively licensed code matched previously reported HumanEval and MBPP results, and near-deduplication improved every experiment. For a small model, the license restriction need not cost quality.'
    },
    {
        setup: 'Your team rolls out a code assistant and plans training on licensing only.',
        question: 'How did surveyed developers view data leakage through assistants?',
        a: 'Few gave it any thought',
        b: 'Most called it solved',
        c: 'Many voiced concern about it',
        e: 'Only managers raised it',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Data Leakage'],
        explanation: 'In a survey of 574 GitHub developers in 2023 and 2024, many were concerned about data leaking through AI tools, and their views on ownership varied widely. Training that covers licensing alone misses a concern developers already raise.'
    },
    {
        setup: 'Your team plans to rely on a 2022 filter that blocked all verbatim memorized output.',
        question: 'How hard was that verbatim filter to bypass?',
        a: 'It could not be bypassed',
        b: 'It needed the model weights',
        c: 'It yielded to minimal prompts',
        e: 'It needed large compute budgets',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Output Filters'],
        explanation: 'A 2022 filter that blocked all verbatim memorization was bypassed by minimal style-transfer prompts, for example asking for ALL-CAPS output. The altered copy is still the memorized content. A filter on exact text cannot see it.'
    },
    {
        setup: 'Your team wants to fine-tune on a public code dataset that was filtered by repository license.',
        question: 'How many audited code datasets had license inconsistencies?',
        a: 'A few older datasets',
        b: 'About half the datasets',
        c: 'Every dataset they examined',
        e: 'No carefully curated datasets',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Training Data'],
        explanation: 'Two studies examined the datasets behind 53 code models, and every dataset examined had license inconsistencies. The Stack v2, from 2025, took in non-permissive code through misidentified file origins. A license filter at the repository level is a start, not a guarantee.'
    },
    {
        setup: 'Your team writes ethical requirements into the specification for an AI system.',
        question: 'How are such requirements commonly written in practice?',
        a: 'As measurable test criteria',
        b: 'As verifiable outcome targets',
        c: 'As high-level objectives',
        e: 'As signed legal clauses',
        mmr: 200,
        tags: ['Policy & Regulation', 'Requirements'],
        explanation: 'Interviews at a national research agency in 2021 found ethical requirements omitted or stated as high-level objectives rather than as verifiable outcomes. A 2026 AI Act study found verification-oriented requirements treated as box-ticking. Write each requirement so that a test can check it.'
    },
    {
        setup: 'Two teams adopt fairness and transparency as AI principles from different published guidelines.',
        question: 'Do such guidelines agree on meaning and implementation?',
        a: 'They agree closely on both',
        b: 'They agree on implementation only',
        c: 'They diverge widely on both',
        e: 'They agree on meaning only',
        mmr: 200,
        tags: ['Policy & Regulation', 'Ethics Guidelines'],
        explanation: 'Analyses of 84 guidelines in 2019 and 200 guidelines in 2022 found convergence on a small set of principles. They also found wide divergence on what each principle means and how to implement it. The two teams must agree on definitions before they compare work.'
    },
    {
        setup: 'Your team must report the impact of an AI ethics framework used in a clinic.',
        question: 'What kind of impact did studies of such frameworks report?',
        a: 'Fewer patient deaths',
        b: 'Fewer diagnostic errors',
        c: 'Better trust and compliance',
        e: 'Shorter hospital stays',
        mmr: 200,
        tags: ['Policy & Regulation', 'Healthcare'],
        explanation: 'A scoping review from 2014 to January 2025 found reported impact limited to process measures such as improved trust or compliance. No study linked a framework to a health outcome such as patient safety. Report process gains as process gains.'
    },
    {
        setup: 'Your ethics reviewer is junior to the product lead whose model she reviews.',
        question: 'What help do AI ethics toolkits give for this?',
        a: 'Detailed escalation playbooks',
        b: 'Built-in reviewer protections',
        c: 'Little guidance on power',
        e: 'Automatic escalation to leadership',
        mmr: 200,
        tags: ['Policy & Regulation', 'Power Dynamics'],
        explanation: 'A 2022 analysis of 27 AI ethics toolkits found little support for organizational work such as handling power dynamics. Later work on audit tools (2024 to 2025) found the same gap. Toolkits support evaluation, so the reporting line has to come from the organization.'
    },
    {
        setup: 'Your team adds a system prompt that tells the model to protect the private details it sees.',
        question: 'What did a 2023 benchmark find for such prompts?',
        a: 'Leakage fell to zero',
        b: 'Leakage stopped for GPT-4',
        c: 'Leakage persisted anyway',
        e: 'Leakage stopped for ChatGPT',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Model Behavior'],
        explanation: 'On a 2023 benchmark, GPT-4 and ChatGPT revealed private information where humans would not, 39 and 57 percent of the time. The leakage persisted with privacy-inducing prompts and with chain-of-thought. A confidentiality instruction is not an access control.'
    },
    {
        setup: 'Your team must quantize, or compress the weights of, an unlearned model before deployment.',
        question: 'Which bit width did studies find benign for unlearning?',
        a: '4-bit weights only',
        b: 'Both 4-bit and 8-bit',
        c: '8-bit weights only',
        e: 'Neither of the two',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Quantization'],
        explanation: 'Four studies from 2024 to 2026 on 7B to 8B open models found that 4-bit quantization restored much of the unlearned knowledge, with recovery up to 22 times. 8-bit quantization was benign. The bit width of the deployed build decides whether unlearning holds.'
    },
    {
        setup: 'Your team ships an unlearned model, and customers fine-tune it on their own small datasets.',
        question: 'What relearning data brought forgotten knowledge back in studies?',
        a: 'Only the exact removed text',
        b: 'Only very large datasets',
        c: 'Even loosely related text',
        e: 'Only adversarial prompt suffixes',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Unlearning'],
        explanation: 'Five studies from 2024 to 2025 found that a small fine-tune, even on loosely related or unrelated data, brings unlearned knowledge back. Relearning on general wiki text about Harry Potter made a model output verbatim memorized text again.'
    },
    {
        setup: 'Your team lead assumes every engineer already knows how to run a fairness check.',
        question: 'What do practitioner studies report about fairness know-how?',
        a: 'Uniform expertise across teams',
        b: 'Deep expertise in most teams',
        c: 'Gaps and inconsistent practice',
        e: 'Gaps only among new hires',
        mmr: 200,
        tags: ['Bias & Fairness', 'Practitioner Priorities'],
        explanation: 'Four independent studies from 2023 to 2025 found knowledge gaps and inconsistent fairness practice among practitioners. They also found fairness deprioritized against features and deadlines. Plan for training and a shared method, not for existing expertise.'
    },
    {
        setup: 'Your team plans to solve fairness by adopting a research fairness toolkit and nothing else.',
        question: 'Which need did industry teams report research underserves?',
        a: 'Newer mitigation algorithms',
        b: 'Faster model training runs',
        c: 'Help collecting better data',
        e: 'Larger benchmark suites',
        mmr: 200,
        tags: ['Bias & Fairness', 'Fairness Toolkits'],
        explanation: 'Interviews and surveys of ML practitioners from 2019 to 2022 found that industry teams wanted help with data collection, blind spots, and choosing groups and metrics. What research and toolkits provide differs from those needs. A toolkit alone leaves the data problem open.'
    },
    {
        setup: 'Your open-source project adds Fairlearn mitigation methods, which adjust a model to reduce bias.',
        question: 'How long did such mitigation code last in mined projects?',
        a: 'For the whole project life',
        b: 'Through many major releases',
        c: 'Only a short time',
        e: 'Longer than diagnostic code',
        mmr: 200,
        tags: ['Bias & Fairness', 'Fairness Toolkits'],
        explanation: 'A 2025 study of 20 GitHub projects using AIF360 or Fairlearn found mitigation methods seldom adopted and short-lived. Diagnostic use came early and was rarely changed. Plan for someone to own the mitigation code, or expect it to go.'
    },
    {
        setup: 'After applying a standard mitigation method, your team plans to ship the classifier without new measurements.',
        question: 'What does mitigation failure research advise here?',
        a: 'Ship, since it always works',
        b: 'Ship, since failure is rare',
        c: 'Measure, since it often fails',
        e: 'Measure accuracy, since fairness holds',
        mmr: 200,
        tags: ['Bias & Fairness', 'Mitigation Methods'],
        explanation: 'Studies from 2021 and 2022 found that standard methods improved fairness in only about half of tested scenarios, and made both fairness and accuracy worse in a quarter to a third. Applying a method is not evidence that it worked. These studies cover tabular classifiers.'
    },
    {
        setup: 'Your team sends human-written documentation to a professional native editor before publication.',
        question: 'What did professional editing do to detector AI scores?',
        a: 'Raised them in every detector',
        b: 'Lowered them in every detector',
        c: 'Raised some and lowered others',
        e: 'Left every score unchanged',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Editing Tools'],
        explanation: 'Professional native editing raised AI scores in some detectors and lowered them in others, in 2025 to 2026 studies. Grammar tools such as Grammarly can also make human text trigger a detector. Edited human text can look AI-written to one tool and human to the next.'
    },
    {
        setup: 'A colleague says AI-written work is easy to catch with Turnitin. Academic staff with Turnitin were studied.',
        question: 'What share of AI submissions did that academic staff report?',
        a: 'Nearly all',
        b: 'About three quarters',
        c: 'About half',
        e: 'Almost none',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Teacher Judgment'],
        explanation: 'Academic staff with Turnitin reported only 54.5 percent of AI submissions, in 2023 to 2024 studies of ChatGPT and GPT-4. Teachers also failed to identify AI essays without tools and were overconfident. AI-written work is not easy to spot.'
    },
    {
        setup: 'Your team compares AI-text detectors for screening written reports.',
        question: 'How widely did false-positive rates range across 13 detectors?',
        a: 'From 0 to 5 percent',
        b: 'From 90 to 100 percent',
        c: 'From 0 to 100 percent',
        e: 'From 45 to 55 percent',
        mmr: 200,
        tags: ['Disclosure & Detection', 'Text Detectors'],
        explanation: 'False-positive rates ranged from 0 to 100 percent across 13 detectors, in 2023 to 2026 studies. Of 16 detectors in another study, only three were accurate on GPT-4 essays. Validate the product you use, not a neighbor.'
    },
    {
        setup: 'Your team shortlists text datasets on a popular hosting site and plans to filter them by license field.',
        question: 'What share of hosted datasets omitted a license?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'Over two thirds',
        e: 'About a third',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Dataset Licenses'],
        explanation: 'An expert audit of more than 1,800 text fine-tuning datasets from 2023 to 2024 found licenses omitted for over 70 percent of datasets on popular hosting sites, and wrong for over 50 percent. A filter on the license field drops most candidates and still passes many wrong labels.'
    },
    {
        setup: 'Your team ships an app built on an open model with a permissive license that requires a notice.',
        question: 'How many such apps kept compliant model notices?',
        a: 'Nearly all of them',
        b: 'About half of them',
        c: 'About one in twenty',
        e: 'About three in four',
        mmr: 200,
        tags: ['Licensing & Provenance', 'License Notices'],
        explanation: 'Audits of Hugging Face and GitHub from 2025 to 2026 found that only 5.4 percent of applications kept compliant model notices. Most upstream models also lacked the license text.'
    },
    {
        setup: 'Your team considers a clone detector to find your code in an open code model\'s training data.',
        question: 'What share of training code did the clone detector find?',
        a: 'Nearly all of it',
        b: 'Almost none of it',
        c: 'About half of it',
        e: 'About a tenth of it',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Training Audits'],
        explanation: 'On 2024 to 2025 open code models, the NiCad clone detector found 47.64 percent of training code, while the TraWiC membership inference method found 83.87 percent. A clone detector misses what the model learned but does not repeat closely. A clean clone scan is weak evidence that your code was not used.'
    },
    {
        setup: 'Your team plans to regenerate flagged outputs with an instruction to write original code.',
        question: 'Which outputs did the originality instruction study regenerate?',
        a: 'A random sample of methods',
        b: 'Only the least similar methods',
        c: 'Only the most similar methods',
        e: 'Methods from closed repositories',
        mmr: 200,
        tags: ['Licensing & Provenance', 'Prompt Instructions'],
        explanation: 'A study of 2024-era ChatGPT regenerated the 239 methods whose similarity to existing copyleft code exceeded 0.90, with an instruction not to reuse existing implementations. A Wilcoxon test found no significant change in mean similarity. The study tested the flagged case, and the instruction did not fix it.'
    },
    {
        setup: 'Your team plans its EU AI Act work around harmonized standards, the technical specifications that show compliance.',
        question: 'How long did providers expect to implement those standards?',
        a: 'About one year',
        b: 'About two years',
        c: 'Under six months',
        e: 'Over three years',
        mmr: 200,
        tags: ['Policy & Regulation', 'Compliance Timeline'],
        explanation: 'In 2025 interviews, 23 European AI organizations expected less than 6 months to implement the harmonized standards, against at least 12 months they need. Plan for the gap between the two. These are expectations from before the standards were final.'
    },
    {
        setup: 'Your team plans to advertise independent certification on every AI feature, from low risk to high risk.',
        question: 'What did the safeguard survey vary across its vignettes?',
        a: 'The respondents\' home country',
        b: 'The certifying body\'s name',
        c: 'The use case\'s risk tier',
        e: 'The product\'s sale price',
        mmr: 200,
        tags: ['Policy & Regulation', 'Certification'],
        explanation: 'A 2026 Austrian survey of 1,557 people rated three vignettes from different risk tiers. Safeguards such as certification or human oversight lowered perceived risk in two of the three. A claim for every feature goes beyond that evidence.'
    },
    {
        setup: 'Your team commissions a private AI ethics audit of its recommendation model.',
        question: 'What do private AI ethics audits tend to lack?',
        a: 'A defined planning stage',
        b: 'Any testing of the model',
        c: 'Stakeholder input and external reporting',
        e: 'An agreed scope with the client',
        mmr: 200,
        tags: ['Policy & Regulation', 'Ethics Audits'],
        explanation: 'Studies of private-sector auditors (2022 and 2024) found that audits follow the stages of financial audits, so planning, scoping and testing are present. They tend to lack stakeholder involvement, any measure of success and external reporting. Ask for those in the contract.'
    },
    {
        setup: 'Your team must supply data to a bias auditor under New York City\'s 2023 hiring audit law.',
        question: 'What did auditors in that regime struggle with?',
        a: 'Understanding the bias statistics',
        b: 'Handling too many requests',
        c: 'Getting data from employers',
        e: 'Reconciling conflicting federal rules',
        mmr: 200,
        tags: ['Policy & Regulation', 'Hiring Audits'],
        explanation: 'A 2024 interview study of 17 experts and practitioners found that auditors struggled to get data from employers and vendors. Most companies also considered their tools exempt. Have the data ready before the auditor asks.'
    },
    {
        setup: 'Your team plans to redact most of each prompt before it sends the prompt to a model.',
        question: 'Which kind of model tolerated heavy redaction better in 2025?',
        a: 'The smaller local model',
        b: 'Both did equally well',
        c: 'The larger frontier model',
        e: 'Neither tolerated any redaction',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Local Models'],
        explanation: 'In a 2025 study, GPT-5 still did the task with 85.7 percent of the prompt redacted, while Qwen2.5-0.5B tolerated only 19.3 percent. Smaller models need more of the prompt. Heavy redaction plus a small local model stacks two quality costs.'
    },
    {
        setup: 'Your team estimates what it costs an attacker to profile users from their forum posts.',
        question: 'How did LLM profiling cost compare with human investigators?',
        a: 'About ten times more',
        b: 'About the same',
        c: 'About a hundredth',
        e: 'About half',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Attribute Inference'],
        explanation: '2023 pretrained LLMs inferred personal attributes from real Reddit profiles with 85 percent top-1 accuracy, at about 1 percent of the human cost. Cheap inference makes profiling at scale practical. A threat model that assumes profiling is too costly no longer holds.'
    },
    {
        setup: 'Your team hides users behind an anonymizing proxy. A study of SWE-Chat, real coding-agent chats, tested authorship re-identification.',
        question: 'What share of SWE-Chat prompt authors were re-identified?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'Half or more',
        e: 'Every single one',
        mmr: 200,
        tags: ['Privacy & Data Use', 'Anonymization Limits'],
        explanation: 'Prompt authorship was re-identified for 50 to 75 percent of SWE-Chat users, even with text defenses in place. Hiding the network identity does not hide the writing, and indirect cues in prompts still point to their authors. A proxied prompt is still linkable to its author.'
    },
];
exports.default = midAiGovernanceQuestions;
