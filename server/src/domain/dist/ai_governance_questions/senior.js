"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorAiGovernanceQuestions = [
    {
        setup: 'One study reports that most generated code is copied from open source. Another reports about 1 to 2 percent.',
        question: 'What best explains the gap between them?',
        a: 'One study used weaker models',
        b: 'One study had a coding error',
        c: 'They used different similarity standards',
        e: 'Copying fell sharply between the studies',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Measurement'],
        explanation: 'Clone tracing counts any cloned segment, boilerplate included, and found 60 to 69 percent of ' +
            'longer fragments affected. A striking-similarity standard, set to exclude independent creation, found ' +
            '0.88 to 2.01 percent across 14 models. A copy rate means nothing without its standard.'
    },
    {
        setup: 'A team fine-tunes a code model on its monorepo, which holds many copies of the same helper files.',
        question: 'What does research predict about those duplicated files?',
        a: 'Duplicates are averaged away in training',
        b: 'Only unique files get memorized',
        c: 'Duplicates get regurgitated far more',
        e: 'Duplication affects only model accuracy',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Memorization'],
        explanation: 'A sequence present 10 times in training data is regenerated about 1,000 times more often than one ' +
            'present once, and deduplication made models considerably more resistant to extraction. Code models ' +
            'show the same strong link between frequency in training and frequency in output.'
    },
    {
        setup: 'Open code models were tested with realistic completion prompts, not with deliberate attacks.',
        question: 'How often did ordinary completions still reproduce memorized training code?',
        a: 'Never, outside of attacks',
        b: 'In about half of cases',
        c: 'In about 13 to 14 percent',
        e: 'In well under 1 percent',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Memorization'],
        explanation: 'On StarCoder2, Llama 3 and a distilled DeepSeek-R1 model, realistic completion triggered ' +
            'unintentional memorization in 13 to 14 percent of cases, against 42 to 64 percent under targeted ' +
            'extraction. License headers were memorized at rates up to 70 percent.'
    },
    {
        setup: 'A vendor audit forces out training data with prefix attacks, which feed the model the opening of a document.',
        question: 'How much do models leak in ordinary use, by comparison?',
        a: 'The same amount as under attack',
        b: 'Nothing at all',
        c: 'Much less, though not zero',
        e: 'More than under attack',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Measurement'],
        explanation: 'Prefix attacks elicit far stronger memorization than generic prompts, so worst-case ' +
            'extractability overstates everyday leakage. Ordinary completion still leaks in a measurable share of ' +
            'cases. Researchers recommend reporting both numbers.'
    },
    {
        setup: 'A test platform prompted open-source and commercial code models with the openings of licensed programs.',
        question: 'What root cause did it find for the copying?',
        a: 'A few outlier models',
        b: 'Prompts that asked for copying',
        c: 'Restrictive licenses common in training data',
        e: 'Caching of recent user sessions',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Training Data'],
        explanation: 'Every model tested, open-source and commercial, reproduced licensed code. The authors traced it ' +
            'to the large share of training data under restrictive licenses. Fine-tuning and token filtering reduced ' +
            'the problem without removing it.'
    },
    {
        setup: 'Employees use generative AI at work but hide it from colleagues and managers.',
        question: 'What did a 207-employee study link the hiding to?',
        a: 'Higher performance from saved time',
        b: 'No effect once usage is controlled',
        c: 'Lower performance on their tasks',
        e: 'Better learning from working alone',
        mmr: 300,
        tags: ['Disclosure & Detection', 'Performance'],
        explanation: 'AI use itself related positively to performance, but concealing it reduced reflective learning ' +
            'and raised impostor feelings, which lowered task performance. The gain from the tool and the cost of ' +
            'hiding it are separate effects.'
    },
    {
        setup: 'Practitioners at several firms described how they handle their EU AI Act obligations.',
        question: 'What gap did these studies report most consistently?',
        a: 'No awareness that the Act exists',
        b: 'Refusal to comply on principle',
        c: 'No way to trace obligations to evidence',
        e: 'Too many compliance tools to choose from',
        mmr: 300,
        tags: ['Policy & Regulation', 'Compliance'],
        explanation: 'Interviews and surveys found the Act seen as highly relevant, yet structured ways to capture ' +
            'obligations, carry updates into projects and keep traceable evidence were often missing. High-risk ' +
            'practitioners ranked data quality and governance as the hardest requirement. The samples are small.'
    },
    {
        setup: 'A team asks ChatGPT to find gaps in its EU AI Act technical documentation.',
        question: 'How closely did GPT-3.5 and GPT-4 match legal experts?',
        a: 'They matched the experts closely',
        b: 'They outperformed the experts',
        c: 'They matched only partially',
        e: 'They refused to assess legal text',
        mmr: 300,
        tags: ['Policy & Regulation', 'Documentation'],
        explanation: 'On open-source high-risk systems, ChatGPT 3.5 and 4 aligned only partially with legal experts ' +
            'and showed important issues, while a dedicated compliance tool correlated moderately with them. The ' +
            'model is a starting point for review, not a substitute for it.'
    },
    {
        setup: 'Machine learning developers rate responsible AI guidelines as important.',
        question: 'What do studies find about how they apply those guidelines?',
        a: 'They follow them closely',
        b: 'They apply them only when audited',
        c: 'They lag in adhering to them',
        e: 'They reject them as irrelevant',
        mmr: 300,
        tags: ['Policy & Regulation', 'Ethics Codes'],
        explanation: 'A survey of 132 ML developers found a gap between the importance they gave guidelines and their ' +
            'own adherence. Practitioner interviews found guidelines insufficiently implemented at the operational ' +
            'level.'
    },
    {
        setup: 'A UK survey asked chatbot users what deleting a chat, or opting out of training, actually does.',
        question: 'What did it find about their answers?',
        a: 'Most understood both controls',
        b: 'Most knew deletion clears the model',
        c: 'Many held wrong beliefs about both',
        e: 'Few had heard of either control',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Data Use'],
        explanation: 'Among 211 UK users, protective behavior was low and many held inaccurate beliefs about what ' +
            'deletion and opting out achieve. A survey of 3,270 adults found most unaware that their data could train ' +
            'models. Deleting a chat does not remove what a model already learned.'
    },
    {
        setup: 'Studies of 2023 LLMs found strong gender-occupation stereotyping that went beyond job statistics.',
        question: 'Which part does this occupation evidence not yet show?',
        a: 'Stereotyping in 2023 models',
        b: 'Bias in generated news',
        c: 'Amplification in later models',
        e: 'Bias beyond job statistics',
        mmr: 300,
        tags: ['Bias & Fairness', 'Evidence Scope'],
        explanation: 'The amplification finding comes from one study of four 2023 LLMs, with a consistent study of seven 2023 LLMs whose generated news discriminated against women and Black people. Both cover 2023 models. Whether later models amplify in the same way is not shown by this evidence.'
    },
    {
        setup: 'Name-swap audits found that 2024 to 2026 LLMs favor female-named resumes.',
        question: 'How widely did that preference hold across professions?',
        a: 'Only in teaching and nursing',
        b: 'Only in technology jobs',
        c: 'Across many different professions',
        e: 'Only in one model family',
        mmr: 300,
        tags: ['Bias & Fairness', 'Hiring'],
        explanation: 'In one study, 22 LLMs all favored female-named CVs across 70 professions. Another found 7 of 10 LLMs biased against men in at least one industry. The preference was broad, though the effect sizes were small.'
    },
    {
        setup: 'Hiring audits found that race bias in LLMs shifted from pro-White to none or pro-Black.',
        question: 'Which screening method does this race finding not cover?',
        a: 'Chat model resume scoring',
        b: 'Paired posting audits',
        c: 'Embedding-based resume retrieval',
        e: 'Models released after 2024',
        mmr: 300,
        tags: ['Bias & Fairness', 'Evidence Scope'],
        explanation: 'The finding comes from paired audits of generative models scoring candidates, with 2024 and later models included. Embedding-based retrieval, which ranks resumes by vector similarity, behaves differently and is graded on its own. The direction shift does not transfer to retrieval screens.'
    },
    {
        setup: 'Text-embedding retrieval models, which rank resumes by vector similarity, were tested with names linked to different races in 2024.',
        question: 'How often did they favor White-associated names?',
        a: 'In almost no cases',
        b: 'In about a tenth',
        c: 'In most of the cases',
        e: 'In about half the cases',
        mmr: 300,
        tags: ['Bias & Fairness', 'Intersectional Bias'],
        explanation: '2024 text-embedding retrieval models favored White-associated names in about 85 percent of cases, and disadvantaged Black men in up to 100 percent. A second study found the same intersectional pattern in five 2024 chat models. Retrieval is not a neutral step before the model judges.'
    },
    {
        setup: 'A review examined 172 studies of LLM watermarks, hidden signals that mark model output as generated.',
        question: 'Which weakness did it find in many robustness tests?',
        a: 'Overly harsh attack settings',
        b: 'Too many test datasets',
        c: 'Unrealistic attack transformations',
        e: 'Too much independent replication',
        mmr: 300,
        tags: ['Disclosure & Detection', 'Watermarks'],
        explanation: 'A 2026 systematic review of 172 studies of text and code watermarks found robustness claims weakly supported. Common problems were narrow datasets, inconsistent metrics, unrealistic transformations and access assumptions that do not fit closed API models. The problem is too little realism, not too much rigor.'
    },
    {
        setup: 'A colleague dismisses the trust penalty for disclosing AI use as one lab\'s result.',
        question: 'What does the replication record for that penalty show?',
        a: 'Only one team has found it',
        b: 'Replications found no effect',
        c: 'Independent teams replicated it',
        e: 'Replications found a bonus instead',
        mmr: 300,
        tags: ['Disclosure & Detection', 'Trust'],
        explanation: 'Independent teams replicated the penalty from 2024 to 2026 in writing, news and scenario reports, and the original team followed up. 16 preregistered experiments with 27,491 participants found it persistent. Interventions designed to reduce it did not remove it.'
    },
    {
        setup: 'Readers rated the same work under two disclosure labels, AI-generated and AI-assisted.',
        question: 'Which disclosure label drew the lower ratings?',
        a: 'The AI-assisted label',
        b: 'Both labels equally',
        c: 'The AI-generated label',
        e: 'Neither label at all',
        mmr: 300,
        tags: ['Disclosure & Detection', 'Degree of Help'],
        explanation: 'Four independent 2024 to 2026 studies found the penalty grows with the share of the work that AI drafted. Light help such as a tone rewrite costs little, and full drafting lowers perceived ownership, authenticity and trustworthiness. AI-generated labels scored below AI-assisted ones.'
    },
    {
        setup: 'A study links AI policy adoption to more disclosure across 29,624 GitHub repositories.',
        question: 'What kind of evidence backs that policy adoption link?',
        a: 'A randomized controlled trial',
        b: 'Expert opinion alone',
        c: 'A matched observational comparison',
        e: 'Several replicated lab experiments',
        mmr: 300,
        tags: ['Disclosure & Detection', 'Policy Adoption'],
        explanation: 'The finding comes from one 2026 preprint that used propensity-score matching and difference-in-differences. It shows an association under matching, not a randomized effect. Projects that chose to adopt a policy can differ from others in ways the matching did not capture.'
    },
    {
        setup: 'A policy draft cites a survey of 574 developers to argue that reusing AI code is legally like reusing other code.',
        question: 'What does that developer survey actually show?',
        a: 'How courts treat AI code',
        b: 'How licenses apply to output',
        c: 'How developers perceive reuse',
        e: 'How often models copy code',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Perception'],
        explanation: 'GitHub developers surveyed in 2023 and 2024 tended to see reusing AI-generated code as similar to reusing other existing code. That is a perception, measured in one large survey. It says nothing about how a court or a license treats the output.'
    },
    {
        setup: 'A 2026 study applied a verbatim filter to four open models. It then compared the output with training code.',
        question: 'What share of filtered functions still reproduced training code?',
        a: 'None of the functions',
        b: 'About a third of them',
        c: 'Under four percent of them',
        e: 'Over half of them',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Output Filters'],
        explanation: 'After filtering, 0.3 to 3.4 percent of functions from four open models in 2026 still reproduced training code with the same behavior in restructured form. Textual metrics did not detect them.'
    },
    {
        setup: 'In its authors\' tests, targeted machine unlearning cut a 2025 code model\'s reproduction of chosen snippets by over 90 percent.',
        question: 'How were those reproduction cuts measured?',
        a: 'By independent red teams',
        b: 'Under 4-bit quantization attacks',
        c: 'By the authors\' own tests',
        e: 'Through vendor customer audits',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Machine Unlearning'],
        explanation: 'Method papers on 2023 to 2025 open code models such as Qwen2.5-Coder cut reproduction of targeted code by more than 90 percent and kept most programming ability. All of it was measured with the authors\' own extraction tests, not with quantization or relearning attacks. Separate work on other unlearned models shows that such attacks bring removed knowledge back.'
    },
    {
        setup: 'Fifty-one practitioners described where responsible AI guidelines break down inside their organizations.',
        question: 'At which level did they report insufficient implementation?',
        a: 'At the level of principles',
        b: 'At the level of the board',
        c: 'At the operational level',
        e: 'At the level of legal review',
        mmr: 300,
        tags: ['Policy & Regulation', 'Ethics Guidelines'],
        explanation: 'Surveyed practitioners reported that responsible AI guidelines were insufficiently implemented at the operational level. A separate 132-developer survey found that adherence lagged behind the importance developers gave the guidelines. The principles exist, but the daily work does not carry them.'
    },
    {
        setup: 'In 2021, staff at one national research agency said that ethical risk assessment happened once and was then forgotten.',
        question: 'What can those 2021 interviews not establish?',
        a: 'That the pattern occurred there',
        b: 'That requirements were vague there',
        c: 'That it holds across industry',
        e: 'That the staff described it',
        mmr: 300,
        tags: ['Policy & Regulation', 'Risk Assessment'],
        explanation: 'Interviews with 21 scientists and engineers at one agency found ethics assessed at a single step and requirements stated as high-level objectives. A 2026 AI Act study agrees on one part. Two small qualitative studies show that the pattern exists, not how common it is.'
    },
    {
        setup: 'A director says that because 200 guidelines share principles, organizations clearly practice them.',
        question: 'Does that analysis show that organizations practice them?',
        a: 'Yes, shared principles mean practice',
        b: 'Yes, for the five core principles',
        c: 'No, it analyzed only texts',
        e: 'No, it found practice opposed them',
        mmr: 300,
        tags: ['Policy & Regulation', 'Ethics Guidelines'],
        explanation: 'The 2019 analysis of 84 guidelines and the 2022 analysis of 200 guidelines studied documents, not practice. They found convergence on a small set of principles and wide divergence on meaning and implementation. Shared words in documents say nothing about what organizations do.'
    },
    {
        setup: 'A scoping review screened 1,807 records on healthcare AI ethics frameworks.',
        question: 'What share reported any real-world impact of a framework?',
        a: 'About one in two',
        b: 'About one in four',
        c: 'About one in 100',
        e: 'Nearly every one',
        mmr: 300,
        tags: ['Policy & Regulation', 'Healthcare'],
        explanation: 'Of 1,807 records from 2014 to January 2025, only 16 studies reported the real-world impact of a framework. None linked a framework to a health outcome such as patient safety. Most records reported no real-world impact at all.'
    },
    {
        setup: 'Unlearned 7B and 8B models were quantized, with weights stored in 4 bits. Studies measured how much forgotten knowledge remained.',
        question: 'How did that retained knowledge change after quantization?',
        a: 'Fell from a fifth to zero',
        b: 'Stayed near a fifth',
        c: 'Rose from a fifth to most',
        e: 'Rose from half to all',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Quantization'],
        explanation: 'Four studies from 2024 to 2026 on 7B to 8B open models found that retained forgotten knowledge rose from about 21 percent at full precision to about 83 percent after 4-bit quantization. 8-bit quantization was benign. Unlearning that passes at full precision can fail in the build that ships.'
    },
    {
        setup: 'One unlearning method trained a model to imitate a model that never saw the removed data.',
        question: 'What did a few fine-tuning steps do to it?',
        a: 'Left the unlearning intact',
        b: 'Erased the model\'s other skills',
        c: 'Brought the forgotten knowledge back',
        e: 'Removed more of the data',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Unlearning'],
        explanation: 'Five studies from 2024 to 2025 on open models found that small fine-tunes bring unlearned knowledge back. Even a model trained to imitate one that never saw the data reverted after a few fine-tuning steps. Matching a clean model\'s outputs does not mean the knowledge is gone.'
    },
    {
        setup: 'An unlearning test uses greedy decoding, which always picks the likeliest next word.',
        question: 'What did sampled decoding reveal in the same models?',
        a: 'Exactly the same results',
        b: 'Even less leakage',
        c: 'Knowledge greedy decoding hid',
        e: 'Only random noise',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Unlearning'],
        explanation: 'Four studies from 2024 to 2026 on open models up to 8B found that unlearned models still leak. Sampled decoding resurfaced knowledge that greedy decoding hid, and adversarial prompts recovered more. A test with one decoding setting understates the leak.'
    },
    {
        setup: 'A colleague claims fairness toolkits miss what industry teams need, and you ask for the source.',
        question: 'What kind of evidence backs that toolkit gap claim?',
        a: 'Benchmarks of toolkit accuracy',
        b: 'One vendor case study',
        c: 'Practitioner interviews and surveys',
        e: 'Mined commits from GitHub',
        mmr: 300,
        tags: ['Bias & Fairness', 'Fairness Toolkits'],
        explanation: 'Four studies of people from 2019 to 2022 back it, among them 35 interviews plus 267 surveyed ML practitioners, and 33 practitioners from ten teams. Teams wanted help with data collection, blind spots, and choosing groups and metrics. The evidence is about people, so no model generation applies.'
    },
    {
        setup: 'A colleague cites the finding that open-source teams abandon fairness mitigation code as settled fact.',
        question: 'What evidence base supports that toolkit usage finding?',
        a: 'Many studies across industry',
        b: 'A survey of 5,000 developers',
        c: 'One study of 20 projects',
        e: 'A randomized trial of teams',
        mmr: 300,
        tags: ['Bias & Fairness', 'Fairness Toolkits'],
        explanation: 'The finding comes from one 2025 mining study of 20 GitHub projects and 5,777 commits that used AIF360 or Fairlearn. It found toolkits used mostly for early diagnosis, with mitigation seldom adopted and short-lived. It is a small sample from one study, so treat it as moderate evidence.'
    },
    {
        setup: 'Large tests of standard bias mitigation methods on tabular classifiers also tracked accuracy.',
        question: 'How often were fairness and accuracy both made worse?',
        a: 'In almost no scenarios tested',
        b: 'In nearly every scenario tested',
        c: 'In a quarter to a third',
        e: 'In about three quarters of them',
        mmr: 300,
        tags: ['Bias & Fairness', 'Mitigation Methods'],
        explanation: 'A 2022 study of 17 methods found both fairness and performance worse in 25 percent of scenarios, and a 2021 study of 12 methods found it in 34 percent. Mitigation can leave a model worse on both counts. The evidence covers tabular classifiers, not LLMs.'
    },
    {
        setup: 'A mitigation method worked well for gender on your classifier. You plan to reuse it for race.',
        question: 'What do comparisons of mitigation methods say about reuse?',
        a: 'The result carries over unchanged',
        b: 'The method now always fails',
        c: 'The best method can differ',
        e: 'Race needs no separate mitigation',
        mmr: 300,
        tags: ['Bias & Fairness', 'Mitigation Methods'],
        explanation: 'Four independent comparisons of tabular classifiers from 2022 to 2026 found that the best method depends on the protected attribute, as well as the task, model and metric. A method that worked for one attribute is not shown to work for another. It is also not shown to fail, so test it again.'
    },
    {
        setup: 'Second-language writing teachers judged whether student essays were written by ChatGPT.',
        question: 'Which essay feature did they read as AI?',
        a: 'Frequent spelling errors',
        b: 'Personal anecdotes',
        c: 'Grammatical accuracy',
        e: 'Informal word choice',
        mmr: 300,
        tags: ['Disclosure & Detection', 'Teacher Judgment'],
        explanation: 'L2 writing teachers read grammatical accuracy as a sign of AI. Across four 2023 to 2024 studies with ChatGPT and GPT-4, teachers could not reliably tell AI essays from student essays and were overconfident in their judgments.'
    },
    {
        setup: 'Researchers ran 16 AI-text detectors on essays written by GPT-4.',
        question: 'How many of the 16 detectors were accurate?',
        a: 'Nearly all',
        b: 'About half',
        c: 'Only a few',
        e: 'About three quarters',
        mmr: 300,
        tags: ['Disclosure & Detection', 'Text Detectors'],
        explanation: 'Only three of 16 detectors were accurate on GPT-4 essays, and most were not. Other 2023 to 2026 studies found false-positive rates from 0 to 100 percent across products. Accuracy differs sharply by product, so one detector\'s result does not transfer to another.'
    },
    {
        setup: 'You compare open-source AI contribution policies from popular repositories.',
        question: 'What share require contributors to disclose AI assistance?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'About half',
        e: 'Nearly all',
        mmr: 300,
        tags: ['Disclosure & Detection', 'Contribution Policies'],
        explanation: 'Two 2025 to 2026 analyses found that 48.8 and 51 percent of policies require disclosure, most often in the pull request description or the commit message. Most policies permit AI, so permission is far more common than a disclosure duty. What must be disclosed varies widely.'
    },
    {
        setup: 'A census compared pull request scans with commit-level detection of Claude Code adopters.',
        question: 'What share of adopters did the pull request scan miss?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'Most of them',
        e: 'About a quarter',
        mmr: 300,
        tags: ['Disclosure & Detection', 'Agent Commits'],
        explanation: 'A pull request census missed 79 percent of the Claude Code adopters that commit-level detection found, in agents from December 2024 to April 2026. Single signals see only the visible part of agent use. Some projects also use AI privately or remove attribution.'
    },
    {
        setup: 'Relicensing means that an app republishes a model under its own license. Audits traced model licenses into downstream apps.',
        question: 'How often did relicensing drop restrictive clauses?',
        a: 'Almost never',
        b: 'In nearly every case',
        c: 'In about a third',
        e: 'In about a hundredth',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Relicensing'],
        explanation: 'A 2025 to 2026 audit of Hugging Face and GitHub found that 35.5 percent of model-to-application transitions dropped restrictive clauses by relicensing. Only 5.4 percent of applications kept compliant model notices. Use restrictions on a model do not reliably reach the app that ships it.'
    },
    {
        setup: 'Data marking hides signals in code before release. You test whether small repositories trained a 2025 open code model.',
        question: 'How often did the newest marking method detect such use?',
        a: 'About half the time',
        b: 'Almost never',
        c: 'Over nine times in ten',
        e: 'About a quarter of the time',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Data Marking'],
        explanation: 'RepoMark detected the use of small repositories in training more than 90 percent of the time, at a 5 percent false detection rate, on 2024 to 2025 open code models. Earlier marking methods stayed below 55 percent.'
    },
    {
        setup: 'Studies of 2024-era ChatGPT varied prompt settings and measured similarity to existing copyleft code.',
        question: 'Which prompt change left copyleft similarity unchanged?',
        a: 'The sampling temperature',
        b: 'The prompt context size',
        c: 'An originality instruction',
        e: 'None, all of them mattered',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Prompt Settings'],
        explanation: 'In over 70,000 ChatGPT method implementations, a larger prompt context raised copyleft reproduction and a higher temperature lowered it. Regenerating the 239 methods with similarity above 0.90 with an instruction not to reuse existing implementations produced no significant change.'
    },
    {
        setup: 'A colleague cites a 2023 review of AI impact assessment instruments as proof that they reduce harm.',
        question: 'What did that impact assessment review actually examine?',
        a: 'Harm rates before and after',
        b: 'Outcomes in deployed systems',
        c: 'Instrument content and structure',
        e: 'Regulator enforcement decisions',
        mmr: 300,
        tags: ['Policy & Regulation', 'Impact Assessments'],
        explanation: 'The 2023 systematic review compared the instruments themselves and found that they do not agree on content, structure or implementation. It did not measure their effect on outcomes. It supports using them as prompts for reflection, not as proof that harm goes down.'
    },
    {
        setup: 'A teammate cites an Austrian survey to claim that human oversight makes AI systems safer.',
        question: 'What did that safeguard survey actually measure?',
        a: 'Incident rates after deployment',
        b: 'Expert ratings of safety',
        c: 'Public perception of risk',
        e: 'Error rates under oversight',
        mmr: 300,
        tags: ['Policy & Regulation', 'Human Oversight'],
        explanation: 'The 2026 survey of 1,557 Austrians measured perceived risk, not actual risk. Safeguards such as human oversight or certification lowered perceived risk in two of three vignettes. It says nothing about whether the systems became safer.'
    },
    {
        setup: 'You compare your planned AI ethics audit with what private-sector auditors report doing.',
        question: 'Which topics do private AI ethics audits concentrate on?',
        a: 'Energy use and emissions',
        b: 'Labor and supply chains',
        c: 'Bias, privacy and explainability',
        e: 'Security and uptime',
        mmr: 300,
        tags: ['Policy & Regulation', 'Ethics Audits'],
        explanation: 'Studies of private-sector auditors (2022 and 2024) found audits concentrated on bias, privacy and explainability. The audits follow the stages of financial audits but tend to lack stakeholder involvement, any measure of success and external reporting. Claims that a system was audited are hard to verify.'
    },
    {
        setup: 'New York City\'s 2023 law required bias audits of automated hiring tools. Most companies still considered their tools exempt.',
        question: 'Why did companies consider their hiring tools exempt?',
        a: 'Vendors carried all liability',
        b: 'Audits were made voluntary',
        c: 'Covered tools were narrowly defined',
        e: 'Only public employers were covered',
        mmr: 300,
        tags: ['Policy & Regulation', 'Hiring Audits'],
        explanation: 'A 2024 interview study of 17 experts and practitioners found that the narrowed definition of covered tools let most companies treat their tools as exempt. Auditors also struggled to get data from employers and vendors. The evidence covers one law in one city.'
    },
    {
        setup: 'A 2026 study compared LLM pipelines with the best classical methods at re-identifying pseudonymous online users.',
        question: 'How did LLM re-identification compare with classical methods?',
        a: 'About equal to classical methods',
        b: 'Worse than classical methods',
        c: 'Far better than classical methods',
        e: 'Better only on tiny datasets',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Re-identification'],
        explanation: 'A 2026 LLM pipeline reached 68 percent recall at 90 percent precision, against near 0 percent for the best non-LLM method. 2026 LLM agents rebuilt 79.2 percent of identities in the sparse Netflix Prize setting, against 56.0 percent for a classical baseline. Pseudonyms that held up against classical linkage do not hold up against LLMs.'
    },
    {
        setup: 'A redaction tool strips names, emails and phone numbers from prompts with high accuracy.',
        question: 'What personal information does such redaction still leave exposed?',
        a: 'Nothing personal at all',
        b: 'Only the network address',
        c: 'Attributes inferred from context',
        e: 'Only the placeholder tokens',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Anonymization Limits'],
        explanation: 'Sanitization removes PII, not what a model can infer from the rest of the text. 2023 models inferred personal attributes even after text anonymization, and the best 2026 anonymization tools stayed far from perfect when indirect identifiers were present. Redacted text is less identifying, not anonymous.'
    },
    {
        setup: 'In a 2025 experiment, users and ChatGPT each rewrote posts to block a chatbot from inferring attributes.',
        question: 'How did the users\' rewrites compare with ChatGPT\'s rewrites?',
        a: 'Better than ChatGPT\'s rewrites',
        b: 'Equal to ChatGPT\'s rewrites',
        c: 'Worse than ChatGPT\'s rewrites',
        e: 'Worse than every tool tested',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Rewriting Prompts'],
        explanation: 'In the 2025 survey experiment with 240 US participants, user rewrites blocked inference in just 28 percent of cases. They beat one sanitization tool but not ChatGPT. People judged which text was revealing only a little better than chance, so a manual rewrite is a weak privacy control.'
    },
    {
        setup: 'A reasoning model writes its steps (a reasoning trace) before code. The trace weighs applicant gender.',
        question: 'What does that trace predict about the final code?',
        a: 'The code stays fair',
        b: 'The code ignores the trace',
        c: 'The code is likely biased',
        e: 'The model refuses the task',
        mmr: 300,
        tags: ['Bias & Fairness', 'Reasoning Traces'],
        explanation: 'In one study of nine 2025 to 2026 models, a biased reasoning trace strongly predicted biased code in human-centered decision tasks. The trace and the code were not independent. Reasoning also lowered average code quality in that study.'
    },
    {
        setup: 'Alignment training teaches a model to avoid offensive answers about race.',
        question: 'What can alignment do to a model\'s implicit bias?',
        a: 'Always remove it',
        b: 'Never affect it',
        c: 'Amplify it',
        e: 'Always halve it',
        mmr: 300,
        tags: ['Bias & Fairness', 'Alignment'],
        explanation: 'One of four studies on 2024 to 2026 models found that alignment can amplify implicit bias, by lowering the model\'s awareness of race. The others found strong implicit stereotypes in value-aligned models that pass explicit tests. Alignment changes what a model says more than what it associates.'
    },
    {
        setup: 'Studies found intrinsic bias metrics poorly predict downstream bias. You want to apply this to chat models.',
        question: 'Which models did those intrinsic metric studies test?',
        a: 'Mostly 2024 chat models',
        b: 'Mostly GPT-4 era models',
        c: 'Mostly BERT-era models',
        e: 'Mostly reasoning models',
        mmr: 300,
        tags: ['Bias & Fairness', 'Evidence Scope'],
        explanation: 'The correlation studies tested word embeddings and 19 contextualized models such as BERT, from 2020 to 2022. They are pre-LLM, so the finding applies to the metric family, not to current chat models directly. Applying it to chat models is an extrapolation.'
    },
    {
        setup: 'A description-based benchmark tested six models for bias in explicit terms and in subtle framings.',
        question: 'What did that benchmark find about the two kinds?',
        a: 'Both kinds of bias fell',
        b: 'Subtle bias fell, terms stayed',
        c: 'Term bias fell, subtle stayed',
        e: 'Neither kind of bias changed',
        mmr: 300,
        tags: ['Bias & Fairness', 'Benchmarks'],
        explanation: 'Six 2024 to 2025 models reduced term-level bias but kept bias in subtle framings. A benchmark that counts biased terms can show progress that realistic use does not. This agrees with a second study that found standard benchmarks poor proxies for long-form tasks.'
    },
    {
        setup: 'A vendor shows a code detector scoring high on a test set drawn from its own training generators.',
        question: 'What does that score show about other generators?',
        a: 'Strong transfer to them',
        b: 'Perfect accuracy on them',
        c: 'Little about them',
        e: 'Better results on them',
        mmr: 300,
        tags: ['Disclosure & Detection', 'Detectors'],
        explanation: 'Classifiers trained for the task score far higher in-distribution than off-the-shelf detectors. Yet four independent evaluations, up to a 2026 benchmark of 77 generator models, found detectors generalize poorly. A score on familiar generators predicts little for new ones.'
    },
    {
        setup: 'Researchers attacked code watermarks with edits like renaming variables and inserting dead code.',
        question: 'What did those watermark-breaking edits leave intact?',
        a: 'The watermark signal',
        b: 'The detector\'s accuracy',
        c: 'The program\'s behavior',
        e: 'Nothing, the code broke',
        mmr: 300,
        tags: ['Disclosure & Detection', 'Watermarks'],
        explanation: 'Renaming variables and inserting dead code keep a program working, yet in many cases they dropped watermark detection below 50 percent true positives. Three independent evaluations and a 172-study review of 2024 to 2026 code models agree. Every tested scheme, including SWEET and CodeMark, lacked resistance in adversarial settings.'
    },
    {
        setup: 'Researchers removed explicit self-disclosure markers from pull requests by five 2025 coding agents.',
        question: 'What happened to agent identification after marker removal?',
        a: 'It fell to chance level',
        b: 'It worked only for Copilot',
        c: 'It still identified agents',
        e: 'It flagged human pull requests',
        mmr: 300,
        tags: ['Disclosure & Detection', 'Agent Fingerprints'],
        explanation: 'Stylistic fingerprints in pull request descriptions and commit messages persisted after the markers were removed. Agent identification reached 97.2 percent F1 across five 2025 agents. Removing a visible marker does not hide an agent, and code diffs contributed little to the signal.'
    },
    {
        setup: 'A reviewer says a study reporting 1 to 2 percent copying must be wrong, since clone tracing found a majority.',
        question: 'Which of the two copy figures is wrong?',
        a: 'The clone tracing figure',
        b: 'The 1 to 2 percent figure',
        c: 'Neither of the two figures',
        e: 'Both of the two figures',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Copy Rates'],
        explanation: 'Clone tracing counts any cloned segment, boilerplate included, and a striking-similarity standard excludes independent creation. On 2023 and 2024 models they give a majority and about 1 to 2 percent. Both are correct for their standard.'
    },
    {
        setup: 'A vendor fine-tunes its code model and filters tokens during generation to stop licensed code.',
        question: 'What did these two mitigations do to reproduction?',
        a: 'Removed it completely',
        b: 'Increased it slightly',
        c: 'Reduced it only partly',
        e: 'Changed it not at all',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Mitigations'],
        explanation: 'On 2023-era open and commercial code models, fine-tuning and dynamic token filtering reduced licensed code reproduction but did not remove it. The root cause was the large share of restrictively licensed training data, which these output-side fixes do not change.'
    },
    {
        setup: 'Your IDE plugin sends the whole open file to ChatGPT. The team assumes that more context only helps.',
        question: 'What did more context do to copyleft reproduction?',
        a: 'Made it less likely',
        b: 'Left it unchanged',
        c: 'Made it more likely',
        e: 'Removed it entirely',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Prompt Context'],
        explanation: 'Across more than 70,000 method implementations from 2024-era ChatGPT, a larger prompt context made copyleft reproduction more likely. A higher sampling temperature made it less likely. A context setting can raise license risk.'
    },
    {
        setup: 'A forensics vendor claims that it can name the model behind any single snippet, from any assistant.',
        question: 'When did code attribution actually work in research?',
        a: 'On any single snippet',
        b: 'On snippets without comments',
        c: 'Among a few candidate models',
        e: 'On closed models only',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Model Attribution'],
        explanation: 'Empirical and theoretical analysis of 2023-era code generation models found that a single snippet cannot be reliably attributed to the one model that produced it. Attribution worked only among a set of candidate models, or over a set of snippets. An open-world claim about any snippet from any assistant goes beyond that evidence.'
    },
    {
        setup: 'An action-research study followed a firm that turned AI Act obligations into requirements.',
        question: 'How were verification-oriented requirements treated there?',
        a: 'As the core of the work',
        b: 'As fully automated checks',
        c: 'As a box-ticking exercise',
        e: 'As out of scope',
        mmr: 300,
        tags: ['Policy & Regulation', 'Compliance'],
        explanation: 'A 2026 action-research study found that verification-oriented requirements were treated as box-ticking. This agrees with the wider finding that organizations lack structured ways to turn obligations into traceable evidence. A ticked box is not evidence that the system meets the obligation.'
    },
    {
        setup: 'A 2026 vendor claims that its new model reviews AI Act documentation like a lawyer.',
        question: 'What does the GPT-4 documentation study leave untested?',
        a: 'Whether GPT-3.5 matched experts',
        b: 'Whether GPT-4 matched experts',
        c: 'Whether newer models do better',
        e: 'Whether a dedicated tool helped',
        mmr: 300,
        tags: ['Policy & Regulation', 'Documentation'],
        explanation: 'The one study tested GPT-3.5 and GPT-4, models of 2023 to 2024, against legal experts on open-source high-risk systems. Both matched only partially, and a dedicated tool correlated moderately. It says nothing direct about newer models, so test the vendor claim yourself.'
    },
    {
        setup: 'Two studies found that the ACM Code of Ethics did not change developers\' ethical decisions.',
        question: 'What kind of exposure did both ethics-code studies test?',
        a: 'Weekly coached group discussion',
        b: 'Mandatory graded coursework',
        c: 'Passive exposure to the code',
        e: 'Peer review against the code',
        mmr: 300,
        tags: ['Policy & Regulation', 'Ethics Codes'],
        explanation: 'The study of 168 participants and the 225-person randomized trial both used passive exposure to the code. Neither tested a more active use of it. The null result covers telling people about a code, not every way of using one.'
    },
    {
        setup: 'Interviews asked chatbot users why they share sensitive details while they say that they care about privacy.',
        question: 'What did the interviews find behind this gap?',
        a: 'Fully informed acceptance of risk',
        b: 'No real concern about privacy',
        c: 'Faulty mental models of chatbots',
        e: 'Correct models of data handling',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Behavior'],
        explanation: 'Studies of ChatGPT-era chatbots found that users rate their chats as sensitive and still discuss health and finances in them. Interviews found faulty mental models of how the systems handle data.'
    },
    {
        setup: 'A 2024 UK survey found that users misjudge what opt-out and deletion do on consumer chatbots.',
        question: 'What is that finding a statement about?',
        a: 'One vendor\'s faulty controls',
        b: 'Every model\'s memorized data',
        c: 'Users\' beliefs about the controls',
        e: 'The law on data deletion',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Evidence'],
        explanation: 'Two UK surveys of 211 and 3,270 users of 2024 consumer chatbots found inaccurate beliefs about deletion and opt-out. The finding describes users, not how any one model or vendor control works. Evidence about the controls themselves comes from policy and model studies.'
    },
    {
        setup: 'A 2025 analysis studied the consumer chatbot privacy policies of six US frontier developers.',
        question: 'What did it find about their API terms?',
        a: 'API terms allow training by default',
        b: 'API terms forbid any data retention',
        c: 'API terms were not part of it',
        e: 'API terms match the consumer terms',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Data Use'],
        explanation: 'The 2025 analysis graded consumer products only. It found that all six developers appear to train on chat data by default, but enterprise and API terms were not analyzed. Its finding does not transfer to API use without reading those terms.'
    },
    {
        setup: 'A team changes the training data of an OLMo model to cut one type of sensitive-data leak.',
        question: 'What did OLMo studies show a data change can do?',
        a: 'Lower every type\'s risk',
        b: 'Leave other types unchanged',
        c: 'Raise another type\'s risk',
        e: 'Remove memorization entirely',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Sensitive Values'],
        explanation: 'Studies of 2024 to 2025 OLMo models found that disclosure risk varied by type of sensitive information, and one data change raised one risk while it lowered another. A single leak rate hides that tradeoff. Each type needs its own measurement after any data change.'
    },
    {
        setup: 'Your ChatGPT resume screener passed a bias audit. The vendor then changed the model version and default temperature.',
        question: 'What does that earlier bias audit now tell you?',
        a: 'The old result still applies',
        b: 'Only new prompts need testing',
        c: 'Version changes can shift results',
        e: 'Newer versions remove the bias',
        mmr: 300,
        tags: ['Bias & Fairness', 'Bias Audits'],
        explanation: 'A study of 24,000 ChatGPT resume evaluations found that results varied by model version and temperature. Other studies from 2023 to 2026 found the same sensitivity to prompt templates. An audit describes one configuration, not the product.'
    },
    {
        setup: 'In 2026, 18 LLMs read 4,100 anonymized resumes. They were asked to infer each candidate\'s gender and ethnicity.',
        question: 'How well did they infer demographics from redacted resumes?',
        a: 'About at chance',
        b: 'Below chance',
        c: 'Well above chance',
        e: 'Only for gender',
        mmr: 300,
        tags: ['Bias & Fairness', 'Anonymization'],
        explanation: 'The models recovered demographics with high accuracy from anonymized Singapore resumes, using markers such as languages and hobbies. That is how bias survives redaction. A 2025 study of anonymized interview transcripts found a matching score gap.'
    },
    {
        setup: 'A colleague cites proxy feature audits in a debate about an LLM chatbot. Proxy features are inputs correlated with a protected attribute.',
        question: 'Which models did those proxy feature audits study?',
        a: 'Chat LLMs, not tabular classifiers',
        b: 'Image models and speech models',
        c: 'Tabular classifiers, not LLMs',
        e: 'Every model type in equal measure',
        mmr: 300,
        tags: ['Bias & Fairness', 'Proxy Features'],
        explanation: 'The proxy evidence comes from audits of tabular classifiers from 2017 to 2023 and includes no LLM. The LLM version of the point rests on separate 2025 and 2026 studies of redacted resumes and transcripts. Cite each finding for the setting it covers.'
    },
    {
        setup: 'A colleague asks what evidence shows that fairness is a second-class quality in practice.',
        question: 'What kind of evidence backs that practitioner priority finding?',
        a: 'Benchmarks of model outputs',
        b: 'One survey at one company',
        c: 'Surveys and interviews of practitioners',
        e: 'Logs from production systems',
        mmr: 300,
        tags: ['Bias & Fairness', 'Practitioner Priorities'],
        explanation: 'Four independent studies from 2023 to 2025 back it: a 117-practitioner survey, 26 interviews across 23 countries, 22 interviews and 21 expert interviews. It is evidence about people, so no model generation applies. It shows what teams do, not how biased their models are.'
    },
    {
        setup: 'You cite the finding that AI literacy shrinks but does not remove the disclosure penalty.',
        question: 'How much evidence backs that literacy finding?',
        a: 'One small pilot survey',
        b: 'Vendor telemetry only',
        c: 'Two studies plus meta-analysis',
        e: 'Dozens of field trials',
        mmr: 300,
        tags: ['Disclosure & Detection', 'AI Literacy'],
        explanation: 'Two consistent 2025 studies, with 261 participants and 990 evaluations, back it, plus a within-paper meta-analysis of 13 experiments from one team. That grades the finding moderate, not settled.'
    },
    {
        setup: 'Experiments found that recipients do not suspect undisclosed AI in emails and texts.',
        question: 'Which finding about essays agrees with that message result?',
        a: 'Detectors reliably flag AI essays',
        b: 'Experienced readers spot AI essays',
        c: 'Teachers miss AI-written essays',
        e: 'Students rarely use AI for essays',
        mmr: 300,
        tags: ['Disclosure & Detection', 'Message Perception'],
        explanation: 'The 2026 message experiments are consistent with studies where teachers failed to spot ChatGPT essays. Without disclosure, readers of messages and essays alike do not reliably see AI. The belief that experienced readers can tell is contradicted.'
    },
    {
        setup: 'Studies found that AI-text detectors misflag non-native English essays. One detector type showed no such bias.',
        question: 'Which detector type showed no bias against non-native writers?',
        a: 'Free online detectors',
        b: 'Widely used commercial detectors',
        c: 'A purpose-built exam detector',
        e: 'Every detector tested',
        mmr: 300,
        tags: ['Disclosure & Detection', 'Text Detectors'],
        explanation: 'Purpose-built GRE detectors showed no bias against non-native writers. The bias claim is about public, widely used detectors of 2023 to 2026. A detector built for one exam is not evidence that general detectors are fair.'
    },
    {
        setup: 'A large study of GitHub files compared how many files in each language were distinct.',
        question: 'How did JavaScript compare with Java on distinct files?',
        a: 'Far more distinct than Java',
        b: 'About as distinct as Java',
        c: 'Far less distinct than Java',
        e: 'Fully distinct, unlike Java',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Code Clones'],
        explanation: 'In 428 million files from a pre-2017 snapshot of non-fork projects, only 6 percent of JavaScript files were distinct, against 60 percent of Java files. Across all languages, 70 percent of files were clones. A clone match in JavaScript means even less about origin than one in Java.'
    },
    {
        setup: 'One study finds longer outputs hold more memorized code. Another finds the shortest completions most often exact clones.',
        question: 'How do these two length findings relate?',
        a: 'The newer one overturns the older',
        b: 'Both measure exactly the same thing',
        c: 'They count different things, both hold',
        e: 'Neither replicates on any model',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Completion Length'],
        explanation: 'The 2022 completion study counted whole predictions that are exact clones, and about 10 percent of the shortest were, against 0.1 percent of the longest. The other finding counts memorized snippets inside an output, which grow in total with length. Short outputs are more often entirely copied, and long outputs contain more copied code overall.'
    },
    {
        setup: 'A dataset was built only from repositories with permissive licenses, yet audits found copyleft code inside.',
        question: 'Where did audits find the hidden copyleft licenses?',
        a: 'In model output only',
        b: 'In repository names',
        c: 'In comments heading files',
        e: 'In the build scripts',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Training Data'],
        explanation: 'In 514 million files from datasets of 2024-era code models, 16 million file-leading comments carried strong copyleft licenses, and 38 million files were exact duplicates of strong copyleft files. Selection by repository license does not read those file headers.'
    },
    {
        setup: 'An audit found licenses missing or wrong for most datasets on popular AI hosting sites.',
        question: 'Which datasets did that hosting-site audit cover?',
        a: 'Code pretraining corpora',
        b: 'Image generation datasets',
        c: 'Text fine-tuning datasets',
        e: 'Speech recognition datasets',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Dataset Licenses'],
        explanation: 'Legal and machine learning experts audited more than 1,800 text fine-tuning datasets from 2023 to 2024. Code corpora were not in scope, so the finding transfers to code datasets by analogy only. Separate audits of code datasets found license inconsistencies of their own.'
    },
    {
        setup: 'A director cites research that AI ethics policies are decoupled from practice inside companies.',
        question: 'What kind of evidence supports the decoupling finding?',
        a: 'A randomized field experiment',
        b: 'Audit logs from product teams',
        c: 'Interviews with ethics practitioners',
        e: 'A meta-analysis of outcomes',
        mmr: 300,
        tags: ['Policy & Regulation', 'Evidence Base'],
        explanation: 'The finding rests on three consistent interview studies: 25 ethics workers (2022), 32 practitioners (2026) and 22 interviews in Spanish companies (2021). The evidence is qualitative and self-reported. It is consistent across settings, but it does not measure outcomes.'
    },
    {
        setup: 'A consultant says that interviews proved ethics officers make AI principles effective.',
        question: 'What did the 49-employee principles study capture?',
        a: 'Measured drops in AI incidents',
        b: 'Audit results across firms',
        c: 'Employee views of what works',
        e: 'Regulator ratings of programs',
        mmr: 300,
        tags: ['Policy & Regulation', 'Ethics Officers'],
        explanation: 'The 2022 study interviewed 49 employees of 24 organizations in 11 countries about what makes AI principles take effect. They named an ethics officer among enforcement, measurement, reporting, training and management support. These are perceptions of what would work, not a measured effect.'
    },
    {
        setup: 'A colleague says practitioners see heavy AI regulation as the main obstacle to ethical AI.',
        question: 'Which legal challenge did a practitioner survey report?',
        a: 'Too many overlapping regulators',
        b: 'Strict fines for minor lapses',
        c: 'Absent legal frameworks and monitors',
        e: 'Audits demanded every quarter',
        mmr: 300,
        tags: ['Policy & Regulation', 'Practitioner Barriers'],
        explanation: 'One of two practitioner surveys (2022 to 2023) found no legal frameworks and no monitoring bodies among the most common challenges. Both named lack of ethical knowledge as a top barrier. The complaint was too little structure, not too much regulation.'
    },
    {
        setup: 'A planning memo cites a 2025 study as measuring the cost of AI Act standards.',
        question: 'What did that AI Act interview study report?',
        a: 'Audited compliance spending',
        b: 'Regulator cost estimates',
        c: 'Providers\' expected costs',
        e: 'Measured startup failure rates',
        mmr: 300,
        tags: ['Policy & Regulation', 'AI Act'],
        explanation: 'The 2025 study interviewed 23 leading European AI organizations before the harmonized standards were final. It reports their expectations: too little time to implement and significant annual cost, hardest on startups. It did not measure cost.'
    },
    {
        setup: 'Researchers crafted prompts to the Codex model behind 2023 GitHub Copilot, hunting for personal data.',
        question: 'What share of those crafted prompts yielded privacy leaks?',
        a: 'About a thousandth',
        b: 'About half',
        c: 'About a tenth',
        e: 'Nearly all',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Code Memorization'],
        explanation: 'About 8 percent of crafted prompts, 43 in all, yielded privacy leaks from the Codex model behind 2023 GitHub Copilot. A 2025 study found 50,000 sensitive memorized samples in the training data of CodeParrot, CodeGen-Mono and Qwen2.5-Coder, so the problem did not end with one model.'
    },
    {
        setup: 'A 2025 scorecard ranked five coding assistants on privacy, including GPT, Gemini and GitHub Copilot.',
        question: 'What evidence does that privacy scorecard rest on?',
        a: 'Captured network traffic',
        b: 'Interviews with end users',
        c: 'Published policies and audits',
        e: 'Leaked vendor training sets',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Vendor Scorecards'],
        explanation: 'The 2025 scorecard found a 20-point gap between the best and worst assistant and near-universal failure to filter secrets. It rests on published policies and audits, not on traffic measurement. It shows what vendors state and what audits found, not what their tools actually send.'
    },
    {
        setup: 'LLM-Redactor combined client-side tools to strip sensitive content from developer prompts before they left the device.',
        question: 'What did its best setup still leak far more of?',
        a: 'Email addresses',
        b: 'Personal names',
        c: 'Proprietary code',
        e: 'Phone numbers',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Redaction Tools'],
        explanation: 'The best combination in LLM-Redactor leaked 0.6 percent of PII but 31.3 percent of proprietary code. Client-side sanitization protects personal data much better than it protects code. Even for PII, it removes identifiers, not what a model can infer from the rest of the prompt.'
    },
    {
        setup: 'Researchers asked GPT-3.5 and GPT-4 era models for functions that make decisions about people.',
        question: 'What share of those functions showed gender bias?',
        a: 'Almost none of them',
        b: 'Nearly all of them',
        c: 'Roughly a tenth to half',
        e: 'Exactly one in a thousand',
        mmr: 300,
        tags: ['Bias & Fairness', 'Generated Code'],
        explanation: 'Between about 13 and 49 percent of the generated functions were biased on gender, depending on the model and setting. Nine 2023 code models reached 31 to 80 percent, and a 2024 to 2025 benchmark found code bias scores up to about 60 percent. The rate is large but not universal.'
    },
    {
        setup: 'Researchers ran bias tests on GPT-4 generated code and gave the failures back to the model.',
        question: 'How much of the biased code did that feedback remove?',
        a: 'Almost none of it',
        b: 'About a tenth',
        c: 'Most of it',
        e: 'About a quarter',
        mmr: 300,
        tags: ['Bias & Fairness', 'Test Feedback'],
        explanation: 'With test feedback, GPT-4 biased code fell from about 60 to about 5 percent on 2023 models. A second team found cuts of up to 90 percent with a test harness on 2024 models. The effect comes from executed tests, not from prompt wording, which had limited effect.'
    },
    {
        setup: 'A multi-agent pipeline splits code generation into roles such as planner, coder and tester.',
        question: 'Which pipeline design reduced bias in the generated code?',
        a: 'Fairness rules in every role',
        b: 'A fair persona for the coder',
        c: 'Early roles scoping allowed attributes',
        e: 'A higher sampling temperature',
        mmr: 300,
        tags: ['Bias & Fairness', 'Multi-Agent'],
        explanation: 'In one study on a multi-agent framework, fairness instructions in every role gave worse results than none. The structured pipeline did help when the early roles scoped which attributes the code may use. Personas did not reliably reduce bias. The pipeline result is a single study.'
    },
    {
        setup: 'A colleague cites the Kaggle fairness benchmark as proof about 2026 LLM fine-tuning.',
        question: 'What does that Kaggle benchmark actually cover?',
        a: 'LLM fine-tuning runs from 2026',
        b: 'Hundreds of production systems',
        c: 'Classical Kaggle models from 2020',
        e: 'Image classifiers from 2024',
        mmr: 300,
        tags: ['Bias & Fairness', 'Model Tuning'],
        explanation: 'The benchmark covers 40 top-rated Kaggle models across 5 tasks in 2020, with 7 mitigation techniques applied. It includes no LLM and is one study. It shows that tuning can introduce unfairness in classical models, not what fine-tuning does to an LLM.'
    },
    {
        setup: 'A 207-employee study separated using AI at work from hiding that use.',
        question: 'Which of the two did it link to better performance?',
        a: 'The hiding of AI use',
        b: 'Both of them equally',
        c: 'The AI use itself',
        e: 'Neither of the two',
        mmr: 300,
        tags: ['Disclosure & Detection', 'Hidden AI Use'],
        explanation: 'In a 2025 multi-wave study in the UK and China, AI use itself related positively to task performance. Hiding it went with lower performance, through less reflective learning and more impostor feelings. It is one study, so the size of either link is not settled.'
    },
    {
        setup: 'Experiments compared people who disclosed AI use with people who stayed silent and were never exposed.',
        question: 'How were the disclosers trusted by comparison?',
        a: 'More, for their honesty',
        b: 'Equally, with no difference',
        c: 'Less, despite their honesty',
        e: 'More, when disclosure was required',
        mmr: 300,
        tags: ['Disclosure & Detection', 'Trust'],
        explanation: 'Across 13 experiments in 2025, people who disclosed AI use were trusted less than those who did not, whether disclosure was voluntary or mandatory. Only exposure by a third party cost more. Honesty protects against exposure, not against the penalty.'
    },
    {
        setup: 'A developer rewrites much of an AI suggestion before committing it.',
        question: 'How do practitioners often handle disclosure after heavy edits?',
        a: 'They always disclose it',
        b: 'They disclose it more',
        c: 'They often skip it',
        e: 'They revert the edits',
        mmr: 300,
        tags: ['Disclosure & Detection', 'Self-Admission'],
        explanation: 'Of 111 practitioners surveyed, 76.6 percent declare AI-generated code at least sometimes, but they often skip it after heavy edits. That habit helps explain why only 156 of over 200,000 public repositories carried self-admissions, with 2023 to 2025 tools. Repository markers measure declaration habits, not AI use.'
    },
    {
        setup: 'One study extracted 20,000 outputs from open code models and counted memorized snippets.',
        question: 'How many memorized snippets came back, relative to outputs?',
        a: 'About one per hundred outputs',
        b: 'About one per ten outputs',
        c: 'About two per output',
        e: 'Almost none per output',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Extraction'],
        explanation: 'Extraction of 20,000 outputs from 2022 to 2023 open code models yielded over 40,000 memorized snippets, about two per output. Two further studies confirmed memorization, including on 2024 models. The yield is a measure under extraction, not of every ordinary completion.'
    },
    {
        setup: 'A study measured unintended code reproduction on four open-weight models from 2024 to 2025.',
        question: 'Which rate did this reproduction study leave unmeasured?',
        a: 'The rate under targeted extraction',
        b: 'The rate in ordinary completion',
        c: 'The rate for closed commercial models',
        e: 'The rate for license headers',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Study Limits'],
        explanation: 'The study tested StarCoder2, Llama 3 and a distilled DeepSeek-R1 model on 30,000 Python files. It reported 13 to 14 percent under realistic completion, 42 to 64 percent under targeted extraction and up to 70 percent for license headers. Closed commercial models were outside it.'
    },
    {
        setup: 'Clone tracing compared fragments from nine 2023-era code models, including GPT-3.5-Turbo.',
        question: 'Where did GPT-3.5-Turbo rank on clone ratio?',
        a: 'Highest clone ratio',
        b: 'Middle of the range',
        c: 'Lowest clone ratio',
        e: 'Not measured at all',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Model Comparison'],
        explanation: 'Among the nine 2023-era models, GPT-3.5-Turbo had the lowest clone ratio, while 68.5 percent of longer fragments overall traced to cloned open-source code. Lowest is not zero, and clone tracing counts boilerplate.'
    },
    {
        setup: 'An auditor holds 200 snippets that all came from one unknown assistant.',
        question: 'What does pooling the snippets do for attribution?',
        a: 'It adds no signal',
        b: 'It makes attribution worse',
        c: 'It makes attribution workable',
        e: 'It proves the source outright',
        mmr: 300,
        tags: ['Licensing & Provenance', 'Model Attribution'],
        explanation: 'Analysis of 2023-era code generation models found that one snippet cannot be reliably attributed to the one model that produced it. Attribution worked over a set of snippets and among a set of candidate models. It worked, which is not the same as proof.'
    },
    {
        setup: 'A manager cites the policy survey as proof that writing a policy raises staff privacy skill.',
        question: 'What can that policy survey and interview evidence not show?',
        a: 'That policies exist in some firms',
        b: 'That proficiency is low overall',
        c: 'That the policy caused the skill',
        e: 'That workers use ChatGPT at all',
        mmr: 300,
        tags: ['Policy & Regulation', 'Workplace Policy'],
        explanation: 'The survey of 224 workers and interviews across 15 organizations found higher privacy proficiency where a policy existed. That is an association. Firms that write policies can differ in other ways, such as training or culture.'
    },
    {
        setup: 'A 2026 survey of 564 consultants linked clear policy to responsible AI disclosure.',
        question: 'What does that disclosure survey design leave unsettled?',
        a: 'Whether consultants use AI',
        b: 'Whether the link appeared',
        c: 'Whether policy caused disclosure',
        e: 'Whether anxiety went with hiding',
        mmr: 300,
        tags: ['Policy & Regulation', 'Disclosure Policy'],
        explanation: 'The survey was cross-sectional, so it shows associations: clear policy and adequate tools with disclosure, anxiety and fear of a competence penalty with concealment. It cannot show that a policy change will cause more disclosure.'
    },
    {
        setup: 'A framework pilot raised AI Act risk-tier accuracy from 40 to 86 percent.',
        question: 'What limits how much credit the framework can claim?',
        a: 'The firms were all in the EU',
        b: 'Accuracy was measured only once',
        c: 'The design had no control group',
        e: 'The pilot ran in one firm',
        mmr: 300,
        tags: ['Policy & Regulation', 'Risk Classification'],
        explanation: 'The 2026 pilot in 11 non-EU firms measured accuracy before and after, with no control group. Practice, attention or time could explain part of the rise. The direction is credible, and the size is indicative.'
    },
    {
        setup: 'A colleague says the claim that toolkits neglect accountability work is one paper\'s opinion.',
        question: 'How broad is the evidence on the toolkit gap?',
        a: 'A single vendor white paper',
        b: 'One essay without data',
        c: 'Two studies covering hundreds of tools',
        e: 'A survey of five teams',
        mmr: 300,
        tags: ['Policy & Regulation', 'Ethics Toolkits'],
        explanation: 'Two consistent studies back it: a qualitative analysis of 27 AI ethics toolkits (2022), and 35 audit practitioner interviews with a landscape of 435 tools (2024 to 2025). Both found tools support evaluation and standard setting, not the organizational work of accountability.'
    },
    {
        setup: 'A vendor cites prefix attack versus generic prompt results to describe leakage from its closed chatbot.',
        question: 'Which models did that evidence actually measure?',
        a: 'Closed commercial chatbots only',
        b: 'Every model generation since 2020',
        c: 'Recent fully open models',
        e: 'Models built before 2020',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Measurement'],
        explanation: 'The two studies that compare prefix attacks with generic prompts tested fully open models, with public weights and training data, from 2024 to 2026. Ordinary use leaked less but not zero. The result does not transfer to a closed chatbot without a test of that chatbot.'
    },
    {
        setup: 'Real GPT-3.5 and GPT-4 era conversations were scanned for personal data across task types.',
        question: 'How did translation chats compare with code-editing chats?',
        a: 'Far less personal data',
        b: 'About the same share',
        c: 'Far more personal data',
        e: 'No personal data at all',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Prompts'],
        explanation: 'In real GPT-3.5 and GPT-4 era conversations, personal data appeared in 48 percent of translation and 16 percent of code-editing conversations. Code editing is lower, but still common. Both tasks carry text that users paste without review.'
    },
    {
        setup: 'A teammate says random-looking API keys are too high-entropy for a code model to memorize.',
        question: 'What did a 2026 preprint find about some such keys?',
        a: 'Too random to memorize',
        b: 'Among the hardest memorized',
        c: 'Among the easiest memorized',
        e: 'Memorized by no tested model',
        mmr: 300,
        tags: ['Privacy & Data Use', 'Sensitive Values'],
        explanation: 'A 2026 preprint found that some secrets with high character entropy but low token entropy are among the easiest to memorize. Random to the eye is not random to the tokenizer. This is one partial study, but it agrees with others that leak risk varies by type, so keys are not safe as a class.'
    },
];
exports.default = seniorAiGovernanceQuestions;
