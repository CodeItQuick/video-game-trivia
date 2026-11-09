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
    {
        setup: 'A study of over 100,000 developers follows AI tool use from commits through to software releases.',
        question: 'How did the gain change along that chain?',
        a: 'Grew sharply',
        b: 'Held constant',
        c: 'Shrank sharply',
        e: 'Grew slightly',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'A matched event study of over 100,000 developers with usage telemetry, across AI coding tool generations to 2026, found a 180% rise in commits becoming 50% more projects and 30% more releases. The authors read human review as the binding constraint.'
    },
    {
        setup: 'A 2025 meta-analysis pools 27 effect sizes on how AI coding assistance changes developer productivity.',
        question: 'Where was the productivity effect larger?',
        a: 'Enterprise settings',
        b: 'Open-source settings',
        c: 'Controlled experiments',
        e: 'Production deployments',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'A meta-analysis of 23 studies, 2019 to 2025 and from Codex to 2025 assistants, found a moderate effect, g = 0.33, with wide heterogeneity. It was larger in controlled experiments and smaller in open-source and enterprise settings.'
    },
    {
        setup: 'A study of 30 million GitHub commits through 2024 estimates how much new US Python code AI writes.',
        question: 'About what share of new functions did AI write?',
        a: 'About 3%',
        b: 'About 75%',
        c: 'About 29%',
        e: 'About 95%',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'A study of 30 million commits by 160,097 developers through 2024, with AI code detected by a classifier, found AI writing about 29% of new US Python functions. Quarterly output rose only about 3.6%, far below trial gains.'
    },
    {
        setup: 'Programmers solve Python tasks with Copilot autocomplete, a GPT-3 chat tool, or a browser alone.',
        question: 'How did their ways of using each assistant compare?',
        a: 'Identical patterns',
        b: 'Converging patterns',
        c: 'Distinct patterns',
        e: 'Alternating patterns',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Interaction Modes'],
        explanation: '24 programmers with 2022 to 2023 Copilot autocomplete and a GPT-3 chat interface were more productive with either assistant than with a web browser alone, and each assistant produced its own usage pattern. One small study.'
    },
    {
        setup: 'A 2025 experiment runs AI models on thousands of coding tasks in mainstream and niche languages and frameworks.',
        question: 'Where did AI coding help fail more often?',
        a: 'Mainstream languages',
        b: 'Neither kind',
        c: 'Niche languages',
        e: 'Both equally',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Languages'],
        explanation: 'Thousands of algorithmic tasks and hundreds of framework-selection tasks with 2025 models found AI coding help succeeding far more often in mainstream languages and frameworks than in niche ones. A model experiment. A 2024 Copilot field evaluation also saw C and C++ work lag.'
    },
    {
        setup: 'Experienced open-source developers fix issues in projects they know well, with and without early-2025 AI tools.',
        question: 'Were they faster or slower with AI?',
        a: 'Faster overall',
        b: 'Equally fast',
        c: 'Slower overall',
        e: 'Twice as fast',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Context'],
        explanation: 'A randomized trial with 16 experienced developers and 246 tasks, Cursor with Claude 3.5 and 3.7 Sonnet, February to June 2025, found them 19% slower with AI on mature projects they knew well. Greenfield trials point the other way.'
    },
    {
        setup: 'Researchers judge 686 developer conversations with ChatGPT, shared in GitHub issues, for how much they helped.',
        question: 'Which issues did ChatGPT help with least?',
        a: 'Simple scoped issues',
        b: 'Library recommendation requests',
        c: 'Complex project-specific issues',
        e: 'Code generation requests',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Task Types'],
        explanation: '686 shared conversations, 2023 to 2024 ChatGPT, found it most helpful for code generation and library recommendations on simple, well-scoped issues, and less helpful on complex issues that need project-specific understanding. Observational.'
    },
    {
        setup: 'Two programming classes use a generative AI chatbot, one inside a structured teaching design and one openly.',
        question: 'Which class learned programming better?',
        a: 'The open-use class',
        b: 'Both equally',
        c: 'The structured class',
        e: 'Neither class',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Course Design'],
        explanation: '111 seventh-graders with mind maps and a chatbot against a plain chatbot, 2025, and 124 undergraduates over seven weeks with a structured framework, 2026, both learned more with the structured design. Hedges g was 0.80 on higher-order thinking. Models not named.'
    },
    {
        setup: 'Struggling novices finish programming lab sessions with help from 2023 generative AI tools.',
        question: 'How did they judge their own competence?',
        a: 'Accurate',
        b: 'Too low',
        c: 'Too high',
        e: 'Very low',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Self-Estimates'],
        explanation: '21 observed lab sessions with novices and 2023 generative AI tools, and three studies in coding classes with 2023 to 2024 LLMs, found the perceived learning benefit exceeding the measured one, and struggling novices finishing with an illusion of competence.'
    },
    {
        setup: 'A 2024 Java course gives some students instructor feedback and others AI-generated feedback on the same rubric.',
        question: 'Which feedback did students rate more useful?',
        a: 'The AI\'s',
        b: 'Both equally',
        c: 'The instructor\'s',
        e: 'Neither one',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Feedback'],
        explanation: 'One randomized study in a Java course, 2024, LLM not named, found instructor feedback raising lab scores more than AI-generated feedback on the same rubric, and students rated it more useful. Gains held after control for initial knowledge.'
    },
    {
        setup: 'An introductory programming course compares presumed plagiarism before and during 2023, when ChatGPT 3.5 arrived.',
        question: 'Where did presumed plagiarism shift to?',
        a: 'Toward answer sites',
        b: 'Toward classmates',
        c: 'Toward ChatGPT',
        e: 'Toward tutors',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Course Outcomes'],
        explanation: 'One large course compared across semesters before and during 2023 found presumed plagiarism rising and moving from answer sites to ChatGPT, with final-exam losses staying proportional to the amount plagiarized. Plagiarism is inferred from markers.'
    },
    {
        setup: 'Students and professionals read unfamiliar code with an in-IDE GPT-3.5-turbo explanation plugin or with web search.',
        question: 'How did the benefit compare across the two groups?',
        a: 'Identical for both',
        b: 'Neither group benefited',
        c: 'Differed between them',
        e: 'Both groups lost',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: '32 participants with an in-IDE GPT-3.5-turbo plugin, 2023, did better on code-understanding tasks than with web search, and the benefit differed between students and professionals. Short tasks.'
    },
    {
        setup: 'With AI help in 2026, novices write code summaries while an eye tracker follows their gaze.',
        question: 'What did AI help do to summary length?',
        a: 'Grew shorter',
        b: 'Stayed the same',
        c: 'Grew longer',
        e: 'Fell by half',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Comprehension'],
        explanation: 'One eye-tracking study of novice programmers, 2026, model not named, found AI help changing where they looked in the code and lengthening their summaries without changing summary quality.'
    },
    {
        setup: 'Open-source projects adopt AI coding agents such as Cursor and Claude Code, and researchers compare matched controls.',
        question: 'What happened to newcomer retention?',
        a: 'A sharp decline',
        b: 'A total collapse',
        c: 'A stable level',
        e: 'A large rise',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Onboarding'],
        explanation: 'One difference-in-differences study of 603 adopting projects against matched controls, 2025 to 2026 agents such as Cursor and Claude Code, found no significant decline in newcomer inflow, onboarding or retention. Established projects only.'
    },
    {
        setup: 'A human peer joins a programmer and an AI assistant in 2026, and the pair shares the AI suggestions.',
        question: 'What happened to collaborative learning?',
        a: 'It fell',
        b: 'It held',
        c: 'It rose',
        e: 'It vanished',
        mmr: 100,
        tags: ['Workload & Reliance', 'Collaboration'],
        explanation: 'A within-subjects study with 20 participants, 2026, model not named, found adding a human peer to a human-AI pair cutting reliance on AI-generated code and raising collaborative learning and social presence, most when the AI was shared.'
    },
    {
        setup: 'Four companies track Copilot users against a control group on engineering-platform data in 2023 to 2024.',
        question: 'What happened to cycle time?',
        a: 'Rose about 8%',
        b: 'Fell about 60%',
        c: 'Fell about 8%',
        e: 'Rose about 30%',
        mmr: 100,
        tags: ['Workload & Reliance', 'Time Use'],
        explanation: 'Engineering-platform data from four companies with a control group, 2023 to 2024 Copilot, found the share of coding time down about 3%, ticket size down 16% and cycle time down 8%, with the benefit varying by company.'
    },
    {
        setup: 'Experienced generative AI users in Romania describe what happens in 2026 to the time the tools free up.',
        question: 'Besides rising expectations, what absorbs freed time?',
        a: 'Longer meetings',
        b: 'Extra rest',
        c: 'Verification overheads',
        e: 'Social media',
        mmr: 100,
        tags: ['Workload & Reliance', 'Time Use'],
        explanation: '21 interviews with experienced AI users and developers in Romania, 2026, tools not named, found freed time partly absorbed by rising expectations and by learning and verification overheads, leaving them faster but not freer. Qualitative.'
    },
    {
        setup: 'Novices program under time pressure in an AI-driven environment, and researchers track their trust in it.',
        question: 'Did their trust predict how much they followed it?',
        a: 'Strongly predicted it',
        b: 'Weakly predicted it',
        c: 'Did not predict',
        e: 'Inversely predicted it',
        mmr: 100,
        tags: ['Workload & Reliance', 'Trust'],
        explanation: 'A 2026 preprint with 27 novices at two sites found trust in the AI tool not predicting how much they followed it. Following it went with stronger performance, and stronger performance raised trust. Small.'
    },
    {
        setup: 'A bank asks 2,989 developers how useful their AI assistants are, then interviews some of them.',
        question: 'How much did the survey answers agree?',
        a: 'Near-unanimous praise',
        b: 'Near-unanimous doubt',
        c: 'Wide disagreement',
        e: 'Steady consensus',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: '2,989 survey responses and 11 interviews at one bank, 2025, assistants not named, found developers disagreeing on usefulness and naming long-term factors such as expertise and ownership in interviews. One measure cannot capture the effect.'
    },
    {
        setup: 'Open-source projects start using GitHub Copilot in 2022 to 2023, and researchers track project activity.',
        question: 'How did project-level code contributions change?',
        a: 'Fell about 6%',
        b: 'Rose about 60%',
        c: 'Rose about 6%',
        e: 'Fell about 30%',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'GitHub Copilot usage data joined to public project data, 2022 to 2023 Copilot, a 2024 preprint, found project-level code contributions up 5.9% while coordination time rose 8%. Peripheral developers gained less output than core developers.'
    },
    {
        setup: 'A 2025 practitioner survey asks how organizations judge their generative AI gains in software work.',
        question: 'How often do organizations measure gains objectively?',
        a: 'Very often',
        b: 'Fairly often',
        c: 'Very rarely',
        e: 'Each quarter',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Organizations'],
        explanation: 'A 2025 practitioner survey, a preprint with tools not named, found practitioners reporting cycle time, quality and productivity gains while objective measurement of productivity and quality stayed rare. Tool access was institutionalized more than training or governance.'
    },
    {
        setup: 'In a 2024 trial, 96 engineers do one workplace task with and without in-house AI tools.',
        question: 'Whose speed rose most with AI?',
        a: 'Light daily coders',
        b: 'Full-time managers',
        c: 'Heavy daily coders',
        e: 'Part-time planners',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Context'],
        explanation: 'A randomized trial with 96 Google engineers on one enterprise task, 2024 internal tools, found those who spent more hours a day on code-related work gaining more speed from AI. The overall gain was about 21%, with a wide interval.'
    },
    {
        setup: 'Developers report how much time AI saves them on boilerplate, documentation and multi-file work.',
        question: 'Where were reported savings largest?',
        a: 'Planning and requirements',
        b: 'Multi-file proprietary code',
        c: 'Documentation and boilerplate',
        e: 'Requirements and design',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Task Types'],
        explanation: 'Copilot on large proprietary code bases at one company, 2024, saved up to 50% on documentation and was weak on C and C++ across several files. A 2026 survey of 65 developers reported halving the time for boilerplate and documentation.'
    },
    {
        setup: 'Developers who work in teams explain in 2026 interviews where they hold AI back.',
        question: 'Which work do they mainly hand to AI?',
        a: 'Security-critical work',
        b: 'System-defining design',
        c: 'Low-accountability tasks',
        e: 'Architecture decisions',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Accountability'],
        explanation: '11 interviews with developers in teams, 2026, tools not named, found AI used mainly for low-complexity, low-accountability tasks and deliberately limited in security-critical or system-defining work, because the developers hold responsibility for correctness themselves.'
    },
    {
        setup: 'Developers learn a new Python library in late 2025, some with a chat assistant and some without.',
        question: 'How did the assisted group\'s speed compare?',
        a: 'Much faster',
        b: 'Much slower',
        c: 'Similar speed',
        e: 'Twice as fast',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Performance'],
        explanation: 'Randomized experiments on an asynchronous Python library with a late-2025 chat assistant found the assisted group scoring lower on conceptual understanding, code reading and debugging, with no significant average speed gain.'
    },
    {
        setup: 'Python course novices receive AI help with planning and reflection reminders added.',
        question: 'Besides task performance, which skills improved?',
        a: 'Typing and naming',
        b: 'Formatting and style',
        c: 'Planning and debugging',
        e: 'Attendance and punctuality',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Tutoring Design'],
        explanation: 'Two randomized trials, 2026, with 40 students using customized ChatGPT and 122 undergraduates with an AI agent prompting from activity logs, found process-oriented metacognitive prompts improving novices\' planning, debugging and task performance. Learners, not professionals.'
    },
    {
        setup: 'Introductory programming students report across a 2024 semester how and when they use AI.',
        question: 'How did confident students use AI?',
        a: 'More and earlier',
        b: 'Constantly throughout',
        c: 'Less or later',
        e: 'From the start',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Usage Patterns'],
        explanation: 'One repeated-measures study across a 2024 semester found novices with higher self-efficacy, lower fear of failure or higher prior grades using AI less or later and rating it less useful. Correlational.'
    },
    {
        setup: 'Novices in a 2025 Python course get help from a graded-hint AI tool or from teaching assistants.',
        question: 'Which group scored higher on coding?',
        a: 'The assistant group',
        b: 'Both equally',
        c: 'The hint-tool group',
        e: 'Neither group',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Tutoring Design'],
        explanation: 'One controlled study in a 2025 Python course, a purpose-built tool, model not named, found graded scaffolds from flowcharts to full solutions raising coding scores over teaching-assistant support, with comparable concept understanding and lower extraneous cognitive load.'
    },
    {
        setup: 'Learners solve Python graphing tasks with ChatGPT in 2024.',
        question: 'Besides AI literacy, what predicted their success?',
        a: 'Usage intention',
        b: 'Typing speed',
        c: 'Language knowledge',
        e: 'Session length',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Performance'],
        explanation: 'A 2024 quasi-experiment on Python graphing tasks with ChatGPT found success depending on AI literacy and knowledge of the programming language, not on intention to use. Learners, not professionals.'
    },
    {
        setup: 'Developers say in interviews that they now ask AI first and their colleagues less.',
        question: 'Which team habit do they report suffering?',
        a: 'Build hygiene',
        b: 'Code formatting',
        c: 'Team communication',
        e: 'Release tagging',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Team Learning'],
        explanation: 'Three interview studies, 2025 to 2026, with 11 to 30 professionals each and ChatGPT-era and Copilot-era assistants, found consulting AI instead of colleagues reported as weakening peer learning, mentoring and team communication. Perceptions, not measured outcomes.'
    },
    {
        setup: 'Developers read C and C++ files with comments written by an LLM guided by expert context.',
        question: 'How much did their comprehension improve?',
        a: 'Up to 80%',
        b: 'Up to 1%',
        c: 'Up to 13%',
        e: 'Up to 50%',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'One study on C and C++ files with a human-subject evaluation, 2025, a pipeline built on 2024 LLMs, found comments guided by expert context improving developer comprehension by up to 13%. The gain belongs to the guided pipeline.'
    },
    {
        setup: 'Juniors and seniors in 2026 interviews describe how generative AI changes the work juniors do.',
        question: 'Which learning source disappears for juniors?',
        a: 'Formal training',
        b: 'Code review',
        c: 'Productive struggle',
        e: 'Pair programming',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Onboarding'],
        explanation: '14 interviews with juniors and seniors in South Korea and a 13-junior interview study, 2026, describe generative AI absorbing entry-level tasks into senior-plus-AI workflows, removing the productive struggle juniors learned from. Perceptions only.'
    },
    {
        setup: 'Newcomers to two open-source projects use an LLM tool that answers project-specific questions.',
        question: 'What did newcomers write better with it?',
        a: 'Commit messages',
        b: 'Release notes',
        c: 'Resolution plans',
        e: 'Test cases',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Issue Resolution'],
        explanation: 'A 2025 case study on two open-source projects and an experiment with 10 developers found the author-built tool helping newcomers write better plans for resolving real issues. Small, model not named.'
    },
    {
        setup: 'Copilot arrives in open-source projects, and researchers track core developers around the launch.',
        question: 'How much new code did core developers write?',
        a: 'About 19% more',
        b: 'About 60% less',
        c: 'About 19% less',
        e: 'About the same',
        mmr: 100,
        tags: ['Workload & Reliance', 'Review Load'],
        explanation: 'One panel study of open-source projects around the Copilot launch, a 2025 preprint, found core developers reviewing 6.5% more code and their own original code output falling 19%.'
    },
    {
        setup: 'A 2025 study tests an AI agent that starts helping from editor activity without being asked.',
        question: 'How did its efficiency compare with prompt-only help?',
        a: 'Lower efficiency',
        b: 'Equal efficiency',
        c: 'Higher efficiency',
        e: 'Halved efficiency',
        mmr: 100,
        tags: ['Workload & Reliance', 'Proactive Agents'],
        explanation: 'A within-subjects study with 18 participants and an LLM design probe, 2025, found a proactive agent raising efficiency over prompt-only help but disrupting the workflow. Showing the agent\'s presence and context reduced the disruption.'
    },
    {
        setup: 'STEM students who trust generative AI describe in 2026 how they engage with their coursework.',
        question: 'What happened to routine users\' cognitive engagement?',
        a: 'It was higher',
        b: 'It was unchanged',
        c: 'It was lower',
        e: 'It doubled',
        mmr: 100,
        tags: ['Workload & Reliance', 'Trust'],
        explanation: 'A 2026 survey of 299 STEM students at five North American universities found routine, trusting use of generative AI going with lower cognitive engagement, and prior AI experience did not protect them. Cross-sectional.'
    },
    {
        setup: 'Two years of editor telemetry from 800 developers compares AI assistant users with non-users.',
        question: 'How much code did the AI users produce?',
        a: 'Substantially less',
        b: 'Similar amounts',
        c: 'Substantially more',
        e: 'Slightly less',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Workflow Change'],
        explanation: 'Two years of IDE telemetry from 800 developers, 2023 to 2025 in-IDE assistants, found AI users producing substantially more code and also deleting significantly more of it, while their self-reports showed little change.'
    },
    {
        setup: 'A company buys AI coding licences for every developer and changes nothing else about how teams work.',
        question: 'What decides the value developers get from them?',
        a: 'Licence count alone',
        b: 'Model version alone',
        c: 'Team-level adoption',
        e: 'Seat price alone',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Adoption'],
        explanation: 'A Microsoft study of more than 500 developers, 2025, found team-level adoption, organizational support and peer learning deciding the value developers got, and a 2026 survey of 412 professionals found governance maturity moderating the gain.'
    },
    {
        setup: 'Seven European software companies describe their first years of adopting generative AI tools.',
        question: 'Which kind of evidence did they struggle to produce?',
        a: 'Security audit reports',
        b: 'Licence cost figures',
        c: 'Positive impact measures',
        e: 'Uptime statistics',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'A multiple case study of seven European companies with 15 interviews and longitudinal observation, 2025, found the difficulty of measuring the positive impact of generative AI named as a key adoption challenge.'
    },
    {
        setup: 'Telemetry compares each Microsoft engineer\'s weeks of heavy Copilot use with that engineer\'s weeks without it.',
        question: 'What did the comparison hold equal?',
        a: 'Copilot use',
        b: 'Pull requests',
        c: 'Time coding',
        e: 'Review counts',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Telemetry'],
        explanation: '43 weeks of telemetry from 16,223 Microsoft engineers, 2025 to 2026 Copilot, found weeks of heavy use completing about 40% more pull requests than the same engineer\'s weeks without it at the same coding time. A vendor preprint.'
    },
    {
        setup: 'Engineers convert Java code into Python, some alone and some starting from rough AI output.',
        question: 'How did the rough AI output change their mistakes?',
        a: 'More mistakes',
        b: 'Same mistakes',
        c: 'Fewer mistakes',
        e: 'Copied mistakes',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Code Translation'],
        explanation: '32 software engineers with a 2021 code translation model, before chat assistants, made fewer errors with even imperfect AI translations than working alone. Several candidate translations changed the work more than better ones.'
    },
    {
        setup: 'Data scientists rate AI code recommendations on descriptive tasks and on predictive tasks.',
        question: 'Did the task type change how useful they were?',
        a: 'Not at all',
        b: 'Only slightly',
        c: 'Yes, significantly',
        e: 'Only for experts',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Data Science'],
        explanation: 'One mixed-methods study with data scientists, 2025, model not named, found the acceptance and usefulness of AI code recommendations differing significantly between descriptive and predictive tasks.'
    },
    {
        setup: 'Two trials measure AI speed-ups, one on a from-scratch HTTP server and one on a complex enterprise task.',
        question: 'Where was the speed-up smaller?',
        a: 'From-scratch HTTP server',
        b: 'Bounded greenfield task',
        c: 'Complex enterprise task',
        e: 'Small isolated script',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Productivity'],
        explanation: 'A cross-study comparison: 55.8% faster on a from-scratch HTTP server with 2022 Copilot, and about 21% with a wide interval on an enterprise task with 2024 Google internal tools. The designs differ in more than task type.'
    },
    {
        setup: '41 requirements engineers at a manufacturing company write requirements with and without generative AI.',
        question: 'What did AI raise mainly on simpler tasks?',
        a: 'Task time',
        b: 'Meeting count',
        c: 'Requirements quality',
        e: 'Error count',
        mmr: 100,
        tags: ['Task & Setting Fit', 'Requirements'],
        explanation: 'An online experiment with 41 requirements engineering professionals, 2026, not randomized, found generative AI cutting task time at every complexity level and raising requirements quality mainly on the simpler tasks.'
    },
    {
        setup: 'Early-career engineers using agentic coding assistants also join a structured mentorship programme.',
        question: 'How did their time to competency change?',
        a: 'It got longer',
        b: 'It stayed level',
        c: 'It got shorter',
        e: 'It roughly doubled',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Mentorship'],
        explanation: 'One 14-month quasi-experiment in a 200-engineer organization, 2025 to 2026, found structured mentorship cutting the time to competency, while adoption without mentorship lengthened it. Not randomized, and the effect sizes are preliminary.'
    },
    {
        setup: 'Some students in a programming course say that they use an AI chatbot many times a week.',
        question: 'What does survey data show about heavy users\' results?',
        a: 'Clearly better results',
        b: 'Slightly better results',
        c: 'Worse or unchanged',
        e: 'Better exam results',
        mmr: 100,
        tags: ['Learning & Skill Formation', 'Course Outcomes'],
        explanation: 'Surveys of 231 students, 2023 to 2024, and 855 students, 2025, found reported chatbot use linked negatively or not at all to course results. Cross-sectional, so weaker students may simply use more.'
    },
    {
        setup: 'Developers debug real Java bugs with code tours. Some descriptions they believe human-written and some AI-generated.',
        question: 'Which descriptions did they trust more?',
        a: 'Believed AI-generated',
        b: 'Both equally',
        c: 'Believed human-written',
        e: 'Neither kind',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'A 2026 think-aloud study with 26 developers and tours from open-weight LLMs, a preprint, found them trusting the descriptions they believed human-written more than the ones they believed AI-generated.'
    },
    {
        setup: 'Newcomers learn a 30,000-line legacy system from AI-generated explanations or from expert-curated material.',
        question: 'Which group scored higher on comprehension quizzes?',
        a: 'The AI-explanation group',
        b: 'Both scored equally',
        c: 'The expert-material group',
        e: 'Neither group passed',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Comprehension'],
        explanation: 'One industrial study on a 30,000-line legacy system, 2025 to 2026, found 83% against 57% on quizzes for expert-curated material. A review of 31 studies found AI code explanations often inaccurate or unclear.'
    },
    {
        setup: 'Developers study unfamiliar code with a chat assistant alone, or with LLM explanations linked to a visual code map.',
        question: 'Which setup helps them understand the code more?',
        a: 'Chat alone',
        b: 'Neither setup',
        c: 'Map-linked chat',
        e: 'Both equally',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'A 2026 within-subjects study with 16 participants and a 2025 study with 15 developers found LLM explanations paired with an interactive visual code map improving comprehension over a chat-only assistant. Author-built tools.'
    },
    {
        setup: 'A developer pastes a GitHub issue\'s code into ChatGPT and asks it to explain the code.',
        question: 'How helpful is that request type, against other requests?',
        a: 'More helpful',
        b: 'Equally helpful',
        c: 'Less helpful',
        e: 'Far more helpful',
        mmr: 100,
        tags: ['Comprehension & Onboarding', 'Issue Resolution'],
        explanation: '686 developer conversations with ChatGPT shared in GitHub issues, 2023 to 2024, found the conversations asking for code explanations among the least helpful for resolving the issue.'
    },
    {
        setup: 'A team of developers starts using AI coding assistants for most of their daily work.',
        question: 'Which activity shrinks as a share of their time?',
        a: 'Reviewing output',
        b: 'Verifying output',
        c: 'Writing code',
        e: 'Correcting output',
        mmr: 100,
        tags: ['Workload & Reliance', 'Verification'],
        explanation: 'A 2022 Copilot study found more time reviewing than writing, and a 2025 to 2026 cohort of 95 engineers reported a shift from writing code toward verifying and correcting AI output.'
    },
    {
        setup: 'In a 2026 study, 60 participants work through a series of tasks with one fixed AI model.',
        question: 'What happened to the time each task took?',
        a: 'It grew',
        b: 'It held steady',
        c: 'It shrank',
        e: 'It doubled',
        mmr: 100,
        tags: ['Workload & Reliance', 'Verification'],
        explanation: 'One controlled study of 60 participants with a single fixed model found AI assistance cutting task time by 22% while a verification load built up and raised stress and fatigue across tasks.'
    },
    {
        setup: 'A 2025 survey of 442 developers links generative AI adoption to rising burnout.',
        question: 'Through what did adoption raise burnout?',
        a: 'Fewer job demands',
        b: 'Lower pay',
        c: 'Added job demands',
        e: 'Longer commutes',
        mmr: 100,
        tags: ['Workload & Reliance', 'Burnout'],
        explanation: 'A survey of 442 developers with structural equation modeling, 2025, found generative AI adoption raising burnout through added job demands, with job resources and organizational support buffering the effect. Cross-sectional.'
    },
    {
        setup: '294 students say that AI code needs no further checking once it runs.',
        question: 'What else did those students do less?',
        a: 'Use AI daily',
        b: 'Ask AI questions',
        c: 'Practice without AI',
        e: 'Submit assignments',
        mmr: 100,
        tags: ['Workload & Reliance', 'Verification'],
        explanation: '294 computer-science students at one university, 2026, who believed further checking of AI code unnecessary checked line by line less and practised less without AI. Cross-sectional and self-reported.'
    },
];
exports.default = aiWorkflowJuniorQuestions;
