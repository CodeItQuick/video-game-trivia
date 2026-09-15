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
    {
        setup: 'You plan to remove a long-standing security rule that users hold dear.',
        question: 'What does the evidence say about their conviction?',
        a: 'Grounded in experience',
        b: 'Grounded in evidence',
        c: 'Grounded in repetition',
        e: 'Grounded in training',
        mmr: 350,
        tags: ['Passwords & Authentication', 'Security Culture'],
        explanation: 'Users under password expiry policies had internalised the advice as important even where the supporting evidence was scant, because the advice had been repeated to them. The conviction is a product of repetition. Removing the rule means removing something people were taught to value, and the finding predicts resistance that has nothing to do with whether the rule ever worked.'
    },
    {
        setup: 'You count how many of a user\'s passwords are small modifications of each other.',
        question: 'What kind of reuse dominated?',
        a: 'Exact reuse only',
        b: 'No reuse',
        c: 'Partial reuse',
        e: 'Manager-generated',
        mmr: 350,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'Observing 154 participants\' passwords in situ found reuse more prevalent than self-report studies suggested, with partial reuse, small modifications of one base password, especially common. Password manager use showed no measured effect on reuse or strength, though manager users were few. A policy that checks for exact duplicates misses the form of reuse people actually practise.'
    },
    {
        setup: 'The helpdesk reports staff writing passwords on monitors after the new policy.',
        question: 'What does the diary evidence call that?',
        a: 'Individual negligence',
        b: 'A training gap',
        c: 'A policy cost',
        e: 'An anomaly',
        mmr: 350,
        tags: ['Passwords & Authentication', 'Security Culture'],
        explanation: 'Diary and interview studies in two organisations found unusable password policies imposing measurable productivity costs and driving users into insecure workarounds. The compliance budget is finite: when a policy spends more of it than users have, the workaround is the predictable result rather than a failure of character. The written password is the policy\'s cost made visible.'
    },
    {
        setup: 'A vendor proposes company-wide phishing training with identical content for every employee.',
        question: 'What did the 31,000-person study recommend?',
        a: 'Company-wide',
        b: 'Department-level',
        c: 'Individual-level',
        e: 'Executives',
        mmr: 350,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'With 66 percent of users never falling for a credential phish across twelve weeks of 144 simulations, the study concluded that anti-phishing training should focus on individual users rather than large groups, and built a model predicting how convincing an email would be. The risk sits in a third of the population, and identical content for everyone spends two thirds of the budget where there is nothing to fix.'
    },
    {
        setup: 'Employees rate your simulated phishing campaign positive and effective. Recent research doubts that effectiveness.',
        question: 'What did the same employees also show?',
        a: 'Lower stress after',
        b: 'Higher confidence after',
        c: 'Stress among clickers',
        e: 'No emotional effect',
        mmr: 350,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'Among 408 employees measured immediately after clicking or reporting a simulated phish, both groups perceived the campaign as positive and effective even though recent research casts doubt on that. Those who clicked had significantly higher stress and significantly lower phishing self-efficacy than those who reported. Perception of the programme and its effect on the people in it pointed in different directions.'
    },
    {
        setup: 'Your vendor\'s literature review shows nearly every study finding training effective, whatever the topic or format.',
        question: 'What does that uniformity suggest?',
        a: 'Robust, replicated effectiveness',
        b: 'Careful independent replication',
        c: 'Designs unable to fail',
        e: 'A mature science',
        mmr: 350,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A systematic review of training methods found most primary studies reporting effectiveness regardless of topic or delivery method, with the literature dominated by small samples and non-experimental pretest-posttest designs. Studies that all agree because none could have produced a null are weaker evidence than they appear, and the agreement is a property of the designs, not of the training.'
    },
    {
        setup: 'A veteran contributor and a newcomer each submit a change. Your security review budget covers one.',
        question: 'Which did the data favour reviewing?',
        a: 'The veteran\'s change',
        b: 'Neither, at random',
        c: 'The newcomer\'s change',
        e: 'The smaller change',
        mmr: 350,
        tags: ['Secure Code Review', 'Risk Management'],
        explanation: 'In ten open-source projects, less experienced contributors\' changes were 1.8 to 24 times more likely to be vulnerable, a range that depends on the project, and likelihood rose with lines changed and was higher for modified than new files. The authors recommend a dedicated security review team and small incremental changes. The budget goes to the change with the higher risk per line, which is the newcomer\'s.'
    },
    {
        setup: 'You extend a code-quality argument for review to security and want to know whether it transfers.',
        question: 'What did the large GitHub study confirm?',
        a: 'Only quality improved',
        b: 'Only security improved',
        c: 'Both defects and security',
        e: 'Neither one improved',
        mmr: 350,
        tags: ['Secure Code Review', 'Vulnerability Management'],
        explanation: 'Across 3,126 GitHub projects in 143 languages, review coverage had a significant effect on security bugs and the study confirmed the earlier relationship between review coverage and software defects. The security finding is a negative relationship between review of pull requests and reported security bugs. Both are observational associations at scale, and both point the same way.'
    },
    {
        setup: 'Someone claims code review only ever catches a handful of vulnerability types, so tooling should replace it.',
        question: 'What does the weakness-category count say?',
        a: 'Review reaches few types',
        b: 'Review reaches none',
        c: 'Review reaches most types',
        e: 'Tools reach more',
        mmr: 350,
        tags: ['Secure Code Review', 'Secure Coding'],
        explanation: 'Reviewers in OpenSSL and PHP raised security concerns in 35 of 40 coding weakness categories across 135,560 comments, so review reaches most kinds of weakness and stands as a viable security control rather than only a quality one. The reach is broad and uneven, with some weaknesses tied to past vulnerabilities discussed less than expected. Frequency is a separate, lower measure.'
    },
    {
        setup: 'Two static security tools report almost the same share of generated code as secure. You take that agreement as confirmation.',
        question: 'What did per-sample comparison show?',
        a: 'Agreed per sample',
        b: 'Matched the experts',
        c: 'Substantial disagreement',
        e: 'One was perfect',
        mmr: 350,
        tags: ['Automated Vulnerability Detection', 'AI Assistants'],
        explanation: 'On 1,080 LLM-generated code samples with a human ground truth, 61 percent were secure, and the two tools classified 60 and 80 percent as secure, an aggregate that looks like agreement. Per sample, only 65 percent of one tool\'s and 61 percent of the other\'s reports matched the truth. Matching totals concealed disagreement about which samples, so the tools cannot be the sole judge.'
    },
    {
        setup: 'You prioritise changed functions for review by whether the scanner warned on them.',
        question: 'What did prioritising by warnings gain?',
        a: 'Nothing at all',
        b: 'Halved the effort',
        c: 'A modest gain',
        e: 'Found every flaw',
        mmr: 350,
        tags: ['Automated Vulnerability Detection', 'Vulnerability Management'],
        explanation: 'Across 815 vulnerability-contributing commits in C and C++ projects, prioritising changed functions by static analysis warnings improved precision by 12 percent and recall by 5.6 percent and cut the lines read before the first vulnerable function by 13 percent. At least 76 percent of warnings in vulnerable functions were still irrelevant, and 22 percent of commits drew no warning. A modest, real gain with a large residue.'
    },
    {
        setup: 'Your pipeline runs only a static scanner and a colleague says that already covers the OWASP Top Ten.',
        question: 'What did adding dynamic and interactive tools show?',
        a: 'Redundant coverage',
        b: 'Slower with no gain',
        c: 'Additional classes detected',
        e: 'Fewer findings overall',
        mmr: 350,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'In one study of web applications against the OWASP Top Ten, combining static, dynamic and interactive analysis detected more vulnerability classes than any one technique alone. The measured gain is coverage of classes, not necessarily more true findings, and it is one set of applications. Each technique observes the program in a state the others do not.'
    },
    {
        setup: 'Engineers with strong security knowledge start using an AI coding assistant on your team.',
        question: 'What did their initial prompts contain?',
        a: 'Detailed security requirements',
        b: 'Threat model references',
        c: 'No security requirements',
        e: 'Compliance constraints',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'AI Assistants'],
        explanation: 'Observing fifteen professional engineers on security-relevant tasks with AI assistance, none specified security requirements in their initial prompts, even when they possessed the relevant knowledge. Security thinking shifted from writing code to reviewing generated code, and experience cohort did not reliably predict security performance. It is a small 2026 study, so key the direction rather than the count.'
    },
    {
        setup: 'You propose a formal threat modelling method to a volunteer-run open-source project you depend on.',
        question: 'How did such projects see formal methods?',
        a: 'Essential and welcome',
        b: 'Already in use',
        c: 'Costly, limited benefit',
        e: 'Legally required',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'Threat Modelling'],
        explanation: 'Interviews with 25 open-source developers found that because development is often volunteer, decentralised and short of security expertise, more structured threat modelling methods introduce additional cost and are perceived as having limited benefit. Almost all conducted threat modelling ad hoc instead, for its ease, flexibility and low overhead. The proposal lands as overhead, not as help.'
    },
    {
        setup: 'Your most-used security practices are the ones your team learned first. You ask whether that is why they are used.',
        question: 'What does the survey gap indicate?',
        a: 'Practices are optimal',
        b: 'Impact drives use',
        c: 'A selection bias',
        e: 'Random adoption',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'Secure Coding'],
        explanation: 'In a practitioner survey, the perceived security impact of practices was lower than their rate of use would imply, indicating a selection bias in which practices developers know about. Teams use what reached them, and what reached them is not what they rate most impactful. The survey measures perception, not defect outcomes, so it identifies the bias without pricing it.'
    },
    {
        setup: 'A security researcher moves from your year-old programme to a competitor\'s brand-new one.',
        question: 'What is the rational reason?',
        a: 'Higher rewards there',
        b: 'Better tooling there',
        c: 'Untouched easy bugs',
        e: 'Prestige of the brand',
        mmr: 350,
        tags: ['Practice Adoption & Governance', 'Bug Bounty'],
        explanation: 'Within a single programme, the probability of finding additional bugs decays fast, faster than rewards can rise to match, a St Petersburg paradox for the researcher. Programme managers gather the largest crowd they can, raising competition. Researchers therefore have high incentives to switch to newly launched programmes where a reserve of low-hanging vulnerabilities remains. The move is the mechanism working.'
    },
    {
        setup: 'Leadership hears that bug bounties are cost-effective replacements for an internal security team.',
        question: 'What did practitioners report about that?',
        a: 'It works as described',
        b: 'Bounties outperform teams',
        c: 'Remediation still stalls',
        e: 'Bounties are useless',
        mmr: 350,
        tags: ['Practice Adoption & Governance', 'Vulnerability Management'],
        explanation: 'Fifty-three interviews with practitioners in discovery and management roles found bounty programmes perceived as cost-effective replacements for internal teams, while organisations struggled with remediation and discovery efforts were hindered by trust, communication, funding and staffing. A programme that finds bugs does not fix them, and the internal function it was meant to replace is the one that does.'
    },
    {
        setup: 'You prioritise patching by assuming attackers weaponise every new vulnerability quickly.',
        question: 'How did mass attackers actually behave?',
        a: 'Weaponised fast',
        b: 'Weaponised all',
        c: 'Weaponised slowly',
        e: 'Weaponised none',
        mmr: 350,
        tags: ['Practice Adoption & Governance', 'Risk Management'],
        explanation: 'A work-averse attacker model predicts that large fixed costs of exploit development make mass attackers exploit one vulnerability per software version, prefer low attack complexity and be slow to weaponise new ones. Two million observed mass-attack signatures matched the predictions. The finding covers mass attacks, not targeted ones, and it lets a risk manager concentrate on what is exploited rather than everything present.'
    },
    {
        setup: 'You design prompts to encourage two-factor enrolment and want them to work on the people who currently refuse.',
        question: 'What did effective messaging address?',
        a: 'The company policy',
        b: 'The legal consequences',
        c: 'Users\' own concerns',
        e: 'The technical details',
        mmr: 350,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'Large-scale controlled experiments on one social network found that messaging addressing users\' motivations, mental models and concerns about two-factor authentication, combined with design patterns proven in other fields, effectively improved adoption. The study distilled best-practice patterns for encouraging protective behaviour. The prompt that works speaks to what the user is worried about, not to what the company wants.'
    },
    {
        setup: 'An auditor asks whether your code-based second step is equivalent to a hardware key against a phishing site.',
        question: 'What does the formal analysis support?',
        a: 'Complete equivalence between them',
        b: 'Codes are stronger',
        c: 'The key is stronger',
        e: 'Both of them fail',
        mmr: 350,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'An extensive automated formal analysis compared variants of Google 2-step and FIDO U2F under a threat model including phishing, malware and human omission, and found the hardware-bound factor resisting scenarios the code-based variants did not, while suggesting small protocol changes that improve several. It is a proof over a model, so it states what can be attacked, not how often it is.'
    },
    {
        setup: 'You write the risk statement for keeping password expiry. It must name what expiry protects against.',
        question: 'What does the evidence say it protects against?',
        a: 'Stolen old passwords',
        b: 'Brute force',
        c: 'Nothing measured',
        e: 'Insider reuse',
        mmr: 350,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'Expiry\'s stated goal is to lock out whoever stole the previous password. Measured on real expired-password histories and confirmed analytically, an attacker holding an old password can efficiently derive the replacement, so the policy fails that goal. The replacements are no stronger than what they replace. A risk statement that names what expiry protects against has nothing measured to name.'
    },
    {
        setup: 'Budget allows either a phishing information campaign or a simulation programme, not both, for ten thousand staff.',
        question: 'What does the field experiment suggest?',
        a: 'Only simulation works',
        b: 'Only information works',
        c: 'Either works alone',
        e: 'Neither works alone',
        mmr: 350,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'In a field experiment with over 10,000 Dutch ministry employees, information provision and simulated experience each substantially reduced the proportion who gave away their password, and combining them added nothing. Choosing one is not a compromise the evidence penalises. The measured outcome was password giveaway, so the result is anchored to that behaviour.'
    },
    {
        setup: 'Your simulation vendor personalises the lures with employee names and recent projects.',
        question: 'What does personalisation do to click-through?',
        a: 'Lowers it',
        b: 'No effect',
        c: 'Raises it',
        e: 'Randomises it',
        mmr: 350,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'In a controlled experiment across about 5,000 employees of a financial institution, employees were more likely to engage with simulation emails that used personalised phrasing. Click rates also varied between business units, and training timing before the email made no significant difference. A personalised lure measures a harder attack, so a rising click rate under personalisation is the lure changing, not the people.'
    },
    {
        setup: 'Two campaigns report click rates of seven and fifteen percent. Leadership blames the second department.',
        question: 'What else could explain the gap?',
        a: 'Time of year',
        b: 'Reporting lag',
        c: 'Lure difficulty',
        e: 'Sample size',
        mmr: 350,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'In a 12,511-employee study, click rates rose from 7.0 percent on lures rated easy by the NIST Phish Scale to 15.0 percent on hard ones, while training showed no significant effect. Seven against fifteen is exactly the easy-to-hard spread. Before blaming a department, rate the lures, because the difficulty scale predicted behaviour and the training history did not.'
    },
    {
        setup: 'Your secure development process hands scanner output to the developers who wrote the code, expecting them to spot the real threats.',
        question: 'What does that process assume?',
        a: 'Tool accuracy',
        b: 'Fast triage',
        c: 'Developers judge correctly',
        e: 'Low alarm volume',
        mmr: 350,
        tags: ['Secure Code Review', 'Static Analysis'],
        explanation: 'Several security development processes recommend that developers use analyser output to detect the threats they introduced. An industry experiment found this assumes all developers can correctly identify a warning as a security threat, and that average developers cannot: only those with specific experience beat chance. Tool experience doubled correct answers and security plus tool experience nearly tripled them.'
    },
    {
        setup: 'You need 99 percent of a browser\'s vulnerabilities found and a learning tool directs inspection.',
        question: 'How much code needs inspecting for 99 percent?',
        a: 'About a tenth',
        b: 'About a fifth',
        c: 'About a third',
        e: 'About two thirds',
        mmr: 350,
        tags: ['Secure Code Review', 'Vulnerability Management'],
        explanation: 'On Firefox data the incremental learner found 80, 90, 95 and 99 percent of vulnerabilities after inspecting 10, 16, 20 and 34 percent of source files. The last four percent of recall costs an extra 14 percent of the codebase. The tool tells you when to stop at a chosen recall, and the price of near-completeness is what it makes visible.'
    },
    {
        setup: 'Your metrics count every security concern raised in review as a defect prevented.',
        question: 'What share was actually addressed?',
        a: 'Nearly all',
        b: 'About three quarters',
        c: 'Around forty percent',
        e: 'Almost none',
        mmr: 350,
        tags: ['Secure Code Review', 'Risk Management'],
        explanation: 'In OpenSSL and PHP, developers attempted to address raised security concerns in 39 to 41 percent of cases. Another 30 to 36 percent were merely acknowledged, and 18 to 20 percent went unfixed over disagreement about the solution. A raised concern is not a prevented defect, and a metric that counts them as such overstates prevention by more than half.'
    },
    {
        setup: 'You roll out an analyser and expect developers\' first questions to be about fixing what it finds.',
        question: 'What are their first questions actually about?',
        a: 'Fix strategies',
        b: 'Rule tuning',
        c: 'Silencing alerts',
        e: 'Report formats',
        mmr: 350,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'A qualitative analysis of 280 Stack Overflow questions about static analysis alerts found the most prevalent question was how to ignore and filter alerts, followed by how to validate false positives, with 44.6 percent showing a communication challenge between tool and developer. The first instinct on meeting the output is to make it stop, and the rollout plan should expect that.'
    },
    {
        setup: 'A colleague adds a suppression comment for a warning and does not check whether it matched anything.',
        question: 'How common is a suppression that matches nothing?',
        a: 'Very rare',
        b: 'About one in ten',
        c: 'About half',
        e: 'Nearly all',
        mmr: 350,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'Across projects in three languages with four analysers, 50.8 percent of all suppressions affected no warning and were practically useless, some could unintentionally hide future warnings, and the count of suppressions in a project grew continuously. Common reasons were false positives, suboptimal configuration and misleading messages. Half the comments meant to quiet the tool were quieting nothing.'
    },
    {
        setup: 'A language model reports a vulnerability and gives a line number. You go to that line.',
        question: 'How reliable is the location?',
        a: 'Exact',
        b: 'Usually exact',
        c: 'Often off',
        e: 'Never given',
        mmr: 350,
        tags: ['Automated Vulnerability Detection', 'AI Assistants'],
        explanation: 'On repo-level benchmarks against static analysers, 2024 and 2025 language models achieved higher recall and produced more false positives, and all of them mislocated issues at line or column granularity because of tokenisation artefacts. The finding is real and the pointer to it is unreliable. A later model generation can move both numbers, so the balance is dated to the models measured.'
    },
    {
        setup: 'You are asked to justify threat modelling with a study showing it reduced vulnerabilities in shipped software.',
        question: 'What can you cite?',
        a: 'Several controlled trials',
        b: 'One large field study',
        c: 'No causal study',
        e: 'A meta-analysis',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'Threat Modelling'],
        explanation: 'A multivocal review of 109 white and grey sources did not encounter any direct causal evidence, such as a controlled experiment, for the effectiveness of threat modelling as a technique to improve the security of a shipped application. The absence is not evidence of ineffectiveness. What can be cited are described benefits, recurring challenges and tool usability studies, and the honest justification says so.'
    },
    {
        setup: 'App developers rated code review, seeking help and choosing an advertising SDK for security relevance.',
        question: 'Which of those did they treat as security-relevant?',
        a: 'All three of them',
        b: 'Code review only',
        c: 'The SDK choice only',
        e: 'None of them',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'Secure Design'],
        explanation: 'In a task-based study with 44 app developers and a survey of 274, participants perceived actively writing code and actively using external SDKs as the only security-relevant activities, disregarding code review, seeking help, seeking testers, environment setup and licensing. Only in the code task was apparently secure behaviour backed by a security rationale. The surrounding activities went unconsidered.'
    },
    {
        setup: 'You choose a cryptographic library designed for simplicity and expect its users\' code to be secure.',
        question: 'What did simplicity alone fail to provide?',
        a: 'Correct parameter choices',
        b: 'Fast runtime performance',
        c: 'Secure results overall',
        e: 'A reduced decision space',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'With 256 Python developers across five libraries, APIs designed for simplicity did prevent the choice of insecure parameters by reducing the decision space. Simplicity was not enough: poor documentation, missing examples and absent features such as secure key storage caused even participants using simplified libraries to struggle with both correctness and security. About a fifth believed insecure working code was secure.'
    },
    {
        setup: 'Your open-source project publishes vulnerabilities only after a fix, and you assume the community does the same.',
        question: 'How many vulnerabilities followed coordinated disclosure?',
        a: 'Over ninety percent',
        b: 'About three quarters',
        c: 'About fifty-five percent',
        e: 'Under a fifth',
        mmr: 350,
        tags: ['Practice Adoption & Governance', 'Disclosure'],
        explanation: 'Across 8,073 open-source projects from 2017 to 2023, about 55 percent of vulnerabilities conformed to coordinated vulnerability disclosure, while over 80 percent of surveyed practitioners supported it. Forty-two percent were discussed in public issues before disclosure, against 20 percent of practitioners who advocate that. The community\'s stated norm and its observed practice diverged by a wide margin.'
    },
    {
        setup: 'You triage a security report and wonder whether responding today or next week matters for the outcome.',
        question: 'What did GitHub data show about the first reaction?',
        a: 'Timing is irrelevant',
        b: 'Slower is safer',
        c: 'Fast reaction shortens resolution',
        e: 'Only severity matters',
        mmr: 350,
        tags: ['Practice Adoption & Governance', 'Disclosure'],
        explanation: 'Across 3,493 security issue reports in 182 GitHub projects, resolution time was significantly shorter when the first reaction to the report was fast and when a reference to a known vulnerability existed. A tiny group of developers handled most reports, and many stayed pending a long time. The first response is a lever the maintainer controls, and the data says it moves the outcome.'
    },
    {
        setup: 'Developers were asked where they would turn first with a security concern about their code.',
        question: 'Where did most say they would look?',
        a: 'Public online forums',
        b: 'Official vendor documentation',
        c: 'Managers and teams',
        e: 'Paid external consultants',
        mmr: 350,
        tags: ['Practice Adoption & Governance', 'Security Culture'],
        explanation: 'A survey of 863 organically sourced developers found they express interest in secure coding, display basic security knowledge, and turn first to their managers and teams for help with security concerns; most would look for help in-house. Their practice correlated weakly with security culture and not with organisation size, and breaches raised code security only briefly or not at all in almost half of cases.'
    },
    {
        setup: 'You forecast helpdesk load for a two-factor rollout and assume daily use will generate constant complaints.',
        question: 'What does the two-week study suggest?',
        a: 'Constant complaints',
        b: 'Complaints after setup',
        c: 'Setup friction, then acceptance',
        e: 'Abandonment by day three',
        mmr: 350,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'In a two-week study of five common two-factor methods with 72 participants logging in nearly daily, users gave the methods high marks and many wanted them on sensitive accounts. A separate 30-participant study found setup mostly easy, with a hardware token and a one-time-password app the exceptions. The load concentrates at setup for two methods, and daily use was rated well.'
    },
    {
        setup: 'Your staff hold accounts across dozens of external services and you ask how many even offer a second factor.',
        question: 'What did the top-site study measure?',
        a: 'Nearly universal',
        b: 'Around eighty percent',
        c: 'Around forty percent',
        e: 'Under ten percent',
        mmr: 350,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'Of 208 popular sites supporting account creation, 42.31 percent offered any form of multi-factor authentication and 22.12 percent blocked an obvious hijacking attempt. Creating accounts through a single-sign-on provider offering these would raise coverage to about 80 percent, at the privacy cost that nearly every such provider is a major tracker. Most external accounts have no second factor to enable.'
    },
    {
        setup: 'Your security baseline mandates a second factor and says nothing about recovery settings.',
        question: 'What did the account-settings study find such users risk?',
        a: 'Weaker second factors',
        b: 'Greater phishing exposure',
        c: 'Losing their own access',
        e: 'Nothing additional at all',
        mmr: 350,
        tags: ['Passwords & Authentication', 'Account Recovery'],
        explanation: 'A study of the real multi-factor and recovery settings of Google and Apple users found many would lose access to their accounts on losing a single authentication device, and significant security differences between the two providers driven by configuration. A baseline that mandates the factor and ignores recovery locks the owner out as effectively as the adversary.'
    },
    {
        setup: 'Your awareness programme must change what staff do, not what they know, and you can pick the delivery method.',
        question: 'Does the method matter for that goal?',
        a: 'No, all equivalent',
        b: 'Only for knowledge',
        c: 'Yes, methods differ',
        e: 'Unknown',
        mmr: 350,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A study comparing three delivery methods at knowledge, attitude and behaviour found the methods close to equivalent for raising knowledge but differing for changing behaviour and for shifting attitudes. For a programme judged by behaviour, the delivery method is one of the few levers that showed a difference, and a knowledge test would never reveal it.'
    },
    {
        setup: 'Your compliance report shows every employee completed annual awareness training on time.',
        question: 'What does that report predict about phishing failures?',
        a: 'Far fewer failures',
        b: 'Somewhat fewer',
        c: 'Nothing significant',
        e: 'More failures',
        mmr: 350,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'In an eight-month randomised experiment over 19,500 employees, there was no significant relationship between whether users had recently completed cybersecurity awareness training and their likelihood of failing a phishing simulation. A reproduction at another firm found the same. The completion report is a compliance artefact, and the experiment found it predicts nothing about the click.'
    },
    {
        setup: 'You must choose between funding embedded post-click training and a reporting button in every mail client.',
        question: 'Which did the long-term study support?',
        a: 'The embedded training',
        b: 'Both of them equally',
        c: 'The reporting button',
        e: 'Neither of them',
        mmr: 350,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'Over 15 months with 14,000 employees, embedded training during simulated exercises did not make employees more resilient and could increase susceptibility, while a reporting button turned employees into a practical crowd-sourced detection mechanism that caught new campaigns fast at acceptable operational load, with employees remaining active over long periods. The button is the control that worked.'
    },
    {
        setup: 'Your process expects every developer to triage the scanner\'s security warnings for their own code.',
        question: 'What did the industry experiment say about average developers?',
        a: 'Reliably accurate judges',
        b: 'Accurate after briefing',
        c: 'No better than chance',
        e: 'Better than experts',
        mmr: 350,
        tags: ['Secure Code Review', 'Static Analysis'],
        explanation: 'In an industry experiment with a state-of-the-art analyser and real vulnerabilities, average developers did not correctly identify the security warnings and only developers with specific experience were better than chance. Tool experience more than doubled correct answers and combined security and tool experience almost tripled them. The process assumes a skill the average developer was measured not to have.'
    },
    {
        setup: 'You introduce an automated tool that proposes security patches and want reviewers to catch its mistakes.',
        question: 'What did the acceptance experiment find reviewers good at?',
        a: 'Confirming correct patches',
        b: 'Spotting partial fixes',
        c: 'Rejecting wrong patches',
        e: 'Ranking by severity',
        mmr: 350,
        tags: ['Secure Code Review', 'Tooling'],
        explanation: 'Seventy-two reviewers judging automated repair patches found it easier to identify wrong patches than correct ones, and did not confuse correct with partially correct patches. Rejection was their strength. Their weakness was trust: told a patch came from a security-specialised tool, they adopted it more often regardless of correctness, so the tool\'s label is what the process must guard.'
    },
    {
        setup: 'Leadership asks why finding nearly every vulnerability in a large codebase costs so much even with a learning tool.',
        question: 'What did the Firefox study make visible?',
        a: 'Inefficiency in the tool',
        b: 'Laziness among the reviewers',
        c: 'The steep cost of coverage',
        e: 'A lack of training data',
        mmr: 350,
        tags: ['Secure Code Review', 'Vulnerability Management'],
        explanation: 'On Firefox data, the incremental learner reached 95 percent recall after inspecting 20 percent of 28,750 files, which is 5,750 files of human inspection, and 99 percent after 34 percent. The authors highlight the very steep cost of protecting software from vulnerabilities and pose reducing that cost as the open research challenge. The tool did not create the cost; it measured it.'
    },
    {
        setup: 'You evaluate coverage of the OWASP Top Ten with static testing alone and report it as complete.',
        question: 'What did the combined-technique study imply about that report?',
        a: 'Complete as stated',
        b: 'Only slightly overstated',
        c: 'Classes were missed',
        e: 'Somewhat understated',
        mmr: 350,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'In one study of web applications against the OWASP Top Ten, combining static, dynamic and interactive analysis detected more vulnerability classes than any single technique. A static-only assessment therefore leaves classes undetected that the other techniques reach. The measured gain is in classes covered, not necessarily in more true findings, and it comes from one set of applications.'
    },
    {
        setup: 'A suppression comment was added for a warning that no longer exists. Nobody removed it.',
        question: 'What risk does the suppression study attach to it?',
        a: 'None at all',
        b: 'Slower builds',
        c: 'Hiding future warnings',
        e: 'Licence violation',
        mmr: 350,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'Across projects in three languages and four analysers, about half of all suppressions affected no warning, and some suppressions, including useless ones, could unintentionally hide future warnings that later land on the same line or pattern. Suppressions grew continuously over a project\'s life. A stale suppression is a silencer waiting for something to silence.'
    },
    {
        setup: 'You audit why a Java team suppressed a warning and expect the reason to be a tool error.',
        question: 'What reasons did the Java study find alongside false positives?',
        a: 'Only tool errors',
        b: 'Only licensing issues',
        c: 'Debt and misleading advice',
        e: 'Purely random noise',
        mmr: 350,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'Across 1,425 open-source Java projects using FindBugs or SpotBugs, false positives were a minor share of suppressions. A significant number introduced technical debt, suggesting disregard for code quality or a lack of appropriate guidance from the tool, and misleading suggestions and incorrect assumptions also led to suppressions. The finding is from a preprint with few citations, so hold the direction.'
    },
    {
        setup: 'Your maturity roadmap puts prevention activities before detection because that seems logical.',
        question: 'What order did assessed firms actually follow?',
        a: 'Prevention, then detection',
        b: 'Both at once',
        c: 'Detection, then prevention',
        e: 'Neither adopted',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'Security Culture'],
        explanation: 'In the world\'s largest software security study, activities for detecting and responding to vulnerabilities were adopted earlier than activities for preventing them, across firms that chose to be assessed against a maturity model. The order is one of adoption, not of value. Organisations first buy the ability to see a problem, and only later the practices that stop it arising.'
    },
    {
        setup: 'You plan a threat modelling rollout and assume peers already do it because they do penetration testing.',
        question: 'What do the adoption surveys say about that assumption?',
        a: 'Both equally common',
        b: 'Modelling more common',
        c: 'Modelling far rarer',
        e: 'Neither is common',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'Threat Modelling'],
        explanation: 'In reported industry surveys and a multivocal review, threat modelling is among the least adopted security practices, far behind penetration testing and code review. Adoption is self-reported, and teams that model threats informally would not count, which open-source interviews suggest is most of them. Peers who test do not, by that fact, model.'
    },
    {
        setup: 'Your architects propose spending a quarter evaluating STRIDE variants before threat modelling begins.',
        question: 'What does the variant evidence suggest about that quarter?',
        a: 'A quarter well spent',
        b: 'Necessary for rigour',
        c: 'Buys no practical gain',
        e: 'Far too short',
        mmr: 350,
        tags: ['Secure Design & Lifecycle', 'Threat Modelling'],
        explanation: 'Human-subject experiments comparing STRIDE variants found the choice between them had no practical impact on threat elicitation performance, so selection should follow organisational need rather than claimed superiority. The comparison was on threats elicited, not vulnerabilities shipped. A quarter spent choosing between variants is a quarter not spent modelling, and the choice was found not to matter.'
    },
    {
        setup: 'You consider hiring former bounty hunters as testers, expecting a different discovery process.',
        question: 'What did the interviews find about process?',
        a: 'Radically different',
        b: 'Hackers use tools only',
        c: 'Broadly similar',
        e: 'Testers are faster',
        mmr: 350,
        tags: ['Practice Adoption & Governance', 'Vulnerability Management'],
        explanation: 'Interviews with 25 testers and hackers found the two groups follow similar vulnerability-discovery processes and get different results largely because of differing experiences and therefore knowledge of security concepts. Hiring the hacker imports the knowledge, not a new process, and the same knowledge can be trained into the testers you have.'
    },
    {
        setup: 'A new vulnerability is disclosed in a product you run. You must decide how fast to patch.',
        question: 'What did mass-attack data show about weaponisation speed?',
        a: 'Hours',
        b: 'Days',
        c: 'Slow',
        e: 'Instantly',
        mmr: 350,
        tags: ['Practice Adoption & Governance', 'Risk Management'],
        explanation: 'A work-averse attacker model, validated on two million mass-attack signatures, predicts that large fixed costs of exploit development make mass attackers slow to weaponise new vulnerabilities, exploit about one per software version, and prefer low attack complexity. The finding is about mass attackers and says nothing about a targeted adversary, which is the boundary a patching decision must hold.'
    },
    {
        setup: 'You have automated a security policy file, signed releases and dependency pinning, and want to know which repository check to add next.',
        question: 'Which practice ranked highest for vulnerability count?',
        a: 'Signed releases',
        b: 'Dependency pinning',
        c: 'Being maintained',
        e: 'Fuzzing',
        mmr: 350,
        tags: ['Practice Adoption & Governance', 'Supply Chain'],
        explanation: 'Of the automatically measurable repository practices in npm and PyPI Scorecard data, Maintained, Code Review, Branch Protection and Security Policy had the largest association with vulnerability count. The models explained 9 to 12 percent of variance, so the ranking holds and the effect is small. Being actively maintained outranked every cryptographic artefact check on the list.'
    },
];
exports.default = securityEngineerQuestions;
