"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffAiGovernanceQuestions = [
    {
        setup: 'Legal asks whether a code model can be trained only on permissively licensed code without losing quality.',
        question: 'What did the team behind The Stack dataset report?',
        a: 'Quality dropped by about half',
        b: 'Only copyleft data taught structure',
        c: 'It matched earlier benchmark results',
        e: 'It could not complete simple tasks',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Training Data'],
        explanation: '350M-parameter models trained in 2022 on permissively licensed Python matched previously ' +
            'reported HumanEval and MBPP results, and near-deduplication improved every experiment. It is a ' +
            'small-scale result, not proof about frontier models.'
    },
    {
        setup: 'You are writing an AI usage policy and want employees to disclose their AI use.',
        question: 'What did a 564-person survey associate with more responsible disclosure?',
        a: 'Stricter penalties for hidden use',
        b: 'A ban on all public AI tools',
        c: 'Clear policy and adequate official tools',
        e: 'Monitoring software on every laptop',
        mmr: 400,
        tags: ['Policy & Regulation', 'Disclosure Policy'],
        explanation: 'Policy clarity and adequate official tools were associated with responsible disclosure, and fear ' +
            'of a competence penalty with concealment. The analysis favored a non-punitive disclosure system. These ' +
            'are associations from one cross-sectional sample.'
    },
    {
        setup: 'Leadership proposes mandatory AI-use disclosure, expecting it to remove the trust penalty that voluntary disclosure carries.',
        question: 'What did experiments find about mandatory disclosure?',
        a: 'It removes the trust penalty',
        b: 'It turns the penalty into a bonus',
        c: 'The trust penalty still holds',
        e: 'Only voluntary disclosure is penalized',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Trust'],
        explanation: 'The trust penalty held whether disclosure was voluntary or mandatory, across framings. It ' +
            'shrank among evaluators favorable to technology without disappearing, and it was smaller than the ' +
            'penalty for being exposed by a third party.'
    },
    {
        setup: 'A responsible AI program plans to rely on a multimedia ethics-code module for all engineers.',
        question: 'What did a 225-person randomized trial find for this?',
        a: 'A large improvement in judgment',
        b: 'Improvement among managers only',
        c: 'No measurable change in decisions',
        e: 'Worse judgment from overconfidence',
        mmr: 400,
        tags: ['Policy & Regulation', 'Ethics Codes'],
        explanation: 'A passive multimedia presentation of the 2018 ACM Code of Ethics produced no measurable change, ' +
            'which repeats an earlier null result with 168 participants. The authors suggest testing more active ' +
            'forms of engagement.'
    },
    {
        setup: 'Staff at 11 non-EU firms sorted AI use cases into AI Act risk tiers, before and after a compliance framework pilot.',
        question: 'What happened to their classification accuracy?',
        a: 'It barely moved at all',
        b: 'It rose to about 50 percent',
        c: 'It rose from 40 to 86 percent',
        e: 'It fell as rules became clearer',
        mmr: 400,
        tags: ['Policy & Regulation', 'Risk Classification'],
        explanation: 'Accuracy rose from 40 to 86 percent and regulatory comprehension from 42 to 81 percent after the ' +
            'pilot. Unaided judgment about risk tiers is poor and structured guidance helps. The pilot was small and ' +
            'uncontrolled, so treat the size as indicative.'
    },
    {
        setup: 'A vendor says that the safeguards on its production model stop it reproducing copyrighted training text.',
        question: 'What did a 2025 test of four production models find?',
        a: 'Safeguards blocked all extraction',
        b: 'Only open-weight models leaked text',
        c: 'Two leaked books without jailbreaks',
        e: 'Extraction needed access to weights',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Memorization'],
        explanation: 'Gemini 2.5 Pro and Grok 3 produced long book passages without any jailbreak. Claude 3.7 Sonnet ' +
            'needed one and then sometimes gave near-complete books, while GPT-4.1 mostly refused. Safeguards change ' +
            'the effort required, and that effort differs widely by model.'
    },
    {
        setup: 'Security proposes a PII filter, a detector for names, emails and ID numbers, on prompts sent to an external model.',
        question: 'What did real chatbot conversations show about that approach?',
        a: 'PII filters catch nearly all risk',
        b: 'Users never paste personal data',
        c: 'PII detection misses many sensitive topics',
        e: 'Only code prompts contain PII',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Controls'],
        explanation: 'Analysis of real GPT conversations found PII in unexpected tasks such as code editing, and found ' +
            'that PII detection alone did not capture common sensitive topics such as health. A scan of shared ' +
            'conversations also found authentication tokens. A filter covers part of the risk.'
    },
    {
        setup: 'Your team validated an AI-code detector against one model generation and plans to use it for two years.',
        question: 'What does research on detector shelf life warn?',
        a: 'Accuracy improves as models converge',
        b: 'Detectors are independent of the model',
        c: 'Accuracy may not transfer to new models',
        e: 'Only the language matters, not the model',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Measurement'],
        explanation: 'Detector performance varied considerably across generators and prompting strategies, which ' +
            'suggests reliance on generator-specific patterns. A detector validated on one generation can lose its ' +
            'usefulness on the next, which the authors call a detector half-life.'
    },
    {
        setup: 'You must reduce the chance that a model fine-tuned on internal code regurgitates that code.',
        question: 'Which data step has the strongest evidence behind it?',
        a: 'Shuffling the file order',
        b: 'Training for more epochs',
        c: 'Deduplicating the training data',
        e: 'Renaming all identifiers',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Training Data'],
        explanation: 'Regeneration rises superlinearly with how often a sequence appears in training, and ' +
            'deduplication made models considerably more resistant to extraction. In code models, frequency in ' +
            'training strongly predicts frequency in output.'
    },
    {
        setup: 'Procurement compares AI vendors by reading their published privacy policies.',
        question: 'What did an analysis of six frontier developers\' policies find?',
        a: 'All excluded chat data from training',
        b: 'All gave complete retention details',
        c: 'Policies often lacked essential details',
        e: 'All deleted chats after 30 days',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Data Use'],
        explanation: 'All six appeared to train on chat data by default, some kept it indefinitely, and the policies ' +
            'often lacked essential information about their practices. The analysis covered 2025 consumer policies, ' +
            'not the enterprise or API terms a company signs.'
    },
    {
        setup: 'Your hiring policy says an LLM screener is fair if names and photos are removed from every resume first.',
        question: 'What does LLM redaction research imply for this policy?',
        a: 'Redaction alone makes screening fair',
        b: 'Redaction adds new bias by itself',
        c: 'Redaction alone does not prevent bias',
        e: 'Redaction matters only for older models',
        mmr: 400,
        tags: ['Bias & Fairness', 'Anonymization'],
        explanation: 'In 2026, 18 LLMs recovered demographics from 4,100 anonymized resumes with high accuracy, and in 2025 anonymized interview transcripts from India still scored lower than UK ones. Models infer group from markers such as languages and hobbies. A policy that treats redaction as the whole remedy rests on the belief that removing the attribute makes the model fair.'
    },
    {
        setup: 'A draft rule says a credit model is fair if race and gender are excluded from its inputs.',
        question: 'What do classical ML audits say about that rule?',
        a: 'It makes the model fair',
        b: 'It always increases discrimination',
        c: 'It does not prevent discrimination',
        e: 'It applies only to LLMs',
        mmr: 400,
        tags: ['Bias & Fairness', 'Proxy Features'],
        explanation: 'Audits of tabular classifiers from 2017 to 2023 found that features correlated with the removed attribute carry the same information, so discrimination continues. A 2025 study adds that dropping the attribute can still reduce discrimination without losing accuracy. It can help, but it does not guarantee fairness.'
    },
    {
        setup: 'Leadership thinks teams deprioritize fairness because of one office\'s local culture.',
        question: 'How widespread do practitioner studies find this deprioritization?',
        a: 'Limited to a single region',
        b: 'Limited to early-stage startups',
        c: 'Reported across many countries',
        e: 'Limited to junior engineers',
        mmr: 400,
        tags: ['Bias & Fairness', 'Practitioner Priorities'],
        explanation: 'Four independent studies from 2023 to 2025, including a 117-practitioner survey and 26 interviews across 23 countries, found that practitioners recognize fairness but put it behind features and deadlines. They also reported knowledge gaps and inconsistent practice. The pattern is broad, not the culture of one office.'
    },
    {
        setup: 'You fund internal fairness tooling. The plan copies the features of published research toolkits.',
        question: 'How well does that match what industry teams need?',
        a: 'It matches what teams need',
        b: 'It exceeds what teams need',
        c: 'It misses what teams need',
        e: 'It replaces what teams need',
        mmr: 400,
        tags: ['Bias & Fairness', 'Fairness Toolkits'],
        explanation: 'Four studies of practitioners from 2019 to 2022 found that industry teams want help with data collection, with blind spots, and with choosing groups and metrics. Research and toolkits mostly provide something else. Copying toolkit features reproduces that gap.'
    },
    {
        setup: 'Your communication policy covers email, social media posts and text messages drafted with AI.',
        question: 'Where did recipients not suspect undisclosed AI drafting?',
        a: 'Only in formal email',
        b: 'Only in short texts',
        c: 'Across all three channels',
        e: 'In none of the channels',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Message Perception'],
        explanation: 'Two 2026 online experiments with 1,301 people covered email, social media and texting. Without an explicit disclosure, recipients did not suspect AI use and judged the messages the same as confirmed human writing. Disclosure, not the text itself, decides whether readers know.'
    },
    {
        setup: 'HR proposes screening cover letters from international applicants with a public AI-text detector.',
        question: 'What false-positive rate did a review report for non-native writers?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'More than half',
        e: 'About a quarter',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Text Detectors'],
        explanation: 'One review reports false-positive rates above 61 percent for non-native writers in controlled studies of 2023 to 2026 detectors. Several independent studies agree on the direction. A public detector misflags much human writing by non-native speakers.'
    },
    {
        setup: 'Your integrity policy must decide how much weight the grammar-tool flag finding deserves.',
        question: 'What evidence supports the grammar-tool flag finding?',
        a: 'A single vendor blog post',
        b: 'One student complaint only',
        c: 'Two consistent multi-detector studies',
        e: 'A large randomized field trial',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Editing Tools'],
        explanation: 'Two consistent 2025 to 2026 studies, covering Turnitin, GPTZero and 13 other detectors, found that tools such as Grammarly can make human text trigger a detector. That grades the finding moderate, enough to stop a flag from counting as proof.'
    },
    {
        setup: 'You plan a governance rule built on findings that coding agents leave stylistic fingerprints in pull requests.',
        question: 'What limits the evidence base behind those agent fingerprints?',
        a: 'Only one agent was tested',
        b: 'Fewer than a hundred pull requests',
        c: 'One author and five 2025 agents',
        e: 'Only code diffs were studied',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Agent Fingerprints'],
        explanation: 'Both studies come from one author and cover 33,580 pull requests from five 2025 agents: Codex, Copilot, Devin, Cursor and Claude Code. The sample is large, but newer agents and an independent replication are missing. The signal came from descriptions and commit messages, not code diffs.'
    },
    {
        setup: 'A policy draft sets license-scan rules for current assistants from a finding that short completions are copied most.',
        question: 'What limits how far that finding carries?',
        a: 'It tested only GPT-4 output',
        b: 'It counted near misses as clones',
        c: 'It studied one 2022 model',
        e: 'It measured legal infringement',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Evidence Base'],
        explanation: 'The finding comes from one large study of a single 2022 deep-learning completion model. It counted only exact whole-prediction clones, not near misses, and it says nothing about infringement in law. A policy for current assistants can take the direction from it, not a calibrated rate.'
    },
    {
        setup: 'A vendor says that its code model trained only on permissive code from The Stack v2.',
        question: 'How did non-permissive code reach that corpus?',
        a: 'Through user opt-in uploads',
        b: 'Through deliberate vendor choice',
        c: 'Through misidentified file origins',
        e: 'Through model-generated files',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Training Data'],
        explanation: 'Audits of the datasets behind 53 code models found license inconsistencies in every one examined. In The Stack v2, about 600 million samples from 2025, misidentified file origins put non-permissive code into the corpus. A permissive-only label is not a permissive-only corpus.'
    },
    {
        setup: 'Your data policy accepts any hosted fine-tuning dataset whose page states a license.',
        question: 'What did a large audit find about stated dataset licenses?',
        a: 'Almost all were right',
        b: 'About a tenth were wrong',
        c: 'Over half were wrong',
        e: 'Exactly none were wrong',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Dataset Licenses'],
        explanation: 'Legal and machine learning experts audited more than 1,800 text fine-tuning datasets from 2023 to 2024. On popular hosting sites, licenses were omitted for over 70 percent of datasets and wrong for over 50 percent. A license on the page is a claim to check, not a fact to rely on.'
    },
    {
        setup: 'You cite audits of license notices on open models to justify a new downstream compliance check.',
        question: 'What evidence base stands behind those notice audits?',
        a: 'One small developer survey',
        b: 'Lab tests of model output',
        c: 'Two audits by one team',
        e: 'Court rulings on relicensing',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Evidence Base'],
        explanation: 'The finding rests on two audits by one team of Hugging Face and GitHub, from 2025 to 2026. They covered 3,198 datasets and 6,218 models, so the scale is large, but no independent group has repeated them. No model generation applies, because the audits read licenses and notices, not model output.'
    },
    {
        setup: 'You build an AI Act compliance process on studies of how practitioners handle the Act.',
        question: 'How large were the studies behind those practice findings?',
        a: 'Thousands of surveyed firms',
        b: 'Hundreds of audited systems',
        c: 'Under 30 participants each',
        e: 'One national census of firms',
        mmr: 400,
        tags: ['Policy & Regulation', 'Evidence Base'],
        explanation: 'The findings on traceable evidence, data governance and box-ticking come from four small qualitative studies with 7 to 25 participants each, from 2025 and 2026. Treat them as a map of common problems, not as measured rates.'
    },
    {
        setup: 'Leadership plans to publish AI principles now and to add enforcement and measurement later, if needed.',
        question: 'What did employees in 24 organizations say about principles alone?',
        a: 'They are enough to start',
        b: 'They work once widely read',
        c: 'They need enforcement to work',
        e: 'They work in small firms',
        mmr: 400,
        tags: ['Policy & Regulation', 'Principles Rollout'],
        explanation: 'Employees of 24 organizations in 11 countries (2022) named enforcement, measurement, a reporting mechanism, an ethics officer, training and management support, not the principles alone, as what makes principles take effect. Publishing first and enforcing later bets on the belief that declarations become practice. The study records perceptions, not a measured effect.'
    },
    {
        setup: 'Your training budget proposal rests on findings that AI practitioners lack ethical knowledge.',
        question: 'What evidence base supports the knowledge barrier finding?',
        a: 'One randomized field trial',
        b: 'Audited incident records',
        c: 'Two self-report surveys',
        e: 'A large meta-analysis',
        mmr: 400,
        tags: ['Policy & Regulation', 'Evidence Base'],
        explanation: 'The finding comes from two surveys of about 100 respondents each, 2022 to 2023. Both are self-report, so they show what practitioners say holds them back, not a measured cause. No trial, incident audit or meta-analysis backs it, so a budget case must state that limit.'
    },
    {
        setup: 'A vendor shows that its unlearning stops verbatim recall. A 2024 study compared eight such algorithms on 7B models.',
        question: 'How many also avoided severe privacy leakage?',
        a: 'All eight of them',
        b: 'About half of them',
        c: 'Only one of them',
        e: 'None of them',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Unlearning'],
        explanation: 'Eight unlearning algorithms on 2024 7B models mostly prevented verbatim and knowledge memorization, but only one avoided severe privacy leakage. Stress tests on Pythia also found degraded models. Verbatim recall is one test, not proof that the data is safe.'
    },
    {
        setup: 'Your security policy assumes the approved coding assistant strips API keys from prompts before sending them.',
        question: 'How many leading assistants filtered secrets in a 2025 scorecard?',
        a: 'Nearly all of them',
        b: 'Most of them',
        c: 'Almost none of them',
        e: 'About half of them',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Secret Filtering'],
        explanation: 'A 2025 scorecard of five leading assistants, including GPT, Gemini and GitHub Copilot, found near-universal failure to filter secrets from prompts. The scorecard rests on published policies and audits. A policy that relies on the vendor to strip keys relies on a control that almost no vendor provides.'
    },
    {
        setup: 'Four 2024 to 2026 evaluations report that client-side redaction tools remove most personal data from prompts.',
        question: 'What limits the evidence base behind those redaction results?',
        a: 'Every test covered code only',
        b: 'No test measured answer quality',
        c: 'Every test used its own benchmark',
        e: 'Every test predates 2023 models',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Redaction Tools'],
        explanation: 'Each of the four tool evaluations used a benchmark its own authors built, so no shared test compares them. Within those tests the tools removed most PII and kept answers useful, measured by answer similarity. Removing PII is also not anonymity, because models still infer attributes from the text that is left.'
    },
];
exports.default = staffAiGovernanceQuestions;
