"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cisoQuestions = [
    {
        setup: 'A vendor cites forty studies showing their awareness training works and asks for renewal.',
        question: 'What weakens that evidence base?',
        a: 'Conflicting trial results',
        b: 'Outdated survey findings',
        c: 'Uncontrolled study designs',
        e: 'Vendor authored papers',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A systematic review of 142 studies found the great majority reporting training as effective, and the ' +
            'literature dominated by non-experimental pretest-posttest designs with small samples, often run on populations ' +
            'that were not employees. The results do not conflict, which is part of the problem: a body of uncontrolled ' +
            'studies agreeing with each other is weaker evidence than it looks, because none of them could have found no effect.'
    },
    {
        setup: 'Your programme already runs video, game and text training. Someone proposes adding classroom sessions.',
        question: 'What did the trial measure?',
        a: 'Large further drop',
        b: 'Moderate further drop',
        c: 'No further drop',
        e: 'Drop among seniors',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A mixed factorial trial added instructor-led classroom training on top of an existing video, game and ' +
            'text package and found no significant further reduction in phishing susceptibility. Participants nonetheless ' +
            'preferred the classroom format when forced to choose one. Preference and effect are different measurements, and ' +
            'a programme that buys the preferred format is buying satisfaction rather than protection.'
    },
    {
        setup: 'Your annual phishing session is done, and the team believes behaviour will now change.',
        question: 'What makes simulation training work?',
        a: 'One annual delivery',
        b: 'Longer training sessions',
        c: 'Repeated adaptive practice',
        e: 'Mandatory certification tests',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'Simulation-based training reduced susceptibility most where it was adaptive, aware of the individual\'s ' +
            'behaviour, and reinforced over time rather than delivered as a single event. A once-a-year session is the format ' +
            'the evidence supports least, and it is also the format most organisations buy, because it is the one that fits ' +
            'a compliance calendar. Fatigue and demographic differences moderate the effect further.'
    },
    {
        setup: 'You must choose one delivery format for a mandatory security module across the company.',
        question: 'Where does format actually matter?',
        a: 'Raising knowledge',
        b: 'Raising completion',
        c: 'Changing behaviour',
        e: 'Meeting audit',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'Testing several intervention strategies against knowledge, attitude and behaviour, all formats raised ' +
            'knowledge about equally. Where they separated was behaviour, with text-based and game-based formats ahead of the ' +
            'others, and attitudes, which shifted more when the same message arrived through more than one channel. Choosing ' +
            'a format on knowledge outcomes therefore optimises the one measure that does not discriminate.'
    },
    {
        setup: 'You can mandate secure coding standards or invest in developers caring about security.',
        question: 'Which produced better security outcomes?',
        a: 'The mandate',
        b: 'Neither approach',
        c: 'The motivation',
        e: 'Mandate then motivation',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Security Culture'],
        explanation: 'Interviews with developers, read through self-determination theory, associated better security outcomes ' +
            'with teams driven internally toward security rather than responding to an external requirement. Knowledge and ' +
            'motivation turned out to be entangled: developers who wanted to get it right also sought out the learning. A ' +
            'mandate produces compliance, and compliance is the posture that misses whatever the standard forgot to mention.'
    },
    {
        setup: 'You survey which secure development practices your teams use, and why they use them.',
        question: 'Which factor tracked actual use?',
        a: 'Perceived ease',
        b: 'Perceived effectiveness',
        c: 'Prior training',
        e: 'Tool availability',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Training'],
        explanation: 'Surveying security-focused projects against thirteen common practices, training correlated positively ' +
            'with practice use, while perceived ease of use and perceived effectiveness did not show the expected ' +
            'relationship and varied practice by practice. That inverts the usual assumption, which is that people adopt what ' +
            'they find easy and believe in. What they adopt is what somebody taught them.'
    },
    {
        setup: 'National guidance dropped password expiry in 2020. Your peers insist it still improves security.',
        question: 'How many companies still required it?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'About a half',
        e: 'Nearly all',
        mmr: 400,
        tags: ['Passwords & Authentication', 'Compliance'],
        explanation: 'Surveyed three years after the German federal guidance removed password expiry, 45% of companies still ' +
            'used it. The two reasons given were that it increases security, which the research does not support, and that ' +
            'some stakeholder still demands it, which is the more honest answer. Withdrawing a recommendation does not ' +
            'withdraw the practice, and a governance programme has to plan for that lag rather than assume it away.'
    },
    {
        setup: 'Reviewers flag security concerns on your team, and you count each flag as a defect prevented.',
        question: 'What does that count overstate?',
        a: 'Reviewer workload',
        b: 'Defect severity',
        c: 'Actual remediation',
        e: 'Tool accuracy',
        mmr: 400,
        tags: ['Secure Code Review', 'Risk Management'],
        explanation: 'Across 135,560 review comments in OpenSSL and PHP, developers acted on roughly four in ten security ' +
            'concerns raised. About a third were merely acknowledged, and around a fifth went unfixed because the developer ' +
            'and reviewer disagreed on the solution. Raising a concern and resolving one are separate events, so a metric ' +
            'built on flags counts the first and reports it as the second.'
    },
    {
        setup: 'You are budgeting security practices and assume threat modelling is already common across teams.',
        question: 'Where does its adoption actually sit?',
        a: 'Highest adoption rate',
        b: 'Second most adopted',
        c: 'Among least adopted',
        e: 'Rising fastest',
        mmr: 400,
        tags: ['Secure Design & Lifecycle', 'Threat Modelling'],
        explanation: 'Practitioner surveys put threat modelling near the bottom of adoption, far behind penetration testing ' +
            'and code review, despite its prominence in every secure development lifecycle model. Cost, expertise and the ' +
            'difficulty of fitting it into an iterative workflow are the reasons practitioners give. The gap between how ' +
            'often a practice is recommended and how often it is done is worth checking before budgeting against the diagram.'
    },
    {
        setup: 'You roll one security practice bundle across teams of very different size and maturity.',
        question: 'Where does the bundle pay off most?',
        a: 'Brand new teams',
        b: 'Smallest inactive teams',
        c: 'Established busy teams',
        e: 'Equally across everything',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Risk Management'],
        explanation: 'Across 145,000 packages, the same measurable practices produced better outcomes in repositories that ' +
            'were mature, actively maintained, larger, widely used and carrying many contributors than in small or dormant ' +
            'ones. Practice effectiveness is moderated by the context it lands in, so a uniform mandate buys unequal value. ' +
            'The corollary is uncomfortable: the projects least able to absorb the overhead also gain least from it.'
    },
    {
        setup: 'You review 623 papers on multi-factor authentication before choosing a rollout strategy.',
        question: 'How many evaluated real users?',
        a: 'Nearly all papers',
        b: 'Half the papers',
        c: 'Under a tenth',
        e: 'None of them',
        mmr: 400,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'A systematic review of 623 recent papers found the majority proposing new multi-factor tools and only 9.1 percent performing any user evaluation. Across the 57 user-focused studies, researchers found lower adoption inevitable and avoidance pervasive where use was mandatory, with recruitment skewed toward particular demographics. The field builds mechanisms far faster than it measures whether people will use them.'
    },
    {
        setup: 'Your prompts urging staff to enable a second factor are ignored. You test new messaging at scale.',
        question: 'What raised adoption most?',
        a: 'Longer explanations',
        b: 'Stronger warnings',
        c: 'Motivation-aware messaging',
        e: 'Cash incentives',
        mmr: 400,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'A series of controlled in-the-wild experiments on one social network, averaging over 600,000 participants each, tested messaging that addressed users\' motivations, mental models and concerns about two-factor authentication alongside design patterns effective in other fields. Both improved adoption, and the study distilled them into best-practice patterns for encouraging protective behaviour. The effect sizes are per experiment and per platform.'
    },
    {
        setup: 'You are writing a company password standard and must choose between length and character-class rules.',
        question: 'Which policy produced stronger passwords?',
        a: 'Complexity rules',
        b: 'Both equally',
        c: 'Length requirements',
        e: 'Neither measurably',
        mmr: 400,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'Lab and online studies of policy variants, with length minimums of 12 to 16 characters, found that policies emphasising length produced passwords that were both stronger and more usable than policies demanding character-class complexity. Complexity rules push users toward predictable substitutions and patterns. The belief that symbols and digits make the stronger password is the folklore the standard has to write against.'
    },
    {
        setup: 'Your training vendor offers four message framings for post-click training pages.',
        question: 'What effect did framing have?',
        a: 'A large effect',
        b: 'A moderate effect',
        c: 'No significant effect',
        e: 'A negative effect',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A large-scale experiment tracked workers through a series of spear-phishing emails under four training conditions, each framing its message differently. Framing had no significant effect on the likelihood of clicking a later email, and many participants clicked every link or none regardless of training. The study could not evaluate the framing at all in the end, because employees did not read the training material.'
    },
    {
        setup: 'You schedule awareness training right before each simulation, expecting timing to matter.',
        question: 'What changed click rates most?',
        a: 'Training timing',
        b: 'Time of day',
        c: 'Personalised phrasing',
        e: 'Email length',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'In a controlled experiment across about 5,000 employees of a financial institution, employees were more likely to engage with simulation emails that used personalised phrasing, and click-through rates varied between business units. The timing of training before the simulated email did not significantly affect the rate. The lure moved the number and the schedule did not.'
    },
    {
        setup: 'The board asks what awareness training reliably changes, given the weak effect on behaviour.',
        question: 'What does it reliably improve?',
        a: 'Behaviour and habits',
        b: 'Nothing at all',
        c: 'Knowledge and attitudes',
        e: 'Reported incident counts',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A meta-analysis of end-user cybersecurity training found a large positive effect on knowledge and attitudes, measured shortly after training. The effect on actual behaviour was much weaker and not statistically distinguishable from zero. Training does something real and measurable. It is the thing the board usually wants, a change in what people do, that the evidence does not deliver.'
    },
    {
        setup: 'Your board doubts that ordinary code review can raise security concerns beyond a few flaw types.',
        question: 'How many weakness categories did reviewers raise?',
        a: 'Ten',
        b: 'Twenty',
        c: 'Thirty-five',
        e: 'Forty',
        mmr: 400,
        tags: ['Secure Code Review', 'Secure Coding'],
        explanation: 'Across 135,560 review comments in OpenSSL and PHP, reviewers raised security concerns in 35 of 40 coding weakness categories, so review reaches most kinds of weakness and is a viable security control. Some weaknesses tied to past vulnerabilities, such as memory and resource errors, were discussed less often than expected. Breadth of reach is this finding; how often security comes up at all is a separate and lower number.'
    },
    {
        setup: 'You must find 95 percent of a browser\'s vulnerabilities and have a learning tool to direct inspection.',
        question: 'How much code needs inspecting?',
        a: 'About two percent',
        b: 'About five percent',
        c: 'About twenty percent',
        e: 'About sixty percent',
        mmr: 400,
        tags: ['Secure Code Review', 'Vulnerability Management'],
        explanation: 'On Mozilla Firefox vulnerability data, an incremental learner that suggests which file to inspect next found 80, 90, 95 and 99 percent of vulnerabilities after inspecting 10, 16, 20 and 34 percent of files. Twenty percent of 28,750 files is still 5,750 files of human inspection. The tool makes the cost of protection visible rather than small.'
    },
    {
        setup: 'You staff reviews with developers who have fixed vulnerabilities before, at a cost.',
        question: 'What did such reviewers predict?',
        a: 'Slower reviews only',
        b: 'No difference',
        c: 'Fewer vulnerable files',
        e: 'More disputes',
        mmr: 400,
        tags: ['Secure Code Review', 'Risk Management'],
        explanation: 'In Chromium, files reviewed by more developers were counter-intuitively more likely to be vulnerable even after accounting for size, so adding eyes did not make vulnerabilities shallow. Files reviewed by developers with experience on prior vulnerability-fixing reviews were less likely to be vulnerable. Security experience in the reviewer, not the number of reviewers, is what the data rewards.'
    },
    {
        setup: 'You judge AI-generated code secure whenever two standard scanners report no findings.',
        question: 'How often did scanner verdicts match experts?',
        a: 'Nearly always',
        b: 'About nine in ten',
        c: 'About two in three',
        e: 'About one in three',
        mmr: 400,
        tags: ['Automated Vulnerability Detection', 'AI Assistants'],
        explanation: 'Against a human-validated ground truth over 1,080 LLM-generated samples, 61 percent were genuinely secure, and the two scanners classified 60 and 80 percent as secure, which looks like agreement. Per sample, only 65 percent of one tool\'s and 61 percent of the other\'s verdicts matched the truth. Aggregate rates hid the disagreement, and a clean scan is not a security verdict.'
    },
    {
        setup: 'A vendor\'s scanner scores near-perfect on a synthetic benchmark. You ask about real code.',
        question: 'How did real-code detection compare?',
        a: 'Matched the benchmark',
        b: 'Slightly lower',
        c: 'Missed most flaws',
        e: 'Exceeded it',
        mmr: 400,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'Static application security testing tools perform well on synthetic benchmarks and miss the large majority of vulnerabilities in real-world C and Java code carrying known CVEs. The miss rate depends on the vulnerability class. A benchmark score measures the tool against the benchmark\'s authors, and real codebases were not written to be found.'
    },
    {
        setup: 'You budget triage time for a scanner rollout at one minute per alarm.',
        question: 'What dominates industrial scanner output?',
        a: 'True positives',
        b: 'Duplicate alarms',
        c: 'False positives',
        e: 'Style warnings',
        mmr: 400,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'In industrial settings, mostly C and Java, false positives dominate static analysis output and each alarm carries a measurable manual inspection cost. Triage effort therefore scales with the alarms the tool raises, not with the flaws the code holds, and a rollout budgeted on the assumption that most alarms are real will run out of analyst time long before it runs out of alarms.'
    },
    {
        setup: 'App developers appear to prioritise security. You ask about the reasoning behind each activity.',
        question: 'Which activity had a security rationale?',
        a: 'Recruiting testers',
        b: 'Environment setup',
        c: 'Coding only',
        e: 'Choosing licences',
        mmr: 400,
        tags: ['Secure Design & Lifecycle', 'Secure Design'],
        explanation: 'In a task-based study with 44 app developers and a survey of 274, participants seemed to prioritise security across several activities, but only in the coding task was that behaviour underpinned by a security rationale. Developers treated writing code and choosing an SDK as the only security-relevant activities and disregarded the rest. Behaviour that looks secure can be an illusion until the reasoning behind it is opened.'
    },
    {
        setup: 'Engineers using AI assistants were observed on security-relevant coding tasks.',
        question: 'Where did their security thinking move?',
        a: 'Into the prompt',
        b: 'Into the design',
        c: 'Into reviewing output',
        e: 'Nowhere new',
        mmr: 400,
        tags: ['Secure Design & Lifecycle', 'AI Assistants'],
        explanation: 'Interviews and observation of fifteen professional engineers found that AI assistants reorganise rather than remove security thinking, shifting it from writing code to reviewing generated code. No observed participant specified a security requirement in an initial prompt, even when they held the relevant knowledge. This is a small 2026 study with few citations, so key the direction and not the count.'
    },
    {
        setup: 'A slide claims a flaw fixed after release costs a hundred times a design-time fix.',
        question: 'What does the evidence base actually hold?',
        a: 'A measured hundredfold',
        b: 'A measured tenfold',
        c: 'Practitioner ratings only',
        e: 'No early advantage',
        mmr: 400,
        tags: ['Secure Design & Lifecycle', 'Secure Design'],
        explanation: 'A practitioner survey found security activities performed early, in requirements and design, rated as the most impactful, which is a perception rather than a measured cost. A search aimed directly at the cost of fixing early against late returned simulations, formulas and position papers and no measurement, so the fixed multiplier is folklore. Early is favoured by practitioners. The hundredfold figure is not a finding.'
    },
    {
        setup: 'Your organisation adopts a bundle of measurable repository security practices across its npm packages.',
        question: 'What changed most measurably?',
        a: 'Vulnerability count only',
        b: 'Nothing measurable',
        c: 'Faster remediation',
        e: 'Download growth',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Supply Chain'],
        explanation: 'In the npm ecosystem, adopting a bundle of automatically measurable repository security practices was associated with fewer open vulnerabilities and substantially faster remediation and dependency-update times. The remediation and update effects are the strong part of the result. Vulnerability count alone is a weak and confounded measure, as the same research group\'s earlier low-fit models showed.'
    },
    {
        setup: 'After a public breach the board expects code security to improve for good.',
        question: 'What happened in almost half of cases?',
        a: 'A lasting improvement',
        b: 'A gradual improvement',
        c: 'No lasting change',
        e: 'An immediate regression',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Security Culture'],
        explanation: 'A survey of 863 developers investigating the effects of code breaches found that in almost half of cases code security did not increase afterwards, or increased only for a short time. Developer secure-coding sentiment and practice correlated weakly with measures of security culture and not at all with organisational size. A breach is an event, and culture is what decides whether it changes anything.'
    },
    {
        setup: 'Leadership blames individual developers for insecure code and plans stricter individual accountability.',
        question: 'What obstacles do developers name?',
        a: 'Their own apathy',
        b: 'Lack of skill',
        c: 'Organisational support',
        e: 'Tool cost',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Security Culture'],
        explanation: 'A survey of 123 employed North American developers found them self-motivated toward software security, with the majority not dismissing it. The real issues frequently stemmed from a lack of organisational or process support for handling security throughout development tasks. Holding individuals accountable for a gap the organisation created is the intervention this evidence argues against.'
    },
];
exports.default = cisoQuestions;
