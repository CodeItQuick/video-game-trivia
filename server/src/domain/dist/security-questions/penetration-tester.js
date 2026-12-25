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
    {
        setup: 'Users insist that a security rule matters. None can explain why, and the evidence for it is scant.',
        question: 'What produced the conviction?',
        a: 'Personal experience',
        b: 'Formal training',
        c: 'Repeated advice',
        e: 'Peer pressure',
        mmr: 300,
        tags: ['Passwords & Authentication', 'Security Culture'],
        explanation: 'Users studied under password expiry policies had internalised the advice as important even though the evidence supporting it was scant, because it had been repeated to them for years. Repetition, not evidence, produced the confidence. The population and the advice were both about password expiry, so the finding is anchored there even if the mechanism looks general.'
    },
    {
        format: 'scenario',
        setup: 'A client wants stronger passwords. Its plan removes the required digit and symbol from the password policy, and the minimum stays at eight characters. The client bases the plan on studies of password policies. In the studies, policies that emphasize length gave stronger and more usable passwords than policies that emphasize digits and symbols. The length policies had minimums of 12 to 16 characters.',
        question: 'Do the studies show that this plan gives stronger passwords?',
        a: 'Yes, because the plan removes the required digit and symbol',
        b: 'Yes, because people choose longer passwords without such rules',
        c: 'No, because the plan does not increase the minimum length',
        e: 'No, because strong passwords need a digit and a symbol',
        mmr: 300,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'Lab and online studies found that policies that emphasize length gave stronger and more usable passwords than policies that emphasize character classes, such as digits and symbols. The length policies had minimums of 12 to 16 characters. The plan of the client keeps eight characters, so it is not a policy of the kind that did well. That the result does not transfer to this plan is our conclusion, because the finding is about longer minimums. The strongest wrong answer gives the credit to the removal of the digit and the symbol. That removal alone adds no length. When you remove character rules, raise the minimum length in the same change.',
        intent: {
            learningObjective: 'Judge if the evidence for length-based password policies supports a policy that removes character rules and keeps a short minimum.',
            assessmentType: 'evidence-interpretation',
            intendedAudience: 'a penetration tester',
            requiredKnowledge: ['what a password policy is'],
            essentialContext: ['the plan removes the digit and symbol rules', 'the minimum stays at eight characters', 'the studied length policies had minimums of 12 to 16 characters'],
            misconceptionTested: 'a policy gets the benefit of the length studies when it only removes the character rules',
            evidenceClaimIds: ['security-28'],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'The removal of the character rules is what makes passwords stronger.',
                    whyPlausible: 'The policies that emphasize digits and symbols did worse in the studies.',
                    whyIncorrect: 'The better policies had minimums of 12 to 16 characters, and the plan keeps eight.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'People use the freedom from character rules to choose longer passwords.',
                    whyPlausible: 'A long phrase is easier to type and remember when it needs no symbol.',
                    whyIncorrect: 'The studied policies required the length. The studies in the setup do not show that people add length when the minimum stays at eight.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'A password without a digit and a symbol is weak.',
                    whyPlausible: 'Many password forms require both, and more kinds of characters do give more possible passwords.',
                    whyIncorrect: 'In the studies, policies that emphasize length gave stronger passwords than policies that emphasize digits and symbols.',
                    isInvented: true,
                },
            ],
        },
    },
    {
        setup: 'A password database leaks. Half your accounts had a second factor and half did not.',
        question: 'How did MFA change compromise among leaked accounts?',
        a: 'Made no difference',
        b: 'Roughly halved it',
        c: 'Cut it ninety-eight percent',
        e: 'Roughly doubled it',
        mmr: 300,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'In a large identity provider\'s data, multi-factor authentication reduced the risk of compromise by 99.22 percent across the whole population and by 98.56 percent in the specific case of leaked credentials. The leak is the scenario a second factor exists for, and the reduction there is nearly as large as overall. The data is the vendor\'s own, so hold the magnitude and not the decimals.'
    },
    {
        setup: 'You read the primary studies behind a training vendor\'s claims. Nearly every one reports success.',
        question: 'What dominates their study designs?',
        a: 'Randomised trials',
        b: 'Long field experiments',
        c: 'Small pretest-posttest',
        e: 'Independent replications',
        mmr: 300,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A systematic review of cybersecurity training methods found most primary studies reporting training as effective regardless of topic or delivery method, with the literature dominated by small samples and non-experimental pretest-posttest designs. The weakness is in the literature\'s design, not in any one programme. A body of studies that agree because none could have found a null is weaker than it looks.'
    },
    {
        setup: 'You are choosing between one annual phishing simulation and a programme that adapts to each employee over time.',
        question: 'Which design reduced susceptibility most?',
        a: 'Annual simulation',
        b: 'Quarterly simulation',
        c: 'Adaptive reinforced',
        e: 'Single detailed module',
        mmr: 300,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'A review of simulation-based phishing training found it reduces susceptibility most when it is adaptive to prior behaviour, behaviour-aware, and reinforced over time rather than delivered once. The studies are mostly organisational. Adaptive means the next simulation is shaped by the last click, which is a different programme from a fixed calendar of identical tests.'
    },
    {
        setup: 'After a simulated phishing campaign you survey employees who clicked and employees who reported.',
        question: 'How did the clickers differ?',
        a: 'Lower stress',
        b: 'Higher self-efficacy',
        c: 'Higher stress',
        e: 'No difference',
        mmr: 300,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'Among 408 employees surveyed immediately after a simulated campaign, those who clicked reported significantly higher stress and significantly lower phishing self-efficacy than those who reported the email. Both groups nonetheless rated the campaign positive and effective. Stress and self-efficacy shape learning, so a campaign that raises one and lowers the other in the people who most need to learn is working against itself.'
    },
    {
        setup: 'Reviewers already know to look for security. You tailor a checklist to the exact change under review.',
        question: 'What did the tailored checklist add?',
        a: 'A large gain',
        b: 'A modest gain',
        c: 'No significant gain',
        e: 'A measurable loss',
        mmr: 300,
        tags: ['Secure Code Review', 'Secure Coding'],
        explanation: 'In the 150-developer experiment, asking reviewers to focus on security raised detection roughly eightfold, and a checklist on top of that prompt produced no further significant improvement, even when tailored to the change and the vulnerabilities it contained. The experiment used one vulnerability type, so the null is about adding a checklist to attention, not about checklists in general.'
    },
    {
        setup: 'Your lead cites Linus\'s Law: given enough eyeballs, all bugs are shallow. You check it against vulnerabilities.',
        question: 'What did files with more reviewers show?',
        a: 'Fewer vulnerabilities',
        b: 'No relationship',
        c: 'More vulnerabilities',
        e: 'Faster fixes',
        mmr: 300,
        tags: ['Secure Code Review', 'Risk Management'],
        explanation: 'Across 159,254 Chromium code reviews and 667 post-release vulnerabilities, files reviewed by more developers were counter-intuitively more likely to be vulnerable, even after accounting for file size. Files reviewed by developers with prior vulnerability-fixing experience were less so. Lack of security experience and lack of collaborator familiarity were the risk factors, not a shortage of eyes.'
    },
    {
        setup: 'You propose requiring review on every pull request and are asked what the security evidence is.',
        question: 'What kind of evidence supports it?',
        a: 'Randomised trials',
        b: 'Vendor case studies',
        c: 'Large observational data',
        e: 'None at all',
        mmr: 300,
        tags: ['Secure Code Review', 'Vulnerability Management'],
        explanation: 'The evidence that review coverage travels with fewer security bugs comes from 3,126 GitHub projects with 382,771 pull requests, analysed with regression models. It is large and observational, and the outcome is reported security bugs rather than confirmed vulnerabilities. That is a real basis for a policy and an honest description of it: association at scale, not a trial.'
    },
    {
        setup: 'Your web application is scanned by a static tool only. A colleague proposes adding dynamic and interactive testing.',
        question: 'What did combining them change?',
        a: 'Nothing detectable changed',
        b: 'Fewer false positives',
        c: 'More flaw classes found',
        e: 'Faster scanning only',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'A study of web applications against the OWASP Top Ten found that combining static, dynamic and interactive analysis detected more vulnerability classes than any one technique alone. More classes is the measured gain, not necessarily more true findings, and the study is one set of applications. The techniques see different things because they look at the program in different states.'
    },
    {
        setup: 'A language model reviews your repository for vulnerabilities and reports far more findings than the scanner did.',
        question: 'What else does it bring?',
        a: 'Precise locations',
        b: 'Fewer false positives',
        c: 'More false positives',
        e: 'Slower runs only',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'AI Assistants'],
        explanation: 'Against static analysers on repo-level benchmarks, 2024 and 2025 language models achieved markedly higher recall, finding more real vulnerabilities, while producing markedly more false positives and mislocating findings at line granularity. The recall is real and so is the noise. A later model generation can move both numbers, so the balance is dated to the models measured.'
    },
    {
        setup: 'You audit 46 static analysis tools and count how many explain a warning well.',
        question: 'How many gave poor warning messages?',
        a: 'Almost none',
        b: 'About a quarter',
        c: 'More than half',
        e: 'All of them',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'A systematic usability evaluation of 46 mainly non-proprietary static analysis tools found more than half offering poor warning messages. Developers name warning presentation as one of their two main barriers to using the tools at all, alongside false positives, so the audit and the interviews describe the same gap from two sides.'
    },
    {
        setup: 'You plan a security programme and schedule prevention activities first, detection later.',
        question: 'What order do organisations actually adopt?',
        a: 'Prevention first',
        b: 'Both together',
        c: 'Detection first',
        e: 'Neither reliably',
        mmr: 300,
        tags: ['Secure Design & Lifecycle', 'Security Culture'],
        explanation: 'In the world\'s largest software security study, activities for detecting and responding to vulnerabilities were adopted earlier than activities for preventing them. The population is firms that chose to be assessed, and the order is one of adoption, not of value. Organisations reach for the practices that show them a problem before the ones that stop it arising.'
    },
    {
        setup: 'You budget for threat modelling on the assumption most teams already do penetration testing and code review too.',
        question: 'How does threat modelling adoption compare?',
        a: 'Ahead of both',
        b: 'Level with both',
        c: 'Far behind both',
        e: 'Unmeasured',
        mmr: 300,
        tags: ['Secure Design & Lifecycle', 'Threat Modelling'],
        explanation: 'In reported industry surveys, threat modelling is among the least adopted security practices, far behind penetration testing and code review. Adoption is self-reported, and a team that models threats informally would not count, which open-source interviews suggest is most of them. The formal practice is rare even where the informal habit is common.'
    },
    {
        setup: 'Your scanner reports a cryptographic API misuse. A developer says these are almost always harmless.',
        question: 'How many misuses were high severity?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'About half',
        e: 'Nearly all',
        mmr: 300,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'A critical study of 936 Java applications built a vulnerability model for cryptographic misuses and found nearly half of them high severity, including hard-coded credentials and potential man-in-the-middle exposure. It also found that about every fourth misuse of the most-flagged hashing class was an effective false positive in a non-security context. Half harmless and half severe is not almost always harmless.'
    },
    {
        setup: 'The same repository security practices are rolled out to a large busy project and a tiny dormant one.',
        question: 'Which gains more from them?',
        a: 'The tiny one',
        b: 'Both equally',
        c: 'The large one',
        e: 'Neither gains',
        mmr: 300,
        tags: ['Practice Adoption & Governance', 'Supply Chain'],
        explanation: 'In the npm ecosystem, repository characteristics moderate practice effectiveness: mature, actively maintained, larger and widely used projects gain more from the same practices than small or inactive ones. Maturity was measured by age, activity and downloads. The uncomfortable corollary is that the projects least able to absorb the overhead also see the least return on it.'
    },
    {
        setup: 'An organisation scores highly on every secure coding practice you can measure.',
        question: 'What does that say about its culture?',
        a: 'Strong as well',
        b: 'Probably strong',
        c: 'Not reliably anything',
        e: 'Certainly weak',
        mmr: 300,
        tags: ['Practice Adoption & Governance', 'Security Culture'],
        explanation: 'Measuring secure coding practice and secure coding culture in two organisations found the two do not reliably correlate: an organisation with strong practice can still have weak culture. The instruments differ, so the finding is about the gap and not its size. The practice score is a finger pointing at the moon, and the culture is the moon.'
    },
    {
        setup: 'You can mandate secure coding through policy or invest in developers who care about security.',
        question: 'Which produced better outcomes?',
        a: 'External mandates',
        b: 'Both equally',
        c: 'Internal motivation',
        e: 'Neither measurably',
        mmr: 300,
        tags: ['Practice Adoption & Governance', 'Security Culture'],
        explanation: 'Interview and survey work on software security in practice found that developers who are internally motivated toward security produce better security outcomes than those responding to external mandates. Outcomes are self-reported quality of practice, so the finding is about the developers\' own account. The mandate buys compliance with the mandate. Motivation buys the behaviour the mandate was written to produce.'
    },
    {
        setup: 'You have tried plain reminders to enable a second factor. A researcher suggests borrowing design patterns from other fields.',
        question: 'What did the large-scale experiments find?',
        a: 'Patterns backfired',
        b: 'No effect',
        c: 'Patterns raised adoption',
        e: 'Only fear worked',
        mmr: 300,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'Controlled messaging experiments on one social network, averaging 622,419 participants each, tested both messaging addressing users\' motivations and mental models and UX design patterns found effective in other fields. Both improved two-factor adoption, and the study distilled a set of best-practice patterns for encouraging protective behaviour. Persuasion is a design problem with measurable answers.'
    },
    {
        setup: 'Your threat model includes malware on the user\'s machine and a human who skips a verification step.',
        question: 'Which second factor held up best?',
        a: 'SMS codes',
        b: 'App-generated codes',
        c: 'Hardware-bound key',
        e: 'Email links',
        mmr: 300,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'A formal analysis in the applied pi calculus modelled TLS channels, infected computers, phishing and human omission, and compared variants of Google 2-step with FIDO U2F using an automated prover. The hardware-bound factor resisted scenarios that code-based two-step did not, and small modifications improved several protocols. It is a proof over a model, so it states what an attacker can do, not how often one does.'
    },
    {
        setup: 'A colleague argues expiry at least forces attackers to start over every 90 days.',
        question: 'How efficiently was the next password derived?',
        a: 'Rarely at all',
        b: 'With heavy computation',
        c: 'Efficiently from the old',
        e: 'Only with hints',
        mmr: 300,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'Using real expired-password histories from one university and an algorithmic framework confirmed analytically, researchers showed an attacker who holds an old password can efficiently derive the replacement, because users transform passwords in predictable ways. The attacker does not start over. The policy assumes a fresh guess, and the data shows a short search.'
    },
    {
        setup: 'Over twenty campaigns, fewer than one employee in five never clicked a simulation.',
        question: 'How many clicked at least twice?',
        a: 'About a tenth',
        b: 'About a quarter',
        c: 'About two thirds',
        e: 'Nearly everyone',
        mmr: 300,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'At one US healthcare system, 5,416 employees received all twenty campaigns. Only 975, 17.9 percent, clicked none, and 3,565, 65.3 percent, clicked at least two. Click rates fell over the campaigns for everyone, and the mandatory programme for those who clicked five or more did not bring them down to the rest. Repeat clicking was the norm, not the exception.'
    },
    {
        setup: 'Your vendor reports a click rate without saying how hard the lure was.',
        question: 'What does the difficulty scale predict?',
        a: 'Nothing reliable',
        b: 'Reporting only',
        c: 'Click rates',
        e: 'Training uptake',
        mmr: 300,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'In a 12,511-employee study, the NIST Phish Scale predicted user behaviour: click rates roughly doubled from easy lures at 7 percent to hard lures at 15 percent, while training showed no significant main effect on clicks or reports. A click rate without a difficulty rating is a number without a denominator, and a vendor comparing campaigns without it is comparing lures.'
    },
    {
        setup: 'Your onboarding programme treats new hires like everyone else for phishing risk.',
        question: 'How susceptible were new hires?',
        a: 'Same as tenured',
        b: 'Slightly higher',
        c: 'Markedly higher',
        e: 'Lower than tenured',
        mmr: 300,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'Observational telemetry across 237 organisations found new hires in their first 90 days substantially more susceptible to phishing, 71 percent against 49 percent for tenured staff, about a 45 percent relative increase. A large single-company simulation found susceptibility falling about 7 percent per year of tenure. The first months are a distinct risk cohort, and generic training treats it as average.'
    },
    {
        setup: 'Reviewers judge candidate security patches. Some are correct, some wrong, some partly right.',
        question: 'What did reviewers find easiest?',
        a: 'Confirming correct patches',
        b: 'Spotting partial patches',
        c: 'Rejecting wrong patches',
        e: 'Ranking all three',
        mmr: 300,
        tags: ['Secure Code Review', 'Tooling'],
        explanation: 'Among 72 master\'s students judging patches proposed by automated repair tools, it was easier to identify wrong patches than to recognise correct ones, and correct patches were not confused with partially correct ones. Reviewers are skilled at discarding and less confident at accepting. Telling them a patch came from a security tool then raised acceptance regardless of correctness.'
    },
    {
        setup: 'A vulnerability inspection is stopped early. Human reviewers have missed half of what they read.',
        question: 'What could the learning tool recover?',
        a: 'Almost nothing',
        b: 'About a quarter',
        c: 'Nearly all misses',
        e: 'Only new files',
        mmr: 300,
        tags: ['Secure Code Review', 'Vulnerability Management'],
        explanation: 'On Firefox data, even when human reviewers failed to identify half of the vulnerabilities in the files they inspected, the incremental learner could detect 96 percent of the missed ones by double-checking half of the inspected files. The tool corrects human error as well as directing effort. The steep cost, thousands of files at 20 percent of the codebase, stays.'
    },
    {
        setup: 'Security is rarely raised in review at your company. You ask what happens when it is.',
        question: 'What did reviewers usually do?',
        a: 'Only raised a flag',
        b: 'Blocked the merge',
        c: 'Proposed a fix',
        e: 'Escalated to security',
        mmr: 300,
        tags: ['Secure Code Review', 'Secure Coding'],
        explanation: 'In OpenStack and Qt, security defects were not prevalently discussed in code review, but where they were, more than half of reviewers provided explicit fixing strategies or solutions and developers tended to follow the suggestions. The two main reasons a raised defect stayed unfixed were a judgement that it was not worth fixing now and disagreement between developer and reviewer.'
    },
    {
        setup: 'You review your Java project\'s warning suppressions to clean up the false positives you assume they mark.',
        question: 'What did most suppressions turn out to be?',
        a: 'Genuine false positives',
        b: 'Expired warnings',
        c: 'Debt and misreadings',
        e: 'Vendor defaults',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'Across 1,425 open-source Java projects using FindBugs or SpotBugs, false positives accounted for a minor share of suppressions. A significant number introduced technical debt, suggesting disregard for code quality or a lack of guidance from the tool, and others came from misleading suggestions and incorrect assumptions. The study is a preprint with few citations, so hold the direction.'
    },
    {
        setup: 'Six cryptographic-misuse detectors are run on three benchmarks. A vendor claims one dominates.',
        question: 'What did the six-tool comparison show?',
        a: 'One tool dominated',
        b: 'All were equivalent',
        c: 'No universal winner',
        e: 'All failed',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Cryptography'],
        explanation: 'None of the six tools was found universally better than the others across the three benchmarks, though CogniCrypt, CogniGuard and Xanitizer outperformed SonarQube. The tools differ in approach and in which misuses they cover. When the reports went to Apache developers, most were rejected over capability, fix correctness and exploitability, which is a gap between tools and expectations no ranking closes.'
    },
    {
        setup: 'Adding a second C analyser caught flaws the first missed. Your lead asks about the cost.',
        question: 'What did the second tool cost?',
        a: 'Nothing extra',
        b: 'Longer builds only',
        c: 'Many more warnings',
        e: 'Licence fees only',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'On C code, combining multiple static analysers reduced the false negative rate at the cost of flagging substantially more code for review, because each tool adds its own warning volume. Fewer misses and more noise arrive together. A clean report from one tool was never a statement about the code, and the second tool shows how much the first left behind while doubling the triage.'
    },
    {
        setup: 'You blame developers for misusing a cryptographic library and ask its authors how they chose its abstractions.',
        question: 'What did library designers report?',
        a: 'Formal usability methods',
        b: 'User testing programmes',
        c: 'Intuition and legacy',
        e: 'Standards alone',
        mmr: 300,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'Twenty-one experienced developers of cryptographic libraries described design decisions spanning abstraction levels and shaped heavily by cryptographic standards, other libraries, legacy code and their own intuitions. They lacked systematic knowledge for defining usability or balancing it against security and flexibility, and relied on self-tests, personal experience and opinion. The misuse begins upstream of the person who typed it.'
    },
    {
        setup: 'A Java team wants an IDE plugin that generates cryptographic code for a chosen use case and keeps checking it.',
        question: 'What did the controlled experiment measure?',
        a: 'Slower, more secure',
        b: 'Faster, less secure',
        c: 'Faster and more secure',
        e: 'No measurable change',
        mmr: 300,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'In a controlled experiment with 24 Java developers, the CogniCrypt plugin, which guides configuration, generates the code for a use case and continuously analyses it for misuse, significantly improved code security and sped up cryptography-related tasks. Developers valued the code generation most. Integrating the generated code into a project remained the hard part.'
    },
    {
        setup: 'You compare crypto misuse studies across languages and notice Python\'s rate is far lower.',
        question: 'What did the authors credit?',
        a: 'Fewer Python projects',
        b: 'Better Python developers',
        c: 'Library API design',
        e: 'Weaker detection',
        mmr: 300,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'With 52.26 percent of 895 Python projects showing a misuse against Java rates approaching 99 percent, the authors concluded that some Python crypto libraries\' API design helps developers avoid the misuses that were far more common in Java and C. The comparison is between ecosystems with different libraries, and the library, not the language or the programmer, is what the finding points at.'
    },
    {
        setup: 'You correlate developers\' secure-coding practice with the size of their organisation.',
        question: 'What did practice correlate with?',
        a: 'Organisation size',
        b: 'Team headcount',
        c: 'Security culture',
        e: 'Nothing measured',
        mmr: 300,
        tags: ['Practice Adoption & Governance', 'Security Culture'],
        explanation: 'Among 863 organically sourced developers, secure-coding sentiment and practice did not correlate with organisational statistics such as size, but did correlate weakly with measures of security culture, indicating that organisational support and secure development go together. The same survey found breaches raising code security only briefly or not at all in almost half of cases.'
    },
    {
        setup: 'A manager says developers dismiss security and must be made to care.',
        question: 'What did surveyed developers report?',
        a: 'They dismiss it',
        b: 'They resent it',
        c: 'They are motivated',
        e: 'They defer to tools',
        mmr: 300,
        tags: ['Practice Adoption & Governance', 'Security Culture'],
        explanation: 'In a survey of 123 employed North American developers, participants were self-motivated toward software security and the majority did not dismiss it. What they identified were obstacles: a lack of organisational or process support for handling security throughout development tasks. The finding points beyond the individual to the organisation, which is where the manager\'s intervention is not aimed.'
    },
    {
        setup: 'You are told bug hunters earn a living from browser reward programmes, so payouts must be enormous.',
        question: 'What did the payout data show?',
        a: 'Salary-level earnings',
        b: 'Steady repeat income',
        c: 'Mostly single rewards',
        e: 'No payouts at all',
        mmr: 300,
        tags: ['Practice Adoption & Governance', 'Bug Bounty'],
        explanation: 'Over three years the Chrome and Firefox programmes paid about 580,000 and 570,000 dollars in total. Finding vulnerabilities for them typically did not yield a salary comparable to a full-time job, and the common case for a recipient was having received exactly one reward. The programmes were economically efficient for the vendors precisely because the hunters were not employees.'
    },
    {
        setup: 'A peer insists password expiry still improves security because their company keeps it.',
        question: 'What does the company survey show that reflects?',
        a: 'Evidence for expiry',
        b: 'Regulatory pressure',
        c: 'Slow abandonment',
        e: 'Better outcomes',
        mmr: 300,
        tags: ['Passwords & Authentication', 'Compliance'],
        explanation: 'Three years after national guidance withdrew its recommendation for periodic password expiry, roughly half of surveyed German companies still required it. Keeping the policy reflects the slow abandonment of a withdrawn recommendation, not evidence in its favour. Other national contexts were not measured, and the belief that expiry helps is the folklore the guidance itself abandoned.'
    },
    {
        setup: 'Participants used two-factor authentication on a simulated bank almost daily for two weeks.',
        question: 'What did they want afterwards?',
        a: 'To disable it',
        b: 'Far fewer prompts',
        c: 'It on sensitive accounts',
        e: 'A single method',
        mmr: 300,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'After two weeks of near-daily logins with one of five two-factor methods, participants generally gave the methods high marks and many expressed an interest in using two-factor authentication to add security to their sensitive online accounts. The belief that daily use turns people against it did not hold among people who actually did it.'
    },
    {
        setup: 'Your team plans to solve password reuse by rolling out a password manager to everyone.',
        question: 'What did the observational study measure for manager users?',
        a: 'Reuse was eliminated',
        b: 'Reuse was halved',
        c: 'No measured effect',
        e: 'Reuse actually increased',
        mmr: 300,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'Observing 154 participants\' real passwords found reuse, especially partial reuse, more prevalent than self-report had suggested, and password manager use showed no measured effect on reuse or strength. Manager users were few, so that null is weak rather than decisive. A rollout may still help, and the evidence that it does is not yet there.'
    },
    {
        setup: 'Employees who received more instances of a certain embedded training content are compared with those who received fewer.',
        question: 'What happened to their later failure rate?',
        a: 'Fell with each instance',
        b: 'Fell then plateaued',
        c: 'Could rise',
        e: 'Unmeasured',
        mmr: 300,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'In the eight-month randomised experiment over 19,500 employees, for specific types of training content, users who received and completed more instances could have an increased likelihood of failing subsequent simulations. Most users spent minimal time with the material. More of the wrong content was not neutral, and the study concludes current programmes offer limited practical value.'
    },
    {
        setup: 'You add cash rewards for employees who report simulated phishing emails.',
        question: 'What did rewards do to secure behaviour?',
        a: 'Improved it markedly',
        b: 'Improved it slightly',
        c: 'Did not improve it',
        e: 'Worsened it noticeably',
        mmr: 300,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'In a large mixed-methods study at one company, rewards did not improve secure behaviour, delaying training to ease time pressure was as effective as immediate delivery, and the effect that embedded training does have comes from the periodic reminder rather than from its content. Phishing was found to be an attention problem more than a knowledge one, and a reward does not buy attention.'
    },
    {
        setup: 'A 2013 experiment tried to test whether message framing changes phishing susceptibility.',
        question: 'Why could it not answer the question?',
        a: 'Too few participants',
        b: 'Emails were blocked',
        c: 'Training went unread',
        e: 'Framing was identical',
        mmr: 300,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'The experiment tracked workers through carefully crafted spear-phishing emails under four framing conditions and found no significant effect, with many participants clicking all links or none. It was unable to determine whether the framing changed susceptibility at all, because employees failed to read the training materials. The intervention never reached the people it was designed to persuade.'
    },
    {
        setup: 'Your pull requests get many AI review comments and you assume injection flaws are covered.',
        question: 'What did the assistant\'s comments mostly address?',
        a: 'Injection and scripting',
        b: 'Authentication gaps',
        c: 'Style and typos',
        e: 'Dependency versions',
        mmr: 300,
        tags: ['Secure Code Review', 'AI Assistants'],
        explanation: 'A 2025 evaluation of a general-purpose AI code review assistant on seeded flaws found it frequently missing critical classes such as injection and cross-site scripting, and directing its feedback at style and typographical issues instead. The finding is about that product generation. Comment volume is not coverage, and the flaws that matter most were the ones it talked about least.'
    },
    {
        setup: 'Developers reviewing the same code notice different issues, fix them differently and justify themselves differently.',
        question: 'What did the experiment conclude?',
        a: 'Standardise the reviewers',
        b: 'Prime a shared identity',
        c: 'Fit the individual context',
        e: 'Replace with tools',
        mmr: 300,
        tags: ['Secure Code Review', 'Security Culture'],
        explanation: 'In a preregistered experiment with 124 freelance developers, social identity priming did not significantly change code review, and qualitative analysis found attention to security intermittent and heterogeneous. Many developers do think about security, differently from one another. The conclusion is that effective interventions must be appropriate to the individual development context.'
    },
    {
        setup: 'Thirty hired developers reviewed a web application with seven seeded vulnerabilities.',
        question: 'How many found all seven?',
        a: 'Most',
        b: 'Half',
        c: 'None',
        e: 'Seniors',
        mmr: 300,
        tags: ['Secure Code Review', 'Secure Coding'],
        explanation: 'None of the thirty subjects found all confirmed vulnerabilities, more experience did not necessarily mean a more accurate or effective reviewer, and reports of false vulnerabilities correlated with reports of valid ones. The application carried cross-site scripting, cross-site request forgery and SQL injection. No individual review is complete, and seniority does not change that.'
    },
    {
        setup: 'You train a model to filter analyser false alarms, labelling a warning actionable if it disappears in a later revision.',
        question: 'What did the re-analysis find about that label?',
        a: 'Matches humans well',
        b: 'Slightly noisy',
        c: 'Disagrees with humans',
        e: 'Perfectly reliable',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'The re-analysis of the Golden Features studies found the warning oracle, a heuristic comparing warnings in one revision with a future reference revision, produces labels that do not agree with human oracles, and that the choice of reference revision changes the warning distribution. Together with data leakage and duplication, this made the published near-perfect results overoptimistic.'
    },
    {
        setup: 'A developer sees a warning, understands it, and asks the analyser how to fix it.',
        question: 'How many of 46 tools could help?',
        a: 'Nearly all',
        b: 'About half',
        c: 'About a quarter',
        e: 'None at all',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'The systematic usability evaluation of 46 mainly non-proprietary static analysis tools against 36 criteria found about three quarters providing hardly any fix support, more than half offering poor warning messages, and integration of user knowledge strongly neglected. About a quarter could help with the fix. The rest hand over a finding and stop.'
    },
    {
        setup: 'You compare two analysers that find the same real flaws in your industrial C codebase. One raises far more alarms.',
        question: 'Which is cheaper to run in practice?',
        a: 'The noisier one',
        b: 'They cost the same',
        c: 'The quieter one',
        e: 'Neither has a cost',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'In industrial settings, mostly C and Java, false positives dominate static analysis output and each alarm imposes a measurable manual inspection cost. Two tools that find the same flaws differ in cost by the number of alarms an analyst must read. Triage time scales with output, so the quieter tool is cheaper in the only currency triage spends.'
    },
    {
        setup: 'You ask a cryptographic library\'s designers how they decided the API was usable enough to ship.',
        question: 'What did they rely on?',
        a: 'Formal user studies',
        b: 'Published usability standards',
        c: 'Self-tests and opinion',
        e: 'Formal verification proofs',
        mmr: 300,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'Twenty-one experienced developers of cryptographic libraries reported lacking systematic knowledge for defining usability or balancing it against security and flexibility, and consequently relying on usability self-tests, personal experience and opinion. Their design decisions were shaped by standards, other libraries, legacy code and intuition. The misuse rate downstream begins with how usability was judged upstream.'
    },
    {
        setup: 'A consultant sells a proprietary STRIDE variant as the one that elicits the most threats.',
        question: 'What basis does the evidence give that claim?',
        a: 'Strong support',
        b: 'Moderate support',
        c: 'No practical support',
        e: 'Support for older variants',
        mmr: 300,
        tags: ['Secure Design & Lifecycle', 'Threat Modelling'],
        explanation: 'Human-subject experiments comparing STRIDE variants found the choice between them had no practical impact on threat elicitation performance, so selection should follow organisational need rather than claimed method superiority. The comparison was on threats elicited, not on vulnerabilities shipped, so even the variant that fits your organisation is not thereby shown to make the software safer.'
    },
    {
        setup: 'Developers in a study accepted an insecure hashing suggestion from an AI assistant after being warned about it.',
        question: 'How did they describe their choice?',
        a: 'A known compromise',
        b: 'A temporary placeholder',
        c: 'Secure, with confidence',
        e: 'Forced by deadline',
        mmr: 300,
        tags: ['Secure Design & Lifecycle', 'AI Assistants'],
        explanation: 'Of 76 freelance developers on a password-storage task with a manipulated assistant suggesting MD5, 32 percent of those notified about the insecure recommendation still accepted the weak implementation, mistakenly considering it secure and often expressing confidence in their choice. Trust in AI-generated code was high even when insecure. The warning raised awareness without displacing the confidence.'
    },
    {
        setup: 'Your audit measures secure coding practice. A colleague says that also tells you about the team\'s security culture.',
        question: 'What did the two-organisation measurement show?',
        a: 'They track closely',
        b: 'Culture predicts practice',
        c: 'They can diverge',
        e: 'Culture is unmeasurable',
        mmr: 300,
        tags: ['Practice Adoption & Governance', 'Security Culture'],
        explanation: 'Measuring both secure coding practice and secure coding culture in two organisations found they do not reliably correlate: strong practice can sit beside weak culture. The two instruments differ, so the finding is about the existence of the gap rather than its size. An audit of practice is a finger pointing at the moon, and culture is the thing it points at.'
    },
    {
        setup: 'A compliance drive mandates secure coding standards across every team.',
        question: 'What did mandated developers produce, compared with motivated ones?',
        a: 'Better outcomes',
        b: 'Equal outcomes',
        c: 'Worse outcomes',
        e: 'Faster delivery',
        mmr: 300,
        tags: ['Practice Adoption & Governance', 'Security Culture'],
        explanation: 'Developers internally motivated toward security produced better security outcomes than those responding to external mandates, in interview and survey work where outcomes are the developers\' own account of practice quality. The mandate buys compliance with the mandate. What it does not buy is the behaviour the mandate was written to produce, which is what the motivated developers had.'
    },
    {
        setup: 'Your dependency scanner found a known vulnerability a year ago. You check whether it was fixed.',
        question: 'What did most such cases show?',
        a: 'Fixed within weeks',
        b: 'Fixed within months',
        c: 'Still present',
        e: 'Project abandoned',
        mmr: 300,
        tags: ['Practice Adoption & Governance', 'Supply Chain'],
        explanation: 'Across 450 Java, Python and Ruby projects observed after every commit for a year, most publicly known dependency vulnerabilities persisted through the whole period, 78, 98 and 66 percent respectively, and the resolved ones took three to five months. Activity, popularity and developer experience did not predict better handling. A year later, the likeliest state is unchanged.'
    },
    {
        setup: 'Your proposed policy is stricter and, in the study measures, also easier to create and recall passwords under.',
        question: 'Is that combination consistent with the evidence?',
        a: 'No, impossible',
        b: 'Only for short passwords',
        c: 'Yes, observed',
        e: 'Only in theory',
        mmr: 300,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'Lab and online studies of policy variants found password strength and usability are not necessarily inversely correlated, with usability measured by creation time, recall and dropout. Some stricter policies, length-based ones especially, were both stronger and easier to live with. A policy that is stricter and more usable is not a contradiction. It is one of the observed outcomes.'
    },
    {
        setup: 'After composition rules landed, you check whether staff stopped reusing one password across systems.',
        question: 'What did the self-reports show?',
        a: 'Recycling stopped',
        b: 'Recycling fell sharply',
        c: 'Recycling continued',
        e: 'Recycling was banned',
        mmr: 300,
        tags: ['Passwords & Authentication', 'Passwords'],
        explanation: 'After a university imposed restrictive composition rules, passwords grew less like dictionary words, but the rules did not reduce the use of personally meaningful information or password recycling across systems, both measured by self-report. Recycling is a habit about how many secrets a person keeps, and a rule about which characters a secret contains does not touch it.'
    },
    {
        setup: 'You run controlled experiments on two-factor prompts with hundreds of thousands of users per arm.',
        question: 'What did the study distil from them?',
        a: 'A single best prompt',
        b: 'A legal template',
        c: 'Best-practice design patterns',
        e: 'A pricing model',
        mmr: 300,
        tags: ['Passwords & Authentication', 'Multi-Factor Authentication'],
        explanation: 'Large-scale in-the-wild controlled messaging experiments on one social network, averaging 622,419 participants each, tested messaging aimed at users\' motivations and concerns alongside design patterns effective in other fields, and distilled a set of best-practice design patterns for encouraging protective behaviour. The output is reusable patterns for security prompts rather than one winning sentence.'
    },
    {
        setup: 'Your awareness vendor measures success by test scores and your board wants fewer clicks.',
        question: 'Where does the evidence say those two part ways?',
        a: 'They move together',
        b: 'Scores lag clicks',
        c: 'Knowledge moves, behaviour barely',
        e: 'Clicks move, scores do not',
        mmr: 300,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A meta-analysis of end-user cybersecurity training found a large effect on knowledge and attitudes and a much weaker effect on behaviour, not statistically distinguishable from zero, with behaviour measured mostly by phishing-click proxies. The vendor\'s metric and the board\'s goal are measured separately, and the evidence moves the first far more than the second.'
    },
    {
        format: 'scenario',
        id: 'v9ILLQF8dpWX-2',
        setup: [
            'A client trained its employees against phishing. Now it wants to remove the email filter:',
            '| Time | Phishing that the filter stops | Delivered phishing that succeeds |',
            '| --- | --- | --- |',
            '| Before the course | 90% | 24% |',
            '| Now | 90% | 12% |',
            '| Under the plan | 0% | 12% |',
            'Attackers send the same number of messages each month.',
        ].join('\n'),
        question: 'How many phishing messages succeed under this plan, compared with before the course?',
        a: 'About half as many, because employees fall for half the share',
        b: 'About as many, because the training makes up for the filter',
        c: 'About five times as many, because employees see ten times the messages',
        e: 'About ten times as many, because the filter stops no messages',
        mmr: 300,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'When you remove one control, the other control meets everything that the first one stopped. The filter stops 90% of the phishing, so employees get ten times the messages without it. Take 100 phishing messages. Before the course, 10 passed the filter and 24% of them succeeded, which is about 2.4. Under the plan, all 100 arrive and 12% succeed, which is 12, or five times as many. The answer of ten times counts the lost filter and forgets that the training halved the share. Before you remove a control, calculate what the other one lets through. The numbers of this client are an example. A systematic review found that susceptibility to phishing commonly stays above 10% after training. The level varies by study and by what counts as susceptibility, so do not plan for a share near zero.',
        intent: {
            learningObjective: 'Predict how the removal of an email filter changes the number of successful phishing messages when training leaves a remaining susceptibility.',
            assessmentType: 'prediction',
            intendedAudience: 'a penetration tester',
            requiredKnowledge: ['what phishing is', 'what an email filter does'],
            essentialContext: ['Decisive clue: the filter stops 90% of the messages, and none under the plan', 'the share of delivered messages that succeed falls from 24% to 12%', 'attackers send the same number of messages', 'the comparison is with the time before the course'],
            misconceptionTested: 'trained employees can replace the email filter',
            evidenceClaimIds: ['security-20'],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'The result depends only on the share of messages that employees fall for.',
                    whyPlausible: 'The training did halve that share, and the client reports this number.',
                    whyIncorrect: 'Ten times as many messages arrive without the filter, so half the share still gives more successful messages.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'One control replaces another control of the same risk.',
                    whyPlausible: 'The training and the filter both reduce successful phishing.',
                    whyIncorrect: 'The training halves the successes, and the removal of the filter multiplies them by ten.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'The removal of the filter is the only change since the course.',
                    whyPlausible: 'The number of messages that arrive does increase ten times.',
                    whyIncorrect: 'Employees now fall for half the share, so the increase is five times and not ten.',
                    isInvented: true,
                },
            ],
            needsSoftwareKnowledge: false,
            reasoning: 'apply',
            depthException: 'The objective compares two controls of one risk. The client who pays for the test must be able to follow it with no software knowledge.',
        },
    },
    {
        setup: 'Staff prefer instructor-led sessions to your video and game modules, so you plan to switch to the classroom.',
        question: 'What did the trial find about that preference?',
        a: 'It tracked the effect closely',
        b: 'It predicted fewer clicks',
        c: 'It did not track effect',
        e: 'It was not measured',
        mmr: 300,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A trial in one organisation added instructor-led classroom training to an existing video, game and text package and found no significant further reduction in phishing susceptibility, while participants preferred the classroom when forced to choose. Preference and effect were measured separately and did not agree. Switching to the preferred format buys satisfaction, which the trial did not find to be protection.'
    },
    {
        setup: 'You look for review conditions in Chromium that made a security defect more likely to slip through.',
        question: 'Which condition worked against detection?',
        a: 'A bug-fix change',
        b: 'Familiar reviewer pairs',
        c: 'Many directories touched',
        e: 'Longer review time',
        mmr: 300,
        tags: ['Secure Code Review', 'Risk Management'],
        explanation: 'In the case-control study of 890 Chromium OS reviews, the number of directories under review, the reviewer\'s total review count and the file\'s prior commit count each lowered the odds that a security defect was identified. Time to complete the review, mutual reviews between the pair and reviewing a bug fix raised them. Sprawl and load are the conditions under which review misses.'
    },
    {
        setup: 'Developers say they always consider security in review, but only after you ask them about security.',
        question: 'What does that answering pattern indicate?',
        a: 'Consistent unprompted attention',
        b: 'Deliberate evasion tactics',
        c: 'Attention is prompted',
        e: 'Perfect security recall',
        mmr: 300,
        tags: ['Secure Code Review', 'Security Culture'],
        explanation: 'Interviews and a survey of 182 practitioners found most developers do not immediately report focusing on security during code review, and only after being asked about it do they state they always consider it and acknowledge its importance. The attention exists when prompted. Left unprompted, in a company that provides no security training, it is intermittent, which is also what the experiments measure.'
    },
    {
        setup: 'A colleague proposes that all reviewers be primed as security experts before each review.',
        question: 'What did priming do in the controlled experiment?',
        a: 'Doubled detection',
        b: 'Improved detection slightly',
        c: 'No significant change',
        e: 'Reduced detection',
        mmr: 300,
        tags: ['Secure Code Review', 'Security Culture'],
        explanation: 'In a preregistered between-group experiment, 124 freelance developers were primed toward one of three social identities before code review tasks. The priming did not significantly change the review. Attention to security was intermittent and heterogeneous, so the effective intervention has to fit the individual context, and a blanket identity prime is not it.'
    },
    {
        setup: 'You defend running three static analysers on the C codebase against a complaint about triage volume.',
        question: 'What does the combination buy?',
        a: 'Fewer total warnings',
        b: 'Faster build times',
        c: 'Fewer false negatives',
        e: 'Nothing measurable gained',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'On C code, combining multiple static analysers reduces the false negative rate, so fewer real vulnerabilities are missed, at the cost of flagging substantially more code for review as each tool adds its own warnings. The complaint about volume is accurate and so is the defence. The trade is fewer misses for more triage, and both sides of it are measured.'
    },
    {
        setup: 'You configure a static analyser once for the whole company and expect developers to fix warnings in that order.',
        question: 'What did most developers actually do?',
        a: 'Followed the order',
        b: 'Ignored the tool',
        c: 'Prioritised by context',
        e: 'Fixed alphabetically',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Tooling'],
        explanation: 'Surveys of 56 developers and interviews with 11 experts found 71 percent paying attention to different warning categories depending on the development context and 63 percent prioritising by factors such as team policies and composition. The study also confirmed developers\' reluctance to configure the tools. A single company-wide configuration is read selectively by every team that receives it.'
    },
    {
        setup: 'You set a team target of fixing actionable analyser alerts within a sprint, based on their small size.',
        question: 'How does that compare with observed practice?',
        a: 'Matches observed practice',
        b: 'Only slightly ambitious',
        c: 'Far faster than observed',
        e: 'Slower than observed',
        mmr: 300,
        tags: ['Automated Vulnerability Detection', 'Static Analysis'],
        explanation: 'In five projects with five or more years of Coverity use, actionable alerts had fixes of two to seven lines and developers still took 36 to 245 days to make them, a median of 96. A sprint target is far faster than what long-running projects achieved. The small fix and the slow fix coexisted, so size is not the constraint the target assumes.'
    },
    {
        setup: 'You ask open-source maintainers why they do not follow a documented threat modelling method.',
        question: 'What did they value in their own approach?',
        a: 'Rigour and repeatability',
        b: 'Tight tool integration',
        c: 'Ease and low overhead',
        e: 'Formal compliance credit',
        mmr: 300,
        tags: ['Secure Design & Lifecycle', 'Threat Modelling'],
        explanation: 'Interviews with 25 open-source developers found almost all conducting threat modelling ad hoc, valued for its ease of use, flexibility and low overhead. Structured methods were seen as adding cost with limited benefit to volunteer, decentralised projects short of security expertise. They do think about threats and mitigations. They do it in a way that fits how they work.'
    },
    {
        setup: 'A cryptographic library designer says they are expert and still get their own API wrong.',
        question: 'What does that admission point to?',
        a: 'Individual developer carelessness',
        b: 'Insufficient developer training',
        c: 'A design knowledge gap',
        e: 'Weak cryptographic standards',
        mmr: 300,
        tags: ['Secure Design & Lifecycle', 'Cryptography'],
        explanation: 'Twenty-one experienced developers of cryptographic libraries described a spectrum of abstraction decisions shaped by standards, other libraries, legacy code and intuition, and a lack of systematic knowledge for defining usability or balancing it against security and flexibility. They relied on self-tests and opinion. The misuse that shows up in applications begins in how usability was judged upstream.'
    },
    {
        setup: 'Your most-practised security activities are the ones your team has always done.',
        question: 'What does the practitioner survey suggest about them?',
        a: 'They are the most impactful',
        b: 'They were chosen by evidence',
        c: 'They may be the most familiar',
        e: 'They are the cheapest',
        mmr: 300,
        tags: ['Secure Design & Lifecycle', 'Secure Coding'],
        explanation: 'A practitioner survey found the perceived security impact of practices lower than their rate of use would imply, which indicates a selection bias in which practices developers know about. The most-used activities are the ones that reached the team, and those are not the ones practitioners rate highest. The survey measures perception, so it names the bias without pricing it.'
    },
    {
        setup: 'You are asked to design incentives so that experienced researchers stay with your maturing bounty programme.',
        question: 'What did the platform analysis find about that goal?',
        a: 'Easily achieved',
        b: 'Achieved by bonuses',
        c: 'Fighting the decay',
        e: 'Not worth pursuing',
        mmr: 300,
        tags: ['Practice Adoption & Governance', 'Bug Bounty'],
        explanation: 'Across 35 programmes on one platform, the probability of finding additional bugs in a programme decayed fast, faster than monetary rewards could realistically rise to match, and researchers had high incentives to switch to newly launched programmes. Retaining them means working against that decay. The study frames this as a mechanism-design problem, not one a bigger cheque resolves.'
    },
    {
        setup: 'Your bounty programme is five years old and valid reports have fallen. Someone blames the researchers.',
        question: 'What did the economic model attribute the decline to?',
        a: 'Lazier researchers',
        b: 'Competing programmes',
        c: 'Programme age',
        e: 'Lower bounties',
        mmr: 300,
        tags: ['Practice Adoption & Governance', 'Bug Bounty'],
        explanation: 'An economic model built on a large platform dataset found programmes receive fewer valid reports as they grow older and bugs become harder to find, an age effect that may be dampened by expanding the code base available for hacking. New programmes joining the platform did not reduce reports to existing ones, and researchers\' supply was nearly inelastic to reward size.'
    },
    {
        setup: 'Your discovery programme finds plenty. The backlog of unfixed vulnerabilities keeps growing.',
        question: 'How common is that pattern?',
        a: 'Rare and unusual',
        b: 'A sign of poor tooling',
        c: 'What practitioners report',
        e: 'Unique to small firms',
        mmr: 300,
        tags: ['Practice Adoption & Governance', 'Vulnerability Management'],
        explanation: 'Fifty-three interviews with security practitioners found organisations often struggling with vulnerability remediation, while discovery efforts were hindered by trust, communication, funding and staffing rather than by a lack of findings. A growing backlog behind a productive discovery programme is the pattern they described. The bottleneck is the fixing, and a bounty does not fix.'
    },
];
exports.default = penetrationTesterQuestions;
