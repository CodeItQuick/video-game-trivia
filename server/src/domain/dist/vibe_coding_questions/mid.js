"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midQuestions = [
    {
        setup: 'A 2026 benchmark asked 16 frontier models to build web apps from specifications, then tested each app in a browser.',
        question: 'What share of held-out workflows did the best model pass?',
        a: 'About 95 percent',
        b: 'About 80 percent',
        c: 'About 60 percent',
        e: 'About 10 percent',
        mmr: 200,
        tags: ['Whole-App Generation', 'End-to-End Success'],
        explanation: 'The best model reached 61.8 percent on the held-out test split. Other 2026 benchmarks agree: ' +
            'the leading model built a fully correct app first time in under half of tasks, and project-level ' +
            'acceptance ran from about 27 to 55 percent. Building a whole working app from a description is still ' +
            'unreliable.'
    },
    {
        setup: 'A benchmark had models keep extending web apps that the same model had generated earlier.',
        question: 'What happened to most models?',
        a: 'Most improved',
        b: 'No change',
        c: 'Most degraded',
        e: 'All failed',
        mmr: 200,
        tags: ['Whole-App Generation', 'Compounding Errors'],
        explanation: 'Seven of nine models got worse when they extended their own code, and complete failures rose ' +
            'sharply. Extending a stable reference codebase was easier than building from zero. A vibe-coded app ' +
            'that grows by prompt after prompt is building on the weakest foundation the benchmark tested.'
    },
    {
        setup: 'A benchmark recorded what 16 frontier models did while generating whole web apps.',
        question: 'Which behavior best predicted a working app?',
        a: 'Longer prompts',
        b: 'More files',
        c: 'Self-run tests',
        e: 'Bigger context',
        mmr: 200,
        tags: ['Whole-App Generation', 'Self-Testing'],
        explanation: 'Whether the model tested its own work during generation correlated with end-to-end accuracy at ' +
            'r = 0.72. The link is correlational, but a separate benchmark also points to self-verification through ' +
            'generated tests as the key direction. A builder who cannot read code still controls whether testing ' +
            'happens.'
    },
    {
        setup: '355 students solved programming tasks by mixing prompts to an AI with editing the code by hand.',
        question: 'How did their manual editing change as tasks got harder?',
        a: 'Became rarer',
        b: 'Full rewrites',
        c: 'Frequent, small',
        e: 'Stayed the same',
        mmr: 200,
        tags: ['Iteration & Repair', 'Manual Editing'],
        explanation: 'Students prompted for a first solution, then edited more often as complexity rose. Most edits ' +
            'were short last-mile repairs, many touching a single line. Deciding when to switch from prompting to ' +
            'editing is itself part of the skill.'
    },
    {
        setup: 'Marketing and sales staff checked AI-generated data analyses, were told the AI often errs, and were asked to find mistakes.',
        question: 'How well did they find the mistakes?',
        a: 'Found nearly all',
        b: 'Only subtle ones',
        c: 'Missed critical flaws',
        e: 'Flagged everything',
        mmr: 200,
        tags: ['Checking Unread Code', 'Non-Programmers'],
        explanation: 'They often missed flaws serious enough to change a decision, many of which needed no technical ' +
            'knowledge to spot. Beginners judging generated code show the same gap. A warning that the AI makes ' +
            'mistakes does not give someone the means to find them.'
    },
    {
        setup: 'An evaluation of six AI app builder platforms asked each to build multi-role business apps.',
        question: 'What did the polished user interfaces often hide?',
        a: 'Production-ready code',
        b: 'Excess test code',
        c: 'Broken backends',
        e: 'Unused features',
        mmr: 200,
        tags: ['Prototype to Production', 'App Builders'],
        explanation: 'Visually polished front ends often sat on absent or broken backend infrastructure, no platform ' +
            'scored above 60 percent on engineering quality, and concurrency handling fell as low as 6 percent. A ' +
            'demo that looks finished is a poor guide to whether it is ready to ship.'
    },
    {
        setup: 'Across 20 experiments with 737 participants, groups vibe coded with either humans or AI giving the instructions.',
        question: 'Which arrangement performed best?',
        a: 'AI-led instructions',
        b: 'Humans do everything',
        c: 'Human-led hybrid',
        e: 'AI does everything',
        mmr: 200,
        tags: ['Builders & Skills', 'Human Guidance'],
        explanation: 'People gave uniquely effective high-level instructions, while AI-provided instructions often led ' +
            'to performance collapse. Hybrid groups did best when humans led with the instructions and the AI ' +
            'handled evaluation. Direction is the part of vibe coding that the human is best placed to keep.'
    },
    {
        setup: 'Novices fixed buggy programs using either the compiler error message or a plain-language explanation from GPT-4.',
        question: 'How did the GPT-4 explanations affect fix times?',
        a: 'Always faster',
        b: 'Always slower',
        c: 'Rarely faster',
        e: 'Twice as fast',
        mmr: 200,
        tags: ['Iteration & Repair', 'Error Explanations'],
        explanation: 'GPT-4 explanations beat the plain compiler message in only 1 of 6 tasks, measured by time to fix. ' +
            'A later study found rewritten messages rated clearer and less demanding without any significant gain ' +
            'in objective debugging. An explanation that feels better does not make the reader a faster fixer.'
    },
    {
        setup: 'A survey compared non-coders, novices and professional developers who all vibe code.',
        question: 'What differed most between the groups?',
        a: 'Views on quality',
        b: 'Tools they chose',
        c: 'Ability to verify',
        e: 'Nothing at all',
        mmr: 200,
        tags: ['Builders & Skills', 'Experience'],
        explanation: 'All three groups saw both the strengths and the limits of vibe-coded software in much the same ' +
            'way. What differed was the capacity to evaluate, debug and verify it, which tracked experience. The ' +
            'authors call it a perception-action gap: awareness of risk is shared, the means to act on it is not.'
    },
    {
        setup: 'A review of 47 peer-reviewed and practitioner sources described how vibe coding actually proceeds.',
        question: 'What shape does the work take?',
        a: 'One-shot prompt',
        b: 'Fixed pipeline',
        c: 'Iterative loop',
        e: 'Pair programming',
        mmr: 200,
        tags: ['Iteration & Repair', 'Workflow'],
        explanation: 'Vibe coding is often framed as a single prompt that produces an app. The evidence describes a ' +
            'loop of generation, evaluation and revision instead, and recorded sessions show builders cycling ' +
            'between prompting, running the app and repairing it.'
    },
    {
        setup: 'Learners took a computational thinking test, which measures breaking problems into parts. Then they built software with ChatGPT.',
        question: 'What did the computational thinking score predict?',
        a: 'Typing speed',
        b: 'Prompt length',
        c: 'Build success',
        e: 'Nothing useful',
        mmr: 200,
        tags: ['Builders & Skills', 'Decomposition'],
        explanation: 'The computational thinking score predicted who could develop software with ChatGPT, and learners without programming knowledge could not turn a task into requests the model could act on. In a 2025 study, technical expertise, not AI familiarity or communication skill, predicted success.'
    },
    {
        setup: 'Researchers compared students who did well with an AI coding assistant against students who struggled.',
        question: 'What did the successful students do more?',
        a: 'Prompt faster',
        b: 'Copy answers',
        c: 'Plan first',
        e: 'Avoid testing',
        mmr: 200,
        tags: ['Builders & Skills', 'Planning'],
        explanation: 'High-resilience students planned significantly more and worked in a reflective cycle, and high computational-thinking students used the assistant to understand code. Struggling students used it reactively for answers. A large log study found reflection rare overall.'
    },
    {
        setup: 'A 2026 survey asked 162 vibe coders, from non-coders to professionals, how good their vibe-coded software was.',
        question: 'How did the groups\' quality ratings compare?',
        a: 'Experts rated lower',
        b: 'Novices rated higher',
        c: 'Rated it similarly',
        e: 'Non-coders rated lowest',
        mmr: 200,
        tags: ['Builders & Skills', 'Perceived Quality'],
        explanation: 'Non-coders, novices and professionals perceived the quality of vibe-coded software similarly, but their capacity to evaluate, debug and verify it differed with experience. A shared opinion of the result hides a gap in who can check it.'
    },
    {
        setup: 'A 2025 study measured how women and men used generative AI at one of the largest hackathons.',
        question: 'Where was the gap between them widest?',
        a: 'Idea brainstorming',
        b: 'Market research',
        c: 'Technical building',
        e: 'Nowhere at all',
        mmr: 200,
        tags: ['Builders & Skills', 'Who Builds'],
        explanation: 'Women used generative AI less than men for coding, prototyping and API integration, with minimal or reversed gaps for brainstorming and market research. A survey of 2,692 students found that men used chatbots more often. The AI has not evened out who does the technical building.'
    },
    {
        setup: 'In 2025, the leading agent and model pairing built websites from scratch, and each site faced functional tests.',
        question: 'What share of test cases did the best pairing pass?',
        a: 'About 90 percent',
        b: 'About 60 percent',
        c: 'About 30 percent',
        e: 'Under 5 percent',
        mmr: 200,
        tags: ['Whole-App Generation', 'Websites From Scratch'],
        explanation: 'The best agent and model in WebGen-Bench passed 27.8 percent of test cases, and Claude 3.7 Sonnet solved 25.1 percent of sequential project tasks first time in Web-Bench. Frontier rates rose in 2026, but building a whole site from scratch still failed most tests in 2025.'
    },
    {
        setup: 'Models turned screenshots of web pages into code. Researchers compared the static page with its interactive behavior.',
        question: 'Which half did the models generate worse?',
        a: 'Static page',
        b: 'Both equally',
        c: 'Interactive behavior',
        e: 'Neither half',
        mmr: 200,
        tags: ['Whole-App Generation', 'Screenshot to Page'],
        explanation: 'Design2Code found models omitting, distorting and misplacing visual elements, and judges found GPT-4V pages fit to replace the original in 49 percent of cases. Interaction2Code found interactive behavior generated worse than the static page. A screenshot carries the look, not what the buttons do.'
    },
    {
        setup: 'You want a model to build an app. You can hand it a stable reference codebase or start from an empty folder.',
        question: 'Which start gives the model the better odds?',
        a: 'Empty folder',
        b: 'Either, equally',
        c: 'Stable reference',
        e: 'Its own draft',
        mmr: 200,
        tags: ['Whole-App Generation', 'Starting Point'],
        explanation: 'ViBench in 2026 found extending a stable reference codebase easier than building the same app from zero. The same study found that extending code the model generated itself made most models worse. Start from something sound.'
    },
    {
        setup: 'A review of practitioner sources looked at what vibe coders do with the code an AI returns.',
        question: 'What do vibe coders most often do with returned code?',
        a: 'Refactor it heavily',
        b: 'Review each line',
        c: 'Leave it unchanged',
        e: 'Redo it manually',
        mmr: 200,
        tags: ['Checking Unread Code', 'Unmodified Output'],
        explanation: 'Practitioner accounts describe quality assurance often skipped, outputs kept unmodified, and checks delegated back to the AI. Builders rarely analyze or edit the code. Verification mostly means running the app.'
    },
    {
        setup: 'In a 2025 study, 32 beginning programmers often misjudged what LLM-generated code actually does.',
        question: 'Which cause of the misreading did researchers name?',
        a: 'Slow hardware',
        b: 'Small screens',
        c: 'Automation bias',
        e: 'Code comments',
        mmr: 200,
        tags: ['Checking Unread Code', 'Automation Bias'],
        explanation: 'The students understood what the generated code does in only 32.5 percent of task instances, and automation bias, trusting machine output too readily, was among the causes. Code the builder did not write is hard to check by reading it.'
    },
    {
        setup: 'Data analysts checked analyses that an AI had written as code they had not written themselves.',
        question: 'Besides the code, what did the analysts check?',
        a: 'The font',
        b: 'The runtime',
        c: 'The data',
        e: 'The license',
        mmr: 200,
        tags: ['Checking Unread Code', 'Known Values'],
        explanation: 'Analysts checked the data as much as the code. They compared results with values they already knew and inspected intermediate tables, and experienced analysts planned their checks systematically. A known value is a check anyone can run.'
    },
    {
        setup: 'Non-programmers had to pick the right SQL program, a database query, from several candidates a model wrote.',
        question: 'What let them judge programs they could not read?',
        a: 'Reading the code',
        b: 'Counting lines',
        c: 'Comparing outputs',
        e: 'Asking the model',
        mmr: 200,
        tags: ['Checking Unread Code', 'Concrete Inputs'],
        explanation: 'Non-programmers who compared the outputs of candidate SQL programs on chosen inputs matched expert annotators at 75 percent accuracy. A 2025 study found that tests generated from prompt constraints helped users spot issues in data-wrangling scripts. Behavior on concrete inputs is checkable without reading code.'
    },
    {
        setup: 'Students built a frontend using only code an LLM wrote for them. Some had more prior knowledge than others.',
        question: 'Which queries went with ending on runnable code?',
        a: 'Style requests',
        b: 'Feature requests',
        c: 'Error-fix requests',
        e: 'Design questions',
        mmr: 200,
        tags: ['Iteration & Repair', 'Fix Requests'],
        explanation: 'Students restricted to LLM-written code were more likely to end with runnable code when their queries asked it to fix errors, regardless of prior knowledge. This is one 2025 study, and it did not compare models.'
    },
    {
        setup: 'Beginners prompted a code model, and the program it returned was wrong.',
        question: 'What did the beginners usually do next?',
        a: 'Read the code',
        b: 'Start over',
        c: 'Expand the prompt',
        e: 'Inspect the tests',
        mmr: 200,
        tags: ['Iteration & Repair', 'Adding Detail'],
        explanation: 'Beginners kept extending a failing prompt even when a fresh one would have worked better. CS1 students whose prompts failed clarified their intent instead of tracing the code or the failing tests. Adding detail is the reflex, not always the fix.'
    },
    {
        setup: 'Recorded vibe coding sessions show builders trying to fix a broken app by prompting alone.',
        question: 'How did builders describe prompt-only fixing?',
        a: 'Steady improvement',
        b: 'Fully predictable',
        c: 'Dice rolls',
        e: 'Guaranteed success',
        mmr: 200,
        tags: ['Iteration & Repair', 'Prompt-Only Fixes'],
        explanation: 'A 2025 grounded-theory study found that builders experience regeneration as a roll of the dice, and other 2025 work found that debugging pulled builders back into programming concepts and manual practice. Each new prompt is a new draw, not a step forward.'
    },
    {
        setup: 'Twelve novices used an AI full-site generator. A friend says such tools take anyone from idea to finished product.',
        question: 'How did task completion change past onboarding?',
        a: 'It rose',
        b: 'It held',
        c: 'It fell',
        e: 'It doubled',
        mmr: 200,
        tags: ['Prototype to Production', 'Customization'],
        explanation: 'The novices finished onboarding, and task completion then fell to 67 and then 33 percent as the work moved to customization. A 2026 mixed-methods study found non-technical users blocked past prototyping. Builders market creation for everyone, and the evidence stops at the prototype.'
    },
    {
        setup: 'Developers without accessibility training built pages with GitHub Copilot, an AI coding assistant.',
        question: 'How often did they ask it for accessible code?',
        a: 'Almost always',
        b: 'About half',
        c: 'Almost never',
        e: 'Every prompt',
        mmr: 200,
        tags: ['Prototype to Production', 'Asking for Accessibility'],
        explanation: 'They rarely asked, and they skipped the manual steps the assistant suggested, such as replacing placeholder alt text. Two studies from one group, in 2024 and 2025, found the same. This is one cause of the accessibility failures in prompt-built sites.'
    },
    {
        setup: 'A clinician with little coding experience built an inventory app by vibe coding. It met all eight requirements.',
        question: 'What do builder case reports like this leave unanswered?',
        a: 'Build speed',
        b: 'Requirement coverage',
        c: 'Long-term upkeep',
        e: 'Builder background',
        mmr: 200,
        tags: ['Prototype to Production', 'Case Report Limits'],
        explanation: 'Domain experts built working single-purpose tools quickly, such as an omics platform in under 10 minutes and a clinical app in about 13 hours. The reports are written by the builders, narrow in scope, and silent on long-term upkeep.'
    },
    {
        setup: 'Non-technical users vibe coded in cloud development environments in 2025 and 2026.',
        question: 'What could the non-technical users build on their own?',
        a: 'Production systems',
        b: 'Nothing usable',
        c: 'Throw-away prototypes',
        e: 'Maintained products',
        mmr: 200,
        tags: ['Prototype to Production', 'Throw-Away Builds'],
        explanation: 'They built high-fidelity throw-away prototypes, while deployment and long-term maintenance stayed dependent on technical expertise. App builders market creation for everyone, and the evidence stops short of a deployed product that its maker maintains.'
    },
    {
        setup: 'In 2024, ten low-code customers edited an app by chatting with GPT-4 Turbo.',
        question: 'What did the customers and the model lack between them?',
        a: 'Response speed',
        b: 'Screen space',
        c: 'Shared vocabulary',
        e: 'Feature budget',
        mmr: 200,
        tags: ['Builders & Skills', 'Low-Code Customers'],
        explanation: 'Low-code customers editing an app through GPT-4 Turbo lacked a common vocabulary and technical understanding with the model. A 2024 study of 67 non-programmers found the same communication barrier. Both studies used pre-agent chat tools.'
    },
    {
        setup: 'Experienced developers who use coding agents in their work were observed and surveyed in 2025.',
        question: 'What did they use their expertise for?',
        a: 'Writing prompts faster',
        b: 'Avoiding agents',
        c: 'Steering the agent',
        e: 'Skipping reviews',
        mmr: 200,
        tags: ['Builders & Skills', 'Steering Agents'],
        explanation: 'Experienced professional developers keep control of design and implementation and use their expertise to steer the agent. Field observations of 13 developers and a survey of 99 agree, and a 2025 interview study placed developers on a continuum from delegation to co-creation.'
    },
    {
        setup: 'In a 2026 course, more than 900 CS1 students wrote prompts that GPT-4o mini turned into code.',
        question: 'What was their most common prompt failure?',
        a: 'Spelling mistakes',
        b: 'Too much detail',
        c: 'Missing key details',
        e: 'Wrong language',
        mmr: 200,
        tags: ['Builders & Skills', 'Missing Details'],
        explanation: 'The most common failure of more than 900 CS1 students was leaving out key details. In 2024, 120 beginning coders also struggled to write working prompts for problems at their own skill level. Describing a program in words is a skill of its own, even for people who could write it.'
    },
    {
        setup: 'Your team asks a coding agent to add a feature to a real repository, using a plain-language request only.',
        question: 'What does the 2025 benchmark evidence predict?',
        a: 'Usually succeeds',
        b: 'Always succeeds',
        c: 'Usually fails',
        e: 'Never attempts',
        mmr: 200,
        tags: ['Whole-App Generation', 'Existing Repositories'],
        explanation: 'In FeatBench in 2025, the best agent and model pairing succeeded on 29.94 percent of pure natural-language feature requests, with tests guarding against regressions. Adding a feature to an existing repository from a plain request alone is hard.'
    },
    {
        setup: 'In 2025, models scored 99.4 percent on HumanEval, a function-level benchmark. Web-Bench then tested whole web projects.',
        question: 'How well did the function-level score carry over?',
        a: 'Carried fully',
        b: 'Carried mostly',
        c: 'Barely carried',
        e: 'Grew stronger',
        mmr: 200,
        tags: ['Whole-App Generation', 'Saturated Scores'],
        explanation: 'Near-saturated function-level scores do not carry over to whole applications. Against a HumanEval Pass@1 of 99.4 percent, Web-Bench project scores in 2025 stayed far lower, and no model of 16 exceeded a 45 percent functional score on RAL-Bench in 2026.'
    },
    {
        setup: 'Many apps generated by coding agents failed to run in a clean environment in 2026.',
        question: 'What caused about half of those failures?',
        a: 'Faulty logic',
        b: 'Syntax errors',
        c: 'Unlisted dependencies',
        e: 'Slow hardware',
        mmr: 200,
        tags: ['Whole-App Generation', 'Missing Dependencies'],
        explanation: 'In a 2026 study of 300 artifacts from three coding agents, 68.3 percent ran out of the box, and half of the failures were missing dependencies and configuration rather than faulty code. Java ran at only 44 percent. An app that runs for its builder may not run anywhere else.'
    },
    {
        setup: 'First-year students handed course tasks to ChatGPT and got back its solutions.',
        question: 'How often did they verify those solutions?',
        a: 'Every time',
        b: 'Most times',
        c: 'Almost never',
        e: 'Half the time',
        mmr: 200,
        tags: ['Checking Unread Code', 'Unchecked Answers'],
        explanation: 'In 2024, 15 CS1 students pasted the full task into ChatGPT in about a third of cases and rarely verified the solution it returned. A 2025 Replit think-aloud study saw the same pattern.'
    },
    {
        setup: 'Researchers who write code with AI described their checks in a 2025 survey of 527 accounts.',
        question: 'Which checks were rare among them?',
        a: 'Running the code',
        b: 'Running it twice',
        c: 'Testing, peer review',
        e: 'Watching the output',
        mmr: 200,
        tags: ['Checking Unread Code', 'Rare Checks'],
        explanation: 'Most of the 527 researchers checked AI-written code by running it. Automated tests and review by another person were rare, and confidence in the check tracked confidence in the tool and in oneself. A 2025 grey literature review found skipped testing among vibe coders too.'
    },
    {
        setup: 'In 2024, SQLucid showed generated database queries as interactive step-by-step explanations. Experts and non-experts used it to catch errors.',
        question: 'How big was the gap between experts and non-experts?',
        a: 'Experts far ahead',
        b: 'Non-experts far ahead',
        c: 'Gap not significant',
        e: 'Only experts improved',
        mmr: 200,
        tags: ['Checking Unread Code', 'Expertise Gap'],
        explanation: 'With SQLucid\'s interactive step-by-step explanations in 2024, accuracy rose from 48 to 85 percent, against 56 and 67 percent for two earlier correction methods, with no significant gap by expertise. How a generated query is shown decides how many errors non-experts catch. These were research prototypes.'
    },
    {
        setup: 'A deployed AI-built tool has run for weeks without a single crash. Its builder concludes that it works.',
        question: 'Which defects does that evidence miss?',
        a: 'Sudden startup crashes',
        b: 'Failed build steps',
        c: 'Silent wrong results',
        e: 'Syntax error messages',
        mmr: 200,
        tags: ['Checking Unread Code', 'Crash-Free Runs'],
        explanation: 'In deployed AI-built tools, the most consequential defects were silent: plausible but incomplete or incorrect outputs, not crashes. A clinician-built app passed all 78 automated cases, yet review corrected 17 expected results, and a research catalog failed silently. These are two 2026 single-case reports.'
    },
    {
        setup: 'Introductory students met generated programs that were wrong because their own prompt was misleading.',
        question: 'How did they usually respond to that kind of bug?',
        a: 'Edited the code',
        b: 'Started over',
        c: 'Refined the prompt',
        e: 'Gave up',
        mmr: 200,
        tags: ['Iteration & Repair', 'Prompt-Caused Bugs'],
        explanation: 'In 2,636 sessions from 917 introductory students in 2026, a wrong program caused by the prompt led learners to refine the prompt. A runnable bug in generated code instead led them to edit the code directly, and they succeeded more often next attempt. The source of the bug shaped the repair.'
    },
    {
        setup: 'In a 2025 lab study, 20 introductory students used ChatGPT for help with debugging tasks.',
        question: 'How did they shape their prompts?',
        a: 'Long and detailed',
        b: 'Refined each turn',
        c: 'Brief, rarely refined',
        e: 'Copied from experts',
        mmr: 200,
        tags: ['Iteration & Repair', 'Zero-Shot Prompts'],
        explanation: 'The 20 students with ChatGPT wrote brief zero-shot prompts, with no examples, and rarely refined them. Over a 2023 semester, many of more than 2,500 queries to an LLM teaching assistant gave no description of the problem or the intended behavior. These were students on course tasks, not builders of whole apps.'
    },
    {
        setup: 'Researchers read thousands of Cursor and GitHub Copilot chat sessions turn by turn, after the opening turns framed each task.',
        question: 'What kind of request persisted across later turns?',
        a: 'New features',
        b: 'Writing docs',
        c: 'Debugging, modification',
        e: 'Project setup',
        mmr: 200,
        tags: ['Iteration & Repair', 'Consecutive Turns'],
        explanation: 'In 11,579 Cursor and GitHub Copilot sessions, modification and debugging persisted across consecutive turns once the opening turns had framed the task. Sixty-one percent of students\' prompts on Replit were debugging requests too. Most prompting in a session is repair, not new features.'
    },
    {
        setup: 'Participants used ChatGPT on a complex web task in 2024, and some received persistently unhelpful responses.',
        question: 'By what factor did unhelpful responses raise abandonment?',
        a: 'About 1.5 times',
        b: 'About 2 times',
        c: 'About 11 times',
        e: 'About 100 times',
        mmr: 200,
        tags: ['Iteration & Repair', 'Abandonment Odds'],
        explanation: 'Unhelpful responses raised the likelihood of abandoning ChatGPT by a factor of about 11, and 17 of 26 participants gave up on the complex web task. This is one 2024 study with ChatGPT of that year.'
    },
    {
        setup: 'In 2026, learners built with Cursor. Some let the AI write freely, others had to explain each change first.',
        question: 'With the AI available, how did the free code compare?',
        a: 'Far worse',
        b: 'Far better',
        c: 'Equally well',
        e: 'Barely ran',
        mmr: 200,
        tags: ['Prototype to Production', 'Free Writing'],
        explanation: 'In a 2026 experiment with 78 learners on Cursor with Claude 3.5 Sonnet, builders who let the AI write freely produced code that worked as well as the scaffolded group\'s. The gap came later: 77 percent of the free group failed a maintenance task during an AI blackout, against 39 percent with an explanation gate.'
    },
    {
        setup: 'A full-stack team took two vibe-coded systems toward production in 2026 and audited what the generator left out.',
        question: 'Which kind of requirement did they have to state?',
        a: 'Button colors',
        b: 'Page titles',
        c: 'Tenant isolation',
        e: 'Font sizes',
        mmr: 200,
        tags: ['Prototype to Production', 'Left-Out Constraints'],
        explanation: 'Taking vibe-coded software toward production moved the effort from writing code to stating and auditing constraints the generator leaves out, such as tenant isolation, background processing and integration. This is one 2026 experience report on two systems, with 2025 product team interviews.'
    },
    {
        setup: 'In 2026, ChatGPT, Sabiá and GitHub Copilot generated native Android screens, and researchers audited them for accessibility.',
        question: 'What did the Android screen audit find?',
        a: 'Zero issues',
        b: 'Cosmetic issues only',
        c: 'Hundreds of issues',
        e: 'Single issue',
        mmr: 200,
        tags: ['Prototype to Production', 'Native Screens'],
        explanation: 'Across four studies of seven mobile UI types, generated Android screens carried 702 accessibility issues, and Jetpack Compose screens were more accessible than other layout methods. Explicit requests for accessibility often added problems. Native mobile screens are no exception to the web findings.'
    },
    {
        setup: 'Vibe coders say their apps are fast to build but carry reliability and maintainability problems.',
        question: 'What kind of evidence backs that judgment?',
        a: 'Audited defect counts',
        b: 'Load test results',
        c: 'Builders\' self-reports',
        e: 'Static code metrics',
        mmr: 200,
        tags: ['Prototype to Production', 'Evidence Type'],
        explanation: 'Practitioner accounts in a 2025 grey literature review and a multivocal review of 47 sources describe vibe-coded results as fast but flawed, with reliability and maintainability concerns. That is self-report, not measurement. Benchmarks and audits supply the measured side.'
    },
    {
        setup: 'A 2026 survey of 162 vibe coders found that motives differ between non-developers, novices and professionals.',
        question: 'What drew the novices to vibe coding most?',
        a: 'Work deadlines',
        b: 'Saving money',
        c: 'Learning, experimenting',
        e: 'Job security',
        mmr: 200,
        tags: ['Builders & Skills', 'Novice Motives'],
        explanation: 'Non-developers come to vibe coding for accessibility, novices for learning and experimentation, and professionals use it most in work contexts. A 2025 review of 518 first-hand accounts named speed and accessibility as the main motives overall.'
    },
    {
        setup: 'A preregistered 2026 study found that CS achievement predicted how well 100 students performed at vibe coding.',
        question: 'Which other skill also predicted their performance?',
        a: 'Typing speed',
        b: 'Gaming experience',
        c: 'Writing skill',
        e: 'Music training',
        mmr: 200,
        tags: ['Builders & Skills', 'Writing Skill'],
        explanation: 'Both writing skill and computer-science achievement predicted vibe coding performance, and CS achievement stayed significant after controlling for general cognitive skills. A 2025 case study found that debugging demanded a foundation in programming concepts.'
    },
    {
        setup: 'A 2026 dataset of almost 18,000 coding agent sessions found that agent use is bimodal.',
        question: 'Which population of developers does that dataset cover?',
        a: 'Enterprise teams',
        b: 'Student coders',
        c: 'Open-source developers',
        e: 'Non-programmers',
        mmr: 200,
        tags: ['Builders & Skills', 'Sample Scope'],
        explanation: 'In 41 percent of sessions the agent wrote virtually all committed code, and in 25 percent the human wrote all of it. About 85 percent of the sessions used Claude Code, and the data covers open-source developers only.'
    },
    {
        setup: 'Screen reader programmers used GitHub Copilot and other AI code assistants in 2025 studies.',
        question: 'Which new barrier did the assistant bring them?',
        a: 'Higher pricing',
        b: 'Fewer languages',
        c: 'Suggestion overload',
        e: 'Weaker hardware',
        mmr: 200,
        tags: ['Builders & Skills', 'Suggestion Flood'],
        explanation: 'Blind and low-vision programmers gain speed and access from AI code assistants but meet new barriers. They struggle to convey intent and to interpret output across views, are flooded by suggestions, and are more exposed to hallucinations than sighted colleagues.'
    },
    {
        setup: 'Agent-built backends failed more checks as structural rules piled up in a 2026 study of eight web frameworks.',
        question: 'What was the leading cause of those failures?',
        a: 'Styling defects',
        b: 'Network outages',
        c: 'Data-layer defects',
        e: 'Logging gaps',
        mmr: 200,
        tags: ['Whole-App Generation', 'Root Cause'],
        explanation: 'As structural requirements accumulate, agent-built backends fail more. Assertion pass rates fell about 27 points on average from baseline to fully specified tasks, and data-layer defects were the leading cause. The study covered 100 tasks across eight web frameworks.'
    },
    {
        setup: 'In 2026, frontier agents built large systems from precise specifications in SWE-AGI and MirrorCode.',
        question: 'How long could one attempt run?',
        a: 'A few seconds',
        b: 'About an hour',
        c: 'Nearly three weeks',
        e: 'One minute',
        mmr: 200,
        tags: ['Whole-App Generation', 'Attempt Budgets'],
        explanation: 'Given a precise authoritative specification, the best 2026 agent solved 19 of 22 standards-driven tasks and reimplemented programs from behavior alone at 56 percent. Budgets were large, up to 19 days for one attempt, so these results came from large budgets.'
    },
    {
        setup: 'In 2026, GameXpert-Bench had coding agents build 97 games across 11 genres and verify how they behaved.',
        question: 'Which part did the agents handle best?',
        a: 'Game rules',
        b: 'Ending conditions',
        c: 'Playable foundations',
        e: 'Runtime verification',
        mmr: 200,
        tags: ['Whole-App Generation', 'Playable Foundations'],
        explanation: 'Coding agents built playable foundations better than they verified runtime behavior. Across benchmarks, whether a generated game executes runs well ahead of whether it meets the specification, and game rules and ending conditions are the hardest parts.'
    },
    {
        setup: 'A 2026 study had GPT models build spreadsheet models from small problem statements and the Wall task.',
        question: 'What did the generated spreadsheet models show?',
        a: 'Identical results',
        b: 'Expert quality',
        c: 'Inconsistent results',
        e: 'Perfect formulas',
        mmr: 200,
        tags: ['Whole-App Generation', 'Spreadsheet Consistency'],
        explanation: 'The 2026 study found the generated spreadsheet models inconsistent. Agents that build a whole spreadsheet model from a request fall short of professional modeling standards, and the result degrades once the model chains more than a few calculations.'
    },
    {
        setup: 'Step-wise traces and helper columns made errors in AI-generated data analysis easier to find in four small studies.',
        question: 'What kind of tools did those studies test?',
        a: 'Commercial builders',
        b: 'Production apps',
        c: 'Research prototypes',
        e: 'Mobile stores',
        mmr: 200,
        tags: ['Checking Unread Code', 'Research Tools'],
        explanation: 'Breaking AI-generated data analysis into visible steps, helper columns and visual traces made errors easier to find than a chat reply with raw code. The four studies from 2023 to 2025 were small and used research prototypes, not commercial builders.'
    },
    {
        setup: 'In 2025, web pages generated by ChatGPT and Claude were evaluated for accessibility against WCAG 2.1.',
        question: 'Which check found the semantic structure barriers?',
        a: 'Syntax checkers',
        b: 'Unit tests',
        c: 'Expert review',
        e: 'Build logs',
        mmr: 200,
        tags: ['Checking Unread Code', 'Expert Review'],
        explanation: 'A generated interface can pass automated accessibility checks and still fail screen reader users. In the 2025 evaluation, expert review found semantic structure barriers that persisted. A 2026 analysis of 300 generated UIs found 541 semantic violations that syntactic checkers cannot see.'
    },
    {
        setup: 'In 2026, vision-language models tried to find annotated bugs in 102 AI-generated web applications.',
        question: 'How did the models do at finding the bugs?',
        a: 'All did well',
        b: 'Most did well',
        c: 'All did poorly',
        e: 'One did well',
        mmr: 200,
        tags: ['Checking Unread Code', 'Vision Models'],
        explanation: 'Every vision-language model tested performed poorly at finding the annotated bugs, and an agent tester on 120 websites filed bug reports that were 85 percent false positives. Handing the check of a generated web app to an AI testing agent is not yet reliable.'
    },
    {
        setup: 'In 2026, audits examined web apps that vibe coding systems had delivered.',
        question: 'How often did the deliveries have unresponsive controls?',
        a: 'About 10 percent',
        b: 'About 30 percent',
        c: 'About 90 percent',
        e: 'Under 1 percent',
        mmr: 200,
        tags: ['Checking Unread Code', 'Unresponsive Controls'],
        explanation: 'A generated web app can look right and still fail in behavior. Audited deliveries had unresponsive controls about 90 percent of the time, 13 of 14 systems scored lower on behavior than on visual match, and every app in a four-app study held a silent failure.'
    },
    {
        setup: 'Two studies of CS1 students compared error message styles on six debugging tasks each.',
        question: 'What affected reruns and failures more than message style?',
        a: 'The font size',
        b: 'Screen size',
        c: 'The task itself',
        e: 'Time of day',
        mmr: 200,
        tags: ['Iteration & Repair', 'Task Effect'],
        explanation: 'Error help shaped like an expert explanation speeds novice repair where a stock LLM explanation does not. In both studies, though, the task itself affected reruns and failures more than the message style did.'
    },
    {
        setup: 'In a 2026 experience report, coding agents worked on one large project over 283 sessions.',
        question: 'Where did the agents lose their coherence?',
        a: 'Within one reply',
        b: 'First session only',
        c: 'Across separate sessions',
        e: 'Nowhere at all',
        mmr: 200,
        tags: ['Iteration & Repair', 'Lost Coherence'],
        explanation: 'In one 108,000-line build, agents lost coherence across sessions until project knowledge was written down. As a project grows, builders manage the model context on purpose: they start new sessions to refresh context and keep plans in persistent files.'
    },
    {
        setup: 'In 2025, engineering students received generated MATLAB code that contained bugs.',
        question: 'How well did they find and fix the bugs?',
        a: 'Easily, every time',
        b: 'Better than experts',
        c: 'Mostly could not',
        e: 'Faster than usual',
        mmr: 200,
        tags: ['Iteration & Repair', 'MATLAB Bugs'],
        explanation: 'The 2025 engineering students could not find and fix the bugs in generated MATLAB code. Novices given a task the AI cannot solve outright fall into a loop of submitting the wrong code and asking the AI to fix it, instead of diagnosing the fault.'
    },
    {
        setup: 'A 2026 review of 47 sources mapped vibe coding evidence from prototypes to safety-critical production use.',
        question: 'What does the map of the review describe?',
        a: 'Measured failure rates',
        b: 'Vendor market share',
        c: 'Where evidence exists',
        e: 'Model rankings',
        mmr: 200,
        tags: ['Prototype to Production', 'Evidence Map'],
        explanation: 'The evidence for vibe coding is strongest for prototypes and user-interface work and weakest for production, data-intensive and safety-critical use. The review describes where evidence exists, not a measured failure rate.'
    },
    {
        setup: 'A product manager wants the team\'s vibe-coded prototype to become the production app.',
        question: 'How often do product teams make that move?',
        a: 'Very often',
        b: 'Routinely',
        c: 'Only rarely',
        e: 'Each release',
        mmr: 200,
        tags: ['Prototype to Production', 'Team Handoff'],
        explanation: 'Product teams use vibe coding for early front-end prototypes and rarely for production. Integration with backends, APIs and deployment pipelines is the main bottleneck after the minimum viable product. A working demo is not close to production ready.'
    },
    {
        setup: 'In 2026, 20 professional developers built websites with LLMs, and the sites were tested for accessibility.',
        question: 'What did the professionals produce?',
        a: 'Fully compliant sites',
        b: 'Mostly compliant sites',
        c: 'Consistent structural failures',
        e: 'Unfinished sites',
        mmr: 200,
        tags: ['Prototype to Production', 'Professional Sites'],
        explanation: 'Websites built from prompts mostly ship with accessibility failures. The LLM-built sites of 20 professional developers in 2026 had consistent structural failures, and 84 percent of ChatGPT-built sites from 88 developers had violations in 2024.'
    },
    {
        setup: 'Studies of 2025 found vibe coding to be a spectrum, from builders who never inspect code to builders who adapt it.',
        question: 'What kind of studies produced that finding?',
        a: 'Controlled experiments',
        b: 'Benchmark leaderboards',
        c: 'Qualitative studies',
        e: 'Telemetry logs',
        mmr: 200,
        tags: ['Builders & Skills', 'Study Method'],
        explanation: 'Vibe coding is a spectrum of practice, not one practice. The evidence is three qualitative studies of 2025 sessions, videos, interviews and forum posts. The models behind the tools are not named.'
    },
    {
        setup: 'A 2026 Verilog benchmark gave hardware design requests in English and in other languages.',
        question: 'Which models lost the most accuracy?',
        a: 'Commercial models',
        b: 'Neither group',
        c: 'Open-source models',
        e: 'Both equally',
        mmr: 200,
        tags: ['Builders & Skills', 'Verilog Requests'],
        explanation: 'Writing the request in a language other than English costs accuracy, and the cost shrinks with current commercial models. On the 2026 Verilog benchmark, open-source models lost up to about a quarter of their accuracy while commercial models stayed near parity.'
    },
    {
        setup: 'Three studies linked knowing how language models work with better results from LLM tools.',
        question: 'What kind of evidence backs that link?',
        a: 'Large field trials',
        b: 'Industry telemetry',
        c: 'Small studies only',
        e: 'Pooled meta-analyses',
        mmr: 200,
        tags: ['Builders & Skills', 'Evidence Base'],
        explanation: 'General AI familiarity does not predict success with LLM tools, but knowing how the models work does. The evidence is three small studies from 2024 to 2026, with 45, 36 and 33 students, and one of them is a preprint.'
    },
    {
        setup: 'In 2026, ten student design teams built products with generative AI.',
        question: 'How did the technically stronger teams use it?',
        a: 'Team leadership',
        b: 'Final grading',
        c: 'Technical support',
        e: 'Idea voting',
        mmr: 200,
        tags: ['Builders & Skills', 'Strong Teams'],
        explanation: 'In teams that build with generative AI, how the team works decides the result more than technical expertise or AI access. In ten design teams of 2026, the technically stronger teams used AI for technical support. These are teams, not solo builders.'
    },
    {
        setup: 'In 2025, WebGen-Bench found that Bolt.diy gave the best results at building websites from scratch.',
        question: 'Which model was Bolt.diy running on?',
        a: 'GPT-3.5',
        b: 'Mistral-7B',
        c: 'DeepSeek-R1',
        e: 'StarCoder2',
        mmr: 200,
        tags: ['Whole-App Generation', 'Leading Pairing'],
        explanation: 'Building a working website from scratch failed most functional tests for the leading 2025 pairings. The best, Bolt.diy on DeepSeek-R1, passed under a third of test cases. The 2026 frontier rates are a separate finding.'
    },
    {
        setup: 'In 2025, BaxBench gave models 392 backend tasks across several web frameworks.',
        question: 'How often was the best model correct?',
        a: 'About 95 percent',
        b: 'About 10 percent',
        c: 'About 60 percent',
        e: 'Under 1 percent',
        mmr: 200,
        tags: ['Whole-App Generation', 'Backend Correctness'],
        explanation: 'Generated backends fail more in less popular or convention-heavy frameworks than in minimal ones. On BaxBench, OpenAI o1 was best at about 60 percent correct. The exploit rates of the same benchmark belong to security.'
    },
    {
        setup: 'In 2026, agents built backends while structural requirements piled up, from baseline to fully specified tasks.',
        question: 'By about how much did assertion pass rates fall?',
        a: 'About 3 points',
        b: 'About 80 points',
        c: 'About 30 points',
        e: 'About 60 points',
        mmr: 200,
        tags: ['Whole-App Generation', 'Pass Rate Drop'],
        explanation: 'As structural requirements accumulate, agent-built backends fail more. Assertion pass rates fell about 27 points on average from baseline to fully specified tasks, with data-layer defects the leading cause. The study covered eight web frameworks.'
    },
    {
        setup: 'A coding agent generated a complete app for you, and colleagues will run it on their own machines.',
        question: 'Which check does the 2026 evidence support first?',
        a: 'Code formatting',
        b: 'Screenshot review',
        c: 'Clean-machine run',
        e: 'Prompt rewording',
        mmr: 200,
        tags: ['Whole-App Generation', 'Clean Machine'],
        explanation: 'A complete app generated by a coding agent often does not run on another machine. About two thirds of 300 artifacts ran out of the box in a clean environment, and half of the failures were missing dependencies and configuration.'
    },
    {
        setup: 'In 2026, two benchmarks ran several judges on the same generated web apps and scored each pair for overlap.',
        question: 'How low did the weakest pair score?',
        a: 'About 95 percent',
        b: 'About 75 percent',
        c: 'About 30 percent',
        e: 'About 60 percent',
        mmr: 200,
        tags: ['Checking Unread Code', 'Lowest Agreement'],
        explanation: 'Whether a generated app counts as working depends on who checks. Pairwise step-level agreement between evaluators ran from about 32 to 94 percent, and only a purpose-built evaluator reached 99 percent agreement with human experts.'
    },
    {
        setup: 'In 2025, open-source LLMs wrote scientific analysis code for a benchmark.',
        question: 'What did the benchmark find in their results?',
        a: 'Flawless output',
        b: 'Rare failures',
        c: 'Unreliable results',
        e: 'Exact replications',
        mmr: 200,
        tags: ['Checking Unread Code', 'Misleading Results'],
        explanation: 'Generated code that runs can still be scientifically wrong. A 2025 benchmark of open-source LLMs writing scientific analysis code found frequent failures and misleading results. The finding is about domain-specific scientific code.'
    },
    {
        setup: 'In 2024, 26 participants tried the existing error-handling mechanisms of text-to-SQL tools.',
        question: 'How much did those mechanisms help?',
        a: 'Strong help',
        b: 'Complete help',
        c: 'Limited help',
        e: 'Decisive help',
        mmr: 200,
        tags: ['Checking Unread Code', 'Existing Mechanisms'],
        explanation: 'How a generated database query is shown decides how many errors non-experts catch. A 2024 study found existing error-handling mechanisms of limited help, while interactive step-by-step explanations raised accuracy from about half to 85 percent.'
    },
    {
        setup: 'A 2025 study found that vibe coding sessions hold much waiting and many repeated prompts.',
        question: 'How many sessions did that study cover?',
        a: 'Over 5,000 sessions',
        b: 'About 700 sessions',
        c: 'Seven sessions',
        e: 'About 70,000 sessions',
        mmr: 200,
        tags: ['Iteration & Repair', 'Sample Size'],
        explanation: 'Much of a vibe coding session is waiting and repetition. The evidence is one 2025 grounded-theory study of seven live-streamed sessions and 254 prompts. It is a small sample, and the tools are those the streamers chose.'
    },
    {
        setup: 'A June 2026 study of agent workloads found that the long waits sat with users, not models.',
        question: 'About how many Copilot users did its data cover?',
        a: 'About 300',
        b: 'About 30,000',
        c: 'About 3 million',
        e: 'About 300 million',
        mmr: 200,
        tags: ['Iteration & Repair', 'Trace Scale'],
        explanation: 'In 2026 agent workloads the long waits sit at the user. Agent turns complete quickly, and the gaps between turns are user idle periods of minutes. The traces covered about 3.2 million GitHub Copilot users.'
    },
    {
        setup: 'An AI teaching assistant logged more than 2,500 student questions in 2023, many about debugging.',
        question: 'What did many debugging questions leave out?',
        a: 'Student IDs',
        b: 'Course codes',
        c: 'Intended behavior',
        e: 'Polite greetings',
        mmr: 200,
        tags: ['Iteration & Repair', 'Missing Description'],
        explanation: 'Novices who ask an AI for debugging help mostly send short requests with little context. Many debugging queries gave no description of the problem or the intended behavior. These are students on course tasks, not builders of whole apps.'
    },
    {
        setup: 'A 2026 evaluation scored six AI app builder platforms in three domains.',
        question: 'How did the authors describe the reach of their results?',
        a: 'Universal law',
        b: 'Industry standard',
        c: 'Sample-specific description',
        e: 'Final verdict',
        mmr: 200,
        tags: ['Prototype to Production', 'Sample Scope'],
        explanation: 'AI app builder platforms produce polished user interfaces over absent or broken backends, and none scored above 60 percent on engineering quality. The authors call the results descriptive of their sample of six platforms.'
    },
    {
        setup: 'Human developers handled real app requests from non-technical users on a platform that hid deployment.',
        question: 'About what share did the humans complete?',
        a: 'About 50 percent',
        b: 'About 30 percent',
        c: 'About 90 percent',
        e: 'About 15 percent',
        mmr: 200,
        tags: ['Prototype to Production', 'Human Baseline Rate'],
        explanation: 'Even with deployment abstracted away, GPT-4o built and deployed working code for about 70 percent of real prompts from non-technical users, against about 90 percent for humans. This is one 2025 study on a function-as-a-service platform.'
    },
    {
        setup: 'A builder plans to add a request for accessibility to every prompt and then skip accessibility testing.',
        question: 'What does the 2025 evidence say about that plan?',
        a: 'Prompt is enough',
        b: 'Testing harms results',
        c: 'Testing still needed',
        e: 'Tools fix it',
        mmr: 200,
        tags: ['Prototype to Production', 'Prompt Plan'],
        explanation: 'Asking for accessibility in the prompt does not make a generated site accessible. With ChatGPT and Claude it reduced violations but semantic barriers persisted, and across five AI design tools it did not improve compliance.'
    },
    {
        setup: 'Generated service apps pass their functional tests, and the team wants to catch problems before launch.',
        question: 'Which test would expose memory growth over time?',
        a: 'Functional tests',
        b: 'Lint checks',
        c: 'Sustained-load tests',
        e: 'Screenshot tests',
        mmr: 200,
        tags: ['Prototype to Production', 'Load Testing'],
        explanation: 'Generated service applications that pass their functional tests degrade under sustained load, with memory growing steadily over 48- to 50-hour runs. Human-written versions aged the same way, so the lesson is that functional tests miss it.'
    },
    {
        setup: 'Researchers in 2026 counted who wrote the committed code in open-source agent sessions.',
        question: 'Which tool appeared in most of those sessions?',
        a: 'GitHub Copilot',
        b: 'Cursor Agent',
        c: 'Claude Code',
        e: 'Devin',
        mmr: 200,
        tags: ['Builders & Skills', 'Main Agent'],
        explanation: 'Real coding agent use is bimodal. In 41 percent of sessions the agent wrote virtually all committed code, and in 25 percent the human wrote all of it. About 85 percent of the almost 18,000 open-source sessions were Claude Code.'
    },
    {
        setup: 'Three small studies from 2024 to 2026 ranked learners by their knowledge of how LLMs function.',
        question: 'Where did the most knowledgeable learners land on scores?',
        a: 'Lowest of all',
        b: 'Near the middle',
        c: 'Highest of all',
        e: 'Below average',
        mmr: 200,
        tags: ['Builders & Skills', 'Top Scorers'],
        explanation: 'Knowing how the models work predicts success with LLM tools, where general AI familiarity does not. The students who best understood the models used them most deliberately and scored highest. The evidence is three small studies from 2024 to 2026.'
    },
    {
        setup: 'In 2024, 120 beginning coders struggled to write working prompts that made a code model solve problems.',
        question: 'How hard were those problems for their skill?',
        a: 'Far beyond it',
        b: 'Graduate level',
        c: 'At their level',
        e: 'Expert level',
        mmr: 200,
        tags: ['Builders & Skills', 'Problem Level'],
        explanation: 'Beginners cannot reliably describe in words a program that they could write. 120 beginning coders struggled to write and edit working prompts for problems at their own skill level, in a 2024 controlled study with a code model of 2023.'
    },
    {
        setup: 'In 2026, ProjDevBench and RepoZero measured how often agent-built projects passed project-level acceptance.',
        question: 'About how high did the best acceptance rate reach?',
        a: 'About 95 percent',
        b: 'About 75 percent',
        c: 'About 55 percent',
        e: 'About 5 percent',
        mmr: 200,
        tags: ['Whole-App Generation', 'Project Acceptance'],
        explanation: 'Building a whole working application from a specification remains unreliable for frontier models. Project-level acceptance ran from 27.38 to 55 percent in 2026 benchmarks, and the best of 16 models reached 61.8 percent of held-out workflows.'
    },
    {
        setup: 'Non-technical people sent subscription chatbots such as Gemini Pro a 2025 request for an app with 16 functions.',
        question: 'Roughly how many of those functions got built?',
        a: 'About 2',
        b: 'About 6',
        c: 'About 12',
        e: 'None at all',
        mmr: 200,
        tags: ['Whole-App Generation', 'Paid Functions'],
        explanation: 'The model tier decides much of a whole-app outcome. In 2025, paid models built 11 to 14 of 16 requested functions where free ones built 0 to 4. In 2026, whole-repository pass@1 across 13 frontier models ran from 11.7 to 67.7 percent.'
    },
    {
        setup: 'In 2026, coding agents built 97 games across 11 genres for GameXpert-Bench.',
        question: 'Where did the agents fall shortest?',
        a: 'Playable foundations',
        b: 'Starting screens',
        c: 'Runtime verification',
        e: 'Project setup',
        mmr: 200,
        tags: ['Whole-App Generation', 'Runtime Behavior'],
        explanation: 'A generated game that runs is often not the game that was asked for. In GameXpert-Bench in 2026, coding agents built playable foundations better than they verified runtime behavior, and game rules and ending conditions were the hardest parts.'
    },
    {
        setup: 'In 2025, beginning programmers understood what LLM-generated code does in only about a third of task instances.',
        question: 'About how many CS1 students took part?',
        a: 'About 3',
        b: 'About 3,000',
        c: 'About 30',
        e: 'About 300,000',
        mmr: 200,
        tags: ['Checking Unread Code', 'Study Size'],
        explanation: 'Beginning programmers understood what LLM-generated code does in only 32.5 percent of task instances, with automation bias among the causes. The study had 32 CS1 students on 160 task instances in 2025.'
    },
    {
        setup: 'In 2025, 527 research coders rated their confidence in how they check AI-written code.',
        question: 'How closely did confidence follow the check they used?',
        a: 'Very closely',
        b: 'Exactly',
        c: 'Barely',
        e: 'Closely',
        mmr: 200,
        tags: ['Checking Unread Code', 'Strategy Link'],
        explanation: 'People who code with AI mostly check its output by running it. Confidence in the check tracks confidence in the tool and in oneself, not the strategy used. The evidence is 527 accounts from a 2025 survey of researchers who write code.'
    },
    {
        setup: 'People checking AI-generated data analyses compared results with known values and inspected intermediate tables.',
        question: 'What kind of studies found these checking habits?',
        a: 'Large surveys',
        b: 'Randomized trials',
        c: 'Qualitative studies',
        e: 'Usage telemetry',
        mmr: 200,
        tags: ['Checking Unread Code', 'Evidence Kind'],
        explanation: 'People checking an AI-generated data analysis check the data as much as the code. The evidence is a 2024 qualitative study of 22 analysts and a 2024 formative study of 8 users, both small qualitative samples.'
    },
    {
        setup: 'A clinician-built app scored 92 on usability and passed all 78 automated cases. Reviewers then checked its privacy.',
        question: 'What did the reviewers find about its privacy?',
        a: 'Nothing wrong',
        b: 'Extra encryption',
        c: 'Privacy breach',
        e: 'Stricter settings',
        mmr: 200,
        tags: ['Checking Unread Code', 'Privacy Claim'],
        explanation: 'The most consequential defects in deployed AI-built tools are silent. A clinician-built app passed all 78 automated cases and scored 92 on usability, yet independent review corrected 17 expected results and found a privacy breach.'
    },
    {
        setup: 'A 2025 study timed seven live-streamed vibe coding sessions and found much waiting and repetition.',
        question: 'Who picked the tools used in those sessions?',
        a: 'The researchers',
        b: 'Tool vendors',
        c: 'The streamers',
        e: 'Their employers',
        mmr: 200,
        tags: ['Iteration & Repair', 'Tool Choice'],
        explanation: 'Much of a vibe coding session is waiting and repetition. The evidence is one 2025 study of 7 live-streamed sessions and 254 prompts. The sample is small, and the tools are those the streamers chose in 2025.'
    },
    {
        setup: 'In 2025, introductory students switched between prompting an AI and editing code by hand.',
        question: 'About how many interactions did that study log?',
        a: 'About 130',
        b: 'About 1,300',
        c: 'About 13,000',
        e: 'About 1.3 million',
        mmr: 200,
        tags: ['Iteration & Repair', 'Interaction Count'],
        explanation: 'Builders move from prompting to manual editing as tasks get harder, and most of those edits are short last-mile repairs. The evidence is 13,305 interactions from 355 introductory students in 2025.'
    },
    {
        setup: 'Developers in 11,579 IDE chat sessions managed what the model knew as their projects grew.',
        question: 'Where did these developers keep their plans?',
        a: 'In their heads',
        b: 'In chat only',
        c: 'In persistent files',
        e: 'In email',
        mmr: 200,
        tags: ['Iteration & Repair', 'Plan Files'],
        explanation: 'As a project grows, builders manage the model context on purpose. Developers in real IDE chat sessions start new sessions to refresh context and keep plans in persistent files. The evidence is 11,579 Cursor and GitHub Copilot sessions, 2025 to 2026.'
    },
    {
        setup: 'In 2022, Copilot attempted 166 small first-year programming problems before anyone reworded the requests.',
        question: 'About what share did it solve first time?',
        a: 'About 10 percent',
        b: 'Nearly all',
        c: 'About half',
        e: 'About 90 percent',
        mmr: 200,
        tags: ['Iteration & Repair', 'First-Try Share'],
        explanation: 'On small, well-specified exercises, rewording the request recovers most first-attempt failures. Copilot solved about half of 166 CS1 problems first time and 60 percent of the rest after natural-language changes, with researchers writing the changes.'
    },
    {
        setup: 'A clinician with little coding experience vibe coded an inventory app that met all eight requirements.',
        question: 'About how long did the build take?',
        a: 'About 13 minutes',
        b: 'About 13 weeks',
        c: 'About 13 hours',
        e: 'About 13 months',
        mmr: 200,
        tags: ['Prototype to Production', 'Clinical Build'],
        explanation: 'Domain experts with little or no coding experience can build working single-purpose tools quickly. A clinical inventory app met all eight requirements in about 13 hours. The 2026 case reports are self-evaluated and silent on long-term upkeep.'
    },
    {
        setup: 'In 2026, learners let an AI write freely in Cursor, then faced a maintenance task without the AI.',
        question: 'About what share of them failed?',
        a: 'About 10 percent',
        b: 'About 40 percent',
        c: 'About 75 percent',
        e: 'About 99 percent',
        mmr: 200,
        tags: ['Prototype to Production', 'Blackout Failures'],
        explanation: 'Builders who let the AI write freely produce working code, but most cannot maintain it without the AI. 77 percent failed a maintenance task during an AI blackout, against 39 percent with an explanation gate, in a 2026 experiment.'
    },
    {
        setup: 'A team will take a vibe-coded system toward production in 2026.',
        question: 'What must the team write down and audit?',
        a: 'Marketing copy',
        b: 'Prompt history',
        c: 'Missing constraints',
        e: 'Color palette',
        mmr: 200,
        tags: ['Prototype to Production', 'Constraint Audit'],
        explanation: 'Taking vibe-coded software toward production moves the effort from writing code to stating and auditing constraints the generator leaves out, such as tenant isolation, background processing and integration. The evidence is small: one 2026 team report and 2025 interviews.'
    },
    {
        setup: 'Generated service apps that passed their functional tests ran under sustained load for about two days.',
        question: 'In how many app and environment combinations did memory grow?',
        a: 'One of them',
        b: 'None of them',
        c: 'Most of them',
        e: 'Half of them',
        mmr: 200,
        tags: ['Prototype to Production', 'Aging Spread'],
        explanation: 'Generated service applications that pass their functional tests degrade under sustained load. In 48- to 50-hour runs, memory grew steadily in most application and environment combinations. Human-written versions aged the same way, so functional tests miss it.'
    },
];
exports.default = midQuestions;
