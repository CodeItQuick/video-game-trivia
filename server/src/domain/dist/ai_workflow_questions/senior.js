"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const aiWorkflowSeniorQuestions = [
    {
        setup: 'A meta-analysis pools 27 effect sizes on AI coding assistants and developer productivity. A meta-analysis combines many studies into one estimate.',
        question: 'What size of productivity effect did it find?',
        a: 'Very large',
        b: 'Negligible overall',
        c: 'Moderate, varying widely',
        e: 'Small, very consistent',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Meta-Analysis'],
        explanation: 'Across 23 studies from 2019 to 2025, the pooled effect was moderate, g = 0.33, with substantial ' +
            'heterogeneity: larger in controlled experiments, smaller in open-source and enterprise settings. A separate ' +
            'review counted 187 different productivity markers across the literature. There is an effect, and it depends ' +
            'heavily on where it is measured.'
    },
    {
        setup: 'Hundreds of open-source projects adopt an AI coding agent, and researchers compare them with matched projects that did not.',
        question: 'What happened to newcomer participation?',
        a: 'Fell sharply',
        b: 'Fell slightly',
        c: 'Held steady',
        e: 'Rose sharply',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Open Source'],
        explanation: 'A difference-in-differences study of 603 projects that adopted agents such as Cursor and Claude Code found ' +
            'no evidence of crowding out. Newcomer inflow did not decline significantly, and onboarding and retention were ' +
            'unchanged. The fear that agents absorb the starter tasks and drive beginners away did not show up in the data.'
    },
    {
        setup: 'A classifier estimates that AI writes about 29% of the new Python functions that US developers commit to GitHub.',
        question: 'How much did quarterly output rise?',
        a: 'About 29%',
        b: 'About 15%',
        c: 'About 4%',
        e: 'About 50%',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Population Studies'],
        explanation: 'Across more than 30 million commits by 160,097 developers, the estimated rise in quarterly output was 3.6%. ' +
            'The share of code an AI writes is not the size of the productivity gain. Most of a developer\'s time is not ' +
            'spent typing code, so generating it touches a small part of the job.'
    },
    {
        setup: 'Before a randomized trial of early-2025 AI tools, economists and machine learning experts forecast its result.',
        question: 'How did their forecasts compare with the measurement?',
        a: 'Close to right',
        b: 'Too pessimistic',
        c: 'Wrong in direction',
        e: 'Slightly optimistic',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Forecasting'],
        explanation: 'Economists predicted 39% shorter completion times and machine learning experts 38% shorter. The trial ' +
            'measured 19% longer. The developers themselves also believed they had been sped up. Expertise in AI or in ' +
            'economics did not substitute for measuring.'
    },
    {
        setup: 'A meta-analysis also pools studies of what AI coding assistance does to learning, measured by exam performance.',
        question: 'What effect on learning did it find?',
        a: 'Large positive',
        b: 'Large negative',
        c: 'Statistically null',
        e: 'Moderate positive',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Meta-Analysis'],
        explanation: 'The learning effect was g = 0.14 with a confidence interval running from -0.18 to 0.47, so it was not ' +
            'significant, while the productivity effect in the same analysis was. A randomized trial with 275 students ' +
            'showed the same split: higher exercise scores and no greater knowledge gain.'
    },
    {
        setup: 'High-school students practice mathematics with GPT-4, either through plain chat or through a tutor prompted to withhold answers.',
        question: 'Which group was hurt once access ended?',
        a: 'Both groups equally',
        b: 'Tutor group only',
        c: 'Plain chat group',
        e: 'Neither group',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Usage Patterns'],
        explanation: 'With access, grades rose 48% for the plain interface and 127% for the tutor. Once access was removed, the ' +
            'plain-chat group scored 17% lower than students who never had it, and the tutor safeguards largely removed ' +
            'that harm. The domain is mathematics, not code, and the lesson about design carries: an assistant that hands ' +
            'out answers becomes a crutch.'
    },
    {
        setup: 'A study sorts developers who used AI on two realistic change tasks by how they relied on it.',
        question: 'Which reliance pattern finished fast without comprehension?',
        a: 'Verifying each step',
        b: 'Seeking explanations',
        c: 'Following the assistant',
        e: 'Avoiding the assistant',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Reliance'],
        explanation: 'Three patterns emerged. Self-sufficient developers understood the code deeply, developers who gated on ' +
            'understanding kept the concepts and let AI execute, and AI-steered developers finished quickly without ' +
            'meaningful comprehension. Averaging AI users against non-users hid these differences, which is how a short-term ' +
            'gain can mask a growing comprehension debt.'
    },
    {
        setup: 'You measure how often an AI assistant solves LeetCode problems, a site of graded coding interview problems, grouped by difficulty.',
        question: 'How does correctness change from easy to hard?',
        a: 'Stays roughly flat',
        b: 'Rises slightly',
        c: 'Falls by half',
        e: 'Falls slightly',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Difficulty'],
        explanation: 'Across 2,033 LeetCode problems, Copilot suggestions passed at 89.3% on easy problems, 72.1% on medium and ' +
            '43.4% on hard. Real Java methods tell the same story: accuracy collapses once a method depends on code outside ' +
            'its class. The harder or less contained the task, the less the tool delivers.'
    },
    {
        setup: 'An early study of an AI pair programmer tracks where developer time goes once a team adopts it.',
        question: 'Which activity takes more of their time than writing?',
        a: 'Searching documentation',
        b: 'Attending meetings',
        c: 'Reviewing suggestions',
        e: 'Running builds',
        mmr: 300,
        tags: ['Workload & Reliance', 'Workflow Change'],
        explanation: 'The 2022 Copilot study found developers spending more time reviewing code than writing it, and predicted ' +
            'that roles would shift toward assessing suggestions. A longitudinal survey in 2025 and 2026 found exactly that ' +
            'shift from creation to verification.'
    },
    {
        setup: 'One trial finds experienced developers slower with AI on mature open-source projects, while other trials report large speed-ups.',
        question: 'Which setting feature best separates the two results?',
        a: 'Tool vendor',
        b: 'Programming language',
        c: 'Deep codebase familiarity',
        e: 'Time of year',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Experienced Developers'],
        explanation: 'The slowdown came from developers with about five years on large, high-standard projects. The large ' +
            'speed-ups came from bounded, greenfield tasks with no prior familiarity to draw on. When the developer already ' +
            'knows the code well, the assistant has less to add and more to check.'
    }
];
exports.default = aiWorkflowSeniorQuestions;
