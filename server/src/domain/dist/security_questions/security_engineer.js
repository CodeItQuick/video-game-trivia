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
    },
    {
        setup: 'You add composition rules to stop staff using dictionary words in passwords.',
        question: 'What did the rules fail to reduce?',
        a: 'Dictionary words',
        b: 'Short passwords',
        c: 'Personal information',
        e: 'Common patterns',
        mmr: 350,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'After one university introduced a restrictive composition policy, passwords became less similar to dictionary words, which is what the rules target. The rules did not reduce the use of personally meaningful information or the recycling of passwords across systems, both measured by self-report. Composition rules constrain the characters and leave the habits that make a password guessable untouched.'
    },
    {
        setup: 'You audit 208 popular websites for multi-factor authentication support.',
        question: 'How many offered any second factor?',
        a: 'Nearly all',
        b: 'About three quarters',
        c: 'Under half',
        e: 'About a tenth',
        mmr: 350,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'Of 208 sites in the Tranco top 5,000 that support account creation, only 42 percent supported any form of multi-factor authentication and 22 percent blocked an obvious account hijacking attempt. Creating accounts through a single-sign-on provider that offers these protections would raise coverage to 80 and 73 percent, at the price of nearly every such provider being a major third-party tracker.'
    },
    {
        setup: 'You compare a code-based second step with a hardware key under phishing and malware threats.',
        question: 'What did formal analysis show?',
        a: 'Both are equivalent',
        b: 'Codes are stronger',
        c: 'Hardware key stronger',
        e: 'Neither one resists',
        mmr: 350,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'An automated formal analysis modelled attackers who control the network, infect devices, phish users and rely on humans omitting steps, and compared variants of Google 2-step with FIDO U2F. The hardware-bound factor resisted scenarios the code-based variants did not, and small protocol changes improved several of them. This is a proof over a threat model, not field measurement, so it says what can be attacked, not how often it is.'
    },
    {
        setup: 'Your embedded phishing training shows a page few employees read. Some effect on clicks remains.',
        question: 'Where does that effect come from?',
        a: 'The page content',
        b: 'Fear of sanctions',
        c: 'The reminder itself',
        e: 'Reward points',
        mmr: 350,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'A large mixed-methods study at one company separated the components of embedded training and found its effectiveness comes from the nudge, the periodic reminder that the threat exists, rather than from the content, which employees rarely consume for lack of time and perceived usefulness. Delaying the training was as effective as delivering it immediately, and rewards did not improve secure behaviour. Phishing is an attention problem more than a knowledge one.'
    },
    {
        setup: 'Employees who clicked five simulations are sent to mandatory retraining.',
        question: 'What happened to their click rate?',
        a: 'Fell to average',
        b: 'Fell below average',
        c: 'Stayed above average',
        e: 'Rose further',
        mmr: 350,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'At one US healthcare system, 772 of 5,416 employees clicked at least five of twenty simulations and were sent to a mandatory training programme after campaign fifteen. Click rates for everyone fell over the twenty campaigns, but the programme did not have a substantial impact and the repeat clickers remained more likely to click than the rest. Only 17.9 percent of employees never clicked at all.'
    },
    {
        setup: 'Your simulations use lures rated on a standard difficulty scale.',
        question: 'How did clicks move with lure difficulty?',
        a: 'Stayed flat',
        b: 'Fell slightly',
        c: 'Roughly doubled',
        e: 'Rose tenfold',
        mmr: 350,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'In a 12,511-employee reproduction study, the NIST Phish Scale predicted user behaviour: click rates rose from 7.0 percent on easy lures to 15.0 percent on hard ones. Training interventions in the same study showed no significant main effect on either click or reporting rates. The lure, not the training history, moved the number.'
    },
    {
        setup: 'Chromium reviews that caught security defects were compared with reviews that missed them.',
        question: 'What raised the odds of catching one?',
        a: 'More directories touched',
        b: 'Busier reviewer load',
        c: 'Longer review time',
        e: 'Newer target files',
        mmr: 350,
        tags: ['Secure Code Review', 'Risk Management'],
        explanation: 'A case-control study of 516 Chromium OS reviews that caught a security defect and 374 that missed one identified nine attributes. Time to complete the review, the number of prior mutual reviews between the two developers, and reviewing a bug fix raised the odds of identification. The number of directories touched, the reviewer\'s total review load and the file\'s prior commit count lowered them.'
    },
    {
        setup: 'You prime reviewers with a security identity before they review code, expecting sharper attention.',
        question: 'What changed in what they found?',
        a: 'Far more flaws',
        b: 'Somewhat more flaws',
        c: 'Nothing significant',
        e: 'Fewer flaws',
        mmr: 350,
        tags: ['Secure Code Review', 'Security Culture'],
        explanation: 'In a preregistered experiment, 124 freelance developers were primed toward one of three identities and then reviewed code. The priming did not significantly change the review. Attention to security was intermittent and varied in focus, and developers differed in what they noticed, how they addressed it and how they justified their choices, so the effective intervention has to fit the individual context rather than the group identity.'
    },
    {
        setup: 'A tool proposes security patches. Reviewers are told which came from a security-specialised tool.',
        question: 'How did that label change acceptance?',
        a: 'No change',
        b: 'Lowered acceptance',
        c: 'Raised it regardless',
        e: 'Raised correct only',
        mmr: 350,
        tags: ['Secure Code Review', 'Tooling'],
        explanation: 'Seventy-two master\'s students judged candidate patches from automated repair tools. They found wrong patches easier to reject than correct patches were to recognise. When told that some patches came from a security-specialised tool, even though none did, they switched to adopting those patches significantly more often, irrespective of correctness. The label moved trust, not judgement.'
    },
    {
        setup: 'A vendor claims machine learning removes false alarms from static analysis almost perfectly.',
        question: 'What did re-analysis of those results find?',
        a: 'Results held',
        b: 'Slightly inflated',
        c: 'Data leakage',
        e: 'Wrong tools',
        mmr: 350,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'The near-perfect performance reported for the Golden Features approach to actionable-warning prediction came from an experimental procedure with data leakage and duplication: ground-truth labels leaked into features, and many test warnings appeared in training. The heuristic that labelled warnings also disagreed with human oracles. The true performance in practice is far below what was published.'
    },
    {
        setup: 'You evaluate 46 static analysis tools against usability criteria from the literature.',
        question: 'How many offer real fix support?',
        a: 'Nearly all tools',
        b: 'Half of them',
        c: 'About a quarter',
        e: 'None of them',
        mmr: 350,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'A systematic evaluation of 46 mainly non-proprietary static analysis tools against 36 usability criteria found more than half offering poor warning messages and about three quarters providing hardly any fix support. Integration of user knowledge, which could help handle false positives, was strongly neglected. The tools find things and then leave the developer alone with the finding.'
    },
    {
        setup: 'Your team reports 57 crypto misuse findings from a detector to the projects\' maintainers.',
        question: 'How did maintainers mostly respond?',
        a: 'Accepted and fixed',
        b: 'Asked for patches',
        c: 'Rejected the reports',
        e: 'Ignored entirely',
        mmr: 350,
        tags: ['Automated Vulnerability Detection', 'Cryptography'],
        explanation: 'Six cryptographic-misuse detectors were compared on three benchmarks and none was universally better, though several outperformed a general-purpose analyser. When 57 vulnerability reports from the tools went to Apache project developers, 30 were rejected against 9 accepted, over doubts about the tools\' capabilities, the correctness of suggested fixes and whether the reported issues were exploitable. Detection and acceptance are different gates.'
    },
    {
        setup: 'An AI assistant suggests a weak hashing scheme. Developers are warned the suggestion is insecure.',
        question: 'How many accepted it anyway?',
        a: 'Almost none',
        b: 'About one in ten',
        c: 'About one in three',
        e: 'Most of them',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'AI Assistants'],
        explanation: 'Seventy-six freelance developers completed a password-storage task with a manipulated assistant that suggested MD5. Trust in the generated code was high even when insecure. Of those notified that the recommendation was insecure, 32 percent still accepted the weak implementation, often considering it secure and expressing confidence in the choice. Prompts, warnings and guidelines raised awareness without closing the gap.'
    },
    {
        setup: 'Developers who copied an insecure forum snippet into their repositories were interviewed.',
        question: 'What did most of them admit?',
        a: 'Validated it',
        b: 'Knew the flaw',
        c: 'Lacked the knowledge',
        e: 'Fixed it later',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'Secure Coding'],
        explanation: 'Researchers found clones of insecure Stack Overflow snippets in GitHub repositories and surveyed 133 of the authors, interviewing 15. Some trusted their own security skills to validate imported code, but the majority admitted they would need to learn more about security before they could. Others prioritised functionality, and some held that security was not, or should not be, their responsibility.'
    },
    {
        setup: 'You can add security advice with fix hints directly into a crypto API\'s warnings.',
        question: 'How many developers then fixed insecure code?',
        a: 'About a tenth',
        b: 'About a third',
        c: 'About three quarters',
        e: 'All of them',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'In a controlled online experiment with 53 participants, API-integrated security advice that flagged a misuse and placed secure programming hints close to the developer significantly improved code security: 73 percent of those who received it fixed their insecure code. A separate experiment with 24 Java developers found an IDE plugin with code generation and continuous checking both raised security and sped up cryptographic tasks.'
    },
    {
        setup: 'Your CISO proposes closing the internal security team because the bug bounty finds enough.',
        question: 'How do external and internal findings compare?',
        a: 'Largely identical',
        b: 'External finds more',
        c: 'Significantly different',
        e: 'Internal finds more',
        mmr: 350,
        tags: ['Practice Adoption & Governance', 'Bug Bounty'],
        explanation: 'Data from the Chromium and Firefox reward programmes shows that the vulnerabilities external hunters report differ significantly from those internal teams find, and both differ from those attackers exploit. Rediscovery probabilities are non-negligible, so finding and patching pays. The programme complements internal expertise rather than substituting for it, and a game-theoretic analysis reaches the same conclusion.'
    },
    {
        setup: 'Valid bounty reports are falling. Leadership proposes doubling the payout.',
        question: 'How did payouts relate to valid reports?',
        a: 'Strongly proportional',
        b: 'Roughly proportional',
        c: 'Nearly inelastic',
        e: 'Inversely related',
        mmr: 350,
        tags: ['Practice Adoption & Governance', 'Bug Bounty'],
        explanation: 'Analysis of a large proprietary platform dataset with instrumental variables found security researchers have a price elasticity of supply between 0.1 and 0.2 at the median, so they are largely motivated by non-monetary factors. A company\'s revenue and brand profile had no economically significant effect on the number of valid reports, and programmes received fewer valid reports as they aged. Doubling the payout does not double the findings.'
    },
    {
        setup: 'A risk model assumes attackers will exploit every vulnerability your systems carry.',
        question: 'What did two million attack signatures show?',
        a: 'Every flaw exploited',
        b: 'Most flaws exploited',
        c: 'One per version',
        e: 'None exploited',
        mmr: 350,
        tags: ['Practice Adoption & Governance', 'Risk Management'],
        explanation: 'A dynamic optimisation model of attackers facing large fixed costs of exploit development predicts that mass attackers exploit only one vulnerability per software version, prefer low-complexity vulnerabilities and are slow to weaponise new ones. The predictions were validated on two million observed mass-attack signatures. The finding is about mass attackers, so a targeted adversary is outside it.'
    },
];
exports.default = securityEngineerQuestions;
