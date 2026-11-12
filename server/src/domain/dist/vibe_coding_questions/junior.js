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
    {
        setup: 'Qualitative studies of 2025 found that some vibe coders rely on the AI almost entirely and never inspect its code.',
        question: 'What did the other builders do with the code?',
        a: 'Never opened it',
        b: 'Deleted it unused',
        c: 'Read and adapted',
        e: 'Rewrote it entirely',
        mmr: 100,
        tags: ['Builders & Skills', 'Reading Builders'],
        explanation: 'Vibe coding is a spectrum of practice, not one practice. Some builders rely on the AI almost entirely without inspecting code, and others read and adapt what it generates. The evidence is three qualitative studies of 2025 sessions, videos, interviews and forum posts.'
    },
    {
        setup: 'At a large 2025 hackathon, women used generative AI less than men for coding, prototyping and API integration.',
        question: 'For which use was the gap smallest or reversed?',
        a: 'Writing code',
        b: 'API integration',
        c: 'Idea brainstorming',
        e: 'Building prototypes',
        mmr: 100,
        tags: ['Builders & Skills', 'Gender Gap'],
        explanation: 'Generative AI has not evened out who does the technical building. Women used it less than men for coding, prototyping and API integration, and the gap was minimal or reversed for brainstorming and market research. The data is self-reported use, not build outcomes.'
    },
    {
        setup: 'Studies from 2024 to 2026 compared students who understood how language models work with students who did not.',
        question: 'How did the students with the best understanding use them?',
        a: 'Most casually',
        b: 'Most hastily',
        c: 'Most deliberately',
        e: 'Most randomly',
        mmr: 100,
        tags: ['Builders & Skills', 'Understanding Models'],
        explanation: 'Knowing how the models work predicted success where general AI familiarity did not. The students who best understood the models used them most deliberately and scored highest. The evidence is three small studies, one of them a preprint.'
    },
    {
        setup: 'In a four-week 2025 hackathon, team structure decided which student teams succeeded with generative AI.',
        question: 'Which other team factor mattered for success?',
        a: 'Laptop speed',
        b: 'AI access',
        c: 'Clear communication',
        e: 'Prize money',
        mmr: 100,
        tags: ['Builders & Skills', 'Team Communication'],
        explanation: 'Hackathon success depended on team structure and communication, not on computational expertise, and in 2026 team experiments strong teamwork beat access to AI. How the team works decides the result more than technical skill or AI access. These are teams, not solo builders.'
    },
    {
        setup: 'Four independent 2026 benchmarks asked frontier models to build whole working applications from specifications.',
        question: 'What did they find about whole-app reliability?',
        a: 'Near perfect',
        b: 'Already solved',
        c: 'Still unreliable',
        e: 'Always fails',
        mmr: 100,
        tags: ['Whole-App Generation', 'Spec Reliability'],
        explanation: 'Building a whole working application from a specification remains unreliable for frontier models. The best of 16 models reached about 62 percent of held-out workflows, and project-level acceptance ran from about 27 to 55 percent. The best results are well above zero and well below reliable.'
    },
    {
        setup: 'A 2026 benchmark linked self-testing during generation with whether 16 frontier models built working web apps.',
        question: 'What kind of link did the benchmark measure?',
        a: 'Proven cause',
        b: 'Unrelated measures',
        c: 'Strong correlation',
        e: 'Weak correlation',
        mmr: 100,
        tags: ['Whole-App Generation', 'Correlation Only'],
        explanation: 'Self-testing during generation correlated with end-to-end accuracy at about 0.72 across 16 frontier models, a strong correlation. The finding is correlational, not proof of cause. RepoZero independently names self-verification through generated tests as the critical direction.'
    },
    {
        setup: 'In 2026, ViBench had nine models keep extending apps that they themselves had generated earlier.',
        question: 'How did complete failure rates move in that setting?',
        a: 'Fell sharply',
        b: 'Held steady',
        c: 'Rose sharply',
        e: 'Fell slightly',
        mmr: 100,
        tags: ['Whole-App Generation', 'Vibe-on-Vibe'],
        explanation: 'Errors compound when a model extends code it generated itself. Seven of nine models degraded in the Vibe-on-Vibe setting, and complete failure rates rose sharply. The models included Claude Opus 4.6 and GPT-5.2, on 105 artifacts.'
    },
    {
        setup: 'In 2026, ViBench tested open-weight models and frontier models on building whole apps on the first try.',
        question: 'How did the open-weight models score first time?',
        a: 'Over 90 percent',
        b: 'About 50 percent',
        c: 'Under 12 percent',
        e: 'About 75 percent',
        mmr: 100,
        tags: ['Whole-App Generation', 'Open-Weight Models'],
        explanation: 'The model tier decides much of a whole-app outcome. On ViBench no open-weight model passed 12 percent first time, and across 13 frontier models whole-repository pass rates ran from about 12 to 68 percent. In 2025, paid models built far more requested functions than free ones.'
    },
    {
        setup: 'In 2025, AppForge had 12 LLMs build 101 Android apps and tested whether each app worked.',
        question: 'What share did the best model get right?',
        a: 'About 90 percent',
        b: 'About 60 percent',
        c: 'About 20 percent',
        e: 'Under 1 percent',
        mmr: 100,
        tags: ['Whole-App Generation', 'Android Builds'],
        explanation: 'The best of 12 LLMs, GPT-5, made under a fifth of the 101 Android apps functionally correct. A successful build hides whether a generated mobile app works: OpenHarmony apps built in nearly every task while only about half completed it.'
    },
    {
        setup: 'Two 2026 benchmarks judged whether generated web apps work, using several different evaluators on the same apps.',
        question: 'What did the verdict of working depend on?',
        a: 'Page count',
        b: 'File size',
        c: 'Evaluator choice',
        e: 'Color theme',
        mmr: 100,
        tags: ['Checking Unread Code', 'Who Judges'],
        explanation: 'Whether a generated app counts as working depends on who checks. Pairwise step-level agreement between evaluators ranged from about a third to over 90 percent, and only a purpose-built evaluator reached 99 percent agreement with human experts.'
    },
    {
        setup: 'Developers chatted with Cursor and GitHub Copilot inside their editors and committed those sessions to public repositories.',
        question: 'Who did they rely on to understand the code?',
        a: 'Teammates',
        b: 'Official docs',
        c: 'AI assistant',
        e: 'Code comments',
        mmr: 100,
        tags: ['Checking Unread Code', 'Understanding Help'],
        explanation: 'In 11,579 committed IDE chat sessions from 899 developers, they delegated diagnosis, comprehension and validation to the AI rather than checking code and outputs themselves. A 2025 grey literature review also found checks delegated back to the AI.'
    },
    {
        setup: 'In 2026, eight LLMs wrote input scripts for LAMMPS, a molecular dynamics simulator.',
        question: 'How often did the scripts pass the simulator parser?',
        a: 'About 10 percent',
        b: 'About 50 percent',
        c: 'About 90 percent',
        e: 'Under 1 percent',
        mmr: 100,
        tags: ['Checking Unread Code', 'Parser Pass Rate'],
        explanation: 'The scripts passed the parser about 91 percent of the time, yet only 1 of 80 scripts for the most complex prompt was fully correct. Generated code that runs can still be scientifically wrong. This is domain-specific scientific code.'
    },
    {
        setup: 'Introductory students met runnable bugs in generated code, and many of them edited the code directly.',
        question: 'How did editing directly affect their next attempt?',
        a: 'Failed more often',
        b: 'Made no difference',
        c: 'Succeeded more often',
        e: 'Crashed the app',
        mmr: 100,
        tags: ['Iteration & Repair', 'Next Attempt'],
        explanation: 'Learners who meet a runnable bug in generated code tend to edit the code directly and succeed more often on the next attempt. A wrong program caused by the prompt leads them to refine the prompt instead. The data is 2,636 sessions from 917 students in 2026.'
    },
    {
        setup: 'In 2026, traces of GitHub Copilot, Claude Code and Codex timed every agent turn in real sessions.',
        question: 'How fast did the agent turns usually complete?',
        a: 'After many hours',
        b: 'After several days',
        c: 'Fairly quickly',
        e: 'After a week',
        mmr: 100,
        tags: ['Iteration & Repair', 'Agent Turns'],
        explanation: 'In 2026 agent workloads the long waits sit at the user. Agent turns complete quickly, and the gaps between turns are user idle periods of minutes. This bounds a 2025 finding about waiting for the model in streamed chat sessions.'
    },
    {
        setup: 'On small exercises in 2022 and 2023, reworded requests recovered most first-attempt failures of Copilot and ChatGPT.',
        question: 'Who wrote the rewording and feedback in these studies?',
        a: 'Novice students',
        b: 'The model itself',
        c: 'The researchers',
        e: 'Course tutors',
        mmr: 100,
        tags: ['Iteration & Repair', 'Who Reworded'],
        explanation: 'Copilot solved about half of 166 CS1 problems first time and 60 percent of the rest after rewording, and ChatGPT reached about 97 percent of 184 bioinformatics exercises within seven attempts. The researchers, not novices, wrote the feedback. The gain holds for small exercises, not whole apps.'
    },
    {
        setup: 'Generated service apps passed all their functional tests in 2025 and 2026 studies, and then ran for two days.',
        question: 'What problem did those functional tests miss?',
        a: 'Missing pages',
        b: 'Syntax errors',
        c: 'Memory growth',
        e: 'Broken builds',
        mmr: 100,
        tags: ['Prototype to Production', 'Missed by Tests'],
        explanation: 'Generated service applications that pass their functional tests degrade under sustained load: memory grew steadily in most 48- to 50-hour runs. The 2026 study found the same aging in human-written code, so the finding is that functional tests miss it.'
    },
    {
        setup: 'FDE-Bench in 2026 scored how often models resolved real deployment tasks for containers and clusters.',
        question: 'How many deployment tasks did the models resolve?',
        a: 'Almost none',
        b: 'Every one',
        c: 'Over half',
        e: 'About 5 percent',
        mmr: 100,
        tags: ['Prototype to Production', 'Container Deployment'],
        explanation: 'Seven models resolved about 53 to 75 percent of 136 Docker, Compose and Kubernetes tasks, with service readiness the largest failure stage. In 2025, six LLMs produced deployable infrastructure templates on the first attempt only about a quarter of the time. Deployment configuration is a weak step in going live.'
    },
    {
        setup: 'In 2026, researchers asked ChatGPT, Sabiá and GitHub Copilot to make generated Android screens accessible.',
        question: 'What did those explicit requests often do?',
        a: 'Fixed everything',
        b: 'Changed nothing',
        c: 'Added problems',
        e: 'Removed screens',
        mmr: 100,
        tags: ['Prototype to Production', 'Explicit Requests'],
        explanation: 'Generated native Android screens carry accessibility faults, and the 2026 paper found that explicit requests for accessibility often added problems. Jetpack Compose screens were more accessible than other layout methods. This agrees with the finding that asking for accessibility in the prompt does not make a site accessible.'
    },
    {
        setup: 'In 2026, vibe coding groups did better when humans, not an AI, gave the instructions.',
        question: 'Across how many experiments did that pattern appear?',
        a: 'One experiment',
        b: 'About two hundred',
        c: 'About twenty',
        e: 'Over a thousand',
        mmr: 100,
        tags: ['Builders & Skills', 'Evidence Size'],
        explanation: 'Human-led instruction beats AI-led instruction in vibe coding, and hybrids did best when humans instructed and the AI evaluated. The finding comes from 20 experiments with 737 participants in 2026. The models are not named.'
    },
    {
        setup: 'In 2025, researchers watched experienced professional developers use coding agents in their daily work.',
        question: 'Who led the design work in those sessions?',
        a: 'The agents',
        b: 'Project managers',
        c: 'The developers',
        e: 'Outside consultants',
        mmr: 100,
        tags: ['Builders & Skills', 'Design Control'],
        explanation: 'Experienced professional developers mostly do not vibe code with agents. They keep control of design and implementation, and they use their expertise to steer the agent. The evidence is field observation of 13 developers and a survey of 99 in 2025.'
    },
    {
        setup: 'A learner with no programming background wants to build software with ChatGPT.',
        question: 'Which skill is most worth practicing first?',
        a: 'Typing faster',
        b: 'Longer prompts',
        c: 'Task breakdown',
        e: 'Memorizing shortcuts',
        mmr: 100,
        tags: ['Builders & Skills', 'Task Breakdown'],
        explanation: 'The ability to break a task into parts predicts success when building with an LLM. A computational thinking score predicted who could develop software with ChatGPT, and learners without programming knowledge could not turn a task into requests the model could act on.'
    },
    {
        setup: 'In a 2025 study of 50 senior students, the high-resilience ones planned more before prompting an AI coding assistant.',
        question: 'In what kind of loop did they work?',
        a: 'Copy-paste loop',
        b: 'Random guessing',
        c: 'Reflective cycle',
        e: 'Rushed sprint',
        mmr: 100,
        tags: ['Builders & Skills', 'Reflective Cycle'],
        explanation: 'Planning before prompting marks the students who succeed with an AI coding assistant. High-resilience students planned significantly more and worked in a reflective cycle, while struggling students used the assistant reactively for answers.'
    },
    {
        setup: 'In 2026, ViBench found that some existing code made building an app easier for a model.',
        question: 'What kind of existing code helped the model?',
        a: 'Any old code',
        b: 'Its own output',
        c: 'Stable reference code',
        e: 'Random snippets',
        mmr: 100,
        tags: ['Whole-App Generation', 'Stable Base'],
        explanation: 'Extending a stable reference codebase is easier for a model than building the same application from zero. Extending code the model generated itself is the opposite case, where errors compound. Both findings come from ViBench in 2026.'
    },
    {
        setup: 'In 2025, FeatBench measured how well coding agents added features to real repositories.',
        question: 'What did each agent receive as its request?',
        a: 'Failing test file',
        b: 'Code skeleton',
        c: 'Plain-language request',
        e: 'UI mockup',
        mmr: 100,
        tags: ['Whole-App Generation', 'Request Form'],
        explanation: 'Implementing a feature in an existing repository from a pure natural-language request is hard. The best agent and model pairing succeeded on about 30 percent of tasks, with tests guarding against regressions. FeatBench used four leading models of 2025.'
    },
    {
        setup: 'In 2025, Claude 3.7 Sonnet generated board games for the Boardwalk benchmark.',
        question: 'About what share of the games had no errors?',
        a: 'About 95 percent',
        b: 'About 5 percent',
        c: 'About 55 percent',
        e: 'About 25 percent',
        mmr: 100,
        tags: ['Whole-App Generation', 'Board Games'],
        explanation: 'A generated game that runs is often not the game that was asked for. In Boardwalk, Claude 3.7 Sonnet produced about 55 percent of board games with no errors. Game rules and ending conditions are the hardest parts to get right.'
    },
    {
        setup: 'In 2026, eight LLMs built OpenHarmony mobile apps, and nearly every app built without errors.',
        question: 'About what share of the apps completed their task?',
        a: 'About 99 percent',
        b: 'About 90 percent',
        c: 'About 50 percent',
        e: 'About 5 percent',
        mmr: 100,
        tags: ['Whole-App Generation', 'Task Completion'],
        explanation: 'A successful build hides whether a generated mobile app works. OpenHarmony apps built in 95 to 100 percent of tasks, while only about half completed the task. On Android, the best of 12 LLMs made under a fifth of the apps functionally correct.'
    },
    {
        setup: 'In 2025 and 2026, researchers studied 11,579 IDE chat sessions from 899 Cursor and GitHub Copilot users.',
        question: 'Where did those chat sessions come from?',
        a: 'Private emails',
        b: 'Help-desk tickets',
        c: 'Public repositories',
        e: 'Classroom recordings',
        mmr: 100,
        tags: ['Checking Unread Code', 'Session Source'],
        explanation: 'Developers in real IDE chat sessions delegate diagnosis, comprehension and validation to the AI rather than checking code and outputs themselves. The sessions were committed to public repositories, so they show real use, not a lab task.'
    },
    {
        setup: 'Analysts checked an AI-generated data analysis without reading every line of its code.',
        question: 'What did they compare the results with?',
        a: 'Random guesses',
        b: 'Font sizes',
        c: 'Known values',
        e: 'Server logs',
        mmr: 100,
        tags: ['Checking Unread Code', 'Known Results'],
        explanation: 'People checking an AI-generated data analysis check the data as much as the code. They compare results with values they already know and inspect intermediate tables. The evidence is two small qualitative studies from 2024.'
    },
    {
        setup: 'You cannot read the data-cleaning script that a model wrote for you.',
        question: 'What lets you judge the script without reading it?',
        a: 'Its line count',
        b: 'Its file name',
        c: 'Its example outputs',
        e: 'Its variable names',
        mmr: 100,
        tags: ['Checking Unread Code', 'Example Outputs'],
        explanation: 'Checking behavior on concrete inputs lets people judge programs they cannot read. Non-programmers who compared candidate outputs on chosen inputs matched expert annotators most of the time, and visual tests improved issue detection in data-wrangling scripts.'
    },
    {
        setup: 'In 2026, mainstream models that read screenshots tried to find bugs in 102 AI-generated web apps.',
        question: 'What kind of models were they?',
        a: 'Speech models',
        b: 'Chess engines',
        c: 'Vision-language models',
        e: 'Weather models',
        mmr: 100,
        tags: ['Checking Unread Code', 'Screenshot Models'],
        explanation: 'Handing the check of a generated web app to an AI testing agent is not yet reliable. Every vision-language model tested performed poorly at finding the annotated bugs, and an agent tester filed mostly false positives in 2025.'
    },
    {
        setup: 'Novices read plain-language explanations of their errors from GPT-4 in a 2024 study.',
        question: 'How did the explanations make the errors feel?',
        a: 'More confusing',
        b: 'Less familiar',
        c: 'Much clearer',
        e: 'More hidden',
        mmr: 100,
        tags: ['Iteration & Repair', 'Felt Clarity'],
        explanation: 'An LLM explanation of an error makes novices feel the error is clearer without making them fix it faster. GPT-4 explanations beat compiler messages in only one of six tasks, and a 2026 study found that perceived gains did not reach measured performance.'
    },
    {
        setup: 'In a 2026 experience report, one developer built a large project with coding agents over 283 sessions.',
        question: 'About how many lines of code did it reach?',
        a: 'About 100',
        b: 'About 1,000',
        c: 'About 100,000',
        e: 'About 10 million',
        mmr: 100,
        tags: ['Iteration & Repair', 'Project Size'],
        explanation: 'As a project grows, builders manage the context of the model on purpose. In one build of about 108,000 lines, agents lost coherence across sessions until project knowledge was written down. This is one part-time developer over 70 days.'
    },
    {
        setup: 'In 2023, ChatGPT tried 184 bioinformatics exercises, and researchers gave feedback after each failed attempt.',
        question: 'About what share did it solve within seven attempts?',
        a: 'About 50 percent',
        b: 'About 25 percent',
        c: 'Over 95 percent',
        e: 'About 75 percent',
        mmr: 100,
        tags: ['Iteration & Repair', 'Bioinformatics Exercises'],
        explanation: 'On small, well-specified exercises, rewording or feedback recovers most first-attempt failures. ChatGPT went from about 75 percent of the exercises to over 95 percent within seven attempts. The researchers wrote the feedback, and the gain does not extend to whole apps.'
    },
    {
        setup: 'In 2026, learners who let the AI write freely mostly failed a maintenance task during an AI blackout.',
        question: 'How long was the maintenance work in that study?',
        a: 'Months of upkeep',
        b: 'Full semesters',
        c: 'Short tasks',
        e: 'Whole years',
        mmr: 100,
        tags: ['Prototype to Production', 'Task Length'],
        explanation: 'Builders who let the AI write freely produce code that works as well as scaffolded builders, but most cannot maintain it without the AI. The experiment used short tasks with Cursor on Claude 3.5 Sonnet, not months of upkeep.'
    },
    {
        setup: 'A full-stack team took two vibe-coded systems toward production in 2026.',
        question: 'Which job did the generator leave for the team?',
        a: 'Button colors',
        b: 'Page titles',
        c: 'Background processing',
        e: 'Font sizes',
        mmr: 100,
        tags: ['Prototype to Production', 'Background Jobs'],
        explanation: 'Taking vibe-coded software toward production moves the effort from writing code to stating and auditing constraints that the generator leaves out. Examples are tenant isolation, background processing and integration. The evidence is one team report and product team interviews.'
    },
    {
        setup: 'In 2025, five AI design tools generated 50 user interfaces that were then tested for accessibility.',
        question: 'Which problems did the generated designs show?',
        a: 'Slow page loads',
        b: 'Broken payments',
        c: 'Contrast, target size',
        e: 'Spelling mistakes',
        mmr: 100,
        tags: ['Prototype to Production', 'Design Tool Faults'],
        explanation: 'Websites built from prompts mostly ship with accessibility failures. AI design tools and website builders produced contrast, target size and screen reader problems, and most ChatGPT-built sites in a 2024 study had violations.'
    },
    {
        setup: 'In 2026, a controlled framework compared vibe coding groups led by human instructions with groups led by AI instructions.',
        question: 'About how many participants took part overall?',
        a: 'About 70',
        b: 'About 7,000',
        c: 'About 700',
        e: 'About 70,000',
        mmr: 100,
        tags: ['Builders & Skills', 'Participant Count'],
        explanation: 'Human-led instruction beats AI-led instruction in vibe coding, and hybrids did best when humans instructed and the AI evaluated. The finding comes from 20 experiments with 737 participants in 2026. The models are not named.'
    },
    {
        setup: 'Blind and low-vision programmers used AI code assistants in 2025 studies, including two weeks with GitHub Copilot.',
        question: 'Which gain did the assistants give these programmers?',
        a: 'Lower prices',
        b: 'Larger fonts',
        c: 'More speed',
        e: 'Louder audio',
        mmr: 100,
        tags: ['Builders & Skills', 'Speed Gains'],
        explanation: 'Blind and low-vision programmers gain speed and access from AI code assistants. They also meet new barriers: they struggle to convey intent and to interpret output, are flooded by suggestions, and are more exposed to hallucinations than sighted colleagues.'
    },
    {
        setup: 'A 2026 classroom study found that strong computational thinkers in grade eight leaned on an AI helper differently.',
        question: 'What purpose did those strong thinkers give the helper?',
        a: 'Copying answers',
        b: 'Skipping tests',
        c: 'Understanding code',
        e: 'Avoiding plans',
        mmr: 100,
        tags: ['Builders & Skills', 'Understanding First'],
        explanation: 'Planning before prompting marks the students who succeed with an AI coding assistant. High computational-thinking students used the assistant to understand code, while struggling students used it reactively for answers. The evidence comes from small student studies of 2023 to 2026.'
    },
    {
        setup: 'In 2026, ViBench had nine models keep extending web apps that each model had generated earlier.',
        question: 'How many of the nine models got worse?',
        a: 'One of nine',
        b: 'None of them',
        c: 'Seven of nine',
        e: 'Two of nine',
        mmr: 100,
        tags: ['Whole-App Generation', 'Degraded Models'],
        explanation: 'Errors compound when a model extends code it generated itself. Seven of nine models degraded in the Vibe-on-Vibe setting, and complete failure rates rose sharply. The models of 2026 included Claude Opus 4.6 and GPT-5.2.'
    },
    {
        setup: 'In 2026, coding agents asked to build full websites tended to generate the frontend only.',
        question: 'Which other tools showed the same pattern?',
        a: 'Spreadsheet tools',
        b: 'Compiler suites',
        c: 'App builders',
        e: 'Code linters',
        mmr: 100,
        tags: ['Whole-App Generation', 'Platforms Too'],
        explanation: 'Agents asked to build a website tend to generate the frontend only, and fancy visual effects mask missing data processing and storage. A 2026 benchmark with frontend, backend and database tests and six app builder platforms in 2026 both showed it.'
    },
    {
        setup: 'A model generated your mobile app, and it builds without a single error.',
        question: 'What must you still check next?',
        a: 'Build logs',
        b: 'App icon',
        c: 'Task completion',
        e: 'File size',
        mmr: 100,
        tags: ['Whole-App Generation', 'After the Build'],
        explanation: 'A successful build hides whether a generated mobile app works. OpenHarmony apps built in 95 to 100 percent of tasks while only 48 to 58 percent completed the task, and the best of 12 LLMs made 18.8 percent of 101 Android apps functionally correct.'
    },
    {
        setup: 'Vibe coders in 2025 practitioner accounts described the quality assurance step on their projects.',
        question: 'What usually happened to that step?',
        a: 'Done twice over',
        b: 'Fully automated',
        c: 'Often skipped',
        e: 'Done by experts',
        mmr: 100,
        tags: ['Checking Unread Code', 'Skipped Assurance'],
        explanation: 'Vibe coders mostly verify by running the app. Quality assurance is often skipped, outputs are kept unmodified, or checks go back to the AI. The evidence is a 2025 review of 101 practitioner sources, a 2025 Replit study and a 2025 hackathon.'
    },
    {
        setup: 'In 2025 and 2026, developers committed thousands of Cursor and GitHub Copilot chat sessions to public repositories.',
        question: 'About how many developers wrote those sessions?',
        a: 'About 9',
        b: 'About 90',
        c: 'About 900',
        e: 'About 90,000',
        mmr: 100,
        tags: ['Checking Unread Code', 'Developer Count'],
        explanation: 'Developers in real IDE chat sessions delegate diagnosis, comprehension and validation to the AI rather than check code and outputs themselves. The evidence is 11,579 Cursor and GitHub Copilot sessions from 899 developers, 2025 to 2026.'
    },
    {
        setup: 'In 2022, non-programmers judged candidate SQL programs by comparing their outputs on inputs they chose.',
        question: 'Which model wrote the candidate programs?',
        a: 'CodeBERT',
        b: 'AlphaCode',
        c: 'Codex',
        e: 'PolyCoder',
        mmr: 100,
        tags: ['Checking Unread Code', 'Candidate Source'],
        explanation: 'Checking behavior on concrete inputs lets people judge programs they cannot read. Non-programmers who chose between the outputs of candidate SQL programs from Codex matched expert annotators at 75 percent accuracy in a 2022 study.'
    },
    {
        setup: 'In 2026, researchers examined four web apps from three vibe coding systems for failures.',
        question: 'How many of the apps held a silent failure?',
        a: 'No app',
        b: 'One app',
        c: 'Every app',
        e: 'Two apps',
        mmr: 100,
        tags: ['Checking Unread Code', 'Four-App Study'],
        explanation: 'A generated web app can look right and still fail in behavior. In a 2026 study of four apps from three vibe coding systems, every app held a silent failure, with 23 failures in all.'
    },
    {
        setup: 'In 2024, a participant on a complex web task kept getting unhelpful replies from ChatGPT.',
        question: 'What did such participants often do?',
        a: 'Got there eventually',
        b: 'Finished faster',
        c: 'Gave up',
        e: 'Solved it quickly',
        mmr: 100,
        tags: ['Iteration & Repair', 'Likely Outcome'],
        explanation: 'Persistent unhelpful responses drive builders to give up. 17 of 26 participants abandoned ChatGPT in a complex web task, and unhelpful responses raised the likelihood of abandonment by a factor of 11. The evidence is one 2024 study.'
    },
    {
        setup: 'In 2024, novices fixed six buggy programs with either compiler messages or GPT-4 explanations.',
        question: 'In how many tasks were the GPT-4 explanations faster?',
        a: 'All six',
        b: 'Five tasks',
        c: 'One task',
        e: 'Three tasks',
        mmr: 100,
        tags: ['Iteration & Repair', 'Faster Tasks'],
        explanation: 'An LLM explanation of an error makes novices feel the error is clearer without making them fix it faster. GPT-4 explanations beat compiler messages in only 1 of 6 tasks in a 2024 study of 106 students.'
    },
    {
        setup: 'In 2024, CS1 students fixed bugs with error explanations, and one set beat GPT-4 for repair speed.',
        question: 'Who wrote the explanations that beat GPT-4?',
        a: 'The model itself',
        b: 'The compiler',
        c: 'Human experts',
        e: 'Fellow students',
        mmr: 100,
        tags: ['Iteration & Repair', 'Expert Authors'],
        explanation: 'Error help shaped like an expert explanation speeds novice repair where a stock LLM explanation does not. Handwritten expert explanations beat GPT-4 in 2024, and GPT-4o tuned to the expert style beat baseline GPT-4o in 2025.'
    },
    {
        setup: 'In a 2025 study, students built a frontend with an LLM and asked it to fix errors.',
        question: 'How much of the code could students write themselves?',
        a: 'All of it',
        b: 'Half of it',
        c: 'None of it',
        e: 'Most of it',
        mmr: 100,
        tags: ['Iteration & Repair', 'LLM-Only Rule'],
        explanation: 'Students who built a frontend through an LLM alone were more likely to end with runnable code when they asked it to fix errors. The students could use only LLM-written code. The evidence is one 2025 study.'
    },
    {
        setup: 'In 2025 and 2026, non-technical users built throw-away prototypes by vibe coding.',
        question: 'How polished could those prototypes be?',
        a: 'Barely working',
        b: 'Paper sketches',
        c: 'High fidelity',
        e: 'Text only',
        mmr: 100,
        tags: ['Prototype to Production', 'Prototype Fidelity'],
        explanation: 'Non-technical users can build high-fidelity throw-away prototypes by vibe coding, but deployment and long-term maintenance stay dependent on technical expertise. The evidence is a 2026 survey with interviews, a 2025 hackathon and a 2026 first-person account.'
    },
    {
        setup: 'An AI app builder gave a founder a polished multi-role app that works in the demo.',
        question: 'What must the founder check before launch?',
        a: 'Demo is enough',
        b: 'Logo design',
        c: 'Backend behavior',
        e: 'Page layout',
        mmr: 100,
        tags: ['Prototype to Production', 'Launch Check'],
        explanation: 'AI app builder platforms produce polished user interfaces over absent or broken backends, and none of six platforms scored above 60 percent on engineering quality in 2026. Concurrency handling scored as low as 6 percent.'
    },
    {
        setup: 'Product team members in 2025 described which part of a product they build by vibe coding.',
        question: 'Which part do they mostly vibe code?',
        a: 'Database layer',
        b: 'Billing system',
        c: 'Front end',
        e: 'Release pipeline',
        mmr: 100,
        tags: ['Prototype to Production', 'Front-End Work'],
        explanation: 'Product teams use vibe coding for early front-end prototypes and rarely for production. Integration with backends, APIs and deployment pipelines is the main bottleneck after the minimum viable product. The evidence is 22 interviews in 2025 and a 2026 survey.'
    },
    {
        setup: 'In 2025, twelve novices used Wix ADI, an AI full-site generator, starting with its onboarding tasks.',
        question: 'How did the novices do at onboarding?',
        a: 'Mostly failed',
        b: 'Never started',
        c: 'Mostly finished',
        e: 'Skipped it',
        mmr: 100,
        tags: ['Prototype to Production', 'Onboarding Tasks'],
        explanation: 'Novices in an AI full-site generator finish onboarding but fail more as the work moves to customization. Task completion fell to 67 and then 33 percent for twelve novices with Wix ADI in 2025.'
    },
];
exports.default = juniorQuestions;
