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
        format: 'standard',
        setup: 'After a full awareness course, 14 percent of employees click the link in a simulated phishing message. Nobody measured the rate before the course. Leadership expected a rate near zero. A systematic review found that phishing susceptibility after training is commonly above 10 percent.',
        question: 'Which conclusion about the 14 percent does the review support?',
        a: 'The course worked, because the rate is close to 10 percent',
        b: 'The course failed, because the rate is above 10 percent',
        c: 'The target was unrealistic, because such rates are common after training',
        e: 'The message was too difficult, because such rates are rare after training',
        mmr: 250,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'The systematic review found phishing susceptibility commonly above 10 percent after awareness training. So a rate of 14 percent is common, and a target near zero does not agree with the evidence. The thresholds vary by study and by what counts as susceptibility, so the review does not give an exact limit for your test. The strongest wrong answer reads 10 percent as a pass mark. The review reports what commonly remains, and not what a good course reaches. The rate also does not show that the course worked, because nobody measured the rate before it. Measure before and after a course, and plan other controls for the risk that remains.',
        intent: {
            learningObjective: 'Interpret a click rate after awareness training against the susceptibility that commonly remains.',
            assessmentType: 'evidence-interpretation',
            intendedAudience: 'a security analyst',
            requiredKnowledge: ['what a simulated phishing message is'],
            essentialContext: ['the rate after the course is 14 percent', 'nobody measured the rate before the course', 'leadership expected a rate near zero', 'the review found susceptibility commonly above 10 percent'],
            misconceptionTested: 'a full awareness course brings phishing susceptibility near zero',
            evidenceClaimIds: ['security-20'],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'A rate near the number in the review shows that the course had an effect.',
                    whyPlausible: 'The result looks normal beside the review, and normal sounds like success.',
                    whyIncorrect: 'Nobody measured the rate before the course, so the 14 percent can be the same as before.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'The 10 percent in the review is a limit that a good course stays below.',
                    whyPlausible: 'Security reports often use a threshold as a pass mark.',
                    whyIncorrect: 'The review reports that rates above 10 percent are common after training. It does not set a target.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'Trained employees rarely click, so a high rate comes from the test.',
                    whyPlausible: 'The difficulty of a simulated message does change the click rate.',
                    whyIncorrect: 'The review found such rates commonly after training, so the rate gives no sign of an unusual message.',
                    isInvented: true,
                },
            ],
        },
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
    {
        setup: 'National guidance dropped mandatory password expiry in 2020. You survey companies three years later.',
        question: 'How many still required it?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'About half',
        e: 'Nearly all',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Compliance'],
        explanation: 'German companies surveyed in 2023, three years after the federal office withdrew its recommendation for periodic expiry, still required it in roughly half of cases. Other national contexts were not measured. A withdrawn recommendation does not withdraw the policy it created, and the belief that expiry improves security survives the guidance that once carried it.'
    },
    {
        setup: 'Your pilot asks thirty people to set up five different second-factor methods for the first time.',
        question: 'Which methods caused setup trouble?',
        a: 'All of them',
        b: 'None of them',
        c: 'Token and OTP',
        e: 'SMS only',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'In the laboratory half of the study, 30 participants set up five common two-factor methods and in general found them easy to set up. A few experienced difficulty with a hardware token and with a one-time-password app. The two-week daily-use half found all five methods rated highly usable, so the friction concentrates at setup for two methods rather than in daily use.'
    },
    {
        setup: 'You review how staff configured their consumer accounts: second factor on the phone, recovery code nowhere.',
        question: 'What is the main risk in that setup?',
        a: 'Weaker passwords',
        b: 'Phishing exposure',
        c: 'Permanent lockout',
        e: 'Slower logins',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Account Recovery'],
        explanation: 'A study of real account settings found many users would miss access to their accounts on losing a single authentication device, because every factor and recovery route ran through it. Security and accessibility are configured together: a setup that keeps an adversary out while keeping the owner in needs a recovery option the owner has not lost along with the phone.'
    },
    {
        setup: 'A meta-analysis pools end-user cybersecurity training studies and reports effect sizes.',
        question: 'Where was the effect large?',
        a: 'On behaviour',
        b: 'On incidents',
        c: 'On knowledge',
        e: 'Nowhere',
        mmr: 250,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'The meta-analysis found a large positive effect of training on knowledge and attitudes, measured shortly after training. The same analysis found the effect on behaviour much weaker and not distinguishable from zero. Training reliably teaches. Whether the teaching changes what people do is the question the strong effect does not answer.'
    },
    {
        setup: 'Researchers sent staff a series of spear-phishing emails and served training to whoever clicked.',
        question: 'How did most participants behave across emails?',
        a: 'Improved steadily',
        b: 'Clicked at random',
        c: 'All or none',
        e: 'Improved after training',
        mmr: 250,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'Across three trials, many participants either clicked every link or none, regardless of whether they had received training, and message framing had no significant effect. The behaviour was consistent within a person rather than shaped by the intervention. The study could not even test its framing hypothesis properly, because employees failed to read the training materials.'
    },
    {
        setup: 'Your simulation results differ sharply between departments even though everyone had the same training.',
        question: 'What did the enterprise study find?',
        a: 'Departments were identical',
        b: 'Purely random variation',
        c: 'Real unit differences',
        e: 'Uneven training gaps',
        mmr: 250,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'In a controlled experiment across about 5,000 employees of one financial institution, phishing click-through rates varied between business units, and personalised phrasing raised engagement with the simulation. The timing of training before the email did not significantly change the rate. Where someone works predicted their clicking better than when they were trained.'
    },
    {
        setup: 'You enable a general-purpose AI code reviewer and seed a pull request with an injection flaw.',
        question: 'What did such assistants usually do?',
        a: 'Flagged the injection',
        b: 'Blocked the merge',
        c: 'Commented on style',
        e: 'Requested tests',
        mmr: 250,
        tags: ['Secure Code Review', 'AI Assistants'],
        explanation: 'An evaluation of a general-purpose AI code review assistant on seeded flaws found it frequently missing critical vulnerability classes such as injection and cross-site scripting, and directing its feedback at style and typographical issues instead. The finding is about one product generation in 2025. A reviewer that talks about formatting is not a control against injection.'
    },
    {
        setup: 'Two developers triage scanner warnings. One has used the scanner before and one has security experience too.',
        question: 'How did their accuracy compare with novices?',
        a: 'About the same',
        b: 'Only slightly better',
        c: 'Two to three times',
        e: 'Ten times better',
        mmr: 250,
        tags: ['Secure Code Review', 'Static Analysis'],
        explanation: 'In an industry experiment with real vulnerabilities, specific experience with the analyser more than doubled the number of correctly identified security warnings, and security experience combined with tool experience almost tripled it. Average developers without either did no better than chance. The skill that reads a warning correctly is specific, and it is not the same thing as seniority.'
    },
    {
        setup: 'Reviewers raise a security concern and the author disagrees about how to fix it.',
        question: 'How often does the concern then ship unfixed?',
        a: 'Hardly ever at all',
        b: 'About one in twenty',
        c: 'About one in five',
        e: 'Nearly every time',
        mmr: 250,
        tags: ['Secure Code Review', 'Secure Coding'],
        explanation: 'In OpenSSL and PHP, 18 to 20 percent of raised security concerns went unfixed because the developer and reviewer disagreed about the solution, and another 30 to 36 percent were merely acknowledged. Only 39 to 41 percent drew an attempt to address them. A disagreement about the fix is one of the two main routes by which an identified weakness reaches release.'
    },
    {
        setup: 'A junior developer hits a wall of analyser alerts and goes online for help.',
        question: 'What kind of problem do most such questions show?',
        a: 'Missing features',
        b: 'Licensing confusion',
        c: 'Communication failure',
        e: 'Slow performance',
        mmr: 250,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'Of 280 Stack Overflow questions about static analysis alerts, 44.6 percent indicated a communication challenge between the tool and the developer, consistent with notification communication theory. The most common question was how to ignore or filter alerts, followed by how to validate a false positive. The tool said something, and the developer could not tell what it wanted.'
    },
    {
        setup: 'You shortlist analysers and ask each vendor how the tool uses what a developer already knows about the code.',
        question: 'How commonly is that supported?',
        a: 'Most',
        b: 'Half',
        c: 'Rarely',
        e: 'All',
        mmr: 250,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'The usability audit of 46 static analysis tools found the integration of user knowledge strongly neglected, even though it could improve the handling of false positives and tune results to the developer. More than half gave poor warning messages and about three quarters offered hardly any fix support. The developer knows things about the code that the tool has no way to be told.'
    },
    {
        setup: 'You must choose one static analyser and the vendors each claim superior detection.',
        question: 'What does the head-to-head evidence support?',
        a: 'One clear leader',
        b: 'Commercial tools lead',
        c: 'No significant difference',
        e: 'Open tools lead',
        mmr: 250,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'Compared on the same benchmark, static analysis tools did not differ significantly from one another in detecting security vulnerabilities, and per-category recall was often at or below 50 percent. The tools were commercial and open offerings from the mid-2010s and 2020s, not a single vendor. The choice is legitimately about cost, integration and noise, because detection does not separate them.'
    },
    {
        setup: 'A scan of open-source Java projects flags most cryptographic API uses as misuses. You brace for many critical bugs.',
        question: 'What did maintainer feedback reveal?',
        a: 'Every misuse severe',
        b: 'Misuses were false',
        c: 'Severity varies widely',
        e: 'Maintainers disagreed',
        mmr: 250,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'About 85 percent of cryptographic API uses in hundreds of open-source Java projects were misuses, and discussing them with maintainers showed not every misuse has severe consequences. Developers pointed out that security caveats in API documentation are rare, that misuses often originate in third-party code, and that context matters. Blindly blaming developers for the misuse rate leads to the wrong conclusion.'
    },
    {
        setup: 'A developer pastes a forum answer into production and says checking it for security is someone else\'s job.',
        question: 'How common was that stance?',
        a: 'Unheard of',
        b: 'Universal',
        c: 'Held by some',
        e: 'Held by all seniors',
        mmr: 250,
        tags: ['Secure Design & Lifecycle', 'Secure Coding'],
        explanation: 'Among authors of repositories that had cloned insecure Stack Overflow snippets, some believed ensuring security was not, or should not be, their responsibility, while the majority admitted they lacked the knowledge to validate what they imported and some trusted their own skills, perhaps mistakenly. The stance exists and is a minority. The knowledge gap is the majority.'
    },
    {
        setup: 'Java developers are asked what kind of cryptography support they want from their tools.',
        question: 'What did they ask for?',
        a: 'Lower-level control',
        b: 'More algorithms',
        c: 'Task-based solutions',
        e: 'Faster primitives',
        mmr: 250,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'Across forum posts, repositories and a survey of 48 developers, the Java cryptography APIs were perceived as too low-level and developers preferred task-based solutions: encrypt this file, store this password, rather than assemble a cipher from primitives and modes. They felt confident choosing between concepts and struggled with the assembly. The request is for the API to know the task.'
    },
    {
        setup: 'Your testers find few vulnerabilities before release while external hackers find many after it.',
        question: 'What mainly separates the two groups?',
        a: 'Their discovery process',
        b: 'Their tool budgets',
        c: 'Their security knowledge',
        e: 'Their system access',
        mmr: 250,
        tags: ['Practice Adoption & Governance', 'Vulnerability Management'],
        explanation: 'Interviews with 25 testers and hackers found the two groups follow similar vulnerability-discovery processes and get different results largely because of differing experience and therefore differing knowledge of security concepts. The recommendation was better security training for testers and better communication between hackers and developers. The gap is what each group knows to look for, not how they look.'
    },
    {
        setup: 'You want more teams to use secure development practices and can invest in training, ease of use or evidence of effectiveness.',
        question: 'Which factor correlated with practice use?',
        a: 'Perceived ease',
        b: 'Perceived effectiveness',
        c: 'Training received',
        e: 'Management pressure',
        mmr: 250,
        tags: ['Practice Adoption & Governance', 'Training'],
        explanation: 'In an IBM case study and a practitioner survey, training was positively correlated with the use of security practices, while perceived ease of use and perceived effectiveness were not consistently correlated with it. This is correlation, not a trial. Teams use the practices they were taught, not the ones they believe are easy or effective, which is a different lever from persuasion.'
    },
    {
        setup: 'You read thousands of security issue reports on GitHub to see what reporters include.',
        question: 'What did most reports lack?',
        a: 'A severity rating',
        b: 'A polite tone',
        c: 'Reproduction data',
        e: 'A CVE identifier',
        mmr: 250,
        tags: ['Practice Adoption & Governance', 'Disclosure'],
        explanation: 'Across 3,493 security issue reports in 182 projects, only a small subset included reproducibility data, a potential fix was rarely suggested, and there was no hint of how the reporter had spotted the issue. Reports were resolved faster over the years and filed earlier in development, and a fast first reaction shortened resolution most. The reporter\'s omission and the maintainer\'s delay compound.'
    },
    {
        setup: 'Your new password rules ban dictionary words. A colleague expects users to stop building passwords from birthdays and pet names.',
        question: 'What happened to personal information use?',
        a: 'It disappeared',
        b: 'It fell sharply',
        c: 'It did not fall',
        e: 'It was banned too',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'After one university imposed restrictive composition rules, passwords grew less similar to dictionary words, but the use of personally meaningful information did not fall, and neither did recycling passwords across systems. Both were measured by self-report. The rules act on characters, and a birthday with a symbol appended satisfies them while staying guessable to anyone who knows the user.'
    },
    {
        setup: 'You try to hijack your own test account on 208 popular sites with an obviously suspicious login.',
        question: 'How many sites blocked the attempt?',
        a: 'Nearly all',
        b: 'About half',
        c: 'About a fifth',
        e: 'None of them',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'Of 208 sites in the Tranco top 5,000 that support account creation, only 22.12 percent blocked an obvious account hijacking attempt through risk-based authentication, and 42.31 percent supported any form of multi-factor authentication. Most sites offered neither. Creating accounts through a single-sign-on provider that has both would raise the blocking rate to about 73 percent.'
    },
    {
        setup: 'You ask users why frequent password changes matter. They are certain, and nobody can say why.',
        question: 'What does the study call that certainty?',
        a: 'Informed judgement',
        b: 'Learned from breaches',
        c: 'Internalised advice',
        e: 'Peer imitation',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Security Culture'],
        explanation: 'Users studied under password expiry policies had internalised repeated security advice as important even when the evidence supporting it was scant. The certainty was a product of the advice being repeated, not of anything the users had seen happen. The population and the advice were both about expiry, and the mechanism is the reason retired advice outlives its retirement.'
    },
    {
        setup: 'A vendor offers a one-off phishing simulation with a training page for whoever clicks.',
        question: 'What did the review say a single delivery lacks?',
        a: 'More realistic lures',
        b: 'Senior management sponsorship',
        c: 'Adaptation and reinforcement',
        e: 'Formal legal sign-off',
        mmr: 250,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'A review of simulation-based phishing training found it reduces susceptibility most when it is adaptive, behaviour-aware and reinforced over time rather than delivered once. Adaptive means the next simulation is shaped by the last click. A single campaign with a landing page is the design the review found weakest, and the landing page content is not where the effect comes from anyway.'
    },
    {
        setup: 'Your awareness module scores well on a knowledge test in every format you tried.',
        question: 'What does that predict about formats and behaviour?',
        a: 'Formats are equivalent',
        b: 'Behaviour also equal',
        c: 'Formats may differ',
        e: 'Behaviour unaffected',
        mmr: 250,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A study comparing three delivery methods found them close to equivalent for raising knowledge, but differing for changing behaviour and for shifting attitudes. Equal knowledge scores therefore say nothing about equal behaviour. If a programme is judged by what people do, the format is a lever that showed a difference, and the knowledge test cannot see it.'
    },
    {
        setup: 'Six hospitals ran phishing campaigns with office, personal and IT-themed emails for seven years.',
        question: 'What did the click rate look like?',
        a: 'Under one percent',
        b: 'About five percent',
        c: 'About fourteen percent',
        e: 'About forty percent',
        mmr: 250,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'Across 95 campaigns and 2,971,945 simulated emails at six US healthcare institutions, 422,062 were clicked, 14.2 percent. Median institutional rates ranged from 7.4 to 30.7 percent. Repeated campaigns were associated with lower odds of a later click, though campaigns and other awareness efforts ran together, so that association is confounded.'
    },
    {
        setup: 'A Chromium change is a bug fix and the two developers have reviewed each other many times before.',
        question: 'What did those conditions do?',
        a: 'Lowered detection odds',
        b: 'Changed nothing',
        c: 'Raised detection odds',
        e: 'Slowed the review',
        mmr: 250,
        tags: ['Secure Code Review', 'Risk Management'],
        explanation: 'In the case-control study of 890 Chromium OS reviews, reviewing a bug fix and a higher number of prior mutual reviews between the two developers both raised the odds that a security defect was identified, as did time spent on the review. Familiarity between the pair helped. The number of directories touched, the reviewer\'s total load and the file\'s prior commits worked against detection.'
    },
    {
        setup: 'A tool proposes a wrong security patch. A reviewer is told it came from a security-specialised tool.',
        question: 'What happened to the wrong patch\'s acceptance?',
        a: 'It fell',
        b: 'It was unchanged',
        c: 'It rose',
        e: 'It was rejected outright',
        mmr: 250,
        tags: ['Secure Code Review', 'Tooling'],
        explanation: 'Among 72 reviewers judging automated repair patches, the number who switched to adopting a patch was significantly higher after being told it came from a security tool, irrespective of the patch\'s correctness. None of the patches actually came from such a tool. The label carried trust that the code had not earned, which is the folklore the study measured directly.'
    },
    {
        setup: 'You can assign a file either to five general reviewers or to one who has fixed vulnerabilities before.',
        question: 'Which choice did the Chromium data favour?',
        a: 'Five general reviewers',
        b: 'Either equally',
        c: 'The experienced one',
        e: 'Neither helps',
        mmr: 250,
        tags: ['Secure Code Review', 'Risk Management'],
        explanation: 'Across 159,254 Chromium reviews, files reviewed by more developers were more likely to be vulnerable, even after accounting for size, while files reviewed by developers with prior vulnerability-fixing experience were less likely to be. The risk factors were lack of security experience and lack of collaborator familiarity. One reviewer who has fixed a vulnerability beat a crowd who had not.'
    },
    {
        setup: 'A commercial analyser flags an issue with a four-line fix in a project that has used the tool for years.',
        question: 'How large were such fixes typically?',
        a: 'Rewrites of whole files',
        b: 'Dozens of changed lines',
        c: 'Two to seven lines',
        e: 'A single character',
        mmr: 250,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'In Linux, Firefox, Samba, Kodi and Ovirt-engine, the fixes for actionable Coverity alerts were generally low in complexity, two to seven lines of change in the affected file with a median of four. Developers still took a median of 96 days to make them. The fix being small tells you nothing about when it happens.'
    },
    {
        setup: 'A colleague plans to delete every warning suppression in a Java project, assuming they hide only false positives.',
        question: 'What does the suppression study warn?',
        a: 'They hide nothing',
        b: 'They are all correct',
        c: 'Many hide real debt',
        e: 'They expire anyway',
        mmr: 250,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'Across 1,425 Java projects using FindBugs or SpotBugs, false positives were a minor share of suppressions, and a significant number introduced technical debt, suggesting disregard for code quality or a lack of tool guidance. Removing them reveals real problems rather than noise. The finding comes from a preprint with few citations, so hold the direction and expect the number to move.'
    },
    {
        setup: 'Your scanner\'s marketing quotes a detection rate from a well-known synthetic test suite.',
        question: 'What does that rate tell you about your code?',
        a: 'Transfers directly over',
        b: 'Transfers roughly over',
        c: 'Little about it',
        e: 'Underestimates your exposure',
        mmr: 250,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'Static application security testing tools perform well on synthetic benchmarks and miss the large majority of vulnerabilities in real-world code carrying known CVEs, with the miss rate depending on the vulnerability class. The suite was written by people who know what the tool checks. Real code was not, so the quoted rate measures the tool against its own kind of test.'
    },
    {
        setup: 'You raise a crypto misuse issue on a Java project. The maintainer says the flawed call is in a dependency.',
        question: 'How common was that reply?',
        a: 'Never once given',
        b: 'Rare and dismissed',
        c: 'A recurring theme',
        e: 'Given every time',
        mmr: 250,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'When researchers opened issues on hundreds of Java projects to discuss detected cryptographic misuses, developer feedback repeatedly noted that misuses can originate in third-party code, that security caveats in API documentation are rare, and that the context of a call matters. About 85 percent of API uses were misuses and not all were severe. The origin in a dependency is a recurring reply, not an excuse.'
    },
    {
        setup: 'You design a secure-coding course and must choose between drilling careful typing and teaching what security mechanisms are for.',
        question: 'Which addresses the more common flaw class?',
        a: 'Careful typing',
        b: 'Both equally',
        c: 'Mechanism understanding',
        e: 'Neither matters',
        mmr: 250,
        tags: ['Secure Design & Lifecycle', 'Secure Coding'],
        explanation: 'Across 94 contest projects analysed over six months, simple mistakes appeared in 21 percent and vulnerabilities from misunderstanding a security concept in 78 percent. The teams had baseline security experience. A course that drills care addresses the smaller class. The larger class is conceptual, and the contest data says that is where experienced people fail.'
    },
    {
        setup: 'Your Android app uses a cryptographic API. A teammate says the 2013 misuse figures no longer apply.',
        question: 'What did later measurements show?',
        a: 'Misuse largely eliminated',
        b: 'Misuse roughly halved',
        c: 'Misuse still widespread',
        e: 'Misuse roughly doubled',
        mmr: 250,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'In 2013, 88 percent of Android apps using cryptographic APIs made at least one mistake. In 2018, 95 percent of 10,000 Android apps and 63 percent of 204,788 Maven artefacts contained at least one misuse, and in 2022, 88 percent of 936 Java applications did. The rate held across a decade of studies. The library being standard and the year being later did not make the use correct.'
    },
    {
        setup: 'You want your testers to find the vulnerabilities that outside hackers currently find after release.',
        question: 'What did the interview study recommend?',
        a: 'New test tools',
        b: 'More test time',
        c: 'Security training',
        e: 'Larger test teams',
        mmr: 250,
        tags: ['Practice Adoption & Governance', 'Training'],
        explanation: 'Interviews with 25 testers and hackers found the two groups follow similar processes and get different results largely through differing experience and knowledge of security concepts. The recommendations were improved security training for testers, better communication between hackers and developers, and smarter bounty policies. The gap is knowledge, so the remedy is teaching, not tooling.'
    },
    {
        setup: 'Two companies in the same sector are both certified compliant. One is breached.',
        question: 'What did the comparison studies find?',
        a: 'Compliance prevents breaches',
        b: 'Compliance causes breaches',
        c: 'Compliance does not decide',
        e: 'Certification was fake',
        mmr: 250,
        tags: ['Practice Adoption & Governance', 'Compliance'],
        explanation: 'Studies comparing compliant companies that were breached with compliant ones that were not, across payment-card, health and mandatory-standard settings, found compliance is not equivalent to security and adherence alone does not prevent exploitable flaws. A certificate records that a standard was met at a point in time, within the standard\'s scope. What decides the breach lies outside both.'
    },
    {
        setup: 'You sort the vulnerability backlog by how often each class turns up in scans and fix from the top.',
        question: 'What class does that ordering push down?',
        a: 'The most common',
        b: 'The cheapest to fix',
        c: 'Rare but severe',
        e: 'Already fixed',
        mmr: 250,
        tags: ['Practice Adoption & Governance', 'Risk Management'],
        explanation: 'Developers\' perceived frequency of a vulnerability class was not associated with its perceived impact, so prioritising by how often something is seen can miss high-impact classes. Both ratings are perceptions, not measured outcomes. The classes that hurt most when they land are the ones a frequency-sorted queue never reaches.'
    },
    {
        setup: 'A manager says users hate password expiry so much that they sabotage it with trivial passwords.',
        question: 'What did interviews with such users find?',
        a: 'Widespread deliberate sabotage',
        b: 'Trivial throwaway replacements',
        c: 'Similar coping as before',
        e: 'Total system abandonment',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'Interview and survey work on users under password expiry policies found they did not adopt markedly less secure coping behaviours, while the replacement passwords were no stronger than the ones they replaced, by guessability estimates. The dramatic story of sabotage did not appear. The undramatic finding did: effort spent and nothing bought.'
    },
    {
        setup: 'A colleague argues that requiring a symbol and a digit makes passwords harder to crack than making them longer.',
        question: 'Which policy did the studies find stronger?',
        a: 'Symbol and digit',
        b: 'Both the same',
        c: 'Longer minimum',
        e: 'Neither helped',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'Lab and online studies of password policy variants found that policies emphasising length, with minimums of 12 to 16 characters, produced passwords both stronger and more usable than policies emphasising character-class complexity. Symbols and digits get appended in predictable places. Length is what raises the guess count, and it does so without the workarounds complexity rules provoke.'
    },
    {
        setup: 'You are asked why so many companies still expire passwords years after official guidance stopped recommending it.',
        question: 'What does the company survey suggest?',
        a: 'New evidence for expiry',
        b: 'Legal requirement',
        c: 'Policies outlive guidance',
        e: 'Guidance was reversed',
        mmr: 250,
        tags: ['Passwords & Authentication', 'Compliance'],
        explanation: 'Three years after German federal guidance withdrew its recommendation for periodic password expiry, roughly half of surveyed companies still required it. No new evidence appeared and the guidance was not reversed. Policies written under old advice outlive the advice, carried by the belief the advice once created, which is the folklore this question\'s wrong answers encode.'
    },
    {
        setup: 'After training, staff say they now take security more seriously. You want to know whether that attitude change is real.',
        question: 'What did the meta-analysis say about attitudes?',
        a: 'Largely unchanged',
        b: 'Slightly improved',
        c: 'Strongly improved',
        e: 'Somewhat worsened',
        mmr: 250,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A meta-analysis of end-user cybersecurity training found a large positive effect on knowledge and attitudes, measured shortly after training. The attitude change staff report is real and measurable. The same analysis found the effect on behaviour much weaker and not distinguishable from zero, so the attitude is not itself evidence that anyone will click less.'
    },
    {
        setup: 'Your repeat clickers finish mandatory retraining. The next campaign runs.',
        question: 'How did they compare with everyone else?',
        a: 'Now the same',
        b: 'Now better',
        c: 'Still worse',
        e: 'Not measured',
        mmr: 250,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'At one US healthcare system, employees who had clicked at least five of twenty simulations were sent to mandatory training after campaign fifteen. Click rates fell for everyone over the campaigns, but the programme did not have a substantial impact and the offenders remained more likely to click than the rest. The retraining did not close the gap it was bought to close.'
    },
    {
        setup: 'You want to predict how many staff will fall for a particular simulated phishing email before you send it.',
        question: 'What did the large study build for that?',
        a: 'A tenure lookup',
        b: 'A department ranking',
        c: 'A predictive model',
        e: 'A vendor benchmark',
        mmr: 250,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'With 31,000 participants and 144 simulated attacks, researchers built a machine learning model that predicts how many people would fall for a simulation from structural and language features of the email, so implementers can estimate a lure\'s convincing power before sending it. The same data showed two thirds of users never fell for a credential phish, pointing training at individuals.'
    },
    {
        setup: 'Your team considers dropping human review for security because scanners cover the common weaknesses.',
        question: 'What did two large projects show reviewers can do?',
        a: 'Catch a few types',
        b: 'Catch nothing new',
        c: 'Raise most weakness types',
        e: 'Only catch style',
        mmr: 250,
        tags: ['Secure Code Review', 'Secure Coding'],
        explanation: 'Across 135,560 review comments in OpenSSL and PHP, reviewers raised security concerns in 35 of 40 coding weakness categories, so review is a viable security control and not only a quality one. The reach is broad and uneven, with some weaknesses tied to past vulnerabilities discussed less than expected. The scanner\'s rules and the reviewer\'s reach are different coverage.'
    },
    {
        setup: 'You budget for an AI reviewer instead of a security reviewer because it comments on every pull request.',
        question: 'What did evaluation find about its security coverage?',
        a: 'Comprehensive',
        b: 'Strong on injection',
        c: 'Misses critical classes',
        e: 'Equal to humans',
        mmr: 250,
        tags: ['Secure Code Review', 'AI Assistants'],
        explanation: 'A 2025 evaluation of a general-purpose AI code review assistant on seeded flaws found it frequently missing critical vulnerability classes such as injection and cross-site scripting, and directing feedback at style and typographical issues instead. The finding is about that product generation. Comment volume on every pull request is not security coverage.'
    },
    {
        setup: 'Only a third of your pull requests get a review. You wonder whether the unreviewed ones carry more security bugs.',
        question: 'What does the large observational study predict?',
        a: 'No difference',
        b: 'Fewer bugs unreviewed',
        c: 'More bugs unreviewed',
        e: 'Cannot be estimated',
        mmr: 250,
        tags: ['Secure Code Review', 'Vulnerability Management'],
        explanation: 'Across 3,126 GitHub projects, code review coverage of pull requests had a significant negative relationship with the number of security bugs reported in a project. Lower coverage travels with more reported security bugs. The data is observational and the outcome is reported issues, so it is an association at scale rather than a measured effect of reviewing any one request.'
    },
    {
        setup: 'You pick a static analyser by the vulnerability categories it claims to detect.',
        question: 'How often did tools reach half recall in a category?',
        a: 'In every category',
        b: 'In most categories',
        c: 'Often not',
        e: 'Never',
        mmr: 250,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'Compared on one benchmark, static analysis tools did not differ significantly from one another in detecting security vulnerabilities, and per-category recall was often at or below 50 percent. A category the tool claims to detect is a category it finds some of the time. The claim lists what the rules aim at, not what fraction of real instances they hit.'
    },
    {
        setup: 'You interview twenty developers about why they do not run the static analyser the company pays for.',
        question: 'What did they say about its value?',
        a: 'Not worth using',
        b: 'Actively harmful',
        c: 'Beneficial, still unused',
        e: 'Only for juniors',
        mmr: 250,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'In interviews with 20 developers, all felt static analysis use was beneficial, and the tools were still underused. False positives and the way warnings are presented were the barriers they named, among others. Nobody needed convincing that the tool was worth running. What they needed was for running it to cost less attention than it did.'
    },
    {
        setup: 'You look at what developers ask online after receiving a static analysis alert they doubt.',
        question: 'What was the second most common question?',
        a: 'How to escalate the alert',
        b: 'How to fix the finding',
        c: 'How to confirm a false positive',
        e: 'How to disable the tool',
        mmr: 250,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'Among 280 Stack Overflow questions about static analysis alerts, the most prevalent asked how to ignore and filter alerts, and the next most common asked how to validate false positives. Nearly half showed a communication challenge between the tool and the developer. The alert arrives and the developer\'s first two questions are how to make it go away and how to prove it was wrong.'
    },
    {
        setup: 'Your Java developers can name the right cryptographic primitive for a task but ship insecure code anyway.',
        question: 'What did the multi-source study call the gap?',
        a: 'A concept gap',
        b: 'A training gap',
        c: 'An API usability gap',
        e: 'A motivation gap',
        mmr: 250,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'Triangulating forum posts, repositories and a survey of 48 developers, the study found Java developers surprisingly confident in selecting the right cryptography concepts and struggling to use certain algorithms correctly through APIs they perceived as too low-level, preferring task-based solutions. The gap sits between knowing the concept and driving the API, and it is the API the study points at.'
    },
    {
        setup: 'You port a service from Java to Python and a colleague warns the crypto misuse rate will follow you.',
        question: 'What did the Python measurement suggest?',
        a: 'Rate follows the developer',
        b: 'Rate was higher',
        c: 'Rate was much lower',
        e: 'Rate unmeasurable',
        mmr: 250,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'Static analysis of 895 popular Python projects found 52 percent with at least one cryptographic misuse, well below Java and C rates approaching 99 percent, and the authors credited the design of some Python crypto libraries. The rate tracks the library more than the developer. Whether the port inherits the misuse depends on which library the Python service uses.'
    },
    {
        setup: 'A scan says 85 percent of a project\'s crypto API uses are misuses. You plan to file them all as critical.',
        question: 'What did maintainer discussion recommend instead?',
        a: 'File all as critical',
        b: 'File none',
        c: 'Weigh severity and context',
        e: 'Blame the developers',
        mmr: 250,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'When researchers discussed detected cryptographic misuses with the maintainers of hundreds of Java projects, they learned that not every misuse has severe consequences, that misuses often originate in third-party code, and that the context of a call should be taken into account. About 85 percent of uses were misuses. The authors concluded that blindly blaming developers leads to erroneous conclusions.'
    },
    {
        setup: 'A team is convinced a practice is effective and easy, yet nobody uses it.',
        question: 'What did the case study say drives use?',
        a: 'Perceived effectiveness',
        b: 'Perceived ease',
        c: 'Training received',
        e: 'Peer adoption',
        mmr: 250,
        tags: ['Practice Adoption & Governance', 'Training'],
        explanation: 'In an IBM case study and a practitioner survey, training was positively correlated with the use of security practices, while perceived ease of use and perceived effectiveness were not consistently correlated with it. This is correlation, not a trial. A team that believes in a practice and was never taught it behaves like a team that does not believe in it.'
    },
    {
        setup: 'Developers are blamed for a vulnerability. You ask them what stopped secure practice on that project.',
        question: 'What did surveyed developers point to?',
        a: 'Their own indifference',
        b: 'Missing tools',
        c: 'Missing process support',
        e: 'Deadline pressure alone',
        mmr: 250,
        tags: ['Practice Adoption & Governance', 'Security Culture'],
        explanation: 'A survey of 123 employed North American developers found them self-motivated toward software security, with the majority not dismissing it, and the real issues frequently stemming from a lack of organisational or process support for handling security throughout development tasks. Holding the individual responsible aims the correction at the part of the system the data says is not the problem.'
    },
    {
        setup: 'You estimate how much of a browser vendor\'s patched vulnerabilities came from outside reward hunters.',
        question: 'What share did the programmes account for?',
        a: 'Under five percent',
        b: 'About a tenth',
        c: 'About a quarter',
        e: 'Over half',
        mmr: 250,
        tags: ['Practice Adoption & Governance', 'Bug Bounty'],
        explanation: 'Over three years, 28 percent of Chrome\'s and 24 percent of Firefox\'s patched vulnerabilities appearing in security advisories were the result of vulnerability reward programme contributions. The programmes cost roughly 580,000 and 570,000 dollars and compared favourably to hiring full-time security researchers. A quarter of the patched surface, bought for less than two salaries a year.'
    },
];
exports.default = securityAnalystQuestions;
