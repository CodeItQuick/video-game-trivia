"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorQuestions = [
    {
        setup: 'Agents built backends to a fixed API while structural rules, such as an ORM (object-relational mapping), were added.',
        question: 'What happened to quality as the rules accumulated?',
        a: 'It improved',
        b: 'It held steady',
        c: 'It declined',
        e: 'It varied randomly',
        mmr: 300,
        tags: ['Whole-App Generation', 'Structural Constraints'],
        explanation: 'Assertion pass rates fell by 27.28 points on average from the baseline to fully specified tasks, ' +
            'a pattern the authors call constraint decay. Data-layer defects, such as wrong queries and ORM ' +
            'violations, were the leading cause. Production structure is exactly what an unread vibe-coded backend ' +
            'is most likely to get wrong.'
    },
    {
        setup: 'A benchmark compared two vibe coding jobs: extending a stable reference codebase, and building the same app from zero.',
        question: 'Which job did models handle better?',
        a: 'Building from zero',
        b: 'Neither, equally hard',
        c: 'Extending stable code',
        e: 'Depends on language',
        mmr: 300,
        tags: ['Whole-App Generation', 'Starting Point'],
        explanation: 'Feature extension on a stable reference codebase was easier than zero-to-one creation. The same ' +
            'study found that extending a model\'s own earlier code made most models worse. A sound base helps; a ' +
            'base the model generated unchecked does not.'
    },
    {
        setup: 'A 2025 benchmark gave agents feature requests in plain language only, with no code hints, inside real repositories.',
        question: 'What was the best success rate?',
        a: 'About 90 percent',
        b: 'About 70 percent',
        c: 'About 30 percent',
        e: 'About 5 percent',
        mmr: 300,
        tags: ['Whole-App Generation', 'Feature Requests'],
        explanation: 'The best pairing of agent framework and model succeeded on 29.94 percent of tasks, with tests ' +
            'checking both the new feature and that nothing else broke. A feature request in plain words, the ' +
            'normal vibe coding input, is a hard specification for current agents.'
    },
    {
        setup: 'Researchers modeled what made participants abandon ChatGPT during a complex web development task.',
        question: 'What most increased the chance of giving up?',
        a: 'Slow responses',
        b: 'Long sessions',
        c: 'Unhelpful responses',
        e: 'Too many features',
        mmr: 300,
        tags: ['Iteration & Repair', 'Dead Ends'],
        explanation: 'Unhelpful responses raised the likelihood of abandonment by a factor of 11, and 17 of 26 ' +
            'participants gave up. Each additional prompt lowered the probability by 17 percent, so persistence ' +
            'helped only when the answers were improving.'
    },
    {
        setup: 'A clinician built an app with AI. Users rated its usability at 92 of 100, and all 78 automated test cases passed.',
        question: 'What did an independent review then find?',
        a: 'Nothing to fix',
        b: 'Only style issues',
        c: 'Wrong results',
        e: 'Slow database',
        mmr: 300,
        tags: ['Checking Unread Code', 'Independent Review'],
        explanation: 'Reviewers corrected 17 of the 78 expected results, found mislabelled instruments, an analytics ' +
            'tag that broke the app\'s privacy claim, and text too small and low in contrast for accessibility. ' +
            'Happy users and passing tests did not establish that the app was correct.'
    },
    {
        setup: 'A person with no coding experience built a 3D driving simulator by prompting Cursor, an AI code editor.',
        question: 'What did debugging the simulator turn out to need?',
        a: 'Only better prompts',
        b: 'Faster model',
        c: 'Programming concepts',
        e: 'Nothing extra',
        mmr: 300,
        tags: ['Iteration & Repair', 'Debugging'],
        explanation: 'Iterative prompting improved the simulator, but the generated code was sometimes logically ' +
            'flawed and debugging demanded a foundational understanding of programming. Studies of recorded ' +
            'sessions report the same: fixing by prompting alone is a roll of the dice, and debugging pulls the ' +
            'builder back toward the code.'
    },
    {
        setup: 'A grounded-theory study analyzed recorded vibe coding sessions and opinion videos.',
        question: 'How did vibe coders treat the generated code?',
        a: 'Never inspected',
        b: 'Always reviewed',
        c: 'Mixed practice',
        e: 'Always rewritten',
        mmr: 300,
        tags: ['Builders & Skills', 'Practice Spectrum'],
        explanation: 'Some builders relied on the AI almost entirely without inspecting code, while others examined and ' +
            'adapted what it produced. Two other qualitative studies found the same continuum from delegation to ' +
            'co-creation. The term covers more than one practice.'
    },
    {
        setup: 'A platform took real requests from non-technical users and let GPT-4o build and deploy the code, with servers hidden from the user.',
        question: 'What share of requests became working apps?',
        a: 'About 99 percent',
        b: 'About 90 percent',
        c: 'About 70 percent',
        e: 'About 15 percent',
        mmr: 300,
        tags: ['Prototype to Production', 'Deployment'],
        explanation: 'GPT-4o built and deployed working code for 71.47 percent of requests, against 88.99 percent for ' +
            'humans and 14.55 percent for an existing LLM app platform. Removing the deployment burden helped a lot, ' +
            'and still left more than one request in four unbuilt.'
    },
    {
        setup: 'A review gathered 518 first-hand accounts from people who vibe code.',
        question: 'How did most of them describe what they built?',
        a: 'Production grade',
        b: 'Slow but solid',
        c: 'Fast but flawed',
        e: 'Barely usable',
        mmr: 300,
        tags: ['Prototype to Production', 'Perceived Quality'],
        explanation: 'Vibe coders reported instant success and flow, yet most saw the result as fast but flawed, with ' +
            'reliability and maintainability concerns. This is self-report, not measurement, and it agrees with ' +
            'what benchmarks of generated apps find.'
    },
    {
        setup: 'A preregistered study measured students\' CS achievement, general cognitive skills and vibe coding performance.',
        question: 'With cognitive skills controlled, did CS achievement still predict?',
        a: 'Vanished entirely',
        b: 'Novices only',
        c: 'Still significant',
        e: 'Reversed direction',
        mmr: 300,
        tags: ['Builders & Skills', 'Programming Knowledge'],
        explanation: 'CS achievement remained a significant predictor of vibe coding performance after general ' +
            'cognitive skills were controlled, and writing skill predicted it too. Programming knowledge is not ' +
            'just a proxy for being clever; it carries into building by prompt.'
    },
    {
        setup: 'Researchers observed and surveyed experienced professional developers who used coding agents in their work in 2025.',
        question: 'How do these experienced developers mostly work with agents?',
        a: 'Full delegation',
        b: 'Refuse agents',
        c: 'Retain control',
        e: 'Random switching',
        mmr: 300,
        tags: ['Builders & Skills', 'Professional Use'],
        explanation: 'Field observations of 13 and a survey of 99 experienced developers found that they mostly do not vibe code. They keep control of design and implementation, and use their expertise to steer the agent.'
    },
    {
        setup: 'Researchers measured students\' general AI literacy and their knowledge of how language models work.',
        question: 'Which of the two predicted their prompt quality?',
        a: 'General literacy',
        b: 'Both equally',
        c: 'Model knowledge',
        e: 'Neither one',
        mmr: 300,
        tags: ['Builders & Skills', 'Model Knowledge'],
        explanation: 'Knowledge of AI technology predicted prompt quality where overall AI literacy did not, and the students who best understood the models used them most deliberately and scored highest. The three studies are small, and one is a preprint.'
    },
    {
        setup: 'Student teams built products with generative AI in a four-week hackathon.',
        question: 'What decided success for these hackathon teams?',
        a: 'AI access',
        b: 'Coding expertise',
        c: 'Team structure',
        e: 'Prize money',
        mmr: 300,
        tags: ['Builders & Skills', 'Teamwork'],
        explanation: 'Success depended on team structure and communication, not computational expertise, and strong teamwork beat AI access in team experiments. The evidence covers teams, not solo builders.'
    },
    {
        setup: 'A 2025 benchmark gave models 392 backend tasks in frameworks that differ in how widely developers use them.',
        question: 'Where did the generated backends fail more often?',
        a: 'Popular frameworks',
        b: 'Neither, equally',
        c: 'Niche frameworks',
        e: 'Minimal frameworks',
        mmr: 300,
        tags: ['Whole-App Generation', 'Framework Popularity'],
        explanation: 'BaxBench found generated backends failing more in less popular frameworks, and a 2026 study in eight frameworks found convention-heavy ones harder than minimal ones. A framework the model has seen less of is a riskier target.'
    },
    {
        setup: 'In 2025, non-technical users asked free and paid models to build the same app of 16 functions.',
        question: 'How did free models compare with paid ones?',
        a: 'Equal results',
        b: 'Free models ahead',
        c: 'Paid far ahead',
        e: 'Both built nothing',
        mmr: 300,
        tags: ['Whole-App Generation', 'Model Tier'],
        explanation: 'Paid models built 11 to 14 of the 16 requested functions where free ones built 0 to 4. Across 13 frontier models in 2026, whole-repository pass@1 ran from 11.7 to 67.7 percent. The model tier decides much of a whole-app outcome.'
    },
    {
        setup: 'Agents built whole finance spreadsheet models from requests, and the results were judged against professional standards.',
        question: 'When did the generated spreadsheets degrade most?',
        a: 'Short formulas',
        b: 'Plain formatting',
        c: 'Chained calculations',
        e: 'Small datasets',
        mmr: 300,
        tags: ['Whole-App Generation', 'Spreadsheet Models'],
        explanation: 'In WorkstreamBench, 18 agents fell short of professional modeling standards, and a 2026 study found the result degraded once the model chained more than a few calculations. A spreadsheet that opens can still be wrong several steps in.'
    },
    {
        setup: 'Researchers read thousands of Cursor and GitHub Copilot chat sessions that developers committed to public repositories.',
        question: 'What did developers hand to the AI in those sessions?',
        a: 'Only typing',
        b: 'Only naming',
        c: 'Diagnosis and validation',
        e: 'Nothing at all',
        mmr: 300,
        tags: ['Checking Unread Code', 'Delegated Checks'],
        explanation: 'In 11,579 sessions from 899 developers, people delegated diagnosis, comprehension and validation to the AI rather than checking code and outputs themselves. A grey literature review found checks delegated back to the AI too.'
    },
    {
        setup: 'People checked an AI-generated data analysis. One version showed raw code in a chat reply, another showed visible steps.',
        question: 'Which version made errors easier to find?',
        a: 'Raw code reply',
        b: 'Neither version',
        c: 'Visible steps',
        e: 'Longer chat replies',
        mmr: 300,
        tags: ['Checking Unread Code', 'Visible Steps'],
        explanation: 'Step-wise decomposition, helper columns and visual traces made errors easier to find than a chat reply with raw code, in four small studies. In a 2025 survey, step formatting helped business users only partly.'
    },
    {
        setup: 'Eight LLMs wrote input scripts for molecular dynamics simulations. Most scripts passed the simulator\'s parser.',
        question: 'How many scripts for the hardest prompt were fully correct?',
        a: 'Nearly all',
        b: 'About half',
        c: 'Almost none',
        e: 'About a third',
        mmr: 300,
        tags: ['Checking Unread Code', 'Scientific Correctness'],
        explanation: 'The scripts passed the parser 91 percent of the time, yet only 1 of 80 scripts for the most complex prompt was fully correct. A benchmark of scientific analysis code found frequent failures and misleading results. Code that runs can still be scientifically wrong.'
    },
    {
        setup: 'A 2026 benchmark built its own evaluator to judge whether generated web apps work, and compared it with human experts.',
        question: 'How closely did that evaluator agree with the experts?',
        a: 'About half',
        b: 'Almost never',
        c: 'Almost always',
        e: 'Under a third',
        mmr: 300,
        tags: ['Checking Unread Code', 'Purpose-Built Evaluator'],
        explanation: 'The purpose-built evaluator reached 99 percent agreement with human experts, while pairwise step-level agreement between other evaluators ranged from 31.8 to 93.6 percent. Whether an app counts as working depends on who checks it.'
    },
    {
        setup: 'Students met bugs injected into generated code. Some bugs ran but misbehaved, others came from a misleading prompt.',
        question: 'How did students respond to a runnable bug?',
        a: 'Refined the prompt',
        b: 'Started over',
        c: 'Edited the code',
        e: 'Asked a peer',
        mmr: 300,
        tags: ['Iteration & Repair', 'Bug Source'],
        explanation: 'Learners who met a runnable bug tended to edit the code directly and succeeded more often next attempt, while a wrong program caused by the prompt led them to refine the prompt. The source of the bug decides the repair.'
    },
    {
        setup: 'A teammate says a plain LLM explanation of an error is enough for a novice. Another option copies an expert\'s style.',
        question: 'Which style of error help sped up novice repair?',
        a: 'Stock model style',
        b: 'Terse compiler style',
        c: 'Expert explanation style',
        e: 'Casual chat style',
        mmr: 300,
        tags: ['Iteration & Repair', 'Expert-Style Help'],
        explanation: 'Handwritten expert explanations beat GPT-4 in 2024, and GPT-4o tuned to the expert style beat baseline GPT-4o in 2025, although students preferred the baseline. The task itself affected repair more than the message style did.'
    },
    {
        setup: 'Researchers reworded failed requests to Copilot on small first-year programming exercises.',
        question: 'What happened to most first-attempt failures?',
        a: 'None recovered',
        b: 'Few recovered',
        c: 'Most recovered',
        e: 'All recovered',
        mmr: 300,
        tags: ['Iteration & Repair', 'Rewording'],
        explanation: 'Copilot solved about half of 166 CS1 problems first time and 60 percent of the rest after natural-language changes, and ChatGPT reached 97.3 percent of bioinformatics exercises within seven attempts. The gain holds for small exercises, not for whole apps or complex web tasks.'
    },
    {
        setup: 'A 2025 framework analysis broke vibe coding down into the skills builders use.',
        question: 'Which decision did it name a core vibe coding skill?',
        a: 'Choosing a model',
        b: 'Naming the app',
        c: 'Timing hand edits',
        e: 'Picking a host',
        mmr: 300,
        tags: ['Iteration & Repair', 'Hand Edits'],
        explanation: 'The framework named the decision of when to edit by hand as a core vibe coding skill. In 13,305 student interactions, builders moved to manual editing as tasks got harder, and most edits were short last-mile repairs.'
    },
    {
        setup: 'Learners built with Cursor. Some wrote freely with AI, others had to explain each change before accepting it.',
        question: 'How did the free group fare without the AI?',
        a: 'Mostly succeeded',
        b: 'Same as gated',
        c: 'Mostly failed',
        e: 'Never attempted',
        mmr: 300,
        tags: ['Prototype to Production', 'Maintenance Without AI'],
        explanation: 'Both groups produced code that worked about equally well, but 77 percent of the free group failed a maintenance task during the AI blackout, against 39 percent with the explanation gate. The tasks were short, not months of upkeep.'
    },
    {
        setup: 'A full-stack team took two vibe-coded systems toward production.',
        question: 'Where did most of the team\'s effort move?',
        a: 'Writing code',
        b: 'Styling pages',
        c: 'Auditing constraints',
        e: 'Choosing models',
        mmr: 300,
        tags: ['Prototype to Production', 'Stated Constraints'],
        explanation: 'The effort moved from writing code to stating and auditing the constraints the generator left out, such as tenant isolation, background processing and integration. The evidence is one experience report and product team interviews.'
    },
    {
        setup: 'Builders added an explicit request for accessibility to their prompts for ChatGPT, Claude and AI design tools.',
        question: 'Did asking make the generated sites accessible?',
        a: 'Yes, fully',
        b: 'Made worse',
        c: 'Only partly',
        e: 'Mobile only',
        mmr: 300,
        tags: ['Prototype to Production', 'Prompting for Access'],
        explanation: 'With ChatGPT and Claude, the request reduced violations but semantic barriers persisted, and across five AI design tools it did not improve compliance. A sentence in the prompt is not an accessibility check.'
    },
    {
        setup: 'Generated service apps passed their functional tests and then ran under sustained load for about 48 hours.',
        question: 'What happened to memory over the long run?',
        a: 'It shrank',
        b: 'It held flat',
        c: 'It grew steadily',
        e: 'It reset hourly',
        mmr: 300,
        tags: ['Prototype to Production', 'Software Aging'],
        explanation: 'Memory grew steadily in most application and environment combinations. The 2026 study found the same aging in human-written implementations, so the point is that functional tests miss it, not that generated code ages worse.'
    },
    {
        setup: 'In 2025, 36 non-major students analyzed data with an LLM. Researchers measured AI familiarity, communication skill and technical expertise.',
        question: 'Which of the three predicted success?',
        a: 'AI familiarity',
        b: 'Communication skill',
        c: 'Technical expertise',
        e: 'Combined score',
        mmr: 300,
        tags: ['Builders & Skills', 'Technical Expertise'],
        explanation: 'Technical expertise, not AI familiarity or communication skill, predicted success for 36 non-major students in 2025. A computational thinking score also predicted who could build software with ChatGPT, and learners without programming knowledge could not turn a task into requests the model could act on.'
    },
    {
        setup: 'Eighth graders used an AI coding assistant in 2026. Some had high computational thinking scores, and others struggled.',
        question: 'How did the struggling students use the assistant?',
        a: 'To plan ahead',
        b: 'To understand code',
        c: 'Reactively for answers',
        e: 'To write tests',
        mmr: 300,
        tags: ['Builders & Skills', 'Reactive Use'],
        explanation: 'High computational-thinking students used the assistant to understand code, while struggling students used it reactively for answers. High-resilience students planned significantly more. A 2025 log study of 2,376 ChatGPT interactions found reflection and evaluation rare overall.'
    },
    {
        setup: 'On Replit in 2025, advanced and introductory students thought aloud while they vibe coded.',
        question: 'How did the advanced students\' prompts differ?',
        a: 'Shorter, vaguer',
        b: 'Fewer files named',
        c: 'Far more context',
        e: 'Same as novices',
        mmr: 300,
        tags: ['Builders & Skills', 'Project Context'],
        explanation: 'Advanced students gave far more codebase context than introductory students. A 2026 survey of 162 vibe coders found that the groups perceived quality similarly, while their capacity to evaluate, debug and verify differed with experience.'
    },
    {
        setup: 'Vibe coding groups mixed human and AI roles across 20 experiments with 737 participants in 2026.',
        question: 'In the best hybrids, what role did the AI take?',
        a: 'Giving instructions',
        b: 'Leading the team',
        c: 'Evaluating the work',
        e: 'Setting the goals',
        mmr: 300,
        tags: ['Builders & Skills', 'AI as Evaluator'],
        explanation: 'Hybrids did best when humans gave the instructions and the AI evaluated the result. AI-provided instructions often collapsed performance. The experiments did not name the models.'
    },
    {
        setup: 'An agent built your website in 2026. Every page looks finished, with smooth animations.',
        question: 'Which check best exposes what the evidence warns about?',
        a: 'Screenshot comparison',
        b: 'Contrast check',
        c: 'Saved-data reload',
        e: 'Load timing',
        mmr: 300,
        tags: ['Whole-App Generation', 'Saved Data'],
        explanation: 'Agents asked to build a website tend to generate the frontend only, and in 2026 app builders, fancy visual effects masked missing data processing and storage. A check that saves data and reads it back tests the part a polished page can hide.'
    },
    {
        setup: 'In 2026, MirrorCode had frontier agents reimplement programs from their behavior alone, without the source.',
        question: 'How much of that work did the best agent solve?',
        a: 'Nearly all',
        b: 'About half',
        c: 'Almost none',
        e: 'About a tenth',
        mmr: 300,
        tags: ['Whole-App Generation', 'Behavior Alone'],
        explanation: 'The best agent reimplemented programs from behavior alone at 56 percent, and on SWE-AGI the best solved 19 of 22 standards-driven tasks. Budgets were large, up to 19 days for one attempt. A precise authoritative specification changes what agents can build.'
    },
    {
        setup: 'Generated games often ran but did not match their specifications in 2026 benchmarks.',
        question: 'Which parts of the spec were hardest to get right?',
        a: 'Title screens',
        b: 'Color palettes',
        c: 'Rules, endings',
        e: 'Sound effects',
        mmr: 300,
        tags: ['Whole-App Generation', 'Game Rules'],
        explanation: 'In Spec2Game, with 14 LLMs and 3,330 projects, whether a project executed ran well ahead of whether it met its specification, and game rules and ending conditions were the hardest parts. GameXpert-Bench found agents built playable foundations better than they verified runtime behavior.'
    },
    {
        setup: 'Analysts of varying experience checked AI-generated data analyses in two 2024 qualitative studies.',
        question: 'How did the experienced analysts approach their checks?',
        a: 'Trusted the output',
        b: 'Read the prose',
        c: 'Planned them systematically',
        e: 'Skipped the data',
        mmr: 300,
        tags: ['Checking Unread Code', 'Systematic Analysts'],
        explanation: 'People checking an AI-generated analysis checked the data as much as the code, comparing results with values they already knew and inspecting intermediate tables. Experienced analysts planned their checks systematically. These were small qualitative samples with 2023 tools.'
    },
    {
        setup: 'In 2025, 18 users checked LLM data-wrangling scripts. Some saw tests generated from the prompt\'s constraints, shown visually.',
        question: 'What did those visual tests do for issue detection?',
        a: 'Made it worse',
        b: 'Changed nothing',
        c: 'Improved it',
        e: 'Blocked it',
        mmr: 300,
        tags: ['Checking Unread Code', 'Visual Tests'],
        explanation: 'Tests generated from the prompt\'s constraints and shown visually improved detection of issues in LLM data-wrangling scripts. In a 2022 study, non-programmers who compared the outputs of candidate SQL programs on chosen inputs matched expert annotators at 75 percent accuracy. Behavior on concrete inputs is checkable without reading code.'
    },
    {
        setup: 'In 2025, an agent-based tester checked 120 human-built academic websites and filed bug reports.',
        question: 'What share of its bug reports were false positives?',
        a: 'About 5 percent',
        b: 'About 25 percent',
        c: 'About 85 percent',
        e: 'About 50 percent',
        mmr: 300,
        tags: ['Checking Unread Code', 'False Positives'],
        explanation: 'The agent tester\'s bug reports on 120 websites were 85 percent false positives. On 102 AI-generated web apps in 2026, every vision-language model tested performed poorly at finding the annotated bugs. Handing the check to an AI testing agent is not yet reliable.'
    },
    {
        setup: 'A 2025 review of 101 practitioner sources looked at who checks the output of vibe coding.',
        question: 'Who often took over the checking?',
        a: 'The paid testers',
        b: 'The code reviewers',
        c: 'The AI itself',
        e: 'The security team',
        mmr: 300,
        tags: ['Checking Unread Code', 'Delegated Back'],
        explanation: 'Vibe coders mostly verify by running the app. Quality assurance is often skipped, outputs are kept unmodified, or checks are delegated back to the AI, and builders rarely analyze or edit the code. A 2025 hackathon also observed limited engagement with engineering practice.'
    },
    {
        setup: 'Production traces of GitHub Copilot from 3.2 million users in June 2026 timed each agent turn and each gap.',
        question: 'How long did the gaps between turns usually last?',
        a: 'Milliseconds',
        b: 'Seconds',
        c: 'Minutes',
        e: 'Days',
        mmr: 300,
        tags: ['Iteration & Repair', 'Gaps Between Turns'],
        explanation: 'In 2026 agent workloads, agent turns completed quickly, and the gaps between turns were user idle periods of minutes. Production GitHub Copilot traces and 4,300 Claude Code and Codex sessions agree. In 2025 streamed chat sessions, the wait sat with the model instead.'
    },
    {
        setup: 'Developers in thousands of real IDE chat sessions managed what the model could remember as their projects grew.',
        question: 'Which habit did they use to refresh the context?',
        a: 'Longer messages',
        b: 'Bigger models',
        c: 'New sessions',
        e: 'Pasted logs',
        mmr: 300,
        tags: ['Iteration & Repair', 'Fresh Sessions'],
        explanation: 'Developers in 11,579 Cursor and GitHub Copilot sessions started new sessions to refresh context and kept plans in persistent files. In one 108,000-line build, agents lost coherence across sessions until project knowledge was written down.'
    },
    {
        setup: 'In 2025 live-streamed vibe coding sessions, some participants kept asking for things they had asked for before.',
        question: 'For them, what share of prompts repeated an earlier intent?',
        a: 'Under 1 percent',
        b: 'About 5 percent',
        c: 'Nearly 40 percent',
        e: 'Over 90 percent',
        mmr: 300,
        tags: ['Iteration & Repair', 'Repeated Intent'],
        explanation: 'For some participants, nearly 40 percent of prompts repeated an earlier intent, and builders spent over 20 percent of session time waiting for the model. This was one grounded-theory study of 7 sessions and 254 prompts, with the tools that streamers chose in 2025.'
    },
    {
        setup: 'In 2024 and 2025, researchers tested AI design tools and generative website builders, including with a screen reader.',
        question: 'What did the generated sites and designs ship with?',
        a: 'Full compliance',
        b: 'Typo-level issues',
        c: 'Accessibility failures',
        e: 'Perfect contrast',
        mmr: 300,
        tags: ['Prototype to Production', 'Shipped Sites'],
        explanation: 'AI design tools and website builders produced contrast, target size and screen reader problems, and 84 percent of ChatGPT-built sites from 88 developers had violations in 2024. LLM-built sites from 20 professional developers in 2026 showed consistent structural failures.'
    },
    {
        setup: 'In 2026, seven models worked on 136 Docker, Compose and Kubernetes deployment tasks.',
        question: 'Which stage caused the most failures?',
        a: 'Image naming',
        b: 'File syntax',
        c: 'Service readiness',
        e: 'Port numbering',
        mmr: 300,
        tags: ['Prototype to Production', 'Service Readiness'],
        explanation: 'Seven models resolved 52.9 to 75 percent of deployment tasks in FDE-Bench, with service readiness the largest failure stage. In 2025, six LLMs produced deployable infrastructure templates on the first attempt only 20.8 to 30.2 percent of the time. Going live is a weak step.'
    },
    {
        setup: 'Non-technical users built high-fidelity prototypes by vibe coding in 2025 and 2026. Then the apps needed deploying and maintaining.',
        question: 'What did those later steps depend on?',
        a: 'The same prompts',
        b: 'The users alone',
        c: 'Technical expertise',
        e: 'More prototypes',
        mmr: 300,
        tags: ['Prototype to Production', 'Maintenance Dependence'],
        explanation: 'Non-technical users can build high-fidelity throw-away prototypes, but deployment and long-term maintenance stay dependent on technical expertise. A 2026 survey of 85 users with 39 interviews, a 2025 hackathon and a health educator\'s account agree.'
    },
    {
        setup: 'Six AI app builders built multi-role business apps in 2026. Testers scored concurrency, handling many users at once.',
        question: 'How low did concurrency handling score?',
        a: 'About 95 percent',
        b: 'About 60 percent',
        c: 'About 6 percent',
        e: 'About 40 percent',
        mmr: 300,
        tags: ['Prototype to Production', 'Concurrency'],
        explanation: 'Six app builder platforms produced polished interfaces over absent or broken backends, and none scored above 60 percent on engineering quality. Concurrency handling fell as low as 6 percent. The authors call the results descriptive of their sample.'
    },
    {
        setup: 'Studies from 2024 found that non-programmers lack the shared vocabulary to tell a code model what they want.',
        question: 'Which kind of tool did those studies use?',
        a: 'Autonomous coding agents',
        b: 'Voice assistants',
        c: 'Pre-agent chat tools',
        e: 'Visual page builders',
        mmr: 300,
        tags: ['Builders & Skills', 'Tool Era'],
        explanation: 'People who cannot program hit a communication barrier with code models: they lack the shared vocabulary and technical understanding to say what they want. The evidence is a 2024 study of 67 non-programmers and a 2024 study of 10 low-code customers, both with pre-agent chat tools.'
    },
    {
        setup: 'In 2024, non-native English speaking students solved programming problems by prompting in their own language.',
        question: 'What did those students struggle with?',
        a: 'Solving the problems',
        b: 'Typing the prompts',
        c: 'Naming programming terms',
        e: 'Reading the output',
        mmr: 300,
        tags: ['Builders & Skills', 'Programming Terms'],
        explanation: 'A 2024 study found that non-native English speaking students could solve problems by prompting in their own language but struggled to name programming terms. Writing the request in another language costs accuracy, and the cost shrinks with current commercial models.'
    },
    {
        setup: 'Beginning coders in 2024 had to prompt a code model to solve problems at their own skill level.',
        question: 'How did describing these programs compare with writing them?',
        a: 'Describing was easier',
        b: 'Both were trivial',
        c: 'Describing was harder',
        e: 'Neither was possible',
        mmr: 300,
        tags: ['Builders & Skills', 'Describe Versus Write'],
        explanation: 'Beginners cannot reliably describe in words a program that they could write. 120 beginning coders struggled to write and edit working prompts for problems at their own skill level, and the most common failure of more than 900 CS1 students was leaving out key details.'
    },
    {
        setup: 'A 2025 study rewrote 164 HumanEval prompts at CEFR levels of English and tested them on several models.',
        question: 'On how many models did better English give better code?',
        a: 'One model only',
        b: 'No model',
        c: 'Every model tested',
        e: 'Half the models',
        mmr: 300,
        tags: ['Builders & Skills', 'Across Models'],
        explanation: 'Prompts written at a higher English proficiency gave more correct code with every model tested. Programming knowledge still outweighs writing: in a preregistered 2026 study, CS achievement added about twice the unique variance of writing skill.'
    },
    {
        setup: 'In 2026, ProjDevBench judges found that agent-built projects passed their basic functionality checks.',
        question: 'Which area did the judges still find failing?',
        a: 'Basic features',
        b: 'Color themes',
        c: 'Resource management',
        e: 'Button labels',
        mmr: 300,
        tags: ['Whole-App Generation', 'Resource Handling'],
        explanation: 'Generated projects pass basic functionality and fail on system design, the data layer and resource management. A 2026 backend study also named data-layer defects as the leading root cause.'
    },
    {
        setup: 'RAL-Bench in 2026 scored 16 frontier models on generating whole applications, zero-shot.',
        question: 'How many models exceeded a 45 percent functional score?',
        a: 'All of them',
        b: 'Most of them',
        c: 'None of them',
        e: 'Half of them',
        mmr: 300,
        tags: ['Whole-App Generation', 'No Model Passed'],
        explanation: 'No model of 16 exceeded a 45 percent functional score on application-level generation. Near-saturated function-level scores do not carry over to whole applications: in 2025, HumanEval Pass@1 stood at 99.4 percent while Web-Bench project tasks stayed low.'
    },
    {
        setup: 'A team picks a model for a niche framework project by its general coding benchmark rank.',
        question: 'What does the evidence suggest they do instead?',
        a: 'Trust the rank',
        b: 'Pick the newest',
        c: 'Test their domain',
        e: 'Pick the cheapest',
        mmr: 300,
        tags: ['Whole-App Generation', 'Domain Testing'],
        explanation: 'A model\'s general coding rank does not carry over to specialized frameworks. Top general-domain models did not consistently lead across 12 application domains, and the best coding agent reached about a third of domain-specific project tasks. A trial in the target domain tells the team more than the general rank.'
    },
    {
        setup: 'Marketing and sales staff could not reliably verify AI-generated analyses in a 2025 study.',
        question: 'Which other group showed the same verification gap?',
        a: 'Senior engineers',
        b: 'Security auditors',
        c: 'Novice programmers',
        e: 'Data scientists',
        mmr: 300,
        tags: ['Checking Unread Code', 'Beginners Too'],
        explanation: 'People who cannot program cannot reliably verify AI-generated code. Business users warned that the AI errs still missed critical flaws, and studies of beginners judging generated code and editing prompts in 2024 and 2025 found consistent results.'
    },
    {
        setup: 'In 2024, 15 CS1 students had ChatGPT available while they solved their course tasks.',
        question: 'How often did they paste the full task?',
        a: 'Nearly all',
        b: 'About a third',
        c: 'About 5 percent',
        e: 'About 90 percent',
        mmr: 300,
        tags: ['Checking Unread Code', 'Pasted Tasks'],
        explanation: 'Novices given an AI assistant often hand it the whole task and rarely verify the solution it returns. About a third of the cases pasted the full task, and a 2025 Replit think-aloud study of students agrees.'
    },
    {
        setup: 'A 2025 survey of 527 accounts found that people who code with AI mostly check it by running it.',
        question: 'Whose checking habits does that survey describe?',
        a: 'Professional testers',
        b: 'Security auditors',
        c: 'Research coders',
        e: 'Hackathon teams',
        mmr: 300,
        tags: ['Checking Unread Code', 'Survey Population'],
        explanation: 'People who code with AI mostly check its output by running it, and automated tests and review by another person are rare. The 527 accounts came from researchers who write code, with tools of 2025, and a grey literature review of skipped testing agrees.'
    },
    {
        setup: 'SQLucid step-by-step query explanations were tested against two earlier error-correction methods in 2024.',
        question: 'How did SQLucid compare with the earlier methods?',
        a: 'Clearly worse',
        b: 'Equally good',
        c: 'Clearly better',
        e: 'Slightly worse',
        mmr: 300,
        tags: ['Checking Unread Code', 'Earlier Methods'],
        explanation: 'With interactive step-by-step explanations, accuracy at catching query errors rose from 48 to 85 percent, against 56 and 67 percent for two earlier correction methods. How a generated database query is shown decides how many errors non-experts catch.'
    },
    {
        setup: 'A course plans to replace compiler errors with GPT-4 explanations to speed up novice repairs.',
        question: 'What does the 2024 evidence predict for repair speed?',
        a: 'Large speedup',
        b: 'Slower repairs',
        c: 'Little speedup',
        e: 'Instant fixes',
        mmr: 300,
        tags: ['Iteration & Repair', 'Course Decision'],
        explanation: 'In a 2024 study of 106 students, GPT-4 explanations beat compiler messages in only 1 of 6 tasks. A plain-language explanation makes novices feel the error is clearer without making them fix it faster, and a 2026 study agrees.'
    },
    {
        setup: 'One 2025 study linked error-fix queries to runnable frontend code for students restricted to LLM-written code.',
        question: 'What did that study leave untested?',
        a: 'Error-fix queries',
        b: 'Runnable code',
        c: 'Different models',
        e: 'Student prompts',
        mmr: 300,
        tags: ['Iteration & Repair', 'Untested Models'],
        explanation: 'Students who asked the LLM to fix errors were more likely to end with runnable code, regardless of prior knowledge. The study used one frontend framework, did not compare models, and is one study only.'
    },
    {
        setup: 'Novices who ask an AI for debugging help mostly send short requests with little context.',
        question: 'Whose requests does this evidence describe?',
        a: 'Professional teams',
        b: 'Whole-app builders',
        c: 'Coursework students',
        e: 'Enterprise users',
        mmr: 300,
        tags: ['Iteration & Repair', 'Coursework Scope'],
        explanation: 'Many debugging queries gave no description of the problem or the intended behavior, and ChatGPT users wrote brief zero-shot prompts and rarely refined them. The evidence covers students on course tasks, not builders of whole apps.'
    },
    {
        setup: 'A manager plans a vibe coding project with one prompt budgeted for each feature.',
        question: 'What should the plan assume instead?',
        a: 'Single prompts',
        b: 'Fixed templates',
        c: 'Revision passes',
        e: 'Final rewrites',
        mmr: 300,
        tags: ['Iteration & Repair', 'Revision Passes'],
        explanation: 'Vibe coding in practice is an iterative loop of generation, evaluation and revision, not a single prompt. A multivocal review of 47 sources and two 2025 studies of recorded sessions found this loop, against the common one-shot framing.'
    },
    {
        setup: 'Domain experts with little coding experience built working tools in hours or minutes, according to 2026 case reports.',
        question: 'What kind of tool did these cases build?',
        a: 'Enterprise platforms',
        b: 'Multi-tenant systems',
        c: 'Single-purpose tools',
        e: 'Operating systems',
        mmr: 300,
        tags: ['Prototype to Production', 'Narrow Scope'],
        explanation: 'Domain experts built an omics analysis platform in under 10 minutes and a clinical inventory app in about 13 hours. These are single-purpose tools, self-evaluated by their builders, narrow in scope and silent on long-term upkeep.'
    },
    {
        setup: 'A shop owner with no coding background built a site with an AI full-site generator and now wants custom changes.',
        question: 'What does the 2025 novice study predict next?',
        a: 'Easy upkeep',
        b: 'Steady results',
        c: 'More failures',
        e: 'Fewer failures',
        mmr: 300,
        tags: ['Prototype to Production', 'Owner Changes'],
        explanation: 'Novices in an AI full-site generator finish onboarding but fail more as the work moves to customization: task completion fell to 67 and then 33 percent. A 2026 study also found non-technical users blocked past prototyping.'
    },
    {
        setup: 'Untrained developers rarely ask GitHub Copilot for accessible code, and they skip the manual steps it suggests.',
        question: 'Which wider problem does this help explain?',
        a: 'Slower builds',
        b: 'Higher costs',
        c: 'Inaccessible sites',
        e: 'Fewer features',
        mmr: 300,
        tags: ['Prototype to Production', 'Cause of Failures'],
        explanation: 'Developers without accessibility training rarely ask an AI coding assistant for accessible code and skip suggested manual steps such as replacing placeholder alt text. This gives a cause for the accessibility failures that most prompt-built websites ship with.'
    },
    {
        setup: 'In 2025, a grey literature review read 518 first-hand accounts of why people vibe code.',
        question: 'Which motives did the accounts name most?',
        a: 'Cost and security',
        b: 'Fun and status',
        c: 'Speed and accessibility',
        e: 'Jobs and grades',
        mmr: 300,
        tags: ['Builders & Skills', 'Main Motives'],
        explanation: 'What draws people to vibe coding differs by experience. Non-developers come for accessibility, novices for learning, and professionals use it at work. The 2025 review of 518 first-hand accounts named speed and accessibility as the main motives.'
    },
    {
        setup: 'In a 2026 dataset of open-source agent sessions, the agent wrote virtually all committed code in 41 percent.',
        question: 'About what share were entirely human-written?',
        a: 'About 1 percent',
        b: 'About 70 percent',
        c: 'About a quarter',
        e: 'About 90 percent',
        mmr: 300,
        tags: ['Builders & Skills', 'Human-Only Sessions'],
        explanation: 'Real coding agent use is bimodal. In 41 percent of sessions the agent wrote virtually all committed code, and in 25 percent the human wrote all of it. The dataset covers almost 18,000 open-source sessions, mostly Claude Code.'
    },
    {
        setup: 'A 2025 hackathon study found that women used generative AI less than men for coding and prototyping.',
        question: 'What did that study actually measure?',
        a: 'Build outcomes',
        b: 'Code quality',
        c: 'Self-reported use',
        e: 'Prize results',
        mmr: 300,
        tags: ['Builders & Skills', 'Self-Reported Use'],
        explanation: 'Generative AI has not evened out who does the technical building. Women reported less use than men for coding, prototyping and API integration. The data is self-reported use, not build outcomes.'
    },
    {
        setup: 'In a 2025 task study, developers with visual impairments used an AI coding assistant.',
        question: 'Besides conveying intent, what did they struggle with?',
        a: 'Learning shortcuts',
        b: 'Buying licenses',
        c: 'Interpreting output',
        e: 'Finding tutorials',
        mmr: 300,
        tags: ['Builders & Skills', 'Interpreting Output'],
        explanation: 'Blind and low-vision programmers gain speed and access from AI code assistants but meet new barriers. They struggle to convey intent and to interpret output across views, are flooded by suggestions, and are more exposed to hallucinations.'
    },
    {
        setup: 'A startup in 2025 plans to launch a website built from scratch by the leading agent, untested.',
        question: 'What did 2025 benchmarks show such sites do?',
        a: 'Pass every test',
        b: 'Pass most tests',
        c: 'Fail most tests',
        e: 'Never compile',
        mmr: 300,
        tags: ['Whole-App Generation', 'Launch Plan'],
        explanation: 'Building a working website from scratch failed most functional tests for the leading 2025 pairings. The best agent and model passed under a third of test cases, and Claude 3.7 Sonnet solved about a quarter of sequential tasks first time.'
    },
    {
        setup: 'A team must generate its backend in Django, a convention-heavy framework, instead of minimal Flask.',
        question: 'What does the evidence predict for the generated backend?',
        a: 'Fewer failures',
        b: 'Identical results',
        c: 'More failures',
        e: 'Zero failures',
        mmr: 300,
        tags: ['Whole-App Generation', 'Framework Conventions'],
        explanation: 'Generated backends fail more in less popular or convention-heavy frameworks than in minimal ones. A 2026 study in eight frameworks and BaxBench in 2025 both point the same way.'
    },
    {
        setup: 'In 2024, GPT-4o turned screenshots of web pages into code, and some elements ended up misplaced.',
        question: 'What else did it do to page elements?',
        a: 'Animated them',
        b: 'Encrypted them',
        c: 'Omitted them',
        e: 'Translated them',
        mmr: 300,
        tags: ['Whole-App Generation', 'Element Errors'],
        explanation: 'Turning a screenshot or mockup into a web page fails mostly on the visual elements themselves. Models omit, distort and misplace elements, and they generate interactive behavior worse than the static page.'
    },
    {
        setup: 'RepoZero, a 2026 whole-repository benchmark, named one direction as critical for generated apps.',
        question: 'Which direction did RepoZero name?',
        a: 'Larger context windows',
        b: 'Faster token output',
        c: 'Self-verification through tests',
        e: 'Longer prompts',
        mmr: 300,
        tags: ['Whole-App Generation', 'Self-Verification'],
        explanation: 'Self-testing during generation predicts whether a generated application works, with a strong correlation of about 0.72 across 16 frontier models. RepoZero independently names self-verification through generated tests as the critical direction.'
    },
    {
        setup: 'In 2026, ProjDevBench found agent-built projects failing on system design and resource management.',
        question: 'Which third area also failed?',
        a: 'Basic functionality',
        b: 'Starter features',
        c: 'Data layer',
        e: 'Core happy paths',
        mmr: 300,
        tags: ['Whole-App Generation', 'Data Layer'],
        explanation: 'Generated projects pass basic functionality and fail on system design, the data layer and resource management. A 2026 backend study also named data-layer defects the leading root cause.'
    },
    {
        setup: 'A 2025 study of 32 CS1 students measured how well they understood LLM-generated code.',
        question: 'Which kind of code does that finding cover?',
        a: 'Own AI-assisted code',
        b: 'Textbook examples',
        c: 'Code others generated',
        e: 'Exam solutions',
        mmr: 300,
        tags: ['Checking Unread Code', 'Code Ownership'],
        explanation: 'Beginning programmers understood what LLM-generated code does in only about a third of task instances, with automation bias among the causes. The finding covers code the student did not write, not their own AI-assisted code.'
    },
    {
        setup: 'A 2026 analysis checked 300 user interfaces generated by three commercial models for semantic accessibility violations.',
        question: 'About how many violations did it find?',
        a: 'Under 10',
        b: 'About 50',
        c: 'Over 500',
        e: 'Over 50,000',
        mmr: 300,
        tags: ['Checking Unread Code', 'Violation Count'],
        explanation: 'A generated interface can pass automated accessibility checks and still fail screen reader users. The 300 UIs held 541 semantic violations, such as meaningless alt text, that syntactic checkers cannot see.'
    },
    {
        setup: 'In 2026, VISTA scored 14 coding systems on generated web apps and on generated mobile apps.',
        question: 'On which platform was the best joint score lower?',
        a: 'Web apps',
        b: 'Both equal',
        c: 'Mobile apps',
        e: 'Neither platform',
        mmr: 300,
        tags: ['Checking Unread Code', 'Platform Gap'],
        explanation: 'A generated app can look right and still fail in behavior. On VISTA, 13 of 14 systems scored lower on behavior than on visual match, and the best joint score was about 0.55 on web and about 0.38 on mobile.'
    },
    {
        setup: 'Two studies of CS1 students compared expert-style error help with stock LLM explanations, in 2024 and 2025.',
        question: 'What design did both studies use?',
        a: 'Field telemetry',
        b: 'Survey only',
        c: 'Within-subjects design',
        e: 'Single case',
        mmr: 300,
        tags: ['Iteration & Repair', 'Study Design'],
        explanation: 'Error help shaped like the explanation of an expert speeds novice repair where a stock LLM explanation does not. Both studies were within-subjects, with CS1 students on six debugging tasks each.'
    },
    {
        setup: 'In a 2026 course, more than 900 CS1 students saw their prompts to GPT-4o mini fail.',
        question: 'Which step did they mostly skip?',
        a: 'Adding detail',
        b: 'Restating intent',
        c: 'Tracing tests',
        e: 'Rewording requests',
        mmr: 300,
        tags: ['Iteration & Repair', 'Skipped Step'],
        explanation: 'When a generated program is wrong, novices add detail to the request instead of starting over or reading the code. Students whose prompts failed clarified their intent instead of tracing the code or the failing tests.'
    },
    {
        setup: 'Researchers read 11,579 Cursor and GitHub Copilot chat sessions, turn by turn, from 2025 to 2026.',
        question: 'What did the opening turns of a session mostly do?',
        a: 'Fixed bugs',
        b: 'Wrote tests',
        c: 'Framed the task',
        e: 'Finished the job',
        mmr: 300,
        tags: ['Iteration & Repair', 'Opening Turns'],
        explanation: 'Most prompting in a vibe coding session is repair, not new features. In IDE chat sessions the opening turns framed the task, and modification and debugging then persisted across consecutive turns.'
    },
    {
        setup: 'A 2026 review mapped where vibe coding evidence is strong and where it is thin.',
        question: 'What evidence stays limited for production use?',
        a: 'Prototype speed',
        b: 'Interface polish',
        c: 'Long-term maintainability',
        e: 'Demo quality',
        mmr: 300,
        tags: ['Prototype to Production', 'Limited Evidence'],
        explanation: 'The evidence for vibe coding is strongest for prototypes and user-interface work and weakest for production, data-intensive and safety-critical use. Maintainability evidence remains limited. The review describes where evidence exists, not a failure rate.'
    },
    {
        setup: 'Product teams use vibe coding for early prototypes and rarely for production, per 2025 and 2026 research.',
        question: 'How was that product team evidence gathered?',
        a: 'Telemetry logs',
        b: 'Benchmark runs',
        c: 'Interviews, surveys',
        e: 'Controlled trials',
        mmr: 300,
        tags: ['Prototype to Production', 'Team Evidence'],
        explanation: 'Product teams use vibe coding for early front-end prototypes and rarely for production, and integration is the main bottleneck after the MVP. The evidence is interviews with 22 product team members and a survey of 85 users.'
    },
    {
        setup: 'In 2026, one paper ran four studies of Android screens generated by ChatGPT, Sabiá and GitHub Copilot.',
        question: 'How many mobile UI types did the studies cover?',
        a: 'One type',
        b: 'Two types',
        c: 'Seven types',
        e: 'Ten types',
        mmr: 300,
        tags: ['Prototype to Production', 'Screen Types'],
        explanation: 'Generated native Android screens carry accessibility faults too, and the layout toolkit matters. One 2026 paper with four studies covered seven mobile UI types and found 702 issues.'
    },
    {
        setup: 'A 2026 survey compared how non-coders, novices and professionals judge and verify vibe-coded software.',
        question: 'About how many vibe coders answered it?',
        a: 'About 16',
        b: 'About 1,600',
        c: 'About 160',
        e: 'About 16,000',
        mmr: 300,
        tags: ['Builders & Skills', 'Survey Size'],
        explanation: 'Non-coders, novices and professional developers perceive the quality of vibe-coded software similarly, but their capacity to evaluate, debug and verify it differs with experience. The evidence is a 2026 survey of 162 vibe coders and a 2025 think-aloud study.'
    },
    {
        setup: 'A 2025 interview study placed professional developers on a continuum of how they work with coding agents.',
        question: 'What sat at the two ends of that continuum?',
        a: 'Speed and cost',
        b: 'Fear and trust',
        c: 'Delegation, co-creation',
        e: 'Junior and senior',
        mmr: 300,
        tags: ['Builders & Skills', 'Continuum Ends'],
        explanation: 'Experienced professional developers mostly do not vibe code with agents. They keep control and steer the agent. A 2025 interview study placed developers on a continuum from delegation to co-creation.'
    },
    {
        setup: 'In 2025 and 2026 studies, how people worked together decided results with generative AI more than expertise did.',
        question: 'Whose results does that evidence cover?',
        a: 'Solo founders',
        b: 'Lone hobbyists',
        c: 'Student teams',
        e: 'AI agents alone',
        mmr: 300,
        tags: ['Builders & Skills', 'Team Scope'],
        explanation: 'In teams that build with generative AI, how the team works decides the result more than technical expertise or access to AI. The evidence is student hackathons and team experiments in 2025 and 2026. It covers teams, not solo builders.'
    },
    {
        setup: 'In 2026, frontier agents in SWE-AGI built systems of 1,000 to 10,000 lines and solved most tasks.',
        question: 'What input did the agents build those systems from?',
        a: 'Vague user stories',
        b: 'Screenshots only',
        c: 'Authoritative standards',
        e: 'Chat transcripts',
        mmr: 300,
        tags: ['Whole-App Generation', 'Spec Input'],
        explanation: 'Given a precise authoritative specification, 2026 frontier agents built large whole systems. The best solved 19 of 22 standards-driven tasks of 1,000 to 10,000 lines in SWE-AGI. The budgets were large.'
    },
    {
        setup: 'Benchmarks from 2024 to 2026 checked whether top general coding models also lead in specialized application domains.',
        question: 'Across how many domains did DomainCodeBench test them?',
        a: '2 domains',
        b: '120 domains',
        c: '12 domains',
        e: '1 domain',
        mmr: 300,
        tags: ['Whole-App Generation', 'Domain Count'],
        explanation: 'A model\'s general coding rank does not carry over to specialized frameworks. Top general-domain models did not consistently lead across 12 application domains in DomainCodeBench, and the best coding agent reached 34.2 percent on domain-specific project tasks.'
    },
    {
        setup: 'In 2025, Web-Bench tested Claude 3.7 Sonnet on 50 web projects.',
        question: 'How was each Web-Bench project structured?',
        a: 'Single large task',
        b: 'Random puzzles',
        c: 'Sequential tasks',
        e: 'Parallel teams',
        mmr: 300,
        tags: ['Whole-App Generation', 'Task Sequences'],
        explanation: 'Building a working website from scratch failed most functional tests for the leading 2025 pairings. Claude 3.7 Sonnet solved 25.1 percent of sequential project tasks first time in Web-Bench, which held 50 projects of 20 tasks each.'
    },
    {
        setup: 'Business users were told that the AI often errs before they checked its generated analyses.',
        question: 'How much did that warning protect them?',
        a: 'Completely',
        b: 'Quite well',
        c: 'Very little',
        e: 'Mostly well',
        mmr: 300,
        tags: ['Checking Unread Code', 'Warning Effect'],
        explanation: 'People who cannot program cannot reliably verify AI-generated code. Business users warned that the AI errs still missed critical flaws, many needing no technical knowledge, in a 2025 survey study. Beginners judging generated code showed the same.'
    },
    {
        setup: 'A team reports that its generated web app works, judged by one automated evaluator.',
        question: 'What must the report also state?',
        a: 'Prompt length',
        b: 'Model price',
        c: 'Which evaluator',
        e: 'Build time',
        mmr: 300,
        tags: ['Checking Unread Code', 'Reporting Verdicts'],
        explanation: 'Whether a generated app counts as working depends on who checks. Pairwise step-level agreement between evaluators ranged from 31.8 to 93.6 percent in two 2026 benchmarks, so a verdict means little without its evaluator.'
    },
    {
        setup: 'In 2024, non-experts checked generated database queries with SQLucid interactive step-by-step explanations.',
        question: 'About how far did their accuracy rise?',
        a: 'About 2 points',
        b: 'About 10 points',
        c: 'About 40 points',
        e: 'About 90 points',
        mmr: 300,
        tags: ['Checking Unread Code', 'Accuracy Gain'],
        explanation: 'How a generated database query is shown decides how many errors non-experts catch. With interactive step-by-step explanations, accuracy rose from 48 to 85 percent in a 2024 study, against 56 and 67 percent for two earlier correction methods.'
    },
    {
        setup: 'Four studies from 2023 to 2025 found that visible steps made errors in AI data analysis easier to find.',
        question: 'How large was each study\'s group?',
        a: 'Over 1,000',
        b: 'About 500',
        c: 'Under 25',
        e: 'About 200',
        mmr: 300,
        tags: ['Checking Unread Code', 'Group Sizes'],
        explanation: 'Breaking AI-generated data analysis into visible steps helps people check it. The evidence is four small within-subjects studies from 2023 to 2025, with 18, 24, 12 and 18 participants, and research prototypes rather than commercial builders.'
    },
    {
        setup: 'In 2025 streamed sessions, builders spent over 20 percent of their time waiting for the model.',
        question: 'How had the long waits changed by 2026?',
        a: 'Grew much longer',
        b: 'Stayed the same',
        c: 'Moved to users',
        e: 'Vanished entirely',
        mmr: 300,
        tags: ['Iteration & Repair', 'Shifted Waits'],
        explanation: 'In 2026 agent workloads the long waits sit at the user. Agent turns complete quickly, and the gaps between turns are user idle periods of minutes. This bounds the 2025 finding of waiting for the model in streamed chat sessions.'
    },
    {
        setup: 'In 2026, introductory students in a prompt-centered course met bugs in generated code.',
        question: 'How did those bugs get into the code?',
        a: 'Random model errors',
        b: 'Student typos',
        c: 'Injected on purpose',
        e: 'Network glitches',
        mmr: 300,
        tags: ['Iteration & Repair', 'Bug Origin'],
        explanation: 'Learners who meet a runnable bug in generated code tend to edit the code directly, while a wrong program caused by the prompt leads them to refine the prompt. The evidence is 2,636 sessions from 917 students in a 2026 course with injected bugs.'
    },
    {
        setup: 'An LLM teaching assistant logged more than 2,500 student questions over a 2023 semester.',
        question: 'About how many students asked those questions?',
        a: 'About 5',
        b: 'About 500',
        c: 'About 50',
        e: 'About 5,000',
        mmr: 300,
        tags: ['Iteration & Repair', 'Student Count'],
        explanation: 'Novices who ask an AI for debugging help mostly send short requests with little context. The evidence is more than 2,500 queries from 52 students to an LLM teaching assistant in 2023, and a 2025 lab study of 20 students with ChatGPT.'
    },
    {
        setup: 'Novices fell into a loop of pasting wrong generated code back and asking the AI to fix it.',
        question: 'Which kind of task set off that loop?',
        a: 'Short trivial exercises',
        b: 'Pure reading quizzes',
        c: 'Tasks beyond AI',
        e: 'Small group projects',
        mmr: 300,
        tags: ['Iteration & Repair', 'Loop Trigger'],
        explanation: 'Novices given a task that the AI cannot solve outright fall into a loop of submitting the wrong generated code and asking the AI to fix it, instead of diagnosing the fault. Studies of 2024 and 2025 with ChatGPT and GPT-4o showed it.'
    },
    {
        setup: 'A 2026 review mapped where evidence for vibe coding is strong and where it is weak.',
        question: 'Besides safety-critical work, where is the evidence weakest?',
        a: 'UI mockups',
        b: 'Landing pages',
        c: 'Data-intensive systems',
        e: 'Personal tools',
        mmr: 300,
        tags: ['Prototype to Production', 'Thin Evidence'],
        explanation: 'The evidence for vibe coding is strongest for prototypes and user-interface work and weakest for production, data-intensive and safety-critical use. The map describes where evidence exists, not a measured failure rate.'
    },
    {
        setup: 'In 2025, GPT-4o and human developers handled the same real requests from non-technical users.',
        question: 'About how far behind the humans was GPT-4o?',
        a: 'About 2 points',
        b: 'About 50 points',
        c: 'About 17 points',
        e: 'About 80 points',
        mmr: 300,
        tags: ['Prototype to Production', 'Human Gap'],
        explanation: 'Even with deployment abstracted away, an LLM built and deployed working code for 71.47 percent of real prompts from non-technical users, against 88.99 percent for humans. The evidence is one 2025 study with GPT-4o.'
    },
    {
        setup: 'In 2024, 88 developers built websites by prompting ChatGPT, and most sites had accessibility violations.',
        question: 'Which model generation did those developers prompt?',
        a: 'GPT-5',
        b: 'o3',
        c: 'GPT-3.5',
        e: 'Llama-4',
        mmr: 300,
        tags: ['Prototype to Production', 'Model Era'],
        explanation: 'Websites built from prompts mostly ship with accessibility failures. 84 percent of sites that 88 developers built with ChatGPT on GPT-3.5 in 2024 had violations, and AI design tools and website builders showed similar problems.'
    },
    {
        setup: 'Two studies by one group found that untrained developers rarely ask GitHub Copilot for accessible code.',
        question: 'About how many developers took part in each study?',
        a: 'About 2,000',
        b: 'About 200',
        c: 'About 20',
        e: 'About 20,000',
        mmr: 300,
        tags: ['Prototype to Production', 'Sample Sizes'],
        explanation: 'Developers without accessibility training rarely ask an AI coding assistant for accessible code, and they skip the manual steps it suggests. The evidence is a 2024 study of 16 developers and a 2025 study of 20 novices with GitHub Copilot.'
    },
];
exports.default = seniorQuestions;
