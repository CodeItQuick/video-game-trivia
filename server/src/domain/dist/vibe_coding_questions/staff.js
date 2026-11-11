"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffQuestions = [
    {
        setup: 'A 2026 benchmark scored whether each model built a fully correct web app on its first try, from user-facing requirements only.',
        question: 'How often did Claude Opus 4.6 succeed?',
        a: 'Above 90 percent',
        b: 'About 75 percent',
        c: 'Under 50 percent',
        e: 'Under 5 percent',
        mmr: 400,
        tags: ['Whole-App Generation', 'End-to-End Success'],
        explanation: 'Opus 4.6 and GPT-5.2 led with 46 and 42 percent, and no open-weight model passed 12 percent. Three ' +
            'other 2026 benchmarks put whole-app and whole-project success between about 27 and 62 percent. ' +
            'Reliable zero-to-one building is not yet what any model delivers.'
    },
    {
        setup: 'A benchmark of generated web apps compared how often different automated evaluators agreed, step by step.',
        question: 'How consistent were the evaluators?',
        a: 'Always agreed',
        b: 'Never agreed',
        c: 'Varied widely',
        e: 'Agreed when strict',
        mmr: 400,
        tags: ['Checking Unread Code', 'Evaluation'],
        explanation: 'Pairwise step-level agreement ran from 31.8 to 93.6 percent, so the choice of evaluator changed ' +
            'the result. A second benchmark built an evaluator that reached 99 percent agreement with human experts. ' +
            'Whether an app counts as working depends on who, or what, checks it.'
    },
    {
        setup: 'A 2026 benchmark gave six coding agents full project requirements and judged the repositories they produced.',
        question: 'Where did the agents fail most?',
        a: 'Basic features',
        b: 'Data structures',
        c: 'System design',
        e: 'User interface',
        mmr: 400,
        tags: ['Whole-App Generation', 'Failure Modes'],
        explanation: 'Agents handled basic functionality and data structures but struggled with complex system ' +
            'design, time complexity and resource management, for 27.38 percent acceptance overall. A separate ' +
            'study found data-layer defects the leading cause of failure in generated backends.'
    },
    {
        setup: 'Across 16 frontier models, a benchmark correlated self-testing during generation with end-to-end app accuracy.',
        question: 'How strong was the correlation?',
        a: 'r = 0.05',
        b: 'r = 0.30',
        c: 'r = 0.72',
        e: 'r = -0.40',
        mmr: 400,
        tags: ['Whole-App Generation', 'Self-Testing'],
        explanation: 'The Pearson correlation was 0.72, a strong link between testing during generation and a working ' +
            'app. It is correlational, so it does not prove that adding tests causes success, but it names the ' +
            'behavior to look for when choosing how to build without reading code.'
    },
    {
        setup: 'Six AI app builder platforms were scored on the engineering quality of the multi-role apps they generated.',
        question: 'What was the best engineering quality score?',
        a: 'Above 90 percent',
        b: 'About 80 percent',
        c: 'Under 60 percent',
        e: 'Under 10 percent',
        mmr: 400,
        tags: ['Prototype to Production', 'App Builders'],
        explanation: 'No platform scored above 60 percent on engineering quality, concurrency handling fell to 6 percent, ' +
            'and the human effort needed after generation varied widely. The authors call the results descriptive ' +
            'of their sample, but the production-readiness cliff was common to all six.'
    },
    {
        setup: 'Your team plans to grow a vibe-coded app for a year by prompting the same model for each new feature.',
        question: 'What does benchmark evidence predict?',
        a: 'Steady improvement',
        b: 'Unchanged quality',
        c: 'Compounded errors',
        e: 'Instant collapse',
        mmr: 400,
        tags: ['Whole-App Generation', 'Compounding Errors'],
        explanation: 'When models extended their own generated code, seven of nine got worse and complete failures rose ' +
            'sharply. The same models did better on a stable reference codebase. A long-lived app built only by ' +
            'prompting compounds its own unreviewed defects.'
    },
    {
        setup: 'Non-programmers missed flaws in AI data analyses, so researchers split each answer into clear steps with alternatives.',
        question: 'Did the restructuring fix their verification?',
        a: 'Fully fixed it',
        b: 'Made it worse',
        c: 'Helped only partly',
        e: 'Had no effect',
        mmr: 400,
        tags: ['Checking Unread Code', 'Non-Programmers'],
        explanation: 'The reformatting had a positive effect, but participants still struggled to reason through the ' +
            'steps and alternatives. The authors conclude that business professionals cannot reliably verify ' +
            'AI-generated analyses on their own. Presentation narrows the gap; it does not close it.'
    },
    {
        setup: 'A 2026 review of 47 sources mapped the evidence on vibe coding by type of use.',
        question: 'Where is the evidence weakest?',
        a: 'UI prototypes',
        b: 'Personal tools',
        c: 'Safety-critical production',
        e: 'Hackathon demos',
        mmr: 400,
        tags: ['Prototype to Production', 'Fit for Purpose'],
        explanation: 'Evidence is strongest for prototyping and user-interface work and weakest for production, ' +
            'data-intensive and safety-critical use, and maintainability evidence remains limited. A policy that ' +
            'allows vibe coding for production is running ahead of what has been measured.'
    },
    {
        setup: 'A controlled framework tested vibe coding groups in which an AI, not a person, gave the high-level instructions.',
        question: 'What happened under AI-led instruction?',
        a: 'Matched human-led',
        b: 'Beat human-led',
        c: 'Performance collapsed',
        e: 'Faster, same quality',
        mmr: 400,
        tags: ['Builders & Skills', 'Human Guidance'],
        explanation: 'AI-provided instructions often resulted in performance collapse across 20 experiments with 737 ' +
            'participants. The best hybrids kept humans on instructions and gave the AI the evaluation. Handing the ' +
            'direction of a build to the model gives up the part people do best.'
    },
    {
        setup: 'Agents generated the same backends in several web frameworks, from minimal ones like Flask to convention-heavy ones like Django.',
        question: 'Where did mid-tier models perform worst?',
        a: 'Minimal frameworks',
        b: 'Equal everywhere',
        c: 'Convention-heavy ones',
        e: 'Newest frameworks',
        mmr: 400,
        tags: ['Whole-App Generation', 'Structural Constraints'],
        explanation: 'Mid-tier models succeeded in minimal, explicit frameworks and did substantially worse in ' +
            'convention-heavy ones such as FastAPI and Django. Hidden conventions are structure the builder never ' +
            'sees, which is exactly what goes unchecked when nobody reads the code.'
    },
    {
        setup: 'A 2026 dataset of almost 18,000 open-source coding agent sessions measured who wrote the committed code.',
        question: 'What shape did the split between agent and human take?',
        a: 'Even split',
        b: 'Mostly human',
        c: 'Polarized split',
        e: 'Steady gradient',
        mmr: 400,
        tags: ['Builders & Skills', 'Agent Share'],
        explanation: 'In 41 percent of sessions the agent wrote virtually all committed code, and in 25 percent the human wrote all of it. About 85 percent of the sessions were Claude Code, and only open-source developers were sampled.'
    },
    {
        setup: 'Benchmarks compared code requests written in English with the same requests in other languages, from 2024 to 2026.',
        question: 'How did the non-English cost change for newer commercial models?',
        a: 'It grew',
        b: 'It reversed',
        c: 'It shrank',
        e: 'Held constant',
        mmr: 400,
        tags: ['Builders & Skills', 'Prompt Language'],
        explanation: 'Chinese instructions cut pass@1 by at least 13 percent across nine code models in 2024, while GPT-5, Gemini 2.5 Pro and DeepSeek V3.2 showed only a slight English advantage in 2026. The evidence is function-level, not whole apps.'
    },
    {
        setup: 'Writing skill and CS achievement both predict vibe coding performance. A colleague says programming knowledge no longer matters.',
        question: 'Which of the two skills carried more weight?',
        a: 'Writing skill',
        b: 'Equal weight',
        c: 'CS achievement',
        e: 'Neither skill',
        mmr: 400,
        tags: ['Builders & Skills', 'Relative Weight'],
        explanation: 'CS achievement correlated at r = .39 and writing skill at r = .29, with CS adding about twice the unique variance. A 2025 study found that prompts written at higher English proficiency gave more correct code with every model tested. Programming knowledge comes first, and writing still counts.'
    },
    {
        setup: 'A researcher plans to study all vibe coders as one group that never reads the generated code.',
        question: 'Why does the qualitative evidence warn against that?',
        a: 'Everyone reads code',
        b: 'Samples too large',
        c: 'Practice varies widely',
        e: 'Tools never change',
        mmr: 400,
        tags: ['Builders & Skills', 'Study Design'],
        explanation: 'Three qualitative studies found vibe coding is a spectrum. Some builders rely on the AI almost entirely without inspecting code, while others read and adapt what it generates. A study that lumps them together measures a blend.'
    },
    {
        setup: 'Models score near the ceiling on function-level coding benchmarks. A colleague says a benchmark leader will build a working app.',
        question: 'How did 16 models score on whole applications?',
        a: 'Nearly perfect',
        b: 'About 75 percent',
        c: 'Under 45 percent',
        e: 'Under 5 percent',
        mmr: 400,
        tags: ['Whole-App Generation', 'Function to Application'],
        explanation: 'No model of 16 exceeded a 45 percent functional score on application-level generation in RAL-Bench. Web-Bench in 2025 found the same gap against a HumanEval Pass@1 of 99.4 percent. Function-level scores do not carry over to whole applications.'
    },
    {
        setup: 'In 2026, frontier agents built systems of 1,000 to 10,000 lines from precise, authoritative standards documents.',
        question: 'How did the best agent do on those standards tasks?',
        a: 'Solved none',
        b: 'Solved a few',
        c: 'Solved most',
        e: 'Solved half',
        mmr: 400,
        tags: ['Whole-App Generation', 'Precise Specifications'],
        explanation: 'The best agent solved 19 of 22 standards-driven tasks, and the best reimplemented programs from behavior alone at 56 percent. Budgets were large, up to 19 days for one attempt. A precise specification changes what a whole-app build can reach.'
    },
    {
        setup: 'Benchmarks tested whether the top models on general coding also lead on specialized frameworks across 12 domains.',
        question: 'Did the general ranking carry over to specialized domains?',
        a: 'Yes, exactly',
        b: 'Yes, mostly',
        c: 'Only inconsistently',
        e: 'Fully reversed',
        mmr: 400,
        tags: ['Whole-App Generation', 'Specialized Domains'],
        explanation: 'Top general-domain models did not consistently lead across 12 application domains, and the best coding agent reached 34.2 percent on domain-specific project tasks. A general coding rank is weak evidence for a niche framework.'
    },
    {
        setup: 'Benchmarks in 2025 and 2026 had LLMs build mobile apps, and recorded both build success and task completion.',
        question: 'How did task completion compare with build success?',
        a: 'Equal rates',
        b: 'Far higher',
        c: 'Far lower',
        e: 'Slightly higher',
        mmr: 400,
        tags: ['Whole-App Generation', 'Mobile Builds'],
        explanation: 'OpenHarmony apps built in 95 to 100 percent of tasks while only 48 to 58 percent completed the task, and the best of 12 LLMs made 18.8 percent of 101 Android apps functionally correct. A successful build hides whether the app works.'
    },
    {
        setup: 'A builder plans to hand the check of a generated web app to an AI testing agent.',
        question: 'How reliable were such agents at finding real bugs?',
        a: 'Highly reliable',
        b: 'Mostly reliable',
        c: 'Still unreliable',
        e: 'Beat humans',
        mmr: 400,
        tags: ['Checking Unread Code', 'AI Testers'],
        explanation: 'Every vision-language model tested performed poorly at finding annotated bugs in 102 AI-generated web apps, and an agent tester\'s bug reports on 120 websites were 85 percent false positives. Handing the check to another AI does not yet replace it.'
    },
    {
        setup: 'Non-experts checked text-to-SQL queries, database queries written from plain requests, with interactive step-by-step explanations.',
        question: 'How did their error-catching accuracy change?',
        a: 'It dropped',
        b: 'Barely moved',
        c: 'Rose sharply',
        e: 'Only experts improved',
        mmr: 400,
        tags: ['Checking Unread Code', 'Query Explanations'],
        explanation: 'With interactive step-by-step explanations, accuracy rose from 48 to 85 percent, against 56 and 67 percent for two earlier correction methods, with no significant gap by expertise. How a query is shown decides how many errors non-experts catch.'
    },
    {
        setup: 'Generated interfaces passed automated accessibility checkers. A colleague says passing checks means they work for every user.',
        question: 'What did screen reader users still meet?',
        a: 'Zero barriers',
        b: 'Only slowness',
        c: 'Semantic violations',
        e: 'Color glitches',
        mmr: 400,
        tags: ['Checking Unread Code', 'Semantic Barriers'],
        explanation: 'In 2026, 300 UIs from three commercial models held 541 semantic violations, such as meaningless alt text, that syntactic checkers cannot see. Expert review of ChatGPT and Claude output found semantic barriers that persisted. A passing checker is not a passing user.'
    },
    {
        setup: 'In 2026, production traces of coding agents measured where the long waits fell in each session.',
        question: 'Where did the long waits sit in 2026?',
        a: 'Model generation',
        b: 'Network latency',
        c: 'User idling',
        e: 'Tool installs',
        mmr: 400,
        tags: ['Iteration & Repair', 'Idle Time'],
        explanation: 'Agent turns completed quickly, and the gaps between turns were user idle periods of minutes, across GitHub Copilot traces of 3.2 million users and 4,300 Claude Code and Codex sessions. This bounds the 2025 finding that builders spent much of a streamed session waiting for the model.'
    },
    {
        setup: 'One developer built a 108,000-line project with agents over 70 days. Coherence across sessions kept breaking down.',
        question: 'What restored the agents\' coherence?',
        a: 'Bigger models',
        b: 'Longer prompts',
        c: 'Persistent notes',
        e: 'Fewer sessions',
        mmr: 400,
        tags: ['Iteration & Repair', 'Context Management'],
        explanation: 'Agents lost coherence across sessions until project knowledge was written down. In 11,579 IDE chat sessions, developers started new sessions to refresh context and kept plans in persistent files. As a project grows, the builder manages the model\'s context on purpose.'
    },
    {
        setup: 'A 2025 study timed seven live-streamed vibe coding sessions from start to finish.',
        question: 'How much session time went to waiting for the model?',
        a: 'Almost none',
        b: 'Over 80 percent',
        c: 'Over 20 percent',
        e: 'Under 1 percent',
        mmr: 400,
        tags: ['Iteration & Repair', 'Waiting'],
        explanation: 'Builders spent over 20 percent of session time waiting for the model, and for some participants nearly 40 percent of prompts repeated an earlier intent. Production traces of 2026 agents put the long waits at the user instead, so the figure belongs to 2025 streamed chat sessions.'
    },
    {
        setup: 'A 2026 crowdsourced study gave 103 participants AI explanations of errors and measured their debugging.',
        question: 'How did perceived gains compare with measured performance?',
        a: 'They matched',
        b: 'Measured ran ahead',
        c: 'Perceived ran ahead',
        e: 'Both fell',
        mmr: 400,
        tags: ['Iteration & Repair', 'Perceived Clarity'],
        explanation: 'Perceived gains did not reach objective debugging performance. In a 2024 study with GPT-4, explanations beat compiler messages in only 1 of 6 tasks. An explanation that feels clearer is not a faster fix.'
    },
    {
        setup: 'Six LLMs wrote cloud infrastructure templates, the configuration files that deploy an app, for 153 scenarios.',
        question: 'How often was a template deployable on the first try?',
        a: 'Nearly always',
        b: 'About two thirds',
        c: 'About a quarter',
        e: 'Almost never',
        mmr: 400,
        tags: ['Prototype to Production', 'Deployment Config'],
        explanation: 'Templates were deployable on the first attempt 20.8 to 30.2 percent of the time. In 2026, seven models resolved 52.9 to 75 percent of deployment tasks, with service readiness the largest failure stage. Going live is a weak step of its own.'
    },
    {
        setup: 'LLMs generated native Android screens with different layout methods, and researchers counted the accessibility issues.',
        question: 'Which layout method gave the more accessible screens?',
        a: 'XML layouts',
        b: 'Equal results',
        c: 'Jetpack Compose',
        e: 'WebView wrappers',
        mmr: 400,
        tags: ['Prototype to Production', 'Android Screens'],
        explanation: 'Across 702 issues in four studies, Jetpack Compose screens were more accessible than screens built with other layout methods. The same paper found that explicit requests for accessibility often added problems. Native mobile screens carry accessibility faults too.'
    },
    {
        setup: 'Non-technical users sent real app requests to a platform that deploys code. An existing LLM app platform also tried them.',
        question: 'How did that existing platform do on these requests?',
        a: 'Matched humans',
        b: 'Beat everyone',
        c: 'Mostly failed',
        e: 'Matched the model',
        mmr: 400,
        tags: ['Prototype to Production', 'Platform Baseline'],
        explanation: 'With deployment abstracted away, GPT-4o built and deployed working code for 71.47 percent of the prompts, against 88.99 percent for humans. The existing LLM app platform reached 14.55 percent on the same prompts. This is one 2025 study.'
    },
    {
        setup: 'A 2024 survey of 2,692 Norwegian students compared how often men and women used AI chatbots.',
        question: 'How did the men\'s chatbot use compare?',
        a: 'Less often',
        b: 'Exactly equal',
        c: 'More often',
        e: 'Only for essays',
        mmr: 400,
        tags: ['Builders & Skills', 'Chatbot Use'],
        explanation: 'In 2024, men among 2,692 Norwegian students used chatbots more often and for more kinds of task. At a large 2025 hackathon, women used generative AI less than men for coding, prototyping and API integration. Both studies measured self-reported use, not build outcomes.'
    },
    {
        setup: 'A hiring manager plans to pick AI builders by their general AI familiarity scores.',
        question: 'What does the evidence say that score predicts?',
        a: 'Prompt quality',
        b: 'Build speed',
        c: 'Very little',
        e: 'Code security',
        mmr: 400,
        tags: ['Builders & Skills', 'AI Familiarity'],
        explanation: 'General AI familiarity did not predict success with LLM tools, but knowing how the models work did. Knowledge of AI technology predicted prompt quality where overall AI literacy did not. These are three small studies, one a 2026 preprint.'
    },
    {
        setup: 'Blind and low-vision software professionals were compared with sighted colleagues using AI code assistants in 2025.',
        question: 'How exposed were they to hallucinations?',
        a: 'Less exposed',
        b: 'Equally exposed',
        c: 'More exposed',
        e: 'Not exposed',
        mmr: 400,
        tags: ['Builders & Skills', 'Hallucination Exposure'],
        explanation: 'Blind and low-vision programmers gained speed and access, and they were more exposed to hallucinations than sighted colleagues. They also struggled to convey intent, to interpret output across views, and with floods of suggestions. Three 2025 studies agree.'
    },
    {
        setup: 'In 2026 team experiments, student teams differed in teamwork strength and in access to generative AI.',
        question: 'Which mattered more for the teams\' results?',
        a: 'AI access',
        b: 'Equal weight',
        c: 'Strong teamwork',
        e: 'Neither factor',
        mmr: 400,
        tags: ['Builders & Skills', 'Team Experiments'],
        explanation: 'Strong teamwork beat AI access in team experiments, and hackathon success depended on team structure and communication, not computational expertise. In ten design teams, the technically stronger teams used AI for technical support. These are teams, not solo builders.'
    },
    {
        setup: 'In 2026, E2E-SWE measured whole-repository first-try pass rates for 13 frontier models.',
        question: 'How wide was the spread between models?',
        a: 'Within 2 points',
        b: 'About 10 points',
        c: 'Over 50 points',
        e: 'Under 1 point',
        mmr: 400,
        tags: ['Whole-App Generation', 'Model Spread'],
        explanation: 'Across 13 frontier models in 2026, whole-repository pass@1 ran from 11.7 to 67.7 percent. In ViBench no open-weight model passed 12 percent first time, and in 2025 paid models built 11 to 14 of 16 requested functions where free ones built 0 to 4. The model tier decides much of the outcome.'
    },
    {
        setup: 'SWE-Bench Mobile in 2026 ran 22 agent and model configurations on mobile app tasks.',
        question: 'How much did agent design alone move results?',
        a: 'Under 1 percent',
        b: 'About 5 percent',
        c: 'Up to 6x',
        e: 'About 1.1x',
        mmr: 400,
        tags: ['Whole-App Generation', 'Agent Design'],
        explanation: 'In SWE-Bench Mobile, the best of 22 configurations reached 12 percent, with up to a sixfold gap from agent design. In AppForge the best of 12 LLMs made 18.8 percent of 101 Android apps functionally correct, and OpenHarmony apps built far more often than they completed the task.'
    },
    {
        setup: 'In 2026, 18 agents built whole finance spreadsheet models from requests, judged against professional modeling standards.',
        question: 'Where did the agents land against those standards?',
        a: 'Exceeded standards',
        b: 'Met standards',
        c: 'Fell short',
        e: 'Set new standards',
        mmr: 400,
        tags: ['Whole-App Generation', 'Modeling Standards'],
        explanation: 'Agents that build a whole spreadsheet model from a request fell short of professional modeling standards in WorkstreamBench, and the result degraded once the model chained more than a few calculations. A 2025 evaluation of ChatGPT on spreadsheet modeling assessments points the same way.'
    },
    {
        setup: 'An engineering lead assumes that developers who chat with Cursor or Copilot check the AI\'s outputs themselves.',
        question: 'What did 11,579 committed sessions show instead?',
        a: 'Line-by-line review',
        b: 'Pair checking',
        c: 'AI delegation',
        e: 'Formal testing',
        mmr: 400,
        tags: ['Checking Unread Code', 'Delegated Comprehension'],
        explanation: 'In 11,579 Cursor and GitHub Copilot sessions from 899 developers, developers delegated diagnosis, comprehension and validation to the AI rather than checking code and outputs themselves. A 2025 grey literature review found vibe coders delegating checks back to the AI too.'
    },
    {
        setup: 'A 2026 study had LLMs generate chart code, and much of it ran without error.',
        question: 'When did many of the failures become visible?',
        a: 'At parse time',
        b: 'During install',
        c: 'After rendering',
        e: 'At compile time',
        mmr: 400,
        tags: ['Checking Unread Code', 'Rendered Charts'],
        explanation: 'Generated code that runs can still be wrong. In a 2026 chart study, many failures showed only after rendering, and LAMMPS input scripts from eight LLMs passed the parser 91 percent of the time while only 1 of 80 for the hardest prompt was fully correct.'
    },
    {
        setup: 'In 2026, Claude 3.5 Haiku, GPT-4o-mini and Gemini 2.5 Flash wrote 450 scripts. About 85 percent ran.',
        question: 'Of the scripts that ran, how many failed silently?',
        a: 'Almost none',
        b: 'About 5 percent',
        c: 'About 45 percent',
        e: 'Nearly all',
        mmr: 400,
        tags: ['Checking Unread Code', 'Silent Scripts'],
        explanation: 'About 85 percent of 450 generated scripts ran, and about 45 percent of those failed silently. VISTA found that 13 of 14 systems scored lower on behavior than on visual match, and audited deliveries had unresponsive controls 90.1 percent of the time.'
    },
    {
        setup: 'A team plans to let beginning programmers approve LLM-generated code by reading it.',
        question: 'How strong a safeguard does the evidence suggest?',
        a: 'Strong',
        b: 'Flawless',
        c: 'Weak',
        e: 'Unneeded',
        mmr: 400,
        tags: ['Checking Unread Code', 'Review Safeguard'],
        explanation: 'Beginning programmers understood what LLM-generated code does in only 32.5 percent of 160 task instances in 2025, with automation bias among the causes. That is code the reader did not write. A review step by readers like these catches little.'
    },
    {
        setup: 'In 2025, 80 CS1 students fixed bugs with GPT-4o help, either baseline or tuned to an expert explanation style.',
        question: 'Which version did the students prefer?',
        a: 'Tuned version',
        b: 'Neither one',
        c: 'Baseline version',
        e: 'Compiler output',
        mmr: 400,
        tags: ['Iteration & Repair', 'Preferred Baseline'],
        explanation: 'GPT-4o tuned to an expert explanation style sped up novice repair more than baseline GPT-4o, yet students preferred the baseline. Handwritten expert explanations beat GPT-4 in 2024 as well. The task itself affected reruns and failures more than the message style did.'
    },
    {
        setup: 'In 2024, 30 novices used GPT-4o on programming tasks that it could not solve directly.',
        question: 'What did they rely on instead of debugging?',
        a: 'Reading docs',
        b: 'Asking peers',
        c: 'Prompting again',
        e: 'Writing tests',
        mmr: 400,
        tags: ['Iteration & Repair', 'Repeated Prompting'],
        explanation: 'Thirty novices with GPT-4o in 2024 relied on repeated prompting instead of independent debugging, and 37 students with ChatGPT in 2025 looped on submitting wrong code back to it. Engineering students in 2025 could not find and fix bugs in generated MATLAB code.'
    },
    {
        setup: 'Rewording failed requests recovered most failures on small exercises in 2022 and 2023 studies. A teammate expects the same for whole apps.',
        question: 'How far does that evidence stretch?',
        a: 'Any size app',
        b: 'Complex web tasks',
        c: 'Small exercises only',
        e: 'Production systems',
        mmr: 400,
        tags: ['Iteration & Repair', 'Small Exercises'],
        explanation: 'Copilot solved about half of 166 CS1 problems first time and 60 percent of the rest after natural-language changes, and ChatGPT reached 97.3 percent of 184 bioinformatics exercises within seven attempts. Researchers wrote the feedback. The gain holds for small exercises, not for whole apps or complex web tasks.'
    },
    {
        setup: 'A 2025 review of 47 sources compared how vibe coding is commonly framed with what recorded sessions show.',
        question: 'What did it find about the one-prompt framing?',
        a: 'Rare and accurate',
        b: 'Common and accurate',
        c: 'Common, not supported',
        e: 'Rare, not supported',
        mmr: 400,
        tags: ['Iteration & Repair', 'One-Prompt Framing'],
        explanation: 'A multivocal review of 47 sources to October 2025 names one-shot prompting as the common framing and finds an iterative loop of generation, evaluation and revision in the evidence. Recorded 2025 sessions show cycles of prompting, testing and repair.'
    },
    {
        setup: 'Product teams that vibe code front-end prototypes described what blocks them after the minimum viable product.',
        question: 'What was their main bottleneck past the MVP?',
        a: 'Visual polish',
        b: 'Idea generation',
        c: 'Backend integration',
        e: 'Prompt length',
        mmr: 400,
        tags: ['Prototype to Production', 'Integration Bottleneck'],
        explanation: 'Product teams use vibe coding for early front-end prototypes and rarely for production. Integration with backends, APIs and deployment pipelines is the main bottleneck after the minimum viable product. The evidence is interviews with 22 team members in 2025 and a 2026 survey of 85 users.'
    },
    {
        setup: 'Generated service apps grew memory under 48-hour loads. A 2026 study ran human-written versions the same way.',
        question: 'What did the human-written versions show?',
        a: 'Flat memory use',
        b: 'Faster cleanup',
        c: 'Same aging patterns',
        e: 'Instant crashes',
        mmr: 400,
        tags: ['Prototype to Production', 'Aging Baseline'],
        explanation: 'Generated service apps that passed their functional tests grew memory steadily in 48- to 50-hour runs. The 2026 study found the same aging patterns in human-written implementations. The lesson is that functional tests miss aging, not that generated code ages worse.'
    },
    {
        setup: 'Domain experts with little coding experience reported building working single-purpose tools fast, such as an omics analysis platform.',
        question: 'Who evaluated these tools in the case reports?',
        a: 'Independent auditors',
        b: 'Randomized trials',
        c: 'Builders themselves',
        e: 'Regulatory bodies',
        mmr: 400,
        tags: ['Prototype to Production', 'Self-Evaluated Builds'],
        explanation: 'Domain experts built an omics analysis platform in under 10 minutes and four prompts, and a clinical inventory app met all eight requirements in about 13 hours. These 2026 case reports were written and evaluated by the builders, are narrow in scope, and say nothing about long-term upkeep.'
    },
];
exports.default = staffQuestions;
