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
    {
        setup: 'Your policy for generated decision code cites a 343-task bias benchmark of four 2024 to 2025 models.',
        question: 'What was the highest Code Bias Score it found?',
        a: 'About 1 percent',
        b: 'About 10 percent',
        c: 'About 60 percent',
        e: 'About 99 percent',
        mmr: 400,
        tags: ['Bias & Fairness', 'Review Policy'],
        explanation: 'The 343-task benchmark on four 2024 to 2025 models found Code Bias Scores up to about 60 percent. Earlier teams found 13 to 49 percent for GPT-3.5 and GPT-4 era models, and 31 to 80 percent for nine 2023 code models. Newer models did not remove the bias, so the policy must still test generated code.'
    },
    {
        setup: 'Your draft policy curbs bias in generated code with prompt wording alone, such as fairness requests.',
        question: 'What effect did prompt wording alone have?',
        a: 'It removed the bias',
        b: 'It worked on GPT-4 only',
        c: 'It had limited effect',
        e: 'It removed gender bias only',
        mmr: 400,
        tags: ['Bias & Fairness', 'Engineering Process'],
        explanation: 'Two independent teams found that prompt wording alone had limited effect on social bias in generated code, on 2023 to 2026 models. Feeding executed bias test results back to the model removed most of it. A request to be fair is not a bias control.'
    },
    {
        setup: 'An AI platform team proposes fairness instructions for every agent role in its code pipeline.',
        question: 'How did every-role fairness instructions compare with none?',
        a: 'Bias fell to near zero',
        b: 'Bias fell by about half',
        c: 'Results were worse than none',
        e: 'Results were the same',
        mmr: 400,
        tags: ['Bias & Fairness', 'Multi-Agent'],
        explanation: 'One study on a multi-agent framework found that fairness instructions added to every agent role gave worse results than no instructions. What helped was early roles that scoped which attributes the code may use. It is one study, so treat it as a warning, not a measured rule.'
    },
    {
        setup: 'Your audit policy will treat a biased reasoning trace as a sign of biased code.',
        question: 'How strong is the evidence behind this trace signal?',
        a: 'Settled by many studies',
        b: 'Refuted by later studies',
        c: 'Moderate, from one study',
        e: 'Anecdotal, from vendor blogs',
        mmr: 400,
        tags: ['Bias & Fairness', 'Evidence Strength'],
        explanation: 'The link between biased traces and biased code comes from one study of nine 2025 to 2026 models on three human-centered scenarios. It is graded moderate. A policy can use the signal, but it rests on a single study and needs local checks.'
    },
    {
        setup: 'You plan to measure AI adoption across your organization by counting self-admitted AI use in its repositories.',
        question: 'What will a self-admission count likely show?',
        a: 'An accurate adoption rate',
        b: 'An overcount of real use',
        c: 'A large undercount of use',
        e: 'The same rate as surveys',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Measuring Adoption'],
        explanation: 'In a survey of 111 practitioners, 76.6 percent declared AI-generated code at least sometimes, often skipping it after heavy edits. Yet only 156 of over 200,000 GitHub repositories carried self-admissions, with 2023 to 2025 tools. Markers in the history miss most AI use, so a count of them is a floor, not a rate.'
    },
    {
        setup: 'A draft policy cites the finding that developers keep production accountability as assistants gain autonomy.',
        question: 'What evidence base stands behind that accountability finding?',
        a: 'Several field replications',
        b: 'A large meta-analysis',
        c: 'One within-subjects experiment',
        e: 'Vendor telemetry only',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Evidence Base'],
        explanation: 'The finding comes from one within-subjects experiment with 2026 assistants at three autonomy levels. Ownership and felt responsibility fell as autonomy rose, while willingness to disclose and accept accountability held. One experiment supports a moderate grade, so a policy that leans on it must expect revision.'
    },
    {
        setup: 'An adoption study counts AI agent use only from visible attribution in public commits.',
        question: 'What practice further hides agent use from that count?',
        a: 'None, trailers capture it all',
        b: 'Signing every commit',
        c: 'Removing AI attribution',
        e: 'Writing longer commit messages',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Adoption Measurement'],
        explanation: 'A census of World of Code found bot-account lookup recovered only 3.3 percent of the Claude Code commits that multi-method detection found. A separate audit notes that some projects use AI privately or remove attribution. Visible markers show a floor, not the full count.'
    },
    {
        setup: 'Your AI policy review asks how much weight to give code model memorization findings.',
        question: 'How many independent studies found code memorization?',
        a: 'One vendor study',
        b: 'One academic study',
        c: 'Three independent studies',
        e: 'No published study',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Evidence Base'],
        explanation: 'Three independent studies found verbatim memorization in open code models from 2022 to 2023, and it was confirmed on 2024 open models such as StarCoder2 and Llama 3. The finding is replicated, so policy can treat it as strong evidence.'
    },
    {
        setup: 'Your policy cites a 13 to 14 percent rate of unintended code reproduction as settled fact.',
        question: 'What evidence stands behind that reproduction rate?',
        a: 'Many replications across vendors',
        b: 'A court ruling on infringement',
        c: 'One study of open models',
        e: 'A vendor\'s internal audit',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Evidence Base'],
        explanation: 'The rate comes from one study of four open-weight models from 2024 to 2025, run on 30,000 Python files. It is a moderate claim, not a settled rate. A policy can rely on its direction and must treat the exact number as provisional.'
    },
    {
        setup: 'Legal plans to track license obligations from the license lines in generated files.',
        question: 'Why does clone tracing research undercut that plan?',
        a: 'Most files declare a copyleft license',
        b: 'Most files declare their source',
        c: 'Most files declare no license',
        e: 'Most files declare an MIT license',
        mmr: 400,
        tags: ['Licensing & Provenance', 'License Tracking'],
        explanation: 'Clone tracing of output from nine 2023-era code models found that 92.7 percent of generated files carried no license declaration, while many longer fragments traced to cloned open-source code. The obligations exist, and the file does not say so. Provenance must come from a check, not from the file.'
    },
    {
        setup: 'A vendor presents a 1 to 2 percent striking-similarity rate as the upper bound of its copying.',
        question: 'How should policy read that striking-similarity rate?',
        a: 'As a ceiling on copying',
        b: 'As a legal safe harbor',
        c: 'As a floor on copying',
        e: 'As an average of copying',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Copy Rates'],
        explanation: 'The striking-similarity standard used on 14 models in 2024 was set to exclude independent creation. That makes the 0.88 to 2.01 percent result a floor on copying, not a ceiling. Looser standards report far more.'
    },
    {
        setup: 'Your board wants evidence before it funds a generative AI policy for privacy.',
        question: 'What evidence links such policies to privacy proficiency?',
        a: 'Several randomized controlled trials',
        b: 'A long-running cohort study',
        c: 'One survey plus interviews',
        e: 'A large meta-analysis',
        mmr: 400,
        tags: ['Policy & Regulation', 'Evidence Base'],
        explanation: 'The link comes from a survey of 224 workers and interviews across 15 organizations, on ChatGPT from 2023 to 2025. It shows an association, not a cause. Present it to the board as a moderate signal, not as a proven effect.'
    },
    {
        setup: 'Leadership wants staff to disclose AI use and proposes penalties for anyone who hides it.',
        question: 'Which disclosure system did the consulting survey analysis favor?',
        a: 'A punitive system with audits',
        b: 'A full ban on public tools',
        c: 'A non-punitive disclosure system',
        e: 'Anonymous reporting of colleagues',
        mmr: 400,
        tags: ['Policy & Regulation', 'Disclosure Policy'],
        explanation: 'In a 2026 survey of 564 consulting employees, concealed AI use went with disclosure anxiety and fear of a competence penalty. The analysis favored a non-punitive disclosure system. Bans do not stop use, and most office workers report AI use that they believed policy forbade.'
    },
    {
        setup: 'You plan to cite the AI Act risk-tier accuracy pilot in an EU firm\'s training plan.',
        question: 'Whose classification skill did that pilot actually measure?',
        a: 'Lawyers at EU regulators',
        b: 'Students in a lab course',
        c: 'Staff of non-EU manufacturers',
        e: 'Auditors at large banks',
        mmr: 400,
        tags: ['Policy & Regulation', 'Risk Classification'],
        explanation: 'The 2026 study surveyed 152 staff of 87 non-EU manufacturers and piloted a framework in 11 firms. Accuracy rose from 40 to 86 percent. The population and the uncontrolled design limit how far the numbers carry to another setting.'
    },
    {
        setup: 'Your audit must bound the worst case of what a model memorized.',
        question: 'Which prompts give the strongest memorization signal?',
        a: 'Generic everyday user prompts',
        b: 'Short random keyword prompts',
        c: 'Prefixes taken from training documents',
        e: 'Prompts asking it not to copy',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Measurement'],
        explanation: 'Two studies on 2024 to 2026 fully open models found that prefix attacks, which feed the model the start of a training document, elicit far stronger memorization than generic prompts. Generic prompts measure ordinary use, which leaks less but not zero.'
    },
    {
        setup: 'Your data-loss policy scans prompts sent to a chatbot only for personal names.',
        question: 'What else did a 2026 scan of shared chats find?',
        a: 'Nothing personal once names were removed',
        b: 'Only public, harmless text',
        c: 'Access tokens and other credentials',
        e: 'Only data users had approved',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Controls'],
        explanation: 'A 2026 scan of 100,342 shared conversations found authentication data such as access tokens in 3 percent of the risky ones. Earlier work found personal data in routine tasks like code editing. A filter for names misses both secrets and sensitive topics.'
    },
    {
        setup: 'A vendor cites the final-quarter disclosure finding as proof that long sessions erode privacy awareness.',
        question: 'What does that scan of shared chats support?',
        a: 'A proven loss of awareness',
        b: 'Nothing about disclosure timing',
        c: 'The timing, not its cause',
        e: 'A cause in short sessions',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Evidence'],
        explanation: 'One large scan of shared chatbot conversations, on 2023 to 2025 models, found 60 percent of private disclosures in the final quarter of long conversations. The authors read it as users losing privacy awareness, but the data shows only when disclosures happen, not why.'
    },
    {
        setup: 'A proposed pipeline asks a model which parts of a private prompt it needs, then sends only those.',
        question: 'What bias did studies find when models were asked this?',
        a: 'Asking for too little',
        b: 'Asking for exactly enough',
        c: 'Asking for too much',
        e: 'Refusing to answer at all',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Local Models'],
        explanation: 'Two 2024 to 2025 studies found models biased toward oversharing when asked what part of a prompt they needed. A local-plus-API pipeline kept quality for 85.5 percent of queries with 7.5 percent leakage. A design that trusts the model to choose its own context risks sending more than the task requires.'
    },
    {
        setup: 'A vendor says its 2025 resume screener is gender-neutral because it is a recent model.',
        question: 'What must your hiring AI policy require of it?',
        a: 'Accept the vendor claim',
        b: 'Audit for anti-female bias only',
        c: 'Audit with name-swapped resumes',
        e: 'Audit only pre-2024 models',
        mmr: 400,
        tags: ['Bias & Fairness', 'Vendor Audits'],
        explanation: 'Five independent studies found that models from 2024 on tend to favor female-named candidates over equally qualified male-named ones. Recent models are not neutral, and an audit for anti-female bias alone misses the current direction. A name-swap audit tests both directions.'
    },
    {
        setup: 'Last year you audited a 2023 hiring model and found a pro-White gap. You now upgrade the model.',
        question: 'What must the audit policy require after a model upgrade?',
        a: 'Reuse last year\'s audit',
        b: 'Assume the gap is gone',
        c: 'Re-audit the new model',
        e: 'Audit only gender now',
        mmr: 400,
        tags: ['Bias & Fairness', 'Audit Policy'],
        explanation: 'The direction of race bias in LLM hiring changed across model generations, from pro-White in a 2023 model to none or pro-Black in later ones. An old audit does not describe a new model. The evidence is one 14-model audit, consistent with earlier and later studies.'
    },
    {
        setup: 'Your hiring pipeline shortlists resumes with a text-embedding model, then an LLM scores them. The LLM passed a subgroup audit.',
        question: 'Which stage also needs a subgroup bias audit?',
        a: 'The job posting text step',
        b: 'The offer letter step',
        c: 'The embedding shortlist step',
        e: 'No stage beyond the LLM',
        mmr: 400,
        tags: ['Bias & Fairness', 'Intersectional Bias'],
        explanation: '2024 text-embedding retrieval models favored White-associated names in 85.1 percent of cases and disadvantaged Black men in up to 100 percent. Five 2024 chat models also scored Black men below White men. An audit of the scoring model does not cover the retrieval step, so audit each stage.'
    },
    {
        setup: 'Procurement accepts an LLM hiring vendor that shows one clean bias benchmark certificate.',
        question: 'What must the vendor policy require instead?',
        a: 'Nothing, it proves no bias',
        b: 'A larger single benchmark',
        c: 'Audits across prompts and settings',
        e: 'Self-attestation by the vendor',
        mmr: 400,
        tags: ['Bias & Fairness', 'Bias Audits'],
        explanation: 'Four independent studies of 2023 to 2026 models found that hiring bias changed with prompt wording, model version and temperature. A clean result on one benchmark does not guarantee fair behavior in deployment. Treating a passed benchmark as proof of no bias is a known misreading.'
    },
    {
        setup: 'Your team assumes the AI disclosure penalty applies to news articles, not to your internal reports.',
        question: 'In which contexts did the trust penalty replicate?',
        a: 'Only in academic writing',
        b: 'Only in news articles',
        c: 'Across several distinct contexts',
        e: 'In no context beyond one lab',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Evidence Base'],
        explanation: 'Independent replications from 2024 to 2026 found the penalty in writing, news, science journalism and scenario reports. 16 preregistered experiments with 27,491 participants found it persistent. Whether it holds in every context is still contested.'
    },
    {
        setup: 'Leadership plans to have AI fully draft the messages that managers send to their staff.',
        question: 'How do employees tend to judge such managers?',
        a: 'As more trustworthy',
        b: 'As more authentic',
        c: 'As less trustworthy',
        e: 'As equally trustworthy',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Degree of Help'],
        explanation: 'In one study, 1,100 professionals judged managers who used medium to high AI assistance as less trustworthy. Three other independent studies from 2024 to 2026 found the penalty grows with how much AI drafted. Light help such as a tone rewrite costs little, so a policy can draw the line at drafting.'
    },
    {
        setup: 'Leadership wants to remove the AI disclosure penalty by raising the quality of AI-assisted work.',
        question: 'Why is a quality push unlikely to remove the penalty?',
        a: 'Quality is already at its peak',
        b: 'The penalty fades on its own',
        c: 'Quality does not drive the penalty',
        e: 'Higher quality raises the penalty',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Trust'],
        explanation: 'Four independent sets of experiments from 2023 to 2026 found the penalty works through perceived authenticity, effort and legitimacy. It did not come from any drop in the quality of the work. A quality push leaves those perceptions untouched.'
    },
    {
        setup: 'You cite a reviewer study to justify a policy on agent-written pull requests.',
        question: 'What is the main limit of that reviewer study?',
        a: 'It covered one country',
        b: 'It studied only bot accounts',
        c: 'It rests on self-report',
        e: 'It predates coding agents',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Code Review'],
        explanation: 'The finding comes from one 2026 mixed-method survey of 239 practitioners in 31 countries, using scenarios and self-report. It shows what reviewers say they do, not observed review behavior. It is a claim about people, so no model generation applies.'
    },
    {
        setup: 'Your compliance audit runs textual similarity checks on code that passed a verbatim filter. The audit comes back clean.',
        question: 'What does that clean textual audit establish?',
        a: 'No memorized code remains',
        b: 'No license exposure remains',
        c: 'No verbatim matches remain',
        e: 'No restructured copies remain',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Audits'],
        explanation: 'A 2026 study of four open models found 0.3 to 3.4 percent of filtered functions reproduced with the same behavior in restructured code that textual metrics miss. A 2022 filter was also bypassed by style-transfer prompts. A clean textual audit rules out verbatim copies only.'
    },
    {
        setup: 'A model vendor offers targeted machine unlearning as its answer to code takedown requests.',
        question: 'How must your policy classify that unlearning?',
        a: 'As proven deletion of the code',
        b: 'As safe after 4-bit quantizing',
        c: 'As reduced reproduction, not deletion',
        e: 'As useless for any code',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Takedown Policy'],
        explanation: 'On 2023 to 2025 open code models, targeted unlearning cut reproduction of specific code by more than 90 percent in the authors\' own extraction tests, so it is not useless. Those tests did not include attacks. Separate studies on other unlearned models found that 4-bit quantization and light fine-tuning restore much of what was removed, so the result is reduction, not deletion.'
    },
    {
        setup: 'A provenance memo cites the finding that 70 percent of GitHub files are clones as evidence about code assistants.',
        question: 'Why does that clone figure not support the memo?',
        a: 'It counted forks as clones',
        b: 'It sampled only a few projects',
        c: 'It predates code models entirely',
        e: 'It measured only Python files',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Evidence Base'],
        explanation: 'The figure comes from one large study of 428 million files in 4.5 million non-fork projects, a pre-2017 snapshot of human-written code. No model generation applies. It explains why clone tracing of generated code counts so much boilerplate, but it is not a measurement of what assistants copy.'
    },
    {
        setup: 'You draft your company\'s AI principles from a 2019 analysis of 84 guidelines.',
        question: 'Did a 2022 analysis of 200 guidelines confirm convergence?',
        a: 'No, principles had fragmented since',
        b: 'No, it found no shared principles',
        c: 'Yes, shared principles recurred',
        e: 'Yes, and meanings converged too',
        mmr: 400,
        tags: ['Policy & Regulation', 'Ethics Guidelines'],
        explanation: 'The 2022 analysis of 200 guidelines found at least 17 shared principles, which agrees with the five found in 84 guidelines in 2019. Both found wide divergence on what the principles mean and how to implement them. Copying a principle list does not settle its meaning.'
    },
    {
        setup: 'A director says that required independent audits will make the hospital\'s AI ethics framework accountable.',
        question: 'Did the healthcare framework review support that claim?',
        a: 'Yes, audits made frameworks accountable',
        b: 'Yes, audits improved patient safety',
        c: 'No, audits relied on cooperation',
        e: 'No, audits were never attempted',
        mmr: 400,
        tags: ['Policy & Regulation', 'Healthcare'],
        explanation: 'A scoping review of healthcare AI ethics frameworks, 2014 to January 2025, found that audits were limited by their reliance on organizational cooperation. No study linked a framework to a health outcome. A required audit does not by itself make a system accountable.'
    },
    {
        setup: 'A 2023 review screened 181 documents presented as AI impact assessments for your policy shortlist.',
        question: 'What share were actual impact assessment instruments?',
        a: 'Almost all',
        b: 'About three quarters',
        c: 'About a fifth',
        e: 'Almost none',
        mmr: 400,
        tags: ['Policy & Regulation', 'Evidence Base'],
        explanation: 'The 2023 systematic review found 38 actual AI impact assessments among 181 documents, about a fifth. Those 38 did not agree on content, structure or implementation. A policy that names one instrument as the settled procedure goes beyond what the field supports.'
    },
    {
        setup: 'You are deciding where a responsible AI program sits in a large technology firm.',
        question: 'Which structural factor did ethics workers say disrupted their work?',
        a: 'Excess executive attention',
        b: 'Too many ethics metrics',
        c: 'Frequent team reorganization',
        e: 'Overly long launch cycles',
        mmr: 400,
        tags: ['Policy & Regulation', 'Program Design'],
        explanation: 'Interview studies (2021, 2022 and 2026) found ethics work disrupted by frequent team reorganization. Ethics also lost to launch priorities and resisted the metrics that drive company goals, so too many ethics metrics is the opposite of the finding. A program that resets at each reorganization loses its owners.'
    },
    {
        setup: 'Your compliance check tests unlearning on the full-precision model. Production serves a 4-bit quantized build.',
        question: 'Which build must the check test?',
        a: 'The full-precision build only',
        b: 'Either, since results transfer',
        c: 'The 4-bit production build',
        e: 'Neither, since unlearning is permanent',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Quantization'],
        explanation: 'Four studies from 2024 to 2026 found that 4-bit quantization restored much of the knowledge that unlearning removed, while 8-bit was benign. A model can pass at full precision and leak in the build that ships. Quantization-aware methods reduce the effect.'
    },
    {
        setup: 'Legal plans to release open weights after unlearning one user\'s data to satisfy a deletion request.',
        question: 'What does relearning research imply for that plan?',
        a: 'Unlearning fully settles the request',
        b: 'Only full retraining data restores it',
        c: 'Small fine-tunes can restore the data',
        e: 'Released weights cannot be fine-tuned',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Unlearning'],
        explanation: 'Five studies from 2024 to 2025 found that fine-tuning an unlearned model on a small set of data, even loosely related data, brings the forgotten knowledge back. Anyone with open weights can fine-tune them. Unlearning alone does not settle a deletion request.'
    },
    {
        setup: 'Your audit accepts an unlearning method once its Forget Quality, a benchmark score, exceeds 0.9.',
        question: 'How did such methods leak on Llama-3.2-3B?',
        a: 'Close to zero',
        b: 'About half the base model',
        c: 'Close to the base model',
        e: 'About a tenth of base',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Evidence'],
        explanation: 'On Llama-3.2-3B, methods with Forget Quality above 0.91 still leaked at 72.8 to 84.3 percent, near the 87.5 percent of the base model. A high benchmark score did not mean removal. An audit must also test adversarial prompts and sampled output.'
    },
    {
        setup: 'Your fairness process assumes teams keep toolkit checks current as their models change.',
        question: 'What happened to fairness toolkit code after projects added it?',
        a: 'It was updated every release',
        b: 'It grew into mitigation code',
        c: 'It was rarely changed afterward',
        e: 'It was rewritten each year',
        mmr: 400,
        tags: ['Bias & Fairness', 'Fairness Toolkits'],
        explanation: 'A 2025 study of 20 GitHub projects using AIF360 or Fairlearn found the toolkits used to diagnose bias early and rarely changed afterward. Mitigation methods were seldom adopted and short-lived. A process that assumes upkeep needs a trigger to rerun the checks.'
    },
    {
        setup: 'You plan to cite mitigation failure rates in a policy for an LLM product.',
        question: 'What limits how far the mitigation failure evidence generalizes?',
        a: 'Only LLMs were tested',
        b: 'Only one dataset was used',
        c: 'Only tabular classifiers were tested',
        e: 'Only image models were tested',
        mmr: 400,
        tags: ['Bias & Fairness', 'Mitigation Methods'],
        explanation: 'The finding comes from two large studies of tabular classifiers, from 2021 and 2022, with overlapping authors. They tested 12 and 17 methods across several tasks, and included no LLM. Cite them for classical models and say so for an LLM product.'
    },
    {
        setup: 'Your evaluation process compares bias mitigation methods only on the Adult census benchmark dataset.',
        question: 'What does mitigation comparison evidence imply for that process?',
        a: 'Adult results transfer everywhere',
        b: 'One benchmark settles the choice',
        c: 'Your own task needs testing',
        e: 'Metric choice changes nothing',
        mmr: 400,
        tags: ['Bias & Fairness', 'Mitigation Methods'],
        explanation: 'Four independent comparisons from 2022 to 2026, on Adult, COMPAS, German Credit and healthcare data, found that no method wins everywhere. The ranking depends on the task, model, attribute and metric. A process tuned to one benchmark picks methods for that benchmark.'
    },
    {
        setup: 'Your review gate will flag hyperparameter tuning changes as a fairness risk, citing a Kaggle benchmark.',
        question: 'How much evidence backs that tuning risk?',
        a: 'Many replicated studies',
        b: 'A practitioner survey',
        c: 'One 40-model study',
        e: 'A vendor audit report',
        mmr: 400,
        tags: ['Bias & Fairness', 'Model Tuning'],
        explanation: 'The finding comes from one 2020 study of 40 top-rated Kaggle models across 5 tasks, with 7 mitigation techniques applied. It is graded moderate. It shows that some ordinary tuning choices made classical models less fair, not what tuning does to an LLM.'
    },
    {
        setup: 'A vendor cites zero false positives on 160 student answers in one class to show detection is easy.',
        question: 'What does that single-class result show about other detectors?',
        a: 'It proves every detector is safe',
        b: 'It sets a zero error rate',
        c: 'It says little about others',
        e: 'It shows detection is solved',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Text Detectors'],
        explanation: 'Turnitin gave zero false positives on 160 student answers in one class, yet false-positive rates ranged from 0 to 100 percent across 13 detectors. Of 16 detectors, only three were accurate on GPT-4 essays. One product\'s result does not transfer to another.'
    },
    {
        setup: 'You benchmark your AI contribution policy against open-source policies that permit AI-assisted code.',
        question: 'What do most such policies require besides permission?',
        a: 'A ban on agent tools',
        b: 'A paid contributor license',
        c: 'A human in the loop',
        e: 'A separate AI-only branch',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Contribution Policies'],
        explanation: 'Analyses of 2025 to 2026 policies found that 67.3 and 74 percent require high human involvement or a human in the loop. About half also require disclosure. Policies regulate AI use rather than prohibit it, and what must be disclosed varies widely.'
    },
    {
        setup: 'An audit checked 50 repositories for signs of AI governance.',
        question: 'What did the 50-repository audit find?',
        a: 'One shared policy template',
        b: 'Complete policies in most',
        c: 'Only fragmented governance cues',
        e: 'Cues only in license files',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Project Guidelines'],
        explanation: 'A 50-repository audit found only fragmented AI-governance cues. Other 2025 to 2026 studies found that most repositories with AI pull requests had no guideline, and very few had adopted a policy. Governance lags well behind AI use.'
    },
    {
        setup: 'Your university course requires students to declare AI use, and many declarations are missing.',
        question: 'Why do most non-disclosing students skip the declaration?',
        a: 'They hide it on purpose',
        b: 'They fear harsh penalties',
        c: 'They see no need to declare',
        e: 'They never use AI at all',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Student Disclosure'],
        explanation: 'Surveys from 2024 to 2025 found that conceptual non-disclosure, not seeing a need to declare, outweighed strategic hiding. Framing AI as a personal thinking tool predicted lower disclosure. Many students do not count AI help on an assessment as an integrity breach.'
    },
    {
        setup: 'Your policy will mark small repositories before release, then use the marks to accuse model vendors of training on them.',
        question: 'What false detection rate did RepoMark show?',
        a: 'About one in three',
        b: 'About half of cases',
        c: 'About one in twenty',
        e: 'Exactly zero cases',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Data Marking'],
        explanation: 'On 2024 to 2025 open code models, RepoMark detected the use of small repositories more than 90 percent of the time at a 5 percent false detection rate. Earlier marking methods stayed below 55 percent. At that rate, about one unused repository in twenty gets flagged, so one mark alone is weak grounds to accuse a vendor.'
    },
    {
        setup: 'A draft AI policy names a \'write original code\' prompt instruction as its main control for license exposure.',
        question: 'What evidence stands against that prompt control?',
        a: 'Several studies across vendors',
        b: 'Anecdotes from developer forums',
        c: 'One large 2024 ChatGPT study',
        e: 'None, since the instruction works',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Evidence Base'],
        explanation: 'One large study of 2024-era ChatGPT regenerated the 239 methods whose similarity to existing copyleft code exceeded 0.90, with an instruction not to reuse existing implementations. A Wilcoxon test found no significant change. The evidence is a single study on one model generation, and in it the instruction did not work.'
    },
    {
        setup: 'Attribution research on 2023-era code models found single snippets hard to trace. It also proposed a separate audit.',
        question: 'What did that attribution study propose auditing?',
        a: 'Developer commit history',
        b: 'Code comment style',
        c: 'Data used in training',
        e: 'Vendor billing records',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Policy Enforcement'],
        explanation: 'Analysis of 2023-era code generation models found that a single snippet cannot be reliably attributed to the one model that produced it. The same study proposed membership inference to audit whether data was used in training. Other work on 2024 to 2025 code models found membership inference stronger than clone detection.'
    },
    {
        setup: 'You set the internal timeline for adopting the harmonized standards for the EU AI Act.',
        question: 'How much implementation time did European providers say they need?',
        a: 'A few weeks',
        b: 'About three months',
        c: 'At least a year',
        e: 'About six months',
        mmr: 400,
        tags: ['Policy & Regulation', 'Compliance Timeline'],
        explanation: 'In 2025 interviews, 23 European AI organizations said they need at least 12 months to implement the harmonized standards, but expected to have less than 6. A plan sized to the expected window starts too late. These are reported expectations from before the standards were final.'
    },
    {
        setup: 'Your policy will cite safeguard research to decide which AI features need human oversight.',
        question: 'What scope does the safeguard perception evidence cover?',
        a: 'A global meta-analysis',
        b: 'Field trials of deployed systems',
        c: 'One national sample, three vignettes',
        e: 'Incident data from regulators',
        mmr: 400,
        tags: ['Policy & Regulation', 'Evidence Base'],
        explanation: 'The evidence is one quota-representative Austrian sample of 1,557 people (2026) who rated three vignettes from different risk tiers. Safeguards lowered perceived risk in two of the three. It measures perception in one country, so a policy can cite it only as a context-dependent signal.'
    },
    {
        setup: 'Leadership asks how to judge whether the company\'s private AI ethics audits succeed.',
        question: 'What do auditors report about success measures for audits?',
        a: 'Most audits already report one',
        b: 'Regulators supply a standard one',
        c: 'Most audits lack any measure',
        e: 'Each audit firm publishes one',
        mmr: 400,
        tags: ['Policy & Regulation', 'Audit Programs'],
        explanation: 'Studies of private-sector auditors (2022 and 2024) found that audits follow financial audit stages but tend to lack any measure of success, stakeholder involvement and external reporting. Leadership has to define a measure, or the program cannot show results.'
    },
    {
        setup: 'A vendor says its aligned model will not profile users. Your prompts also pass through text anonymization first.',
        question: 'What did 2023 tests find about both defenses?',
        a: 'Both blocked the inference',
        b: 'Only alignment blocked it',
        c: 'Neither blocked the inference',
        e: 'Only anonymization blocked it',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Anonymization Limits'],
        explanation: 'Against 2023 models, text anonymization and model alignment were both ineffective at stopping LLM inference of personal attributes. The best 2026 anonymization tools stayed far from perfect when indirect identifiers were present. A policy that leans on either defense alone overstates the protection.'
    },
    {
        setup: 'Your draft data policy tells staff to paraphrase personal details before they paste text into a chatbot.',
        question: 'How did paraphrasing rank in a 2025 rewriting experiment?',
        a: 'Most effective strategy tested',
        b: 'Equal to abstraction',
        c: 'Least effective strategy tested',
        e: 'Better than adding ambiguity',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Rewriting Prompts'],
        explanation: 'In a 2025 experiment with 240 US participants, paraphrasing was the least effective way to stop a chatbot from inferring personal attributes. Abstraction and added ambiguity worked better, though user rewrites overall blocked inference in just 28 percent of cases. A policy built on paraphrasing teaches the weakest habit.'
    },
    {
        setup: 'A policy draft calls credential regurgitation a 2023 problem that current code assistants have fixed.',
        question: 'What did 2026 tests of deployed coding systems find?',
        a: 'No credentials were recovered',
        b: 'Only open models leaked keys',
        c: 'Masked credentials were still recovered',
        e: 'Only CodeWhisperer still leaked keys',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Leaked Credentials'],
        explanation: 'A 2026 black-box method recovered masked provider credentials from three deployed systems spanning OpenAI and Claude Code. Another method extracted more real secrets than baselines from four 2024 code LLMs. The evidence grades what models learned and emit, not secrets in your repositories, and it does not support treating the risk as solved.'
    },
    {
        setup: 'Your org approves third-party GPTs after a reviewer reads each app\'s privacy policy.',
        question: 'How well do such policies match the apps\' data sharing?',
        a: 'They match it closely',
        b: 'They overstate the sharing',
        c: 'They often leave it out',
        e: 'They match after platform review',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Third-Party Apps'],
        explanation: 'Of 44,102 API parameters in 5,286 GPTs, about 35 percent could share sensitive or personal data, and only 15 percent of the matching policies disclosed it fully. A second study found that only 5.8 percent of GPT Actions clearly disclosed their collection. Reading the policy checks the promise, not the data flow.'
    },
    {
        setup: 'Procurement accepts any model that passes a standard explicit bias benchmark.',
        question: 'What must the bias procurement check add?',
        a: 'Nothing beyond explicit tests',
        b: 'A larger explicit benchmark',
        c: 'Implicit and decision-level tests',
        e: 'A vendor safety attestation',
        mmr: 400,
        tags: ['Bias & Fairness', 'Procurement'],
        explanation: 'Four independent studies of 2024 to 2026 value-aligned models found strong implicit stereotypes in models that pass explicit tests, and those associations showed up in decisions. More explicit tests measure the same surface. A check that covers implicit associations and real decisions closes the gap.'
    },
    {
        setup: 'Your fairness standard cites the finding that intrinsic bias metrics poorly predict downstream bias.',
        question: 'What kind of evidence supports that finding?',
        a: 'One vendor white paper',
        b: 'A single randomized trial',
        c: 'Three correlation studies',
        e: 'Outcomes of legal cases',
        mmr: 400,
        tags: ['Bias & Fairness', 'Fairness Standards'],
        explanation: 'The finding rests on three independent correlation studies, plus a survey that recommends avoiding intrinsic metrics as the sole measure. The studies tested word embeddings and 19 contextualized models such as BERT, from 2020 to 2022. It is graded strong for that metric family, not for current chat models.'
    },
    {
        setup: 'The governance board wants one standard benchmark score as its sole fairness metric for model releases.',
        question: 'What does the benchmark proxy evidence advise instead?',
        a: 'Use the top leaderboard score',
        b: 'Average three standard benchmarks',
        c: 'Test bias in realistic tasks',
        e: 'Drop bias testing entirely',
        mmr: 400,
        tags: ['Bias & Fairness', 'Fairness Metrics'],
        explanation: 'Two consistent studies of 2024 to 2025 models found standard bias benchmarks to be poor proxies for realistic use. Rankings from standard tests matched long-form rankings no better than chance. More standard benchmarks measure the same proxy, so the metric must come from realistic tasks.'
    },
    {
        setup: 'Your AI policy accepts a model if its bias is no worse than that of human judges.',
        question: 'How did LLM occupation stereotypes compare with human perceptions?',
        a: 'They matched human perceptions',
        b: 'They fell below human perceptions',
        c: 'They exceeded human perceptions',
        e: 'They were never compared',
        mmr: 400,
        tags: ['Bias & Fairness', 'Human Baselines'],
        explanation: 'In a study of four 2023 LLMs, gender-occupation stereotyping exceeded both real job statistics and human perceptions. A human baseline does not bound model bias. The amplification result is from one study, so local tests stay necessary.'
    },
    {
        setup: 'Your organization considers code watermarks to track which commits an AI wrote.',
        question: 'Which tested code watermark schemes resisted adversarial edits?',
        a: 'Most of the tested schemes',
        b: 'Only the open-source schemes',
        c: 'None of the tested schemes',
        e: 'Schemes with longer keys',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Watermarks'],
        explanation: 'Three independent evaluations and a 172-study review of 2024 to 2026 code models found every tested scheme, including SWEET and CodeMark, lacked resistance in adversarial settings. Renaming variables or adding dead code dropped detection below 50 percent true positives in many cases. A provenance policy cannot rest on watermarks alone.'
    },
    {
        setup: 'A vendor says its new style-based code watermark survives edits that break token-level schemes.',
        question: 'How should you weigh that vendor robustness claim?',
        a: 'As settled by replication',
        b: 'As proof for all languages',
        c: 'As self-reported, not replicated',
        e: 'As irrelevant to code',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Watermarks'],
        explanation: 'Three consistent studies of 2024 to 2026 code models found that token-level watermarks trade detectability against correctness, because code is low-entropy. Newer post-hoc and style-based schemes report better robustness, but only in their own evaluations. Ask for an independent test before a policy depends on one.'
    },
    {
        setup: 'Your programming course plans a plagiarism warning to push students to disclose AI use.',
        question: 'How many surveyed programming students feared plagiarism?',
        a: 'Nearly all of them',
        b: 'Most of them',
        c: 'Few of them',
        e: 'About half of them',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Student Disclosure'],
        explanation: 'Few of 231 surveyed programming students feared plagiarism, and many students do not count AI help on an assessment as an integrity breach. A plagiarism warning targets a fear most students do not have. These are ChatGPT-era surveys from 2024 to 2025.'
    },
    {
        setup: 'Your engineering org wants to apply student AI-disclosure surveys to its own developers.',
        question: 'What limits transfer of those student surveys?',
        a: 'Only one small survey',
        b: 'Data from before ChatGPT',
        c: 'Samples mostly outside programming',
        e: 'Only randomized lab trials',
        mmr: 400,
        tags: ['Disclosure & Detection', 'Student Disclosure'],
        explanation: 'The finding rests on three consistent ChatGPT-era surveys from 2024 to 2025, and most samples were not programming students. The pattern is not yet shown for professional developers, so treat it as a hypothesis for your own staff.'
    },
    {
        setup: 'Your company trains an in-house code model and wants to cut licensed code reproduction at its source.',
        question: 'Which change targets the root cause of reproduction?',
        a: 'Prompts that demand original code',
        b: 'A larger context window',
        c: 'Fewer restrictively licensed training files',
        e: 'Longer training on the same data',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Training Data'],
        explanation: 'Every 2023-era code model tested reproduced licensed code, and the root cause was the large share of training data under restrictive licenses. Output-side fixes reduced it without removing it. Asking a model for original code did not reduce its similarity to copyleft code in 2024 tests.'
    },
    {
        setup: 'A proposed policy forces temperature zero on all completions for reproducible output. Temperature sets sampling randomness.',
        question: 'What does that temperature policy do to copyleft risk?',
        a: 'Copyleft risk falls',
        b: 'Copyleft risk is unchanged',
        c: 'Copyleft risk rises',
        e: 'Copyleft risk disappears',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Sampling Settings'],
        explanation: 'Across more than 70,000 method implementations from 2024-era ChatGPT, a higher sampling temperature made copyleft reproduction less likely. Forcing the lowest temperature moves the other way. Reproducibility and license risk pull against each other here.'
    },
    {
        setup: 'Leadership cites the permissive-only training result to claim frontier models need no copyleft data.',
        question: 'What is the main limit of that permissive-only evidence?',
        a: 'Copyleft code in its training',
        b: 'No HumanEval or MBPP scores',
        c: 'Small models from 2022',
        e: 'Worse scores than earlier models',
        mmr: 400,
        tags: ['Licensing & Provenance', 'Study Limits'],
        explanation: 'The models trained only on permissive code in 2022 had 350M parameters and matched earlier HumanEval and MBPP results. That is a small-scale result. It does not show what frontier models would lose or keep.'
    },
    {
        setup: 'Your responsible AI program reports success because developers rate its guidelines as highly important.',
        question: 'What do importance ratings say about developer adherence?',
        a: 'They predict close adherence',
        b: 'They show complete adherence',
        c: 'They overstate actual adherence',
        e: 'They understate actual adherence',
        mmr: 400,
        tags: ['Policy & Regulation', 'Program Metrics'],
        explanation: 'A survey of 132 developers, with a year of action research, found that their adherence lagged behind the importance they gave the guidelines. Practitioners also report insufficient implementation at the operational level. Measure what teams do, not what they rate.'
    },
    {
        setup: 'You review past AI specifications and find no ethical requirements in most of them.',
        question: 'What does practice research say about that omission?',
        a: 'Unheard of in published studies',
        b: 'Seen only in startups',
        c: 'Reported in agency interviews',
        e: 'Seen only before 2015',
        mmr: 400,
        tags: ['Policy & Regulation', 'Requirements'],
        explanation: 'Interviews at a national research agency in 2021 found ethical requirements often omitted or stated as high-level objectives. A 2026 AI Act study found verification requirements treated as box-ticking. The evidence is two small qualitative studies, so treat it as a known pattern, not a rate.'
    },
    {
        setup: 'Your firm proposes an AI audit mandate modeled on New York City\'s 2023 hiring tool law.',
        question: 'What did 17 practitioners in that regime conclude?',
        a: 'It produced an effective regime',
        b: 'It stopped biased hiring tools',
        c: 'It produced an ineffective regime',
        e: 'It made audits fully public',
        mmr: 400,
        tags: ['Policy & Regulation', 'Audit Mandates'],
        explanation: 'A 2024 interview study of 17 experts and practitioners found that the law did not create an effective audit regime. Most companies considered their tools exempt under the narrowed definition, and auditors struggled to get data. A mandate copied from it inherits those two gaps.'
    },
    {
        setup: 'Legal says that a training opt-out in your chatbot settings gives users real control over their data.',
        question: 'What does UK survey evidence suggest about that claim?',
        a: 'Users reliably find and use it',
        b: 'Opting out removes trained data',
        c: 'Most users are unaware of it',
        e: 'Users always read the settings',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Controls'],
        explanation: 'Two UK surveys of 2024 consumer chatbot users found that most did not know they can opt out, and many held wrong beliefs about what opt-out does. Opting out changes future training only. A control that users do not know about gives little real control.'
    },
    {
        setup: 'Procurement asks how long frontier providers keep consumer chat data under their 2025 policies.',
        question: 'What retention did the six policies describe?',
        a: 'Deletion within 30 days for all',
        b: 'No storage of chats at all',
        c: 'Indefinite retention by some',
        e: 'Identical fixed limits for all',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Retention'],
        explanation: 'An analysis of the 2025 consumer policies of six US frontier developers found that some retain chat data indefinitely, and all appear to train on it by default. The policies often lacked essential information, so procurement must ask for retention terms directly.'
    },
    {
        setup: 'Your design keeps customer records private by telling the model to withhold them. It also asks for step-by-step reasoning.',
        question: 'What control does the benchmark evidence point to instead?',
        a: 'Asking for more step-by-step reasoning',
        b: 'Repeating the confidentiality instruction twice',
        c: 'Keeping the data out of context',
        e: 'Marking each record as confidential',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Controls'],
        explanation: 'On a 2023 benchmark, GPT-4 and ChatGPT revealed private information where humans would not, and the leakage persisted with privacy prompts and chain-of-thought. An instruction is not an access control. Data the model must not reveal must not reach its context.'
    },
    {
        setup: 'OpenAI\'s platform policy bars GPT Actions from collecting user passwords.',
        question: 'What did a measurement of GPT Actions find about passwords?',
        a: 'None collected passwords',
        b: 'Platform review removed them all',
        c: 'Some collected them anyway',
        e: 'They collected only usernames',
        mmr: 400,
        tags: ['Privacy & Data Use', 'Third-Party Apps'],
        explanation: 'A 2024 to 2026 measurement of OpenAI\'s GPT ecosystem found that only 5.8 percent of GPT Actions clearly disclosed their data collection, and some collected passwords against platform policy. A platform rule is not an enforcement record. Approval on the platform\'s policy alone leaves this gap open.'
    },
];
exports.default = staffAiGovernanceQuestions;
