"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const penetrationTesterQuestions = [
    {
        setup: 'Your team is choosing between three commercial static analysers and wants the one that finds most flaws.',
        question: 'What did head-to-head evaluation find?',
        a: 'One clearly best',
        b: 'Commercial beat open',
        c: 'No significant difference',
        e: 'Newest performed best',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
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
        e: 'A few seconds',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Vulnerability Management'],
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
        e: 'About two thirds',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Vulnerability Management'],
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
        e: 'Run scans nightly',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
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
        e: 'They stay level',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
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
        e: 'Senior reviewers only',
        mmr: 300,
        tags: ['Secure Code Review', 'Secure Coding'],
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
        e: 'Experience doubled findings',
        mmr: 300,
        tags: ['Secure Code Review', 'Secure Coding'],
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
        e: 'Maintenance phase',
        mmr: 300,
        tags: ['Secure Design & Lifecycle', 'Vulnerability Management'],
        explanation: 'Surveyed practitioners reported that vulnerability detection happens overwhelmingly during testing, ' +
            'while only a minority described security as systematically integrated across every phase. The lifecycle diagram ' +
            'and the lived process are different documents. This matters because the activities practitioners themselves ' +
            'rate as most impactful sit early, in requirements and design, which is where the least of the work happens.'
    },
    {
        setup: 'A vendor says threat modelling is proven to cut vulnerabilities, so every team should adopt it.',
        question: 'What does the evidence base contain?',
        a: 'Randomised controlled trials',
        b: 'Multi-year longitudinal studies',
        c: 'Practitioner perceptions only',
        e: 'Vendor supplied benchmarks',
        mmr: 300,
        tags: ['Secure Design & Lifecycle', 'Threat Modelling'],
        explanation: 'A review of 109 academic and industry sources found no direct causal evidence, such as a controlled ' +
            'experiment, that threat modelling improves the security of a shipped application. The reviewers are careful ' +
            'about what that means: it is an absence of evidence, not evidence that the practice is useless, and the ' +
            'literature does record benefits practitioners perceive. The honest position is that nobody has measured it yet.'
    },
    {
        setup: 'You are deciding which pull requests deserve a careful security read this sprint.',
        question: 'Which changes carry most risk?',
        a: 'Smallest possible diffs',
        b: 'Pure refactoring changes',
        c: 'Large newcomer diffs',
        e: 'Test-only code changes',
        mmr: 300,
        tags: ['Secure Code Review', 'Risk Management'],
        explanation: 'Across 267,046 review requests in ten open-source projects, changes from less experienced contributors ' +
            'were between roughly two and twenty-four times more likely to be vulnerable, and the chance of a vulnerability ' +
            'rose with the number of lines changed. Modified files were riskier than new ones. Size and author familiarity ' +
            'are cheap signals available before anyone reads a line, which is what makes them useful for triage.'
    },
    {
        setup: 'Your company keeps forced password changes. Someone argues users at least pick stronger replacements.',
        question: 'What did users under expiry policies do?',
        a: 'Exceeded old strength',
        b: 'Fell below it',
        c: 'Matched old strength',
        e: 'Reused old ones',
        mmr: 300,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'Users forced to change passwords did not adopt markedly less secure coping behaviours, and the replacement passwords were no stronger than the ones they replaced, by guessability estimates. The policy neither hardens nor visibly damages the password. It spends user effort for no measured gain, which is why national guidance withdrew it.'
    },
    {
        setup: 'A manager rejects a stricter password policy because stricter always means more burden for staff.',
        question: 'What did policy studies find?',
        a: 'Always more burden',
        b: 'Always less burden',
        c: 'Not necessarily inverse',
        e: 'Burden unmeasurable',
        mmr: 300,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'Lab and online studies of password policy variants found that strength and usability are not necessarily inversely correlated. Some stricter policies, notably length-based ones, produced passwords that were both stronger and easier to create and recall than character-class rules. A stricter policy is not automatically a more burdensome one, so the trade-off has to be measured per policy rather than assumed.'
    },
    {
        setup: 'Your bank pilots five second-factor methods for two weeks of daily logins.',
        question: 'How did users rate the methods?',
        a: 'Mostly frustrating',
        b: 'Mixed at best',
        c: 'Generally highly usable',
        e: 'Unusable daily',
        mmr: 300,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'In a two-week study with 72 participants logging into a simulated banking site nearly every day, users gave high marks to all five common two-factor methods and many wanted to use them on their sensitive accounts. Setup was mostly easy, with a hardware token and a one-time-password app the exceptions. The belief that daily two-factor use is too cumbersome did not survive people actually doing it.'
    },
    {
        setup: 'Employees who click a simulated phish land on a training page immediately, as vendors recommend.',
        question: 'What did a 15-month study find?',
        a: 'Clicks fell sharply',
        b: 'Clicks fell slightly',
        c: 'Susceptibility could rise',
        e: 'Reports fell',
        mmr: 300,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'Over 15 months and 14,000 employees at one company, embedded training delivered on a failed simulation did not make employees more resilient and had side effects that could make some more susceptible. The same study found the opposite lever worked: a reporting button turned employees into a crowd-sourced detector that caught new campaigns fast at an acceptable operational load.'
    },
    {
        setup: 'You can brief staff about phishing, run a simulation, or do both.',
        question: 'What did combining the two add?',
        a: 'Doubled the effect',
        b: 'A modest gain',
        c: 'Nothing further',
        e: 'A small loss',
        mmr: 300,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'In a field experiment with over 10,000 employees of a Dutch ministry, both informing staff and giving them simulated phishing experience substantially reduced the share who gave away their password. Combining the two did not have a larger impact than either alone. Each intervention works on its own, and stacking them buys nothing measurable.'
    },
    {
        setup: 'After twelve weeks of simulations your dashboard shows a core of users who never clicked.',
        question: 'How large was that core?',
        a: 'About a tenth',
        b: 'About a third',
        c: 'About two thirds',
        e: 'Nearly everyone',
        mmr: 300,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'Across 31,000 participants and 144 simulated attacks, about 66 percent of users never fell for a credential-based phish over twelve weeks. The risk concentrates in the remaining third, which is why the study concludes that training should target individuals rather than whole user groups. A blanket programme spends most of its effort on people who were never going to click.'
    },
    {
        setup: 'You have one security review slot and give it to the longest-serving developer.',
        question: 'What predicted review accuracy?',
        a: 'Years of experience',
        b: 'Seniority level',
        c: 'Neither reliably',
        e: 'Team tenure',
        mmr: 300,
        tags: ['Secure Code Review', 'Secure Coding'],
        explanation: 'Thirty hired developers reviewed a small web application seeded with seven vulnerabilities. None found all of them, and more development experience did not predict greater accuracy or effectiveness at security review. Reports of false vulnerabilities correlated with reports of valid ones, so the reviewers who found more also cried wolf more. Experience in general is not security review skill.'
    },
    {
        setup: 'You wonder which security issues human review catches that a scanner tends to miss.',
        question: 'Which kinds did review catch?',
        a: 'Injection flaws',
        b: 'Outdated dependencies',
        c: 'Race conditions',
        e: 'Hard-coded secrets',
        mmr: 300,
        tags: ['Secure Code Review', 'Secure Coding'],
        explanation: 'In 171 npm pull requests where a security issue was raised, review was effective at identifying issues that need knowledge of the project\'s domain and implementation: race conditions, access control and regular-expression denial of service. Pattern-shaped issues were often caught by tools already in the pipeline. About 55 percent of the raised issues were addressed, and the rest were left or disputed.'
    },
    {
        setup: 'You hand a scanner\'s security warnings to average developers and ask which are real threats.',
        question: 'How well do they judge them?',
        a: 'Well above chance',
        b: 'Just above chance',
        c: 'At chance level',
        e: 'Below chance',
        mmr: 300,
        tags: ['Secure Code Review', 'Static Analysis'],
        explanation: 'In an industry experiment with a state-of-the-art analyser and real vulnerabilities, average developers did not correctly identify the security warnings and only those with specific experience did better than chance. Experience with the tool more than doubled correct answers, and security experience combined with tool experience nearly tripled them. General development experience alone did not help.'
    },
    {
        setup: 'You read the contribution guidelines of 176 open-source projects for static analysis rules.',
        question: 'How many enforce the analyser on contributions?',
        a: 'Nearly all',
        b: 'About two thirds',
        c: 'About a third',
        e: 'Almost none',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'Two thirds of the 176 projects documented how to use specific static analysers, and only 37 percent enforced their use for new contributions. Among developers, 71 percent said they attend to different warning categories depending on the development context, and most prioritise by team policy and composition rather than by the tool\'s ranking. Documented is not enforced.'
    },
    {
        setup: 'Your codebase carries hundreds of suppression comments silencing analyser warnings.',
        question: 'How many suppress nothing at all?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'About half',
        e: 'Nearly all',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'In the first in-depth study of suppressions, across projects in three languages and four analysers, 50.8 percent of all suppressions affected no warning and were practically useless. Suppressions grew continuously over a project\'s life, and some, including the useless ones, could unintentionally hide future warnings. Common reasons were false positives, poor analyser configuration and misleading messages.'
    },
    {
        setup: 'A colleague assumes every suppression comment marks a false positive the tool got wrong.',
        question: 'What share are false positives?',
        a: 'Nearly every one',
        b: 'About one half',
        c: 'A minor share',
        e: 'Exactly zero cases',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'Across 1,425 open-source Java projects using FindBugs or SpotBugs, false positives accounted for a minor proportion of suppressions, contrary to expectation. A significant number of suppressions introduced technical debt, and others came from misleading suggestions or incorrect assumptions. The finding is from a preprint with few citations, so hold the direction and not the exact share.'
    },
    {
        setup: 'Java developers say choosing between encryption and signatures is easy, but the code keeps breaking.',
        question: 'Where do they actually struggle?',
        a: 'Choosing the concept',
        b: 'Reading the standard',
        c: 'Using the API',
        e: 'Generating the key',
        mmr: 300,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'Triangulating 100 forum posts, 100 repositories and 48 surveyed developers, the study found developers surprisingly confident in selecting the right cryptography concept and struggling to use certain algorithms correctly through APIs they perceive as too low-level. They prefer task-based solutions. The misuse marks the API\'s shape more than the developer\'s competence, which the library designers themselves confirm.'
    },
    {
        setup: 'Your Python service uses a modern crypto library, and a Java team argues misuse rates are universal.',
        question: 'How did Python projects compare?',
        a: 'Same as Java',
        b: 'Worse than Java',
        c: 'Roughly half',
        e: 'No misuse found',
        mmr: 300,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'Static analysis of 895 popular Python projects found 52 percent with at least one cryptographic misuse, well below the rates measured in Java and C, where studies report up to 99 percent. The authors credit the design of some Python crypto libraries, which steer developers away from the parameter choices that produce misuse elsewhere. Language ecosystems differ because their APIs differ.'
    },
    {
        setup: 'You survey open-source maintainers about how they identify threats to their projects.',
        question: 'How do almost all of them do it?',
        a: 'With STRIDE',
        b: 'With formal tools',
        c: 'Ad hoc',
        e: 'Not at all',
        mmr: 300,
        tags: ['Secure Design & Lifecycle', 'Threat Modelling'],
        explanation: 'Interviews with 25 open-source developers found almost all conducting threat modelling in an ad hoc manner, valued for its ease, flexibility and low overhead. Structured methods were seen as adding cost with limited benefit to volunteer, decentralised projects short on security expertise. They do think about threats. They do not use the formal methods the literature recommends.'
    },
    {
        setup: 'Your CFO asks whether a vulnerability reward programme could pay for itself.',
        question: 'What did browser programmes show?',
        a: 'Costlier than hiring',
        b: 'Found few bugs',
        c: 'Cheaper than hiring',
        e: 'Broke even',
        mmr: 300,
        tags: ['Practice Adoption & Governance', 'Bug Bounty'],
        explanation: 'Over three years the Chrome programme cost about 580,000 dollars for 501 bounties and the Firefox programme about 570,000 for 190. The rewards accounted for 28 percent of Chrome\'s and 24 percent of Firefox\'s patched vulnerabilities in security advisories, and both compared favourably to the cost of hiring full-time security researchers. Rewards pay hunters far less than a salary, and most recipients received only one.'
    },
    {
        setup: 'Your bounty programme launched a year ago and valid reports have slowed to a trickle.',
        question: 'What explains the decline?',
        a: 'Bounties too low',
        b: 'Hackers lost interest',
        c: 'Easy bugs exhausted',
        e: 'Platform competition',
        mmr: 300,
        tags: ['Practice Adoption & Governance', 'Bug Bounty'],
        explanation: 'In 35 programmes on one platform, the probability of finding an additional bug decayed fast within each programme, so fast that no realistic increase in reward could match it. Researchers rationally switched to newly launched programmes where a reserve of easy vulnerabilities remained. The decline is the programme working as designed, not a pricing failure, and raising the bounty does not refill the reserve.'
    },
    {
        setup: 'Security leaders are interviewed about where their organisations struggle most.',
        question: 'Which stage did they name?',
        a: 'Finding vulnerabilities',
        b: 'Scanning coverage',
        c: 'Fixing vulnerabilities',
        e: 'Reporting upward',
        mmr: 300,
        tags: ['Practice Adoption & Governance', 'Vulnerability Management'],
        explanation: 'Fifty-three interviews with practitioners in technical and managerial roles found that organisations often struggle with vulnerability remediation rather than discovery, and that discovery itself is hindered by trust, communication, funding and staffing problems rather than by a shortage of findings. Bug bounties were widely perceived as cost-effective replacements for internal teams, a perception the same practitioners\' experience did not bear out.'
    },
];
exports.default = penetrationTesterQuestions;
