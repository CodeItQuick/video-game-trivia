"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const securityAnalystQuestions = [
    {
        setup: 'Your company forces a password change every 90 days, so that anyone who stole one is locked out.',
        question: 'What did large-scale measurement find?',
        a: 'Attackers locked out',
        b: 'Access briefly interrupted',
        c: 'New password derivable',
        e: 'Reuse eliminated',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Passwords'],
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
        e: 'Add a captcha',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Passwords'],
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
        e: 'Identical across methods',
        mmr: 250,
        tags: ['Awareness Training & Behaviour', 'Training'],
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
        e: 'Standard was outdated',
        mmr: 250,
        tags: ['Practice Adoption & Governance', 'Compliance'],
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
        e: 'Every single one',
        mmr: 250,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'Evaluated against real reported vulnerabilities rather than synthetic test suites, static analysers missed ' +
            'roughly half to four fifths of them, and the same tools score well on the synthetic benchmarks they are usually ' +
            'advertised against. A clean run is evidence about the tool\'s rules, not about the code. Running several tools ' +
            'together finds more, at the cost of flagging a great deal more code for someone to read.'
    },
    {
        setup: 'A teammate says installing a password manager will stop the team reusing passwords across sites.',
        question: 'How did measured reuse respond?',
        a: 'Fell very sharply',
        b: 'Fell only slightly',
        c: 'Did not change',
        e: 'Rose only slightly',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Passwords'],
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
        e: 'About four fifths',
        mmr: 250,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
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
        e: 'Slower logins only',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Security Culture'],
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
        e: 'Breach coverage',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Security Culture'],
        explanation: 'Surveys of people under expiration policies found they overwhelmingly rated periodic changes as important ' +
            'to account security, while the researchers noted the supporting evidence is scant. Repetition is what did the ' +
            'work: advice heard often enough gets internalised as true regardless of what backs it. This is worth knowing ' +
            'about your own security beliefs as much as anyone else\'s, since the mechanism does not spare experts.'
    },
    {
        setup: 'Your team ranks vulnerability classes to fix by how often the scanner reports each one.',
        question: 'What does that ordering miss?',
        a: 'Cheapest possible fixes',
        b: 'Newest flaw classes',
        c: 'Rare severe flaws',
        e: 'Duplicate scanner reports',
        mmr: 250,
        tags: ['Practice Adoption & Governance', 'Vulnerability Management'],
        explanation: 'A survey of practitioners found no association between how often a vulnerability class is seen and how ' +
            'damaging it is judged to be. Remote code execution was reported less often than injection flaws and rated far ' +
            'higher in impact. Ordering the queue by frequency therefore sorts by the wrong variable, and the classes it ' +
            'pushes down the list are the rare ones that hurt most when they land.'
    },
    {
        setup: 'Your company turns on an authenticator app for every account. A colleague says leaked passwords still mean compromise.',
        question: 'How did compromise risk change with MFA?',
        a: 'Fell by half',
        b: 'Fell by a quarter',
        c: 'Fell ninety-nine percent',
        e: 'Did not change',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'In a large identity provider\'s own data, accounts with multi-factor authentication enabled were compromised in well under one in ten thousand cases, and the risk fell by about 99 percent even where the password had already leaked. The measurement comes from the vendor and covers accounts already showing suspicious activity, so key the direction and the order of magnitude rather than the decimal.'
    },
    {
        setup: 'Your team must pick a second factor for staff logins. Half want SMS codes because everyone already has a phone.',
        question: 'How do SMS codes compare with an app?',
        a: 'Equally protective',
        b: 'Slightly stronger',
        c: 'Measurably weaker',
        e: 'Only cheaper',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'Dedicated authenticator apps outperformed SMS codes in the same population, though both were vastly better than no second factor at all. The belief that a text message protects as well as an app is common and the data does not support it, but the larger error is having no second factor: the gap between none and SMS dwarfs the gap between SMS and an app.'
    },
    {
        setup: 'A colleague sets up multi-factor authentication on one phone and never adds a recovery option.',
        question: 'What happens when that phone is lost?',
        a: 'Nothing changes',
        b: 'Provider restores access',
        c: 'Account access lost',
        e: 'Factor transfers automatically',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Account Recovery'],
        explanation: 'A study of real Google and Apple account settings found that many users would lose access to their own account on losing a single authentication device, because the second factor and the recovery method sat on the same phone. Turning MFA on is half the configuration. The recovery path needs the same care, and the two providers differed significantly in how well their defaults protected users.'
    },
    {
        setup: 'Everyone completed this year\'s awareness module last month. A phishing simulation goes out next week.',
        question: 'What does completing the module predict?',
        a: 'Far fewer clicks',
        b: 'Somewhat fewer clicks',
        c: 'No measurable difference',
        e: 'Slower click times',
        mmr: 250,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'An eight-month randomised experiment over 19,500 employees found no significant relationship between having recently completed annual cybersecurity awareness training and failing a phishing simulation. A reproduction at a 12,511-employee firm found the same null. The belief that this year\'s module protects this year\'s inbox is widely held and the field data does not support it.'
    },
    {
        setup: 'Six hospitals ran phishing simulations for seven years, sending nearly three million test emails.',
        question: 'How many test emails were clicked?',
        a: 'One in fifty',
        b: 'One in twenty',
        c: 'One in seven',
        e: 'One in three',
        mmr: 250,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'Across 2.97 million simulated emails at six US healthcare institutions, 14.2 percent were clicked, about one in seven, with a median campaign rate of 16.7 percent. Repeated campaigns were associated with lower odds of a later click, though campaigns and other awareness efforts ran together, so that association cannot be read as a training effect on its own.'
    },
    {
        setup: 'Your team compares phishing click rates by how long each employee has worked at the company.',
        question: 'What does each year of tenure do?',
        a: 'Raises them steadily',
        b: 'Leaves them level',
        c: 'Lowers them steadily',
        e: 'Halves them outright',
        mmr: 250,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'In a simulation over about 300,000 employees of one multinational, susceptibility fell by roughly 7 percent for each additional year of tenure and the propensity to report rose by a similar amount. New hires in their first 90 days were markedly more susceptible than tenured staff in a separate multi-organisation dataset. The effect is steady and cumulative, not a single step.'
    },
    {
        setup: 'You ask developers whether they look for security problems when they review a pull request.',
        question: 'What do most say at first?',
        a: 'Always checks',
        b: 'Usually checks',
        c: 'Not spontaneously',
        e: 'Never checks',
        mmr: 250,
        tags: ['Secure Code Review', 'Security Culture'],
        explanation: 'Interviews with ten professional developers and a survey of 182 found that most do not immediately report focusing on security during review. Only after being asked about security do they say they always consider it. Most of their companies provided no security training and still expected reviewers to catch security issues, which developers named as their main obstacle.'
    },
    {
        setup: 'Security bugs slip past review. Your lead proposes a long checklist for every reviewer to work through.',
        question: 'What raised detection most in experiments?',
        a: 'A tailored checklist',
        b: 'A second reviewer',
        c: 'A security prompt',
        e: 'A senior reviewer',
        mmr: 250,
        tags: ['Secure Code Review', 'Secure Coding'],
        explanation: 'In a controlled experiment with 150 developers, simply asking reviewers to focus on security raised the probability of detecting the vulnerability about eightfold. Adding a security checklist on top produced no further significant improvement, even when the checklist was tailored to the change. Attention was the missing ingredient, not guidance, and adding reviewers is a different claim the same literature does not support.'
    },
    {
        setup: 'Your team reviews only some pull requests. A manager asks whether review coverage relates to security bugs.',
        question: 'What did 3,000 GitHub projects show?',
        a: 'No relationship',
        b: 'More bugs reported',
        c: 'Fewer bugs reported',
        e: 'Only quality improved',
        mmr: 250,
        tags: ['Secure Code Review', 'Vulnerability Management'],
        explanation: 'Across 3,126 GitHub projects, code review coverage of pull requests had a significant negative relationship with the number of security bugs reported in a project, alongside the known relationship with defects. The measure is reported issues in an observational dataset, so it says review coverage travels with fewer reported security bugs, not that review caused the difference.'
    },
    {
        setup: 'Your team owns a static analyser licence and almost nobody runs it.',
        question: 'What barrier do developers name most?',
        a: 'Licence cost',
        b: 'Slow scans',
        c: 'False positives',
        e: 'Missing languages',
        mmr: 250,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'Developers interviewed and surveyed about static analysis consistently agree the tools are beneficial and still underuse them. The barriers they name are false positives and the way warnings are presented, not cost or speed. A usability audit of 46 tools found the same gaps from the other side: poor warning messages and almost no fix support.'
    },
    {
        setup: 'You search online for help with your analyser\'s alerts and read the most common questions.',
        question: 'What do developers ask about most?',
        a: 'Fixing alerts',
        b: 'Adding rules',
        c: 'Ignoring alerts',
        e: 'Speeding scans',
        mmr: 250,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'A qualitative analysis of 280 Stack Overflow questions about static analysis alerts found the most prevalent question was how to ignore or filter alerts, followed by how to confirm a false positive. Nearly half the questions showed a communication problem between tool and developer, which is why the first instinct is to silence rather than to fix.'
    },
    {
        setup: 'An analyser alert is confirmed real and its fix is four lines. A colleague expects it fixed this week.',
        question: 'How long do such fixes typically take?',
        a: 'About a week',
        b: 'About a month',
        c: 'About three months',
        e: 'About a year',
        mmr: 250,
        tags: ['Automated Vulnerability Detection', 'Vulnerability Management'],
        explanation: 'In five projects with five or more years of commercial analyser use, between 27 and 50 percent of alerts were actionable and their fixes were small, two to seven lines. Developers still took from 36 to 245 days to fix them, a median of 96. A small fix and a fast fix are different things, and the alert being real does not make it urgent to the people who own the code.'
    },
    {
        setup: 'Your app encrypts user data with a standard library. A teammate says the library makes misuse impossible.',
        question: 'How many apps misuse cryptographic APIs?',
        a: 'Around one tenth',
        b: 'Around one third',
        c: 'The large majority',
        e: 'Almost none',
        mmr: 250,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'Large-scale studies converge: 88 percent of 11,748 Android apps using crypto APIs made at least one mistake in 2013, 95 percent of 10,000 apps and 63 percent of Maven artefacts did in 2018, and 88 percent of 936 Java applications did in 2022. About half of misuses are high severity. The library being standard does not make its use correct.'
    },
    {
        setup: 'A developer\'s encryption code passes every functional test. She concludes it is therefore secure.',
        question: 'How often was that belief wrong?',
        a: 'Almost never',
        b: 'One in fifty',
        c: 'One in five',
        e: 'Every time',
        mmr: 250,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'In a controlled experiment with 256 Python developers across five cryptographic libraries, about 20 percent of functionally correct solutions were believed secure by their authors when they were not. Good documentation and examples helped participants reach functional correctness, and that help did not extend to security. Working encryption and secure encryption are measured differently.'
    },
    {
        setup: 'A security contest scored 94 team projects. You guess most flaws were careless slips.',
        question: 'Which flaws appeared in most projects?',
        a: 'Typos and slips',
        b: 'Copy-paste errors',
        c: 'Concept misunderstandings',
        e: 'Missing tests',
        mmr: 250,
        tags: ['Secure Design & Lifecycle', 'Secure Coding'],
        explanation: 'In the Build It, Break It, Fix It contest, simple mistakes were the least common class, appearing in 21 percent of projects. Vulnerabilities arising from a misunderstanding of a security concept appeared in 78 percent. The teams had baseline security experience, so the finding is about how security goes wrong for people who know some security, not about carelessness.'
    },
    {
        setup: 'Your team picks a popular, active library and assumes its vulnerable dependencies get patched fast.',
        question: 'What did 450 projects show?',
        a: 'Popular fix faster',
        b: 'Active fix faster',
        c: 'Neither predicts handling',
        e: 'Experienced fix faster',
        mmr: 250,
        tags: ['Practice Adoption & Governance', 'Supply Chain'],
        explanation: 'Across 450 Java, Python and Ruby projects scanned after every commit for a year, project activity, popularity and developer experience did not translate into better or worse handling of dependency vulnerabilities. Most known vulnerabilities persisted through the whole observation period, and the ones resolved took three to five months. Popularity is not a patching policy.'
    },
    {
        setup: 'Most open-source maintainers say they support coordinated disclosure, agreeing a fix before going public.',
        question: 'How many vulnerabilities actually follow it?',
        a: 'Nearly all',
        b: 'About three quarters',
        c: 'About half',
        e: 'About a tenth',
        mmr: 250,
        tags: ['Practice Adoption & Governance', 'Disclosure'],
        explanation: 'Over 80 percent of surveyed practitioners supported coordinated vulnerability disclosure, and about 55 percent of vulnerabilities across 8,073 open-source projects followed it in practice. Only 20 percent advocated discussing a vulnerability before disclosure, yet 42 percent were discussed in public issue reports first. Stated preference and observed practice diverged in the same population.'
    },
    {
        setup: 'You file a security issue on an open-source project and want it resolved quickly.',
        question: 'What shortens resolution time most?',
        a: 'A polite tone',
        b: 'Many upvotes',
        c: 'Fast first reaction',
        e: 'Naming a CVE',
        mmr: 250,
        tags: ['Practice Adoption & Governance', 'Disclosure'],
        explanation: 'Across 3,493 security issue reports in 182 GitHub projects, resolution time was significantly shorter when the first reaction to the report was fast and when the report referenced a known vulnerability. Most reports carried no reproduction data and rarely a suggested fix, and a great many stayed pending for a long time. The project\'s first response, not the reporter\'s manners, is the lever.'
    },
    {
        setup: 'An attacker has an employee\'s old password. The company expires passwords every 90 days.',
        question: 'What can the attacker do with it?',
        a: 'Nothing further',
        b: 'Guess randomly',
        c: 'Derive the replacement',
        e: 'Wait it out',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'Measured on real expired-password histories, an attacker holding an old password can efficiently derive its replacement, because people transform the old one in predictable ways. Expiry therefore fails its own stated goal of locking out whoever stole the previous password. The finding assumes the attacker already has the old one, which is exactly the case the policy claims to handle.'
    },
    {
        setup: 'Earlier surveys asked people whether they reuse passwords. A new study watched real logins instead.',
        question: 'How did observed reuse compare?',
        a: 'Much lower',
        b: 'Slightly lower',
        c: 'Higher than reported',
        e: 'About the same',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'In a 154-participant study that observed passwords in their natural habitat, reuse, and especially partial reuse with small modifications, was more prevalent than earlier self-report studies had suggested. Password manager use showed no measured effect on reuse or strength, though manager users were few, so that null is weak. People under-report a habit they know they should not have.'
    },
    {
        setup: 'Staff must satisfy a password policy they call impossible. You look for where the cost shows up.',
        question: 'Where did the cost appear?',
        a: 'Helpdesk tickets only',
        b: 'Nowhere measurable',
        c: 'Time and workarounds',
        e: 'Higher breach rates',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Security Culture'],
        explanation: 'Diary and interview studies in two organisations found unusable password policies imposing measurable productivity costs and driving users into insecure workarounds such as writing passwords down. The cost was measured in time and behaviour, not in breaches, so the finding is about what the policy does to the people, not directly about what it does to the attacker.'
    },
    {
        setup: 'A vendor reports that its awareness course raised test scores by forty percent.',
        question: 'What does that predict about behaviour?',
        a: 'A similar rise',
        b: 'A smaller rise',
        c: 'Little or nothing',
        e: 'A delayed rise',
        mmr: 250,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A meta-analysis of end-user training found a large effect on knowledge and attitudes and a much weaker effect on actual behaviour, one not statistically distinguishable from zero. Behaviour was mostly measured by phishing-click proxies, so the null is about that measure. A test score is a knowledge measure, and knowledge is the thing training reliably moves.'
    },
    {
        setup: 'Your company finished a full awareness programme. Leadership expects phishing susceptibility near zero.',
        question: 'What residual susceptibility is common?',
        a: 'Under one percent',
        b: 'About two percent',
        c: 'Above ten percent',
        e: 'Above fifty percent',
        mmr: 250,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'A systematic review of residual risk after cybersecurity awareness training found post-training phishing susceptibility commonly above 10 percent and knowledge gaps above 30 percent. Thresholds vary by study and by what counts as susceptibility, but the shape holds: training reduces the number and leaves a residue large enough that the programme cannot be the only control.'
    },
    {
        setup: 'A phishing simulation compares employees who received embedded training with those who did not.',
        question: 'How large was the failure-rate gap?',
        a: 'Roughly halved',
        b: 'A third lower',
        c: 'Extremely small',
        e: 'Slightly higher',
        mmr: 250,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'In an eight-month randomised experiment over 19,500 employees, the absolute difference in failure rates between trained and untrained recipients of embedded phishing training was extremely low across a variety of training content. Most users spent minimal time with the material, and for some content types, completing more training instances went with a higher chance of failing later. The gap is not the one the programme is bought for.'
    },
    {
        setup: 'A reviewer flags a security concern on a pull request and the author replies with a thumbs up.',
        question: 'How often does that end unfixed?',
        a: 'Hardly ever at all',
        b: 'About one in twenty',
        c: 'About one in three',
        e: 'Nearly every time',
        mmr: 250,
        tags: ['Secure Code Review', 'Secure Coding'],
        explanation: 'In OpenSSL and PHP, developers attempted to address raised security concerns in 39 to 41 percent of cases. A substantial share, 30 to 36 percent, was merely acknowledged, and 18 to 20 percent went unfixed after disagreement about the solution. Identification in review does not imply remediation, and an acknowledgement is the most common way a real concern ends up shipping.'
    },
    {
        setup: 'You sample twenty thousand review comments from two large open-source communities for security content.',
        question: 'How many were security-related?',
        a: 'About half',
        b: 'About a quarter',
        c: 'About three percent',
        e: 'Under one percent',
        mmr: 250,
        tags: ['Secure Code Review', 'Security Culture'],
        explanation: 'Of 20,995 review comments from OpenStack and Qt selected by keyword search, 614 were security-related, about 3 percent even after the keyword filter. Security defects are not prevalently discussed in code review. Where they were raised, more than half the reviewers offered an explicit fix and developers tended to follow it, so the coverage is thin rather than the reviewing poor.'
    },
    {
        setup: 'Two pull requests wait for review: a small change from a veteran and a large one from a newcomer.',
        question: 'Which is likelier to be vulnerable?',
        a: 'The veteran\'s',
        b: 'Both equally',
        c: 'The newcomer\'s',
        e: 'Neither measurably',
        mmr: 250,
        tags: ['Secure Code Review', 'Risk Management'],
        explanation: 'Across 267,046 review requests in ten open-source projects, changes by less experienced contributors were 1.8 to 24 times more likely to be vulnerable, and vulnerability likelihood rose with the number of lines changed. Experienced contributors still authored the majority of vulnerable changes in absolute terms because they authored most changes. The risk per change, not the count, is what points at the newcomer\'s large diff.'
    },
    {
        setup: 'Three analysers are benchmarked on the same code and a vendor claims its tool is clearly best.',
        question: 'How did per-category recall look?',
        a: 'Consistently high',
        b: 'Vendor tool leads',
        c: 'Often below half',
        e: 'Near perfect',
        mmr: 250,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'When commercial and open static analysers were compared on the same benchmark, they did not differ significantly from one another in their ability to detect security vulnerabilities, and per-category recall was often at or below 50 percent. The tools miss different things in similar amounts. A claim of clear superiority is a claim the head-to-head evidence does not make.'
    },
    {
        setup: 'One analyser passed the C codebase clean. You consider adding a second and a third.',
        question: 'What does each extra analyser buy?',
        a: 'Nothing further found',
        b: 'Fewer total warnings',
        c: 'Fewer missed flaws',
        e: 'Faster scan times',
        mmr: 250,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'On C code, combining multiple static analysers reduced the false negative rate, so fewer real flaws were missed, at the cost of flagging substantially more code for review, since each tool brings its own warnings. A clean run from one tool is a statement about that tool\'s rules, and the second tool reveals how much the first left behind.'
    },
    {
        setup: 'A scanner flags a function. Later, a real vulnerability is confirmed in that same function.',
        question: 'Did the warning describe that vulnerability?',
        a: 'Almost always',
        b: 'Usually yes',
        c: 'Usually not',
        e: 'Never once',
        mmr: 250,
        tags: ['Automated Vulnerability Detection', 'Vulnerability Management'],
        explanation: 'Across 815 vulnerability-contributing commits in 92 C and C++ projects, a single analyser produced warnings in vulnerable functions for 52 percent of commits, but at least 76 percent of the warnings in those functions were irrelevant to the actual vulnerability. A warning on the right function is mostly a coincidence of location. Twenty-two percent of the commits drew no warning at all.'
    },
    {
        setup: 'Developers are surveyed on which security practices they use and how much each helps.',
        question: 'How did perceived impact compare with use?',
        a: 'Matched use closely',
        b: 'Exceeded use',
        c: 'Lagged behind use',
        e: 'Was not measured',
        mmr: 250,
        tags: ['Secure Design & Lifecycle', 'Secure Coding'],
        explanation: 'In a practitioner survey of security in agile development, the perceived security impact of practices was lower than their rate of use would imply. Developers use the practices they know about, and the ones they know about are not the ones they rate most impactful, which points to a selection bias in which practices reach a team. Usage frequency measures familiarity, not value.'
    },
    {
        setup: 'Your secure development model spreads vulnerability detection across requirements, design, coding, testing and release.',
        question: 'Where does detection effort actually concentrate?',
        a: 'Requirements',
        b: 'Design',
        c: 'Testing',
        e: 'Release',
        mmr: 250,
        tags: ['Secure Design & Lifecycle', 'Vulnerability Management'],
        explanation: 'A study of security smells in Python applications found vulnerability detection effort concentrating in the testing phase rather than distributed across the lifecycle, despite the lifecycle-wide guidance of secure development models. It is one language community, so the concentration is observed there and not proven everywhere. The diagram and the practice are different documents.'
    },
    {
        setup: 'Two architects argue for hours over which STRIDE variant will surface more threats.',
        question: 'What did the variant comparison find?',
        a: 'One clearly better',
        b: 'Newer variant wins',
        c: 'No practical difference',
        e: 'Neither works',
        mmr: 250,
        tags: ['Secure Design & Lifecycle', 'Threat Modelling'],
        explanation: 'Human-subject experiments comparing STRIDE variants found that the choice between them had no practical impact on threat elicitation performance, so selection should follow organisational need rather than claimed method superiority. The variants were compared on threats elicited and not on vulnerabilities shipped, which is a boundary the argument about them rarely respects.'
    },
    {
        setup: 'You can afford to automate two repository checks across hundreds of packages.',
        question: 'Which tracked vulnerability count most?',
        a: 'Fuzzing and CI',
        b: 'Signing and SBOM',
        c: 'Maintenance and review',
        e: 'Licence and tokens',
        mmr: 250,
        tags: ['Practice Adoption & Governance', 'Supply Chain'],
        explanation: 'Of the automatically measurable repository practices in npm and PyPI Scorecard data, Maintained, Code Review, Branch Protection and Security Policy had the largest association with vulnerability count. The models explained only 9 to 12 percent of the variance, so the ranking holds and the effect is small. Being maintained and reviewed beat every cryptographic or supply-chain artefact check.'
    },
    {
        setup: 'A supplier answers your security questionnaire with a fresh compliance certificate.',
        question: 'What does the certificate establish?',
        a: 'The system is secure',
        b: 'Flaws are absent',
        c: 'A standard was met',
        e: 'Breaches are unlikely',
        mmr: 250,
        tags: ['Practice Adoption & Governance', 'Compliance'],
        explanation: 'Across payment-card, health and ISO-style standards, compliance is not equivalent to being secure, and adherence alone does not prevent exploitable flaws. Certified organisations have been breached through exactly the systems that passed. A passed audit reflects a point in time and the standard\'s scope, so it tells you what was checked, not what an attacker will find.'
    },
    {
        setup: 'Developers rate how often they see each vulnerability class and how much damage each does.',
        question: 'How did the two ratings relate?',
        a: 'Strongly correlated',
        b: 'Weakly correlated',
        c: 'Not associated',
        e: 'Inversely correlated',
        mmr: 250,
        tags: ['Practice Adoption & Governance', 'Risk Management'],
        explanation: 'In a study of Python security smells, developers\' perceived frequency of a vulnerability class was not associated with its perceived impact. Both are developer ratings rather than measured outcomes. The consequence for prioritisation is direct: a queue ordered by how often something is seen can push the rare, high-impact classes to the bottom.'
    },
];
exports.default = securityAnalystQuestions;
