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
    {
        setup: 'A colleague warns that forcing password changes will push staff into writing passwords on notes.',
        question: 'What did users under expiry actually do?',
        a: 'Adopted risky habits',
        b: 'Stopped using systems',
        c: 'Coped about as before',
        e: 'Reused one everywhere',
        mmr: 350,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'Interview and survey work on users under password expiry policies found they did not adopt markedly less secure coping behaviours, and that the replacement passwords were no stronger than the ones they replaced. The policy\'s harm is not a wave of new bad habits. Its harm is that it costs effort and buys nothing measurable, which is a quieter argument against it.'
    },
    {
        setup: 'Your MFA rollout is mandatory. A colleague expects near-total use once it is required.',
        question: 'What did user studies find under mandates?',
        a: 'Full compliance',
        b: 'Grudging compliance',
        c: 'Pervasive avoidance',
        e: 'Enthusiastic uptake',
        mmr: 350,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'A systematic review of multi-factor authentication research found that the few user-focused studies, 57 of 623 papers, reported lower adoption as inevitable and avoidance as pervasive among mandatory use. Making the factor compulsory changes what users must do, not what they find ways around. Adoption design, as the messaging experiments show, is a separate problem from mandate.'
    },
    {
        setup: 'You compare account security across two major consumer platforms with similar MFA options.',
        question: 'How did their users\' security compare?',
        a: 'Practically identical',
        b: 'Slightly different',
        c: 'Significantly different',
        e: 'Not measurable',
        mmr: 350,
        tags: ['Passwords & Authentication', 'Account Recovery'],
        explanation: 'A study of the real account settings of Google and Apple users found significant security differences between the two, driven by defaults and by how recovery options were configured. Many users on both would lose access on losing one device. The mechanism on offer was similar. What each platform nudged its users to actually set up was not.'
    },
    {
        setup: 'Your awareness programme already uses video, a game and text. A trainer proposes adding instructor-led classroom sessions.',
        question: 'What did adding the classroom do to susceptibility?',
        a: 'Cut it substantially',
        b: 'Cut it slightly',
        c: 'No significant change',
        e: 'Raised it',
        mmr: 350,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A trial in one organisation added instructor-led classroom training to an existing multi-method package and found no significant further reduction in phishing susceptibility. Participants preferred the classroom when asked to choose a format. The null is about adding classroom to a package that already has three methods, not about classroom training on its own.'
    },
    {
        setup: 'You must choose one delivery format for a company-wide security module and want to know where format matters.',
        question: 'Where were formats nearly equivalent?',
        a: 'Changing behaviour',
        b: 'Shifting attitudes',
        c: 'Raising knowledge',
        e: 'Reducing incidents',
        mmr: 350,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A study comparing three delivery methods measured at knowledge, attitude and behaviour found the methods close to equivalent for raising knowledge, but differing for changing behaviour and for shifting attitudes. If the goal is a test score, the format hardly matters. If the goal is what people do, the format is one of the few levers that showed any difference.'
    },
    {
        setup: 'Your first phishing campaign drew a high click rate. You plan to run many more.',
        question: 'What did repeated campaigns associate with?',
        a: 'Higher click odds',
        b: 'Unchanged odds',
        c: 'Lower click odds',
        e: 'More reporting only',
        mmr: 350,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'Across 95 campaigns at six US healthcare institutions, repeated phishing campaigns were associated with decreased odds of clicking on a later email, with the odds roughly halved after six to ten campaigns and lower still beyond ten. Campaigns and other awareness efforts ran together, so this is an association in which the two are confounded, not a measured effect of the campaigns alone.'
    },
    {
        setup: 'Reviewers in two large projects discussed weaknesses tied to past vulnerabilities, such as memory errors, less than expected.',
        question: 'What does that say about review\'s reach?',
        a: 'Review misses most kinds',
        b: 'Review reaches few kinds',
        c: 'Reach is broad, uneven',
        e: 'Reach is complete',
        mmr: 350,
        tags: ['Secure Code Review', 'Secure Coding'],
        explanation: 'Across 135,560 review comments in OpenSSL and PHP, reviewers raised concerns in 35 of 40 weakness categories, so reach is broad. Yet some weaknesses connected to those projects\' own past vulnerabilities, memory errors and resource management among them, were discussed less often than the vulnerabilities themselves. Review is a viable security control whose attention is not distributed by risk.'
    },
    {
        setup: 'Two reviewers audit the same web application. One reports many issues, the other few.',
        question: 'What did the prolific reviewer\'s reports correlate with?',
        a: 'Fewer real findings',
        b: 'Nothing measurable',
        c: 'More false findings',
        e: 'Faster reviews',
        mmr: 350,
        tags: ['Secure Code Review', 'Secure Coding'],
        explanation: 'When thirty hired developers reviewed a small web application with seven seeded vulnerabilities, reports of false vulnerabilities were significantly correlated with reports of valid ones. The reviewer who finds more also raises more that is not there. None found all seven, and experience did not predict accuracy, so volume is not a proxy for skill and neither is seniority.'
    },
    {
        setup: 'Your company expects reviewers to catch security issues. You ask what support it gives them.',
        question: 'What did most companies provide?',
        a: 'Regular security training',
        b: 'Named security champions',
        c: 'No security training',
        e: 'Dedicated security reviewers',
        mmr: 350,
        tags: ['Secure Code Review', 'Security Culture'],
        explanation: 'Across ten interviews and a survey of 182 practitioners, most companies did not provide security training and still expected developers to ensure security during code review. Developers named the lack of training and security knowledge as their main challenge, alongside third-party libraries and interactions between parts of the code. The expectation exists. The investment behind it mostly does not.'
    },
    {
        setup: 'A scanner is evaluated on Java code carrying known CVEs rather than on a synthetic suite.',
        question: 'What did the tools mostly do?',
        a: 'Found most flaws',
        b: 'Found about half',
        c: 'Missed most flaws',
        e: 'Found them all',
        mmr: 350,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'Static application security testing tools that perform well on synthetic benchmarks miss the large majority of vulnerabilities in real-world code, measured against C and Java projects carrying known CVEs. The miss rate depends on the vulnerability class. The synthetic suite is written by people who know what the tool checks for, and real code was written by people who did not.'
    },
    {
        setup: 'You plan a scanner rollout across an industrial codebase and are asked what each alarm costs.',
        question: 'What did industrial studies measure per alarm?',
        a: 'Negligible cost',
        b: 'A few seconds',
        c: 'Measurable inspection time',
        e: 'A day each',
        mmr: 350,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'In industrial settings, mostly C and Java, false positives dominate static analysis output and every alarm imposes a measurable manual inspection cost. The cost was measured as inspection time per alarm. A rollout budget therefore scales with the tool\'s output, and a tool that finds the same flaws with fewer alarms is cheaper in the only currency triage has.'
    },
    {
        setup: 'Prior work said most analyser alerts are noise. You check five projects with years of commercial analyser history.',
        question: 'What share of alerts was actionable?',
        a: 'Under five percent',
        b: 'About a tenth',
        c: 'Roughly a third',
        e: 'Nearly all',
        mmr: 350,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'Across Linux, Firefox, Samba, Kodi and Ovirt-engine, each with five or more years of Coverity use, 27.4 to 49.5 percent of alerts, a median of 36.7, were actionable, a rate higher than earlier work had reported. The fixes were small, two to seven lines. The alerts were real more often than folklore says, and were still left for a median of 96 days.'
    },
    {
        setup: 'Your team debates whether to spend scarce security effort on design reviews or on release testing.',
        question: 'Which phase did practitioners rate most impactful?',
        a: 'Testing before release',
        b: 'Hardening at deployment',
        c: 'Requirements and design',
        e: 'Responding to incidents',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'Secure Design'],
        explanation: 'In a practitioner survey on security in agile development, activities performed early in the lifecycle, in requirements and design, were the ones rated as most impactful. The rating is perceived impact, not measured defect outcomes, and comes from one survey. It is the practitioners\' judgement, which is worth having and is not the hundredfold cost figure that usually accompanies it.'
    },
    {
        setup: 'A review of 109 sources on threat modelling found no controlled experiment showing it makes shipped software safer.',
        question: 'What does that missing evidence mean?',
        a: 'Threat modelling fails',
        b: 'Threat modelling works',
        c: 'The evidence is missing',
        e: 'Studies were suppressed',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'Threat Modelling'],
        explanation: 'The multivocal review encountered no direct causal evidence for threat modelling\'s effect on application security across 109 white and grey sources, and its authors say the absence should not be read as evidence of ineffectiveness. The literature describes benefits, challenges and tool usability instead. The honest claim is about what the evidence base contains, never about whether threat modelling works.'
    },
    {
        setup: 'Your secure coding training drills syntax-level slips: off-by-one errors, unchecked returns, missing escapes.',
        question: 'What class of flaw did contest data show dominates?',
        a: 'Syntax slips',
        b: 'Missing tests',
        c: 'Misunderstood concepts',
        e: 'Build misconfiguration',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'Secure Coding'],
        explanation: 'Analysis of 94 projects and 866 exploits in a secure-programming contest found simple mistakes in 21 percent of projects and vulnerabilities from misunderstanding a security concept in 78 percent. The teams had baseline security experience. Training that drills slips is aimed at the smaller class, and the larger one is about what a security mechanism is for, not how to type it.'
    },
    {
        setup: 'Your packages adopt measurable repository security practices. Leadership asks what to expect first.',
        question: 'What moved most clearly?',
        a: 'Zero-day exposure',
        b: 'Download counts',
        c: 'Remediation speed',
        e: 'Licence compliance',
        mmr: 350,
        tags: ['Practice Adoption & Governance', 'Supply Chain'],
        explanation: 'In the npm ecosystem, adoption of a bundle of measurable repository practices was associated with fewer open vulnerabilities and with substantially faster remediation and dependency-update times. The remediation and update effects are the clearest part of the result. The data is observational and the outcomes are remediation times, not exploits prevented.'
    },
    {
        setup: 'A colleague claims the industry has been steadily adopting software security activities since the early 2000s.',
        question: 'What did the largest study show?',
        a: 'Steady growth throughout',
        b: 'Decline since 2010',
        c: 'Little growth until 2015',
        e: 'No change at all',
        mmr: 350,
        tags: ['Practice Adoption & Governance', 'Security Culture'],
        explanation: 'The world\'s largest software security study, built on firms assessed against a maturity model, found little consistent growth in the adoption of software security activities until around 2015 and strong growth since. The population is firms that chose to be assessed and the measure is self-reported activity, so it describes the adoption curve among the willing, not its effectiveness.'
    },
    {
        setup: 'A scanner reports a known vulnerability in a dependency. Your team assumes such things resolve within weeks.',
        question: 'How long did resolved cases take?',
        a: 'About a week',
        b: 'About a month',
        c: 'Three to five months',
        e: 'Over a year',
        mmr: 350,
        tags: ['Practice Adoption & Governance', 'Supply Chain'],
        explanation: 'Across 450 Java, Python and Ruby projects scanned after every commit for a year, most publicly known dependency vulnerabilities persisted through the whole observation period, and the ones that were resolved took three to five months. Activity, popularity and developer experience did not predict better handling. The scanner reports the exposure. Nothing in the data says the report is what closes it.'
    },
];
exports.default = securityEngineerQuestions;
