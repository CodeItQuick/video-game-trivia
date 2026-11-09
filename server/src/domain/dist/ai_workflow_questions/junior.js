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
    }
];
exports.default = aiWorkflowJuniorQuestions;
