"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const penetrationTesterQuestions = [
    {
        setup: 'Your team is choosing between three commercial static analysers and wants the one that finds most flaws.',
        question: 'What did head-to-head evaluation find?',
        a: 'One clearly best',
        b: 'Commercial beat open',
        c: 'No significant difference',
        d: 'Cheapest performed best',
        e: 'Newest performed best',
        f: 'All near perfect',
        mmr: 300,
        tags: ['Static Analysis', 'Tooling'],
        explanation: 'Tested against the same benchmark suites, commercial and open-source static analysers showed no ' +
            'statistically significant difference in their ability to detect security vulnerabilities, and per-category ' +
            'recall sat at or below half. One study noted that is comparable to or worse than guessing. Which tool you buy ' +
            'matters far less than the fact that any single tool leaves most real vulnerabilities on the floor.'
    },
    {
        setup: 'Your scanner produces 400 alerts. A colleague says triage will take an afternoon.',
        question: 'How long does one alarm take?',
        a: 'Under a minute',
        b: 'A few minutes',
        c: 'About fifteen minutes',
        d: 'About an hour',
        e: 'A few seconds',
        f: 'Half a day',
        mmr: 300,
        tags: ['Static Analysis', 'Vulnerability Management'],
        explanation: 'Measured inside a large enterprise, manual inspection of a single static analysis alarm ran to roughly ' +
            'ten to twenty minutes, against a dataset where three quarters of the alarms were false. Multiply that by the ' +
            'alert count before promising a timeline. The cost of a scanner is not the licence, it is the human hours its ' +
            'output consumes, and that is why teams quietly stop reading the reports.'
    },
    {
        setup: 'A scanner flags a function that really does contain a vulnerability, and your team reads the warning.',
        question: 'How often does the warning describe it?',
        a: 'About nine tenths',
        b: 'About one half',
        c: 'About one quarter',
        d: 'Nearly every time',
        e: 'About two thirds',
        f: 'About one third',
        mmr: 300,
        tags: ['Static Analysis', 'Vulnerability Management'],
        explanation: 'Studied against real vulnerability-contributing commits, at least three quarters of the warnings landing ' +
            'inside a genuinely vulnerable function had nothing to do with the vulnerability that function contained. The ' +
            'tool was right about the location and wrong about the reason. Treating a warning as a pointer to the real defect ' +
            'is therefore usually mistaken, even when the file it points at is the right one.'
    },
    {
        setup: 'You run a static analyser against the web app and want to raise coverage of the common flaw classes.',
        question: 'What raises detection most?',
        a: 'Add custom rules',
        b: 'Add another analyser',
        c: 'Add dynamic testing',
        d: 'Raise severity thresholds',
        e: 'Run scans nightly',
        f: 'Buy more licences',
        mmr: 300,
        tags: ['Static Analysis', 'Tooling'],
        explanation: 'Static, dynamic and interactive testing are built on different techniques, so they fail on different ' +
            'things, and combining across those types detects more classes than stacking more tools of the same type. Adding ' +
            'a second static analyser does help, but it mostly duplicates the first tool\'s blind spots while adding to the ' +
            'false-positive pile. Scanning the same way more often finds nothing new at all.'
    },
    {
        setup: 'A teammate proposes replacing the static analyser with a language model that reads each diff.',
        question: 'What happens to false positives?',
        a: 'They fall sharply',
        b: 'They fall slightly',
        c: 'They rise sharply',
        d: 'They disappear',
        e: 'They stay level',
        f: 'They rise slightly',
        mmr: 300,
        tags: ['Static Analysis', 'Tooling'],
        explanation: 'Benchmarked side by side, language models found far more of the real vulnerabilities than the rule-based ' +
            'scanners did, and produced substantially more false alarms while doing it, along with imprecise line-level ' +
            'locations. The recall is genuinely better; the noise is genuinely worse. That combination suits early broad ' +
            'triage and suits high-assurance verification badly, which is why the studies recommend running both.'
    },
    {
        setup: 'Security bugs keep slipping through review. Your lead suggests putting more reviewers on each change.',
        question: 'What actually raises detection eightfold?',
        a: 'More reviewers',
        b: 'Security checklists',
        c: 'Asking for security',
        d: 'Longer review time',
        e: 'Senior reviewers only',
        f: 'Smaller changesets',
        mmr: 300,
        tags: ['Code Review', 'Secure Coding'],
        explanation: 'In an experiment with 150 developers, simply telling reviewers to look for security raised the ' +
            'probability of finding a vulnerability roughly eightfold, and adding a security checklist on top of that added ' +
            'nothing measurable, even when the checklist was tailored to the change. Reviewers were already capable; they ' +
            'were not looking. More reviewers is the intuitive fix and separately the one the evidence does not support.'
    },
    {
        setup: 'You assign the security review to your most experienced developer, expecting the best result.',
        question: 'What did controlled review experiments show?',
        a: 'Experience predicted accuracy',
        b: 'Experience predicted speed',
        c: 'Experience predicted nothing',
        d: 'Experience halved misses',
        e: 'Experience doubled findings',
        f: 'Experience cut noise',
        mmr: 300,
        tags: ['Code Review', 'Secure Coding'],
        explanation: 'Thirty hired developers reviewed a small application seeded with seven known vulnerabilities. None found ' +
            'all of them, and more years of experience did not make a reviewer more accurate or more effective. Reports of ' +
            'false vulnerabilities correlated with reports of real ones, so the reviewers who found more also cried wolf ' +
            'more. Seniority is not a substitute for a review that is actually aimed at security.'
    },
    {
        setup: 'Your secure development diagram spreads security work across every phase from requirements to release.',
        question: 'Where does detection actually concentrate?',
        a: 'Requirements phase',
        b: 'Design phase',
        c: 'Testing phase',
        d: 'Deployment phase',
        e: 'Maintenance phase',
        f: 'Coding phase',
        mmr: 300,
        tags: ['Secure Coding', 'Vulnerability Management'],
        explanation: 'Surveyed practitioners reported that vulnerability detection happens overwhelmingly during testing, ' +
            'while only a minority described security as systematically integrated across every phase. The lifecycle diagram ' +
            'and the lived process are different documents. This matters because the activities practitioners themselves ' +
            'rate as most impactful sit early, in requirements and design, which is where the least of the work happens.'
    },
    {
        setup: 'A vendor says threat modelling is proven to cut vulnerabilities, so every team should adopt it.',
        question: 'What does the evidence base contain?',
        a: 'Controlled trials',
        b: 'Longitudinal studies',
        c: 'Practitioner perceptions only',
        d: 'Consistent case studies',
        e: 'Vendor benchmarks',
        f: 'Regulatory findings',
        mmr: 300,
        tags: ['Threat Modelling', 'Secure Design'],
        explanation: 'A review of 109 academic and industry sources found no direct causal evidence, such as a controlled ' +
            'experiment, that threat modelling improves the security of a shipped application. The reviewers are careful ' +
            'about what that means: it is an absence of evidence, not evidence that the practice is useless, and the ' +
            'literature does record benefits practitioners perceive. The honest position is that nobody has measured it yet.'
    },
    {
        setup: 'You are deciding which pull requests deserve a careful security read this sprint.',
        question: 'Which changes carry most risk?',
        a: 'Smallest diffs',
        b: 'Refactoring only',
        c: 'Large newcomer diffs',
        d: 'Config changes',
        e: 'Test-only changes',
        f: 'Documentation edits',
        mmr: 300,
        tags: ['Code Review', 'Risk Management'],
        explanation: 'Across 267,046 review requests in ten open-source projects, changes from less experienced contributors ' +
            'were between roughly two and twenty-four times more likely to be vulnerable, and the chance of a vulnerability ' +
            'rose with the number of lines changed. Modified files were riskier than new ones. Size and author familiarity ' +
            'are cheap signals available before anyone reads a line, which is what makes them useful for triage.'
    }
];
exports.default = penetrationTesterQuestions;
