"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const securityAnalystQuestions = [
    {
        setup: 'Your company forces a password change every 90 days, so that anyone who stole one is locked out.',
        question: 'What did large-scale measurement find?',
        a: 'Attackers locked out',
        b: 'Access briefly interrupted',
        c: 'New password derivable',
        d: 'Attack cost doubled',
        e: 'Reuse eliminated',
        f: 'Breaches halved',
        mmr: 250,
        tags: ['Authentication', 'Passwords'],
        explanation: 'A study of more than 7700 accounts built a search that starts from a user\'s old password and finds the ' +
            'replacement, because people transform the password they had rather than choosing a new one. Expiration therefore ' +
            'fails at the job it is defended on, which is revoking an attacker who already holds the password. The forced ' +
            'change does not lock the attacker out, and it does not make the next password stronger.'
    },
    {
        setup: 'You are rewriting the password policy. The current one demands symbols, digits and mixed case.',
        question: 'What change strengthens passwords most?',
        a: 'Add more classes',
        b: 'Shorten expiry',
        c: 'Require more length',
        d: 'Ban dictionary words',
        e: 'Add a captcha',
        f: 'Add security questions',
        mmr: 250,
        tags: ['Authentication', 'Passwords'],
        explanation: 'Studies across more than 20,000 participants compared 15 policies and found that requirements built on ' +
            'length produce passwords that are both harder to guess and easier to live with than requirements built on ' +
            'character classes. Strength and usability turned out not to trade off the way the complexity rules assumed. ' +
            'Adding classes is the change that buys the least for what it costs the user.'
    },
    {
        setup: 'Your company runs annual awareness training and reports a large rise in test scores afterwards.',
        question: 'How did behaviour change compare?',
        a: 'Matched knowledge gains',
        b: 'Exceeded knowledge gains',
        c: 'Far below knowledge',
        d: 'Reversed entirely',
        e: 'Identical across methods',
        f: 'Grew over time',
        mmr: 250,
        tags: ['Security Awareness', 'Training'],
        explanation: 'A meta-analysis of 69 studies found a large effect on what people know and believe, and a much smaller ' +
            'effect on what they actually do, small enough that it could not be separated from no effect at all. A rise in ' +
            'test scores is therefore evidence that the training taught something, and not evidence that anyone will behave ' +
            'differently. Measuring the knowledge is easy, which is part of why it is what gets measured.'
    },
    {
        setup: 'Your company passed its card-industry audit last quarter. Attackers breached the cardholder database this month.',
        question: 'What does the audit result tell you?',
        a: 'Auditor was negligent',
        b: 'Breach was insider',
        c: 'Little about security',
        d: 'Controls were bypassed',
        e: 'Standard was outdated',
        f: 'Scope was complete',
        mmr: 250,
        tags: ['Compliance', 'Risk Management'],
        explanation: 'Work across regulated industries keeps finding the same gap: passing an audit certifies that documented ' +
            'controls were present on the day, not that the system resists attack. Modelling shows a higher standard can even ' +
            'lower real security where compliance reduces liability, and case analysis of breached organisations finds many ' +
            'were compliant. A passed audit and a breach are not in contradiction, because they measure different things.'
    },
    {
        setup: 'Your scanner reports zero findings on a large C codebase and the team calls the code clean.',
        question: 'How many real vulnerabilities do scanners miss?',
        a: 'Almost none',
        b: 'About a quarter',
        c: 'Most of them',
        d: 'About a half',
        e: 'Every single one',
        f: 'About a tenth',
        mmr: 250,
        tags: ['Static Analysis', 'Tooling'],
        explanation: 'Evaluated against real reported vulnerabilities rather than synthetic test suites, static analysers missed ' +
            'roughly half to four fifths of them, and the same tools score well on the synthetic benchmarks they are usually ' +
            'advertised against. A clean run is evidence about the tool\'s rules, not about the code. Running several tools ' +
            'together finds more, at the cost of flagging a great deal more code for someone to read.'
    },
    {
        setup: 'A teammate says installing a password manager will stop the team reusing passwords across sites.',
        question: 'How did measured reuse respond?',
        a: 'Fell sharply',
        b: 'Fell slightly',
        c: 'Did not change',
        d: 'Rose sharply',
        e: 'Rose slightly',
        f: 'Fell then recovered',
        mmr: 250,
        tags: ['Authentication', 'Passwords'],
        explanation: 'Instrumenting the machines of 154 people for roughly five months each showed password managers with no ' +
            'measurable effect on either reuse or strength, and showed reuse to be far more common than surveys had suggested ' +
            'once partial reuse was counted. Once someone has too many passwords to hold, they cope by reusing pieces of ones ' +
            'they already have, and installing a tool does not by itself change that.'
    },
    {
        setup: 'After a full phishing programme, your team estimates almost nobody will still click a phishing link.',
        question: 'What did reviews of measured outcomes report?',
        a: 'About one hundredth',
        b: 'About one fiftieth',
        c: 'About one eighth',
        d: 'About one half',
        e: 'About four fifths',
        f: 'About one third',
        mmr: 250,
        tags: ['Security Awareness', 'Phishing'],
        explanation: 'Reviewing 26 studies of what remains after training, post-training phishing susceptibility commonly sat ' +
            'above one in ten, with knowledge gaps above three in ten. Training moves the number; it does not take it to zero, ' +
            'and planning as though it does leaves the residual exposure unmanaged. The useful question after a programme is ' +
            'how much risk is left, not how much the score improved.'
    },
    {
        setup: 'Staff complain the password rules are impossible, and you notice written passwords on three monitors.',
        question: 'What does an unusable policy actually cost?',
        a: 'Nothing measurable',
        b: 'Only user goodwill',
        c: 'Productivity and security',
        d: 'Audit findings only',
        e: 'Slower logins only',
        f: 'Training budget',
        mmr: 250,
        tags: ['Authentication', 'Security Culture'],
        explanation: 'Diary studies of real workplace password use found staff who wanted to be secure but could not meet ' +
            'policies written without regard to their actual tasks, so they built workarounds. The cost lands twice: on the ' +
            'organisation\'s output, because the work slows, and on its security, because the workaround is what the policy ' +
            'was meant to prevent. Users spend a limited budget on compliance, and a policy that overdraws it gets subverted.'
    },
    {
        setup: 'Users tell you confidently that changing passwords often matters, though none can say why.',
        question: 'What produced that confidence?',
        a: 'Personal experience',
        b: 'Published evidence',
        c: 'Repeated advice',
        d: 'Regulatory mandate',
        e: 'Breach coverage',
        f: 'Vendor marketing',
        mmr: 250,
        tags: ['Security Awareness', 'Security Culture'],
        explanation: 'Surveys of people under expiration policies found they overwhelmingly rated periodic changes as important ' +
            'to account security, while the researchers noted the supporting evidence is scant. Repetition is what did the ' +
            'work: advice heard often enough gets internalised as true regardless of what backs it. This is worth knowing ' +
            'about your own security beliefs as much as anyone else\'s, since the mechanism does not spare experts.'
    },
    {
        setup: 'Your team ranks vulnerability classes to fix by how often the scanner reports each one.',
        question: 'What does that ordering miss?',
        a: 'Cheapest fixes',
        b: 'Newest classes',
        c: 'Rare severe flaws',
        d: 'Scanner blind spots',
        e: 'Duplicate reports',
        f: 'Compliance priorities',
        mmr: 250,
        tags: ['Risk Management', 'Vulnerability Management'],
        explanation: 'A survey of practitioners found no association between how often a vulnerability class is seen and how ' +
            'damaging it is judged to be. Remote code execution was reported less often than injection flaws and rated far ' +
            'higher in impact. Ordering the queue by frequency therefore sorts by the wrong variable, and the classes it ' +
            'pushes down the list are the rare ones that hurt most when they land.'
    }
];
exports.default = securityAnalystQuestions;
