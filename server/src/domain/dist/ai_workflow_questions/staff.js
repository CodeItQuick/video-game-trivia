"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const aiWorkflowStaffQuestions = [
    {
        setup: 'Your board asks for one productivity number for AI coding tools, and the vendor quotes its controlled experiment.',
        question: 'How will the gain likely compare inside your enterprise?',
        a: 'Larger',
        b: 'Equal',
        c: 'Smaller',
        e: 'Negative',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'A meta-analysis of 23 studies found gains larger in controlled experiments and smaller in open-source and ' +
            'enterprise settings, with substantial heterogeneity. A lab number describes a bounded task under ideal ' +
            'conditions. Expect less in production, and measure your own.'
    },
    {
        setup: 'You must decide whether to renew AI coding licenses, and the only evidence is a developer survey on time saved.',
        question: 'What should you add before deciding?',
        a: 'Larger survey',
        b: 'Vendor case studies',
        c: 'Measured task times',
        e: 'Expert forecasts',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Self-Estimates'],
        explanation: 'In the one trial that measured both, developers believed they were 20% faster and were measured 19% ' +
            'slower, and expert forecasts were wrong in the same direction. Reviews find positive effects stronger in ' +
            'perceived findings than in objective ones. A larger survey only measures the same belief more precisely.'
    },
    {
        setup: 'A dashboard shows that 30% of your committed code is now AI-generated.',
        question: 'What does that share tell you about productivity?',
        a: 'Strong gain evidence',
        b: 'Proportional output gain',
        c: 'Weak gain evidence',
        e: 'Proven quality loss',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Population Studies'],
        explanation: 'At population scale, AI writing about 29% of new Python functions went with a 3.6% rise in quarterly ' +
            'output. Developers spend a small part of their time writing code, so a large share of generated code moves ' +
            'the whole job far less than the share suggests.'
    },
    {
        setup: 'Your developers report in a survey that AI changed little about how they edit and reuse code.',
        question: 'What does long-run editor telemetry suggest instead?',
        a: 'Nothing changed',
        b: 'Less code written',
        c: 'More code deleted',
        e: 'Less code deleted',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Workflow Change'],
        explanation: 'Two years of telemetry from 800 developers showed AI users writing substantially more code and deleting ' +
            'significantly more, while a survey of the same population perceived minimal change beyond productivity. ' +
            'Self-report misses churn that the tools record.'
    },
    {
        setup: 'A safety-critical team wants juniors to learn a new framework faster by pairing them with an AI assistant from day one.',
        question: 'What does the evidence predict for their skills?',
        a: 'Faster mastery',
        b: 'Same mastery, sooner',
        c: 'Weaker debugging skills',
        e: 'Stronger reading skills',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Skill Formation'],
        explanation: 'Randomized experiments on learning a new library found that AI use impaired conceptual understanding, code ' +
            'reading and debugging, with no significant average speed gain. The authors single out safety-critical domains, ' +
            'where the people supervising AI output need exactly those skills. Productivity with AI is not a route to ' +
            'competence without it.'
    },
    {
        setup: 'Maintainers of a large open-source project fear that adopting a coding agent will drive away new contributors.',
        question: 'What do causal studies of adopting projects show?',
        a: 'Newcomers leave',
        b: 'Retention collapses',
        c: 'Newcomers stay',
        e: 'Newcomers double',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Open Source'],
        explanation: 'Comparing 603 adopting projects with matched controls, newcomer inflow showed no significant decline, ' +
            'and onboarding and retention were unchanged. The concern is reasonable, and the data from established ' +
            'open-source projects does not support it.'
    },
    {
        setup: 'You are choosing how to evaluate a new AI coding interface across your engineering teams.',
        question: 'Which measure belongs beside task time?',
        a: 'Lines generated',
        b: 'Suggestion count',
        c: 'Verification load',
        e: 'License cost',
        mmr: 400,
        tags: ['Workload & Reliance', 'Verification'],
        explanation: 'A controlled study found AI cutting task time by 22% while stress and fatigue rose across tasks, partly ' +
            'explained by verification load: failures, churn, pauses and switches. Its authors recommend reporting ' +
            'verification load beside outcomes. Time saved writing can be spent again checking.'
    },
    {
        setup: 'Telemetry from over 100,000 developers shows commits up 180% after AI tools arrived. Your board wants a release forecast.',
        question: 'How much did releases rise in that study?',
        a: 'About 180%',
        b: 'About 120%',
        c: 'About 30%',
        e: 'About 5%',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Delivery'],
        explanation: 'In a matched event study of over 100,000 developers, a 180% rise in commits became 50% more projects and ' +
            '30% more releases. The gain shrinks along the production chain, consistent with human review being the ' +
            'binding constraint. Forecast delivery from delivery data, not from activity at the keyboard.'
    },
    {
        setup: 'You plan to replace the onboarding walkthroughs that senior engineers give with AI-generated codebase explanations.',
        question: 'What does the evidence predict for newcomer comprehension?',
        a: 'Clearly higher',
        b: 'Essentially unchanged',
        c: 'Clearly lower',
        e: 'Higher, then lower',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Comprehension'],
        explanation: 'On a legacy finance system, learners on expert-curated code tours scored 83% on comprehension quizzes ' +
            'against 57% for AI-only tours. AI code explanations are often inaccurate or unclear. Capturing the expert once ' +
            'and reusing the capture scales the walkthrough without dropping the expert.'
    },
    {
        setup: 'An executive cites a 26% gain from AI coding tools and expects it to arrive once licenses are bought.',
        question: 'How precise was that pooled estimate?',
        a: 'Tightly bounded',
        b: 'Identical across firms',
        c: 'Noisy across firms',
        e: 'Exactly replicated',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Field Trials'],
        explanation: 'The 26.08% figure pools three field experiments with 4,867 developers, carries a standard error of 10.3 ' +
            'points, and comes from experiments whose results varied. A meta-analysis finds enterprise effects smaller than ' +
            'lab effects. The number is real, and it is neither precise nor automatic.'
    }
];
exports.default = aiWorkflowStaffQuestions;
