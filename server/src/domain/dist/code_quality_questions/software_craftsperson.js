"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const softwareCraftspersonQuestions = [
    {
        setup: 'Two production codebases do the same job, and one of them grades far lower on quality.',
        question: 'What varies most between the two?',
        a: 'Defect count',
        b: 'Build time',
        c: 'Resolution predictability',
        d: 'Team size',
        e: 'Line count',
        f: 'Language choice',
        mmr: 1000,
        tags: ['Code Quality', 'Delivery'],
        explanation: 'Low-quality code carries substantially more defects and takes markedly longer to change, and the ' +
            'sharpest difference is in how unpredictable issue resolution becomes. Defect count is the answer people ' +
            'expect and it is the smaller half. Unpredictability is what breaks planning, because an estimate on ' +
            'low-quality code is not merely pessimistic, it is uninformative.'
    },
    {
        setup: 'You want to rank two systems of very different size by how maintainable they are.',
        question: 'What should you compare instead?',
        a: 'Smell density',
        b: 'Total smell count',
        c: 'Expert judgement',
        d: 'Lines of code',
        e: 'Detector agreement',
        f: 'Defect counts',
        mmr: 1000,
        tags: ['Code Smells', 'Metrics'],
        explanation: 'Smell counts are strongly confounded by system size, so comparing them across systems of different ' +
            'size measures the size. In the study that tested this, expert judgement was the more accurate system-level ' +
            'assessment of maintainability. That is an uncomfortable result for anyone building a dashboard, and it is ' +
            'narrower than it sounds: it is about ranking whole systems, not about finding the worst file inside one.'
    },
    {
        setup: 'A single refactoring made no measurable difference, so the team wants to stop bothering.',
        question: 'What does sustained refactoring do?',
        a: 'Changes nothing',
        b: 'Degrades maintainability',
        c: 'Improves maintainability',
        d: 'Improves performance',
        e: 'Raises coverage',
        f: 'Reduces size',
        mmr: 1000,
        tags: ['Refactoring', 'Maintainability'],
        explanation: 'An industrial study found single refactorings make little difference and sometimes make things ' +
            'worse, while a sustained refactoring period significantly improves maintainability. Both halves are the ' +
            'finding. Judging the practice by any one change is the mistake, and it is the judgement a team naturally ' +
            'makes, because a single change is the only unit anyone reviews.'
    },
    {
        setup: 'You need evidence that a quarter spent refactoring bought the team something real.',
        question: 'What happens to refactored classes?',
        a: 'More faults',
        b: 'Unchanged faults',
        c: 'Fewer faults',
        d: 'More changes',
        e: 'Slower builds',
        f: 'Larger classes',
        mmr: 1000,
        tags: ['Refactoring', 'Defects'],
        explanation: 'In a commercial C# system, refactored classes were significantly less fault-prone during and after ' +
            'the refactoring period, and less change-prone afterwards, than comparable classes left alone. Read the ' +
            'limit with the result: developers choose what to refactor, so a selection effect is not ruled out. They may ' +
            'be picking the classes they already understand best.'
    },
    {
        setup: 'A manager asks why developers hesitate to refactor when everyone agrees it is good practice.',
        question: 'What do developers report it carries?',
        a: 'Minor annoyance',
        b: 'Small delay',
        c: 'Substantial risk',
        d: 'Tool support',
        e: 'Automatic gains',
        f: 'Lower effort',
        mmr: 1000,
        tags: ['Refactoring', 'Team Practice'],
        explanation: 'Interviewed at Microsoft, developers described refactoring as carrying substantial cost and risk, ' +
            'and the measured benefit came out multi-dimensional: fewer inter-module dependencies and lower complexity, ' +
            'alongside increased size. So the hesitation is not irrational conservatism. It is a reasonable response to ' +
            'a change whose payoff is real, diffuse, and hard to point at afterwards.'
    },
    {
        setup: 'Experiments promised a quality gain from pairing, and your organisation ran it for two years.',
        question: 'What did industrial case studies find?',
        a: 'Consistent gains',
        b: 'Larger gains',
        c: 'Inconsistent gains',
        d: 'Consistent losses',
        e: 'Neutral outcomes',
        f: 'Reversed effects',
        mmr: 1000,
        tags: ['Pair Programming', 'Delivery'],
        explanation: 'A multiple case study of real industrial projects did not find the quality or productivity benefits ' +
            'the experimental literature reports. That is not a refutation of the meta-analysis: the experiments measure ' +
            'short controlled tasks and the case study measures projects, and the gap between those two settings is ' +
            'exactly where most software practice evidence lives. Small n and one organisation, so hold it loosely.'
    },
    {
        setup: 'A static analyser reports many warnings in a class whose identifiers are all abbreviations.',
        question: 'How do naming flaws relate to warnings?',
        a: 'No association',
        b: 'Inverse association',
        c: 'Positive association',
        d: 'Causal association',
        e: 'Spurious association',
        f: 'Perfect association',
        mmr: 1000,
        tags: ['Naming', 'Metrics'],
        explanation: 'Identifier naming flaws are statistically associated with static-analysis-detected quality issues at ' +
            'both class and method granularity. Association is the whole claim: nothing here establishes that poor names ' +
            'cause the warnings, and both sides of the correlation are measured by tools, which may simply be picking up ' +
            'the same underlying carelessness twice.'
    },
    {
        setup: 'Your team debates writing tests first against writing them right after each small step.',
        question: 'What separates their external quality?',
        a: 'Test-first wins',
        b: 'Test-last wins',
        c: 'Nothing measurable',
        d: 'Coverage differs',
        e: 'Speed differs',
        f: 'Both decline',
        mmr: 1000,
        tags: ['Testing', 'Development Practice'],
        explanation: 'Once cycle granularity is held constant, test-first and iterative test-last produce external quality ' +
            'you cannot tell apart. The ordering is the visible part of the practice and the part that gets argued about; ' +
            'the size of the step is what the measurement points at. A team already working in small steps has most of ' +
            'the benefit whichever order it writes in.'
    },
    {
        setup: 'Two smells sit in the same class and the code they affect is tightly coupled.',
        question: 'What does a per-smell count miss?',
        a: 'Detector errors',
        b: 'Smell severity',
        c: 'Interaction effects',
        d: 'File size',
        e: 'Change history',
        f: 'Test coverage',
        mmr: 1000,
        tags: ['Code Smells', 'Maintainability'],
        explanation: 'Interactions between co-located and coupled smells degrade maintainability beyond the effect of the ' +
            'individual smells added together. So a per-smell count, which is what every detector gives you, understates ' +
            'the cost of a cluster and overstates the cost of the same smells scattered. Where the smells sit matters as ' +
            'much as how many there are.'
    },
    {
        setup: 'Leadership asks whether investing in code quality actually raises what the team ships.',
        question: 'Which direction did the evidence show?',
        a: 'Speed then quality',
        b: 'Unclear direction',
        c: 'Quality then productivity',
        d: 'Both simultaneously',
        e: 'Metrics settle it',
        f: 'No relationship',
        mmr: 1000,
        tags: ['Code Quality', 'Delivery'],
        explanation: 'A lagged panel analysis at Google found increases in perceived code quality tend to be followed by ' +
            'increased perceived productivity, and not the reverse. That direction is the strongest evidence available ' +
            'and it is still one company with both sides self-reported. Reaching for a metric to settle it does not work: ' +
            'static quality metrics mostly fail to register the improvements developers say they have made.'
    }
];
exports.default = softwareCraftspersonQuestions;
