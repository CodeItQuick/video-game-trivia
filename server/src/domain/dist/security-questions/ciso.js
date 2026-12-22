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
    {
        setup: 'Your board hears that any stricter password policy must burden staff more, so the current one stays.',
        question: 'What did the policy studies show about that trade-off?',
        a: 'Always holds',
        b: 'Holds for length',
        c: 'Not necessarily inverse',
        e: 'Reversed everywhere',
        mmr: 400,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'Lab and online studies of policy variants found password strength and usability are not necessarily inversely correlated, with usability measured by creation time, recall and dropout. Some stricter policies were both stronger and easier to live with, and length-based policies were the clearest case. The board\'s premise is a rule of thumb the measurements did not support.'
    },
    {
        setup: 'After a university imposed restrictive composition rules, you check what changed in how people chose passwords.',
        question: 'What did the rules change?',
        a: 'Personal information use',
        b: 'Password recycling',
        c: 'Dictionary-word similarity',
        e: 'Both habits above',
        mmr: 400,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'The restrictive composition policy reduced how closely passwords resembled dictionary words, which is what such rules target. It did not reduce the use of personally meaningful information or password recycling across systems, both measured by self-report. The rules changed the characters and left the habits that make a password predictable to someone who knows the user.'
    },
    {
        setup: 'You consider requiring staff to create accounts on outside sites only through your single-sign-on provider.',
        question: 'How would that change MFA coverage on those sites?',
        a: 'Little change',
        b: 'About a third',
        c: 'Roughly doubled',
        e: 'Universal coverage',
        mmr: 400,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'Only 42 percent of 208 popular sites supporting account creation offered any multi-factor authentication. If every account were created through a single-sign-on provider offering MFA and risk-based checks, 80 percent of those sites would gain MFA and 73 percent would block an obvious hijack attempt. The gain is real and it comes with a privacy cost, since nearly every such provider is a major third-party tracker.'
    },
    {
        setup: 'You want to detect new phishing campaigns quickly and consider your fourteen thousand employees as a sensor.',
        question: 'What did a 15-month deployment show?',
        a: 'Too noisy to use',
        b: 'Employees stopped reporting',
        c: 'Fast, practical detection',
        e: 'Unaffordable load',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'Over 15 months with a reporting button in 14,000 employees\' mail clients, using employees as a collective phishing detection mechanism proved practical in a large organisation: new campaigns were detected fast, the operational load was acceptable, and employees kept reporting over long periods. The same study found embedded training did not make those employees more resilient. The crowd is the control that worked.'
    },
    {
        setup: 'To ease time pressure you delay embedded phishing training until later in the day instead of on the click.',
        question: 'How did delayed training compare?',
        a: 'Much less effective',
        b: 'Slightly less effective',
        c: 'About as effective',
        e: 'Much more effective',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A large mixed-methods study at one company found that delaying embedded training to ease time pressure was as effective as the established practice of delivering it on the click. The effectiveness comes from the reminder of the threat rather than from the content, which is rarely consumed, so when the content arrives matters little. Rewards for secure behaviour did not improve it either.'
    },
    {
        setup: 'A ministry of ten thousand staff tested an information campaign and a simulation programme against giving away passwords.',
        question: 'How did the two interventions compare?',
        a: 'Information far better',
        b: 'Simulation far better',
        c: 'Both substantially effective',
        e: 'Neither effective',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'In the field experiment with over 10,000 Dutch ministry employees, information provision and simulated experience each substantially reduced the proportion who gave away their password, and combining them did not have a larger impact. Either intervention alone is the finding, which is a rare positive result in this literature, bounded to the password-giveaway measure it used.'
    },
    {
        setup: 'A Chromium reviewer with a heavy review load handles a change touching many directories.',
        question: 'What happened to detection odds?',
        a: 'They rose',
        b: 'They held',
        c: 'They fell',
        e: 'They vanished',
        mmr: 400,
        tags: ['Secure Code Review', 'Risk Management'],
        explanation: 'In the case-control study of 890 Chromium OS reviews, the number of directories under review, the reviewer\'s total number of reviews, and the file\'s number of prior commits each lowered the odds that a security defect was identified. Time spent, prior mutual reviews between the pair, and reviewing a bug fix raised them. Load and sprawl are the conditions under which review misses.'
    },
    {
        setup: 'Maintainers of popular npm packages are shown the security issues their reviewers raised.',
        question: 'How many raised issues were fixed?',
        a: 'Nearly all',
        b: 'About four fifths',
        c: 'About half',
        e: 'About a tenth',
        mmr: 400,
        tags: ['Secure Code Review', 'Vulnerability Management'],
        explanation: 'In 171 npm pull requests with a raised security issue, maintainers discussed the issues at length and about 55 percent were addressed and mitigated. The rest ended unfixed or ignored. Review catches the project-specific classes, race conditions, access control and regular-expression denial of service, and then hands them to a remediation process that closes roughly half.'
    },
    {
        setup: 'You consider a culture programme that gives developers a security identity, expecting their reviews to sharpen.',
        question: 'What did the preregistered experiment find?',
        a: 'Reviews sharpened markedly',
        b: 'Reviews sharpened slightly',
        c: 'No significant change',
        e: 'Reviews got worse',
        mmr: 400,
        tags: ['Secure Code Review', 'Security Culture'],
        explanation: 'Priming 124 freelance developers toward one of three social identities did not significantly change their code reviews. Attention to security was intermittent and heterogeneous, and developers varied in how they noticed, addressed and justified issues. The lesson the authors draw is that interventions must fit the individual development context, because a group identity did not move the group.'
    },
    {
        setup: 'Two thirds of the open-source projects you depend on document a static analyser in their contribution guide.',
        question: 'What does the documentation imply about enforcement?',
        a: 'Enforced in all',
        b: 'Enforced in most',
        c: 'Enforced in a third',
        e: 'Enforced in none',
        mmr: 400,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'Of 176 open-source projects inspected, 66 percent defined how to use specific static analysers and only 37 percent enforced their usage for new contributions. A documented tool is a recommendation. Developers, for their part, prioritise warnings by team policy and composition, and 71 percent attend to different categories depending on context, so even enforced tools are read selectively.'
    },
    {
        setup: 'A team reports its analyser is quiet because it suppressed the noise years ago.',
        question: 'What do suppressions do over time?',
        a: 'Shrink as code improves',
        b: 'Stay roughly constant',
        c: 'Grow continuously',
        e: 'Expire automatically',
        mmr: 400,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'Across projects in three languages and four analysers, the number of suppressions in a project tended to increase continuously over time. About half affected no warning at all, and some, including useless ones, could hide future warnings unintentionally. A quiet analyser in an old codebase may be quiet because it was told to be, and the telling has accumulated.'
    },
    {
        setup: 'A published model classifies analyser alarms as actionable or not with near-perfect accuracy on eight projects.',
        question: 'What should you expect in practice?',
        a: 'The same accuracy',
        b: 'Slightly lower accuracy',
        c: 'Far lower accuracy',
        e: 'Higher accuracy',
        mmr: 400,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'A detailed re-analysis of the Golden Features results found data leakage, with ground-truth labels leaking into features, and duplication, with test warnings present in training. The heuristic that labels a warning actionable also disagrees with human oracles and depends on which future revision is chosen as reference. The published performance is overoptimistic of what adoption would deliver.'
    },
    {
        setup: 'Your developers use an AI assistant. You add security prompts, insecure-suggestion warnings and a password-storage guideline.',
        question: 'What did those interventions achieve?',
        a: 'Eliminated weak choices',
        b: 'Halved weak choices',
        c: 'Raised awareness only',
        e: 'Made no difference',
        mmr: 400,
        tags: ['Secure Design & Lifecycle', 'AI Assistants'],
        explanation: 'In an online lab study with 76 freelance developers and a manipulated assistant suggesting MD5, security prompts, warnings and guidelines improved security awareness, and 32 percent of those notified about the insecure recommendation still accepted the weak implementation, often mistakenly considering it secure and expressing confidence. Awareness moved. The acceptance rate moved much less.'
    },
    {
        setup: 'You survey 274 app developers on which of their activities affect their app\'s security.',
        question: 'Which activities did they count as security-relevant?',
        a: 'All development activities',
        b: 'Testing and licensing',
        c: 'Coding and SDK choice',
        e: 'None of them',
        mmr: 400,
        tags: ['Secure Design & Lifecycle', 'Secure Design'],
        explanation: 'The survey confirmed the task-based study: developers perceived actively writing code and actively using external SDKs as the only security-relevant activities, and disregarded setting up environments, reviewing code, seeking help, seeking testers and licensing as having any security impact. The authors\' conclusion is that developers may write secure code and still not produce secure apps.'
    },
    {
        setup: 'You pick a cryptographic library for its excellent documentation and worked examples.',
        question: 'What did documentation improve in the experiment?',
        a: 'Security only',
        b: 'Both equally',
        c: 'Correctness, not security',
        e: 'Neither at all',
        mmr: 400,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'With 256 Python developers across five libraries, comprehensive documentation and easy code examples compensated for a more complicated API in functional correctness and participant satisfaction, and that compensation did not extend to security results. About a fifth of functionally correct solutions were believed secure when they were not. Good documentation gets the code working, and working is not the property that matters here.'
    },
    {
        setup: 'Only a fifth of open-source practitioners say a vulnerability should be discussed before disclosure.',
        question: 'How many were discussed publicly first anyway?',
        a: 'About a twentieth',
        b: 'About a fifth',
        c: 'Over two fifths',
        e: 'Nearly all',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Disclosure'],
        explanation: 'Across 8,073 open-source projects from 2017 to 2023, 42 percent of vulnerabilities were discussed in issue reports before their disclosure, while only 20 percent of surveyed practitioners advocated such discussion. Prior work had already found over a fifth of CVEs discussed publicly before a patch shipped. Stated preference and observed practice diverged in the same community, in the direction that exposes users.'
    },
    {
        setup: 'Your bounty hunters mostly report one family of vulnerabilities. Attackers exploit a different family.',
        question: 'What does the browser data recommend?',
        a: 'Close the programme',
        b: 'Raise all bounties',
        c: 'Redirect hunter incentives',
        e: 'Trust the hunters',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Bug Bounty'],
        explanation: 'In Chromium and Firefox reward programmes, vulnerabilities exploited by threat actors differed significantly from those reported either internally or externally, and external reports differed from internal ones. The authors\' recommendation is to incentivise hunters toward the types attackers actually exploit and toward development releases. The programme complements the internal team, and its aim can be steered.'
    },
    {
        setup: 'A well-known brand launches a bounty programme and expects its reputation to draw many valid reports.',
        question: 'What did brand and revenue predict?',
        a: 'Many more reports',
        b: 'Somewhat more',
        c: 'No significant effect',
        e: 'Fewer reports',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Bug Bounty'],
        explanation: 'Analysis of a large proprietary platform dataset with instrumental variables found a company\'s revenue and brand profile had no economically significant impact on the number of valid vulnerability reports its programme received. Researchers were largely motivated by non-monetary factors, with supply elasticity near 0.1 to 0.2. Programmes did receive fewer valid reports as they aged, which brand cannot offset.'
    },
    {
        setup: 'You defend a plan to drop password expiry and are asked what users lose without it.',
        question: 'What did expiry buy in password strength?',
        a: 'A large gain',
        b: 'A modest gain',
        c: 'No measurable gain',
        e: 'A measurable loss',
        mmr: 400,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'Users forced to change passwords produced replacements no stronger than the ones they replaced, by guessability estimates, and did not adopt markedly less secure coping behaviours either. The policy neither helps nor visibly hurts the password. Dropping it removes a cost with no measured benefit, and the argument for keeping it is the folklore that expiry alone improves security.'
    },
    {
        setup: 'Vendors offer you dozens of novel multi-factor mechanisms, each backed by a paper.',
        question: 'What did most such papers omit?',
        a: 'A threat model',
        b: 'A prototype',
        c: 'Any user evaluation',
        e: 'A cost estimate',
        mmr: 400,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'Of 623 papers on multi-factor authentication, 300 proposed new tools and only 9.1 percent performed any user evaluation. The user-focused studies that existed reported low adoption as inevitable and avoidance as pervasive under mandates, with reporting and methodological discrepancies and demographic biases in recruitment. A mechanism with a paper behind it usually has no users behind the paper.'
    },
    {
        setup: 'You must present the usability cost of a proposed password policy and want the measures the studies used.',
        question: 'How was usability measured?',
        a: 'User satisfaction surveys',
        b: 'Helpdesk call volume',
        c: 'Creation, recall, dropout',
        e: 'Login speed',
        mmr: 400,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'The lab and online policy studies measured usability by password creation time, recall success and participant dropout, and found strength and usability not necessarily inversely correlated across policy variants. Those are the measures behind the claim that a stricter policy is not automatically more burdensome. A presentation that uses them can compare the proposal with the studies directly.'
    },
    {
        setup: 'You must report the behavioural return on the awareness budget to the board.',
        question: 'What did the meta-analysis find for behaviour?',
        a: 'A large effect',
        b: 'A moderate effect',
        c: 'Indistinguishable from zero',
        e: 'A negative effect',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'The meta-analysis of end-user cybersecurity training found the behavioural effect much weaker than the effect on knowledge, and not statistically distinguishable from zero. Behaviour was mostly measured by phishing-click proxies, so the null is about that measure. The honest report is that the budget buys knowledge and attitudes, and that the behavioural return has not been shown.'
    },
    {
        format: 'standard',
        setup: 'All employees completed the yearly security awareness course. Your draft report to the board says that employees now know what the course taught. A systematic review found that knowledge gaps after awareness training were commonly above 30 percent.',
        question: 'Which measurement tests the statement in your report most directly?',
        a: 'The number of security incidents in the three months after the course',
        b: 'The confidence that employees report in a survey after the course',
        c: 'The answers that employees give in a quiz after the course',
        e: 'The time that employees spend on each part of the course',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A completed course shows that employees took part, and not what they learned. The systematic review found knowledge gaps commonly above 30 percent after awareness training, so the statement in the report needs a check. The levels vary by study, so the review does not say how large the gap is at your company. It is our conclusion that a quiz on the course is the most direct check, because it measures the knowledge itself. Confidence is the strongest wrong answer, but a person can feel sure and still be wrong. Incidents have many causes that are not related to the course. Before you report that people know something, measure what they know.',
        intent: {
            learningObjective: 'Choose a measurement that shows if employees learned the content of an awareness course that they completed.',
            assessmentType: 'practical-application',
            intendedAudience: 'a chief information security officer',
            requiredKnowledge: ['what security awareness training is'],
            essentialContext: ['all employees completed the course', 'the statement in the report is about knowledge', 'the review found that knowledge gaps commonly remain after training'],
            misconceptionTested: 'a completed awareness course shows that employees know its content',
            evidenceClaimIds: ['security-20'],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'Fewer incidents show that employees know the content of the course.',
                    whyPlausible: 'The purpose of the course is to prevent incidents, and a board asks about them.',
                    whyIncorrect: 'The number of incidents also depends on attackers and technical controls, so it does not show what employees know.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'Employees who feel confident know the content.',
                    whyPlausible: 'A survey after a course is common, and it asks the employees themselves.',
                    whyIncorrect: 'The survey measures an opinion about knowledge. A person can be confident and wrong.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'Employees who spend more time on the course learn its content.',
                    whyPlausible: 'A training system records the time, and very short times do suggest that a person skipped the text.',
                    whyIncorrect: 'Time shows that a page was open, and not what the person learned from it.',
                    isInvented: true,
                },
            ],
        },
    },
    {
        setup: 'When asked to pick one training format, your staff choose the classroom. The trial measured its added effect.',
        question: 'What did the trial conclude?',
        a: 'Preference tracked effect',
        b: 'Classroom cut susceptibility',
        c: 'Preference, not effect',
        e: 'Classroom raised susceptibility',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A mixed factorial trial added instructor-led classroom sessions to an existing video, game and text package and found no significant further reduction in phishing susceptibility, while participants preferred the classroom when forced to choose. Preference and effect are different measurements. The classroom buys satisfaction, which is worth something, and it was not protection.'
    },
    {
        setup: 'Developers name their main challenge when asked to check security in review.',
        question: 'What challenge did they name?',
        a: 'Tight time pressure',
        b: 'Poor tool quality',
        c: 'Lack of training',
        e: 'Constant management interference',
        mmr: 400,
        tags: ['Secure Code Review', 'Security Culture'],
        explanation: 'In ten interviews and a survey of 182 practitioners, developers reported the lack of training and security knowledge as their main challenge when checking for security in code review, followed by third-party libraries and interactions between parts of the code. Most companies provided no security training while expecting reviewers to catch security issues, and some developers disregarded security on assumptions about the application\'s dynamics.'
    },
    {
        setup: 'Your review process already catches pattern-shaped flaws with automated tools. You ask what human review adds.',
        question: 'Which issues need the human?',
        a: 'Hard-coded secrets',
        b: 'Outdated dependencies',
        c: 'Domain-dependent flaws',
        e: 'Formatting problems',
        mmr: 400,
        tags: ['Secure Code Review', 'Secure Coding'],
        explanation: 'In 171 npm pull requests with raised security issues, review was effective at identifying concerns that require in-depth knowledge of the project domain and implementation, such as race conditions, access control and regular-expression denial of service, while automated tools integrated in the development cycle handled frequent pattern-shaped cases. About 55 percent of raised issues were mitigated.'
    },
    {
        setup: 'Your security programme has a budget line for reviewer checklists and none for reviewer attention.',
        question: 'Which lever did the experiment support?',
        a: 'Tailored checklists alone',
        b: 'Both levers equally',
        c: 'Attention, not checklists',
        e: 'Neither lever measurably',
        mmr: 400,
        tags: ['Secure Code Review', 'Secure Coding'],
        explanation: 'In a controlled experiment with 150 developers, asking reviewers to focus on security raised the probability of detecting the vulnerability about eightfold, and a checklist added no further significant improvement even when tailored to the change. The result supports the mental-attitude hypothesis. The budget is on the lever the evidence did not move and off the one it did.'
    },
    {
        setup: 'You consider replacing your static analysers with a language model because its recall is higher.',
        question: 'What did the benchmark authors recommend?',
        a: 'Replace the scanners',
        b: 'Keep scanners only',
        c: 'A hybrid pipeline',
        e: 'Abandon both',
        mmr: 400,
        tags: ['Automated Vulnerability Detection', 'AI Assistants'],
        explanation: 'On real C# projects with 63 embedded vulnerabilities, three language models scored far higher F1 than three rule-based scanners, driven by recall, while producing more false positives and mislocating issues at line granularity. The authors recommend a hybrid: models early for broad, context-aware triage and deterministic scanners for high-assurance verification. Model generations move both numbers, so the balance is dated.'
    },
    {
        setup: 'You want a static analyser adopted and plan to argue the benefits to developers.',
        question: 'What do developers already believe?',
        a: 'Tools are useless',
        b: 'Tools are harmful',
        c: 'Tools are beneficial',
        e: 'Tools are optional',
        mmr: 400,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'Across interviews with 20 developers and surveys of 56 more, every participant felt static analysis use was beneficial, and the tools were still underused. The barriers were false positives and how warnings are presented, alongside reluctance to configure the tools. The argument for benefit is already won. The rollout stands or falls on what the tool does to the developer\'s day.'
    },
    {
        setup: 'You set a company-wide rule for which analyser warnings must be fixed before merge.',
        question: 'How do developers actually prioritise warnings?',
        a: 'By the tool\'s severity rank',
        b: 'By the warning\'s age',
        c: 'By team policy and context',
        e: 'By alphabetical order',
        mmr: 400,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'Surveys of 56 developers and interviews with 11 industrial experts found 71 percent paying attention to different warning categories depending on the development context, such as code review against regular development, and 63 percent relying on factors like team policies and composition when prioritising warnings to fix. A single company-wide severity rule is not how the warnings are read.'
    },
    {
        setup: 'Your maturity assessment shows strong detection and response activities and weak prevention.',
        question: 'How typical is that profile?',
        a: 'Rare and worrying',
        b: 'Unique to you',
        c: 'The common order',
        e: 'Backwards from norm',
        mmr: 400,
        tags: ['Secure Design & Lifecycle', 'Security Culture'],
        explanation: 'Across the firms assessed in the world\'s largest software security study, activities for detecting and responding to vulnerabilities were adopted earlier than activities for preventing them. The population chose to be assessed and the measure is self-reported activity. The profile is the common adoption order, not a sign of unusual neglect, and moving prevention up is the deliberate step most firms have not yet taken.'
    },
    {
        setup: 'A vendor claims that threat modelling is now standard practice across the industry.',
        question: 'What do the surveys show?',
        a: 'Widely adopted already',
        b: 'Adopted by most',
        c: 'Among the least adopted',
        e: 'Adopted almost universally',
        mmr: 400,
        tags: ['Secure Design & Lifecycle', 'Threat Modelling'],
        explanation: 'In reported industry surveys and a multivocal review, threat modelling is among the least adopted security practices, far behind penetration testing and code review. Adoption is self-reported, and teams that model threats informally would not count. Open-source interviews suggest the informal habit is common and the formal practice rare, so the vendor is describing the habit and selling the practice.'
    },
    {
        setup: 'Your secure lifecycle guidance distributes detection across every phase. You audit where teams actually detect.',
        question: 'What is the likely audit result?',
        a: 'Evenly spread',
        b: 'Weighted to design',
        c: 'Concentrated in testing',
        e: 'Mostly post-release',
        mmr: 400,
        tags: ['Secure Design & Lifecycle', 'Vulnerability Management'],
        explanation: 'A study of security smells in Python applications found vulnerability detection effort concentrating in the testing phase rather than distributed across the lifecycle, despite the lifecycle-wide guidance in secure development models. It is one language community, so the concentration is observed there and not proven everywhere. Guidance describes the intended distribution and the audit describes the real one.'
    },
    {
        setup: 'You benchmark your programme against the industry adoption curve for software security activities.',
        question: 'When did adoption start growing strongly?',
        a: 'Around 2005',
        b: 'Around 2010',
        c: 'Around 2015',
        e: 'It never did',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Security Culture'],
        explanation: 'The world\'s largest software security study found little consistent growth in the adoption of software security activities until around 2015 and strong growth since. The population is firms that chose to be assessed, and the measure is self-reported activity, not effectiveness. A programme benchmarked against that curve is being compared with the willing, which flatters neither side.'
    },
    {
        setup: 'A vendor sells a supply-chain scorecard and promises its aggregate score predicts vulnerability counts.',
        question: 'How much variance did such models explain?',
        a: 'Over half',
        b: 'About a third',
        c: 'About a tenth',
        e: 'Nearly all',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Supply Chain'],
        explanation: 'Models predicting vulnerability counts from Scorecard practice scores in npm and PyPI had R-squared values of 9 to 12 percent. Maintained, Code Review, Branch Protection and Security Policy were the most important practices, so the ranking holds, and the effect is small. A score that explains a tenth of the variance is a weak predictor sold as a strong one.'
    },
    {
        setup: 'A small inactive project adopts the same security practices as a large maintained one and expects the same return.',
        question: 'What does the ecosystem data predict?',
        a: 'An equal return',
        b: 'A larger return',
        c: 'A smaller return',
        e: 'No return either',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Supply Chain'],
        explanation: 'In the npm ecosystem, mature, actively maintained, larger and widely used projects gained more from the same security practices than small or inactive ones, with maturity measured by age, activity and downloads. Repository characteristics moderate the effect. The corollary is uncomfortable: the projects least able to absorb the overhead also gain least from it.'
    },
    {
        setup: 'You model the security budget as something users spend on compliance and can run out of.',
        question: 'What happens when the compliance budget runs out?',
        a: 'Users comply anyway',
        b: 'Users ask for help',
        c: 'Users work around it',
        e: 'Users quit',
        mmr: 400,
        tags: ['Passwords & Authentication', 'Security Culture'],
        explanation: 'Diary and interview studies in two organisations found unusable password policies imposing measurable productivity costs and driving users into insecure workarounds. The compliance budget framing holds that users have a finite tolerance for security effort, and a policy that exceeds it is not followed but circumvented. The cost was measured in time and behaviour, not in breaches.'
    },
    {
        setup: 'You must pick a default second factor for the whole workforce and can choose SMS codes or an authenticator app.',
        question: 'What did the population data support?',
        a: 'SMS, equally good',
        b: 'Neither matters',
        c: 'App, both far better',
        e: 'App only, SMS useless',
        mmr: 400,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'In a large identity provider\'s data, dedicated authenticator applications outperformed SMS-based authentication, and both provided significantly enhanced security compared with no MFA, with over 99.99 percent of MFA-enabled accounts remaining secure. The data is the vendor\'s own population of suspicious accounts. The default should be the app, and a workforce on SMS is still vastly better protected than one on passwords alone.'
    },
    {
        setup: 'Your MFA research summary notes recruitment patterns in the user studies it draws on.',
        question: 'What did the systematic review find in recruitment?',
        a: 'Representative samples',
        b: 'Random sampling',
        c: 'Demographic biases',
        e: 'Industry panels',
        mmr: 400,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'The systematic review of 623 multi-factor authentication papers found only 9.1 percent evaluating users at all, and among the 57 user-focused studies it noted several reporting and methodological discrepancies and trends in participant recruitment indicative of demographic biases. The evidence on adoption comes from a narrow slice of people, which bounds how far a rollout plan can lean on it.'
    },
    {
        setup: 'Your vendor argues embedded training after a click is the industry standard and therefore effective.',
        question: 'What did the long-term company study find?',
        a: 'Standard and effective',
        b: 'Effective for most',
        c: 'Not more resilient',
        e: 'Effective for seniors',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'Over 15 months and 14,000 employees at one company, embedded training during simulated phishing exercises, as commonly deployed in the industry, did not make employees more resilient to phishing and could have unexpected side effects making some more susceptible. The finding contradicted prior literature and common industry practice. Standard is a description of what is bought, not of what works.'
    },
    {
        setup: 'You decide where to concentrate phishing defences and have tenure data for the whole workforce.',
        question: 'Which cohort did the data single out?',
        a: 'Long-tenured staff',
        b: 'Middle managers',
        c: 'Recent hires',
        e: 'Technical staff',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'A simulation across about 300,000 employees of one multinational found susceptibility falling about 7 percent per year of tenure while reporting rose by a similar amount, and observational telemetry across 237 organisations found new hires in their first 90 days markedly more susceptible than tenured staff. Recent hires are a distinct risk cohort, and the defences that treat everyone alike spend least where risk is highest.'
    },
    {
        setup: 'A board member asks whether simulated phishing has any downside for the people who fail it.',
        question: 'What did the post-campaign measurement find?',
        a: 'No downside at all',
        b: 'Better morale overall',
        c: 'Stress and lower self-efficacy',
        e: 'Higher resignation rates',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'Among 408 employees measured immediately after a simulated campaign, those who clicked showed significantly higher stress and significantly lower phishing self-efficacy than those who reported the email, while both groups rated the campaign positive. Stress and self-efficacy play a key role in learning and behaviour change, so the downside falls on the people the programme most needs to reach.'
    },
    {
        setup: 'You are shown a code review dashboard that reports security as a share of all review discussion.',
        question: 'What share should you expect?',
        a: 'A majority',
        b: 'About a quarter',
        c: 'A few percent',
        e: 'Exactly zero',
        mmr: 400,
        tags: ['Secure Code Review', 'Security Culture'],
        explanation: 'In OpenStack and Qt, 614 of 20,995 keyword-selected review comments were security-related, and the study concludes security defects are not prevalently discussed in code review. That is a share of comments, while the separate finding that reviewers reach 35 of 40 weakness categories is a count of kinds. Both hold: review can reach most weaknesses and rarely talks about them.'
    },
    {
        setup: 'Your policy requires a dedicated security review only for changes above a size threshold.',
        question: 'What does the vulnerable-change data support?',
        a: 'Size is irrelevant',
        b: 'Small changes riskier',
        c: 'Risk rises with size',
        e: 'Only new files matter',
        mmr: 400,
        tags: ['Secure Code Review', 'Risk Management'],
        explanation: 'Across 267,046 review requests in ten projects, the likelihood of a vulnerability increased with the number of lines changed, modified files were more likely to contain vulnerabilities than new files, and less experienced contributors\' changes were 1.8 to 24 times more likely to be vulnerable. The authors recommend small incremental changes and a dedicated security review team. A size threshold points the right way.'
    },
    {
        setup: 'You are deciding whether human security review still earns its cost now that scanners run on every pull request.',
        question: 'What did the npm review study find humans added?',
        a: 'Nothing beyond scanners',
        b: 'Faster triage only',
        c: 'Project-specific flaw classes',
        e: 'Style enforcement',
        mmr: 400,
        tags: ['Secure Code Review', 'Secure Coding'],
        explanation: 'In 171 npm pull requests with raised security issues, human review was effective at identifying concerns that need in-depth knowledge of the project domain and implementation, such as race conditions, access control and regular-expression denial of service, while integrated tools handled frequent pattern-shaped cases. About 55 percent of raised issues were mitigated. The human finds what the scanner has no rule for.'
    },
    {
        setup: 'Your team sends detector findings to project owners and most come back rejected.',
        question: 'What did the rejecting developers doubt?',
        a: 'The reporter\'s motives',
        b: 'The licence terms',
        c: 'Capability and exploitability',
        e: 'The report format',
        mmr: 400,
        tags: ['Automated Vulnerability Detection', 'Cryptography'],
        explanation: 'When 57 vulnerability reports from cryptographic-misuse detectors went to Apache project developers, 30 were rejected against 9 accepted, over concerns about the tools\' capabilities, the correctness of suggested fixes and the exploitability of the reported issues. No detector was universally best on the benchmarks either. The gap between state-of-the-art tools and developer expectations is where the reports died.'
    },
    {
        setup: 'Your AI code policy accepts generated code when a static security scanner passes it.',
        question: 'How often did a scanner\'s per-sample verdict match experts?',
        a: 'Over ninety-five percent',
        b: 'About eighty percent',
        c: 'About sixty percent',
        e: 'Under twenty percent',
        mmr: 400,
        tags: ['Automated Vulnerability Detection', 'AI Assistants'],
        explanation: 'Against a human-validated ground truth on 1,080 LLM-generated samples, only 65 percent of Semgrep\'s and 61 percent of CodeQL\'s reports correctly matched the truth, even though aggregate secure rates looked similar. The study questions the reliability of static tools as sole evaluators of code security and calls for expert feedback. A pass from the scanner is a coin weighted only modestly toward correct.'
    },
    {
        setup: 'You are told the scanner already warned on the function where a vulnerability was later found, so the process worked.',
        question: 'What did the data say about that warning?',
        a: 'It described the flaw',
        b: 'It usually did',
        c: 'It usually did not',
        e: 'It never appeared',
        mmr: 400,
        tags: ['Automated Vulnerability Detection', 'Vulnerability Management'],
        explanation: 'Across 815 vulnerability-contributing commits in 92 C and C++ projects, at least 76 percent of warnings in vulnerable functions were irrelevant to the vulnerability those functions contained, and 22 percent of the commits remained undetected because of rule limitations. A warning on the right function is mostly a coincidence of location, and the process did not work in the way the claim implies.'
    },
    {
        setup: 'You consider a policy that lets developers import forum code as long as they review it for security first.',
        question: 'What did the developers who did import it say?',
        a: 'They always reviewed it',
        b: 'They found it clean',
        c: 'Most lacked the knowledge',
        e: 'Forums are vetted',
        mmr: 400,
        tags: ['Secure Design & Lifecycle', 'Secure Coding'],
        explanation: 'Surveying 133 and interviewing 15 authors of repositories that cloned insecure Stack Overflow snippets, researchers found some trusted their own skills to validate imported code, but the majority admitted they would need to learn more about security before they could properly do so. Others prioritised functionality or held that security was not their responsibility. A review-first policy asks for a skill most said they lack.'
    },
    {
        setup: 'Your developers have invented their own habits for managing the security risk of AI-generated code.',
        question: 'What did the interview study find about such habits?',
        a: 'Standardised by vendors',
        b: 'Enforced by policy',
        c: 'Informal and unsupported',
        e: 'Not needed',
        mmr: 400,
        tags: ['Secure Design & Lifecycle', 'AI Assistants'],
        explanation: 'Interviews and observation of fifteen professional engineers documented informal coping strategies developers had independently invented to manage AI security risk, none of which were supported by current tools or organisations. Security thinking had shifted from writing to reviewing code, and no participant put a security requirement in an initial prompt. It is a small 2026 study, so key the direction.'
    },
    {
        setup: 'You can fund either documentation for a hard cryptographic API or advice built into the API that flags misuse as it happens.',
        question: 'Which did the experiments support for security?',
        a: 'Documentation alone',
        b: 'Both equally',
        c: 'Integrated advice',
        e: 'Neither helped',
        mmr: 400,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'A controlled experiment with 53 participants found API-integrated security advice, which flags a misuse and proposes code changes close to the developer, significantly improved code security, with 73 percent of those who received it fixing insecure code. A separate 24-developer experiment found an IDE plugin raised security and speed. Documentation, in the 256-developer library study, improved correctness and not security.'
    },
    {
        setup: 'You justify a repository security practice programme to the board and are asked for the measured outcome, not the vulnerability count.',
        question: 'Which outcome carries the result?',
        a: 'Fewer downloads',
        b: 'Higher star counts',
        c: 'Faster remediation',
        e: 'Slower releases',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Supply Chain'],
        explanation: 'In the npm ecosystem, adopting a bundle of measurable repository security practices was associated with fewer open vulnerabilities and with substantially faster remediation and dependency-update times. The remediation and update effects are the strongest part of the result, while raw vulnerability count is weak and confounded by attention. The board number is how fast the packages fix what is found.'
    },
    {
        setup: 'You present your programme\'s adoption of security activities against the industry curve since 2015.',
        question: 'What does the industry curve show since then?',
        a: 'Flat adoption',
        b: 'Declining adoption',
        c: 'Strong growth',
        e: 'Erratic swings',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Security Culture'],
        explanation: 'The world\'s largest software security study found little consistent growth in adoption of software security activities until around 2015 and strong growth since. The population is firms that chose to be assessed against a maturity model, and the measure is self-reported activity rather than effectiveness. Since 2015, standing still against that curve is falling behind the willing.'
    },
    {
        setup: 'You size the internal security team and a director argues the bounty programme covers the same ground.',
        question: 'What did rediscovery analysis show about internal patching?',
        a: 'Wasted effort',
        b: 'Redundant with hunters',
        c: 'Clear benefit',
        e: 'Slower than hunters',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Bug Bounty'],
        explanation: 'Using the probability of rediscovery as a measure of how hard a vulnerability is to find, the Chromium and Firefox studies found that internal discovery and patching provide clear benefits by making vulnerabilities harder for threat actors to find, and that external, internal and exploited vulnerabilities differ significantly. The bounty complements the team, and neither covers the other\'s ground.'
    },
    {
        setup: 'You decide whether to issue hardware keys company-wide or rely on authenticator codes, and want the strongest evidence for each.',
        question: 'What kind of evidence favours the key?',
        a: 'Field breach statistics',
        b: 'Vendor case studies',
        c: 'Formal protocol analysis',
        e: 'User surveys',
        mmr: 400,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'An automated formal analysis of Google 2-step variants and FIDO U2F under a threat model with phishing, malware and human omission found the hardware-bound factor resisting scenarios the code-based variants did not. It is a proof over a model rather than field measurement, so it says what can be attacked and not how often it is. The field data on MFA effectiveness covers apps and SMS, not keys.'
    },
    {
        setup: 'You report to the board on the value of the MFA rollout using the identity provider\'s own study.',
        question: 'What caveat belongs in the report?',
        a: 'MFA barely helped',
        b: 'SMS was useless',
        c: 'Vendor data, suspicious accounts',
        e: 'Results are peer-reviewed',
        mmr: 400,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'The finding that over 99.99 percent of MFA-enabled accounts stayed secure and that risk fell by about 99 percent comes from a commercial identity provider\'s own population of accounts showing suspicious activity, reported by its staff in a preprint. The direction and order of magnitude are what the report can carry. The decimals, and the population they describe, are the caveat.'
    },
    {
        setup: 'You must choose between a novel MFA scheme with a security proof and a common one with user studies.',
        question: 'What adoption evidence does the novel scheme likely have?',
        a: 'Probably strong',
        b: 'Equivalent to common',
        c: 'Probably absent',
        e: 'Irrelevant',
        mmr: 400,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'Of 623 papers on multi-factor authentication, 300 proposed new tools and only 9.1 percent performed any user evaluation. A novel scheme with a security proof is therefore very likely to arrive without any evidence about whether people will use it, and the user studies that exist found low adoption inevitable and avoidance pervasive under mandates. The common scheme has the evidence the novel one lacks.'
    },
    {
        setup: 'You approve embedded phishing training knowing employees rarely read the landing page.',
        question: 'What effect are you actually buying?',
        a: 'Knowledge transfer',
        b: 'Deterrence by sanction',
        c: 'A periodic reminder',
        e: 'Nothing at all',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'A large mixed-methods study at one company found the effectiveness of embedded training comes from its nudging effect, the periodic reminder that the threat exists, rather than from its content, which employees rarely consume for lack of time and perceived usefulness. Delayed delivery worked as well as immediate. Phishing was found to be an attention problem, and the reminder is what the purchase delivers.'
    },
    {
        setup: 'You are shown a 2013 embedded-training experiment as evidence that training works.',
        question: 'What did it actually find?',
        a: 'Training halved clicks',
        b: 'Framing mattered',
        c: 'No framing effect',
        e: 'Everyone improved',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'The experiment tracked workers through spear-phishing emails under four framing conditions and found framing had no significant effect on later clicks, with many participants clicking every link or none regardless of training. It could not evaluate the framing because employees failed to read the training materials. As evidence that training works, it is a study that could not test the training.'
    },
    {
        setup: 'Healthcare peers cite falling click rates over years of campaigns as proof their awareness efforts work.',
        question: 'What limits that inference?',
        a: 'Sample too small',
        b: 'Too few campaigns',
        c: 'Campaigns and efforts confounded',
        e: 'Rates actually rose',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'Across 95 campaigns and 2.97 million emails at six US healthcare institutions, repeated campaigns were associated with lower odds of a later click. The campaigns ran alongside other awareness efforts, so the association cannot separate the effect of the simulations from everything else the institutions did. The number is real. What caused it is not identified.'
    },
    {
        setup: 'You audit whether raised security concerns in review become fixes.',
        question: 'What outcome was most common after a raised concern?',
        a: 'An attempted fix',
        b: 'An escalation',
        c: 'A mere acknowledgement',
        e: 'A revert',
        mmr: 400,
        tags: ['Secure Code Review', 'Risk Management'],
        explanation: 'In OpenSSL and PHP, developers attempted to address raised security concerns in 39 to 41 percent of cases, merely acknowledged 30 to 36 percent, and left 18 to 20 percent unfixed after disagreement about the solution. Attempts and acknowledgements are close, and together with disagreements the non-fix outcomes outnumber the fixes. Identification in review does not imply remediation.'
    },
    {
        setup: 'A director wants to certify individual developers as security reviewers based on years of experience.',
        question: 'What does the controlled review study say about that criterion?',
        a: 'Strongly predictive',
        b: 'Moderately predictive',
        c: 'Not predictive',
        e: 'Inversely predictive',
        mmr: 400,
        tags: ['Secure Code Review', 'Secure Coding'],
        explanation: 'When thirty hired developers reviewed a web application with seven seeded vulnerabilities, none found all of them and more experience did not necessarily mean a more accurate or effective reviewer. Reports of false vulnerabilities correlated with reports of valid ones. Years of experience is the wrong criterion for the certificate; specific security review experience is the one the Chromium data rewards.'
    },
    {
        setup: 'You allocate the security review team\'s time by contributor experience and change size.',
        question: 'Which combination did the data mark highest risk?',
        a: 'Veteran, small change',
        b: 'Veteran, large change',
        c: 'Newcomer, large change',
        e: 'Newcomer, small change',
        mmr: 400,
        tags: ['Secure Code Review', 'Risk Management'],
        explanation: 'Across 267,046 review requests in ten projects, less experienced contributors\' changes were 1.8 to 24 times more likely to be vulnerable and likelihood rose with lines changed, with modified files riskier than new ones. Experienced contributors still authored most vulnerable changes in absolute terms because they authored most changes. Per change, the newcomer\'s large diff is where the team\'s time goes.'
    },
    {
        setup: 'A vendor demonstrates a false-alarm filter trained and tested on the same projects, with near-perfect scores.',
        question: 'What flaw did the re-analysis expose in such setups?',
        a: 'Too few projects',
        b: 'Wrong metrics',
        c: 'Leakage and duplication',
        e: 'Old tool versions',
        mmr: 400,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'The detailed re-analysis of the Golden Features approach found ground-truth labels leaking into features that measured the proportion of actionable warnings in a context, and many warnings in the test set also present in the training set. The heuristic oracle also disagreed with human labels. The near-perfect results were overoptimistic of true performance, which is the lesson for any vendor demonstration.'
    },
    {
        setup: 'You set procurement criteria for a static analyser and a vendor offers detection benchmarks only.',
        question: 'What did the usability audit say most tools lack?',
        a: 'Breadth of detection rules',
        b: 'Breadth of language support',
        c: 'Fix support and clear messages',
        e: 'Speed of analysis runs',
        mmr: 400,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'A systematic evaluation of 46 static analysis tools against 36 usability criteria found more than half offering poor warning messages, about three quarters providing hardly any fix support, and integration of user knowledge strongly neglected. Detection is what vendors benchmark and usability is where the tools fall down, and it is the usability gap that developers name as the reason they stop using them.'
    },
    {
        setup: 'You mandate a specific cryptographic-misuse detector company-wide because it topped one benchmark.',
        question: 'What did the six-tool study say about a single winner?',
        a: 'One tool led everywhere',
        b: 'Benchmarks agreed',
        c: 'No universal winner',
        e: 'All tools equal',
        mmr: 400,
        tags: ['Automated Vulnerability Detection', 'Cryptography'],
        explanation: 'Six tools applied to three benchmarks produced no universal winner, though CogniCrypt, CogniGuard and Xanitizer outperformed SonarQube. When the tools\' reports went to 200 Apache projects, developers rejected 30 of 39 answered reports over capability, fix correctness and exploitability. A mandate built on one benchmark picks a tool the other benchmarks may not favour, for reports developers may not accept.'
    },
    {
        setup: 'Your incident review concludes the vulnerability came from a careless developer and recommends a checklist.',
        question: 'What does the contest analysis suggest the review missed?',
        a: 'A tooling failure',
        b: 'A testing gap',
        c: 'A conceptual misunderstanding',
        e: 'A staffing problem',
        mmr: 400,
        tags: ['Secure Design & Lifecycle', 'Secure Coding'],
        explanation: 'Analysis of 94 contest projects and 866 exploits found simple mistakes in 21 percent of projects and vulnerabilities arising from a misunderstanding of security concepts in 78 percent, among teams with baseline security experience. An incident review that stops at carelessness and prescribes a checklist addresses the smaller class. The larger class is conceptual, and a checklist does not teach a concept.'
    },
    {
        setup: 'You set policy for AI-assisted coding and assume a warning banner on insecure suggestions is sufficient.',
        question: 'What did the manipulated-assistant study find about warnings?',
        a: 'Fully effective at blocking',
        b: 'Mostly effective at blocking',
        c: 'A third still accepted',
        e: 'Actively counterproductive overall',
        mmr: 400,
        tags: ['Secure Design & Lifecycle', 'AI Assistants'],
        explanation: 'In an online lab study with 76 freelance developers, a manipulated assistant suggested MD5 for password storage. Security prompts, warnings and guidelines improved awareness, and 32 percent of those notified about the insecure recommendation still accepted the weak implementation, often calling it secure with confidence. A banner is one control, and the study measured how much it leaves through.'
    },
    {
        setup: 'Your secure development guidance covers coding and says little about tooling choices, help-seeking and testing arrangements.',
        question: 'What does the app developer study suggest about that gap?',
        a: 'Gap is harmless',
        b: 'Coding is all that matters',
        c: 'Insecure apps from secure code',
        e: 'Developers cover it anyway',
        mmr: 400,
        tags: ['Secure Design & Lifecycle', 'Secure Design'],
        explanation: 'In a task-based study and a survey of app developers, participants treated only writing code and choosing an SDK as security-relevant and disregarded the surrounding activities, even though those have security impact. The authors conclude that without a holistic focus developers may write secure code but not produce secure apps. Guidance that stops at coding reproduces the developers\' own blind spot.'
    },
    {
        setup: 'You fund security practices across a portfolio of internal packages, some heavily used and some dormant.',
        question: 'Where does the ecosystem data say the return concentrates?',
        a: 'The dormant packages',
        b: 'Evenly across all',
        c: 'Mature, busy packages',
        e: 'The newest packages',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Supply Chain'],
        explanation: 'In the npm ecosystem, mature, actively maintained, larger and widely used projects gained more from the same security practices than small or inactive ones, with maturity measured by age, activity and downloads. The return concentrates where the activity is. The dormant packages are the hardest to justify spending on and the ones the data says gain least.'
    },
    {
        setup: 'Your secure coding metrics are all green, and you consider reporting that the security culture is healthy.',
        question: 'What does the two-organisation study say about that report?',
        a: 'Justified',
        b: 'Probably justified',
        c: 'Not supported',
        e: 'Culture is metrics',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Security Culture'],
        explanation: 'Measuring both secure coding practice and secure coding culture in two organisations found they do not reliably correlate: strong practice can coexist with weak culture. The instruments differ, so the finding is about the gap and not its size. Green practice metrics report practice. A statement about culture needs a measurement of culture, and the metrics are a finger pointing at the moon.'
    },
    {
        setup: 'Your board treats the annual compliance certificate as the primary evidence that customer data is safe.',
        question: 'What does the compliance literature say the certificate proves?',
        a: 'The customer data is safe today',
        b: 'A breach is now impossible',
        c: 'A standard was met on a date',
        e: 'Attackers are deterred from trying',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Compliance'],
        explanation: 'Across payment-card, health and ISO-style standards, compliance is not equivalent to being secure, and adherence alone does not prevent exploitable flaws; certified organisations have been breached through the systems that passed. A certificate records that a standard was met at a point in time within the standard\'s scope. It is evidence of an audit, and the board is treating it as evidence of safety.'
    },
];
exports.default = cisoQuestions;
