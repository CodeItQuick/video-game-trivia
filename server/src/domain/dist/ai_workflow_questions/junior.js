"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const aiWorkflowJuniorQuestions = [
    {
        setup: 'After a month with an AI coding assistant, a teammate says it makes them about a fifth faster.',
        question: 'How much weight does that self-estimate deserve?',
        a: 'Full weight',
        b: 'Strong weight',
        c: 'Little weight',
        e: 'Extra weight',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Self-Estimates'],
        explanation: 'In a randomized trial of early-2025 tools, experienced developers forecast that AI would make them 24% ' +
            'faster and afterwards felt 20% faster, yet the measurement showed them 19% slower. A systematic review also ' +
            'finds positive effects stronger in perceived findings than in objective ones. A self-estimate is a belief ' +
            'about speed, not a measurement of it.'
    },
    {
        setup: 'Students practice with an unrestricted chat assistant and score far higher on the exercise than a group without it.',
        question: 'What happened to their knowledge gain?',
        a: 'Much larger',
        b: 'Slightly larger',
        c: 'Essentially unchanged',
        e: 'Much smaller',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Performance'],
        explanation: 'A randomized trial with 275 introductory students found both AI groups scored far higher on the ' +
            'exercise, and neither gained more on the knowledge test or the code comprehension task than the control. A ' +
            'meta-analysis of learning outcomes finds no significant effect either. The assistant raised the score on the ' +
            'task without raising what the students knew afterwards.'
    },
    {
        setup: 'With an assistant, you finish twice as much of a coding task as you do without one.',
        question: 'What tends to drop at the same time?',
        a: 'Commit frequency',
        b: 'Typing speed',
        c: 'Code understanding',
        e: 'Tool satisfaction',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Code Ownership'],
        explanation: 'In an experiment with 69 participants, task completeness more than doubled with AI, while the ability ' +
            'to answer technical questions about the code they had just written fell by 12.5%. A second study found that ' +
            'developers who let the assistant steer finished quickly without meaningful comprehension. More output and ' +
            'less understanding arrived together.'
    },
    {
        setup: 'Students solve programming problems with a chatbot that sometimes gives deliberately wrong suggestions.',
        question: 'How does higher trust in it affect them?',
        a: 'Catch more errors',
        b: 'Little measurable effect',
        c: 'Accept more errors',
        e: 'Ask more questions',
        mmr: 100,
        tags: ['Workload & Reliance', 'Trust'],
        explanation: 'With 432 students and a mix of correct and planted wrong suggestions, higher trust went with weaker ' +
            'discrimination between the two, so more wrong suggestions were accepted. In another class, 92% of the ' +
            'students shown an incorrect AI answer got the question wrong, and most pasted the answer in unchanged. ' +
            'Trust is not a skill at using the tool.'
    },
    {
        setup: 'You join a team and add features to its legacy codebase, code that other people wrote, with an AI assistant.',
        question: 'What does the assistant reliably improve?',
        a: 'Code comprehension',
        b: 'Design judgment',
        c: 'Task speed',
        e: 'Domain knowledge',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Comprehension'],
        explanation: 'Students adding features to an unfamiliar legacy web application with Copilot finished 34.9% faster and ' +
            'reported not understanding why the suggestions worked. Graduate students in another unfamiliar codebase were ' +
            'also faster with Copilot and showed no improvement in comprehension. Finishing the ticket and learning the ' +
            'codebase are separate outcomes.'
    },
    {
        setup: 'Developers who use an assistant at work rate how satisfied they are with it on different kinds of task.',
        question: 'Where is satisfaction highest?',
        a: 'Novel design work',
        b: 'Complex debugging',
        c: 'Repetitive structured tasks',
        e: 'Architecture decisions',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Developer Experience'],
        explanation: 'A field study of professional developers using Copilot found them most satisfied on monotonous, ' +
            'repetitive and structured tasks. A systematic review of 39 studies lists the automation of trivial and ' +
            'repetitive work among the most commonly reported gains. The tools earn their reputation on the routine part ' +
            'of the job first.'
    },
    {
        setup: 'A team adopts generative AI coding tools and uses them every day for three weeks.',
        question: 'What happened to how useful they found the tools?',
        a: 'It fell sharply',
        b: 'It stayed flat',
        c: 'It went up',
        e: 'It fell slightly',
        mmr: 100,
        tags: ['Workload & Reliance', 'Adoption'],
        explanation: 'A randomized trial with a three-week diary study of 2024 tools found that sustained use raised how ' +
            'useful and enjoyable developers found the tools. Their view of how trustworthy the generated code was did ' +
            'not change. Getting used to a tool builds liking, not trust in its output.'
    },
    {
        setup: 'You ask four AI assistants to write Java methods taken from real open-source projects.',
        question: 'When does their accuracy fall most sharply?',
        a: 'Longer method names',
        b: 'Fewer code comments',
        c: 'Cross-class dependencies',
        e: 'Older Java versions',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Context'],
        explanation: 'Across Copilot, Tabnine, ChatGPT and Bard, effectiveness dropped dramatically when a method depended on ' +
            'code outside its own class. A study of Copilot on 2,033 LeetCode problems found correctness falling as ' +
            'difficulty rose. The less a task is contained in what the tool can see, the less it helps.'
    },
    {
        setup: 'Two developers learn a new library with the same AI assistant, and only one of them retains what they learned.',
        question: 'What best explains the difference?',
        a: 'Model choice',
        b: 'Prompt length',
        c: 'Cognitive engagement',
        e: 'Session length',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Usage Patterns'],
        explanation: 'Randomized experiments on learning a new library identified six ways of working with the assistant, and ' +
            'the three that kept the developer thinking preserved learning even with AI help. A tutor prompted to withhold ' +
            'answers largely removed the learning harm of a plain chat interface. How the tool is used decides what is ' +
            'learned.'
    },
    {
        setup: 'Three companies gave a random group of developers an AI code completion tool and compared them with a group that had none.',
        question: 'What was the pooled change in completed tasks?',
        a: 'About 5% more',
        b: 'About 80% more',
        c: 'About 26% more',
        e: 'About 10% fewer',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Field Trials'],
        explanation: 'Pooled across three field experiments with 4,867 developers using Copilot-era code completion, completed ' +
            'tasks rose by 26.08%, with a standard error of 10.3 points and results that varied between the companies. ' +
            'Single-task lab studies report larger numbers, and the field number is the one to quote.'
    },
    {
        setup: 'Professionals add a feature to an unfamiliar Java web application, some with AI assistants such as Copilot or Cursor.',
        question: 'How did AI change their median completion time?',
        a: 'About 30% slower',
        b: 'About the same',
        c: 'About 30% faster',
        e: 'About 90% faster',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Unfamiliar Code'],
        explanation: 'In a 2026 study of 151 participants, mostly professionals, AI assistance cut median completion time by 30.7% on a feature task in an unfamiliar Java web application, and habitual AI users gained more. The first phase was observational, not randomized, so it shows the direction and the rough size, not a precise effect.'
    },
    {
        setup: 'Scientists who program rate how much an AI assistant raises their productivity.',
        question: 'Which measure tracks their sense of being productive?',
        a: 'Measured time saved',
        b: 'Code review time',
        c: 'Accepted code volume',
        e: 'Test pass rate',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Self-Estimates'],
        explanation: 'Among 868 scientists who program, mostly with general-purpose chat tools in 2025, perceived productivity followed how much generated code they accepted. It was highest among inexperienced users and those who skipped tests, review and version control. A 2022 Copilot study also found that the acceptance rate drove perceived productivity. Feeling productive tracks what was accepted, not a measured gain.'
    },
    {
        setup: 'In 2023, software engineers explain why they started to use ChatGPT-era generative AI tools at work.',
        question: 'What drove their early adoption most?',
        a: 'Peer pressure',
        b: 'Management mandates',
        c: 'Workflow compatibility',
        e: 'Perceived usefulness',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Adoption'],
        explanation: 'A 2023 survey of 100 engineers, with 183 more to validate the model, found early adoption of generative AI driven mainly by compatibility with existing workflows, more than by perceived usefulness or social factors. The finding covers early adoption only.'
    },
    {
        setup: 'In one team, a developer uses AI tools every day while a teammate on the same work rarely does.',
        question: 'What explains the uneven use within the team?',
        a: 'Differences in salary',
        b: 'Differences in hardware',
        c: 'Responses to failures',
        e: 'Differences in language',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Adoption'],
        explanation: 'Paired interviews with 54 developers in 27 teams, one frequent and one infrequent user from each, found that uneven use followed how each developer saw the tool and responded to early failures. Pressure for quick gains without time to learn undermined adoption. The 2025 study is qualitative, and the tools are not named.'
    },
    {
        setup: 'In a 2023 survey, programmers say which development activities they most want an AI assistant to take over.',
        question: 'Which activity tops their delegation list?',
        a: 'Designing architecture',
        b: 'Gathering requirements',
        c: 'Writing tests',
        e: 'Debugging production',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Delegation'],
        explanation: 'A survey of 481 programmers on five activities, with 2023 assistants, found they most wanted to delegate writing tests and natural-language artifacts such as docstrings. They named trust, company policy and missing project context as reasons not to use an assistant. These are preferences, not measured gains.'
    },
    {
        setup: 'Researchers watch programmers use 2022 Copilot, and a later survey asks hundreds of developers about their assistant use.',
        question: 'What do developers mostly use the assistant for?',
        a: 'Brainstorming new designs',
        b: 'Exploring unfamiliar solutions',
        c: 'Speeding known work',
        e: 'Reviewing teammate code',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Usage Patterns'],
        explanation: 'A grounded theory of 20 programmers with 2022 Copilot found an acceleration mode and an exploration mode, and a 2023 survey of 410 developers found assistants used mostly to save keystrokes, finish faster and recall syntax. They were used much less to brainstorm a solution.'
    },
    {
        setup: 'Professional engineers log how they use 2023 ChatGPT during one week of their own work.',
        question: 'What do they ask ChatGPT for most often?',
        a: 'Ready-to-paste code',
        b: 'Generated test data',
        c: 'Guidance on approach',
        e: 'Commit message drafts',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Usage Patterns'],
        explanation: 'Observing 24 professionals over one week of their own work in 2023, researchers found ChatGPT used more often for guidance on how to solve a task or to learn a topic than to generate ready-to-use code. The study is small and short.'
    },
    {
        setup: 'Students code introductory C tasks with ChatGPT-4.5 and score higher than students who use web search.',
        question: 'What happened to their recall of the material?',
        a: 'Much higher',
        b: 'Essentially equal',
        c: 'Noticeably lower',
        e: 'Slightly higher',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Retention'],
        explanation: 'With 55 undergraduates in 2026, the ChatGPT-4.5 group scored 89% against 69% on the tasks, but recalled 41% against 53% of the material at once and 39% against 52% after 48 hours. They also claimed less of the submitted code as their own. A better finish is not evidence of learning.'
    },
    {
        setup: 'Beginners rate an assistant that gives full solutions as more helpful than a tutor that gives only hints.',
        question: 'Which one raised learning above having no AI?',
        a: 'Solution assistant',
        b: 'Hint tutor',
        c: 'Neither one',
        e: 'Both equally',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Tutoring Design'],
        explanation: 'In a three-arm randomized trial with 275 CS1 students, 2024 to 2025, learners rated unrestricted ChatGPT easier and more helpful than a scaffolded tutor that withholds solutions. Neither produced more learning than no AI, and only the hint tutor raised intrinsic motivation. The assistant that learners like most is not the one that teaches most.'
    },
    {
        setup: 'Students pair-program with either a human partner or an AI assistant, GPT-3.5 Turbo or Claude 3 Opus.',
        question: 'What did pairing with the AI give less of?',
        a: 'Code suggestions',
        b: 'Syntax help',
        c: 'Social presence',
        e: 'Answer speed',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Pair Programming'],
        explanation: 'Across 234 undergraduates over two years, with GPT-3.5 Turbo in 2023 and Claude 3 Opus in 2024, pairing with AI raised performance and motivation over working alone. It gave less sense of collaboration and social presence than a human partner. Students turned to the AI for syntax and to the human for ideas.'
    },
    {
        setup: 'Industrial developers record whom they turn to with questions during the workday after they adopt generative AI.',
        question: 'What do they still bring to colleagues?',
        a: 'Syntax questions',
        b: 'Error messages',
        c: 'Project context',
        e: 'API lookups',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Team Knowledge'],
        explanation: 'Experience sampling of 30 industrial developers and a survey of 131 more, 2025 to 2026, found developers turning to generative AI instead of teammates for low-level technical questions. They still sought colleagues for context, mentorship and social connection.'
    },
    {
        setup: 'Introductory programming students rate explanations of short code snippets, some written by GPT-3 and some by students.',
        question: 'How did they rate the GPT-3 explanations?',
        a: 'Harder, less accurate',
        b: 'Similar, equally accurate',
        c: 'Easier, more accurate',
        e: 'Easier, less accurate',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'In a course of about 1,000 students in 2023, GPT-3 explanations of introductory code snippets were rated easier to understand and more accurate than explanations written by students. Students did the rating, so the result does not show what a reader learned from them.'
    },
    {
        setup: 'Programmers solve tasks with 2022 Copilot, and many cannot understand or debug the snippets it generates.',
        question: 'What did most of them still prefer?',
        a: 'Coding unaided',
        b: 'Human pairing',
        c: 'Using Copilot',
        e: 'Web search',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Code Ownership'],
        explanation: 'In a within-subjects study with 24 participants and 2022 Copilot, programmers often could not understand, edit or debug the generated snippets, which hindered their task solving. Copilot did not improve completion time or success rate here, and most participants still preferred to use it.'
    },
    {
        setup: 'Interns and junior developers describe how they decide between AI help and doing a task by hand.',
        question: 'What decides their choice most?',
        a: 'Deadline pressure',
        b: 'Task complexity',
        c: 'Verifiable output',
        e: 'Team policy',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Junior Developers'],
        explanation: 'Interviews with 13 interns and junior developers in 2026 found that they chose between AI help and manual work by whether they could check the result, more than by deadline or task complexity. They felt more capable yet less in ownership of the result. The sample is small and the report is a preprint.'
    },
    {
        setup: 'In a 2025 study, developers pair with GitHub Copilot or with another developer on the same task.',
        question: 'How did they treat the suggestions from Copilot?',
        a: 'More scrutiny',
        b: 'Equal scrutiny',
        c: 'Less scrutiny',
        e: 'Rejected most',
        mmr: 100,
        tags: ['Workload & Reliance', 'Pair Programming'],
        explanation: 'Comparing developer pairs without AI with single developers using GitHub Copilot, a 2025 study found that suggestions from the AI were accepted with less scrutiny than suggestions from a human partner. Knowledge transfer happened about as often. One study on one task.'
    },
    {
        setup: 'Researchers who write code describe how they check the code that an AI assistant wrote for them.',
        question: 'What is the most common check they describe?',
        a: 'Writing tests',
        b: 'Requesting review',
        c: 'Running it',
        e: 'Proving correctness',
        mmr: 100,
        tags: ['Workload & Reliance', 'Verification'],
        explanation: 'In 527 free-text accounts from a 2025 survey of researchers who code, most checked AI-written code by simply running it. Automated tests and review by another person were rare, and less experienced programmers trusted the AI more than themselves. These are researchers, not professional software teams.'
    },
    {
        setup: 'Frequent AI users answer a survey about how their work changed, on the SPACE developer productivity framework.',
        question: 'What grew alongside their faster task completion?',
        a: 'Collaboration time',
        b: 'Meeting load',
        c: 'Review load',
        e: 'Documentation time',
        mmr: 100,
        tags: ['Workload & Reliance', 'Review Load'],
        explanation: 'A 2025 survey of 415 practitioners on the SPACE framework found frequent AI users reporting faster completion and more output, offset by a heavier code review load and persistent verification effort. A Microsoft study of more than 500 developers found little impact on collaboration. Self-report, tools not named.'
    },
    {
        setup: 'Students in a class see an incorrect answer from a GPT-based assistant to a programming question.',
        question: 'How many of them got that question wrong?',
        a: 'About a tenth',
        b: 'About a third',
        c: 'Over nine tenths',
        e: 'About one half',
        mmr: 100,
        tags: ['Workload & Reliance', 'Trust'],
        explanation: 'In a 2023 to 2024 class with a GPT-based assistant, 92% of the students shown an incorrect AI answer got the question wrong, and most pasted the answer in unchanged. With 432 students and a 2025 to 2026 chatbot, higher trust went with accepting more planted errors. Students, not professionals.'
    },
    {
        setup: 'Researchers survey developers at GitHub and Microsoft in 2025 about what makes them trust generative AI tools.',
        question: 'Which factor shaped their trust in the tools?',
        a: 'Brand reputation',
        b: 'Peer popularity',
        c: 'Output quality',
        e: 'Subscription price',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Adoption'],
        explanation: 'A 2025 survey of 238 developers at GitHub and Microsoft, analysed with structural equation modeling, found trust in generative AI following output quality, functional value and goal maintenance. Trust and cognitive style then predicted adoption intention and reported use. The tools are not named, and the data are self-report.'
    },
    {
        setup: 'A company rolls out GitHub Copilot. Engineers report more motivation and work fewer hours.',
        question: 'What happened to monthly pull requests and lines of code?',
        a: 'About 50% higher',
        b: 'About 25% higher',
        c: 'About the same',
        e: 'Roughly double',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'A 2026 field study of one enterprise GitHub Copilot rollout, with surveys, usage data and engineering metrics, found engineers reporting more motivation and perceived skill and working fewer hours. Monthly pull requests and lines of code did not rise significantly. The authors call it an efficiency-throughput gap. One company.'
    },
    {
        setup: 'IBM surveys 669 developers who use watsonx Code Assistant, an enterprise LLM code assistant, in 2024.',
        question: 'What did the surveys find about productivity?',
        a: 'Uniform large gain',
        b: 'Uniform net loss',
        c: 'Uneven net gain',
        e: 'Uneven net loss',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Self-Estimates'],
        explanation: 'Surveys of two cohorts of 669 IBM developers and 15 usability sessions with watsonx Code Assistant in 2024 found developers often reporting a net productivity increase, but not every user experienced the benefit. The gain is perceived, not measured.'
    },
    {
        setup: 'In early 2026, tens of thousands of Microsoft engineers get access to Claude Code and GitHub Copilot CLI.',
        question: 'How did first use of the agents mainly spread?',
        a: 'Management mandates',
        b: 'Formal training',
        c: 'Social networks',
        e: 'Email campaigns',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Adoption'],
        explanation: 'A preprint on a four-month rollout of command-line coding agents in early 2026, Claude Code and GitHub Copilot CLI, found first use spreading mainly through social networks. Retention followed coding activity more than demographics, and adopters merged about 24% more pull requests, an output proxy.'
    },
    {
        setup: 'Professionals who used ChatGPT-era LLM tools in 2023 describe which parts of their work they used them for.',
        question: 'Where did they use the LLMs heavily?',
        a: 'Requirements and planning',
        b: 'Collaboration and meetings',
        c: 'Implementation and debugging',
        e: 'Requirements and collaboration',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Usage Patterns'],
        explanation: 'Sixteen interviews with professionals who used LLM tools in early to mid 2023 found heavy use for implementation and debugging and little use for requirements gathering and collaborative work. They often discarded the generated code. Self-report from ChatGPT-era tools.'
    },
    {
        setup: 'Researchers study 2,547 developer conversations with ChatGPT that were shared on GitHub between 2023 and 2024.',
        question: 'How long were most of these conversations?',
        a: 'Over ten turns',
        b: 'Around twenty turns',
        c: 'Under four turns',
        e: 'Over fifty turns',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Usage Patterns'],
        explanation: 'An analysis of 2,547 shared ChatGPT conversation links, May 2023 to June 2024, found them short and task-focused, mostly one to three turns, and serving implementation and maintenance far more than other activities. It covers only conversations that developers chose to share.'
    },
    {
        setup: 'In a 2025 survey, 72 practitioners who use generative AI rate how reliable it is for different tasks.',
        question: 'Which use did they rate most reliable?',
        a: 'Complex code generation',
        b: 'Production debugging',
        c: 'Documentation work',
        e: 'Architecture design',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Task Types'],
        explanation: 'A 2025 survey of 72 practitioners, a preprint with tools not named, found documentation rated the most reliable use of generative AI, and complex code generation and debugging the hardest. The more proficient practitioners also used it for debugging and code review. Self-report.'
    },
    {
        setup: 'Two groups of students solve programming tasks in 2023, one with ChatGPT and one with Stack Overflow.',
        question: 'Which task type went better with Stack Overflow?',
        a: 'Algorithmic tasks',
        b: 'Library tasks',
        c: 'Bug-fix tasks',
        e: 'Library and algorithmic',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Task Types'],
        explanation: 'An exploratory 2023 user study, a preprint, found ChatGPT giving better code on algorithmic and library tasks and faster only on algorithmic ones, while Stack Overflow did better on debugging. The groups were small and not randomized. The task decides the benefit.'
    },
    {
        setup: 'Students in a 2025 programming course teach a ChatGPT agent as if it were their tutee.',
        question: 'Which outcome showed no gain?',
        a: 'Programming knowledge',
        b: 'Code readability',
        c: 'Error correction',
        e: 'Knowledge and readability',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Tutoring Design'],
        explanation: 'A 2025 quasi-experiment with ChatGPT as a teachable agent found students gaining more programming knowledge and writing more readable code, but their error-correction skill did not improve. The authors link that to ChatGPT writing correct code. Learners, not professionals.'
    },
    {
        setup: 'Over seven weeks in 2025, programming students get ChatGPT support or none, and the researchers compare outcomes.',
        question: 'What did ChatGPT support leave unchanged?',
        a: 'Student motivation',
        b: 'Student engagement',
        c: 'Knowledge of programming',
        e: 'Motivation and engagement',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Course Outcomes'],
        explanation: 'A randomized 2025 study with 83 sophomores in three arms found ChatGPT support raising motivation and engagement over seven weeks but making no difference to programming knowledge. Adding self-regulated learning strategies also raised self-efficacy. Learners, not professionals.'
    },
    {
        setup: 'Novices in 2024 solve programming problems, some with ChatGPT running GPT-4o and some without it.',
        question: 'Which group gained more on the post-test?',
        a: 'Students with ChatGPT',
        b: 'Both groups equally',
        c: 'Students without ChatGPT',
        e: 'Neither group',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Performance'],
        explanation: 'A randomized study with 30 sophomores in July 2024, ChatGPT defaulting to GPT-4o, found the ChatGPT group finishing more problems and writing more advanced code, while the group without it gained significantly more on the post-test. Small, one rural university.'
    },
    {
        setup: 'A first-year object-oriented programming course lets some students use ChatGPT on practical assignments in 2023 to 2024.',
        question: 'Did ChatGPT on assignments shift exam results?',
        a: 'Raised them sharply',
        b: 'Lowered them sharply',
        c: 'Barely moved them',
        e: 'Doubled them',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Course Outcomes'],
        explanation: 'A controlled experiment with 182 students and 2023 to 2024 ChatGPT found its use on practical assignments making no significant difference to assignment grades or midterm results. One course. Access alone did not raise learning.'
    },
    {
        setup: 'Students in a 2026 C and C++ course receive compiler error messages that ChatGPT enhanced with explanations.',
        question: 'What improved over seven weeks?',
        a: 'Compile times',
        b: 'Code length',
        c: 'Error understanding',
        e: 'Test coverage',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Feedback'],
        explanation: 'A 2026 controlled experiment in an undergraduate C and C++ course found ChatGPT-enhanced error feedback improving students\' understanding of compiler error messages and the precision of their fixes over seven weeks. Learners, not professionals.'
    },
    {
        setup: 'A 2022 web development e-book adds code explanations generated by GPT-3, and students rate them.',
        question: 'How did most students rate the explanations?',
        a: 'Mostly unhelpful',
        b: 'Mostly misleading',
        c: 'Mostly helpful',
        e: 'Mostly ignored',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'In one 2022 web development course, most students rated the GPT-3 code explanations in the e-book helpful, and their use varied with code complexity, snippet length and explanation type. Perceived help, not measured comprehension.'
    },
    {
        setup: 'Programmers in a 2022 within-subjects study solve tasks both with and without Copilot.',
        question: 'How did Copilot change their completion time?',
        a: 'Cut it sharply',
        b: 'Halved it',
        c: 'Left it unimproved',
        e: 'Cut it moderately',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Comprehension'],
        explanation: 'A within-subjects study with 24 participants and 2022 Copilot found that Copilot did not improve completion time or success rate. Programmers often could not understand, edit or debug its snippets, and most still preferred to use it. Small, and an early generation.'
    },
    {
        setup: 'Upper-division students work on a legacy code base with 2025 GitHub Copilot for ten days.',
        question: 'What was their main reason to trust it less?',
        a: 'Slow responses',
        b: 'Licence costs',
        c: 'Incorrect suggestions',
        e: 'Privacy worries',
        mmr: 100,
        tags: ['Workload & Reliance', 'Trust'],
        explanation: '71 upper-division students surveyed after one hour and after ten days with 2025 GitHub Copilot trusted it more over time, and incorrect suggestions were their main reason for trusting it less.'
    },
    {
        setup: 'A 2026 quasi-experiment compares how undergraduates with and without LLM assistants work through programming tasks.',
        question: 'How did students with AI help enter a task?',
        a: 'Through documentation',
        b: 'Through templates',
        c: 'Through AI',
        e: 'Through experimentation',
        mmr: 100,
        tags: ['Workload & Reliance', 'Offloading'],
        explanation: 'A 2026 survey of 157 undergraduates and a quasi-experiment with 20 of them found students with AI help entering tasks through the AI, copying its output across and debugging through the AI. Students without it relied on documentation, templates and trial and error. Students, not professionals.'
    },
    {
        setup: 'Researchers who code describe in a 2025 survey how they check AI-written code and how far they trust it.',
        question: 'How did experience relate to trusting the AI?',
        a: 'Experts trusted more',
        b: 'Trust stayed equal',
        c: 'Novices trusted more',
        e: 'Nobody trusted it',
        mmr: 100,
        tags: ['Workload & Reliance', 'Verification'],
        explanation: '527 free-text accounts from a 2025 survey of researchers who code found that most simply run AI-written code, with automated tests and peer review rare, and less experienced programmers trusting the AI more than themselves. Not professional software teams.'
    },
];
exports.default = aiWorkflowJuniorQuestions;
