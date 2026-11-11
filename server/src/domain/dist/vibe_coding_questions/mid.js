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
];
exports.default = midQuestions;
