"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalFrontendQuestions = [
    {
        setup: 'A vendor demonstrates a scanner and says it checks your site against every WCAG success criterion.',
        question: 'What share can automation actually check?',
        a: 'Nearly all',
        b: 'About four fifths',
        c: 'About one third',
        d: 'All of them',
        e: 'Almost none',
        f: 'About two thirds',
        mmr: 400,
        tags: ['Accessibility', 'WCAG', 'Testing'],
        explanation: 'Measurement across several tools puts completeness between 14% and 38% of the success criteria, and ' +
            'correctness between 66% and 71%. The exact numbers move as tools improve. The shape does not: automation ' +
            'reaches a minority of the criteria, so a passing scan says nothing about the rest. A vendor claiming ' +
            'full coverage is describing what the tool reports, not what it examined.'
    },
    {
        setup: 'Two accessibility tools scan the same page and return materially different lists of issues.',
        question: 'What is the right next step?',
        a: 'Pick one tool',
        b: 'Average the counts',
        c: 'Combine both tools',
        d: 'Rescan after changes',
        e: 'Escalate to vendors',
        f: 'Sample one page',
        mmr: 400,
        tags: ['Accessibility', 'Testing', 'Tooling'],
        explanation: 'Four independent comparisons found tools disagreeing on the same page, and in none of them was a ' +
            'single tool best on every axis. A combination reaches higher coverage than any one tool alone. The ' +
            'disagreement is not a defect in one of the tools to be resolved by picking a winner. It is what the ' +
            'coverage limit looks like from the outside.'
    },
    {
        setup: 'A stakeholder installs an accessibility overlay widget, and the page now reports as fully compliant.',
        question: 'What does the overlay reliably fix?',
        a: 'Full conformance',
        b: 'Keyboard navigation',
        c: 'Missing alt text',
        d: 'Screen reader flow',
        e: 'Legal exposure',
        f: 'Colour contrast',
        mmr: 400,
        tags: ['Accessibility', 'WCAG', 'Tooling'],
        explanation: 'Four evaluations agree on both halves of this. Overlays do fix a narrow class of failures, mainly ' +
            'missing alt text and unlabelled form fields. They do not deliver conformance: manual keyboard and screen ' +
            'reader testing found severe violations remaining, including on pages the overlay itself reported as 100% ' +
            'compliant, and blind users reported the overlay conflicting with their own assistive technology.'
    },
    {
        setup: 'Your team ships once the automated accessibility checks pass. Disabled users still report blocking problems.',
        question: 'What finds the rest?',
        a: 'Stricter thresholds',
        b: 'More scan tools',
        c: 'Testing with users',
        d: 'Expert inspection',
        e: 'Longer scan runs',
        f: 'Manual code review',
        mmr: 400,
        tags: ['Accessibility', 'Testing', 'Process'],
        explanation: 'A meta-analysis over 38 studies puts automated coverage under 40% of accessibility problem types on ' +
            'websites and under 20% on mobile applications. A significant share of real problems is found only by ' +
            'testing with disabled users. Expert inspection sits between the two and is worth doing, which is why it ' +
            'is the closest wrong answer here rather than a bad idea.'
    },
    {
        setup: 'Two trained evaluators audit the same page against WCAG and disagree on many success criteria.',
        question: 'How common is that disagreement?',
        a: 'Very rare',
        b: 'About one fifth',
        c: 'Most criteria',
        d: 'Universal disagreement',
        e: 'About one third',
        f: 'Only edge cases',
        mmr: 400,
        tags: ['Accessibility', 'WCAG', 'Process'],
        explanation: 'In one study, 65% of the success criteria failed to reach 80% agreement between evaluators, and 86% ' +
            'were judged not correctly addressed by automatic tools. Conformance reads as a checklist and behaves as a ' +
            'judgement call. The evaluators were students working on MOOC content, so treat the exact figure as one ' +
            'measurement, and the direction as the point.'
    },
    {
        setup: 'A deck quotes a retailer losing one percent of revenue for every hundred milliseconds of delay.',
        question: 'What transfers to your site?',
        a: 'The exact figure',
        b: 'The revenue model',
        c: 'The direction only',
        d: 'The measurement method',
        e: 'Nothing at all',
        f: 'The device split',
        mmr: 400,
        tags: ['Performance', 'Metrics', 'Business'],
        explanation: 'Longer load time costs conversion in every setting where it has been measured, so the direction is not ' +
            'in doubt. The size is: controlled work reports the effect varying by site, device, familiarity, ' +
            'acquisition channel and journey stage, and the best known figures come from single companies in single ' +
            'years. Borrow the method and measure your own coefficient.'
    },
    {
        setup: 'Your team sets one page-speed budget and applies it to every page and every device.',
        question: 'What does that assumption miss?',
        a: 'Server capacity',
        b: 'Cache warmth',
        c: 'Familiarity and device',
        d: 'Journey stage',
        e: 'Bundle size',
        f: 'Render order',
        mmr: 400,
        tags: ['Performance', 'Metrics', 'UX'],
        explanation: 'The cost of a given delay is moderated rather than uniform. Familiarity with the site, the breadth of ' +
            'the site, the task and the device all change what a second is worth, and mobile users and fast navigators ' +
            'are the more sensitive groups. Journey stage matters too, separately: sensitivity peaks at checkout. One ' +
            'budget for everything prices none of them.'
    },
    {
        setup: 'An experiment raised delay from zero to twelve seconds and tracked behavioural intentions throughout.',
        question: 'Where does the decline flatten?',
        a: 'One second',
        b: 'Two seconds',
        c: 'Four seconds',
        d: 'Eight seconds',
        e: 'Six seconds',
        f: 'Ten seconds',
        mmr: 400,
        tags: ['Performance', 'UX', 'Metrics'],
        explanation: 'Performance and behavioural intentions stopped declining much beyond about four seconds, and attitudes ' +
            'beyond about eight. The cost of delay is non-linear, so the first second is worth far more than the ' +
            'seventh. That argues for spending the optimisation budget on pages that are close to fast rather than on ' +
            'the one page that is hopeless.'
    },
    {
        setup: 'A page scores 98 in the lab. Field data shows mobile users leaving before it responds.',
        question: 'What does the lab score prove?',
        a: 'Real user speed',
        b: 'Server health',
        c: 'Little about mobile',
        d: 'Desktop experience only',
        e: 'Correct budget setting',
        f: 'Network capacity',
        mmr: 400,
        tags: ['Performance', 'Metrics', 'Mobile'],
        explanation: 'Quality-of-experience metrics designed for desktop do not estimate the mobile experience: metrics ' +
            'built around fast initiation or fast completion of page load fail there, and measuring only the ' +
            'above-the-fold area is not enough either. A lab number is a measurement of the lab. It is evidence about ' +
            'the desktop case at best, and about mobile it says very little.'
    },
    {
        setup: 'A proposal claims that removing front-end code smells will end most of your bug reports.',
        question: 'What did causal work measure?',
        a: 'Most issues',
        b: 'About half',
        c: 'Under a fifth',
        d: 'About a third',
        e: 'No measurable effect',
        f: 'Nearly all',
        mmr: 400,
        tags: ['Code Quality', 'Maintainability', 'JavaScript'],
        explanation: 'A causal-inference study on web applications put the contribution of code smells to issues, bugs and ' +
            'time-to-release at between 10% and 20%: real and statistically detectable, and not dominant. Related work ' +
            'finds roughly 30% of maintenance problems relating to smelly files, with interactions between coupled ' +
            'smells explaining more than individual smells do. Worth doing, and not a bug strategy.'
    }
];
exports.default = principalFrontendQuestions;
