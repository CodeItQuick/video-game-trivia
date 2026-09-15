"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const securityEngineerQuestions = [
    {
        setup: 'Your team debates where to spend limited security effort across the delivery lifecycle.',
        question: 'Which phase do practitioners rate highest?',
        a: 'Testing',
        b: 'Deployment',
        c: 'Requirements',
        e: 'Release',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'Secure Coding'],
        explanation: 'Surveyed on 40 security engineering practices, developers rated the activities that happen earliest, in ' +
            'requirements and design, as the ones with the most security impact. The pattern is consistent: the further left ' +
            'an activity sits, the more it was judged to be worth. That is also the part of the lifecycle where the least ' +
            'security work is reported to actually happen, which is the tension worth noticing.'
    },
    {
        setup: 'A survey asks developers which security practices they use, and separately how much each one helps.',
        question: 'How did the two answers compare?',
        a: 'Impact exceeded use',
        b: 'Impact matched use',
        c: 'Impact trailed use',
        e: 'Use trailed awareness',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'Secure Coding'],
        explanation: 'Practices were used more than their perceived impact justified. The researchers read that as selection ' +
            'bias: teams reach for the practices they have heard of, or the ones that fit an iterative workflow, rather than ' +
            'the ones they believe work best. A practice being common is therefore weak evidence that it is valuable, and the ' +
            'gap between the two numbers is where the improvement sits.'
    },
    {
        setup: 'You can automate four repository checks and want the ones that actually track vulnerability count.',
        question: 'Which checks matter most?',
        a: 'Licence and badges',
        b: 'Signed releases',
        c: 'Maintenance and review',
        e: 'Dependency pinning',
        mmr: 350,
        tags: ['Practice Adoption & Governance', 'Tooling'],
        explanation: 'Modelling npm and PyPI packages against externally reported vulnerabilities, the practices with the ' +
            'largest association were being actively maintained, doing code review, protecting the default branch, and ' +
            'publishing a security policy. Note what that list is made of: signals that somebody is paying attention, rather ' +
            'than specific technical controls. The models still explained only a small share of the variance.'
    },
    {
        setup: 'You are sequencing a security programme and expect teams to adopt prevention before detection.',
        question: 'What order does adoption actually take?',
        a: 'Prevention first',
        b: 'Simultaneous adoption',
        c: 'Detection first',
        e: 'Random order',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'Security Culture'],
        explanation: 'Tracking 121 security activities across 675,000 developers, activities for detecting and responding to ' +
            'vulnerabilities were adopted earlier than activities for preventing them. Finding problems is easier to justify ' +
            'and easier to measure than avoiding them, so it goes first. Planning a programme that assumes the opposite order ' +
            'means fighting the grain of what teams will actually agree to do.'
    },
    {
        setup: 'An organisation scores well on every secure coding practice you can measure.',
        question: 'What does that predict about culture?',
        a: 'Culture equally strong',
        b: 'Culture slightly stronger',
        c: 'Culture may lag',
        e: 'Culture leads practice',
        mmr: 350,
        tags: ['Practice Adoption & Governance', 'Security Culture'],
        explanation: 'A survey of 1,100 developers in 59 countries measured practice and culture separately and found they do ' +
            'not reliably move together: some organisations with strong secure coding practice had weak secure coding ' +
            'culture. Where practices exist only to satisfy a standard, a box-ticking posture follows, and anything the ' +
            'standard does not mention gets missed. Measuring the practices tells you less than it appears to.'
    },
    {
        setup: 'Your lead argues that many eyes make bugs shallow, so more reviewers means fewer vulnerabilities.',
        question: 'What did Chromium data show?',
        a: 'Fewer vulnerabilities',
        b: 'Equal vulnerabilities',
        c: 'More vulnerabilities',
        e: 'Fewer initially only',
        mmr: 350,
        tags: ['Secure Code Review', 'Risk Management'],
        explanation: 'Across 159,254 code reviews and 667 post-release vulnerabilities, files reviewed by more developers were ' +
            'more likely to be vulnerable, even after accounting for file size. What did predict fewer vulnerabilities was ' +
            'review by developers who had worked on prior vulnerability fixes. Linus\'s Law does not transfer from bugs to ' +
            'vulnerabilities, because spotting one takes specific experience rather than more attention.'
    },
    {
        setup: 'You add mandatory review to catch security defects, and your reviewers are capable of finding them.',
        question: 'What limits the security benefit?',
        a: 'Reviewer skill level',
        b: 'Tool chain integration',
        c: 'Attention to security',
        e: 'Overall team size',
        mmr: 350,
        tags: ['Secure Code Review', 'Secure Coding'],
        explanation: 'Manual analysis of nearly 21,000 review comments across OpenStack and Qt found security defects are ' +
            'simply not discussed much, even though reviewers are demonstrably able to raise concerns across most weakness ' +
            'categories when they look. The constraint is attention, not skill. That is also why telling reviewers to look ' +
            'for security is the intervention that works, and why mandating review alone changes little.'
    },
    {
        setup: 'Two teams argue over which STRIDE variant to adopt, each citing better threat coverage.',
        question: 'What did comparison of variants find?',
        a: 'First variant better',
        b: 'Second variant better',
        c: 'Neither variant better',
        e: 'Newer variant better',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'Threat Modelling'],
        explanation: 'Controlled replication of STRIDE variants found the choice between them had no practical effect on ' +
            'performance, which means the selection should follow what your organisation actually needs rather than a claim ' +
            'of method superiority. The same work found no evidence that a reviewer\'s gender, seniority or education ' +
            'influenced how they evaluated proposed mitigations, and that extra graphical or generated material did not help.'
    },
    {
        setup: 'You enable an AI reviewer on every pull request and expect it to catch injection flaws.',
        question: 'What does its feedback mostly address?',
        a: 'Injection flaw classes',
        b: 'Access control gaps',
        c: 'Style and typos',
        e: 'Dependency version risk',
        mmr: 350,
        tags: ['Secure Code Review', 'Tooling'],
        explanation: 'Evaluated against labelled vulnerable samples across several languages, a shipped AI code review feature ' +
            'frequently failed to flag injection, cross-site scripting and insecure deserialisation, and directed its comments ' +
            'at low-severity style and typographical issues instead. Purpose-built and security-tuned models do far better ' +
            'than general-purpose review assistants, so the gap is about what the tool was aimed at, not about the technique.'
    },
    {
        setup: 'One analyser reports nothing. Your lead says the code is therefore clean and ships it.',
        question: 'What does adding a second analyser cost?',
        a: 'Nothing measurable',
        b: 'Licence fees only',
        c: 'More flagged code',
        e: 'Reduced accuracy',
        mmr: 350,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'Combining static analysers cut the share of missed vulnerabilities substantially, and the price was ' +
            'roughly fifteen percentage points more functions flagged for someone to read. That is the real trade, and it is ' +
            'a trade rather than a free win. It also settles the premise in the scenario: one tool reporting nothing is ' +
            'evidence about that tool\'s rules, since a single analyser misses most real vulnerabilities on its own.'
    }
];
exports.default = securityEngineerQuestions;
