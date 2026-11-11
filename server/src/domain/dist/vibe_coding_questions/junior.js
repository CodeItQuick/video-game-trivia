"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorQuestions = [
    {
        setup: 'A preregistered study tested 100 students on vibe coding, which means building software from prompts without editing the code.',
        question: 'Which skill predicted their vibe coding performance?',
        a: 'Prompt wording',
        b: 'Keyboard speed',
        c: 'CS achievement',
        e: 'Game experience',
        mmr: 100,
        tags: ['Builders & Skills', 'Programming Knowledge'],
        explanation: 'Both writing skill and computer-science achievement predicted how well students did, and CS ' +
            'achievement still predicted performance after general cognitive skills were controlled. A case study ' +
            'of a non-programmer reached the same point from the other side: debugging needed programming ' +
            'concepts. Vibe coding moves programming knowledge around; it does not remove the need for it.'
    },
    {
        setup: 'Practitioners who vibe code describe how they check that what the AI built actually works.',
        question: 'How do most of them check it?',
        a: 'Reading every line',
        b: 'Writing unit tests',
        c: 'Running the app',
        e: 'Formal code review',
        mmr: 100,
        tags: ['Checking Unread Code', 'Quality Assurance'],
        explanation: 'Across 518 first-hand accounts, many vibe coders skipped testing, kept the output unmodified, or ' +
            'asked the AI to check its own work. Students on a vibe coding platform mostly tested common cases in ' +
            'the running prototype and only rarely read or edited the code.'
    },
    {
        setup: 'In a 2024 study, 26 participants used ChatGPT on a complex web development task.',
        question: 'How many of them gave up on the assistant?',
        a: 'None of them',
        b: 'One in ten',
        c: 'Two in three',
        e: 'All of them',
        mmr: 100,
        tags: ['Iteration & Repair', 'Dead Ends'],
        explanation: 'Seventeen of the 26 participants abandoned ChatGPT because of persistent failures, such as wrong ' +
            'or incomplete answers and lost context. Unhelpful responses made abandonment about 11 times more ' +
            'likely. A builder who cannot read the code has no other route when the assistant stalls.'
    },
    {
        setup: 'A review of 47 academic and practitioner sources mapped where vibe coding has been shown to work.',
        question: 'Where is the evidence for vibe coding strongest?',
        a: 'Production backends',
        b: 'Safety-critical code',
        c: 'UI prototypes',
        e: 'Data pipelines',
        mmr: 100,
        tags: ['Prototype to Production', 'Fit for Purpose'],
        explanation: 'The evidence is strongest for prototypes and user-interface work, and weakest for production, ' +
            'data-intensive and safety-critical use. Evidence on long-term maintainability is still limited. A ' +
            'working demo is not evidence that the same approach holds up in production.'
    },
    {
        setup: 'A team used a coding agent to build a public research-software catalog, then hardened it for release.',
        question: 'What were the most consequential problems they found?',
        a: 'Crashes on load',
        b: 'Slow page loads',
        c: 'Plausible wrong output',
        e: 'Build errors',
        mmr: 100,
        tags: ['Checking Unread Code', 'Silent Failures'],
        explanation: 'The worst problems were not crashes but silent failures: outputs that looked plausible and were ' +
            'incomplete or wrong. A clinician-built app showed the same pattern, passing every automated case while ' +
            'an independent review corrected 17 of its expected results. A crash is easy to notice; a wrong answer ' +
            'that looks right is not.'
    },
    {
        setup: 'CS1 students, in their first programming course, read LLM-generated functions and said what each one does.',
        question: 'How often did they understand the code correctly?',
        a: 'Almost always',
        b: 'Three in four',
        c: 'One in three',
        e: 'Almost never',
        mmr: 100,
        tags: ['Checking Unread Code', 'Comprehension'],
        explanation: 'Students succeeded on 32.5 percent of task instances. Unfamiliar syntax, language barriers and ' +
            'automation bias, the habit of trusting machine output, all played a part. Someone with less training ' +
            'than a CS1 student has even less chance of judging generated code by reading it.'
    },
    {
        setup: 'Researchers measured live-streamed vibe coding sessions, prompt by prompt.',
        question: 'What did they find about the prompts?',
        a: 'Each retry converged',
        b: 'Prompts got shorter',
        c: 'Many repeated intents',
        e: 'Prompts grew clearer',
        mmr: 100,
        tags: ['Iteration & Repair', 'Re-prompting'],
        explanation: 'For some participants nearly 40 percent of prompts repeated an earlier intent, and builders spent ' +
            'over 20 percent of session time waiting for the model. Builders described debugging by regeneration as ' +
            'rolling the dice. Asking again is not a reliable way to converge on a fix.'
    },
    {
        setup: 'A survey and interviews followed technical and non-technical users who built products with vibe coding tools.',
        question: 'Where did non-technical users consistently get stuck?',
        a: 'First prototype',
        b: 'Prompt writing',
        c: 'Live operation',
        e: 'Tool choice',
        mmr: 100,
        tags: ['Prototype to Production', 'Deployment'],
        explanation: 'Non-technical users built high-fidelity throw-away prototypes quickly, which helped them explore ' +
            'ideas. Deployment and long-term maintenance still depended on technical expertise, and that is where ' +
            'they hit barriers.'
    },
    {
        setup: 'A proteomics researcher used vibe coding to build a data analysis app with upload, statistics and plots.',
        question: 'How long did the build take?',
        a: 'About a month',
        b: 'About a week',
        c: 'Under 10 minutes',
        e: 'About a day',
        mmr: 100,
        tags: ['Prototype to Production', 'Domain Experts'],
        explanation: 'The working platform took four prompts, under 10 minutes and under two dollars of model use. A ' +
            'medical physicist built an inventory app meeting all eight requirements in about 13 hours. These are ' +
            'case reports written by the builders, and they say nothing about upkeep, but narrow tools for a domain ' +
            'expert are where vibe coding is fastest.'
    },
    {
        setup: 'A survey of 162 vibe coders compared non-coders, novices and professional developers.',
        question: 'What most motivated the non-coders?',
        a: 'Learning',
        b: 'Deadlines',
        c: 'Accessibility',
        e: 'Code quality',
        mmr: 100,
        tags: ['Builders & Skills', 'Motivation'],
        explanation: 'Non-developers came for accessibility, the chance to build software at all. Novices emphasized ' +
            'learning and experimentation, and professionals used vibe coding most in work contexts. Practitioner ' +
            'accounts elsewhere name speed and accessibility as the main draws.'
    },
    {
        setup: 'People who had never programmed tried to get a code model to build what they wanted, using plain chat prompts.',
        question: 'What blocked these non-programmers most often?',
        a: 'Slow responses',
        b: 'Typing speed',
        c: 'Missing vocabulary',
        e: 'Feature overload',
        mmr: 100,
        tags: ['Builders & Skills', 'Prompt Vocabulary'],
        explanation: 'In a 2024 study of 67 non-programmers, the barrier was communication. They lacked the shared vocabulary and technical understanding to say what they wanted in terms the model could act on. Low-code customers editing an app through GPT-4 Turbo met the same gap. Both studies used pre-agent chat tools.'
    },
    {
        setup: 'Beginning coders had to write prompts that made a code model solve problems at their own skill level.',
        question: 'How did the beginners manage those prompts?',
        a: 'Easily, first try',
        b: 'Better than experts',
        c: 'Mostly struggled',
        e: 'Refused the task',
        mmr: 100,
        tags: ['Builders & Skills', 'Describing Programs'],
        explanation: 'In 2024, 120 beginning coders struggled to write and edit working prompts for problems they could have coded themselves. In a 2026 course of more than 900 CS1 students, the most common failure was leaving out key details. Describing a program in words is a skill of its own.'
    },
    {
        setup: 'A 2026 survey asked non-developers, novices and professional developers why they vibe code.',
        question: 'Where do the professionals mostly vibe code?',
        a: 'Hobby projects',
        b: 'School assignments',
        c: 'Work contexts',
        e: 'Game jams',
        mmr: 100,
        tags: ['Builders & Skills', 'Motives'],
        explanation: 'Motives differed by experience. Non-developers came for accessibility, novices for learning and experimentation, and professionals used vibe coding most in work contexts. A review of 518 first-hand accounts named speed and accessibility as the main motives overall.'
    },
    {
        setup: 'Blind and low-vision programmers used AI code assistants in several 2025 studies.',
        question: 'What did the assistants bring these programmers?',
        a: 'Only new barriers',
        b: 'Little real change',
        c: 'Gains and barriers',
        e: 'Complete equal access',
        mmr: 100,
        tags: ['Builders & Skills', 'Assistive Access'],
        explanation: 'They gained speed and access, and they met new barriers. They struggled to convey intent and to interpret output across views, were flooded by suggestions, and were more exposed to hallucinations than sighted colleagues. Three 2025 studies agree, including two weeks with GitHub Copilot.'
    },
    {
        setup: 'Agents were asked to build a full website, with tests for the frontend, the backend and the database.',
        question: 'Which part did the agents tend to build?',
        a: 'Database only',
        b: 'Backend only',
        c: 'Frontend only',
        e: 'Full stack',
        mmr: 100,
        tags: ['Whole-App Generation', 'Missing Backends'],
        explanation: 'FullStack-Bench in 2026 found that agents tend to generate the frontend and leave out the rest. A study of six app builder platforms found fancy visual effects masking missing data processing and storage. A page that looks finished can have nothing behind it.'
    },
    {
        setup: 'A 2026 benchmark asked 14 LLMs to generate games from written specifications, and then ran each project.',
        question: 'Which did the generated games manage more often?',
        a: 'Matching the spec',
        b: 'Both equally',
        c: 'Running at all',
        e: 'Neither one',
        mmr: 100,
        tags: ['Whole-App Generation', 'Generated Games'],
        explanation: 'In Spec2Game, whether a project executed ran well ahead of whether it met its specification, and game rules and ending conditions were the hardest parts. GameXpert-Bench found coding agents built playable foundations better than they verified runtime behavior. A game that runs is often not the game that was asked for.'
    },
    {
        setup: 'Three coding agents each generated complete apps, and researchers tried to run all 300 in a clean environment.',
        question: 'What share of the apps ran out of the box?',
        a: 'Almost all',
        b: 'Almost none',
        c: 'About two thirds',
        e: 'About one tenth',
        mmr: 100,
        tags: ['Whole-App Generation', 'Portability'],
        explanation: 'In 2026, 68.3 percent of the artifacts ran out of the box, and Java ran at only 44 percent. Half of the failures were missing dependencies and configuration rather than faulty code. An app that runs on the builder\'s machine may not run anywhere else.'
    },
    {
        setup: 'In 2026, six coding agents built whole projects from requirements, and judges checked each project.',
        question: 'Which part did the projects most often get right?',
        a: 'System design',
        b: 'Data layer',
        c: 'Basic functionality',
        e: 'Resource management',
        mmr: 100,
        tags: ['Whole-App Generation', 'Basic Functionality'],
        explanation: 'ProjDevBench found that generated projects passed basic functionality and failed on system design, the data layer and resource management. A 2026 backend study named data-layer defects the leading root cause. A demo exercises the part most likely to work.'
    },
    {
        setup: 'In 2024, 15 first-year programming students had ChatGPT available while they solved course tasks.',
        question: 'What did they often do with the whole task?',
        a: 'Wrote it themselves',
        b: 'Skipped it',
        c: 'Pasted it in',
        e: 'Asked a classmate',
        mmr: 100,
        tags: ['Checking Unread Code', 'Handing Over'],
        explanation: 'In about a third of cases the students pasted the full task into ChatGPT, and they rarely verified the solution it returned. A 2025 think-aloud study on Replit saw the same pattern. Handing over the whole task also hands over the check.'
    },
    {
        setup: 'A 2025 survey asked 527 researchers who write code with AI how they check its output.',
        question: 'What did their confidence in the check track?',
        a: 'Number of tests',
        b: 'Review by peers',
        c: 'Trust in tools',
        e: 'Length of output',
        mmr: 100,
        tags: ['Checking Unread Code', 'Confidence'],
        explanation: 'Most checked the output by running it, and automated tests and review by another person were rare. Confidence in the check tracked confidence in the tool and in oneself, not the strategy used. Feeling sure of a check says little about whether the check was any good.'
    },
    {
        setup: 'A 2026 benchmark scored 14 coding systems on how generated web apps looked and on how they behaved.',
        question: 'Which score was lower for almost every system?',
        a: 'Visual match',
        b: 'Neither, equal',
        c: 'App behavior',
        e: 'Load time',
        mmr: 100,
        tags: ['Checking Unread Code', 'Looks Right'],
        explanation: 'Thirteen of 14 systems scored lower on behavior than on visual match. Audited deliveries had unresponsive controls 90.1 percent of the time, and every app in a four-app study held a silent failure. Looking right is the easy half.'
    },
    {
        setup: 'An AI teaching assistant logged more than 2,500 student questions over one semester, many of them about debugging.',
        question: 'How much context did the typical debugging request carry?',
        a: 'Full reproduction steps',
        b: 'Detailed design notes',
        c: 'Very little',
        e: 'Complete test cases',
        mmr: 100,
        tags: ['Iteration & Repair', 'Debugging Requests'],
        explanation: 'Many debugging queries gave no description of the problem or of the intended behavior. A 2025 lab study found ChatGPT users wrote brief zero-shot prompts and rarely refined them. The AI cannot fix what nobody described.'
    },
    {
        setup: 'Students had a task that ChatGPT could not solve outright. They kept pasting its wrong code back and asking for a fix.',
        question: 'Where did that habit lead most of them?',
        a: 'Working solution',
        b: 'Cleaner design',
        c: 'Endless loops',
        e: 'Model upgrade',
        mmr: 100,
        tags: ['Iteration & Repair', 'Fix Loops'],
        explanation: 'Students given a task that ChatGPT could not solve directly fell into a loop of submitting its wrong code and asking it to fix it, instead of diagnosing the fault. Novices with GPT-4o in 2024 relied on repeated prompting the same way. Re-prompting does not reliably get there when the model is stuck.'
    },
    {
        setup: 'On Replit, an online coding platform, 19 students thought aloud while they vibe coded.',
        question: 'What were most of their prompts for?',
        a: 'New features',
        b: 'Styling changes',
        c: 'Fixing bugs',
        e: 'Writing docs',
        mmr: 100,
        tags: ['Iteration & Repair', 'Prompt Mix'],
        explanation: 'Sixty-one percent of the students\' prompts were debugging requests. In thousands of IDE chat sessions, modification and debugging persisted turn after turn once the opening turns had framed the task. Most of a vibe coding session is repair, not new building.'
    },
    {
        setup: 'Studies of recorded sessions found that vibe coding runs as a loop rather than one prompt.',
        question: 'Which steps make up each pass of that loop?',
        a: 'Plan, document, ship',
        b: 'Design, code, deploy',
        c: 'Generate, evaluate, revise',
        e: 'Prompt once, publish',
        mmr: 100,
        tags: ['Iteration & Repair', 'The Loop'],
        explanation: 'A review of 47 sources and two studies of recorded sessions found an iterative loop of generation, evaluation and revision. The review names one-shot prompting as the common framing, and the evidence does not support it.'
    },
    {
        setup: 'In 2024, 88 developers each built a website by prompting ChatGPT. The sites were then checked for accessibility.',
        question: 'What share of the sites had violations?',
        a: 'Almost none',
        b: 'About a quarter',
        c: 'Most of them',
        e: 'About half',
        mmr: 100,
        tags: ['Prototype to Production', 'Accessibility'],
        explanation: 'Eighty-four percent of the ChatGPT-built sites had accessibility violations. AI design tools and generative website builders produced contrast, target size and screen reader problems too. Accessibility is a gap the builder must check for on purpose.'
    },
    {
        setup: 'Product team members described where they use vibe coding in their work.',
        question: 'Where do product teams mostly use vibe coding?',
        a: 'Production backends',
        b: 'Deployment pipelines',
        c: 'Early prototypes',
        e: 'Data migrations',
        mmr: 100,
        tags: ['Prototype to Production', 'Product Teams'],
        explanation: 'Interviews with 22 product team members found vibe coding used for early front-end prototypes and rarely for production. Integration with backends, APIs and deployment pipelines was the main bottleneck after the minimum viable product.'
    },
    {
        setup: 'Vibe coders who build for speed were asked what worries them about the apps they made.',
        question: 'Which concerns did they report most?',
        a: 'Build speed',
        b: 'Feature count',
        c: 'Reliability, maintainability',
        e: 'Visual design',
        mmr: 100,
        tags: ['Prototype to Production', 'Self-Reported Concerns'],
        explanation: 'Motivated by speed, vibe coders report reliability and maintainability concerns about what they built. The evidence is self-report from practitioner accounts and a multivocal review, not measurement.'
    },
    {
        setup: 'A 2026 dataset of open-source coding agent sessions recorded how much of the committed code the agent wrote.',
        question: 'How often did the agent write nearly all of it?',
        a: 'About 5 percent',
        b: 'About 90 percent',
        c: 'About 40 percent',
        e: 'Under 1 percent',
        mmr: 100,
        tags: ['Builders & Skills', 'Who Writes'],
        explanation: 'In almost 18,000 open-source sessions, most of them Claude Code, the agent wrote virtually all committed code in 41 percent of sessions, and the human wrote all of it in 25 percent. Use was bimodal, not a smooth blend. The sample is open-source developers only.'
    },
    {
        setup: 'In 2024, nine code models received the same programming requests in English and in Chinese.',
        question: 'How did the Chinese requests change first-try success?',
        a: 'Raised it',
        b: 'Left it alone',
        c: 'Lowered it',
        e: 'Doubled it',
        mmr: 100,
        tags: ['Builders & Skills', 'Non-English Requests'],
        explanation: 'Chinese instructions cut first-try pass rates by at least 13 percent across nine code models in 2024. The cost shrinks with current commercial models: GPT-5, Gemini 2.5 Pro and DeepSeek V3.2 showed only a slight English advantage in 2026. These are function-level benchmarks.'
    },
    {
        setup: 'A 2025 study rewrote 164 programming prompts at several levels of English proficiency and ran them on several models.',
        question: 'Which level of English gave the most correct code?',
        a: 'Basic English',
        b: 'Any level',
        c: 'Advanced English',
        e: 'Intermediate English',
        mmr: 100,
        tags: ['Builders & Skills', 'English Proficiency'],
        explanation: 'Prompts written at a higher English proficiency gave more correct code with every model tested. In a preregistered 2026 study of 100 students, writing skill predicted vibe coding performance too, but CS achievement carried about twice the unique variance. Clear writing helps, and it does not replace programming knowledge.'
    },
    {
        setup: 'In 2025, Claude 3.7 Sonnet worked through 50 web projects, each a sequence of 20 development tasks.',
        question: 'How often did it solve a task first time?',
        a: 'About 90 percent',
        b: 'About 60 percent',
        c: 'About 25 percent',
        e: 'Under 2 percent',
        mmr: 100,
        tags: ['Whole-App Generation', 'Project Tasks'],
        explanation: 'On Web-Bench, Claude 3.7 Sonnet solved 25.1 percent of sequential project tasks first time. WebGen-Bench found that the best agent and model pairing passed 27.8 percent of test cases on websites built from scratch. Frontier rates in 2026 are higher and still far from reliable.'
    },
    {
        setup: 'You plan to have a model generate a backend, and you can still choose the web framework.',
        question: 'Which choice gives the generated backend the best odds?',
        a: 'Rarely used one',
        b: 'Convention-heavy one',
        c: 'Popular minimal one',
        e: 'Brand-new one',
        mmr: 100,
        tags: ['Whole-App Generation', 'Framework Choice'],
        explanation: 'Generated backends fail more in less popular or convention-heavy frameworks than in minimal ones. In BaxBench in 2025, OpenAI o1 was best at 62 percent correct across 392 tasks, and a 2026 study in eight frameworks found mid-tier models did well on Flask and worse on Django.'
    },
    {
        setup: 'In 2026, KOCO-BENCH tested coding agents on project tasks in specialized domains. Claude Code was the best agent.',
        question: 'How did Claude Code score on those tasks?',
        a: 'About 95 percent',
        b: 'About 75 percent',
        c: 'About a third',
        e: 'Under 1 percent',
        mmr: 100,
        tags: ['Whole-App Generation', 'Domain Projects'],
        explanation: 'The best coding agent, Claude Code, reached 34.2 percent on domain-specific project tasks in 2026. Across 12 application domains, the top general-domain models did not consistently lead either. A model\'s general coding rank says little about a specialized framework.'
    },
    {
        setup: 'In 2024, models such as GPT-4o turned screenshots of web pages into code. Researchers compared each result with the original.',
        question: 'What went wrong most often in the generated pages?',
        a: 'Slow loading',
        b: 'Server errors',
        c: 'Misplaced elements',
        e: 'Broken links',
        mmr: 100,
        tags: ['Whole-App Generation', 'Visual Elements'],
        explanation: 'Screenshot-to-page generation fails mostly on the visual elements themselves: models omit, distort and misplace them. Judges found GPT-4V pages fit to replace the original in 49 percent of cases, and interactive behavior came out worse than the static page.'
    },
    {
        setup: 'You must check an AI-generated spreadsheet analysis, and you cannot read the code behind it.',
        question: 'Which presentation should you ask the tool for?',
        a: 'Raw code dump',
        b: 'Longer chat reply',
        c: 'Step-by-step trace',
        e: 'Single final number',
        mmr: 100,
        tags: ['Checking Unread Code', 'Step Traces'],
        explanation: 'Breaking AI-generated analysis into visible steps, helper columns or visual traces of the code made errors easier to find than a chat reply with raw code. These were four small studies of research prototypes from 2023 to 2025, and step formatting helped business users only partly.'
    },
    {
        setup: 'A 2026 analysis of 300 generated user interfaces found violations that automated syntax checkers cannot see.',
        question: 'Which example of such a violation did it give?',
        a: 'Missing closing tags',
        b: 'Duplicate element IDs',
        c: 'Meaningless alt text',
        e: 'Invalid color codes',
        mmr: 100,
        tags: ['Checking Unread Code', 'Alt Text'],
        explanation: 'Three hundred UIs from three commercial models held 541 semantic violations, such as alt text that describes nothing, which syntactic checkers cannot see. A 2025 expert review of ChatGPT and Claude output found semantic barriers that persisted. Passing an automated check is not the same as working for a screen reader user.'
    },
    {
        setup: 'Business users were warned that AI errs, and still missed critical flaws in AI-generated analyses.',
        question: 'What did spotting many of those flaws require?',
        a: 'Advanced programming skill',
        b: 'Being warned first',
        c: 'Little technical knowledge',
        e: 'Statistics training',
        mmr: 100,
        tags: ['Checking Unread Code', 'Warned Users'],
        explanation: 'Business users told repeatedly that the AI errs still missed critical flaws in its analyses, and many of those flaws needed no technical knowledge to spot. Knowing that AI makes mistakes did not turn them into reliable checkers. Step-by-step reformatting helped only partly.'
    },
    {
        setup: 'Students built a frontend using only LLM-written code. Those who asked it to fix errors more often ended with runnable code.',
        question: 'How did prior knowledge change that link?',
        a: 'Reversed it',
        b: 'Doubled it',
        c: 'Changed nothing',
        e: 'Erased it',
        mmr: 100,
        tags: ['Iteration & Repair', 'Prior Knowledge'],
        explanation: 'Students restricted to LLM-written code on a frontend framework were more likely to end with runnable code when their queries asked it to fix errors, regardless of prior knowledge. This is one 2025 study, and models were not compared.'
    },
    {
        setup: 'Beginning coders kept adding to a prompt that produced wrong code. Writing a fresh prompt was another option.',
        question: 'Which approach would often have worked better?',
        a: 'More detail',
        b: 'Same prompt',
        c: 'Fresh prompt',
        e: 'Pasted error',
        mmr: 100,
        tags: ['Iteration & Repair', 'Fresh Start'],
        explanation: 'Beginning coders kept extending a failing prompt even when a fresh one would have worked better, and their prompting did not improve during the study. More than 900 CS1 students whose prompts failed clarified their intent instead of tracing the code or the failing tests.'
    },
    {
        setup: 'Builders tried to fix broken vibe-coded apps, and prompting alone did not get them there.',
        question: 'What did the fixing pull them back into?',
        a: 'Visual design',
        b: 'Market research',
        c: 'Manual programming',
        e: 'Team meetings',
        mmr: 100,
        tags: ['Iteration & Repair', 'Manual Practice'],
        explanation: 'Builders describe prompt-only fixing as a roll of the dice. Debugging pulled them back into programming concepts and manual practice, even a non-programmer building a 3D simulator with Cursor. Three 2025 studies agree, and the models were not named.'
    },
    {
        setup: 'In 2025, 355 introductory students mixed prompting an AI with editing code by hand.',
        question: 'How large was a typical manual edit?',
        a: 'A full rewrite',
        b: 'A whole file',
        c: 'A single line',
        e: 'A new module',
        mmr: 100,
        tags: ['Iteration & Repair', 'Edit Size'],
        explanation: 'Across 13,305 interactions, students moved from prompting to manual editing as tasks got harder, and most edits were short last-mile repairs, often a single line. A 2025 framework analysis named the decision of when to edit by hand a core vibe coding skill.'
    },
    {
        setup: 'Twelve novices used Wix ADI, an AI full-site generator, on onboarding tasks and then on customization tasks.',
        question: 'How many completed the hardest customization task?',
        a: 'Nearly all',
        b: 'About two thirds',
        c: 'About a third',
        e: 'None of them',
        mmr: 100,
        tags: ['Prototype to Production', 'Customization Tasks'],
        explanation: 'With Wix ADI and eye tracking in 2025, twelve novices finished onboarding, and completion fell to 67 and then 33 percent as the work moved to customization. A 2026 mixed-methods study found non-technical users blocked past prototyping as well.'
    },
    {
        setup: 'In 2025, five AI design tools generated user interfaces, with and without an explicit request for accessibility.',
        question: 'How did the request change their compliance?',
        a: 'Full compliance',
        b: 'Halved violations',
        c: 'Negligible gain',
        e: 'Major improvement',
        mmr: 100,
        tags: ['Prototype to Production', 'Design Tools'],
        explanation: 'Across five AI design tools in 2025, asking for accessibility in the prompt did not improve compliance with WCAG 2.1, the web accessibility guidelines. With ChatGPT and Claude it reduced violations, but semantic barriers persisted. A prompt request is not an accessibility check.'
    },
    {
        setup: 'GitHub Copilot suggested manual accessibility steps, such as replacing placeholder alt text, to developers without accessibility training.',
        question: 'What did those developers usually do with the steps?',
        a: 'Completed them all',
        b: 'Asked for more',
        c: 'Skipped them',
        e: 'Automated them',
        mmr: 100,
        tags: ['Prototype to Production', 'Suggested Steps'],
        explanation: 'Developers without accessibility training rarely asked GitHub Copilot for accessible code, and they skipped the manual steps it suggested, such as replacing placeholder alt text. Two studies by one research group, in 2024 and 2025, found this. It gives one cause for the accessibility failures in prompt-built sites.'
    },
    {
        setup: 'Non-technical users sent real requests to a platform where GPT-4o built and deployed the code. Human developers handled the same requests.',
        question: 'How did GPT-4o compare with the humans?',
        a: 'Far ahead',
        b: 'Dead even',
        c: 'Clearly behind',
        e: 'Slightly ahead',
        mmr: 100,
        tags: ['Prototype to Production', 'Human Baseline'],
        explanation: 'With deployment abstracted away, GPT-4o built and deployed working code for 71.47 percent of real prompts from non-technical users, against 88.99 percent for humans. An existing LLM app platform reached 14.55 percent on the same prompts. This is one 2025 study.'
    },
];
exports.default = juniorQuestions;
