# Security — Practice Evidence

- **Area:** `security`
- **Banks:** `domain/src/security_questions/{security_analyst,security_engineer,penetration_tester,ciso}.ts`
- **Maturity:** L4
- **Passes:** 7
- **Last researched:** 2026-09-15

Opened by QUIZ-092. All four tiers are in scope rather than the usual
rookie-excluded three, for the same reason `software_testing` lists
`junior_tester.ts`: every candidate starts at the entry tier and most never
leave it, so excluding it puts the evidence base out of reach of almost everyone
who plays.

**L2 graded every claim, 2026-08-30.** `strong` and `moderate` claims may now key
an answer. `folklore` claims are the practitioner beliefs the evidence does not
support, and they exist to supply distractors. `contested` and `folklore` may
never be keyed.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| security-01 | Security activities performed early in the development lifecycle, in requirements and design, are the ones practitioners rate as most impactful | moderate | Practitioner ratings from one agile survey; perceived impact, not measured defect outcomes | [1] | `security_engineer.ts#1:key`, `ciso.ts#25:key`, `security_engineer.ts#41:key` |
| security-02 | The perceived security impact of security engineering practices is lower than their rate of use would imply, indicating a selection bias in which practices developers know about | moderate | Same survey; a gap between use and perceived impact, not a measured effect | [1] | `security_engineer.ts#2:key`, `security_analyst.ts#41:key`, `security_engineer.ts#61:key` |
| security-03 | Adoption of a bundle of measurable repository security practices is associated with fewer open vulnerabilities and substantially faster remediation and dependency-update times | moderate | npm packages, observational; remediation and update times, not exploit outcomes | [4] | `ciso.ts#26:key`, `security_engineer.ts#44:key` |
| security-04 | Of the automatically measurable repository practices, Maintained, Code Review, Branch Protection and Security Policy have the largest association with vulnerability count | moderate | npm and PyPI Scorecard data; R² of 9 to 12 percent, so the ranking holds and the effect is small | [3][4] | `security_engineer.ts#3:key`, `security_analyst.ts#44:key`, `ciso.ts#63:key` |
| security-05 | Aggregate security-practice scores predict vulnerability counts very weakly, and higher aggregate scores are associated with *more* reported vulnerabilities rather than fewer | contested | The reversal comes from a low-R² model whose authors name scarce vulnerability data, the lag between adopting a practice and detecting a vulnerability, and imperfect detection scripts as confounders. A count measures attention as well as exposure. A question may ask what a vulnerability count measures, never whether practices cause vulnerabilities | [3][4] | — |
| security-06 | Repository characteristics moderate practice effectiveness: mature, actively maintained, larger and widely used projects gain more from the same practices than small or inactive ones | moderate | npm ecosystem; maturity measured by age, activity and downloads | [4] | `ciso.ts#10:key`, `penetration_tester.ts#44:key`, `ciso.ts#64:key` |
| security-07 | Industry-wide adoption of software security activities showed little consistent growth until around 2015 and has increased strongly since | moderate | BSIMM participants, firms that chose to be assessed; adoption is self-reported activity, not effectiveness | [6] | `security_engineer.ts#45:key`, `ciso.ts#62:key` |
| security-08 | Activities for detecting and responding to vulnerabilities are adopted earlier than activities for preventing them | moderate | Same BSIMM population; the order is of adoption, not of value | [6] | `security_engineer.ts#4:key`, `penetration_tester.ts#41:key`, `ciso.ts#59:key` |
| security-09 | Security practice and security culture do not reliably correlate: organisations with strong secure-coding practice can still have weak secure-coding culture | moderate | Two organisations measured; practice and culture instruments differ, so the finding is about the gap, not its size | [7] | `security_engineer.ts#5:key`, `penetration_tester.ts#45:key` |
| security-10 | Compliance with an industry security standard is not equivalent to being secure, and adherence alone does not prevent exploitable flaws | strong | Compliance measured against payment-card, health and ISO-style standards; a passed audit reflects a point in time and the standard's scope | [8][38][39][40][41] | `security_analyst.ts#4:key`, `security_analyst.ts#45:key` |
| security-11 | Code reviewers do raise security concerns across the great majority of coding weakness categories, so review is a viable security control and not only a quality one | moderate | Breadth over 40 weakness categories in OpenSSL and PHP; says which kinds reviewers can raise, not how often they do. Frequency is -45 | [9][47] | `ciso.ts#17:key`, `security_engineer.ts#35:key`, `security_engineer.ts#55:key` |
| security-12 | A substantial share of security concerns raised in code review are merely acknowledged or left unfixed over disagreement about the solution, so identification in review does not imply remediation | moderate | Same two projects; 30 to 36 percent acknowledged, 18 to 20 percent unfixed over disagreement | [9][47] | `ciso.ts#8:key`, `security_analyst.ts#35:key`, `security_analyst.ts#55:key` |
| security-13 | Threat modelling is among the least adopted security practices in reported industry surveys, far behind penetration testing and code review | moderate | Survey and multivocal review; adoption is self-reported and informal threat modelling would not count | [10][48] | `ciso.ts#9:key`, `penetration_tester.ts#42:key`, `ciso.ts#60:key` |
| security-14 | Vulnerability detection effort concentrates in the testing phase rather than being distributed across the lifecycle, despite the lifecycle-wide guidance in secure-SDLC models | moderate | One Python security-smells study, so the testing-phase concentration is observed in one language community | [10] | `penetration_tester.ts#8:key`, `security_analyst.ts#42:key`, `ciso.ts#61:key` |
| security-15 | Developers' perceived frequency of a vulnerability class is not associated with its perceived impact, so prioritising by how often something is seen can miss high-impact classes | moderate | Same study; perceived frequency and perceived impact are both developer ratings | [10] | `security_analyst.ts#10:key`, `security_analyst.ts#46:key` |
| security-16 | Training is positively correlated with security practice use, while perceived ease of use and perceived effectiveness are not consistently correlated with it | moderate | One IBM case study and a practitioner survey; correlation, not a trial | [5] | `ciso.ts#6:key`, `security_analyst.ts#63:key` |
| security-17 | Developers who are internally motivated toward security produce better security outcomes than those responding to external mandates | moderate | Interview and survey work; outcomes are self-reported quality of security practice | [13] | `ciso.ts#5:key`, `penetration_tester.ts#46:key` |
| security-18 | Security awareness training produces a large positive effect on knowledge and attitudes | strong | Meta-analysis of end-user training; knowledge and attitudes measured shortly after training | [14][20][15] | `ciso.ts#16:key`, `security_analyst.ts#50:key` |
| security-19 | Security awareness training produces a much weaker effect on actual behaviour than on knowledge, and the behavioural effect is not statistically distinguishable from zero in meta-analysis | strong | Same meta-analysis; behaviour measured mostly by phishing-click proxies, so the null is about that measure | [14] | `security_analyst.ts#3:key`, `security_analyst.ts#32:key`, `ciso.ts#50:key` |
| security-20 | Substantial residual risk persists after awareness training, with post-training phishing susceptibility commonly above 10% and knowledge gaps above 30% | moderate | Systematic review of residual risk; thresholds vary by study and by what counts as susceptibility | [16] | `security_analyst.ts#7:key`, `security_analyst.ts#33:key`, `ciso.ts#51:key` |
| security-21 | Most primary studies report training as effective regardless of topic or delivery method, but the literature is dominated by small samples and non-experimental pretest-posttest designs | strong | Review of training methods to 2023; the design weakness is of the literature, not of any one programme | [15] | `ciso.ts#1:key`, `penetration_tester.ts#32:key`, `security_engineer.ts#52:key` |
| security-22 | Adding instructor-led classroom training to an existing multi-method training package does not significantly further reduce phishing susceptibility | moderate | One trial in one organisation; the null is about adding classroom to an already multi-method package | [17] | `ciso.ts#2:key`, `security_engineer.ts#32:key`, `ciso.ts#52:key` |
| security-23 | Simulation-based phishing training reduces susceptibility most when it is adaptive, behaviour-aware and reinforced over time rather than delivered once | moderate | Review of phishing simulation studies, mostly organisational; adaptive means tailored to prior click behaviour | [18] | `ciso.ts#3:key`, `penetration_tester.ts#33:key` |
| security-24 | Delivery methods are close to equivalent for raising knowledge, but differ for changing behaviour and for shifting attitudes | moderate | One study with three delivery methods, measured at knowledge, attitude and behaviour | [19] | `ciso.ts#4:key`, `security_engineer.ts#33:key` |
| security-25 | Periodic password expiration is ineffective against its own stated goal, because an attacker holding an old password can efficiently derive the replacement | strong | Measured on real expired-password histories at one university and confirmed analytically; assumes the attacker holds the old password | [22][42][43] | `security_analyst.ts#1:key`, `security_analyst.ts#29:key`, `penetration_tester.ts#49:key` |
| security-26 | Users forced to change passwords do not adopt markedly less secure coping behaviours, but the replacement passwords are no stronger than the ones they replace | moderate | Interview and survey of users under expiry policies; strength measured by guessability estimates | [23] | `penetration_tester.ts#11:key`, `security_engineer.ts#29:key`, `ciso.ts#47:key` |
| security-27 | Repeated security advice is internalised by users as important even when the evidence supporting it is scant | moderate | Same population; the advice studied was password expiry | [23] | `security_analyst.ts#9:key`, `penetration_tester.ts#29:key`, `security_engineer.ts#47:key` |
| security-28 | Password policies emphasising length produce passwords that are both stronger and more usable than policies emphasising character-class complexity | strong | Lab and online studies of policy variants; length policies had minimums of 12 to 16 characters | [24][29][43] | `security_analyst.ts#2:key`, `ciso.ts#13:key`, `penetration_tester.ts#30:key` |
| security-29 | Password strength and usability are not necessarily inversely correlated, so a stricter policy is not automatically a more burdensome one | moderate | Same studies; usability measured by creation time, recall and dropout | [24] | `penetration_tester.ts#12:key`, `ciso.ts#29:key`, `ciso.ts#49:key` |
| security-30 | Restrictive composition rules reduce dictionary-word similarity but do not reduce the use of personally meaningful information or password recycling | moderate | One university's policy change; personal information measured by self-report | [25] | `security_engineer.ts#11:key`, `ciso.ts#30:key` |
| security-31 | Password reuse, especially partial reuse, is more prevalent than earlier self-report studies suggested, and password manager use shows no measured effect on reuse or strength | moderate | A 154-participant in-situ study; password manager users were few, so the null on manager use is weak | [26] | `security_analyst.ts#6:key`, `security_analyst.ts#30:key`, `security_engineer.ts#48:key` |
| security-32 | Unusable password policies impose measurable productivity costs and drive users into insecure workarounds | strong | Two organisations, diary and interview data; cost measured in time and workarounds, not breaches | [27][44][45] | `security_analyst.ts#8:key`, `security_analyst.ts#31:key`, `security_engineer.ts#49:key` |
| security-33 | Password expiry remained in use in roughly half of surveyed companies three years after the national guidance recommending it was withdrawn | moderate | German companies surveyed in 2023 against national guidance withdrawn in 2020; other countries unmeasured | [28] | `ciso.ts#7:key`, `security_analyst.ts#47:key` |
| security-34 | Static application security testing tools perform well on synthetic benchmarks but miss the large majority of vulnerabilities in real-world code | strong | C and Java benchmarks against real CVE-bearing code; the miss rate depends on the vulnerability class | [30][31][32] | `security_analyst.ts#5:key`, `ciso.ts#21:key`, `security_engineer.ts#38:key` |
| security-35 | Different static analysis tools do not differ significantly from one another in their ability to detect security vulnerabilities, and per-category recall is often at or below 50% | moderate | Tools compared on one benchmark; commercial and open tools of the mid-2010s and 2020s, not one vendor | [32] | `penetration_tester.ts#1:key`, `security_analyst.ts#38:key`, `security_analyst.ts#58:key` |
| security-36 | Combining multiple static analysers reduces the false negative rate at the cost of flagging substantially more code for review | moderate | C analysers; the false-negative gain comes with a warning volume that roughly multiplies per tool added | [30][31] | `security_engineer.ts#10:key`, `security_analyst.ts#39:key`, `penetration_tester.ts#58:key` |
| security-37 | False positives dominate static analysis output in industrial settings and impose a measurable per-alarm manual inspection cost | moderate | Industrial settings, mostly C and Java; per-alarm cost measured as inspection time | [33][37] | `penetration_tester.ts#2:key`, `ciso.ts#22:key`, `security_engineer.ts#39:key` |
| security-38 | Most static analysis warnings that land in a vulnerable function are unrelated to the vulnerability that function actually contains | moderate | 76 percent irrelevance measured in C and C++ vulnerability-contributing commits, and 22 percent of those commits carry no warning at all | [36] | `penetration_tester.ts#3:key`, `security_analyst.ts#40:key`, `security_engineer.ts#57:key` |
| security-39 | Combining static, dynamic and interactive analysis detects more vulnerability classes than any one technique alone | moderate | One study of web applications against the OWASP Top Ten; more classes, not necessarily more true findings | [34] | `penetration_tester.ts#4:key`, `penetration_tester.ts#38:key`, `security_engineer.ts#58:key` |
| security-40 | Large language models achieve markedly higher vulnerability detection recall than static analysers while producing markedly more false positives and mislocating findings | moderate | Model generations of 2024 and 2025 against SAST on repo-level benchmarks; a later model can move both numbers | [35][46] | `penetration_tester.ts#5:key`, `penetration_tester.ts#39:key`, `ciso.ts#56:key` |
| security-41 | No direct causal evidence exists that threat modelling improves the security of a shipped application, across a review of 109 white and grey literature sources; the absence of evidence is not itself evidence of ineffectiveness | strong | Multivocal review of 109 sources; absence of causal evidence, not evidence of no effect. A question asks what the evidence base contains, never whether threat modelling works | [48] | `penetration_tester.ts#9:key`, `security_engineer.ts#42:key` |
| security-42 | Simply asking a reviewer to focus on security during code review increases the probability of vulnerability detection roughly eightfold, and adding a security checklist on top produces no further significant improvement | moderate | One controlled experiment with 150 developers on one vulnerability type; the checklist null is about adding it to a security prompt | [49] | `penetration_tester.ts#6:key`, `security_analyst.ts#18:key`, `penetration_tester.ts#35:key`, `ciso.ts#55:key` |
| security-43 | Linus's Law does not hold for vulnerabilities: files reviewed by more developers are counter-intuitively more likely to be vulnerable, while files reviewed by developers with prior vulnerability-fixing experience are less so | moderate | Chromium only; the association held after controlling for file size, and reviewer security experience reverses it | [50] | `security_engineer.ts#6:key`, `ciso.ts#19:key`, `penetration_tester.ts#36:key` |
| security-44 | No individual reviewer finds every vulnerability in a review, and more development experience does not predict greater accuracy at security review | moderate | Controlled experiment with 30 developers on one web application; accuracy measured against seeded vulnerabilities | [51] | `penetration_tester.ts#7:key`, `penetration_tester.ts#17:key`, `security_engineer.ts#36:key` |
| security-45 | Security defects are not prevalently discussed in code review, so security coverage is thin even where reviewers are capable of it | moderate | OpenStack and Qt; 614 of 20,995 keyword-matched comments were security-related, so prevalence is a share of comments while -11 counts categories. Both hold | [47] | `security_engineer.ts#7:key`, `security_analyst.ts#36:key`, `penetration_tester.ts#55:key` |
| security-46 | Changes authored by less experienced contributors are substantially more likely to be vulnerable, and vulnerability likelihood rises with the number of lines changed | moderate | Ten open-source projects; 1.8 to 24 times more likely, a range that depends on the project | [52] | `penetration_tester.ts#10:key`, `security_analyst.ts#37:key`, `security_engineer.ts#53:key` |
| security-47 | The choice between STRIDE variants has no practical impact on threat elicitation performance, so selection should follow organisational need rather than claimed method superiority | moderate | One thesis with human-subject experiments; variants compared on threats elicited, not on vulnerabilities shipped | [53] | `security_engineer.ts#8:key`, `security_analyst.ts#43:key` |
| security-48 | General-purpose AI code review assistants frequently miss critical vulnerability classes such as injection and cross-site scripting, and direct their feedback at style and typographical issues instead | moderate | One AI review product evaluated on seeded flaws in 2025; the finding is about that product generation | [54] | `security_engineer.ts#9:key`, `security_analyst.ts#53:key` |
| security-49 | Requiring users to change their passwords periodically improves account security | folklore | — |  | `security_analyst.ts#1:distractor`, `ciso.ts#7:distractor`, `penetration_tester.ts#11:distractor`, `security_analyst.ts#29:distractor`, `security_analyst.ts#47:distractor`, `penetration_tester.ts#49:distractor` |
| security-50 | Passing a security compliance audit means the system is secure | folklore | — |  | `security_analyst.ts#4:distractor`, `security_analyst.ts#45:distractor` |
| security-51 | Security awareness training changes what employees actually do, not only what they know | folklore | — |  | `security_analyst.ts#3:distractor`, `ciso.ts#3:distractor`, `ciso.ts#16:distractor`, `security_analyst.ts#32:distractor`, `penetration_tester.ts#33:distractor`, `ciso.ts#50:distractor` |
| security-52 | A clean static analysis run means the code has no security vulnerabilities | folklore | — |  | `security_analyst.ts#5:distractor`, `security_engineer.ts#10:distractor`, `ciso.ts#20:distractor`, `ciso.ts#21:distractor`, `security_analyst.ts#39:distractor`, `security_engineer.ts#38:distractor`, `penetration_tester.ts#58:distractor`, `security_engineer.ts#56:distractor` |
| security-53 | Putting more reviewers on a change catches more security defects | folklore | — |  | `penetration_tester.ts#6:distractor`, `security_engineer.ts#6:distractor`, `security_analyst.ts#18:distractor`, `ciso.ts#19:distractor`, `penetration_tester.ts#36:distractor`, `ciso.ts#55:distractor` |
| security-54 | Threat modelling has been shown to reduce vulnerabilities in shipped software | folklore | — |  | `penetration_tester.ts#9:distractor`, `security_engineer.ts#42:distractor` |
| security-55 | Character-class complexity rules produce stronger passwords than length requirements do | folklore | — |  | `security_analyst.ts#2:distractor`, `ciso.ts#13:distractor`, `penetration_tester.ts#30:distractor` |
| security-56 | Code review coverage of pull requests is associated with fewer reported security bugs across thousands of GitHub projects | moderate | 3,126 projects, observational; security bugs are reported issues, not confirmed vulnerabilities | [55] | `security_analyst.ts#19:key`, `penetration_tester.ts#37:key`, `security_engineer.ts#54:key` |
| security-57 | Time spent on a review, prior mutual reviews between the pair, and reviewing a bug fix raise the odds that a security defect is caught, while more directories under review, a reviewer's total review load and a file's prior commit count lower them | moderate | Chromium OS only, a case-control study of 890 reviews | [56] | `security_engineer.ts#17:key`, `ciso.ts#35:key` |
| security-58 | Most developers do not spontaneously focus on security during code review and say they do only when asked, and most companies provide no security training while expecting reviewers to catch security issues | moderate | 10 interviews and 182 survey responses, self-report | [57] | `security_analyst.ts#17:key`, `security_engineer.ts#37:key`, `ciso.ts#53:key` |
| security-59 | Code review catches security issues that need project knowledge, such as race conditions, access control and regular-expression denial of service, and about 55 percent of raised issues are fixed | moderate | 171 npm pull requests with a raised security issue | [58] | `penetration_tester.ts#18:key`, `ciso.ts#36:key`, `ciso.ts#54:key` |
| security-60 | Most dependency vulnerabilities persist for a whole year of observation, the resolved ones take three to five months, and project activity, popularity and developer experience do not predict better handling | moderate | 450 Java, Python and Ruby projects over 2017 to 2018 | [59][62] | `security_analyst.ts#26:key`, `security_engineer.ts#46:key` |
| security-61 | Over 80 percent of open-source practitioners support coordinated vulnerability disclosure, about 55 percent of vulnerabilities follow it, and 42 percent are discussed in public issues before disclosure | moderate | 8,073 open-source projects from 2017 to 2023 and a practitioner survey | [60] | `security_analyst.ts#27:key`, `ciso.ts#44:key` |
| security-62 | A security issue report is resolved sooner when the first reaction is fast and when it references a known vulnerability, and most reports carry no reproduction data | moderate | 3,493 reports in 182 GitHub projects; association, not a trial | [61] | `security_analyst.ts#28:key`, `security_analyst.ts#64:key` |
| security-63 | Popular, active open-source projects handle their dependency vulnerabilities better than obscure ones | folklore | — |  | `security_analyst.ts#26:distractor` |
| security-64 | In a secure-programming contest, vulnerabilities from misunderstanding a security concept appeared in 78 percent of projects while simple mistakes appeared in 21 percent | moderate | 94 contest submissions by teams with baseline security experience; not production code | [63] | `security_analyst.ts#25:key`, `security_engineer.ts#43:key` |
| security-65 | Most vulnerabilities come from careless slips that a more attentive developer would avoid | folklore | — |  | `security_analyst.ts#25:distractor`, `security_engineer.ts#43:distractor` |
| security-66 | Developer secure-coding sentiment and practice correlate weakly with security culture and not with organisation size, and after a breach code security does not rise, or rises only briefly, in almost half of cases | moderate | 863 developers surveyed, self-report | [64] | `ciso.ts#27:key`, `penetration_tester.ts#62:key` |
| security-67 | A breach makes an organisation durably more careful about code security | folklore | — |  | `ciso.ts#27:distractor`, `penetration_tester.ts#62:distractor` |
| security-68 | Developers show high trust in AI-generated code, and 32 percent of those warned that an AI suggestion was insecure still accepted a weak password-hashing implementation and called it secure | moderate | 76 freelance developers, one password-storage task, a 2025 assistant | [65] | `security_engineer.ts#23:key`, `ciso.ts#41:key` |
| security-69 | A developer who is told that an AI suggestion is insecure rejects it | folklore | — |  | `security_engineer.ts#23:distractor`, `ciso.ts#41:distractor` |
| security-70 | App developers treat only writing code and choosing an SDK as security-relevant and disregard the surrounding activities, so behaviour that looks secure often has no security rationale behind it | moderate | 44 task participants and 274 surveyed app developers, mostly solo or small teams | [66] | `ciso.ts#23:key`, `ciso.ts#42:key` |
| security-71 | Developers who copied insecure forum snippets mostly admit they lack the knowledge to validate them, some trust their own skills to do so, and some hold that security is not their responsibility | moderate | 133 surveyed and 15 interviewed repository authors of cloned Stack Overflow snippets | [67] | `security_engineer.ts#24:key`, `security_analyst.ts#60:key` |
| security-72 | A developer who pastes code from a forum checks it for security before committing it | folklore | — |  | `security_engineer.ts#24:distractor`, `security_analyst.ts#60:distractor` |
| security-73 | Developers are self-motivated toward security, and the obstacles they name are organisational and process support rather than individual disregard | moderate | 123 North American developers, self-report | [68] | `ciso.ts#28:key`, `penetration_tester.ts#63:key` |
| security-74 | Priming developers with a social identity did not change what they found in a security code review, and attention to security in review was intermittent and varied in focus | moderate | 124 freelance developers in a preregistered controlled experiment | [69] | `security_engineer.ts#18:key`, `ciso.ts#37:key` |
| security-75 | AI coding assistants shift developers' security thinking from writing code to reviewing it, and no observed participant stated a security requirement in an initial prompt even when they knew it | moderate | 15 professional engineers interviewed and observed; a 2026 preprint with few citations, so key the direction and not the number | [70] | `ciso.ts#24:key`, `security_engineer.ts#59:key` |
| security-76 | Vulnerability reward programmes accounted for about a quarter of patched vulnerabilities in Chrome and Firefox security advisories over three years, at a cost below hiring full-time security researchers | moderate | Two browser programmes from 2010 to 2013 | [71] | `penetration_tester.ts#26:key`, `penetration_tester.ts#64:key` |
| security-77 | Vulnerabilities found by external bug hunters differ significantly from those found by internal teams and from those exploited by attackers, so a bounty complements internal effort rather than replacing it | moderate | Chromium and Firefox reward programmes | [72][73] | `security_engineer.ts#26:key`, `ciso.ts#45:key` |
| security-78 | The probability of finding another bug in a bounty programme decays fast, so researchers switch to newly launched programmes where easy vulnerabilities remain | moderate | 35 HackerOne programmes in 2014 and 2015 | [74] | `penetration_tester.ts#27:key`, `security_engineer.ts#62:key` |
| security-79 | Researchers' supply of bounty reports is nearly inelastic to reward size, a company's revenue and brand do not significantly change its count of valid reports, and programmes receive fewer valid reports as they age | moderate | Proprietary HackerOne data with instrumental variables | [75] | `security_engineer.ts#27:key`, `ciso.ts#46:key` |
| security-80 | Raising the bounty is what brings in more valid vulnerability reports | folklore | — |  | `penetration_tester.ts#27:distractor`, `security_engineer.ts#27:distractor`, `security_engineer.ts#62:distractor` |
| security-81 | A bug bounty programme can replace an internal security team | folklore | — |  | `security_engineer.ts#26:distractor`, `security_engineer.ts#63:distractor` |
| security-82 | Security practitioners report that remediation, not discovery, is where organisations struggle, and that discovery is hindered by trust, communication, funding and staffing | moderate | 53 interviews with practitioners in discovery or management roles | [76] | `penetration_tester.ts#28:key`, `security_engineer.ts#63:key` |
| security-83 | Hackers and testers follow similar vulnerability-discovery processes and differ in results mainly through security knowledge and experience | moderate | 25 interviews | [77] | `security_analyst.ts#62:key` |
| security-84 | Recently completing annual cybersecurity awareness training has no significant relationship with failing a phishing simulation, and embedded phishing training changes failure rates by a negligible absolute amount | strong | An 8-month randomised experiment over 19,500 healthcare employees, reproduced at a 12,511-employee financial firm and consistent with a 15-month study of 14,000; all measure simulated phishing, not breaches | [78][79][80] | `security_analyst.ts#14:key`, `security_analyst.ts#34:key` |
| security-85 | Employees who completed this year's awareness training click fewer phishing emails | folklore | — |  | `security_analyst.ts#14:distractor`, `security_analyst.ts#34:distractor` |
| security-86 | Embedded training delivered on a failed simulation can make employees more susceptible rather than less, while using employees as a crowd-sourced reporting mechanism detects new campaigns fast at an acceptable operational load | moderate | 15 months and 14,000 employees at one company | [80] | `penetration_tester.ts#14:key`, `ciso.ts#32:key` |
| security-87 | What effect embedded phishing training has comes from the periodic reminder of the threat and not from its content, which employees rarely consume, and rewards do not improve secure behaviour | moderate | One partner company, mixed methods; delaying the training was as effective as immediate delivery | [81] | `security_engineer.ts#14:key`, `ciso.ts#33:key` |
| security-88 | Embedded phishing training works through the material shown on the landing page after a click | folklore | — |  | `penetration_tester.ts#14:distractor`, `security_engineer.ts#14:distractor`, `ciso.ts#33:distractor` |
| security-89 | Many employees click every simulated phishing link or none regardless of training, message framing had no effect on later clicks, and the training material went unread | moderate | Three trials in one organisation in 2013 | [82] | `ciso.ts#14:key`, `security_analyst.ts#51:key` |
| security-90 | Across six US healthcare institutions about one in seven simulated phishing emails was clicked, and repeated campaigns were associated with lower odds of a later click | moderate | 2.97 million emails from 2011 to 2018; an association in which campaigns and awareness efforts are confounded | [83] | `security_analyst.ts#15:key`, `security_engineer.ts#34:key` |
| security-91 | A mandatory training programme for employees who had clicked at least five simulations did not meaningfully reduce their click rates, which stayed above the rest of the workforce | moderate | One US healthcare system over 20 campaigns | [84] | `security_engineer.ts#15:key`, `penetration_tester.ts#50:key` |
| security-92 | Mandatory retraining brings repeat clickers down to the rest of the workforce | folklore | — |  | `security_engineer.ts#15:distractor`, `penetration_tester.ts#50:distractor` |
| security-93 | Informing employees and giving them simulated phishing experience each substantially cut the share who gave away a password, and combining the two added nothing | moderate | Over 10,000 employees of one Dutch ministry | [85] | `penetration_tester.ts#15:key`, `ciso.ts#34:key` |
| security-94 | Personalised phrasing raises the click-through rate of a simulated phish, click rates differ between business units, and the timing of training before the simulation did not change the rate | moderate | About 5,000 employees at one financial institution, three simulations | [86] | `ciso.ts#15:key`, `security_analyst.ts#52:key` |
| security-95 | Lure difficulty on the NIST Phish Scale predicts click rates, from about 7 percent for easy lures to 15 percent for hard ones | moderate | 12,511 employees at one firm | [79] | `security_engineer.ts#16:key`, `penetration_tester.ts#51:key` |
| security-96 | Susceptibility to phishing falls about 7 percent per year of tenure while reporting rises by a similar amount, and new hires in their first 90 days are markedly more susceptible than tenured staff | moderate | About 300,000 participants at one multinational; the new-hire figure is observational telemetry from 237 organisations | [87][88] | `security_analyst.ts#16:key`, `penetration_tester.ts#52:key` |
| security-97 | About two thirds of users never fall for a credential phish across twelve weeks of simulations, so training aimed at individuals outperforms training aimed at groups | moderate | 31,000 participants and 144 simulated attacks | [89] | `penetration_tester.ts#16:key`, `security_engineer.ts#50:key` |
| security-98 | Employees who clicked a simulated phish reported higher stress and lower phishing self-efficacy than those who reported it, while both groups rated the campaign positive and effective | moderate | 408 employees and 21 interviews at one organisation | [90] | `penetration_tester.ts#34:key`, `security_engineer.ts#51:key` |
| security-99 | Developers agree that static analysis is beneficial and still underuse it, and the barriers they name are false positives and the way warnings are presented | strong | 20 interviews, then 56 surveys with 11 expert interviews, and a usability audit of 46 tools converge; mostly quality-oriented analysers | [91][92][93] | `security_analyst.ts#20:key`, `penetration_tester.ts#40:key`, `ciso.ts#57:key` |
| security-100 | Most developers attend to different warning categories depending on the development context, and while two thirds of open-source projects document how to use a static analyser only about a third enforce it for new contributions | moderate | 176 projects and 56 developers | [92] | `penetration_tester.ts#20:key`, `ciso.ts#38:key`, `ciso.ts#58:key` |
| security-101 | The most common question developers ask online about static analysis alerts is how to ignore or filter them, followed by how to confirm a false positive | moderate | 280 Stack Overflow questions | [94] | `security_analyst.ts#21:key`, `security_analyst.ts#56:key` |
| security-102 | Between 27 and 50 percent of alerts from a commercial analyser were actionable across five long-running projects, the fixes were two to seven lines, and developers still took a median of 96 days to fix them | moderate | Linux, Firefox, Samba, Kodi and Ovirt-engine after five or more years of Coverity use | [95] | `security_analyst.ts#22:key`, `security_engineer.ts#40:key` |
| security-103 | An actionable static analysis alert gets fixed promptly once it is raised | folklore | — |  | `security_analyst.ts#22:distractor`, `security_engineer.ts#40:distractor` |
| security-104 | Suppressions of static analysis warnings grow continuously over a project's life, about half of them affect no warning at all, and some unintentionally hide future warnings | moderate | 46 Python projects plus projects in two other languages, four analysers | [96] | `penetration_tester.ts#21:key`, `ciso.ts#39:key` |
| security-105 | False positives account for a minor share of warning suppressions in Java projects, and many suppressions introduce technical debt instead | moderate | 1,425 open-source projects using FindBugs or SpotBugs; a preprint with few citations, so key the direction | [97] | `penetration_tester.ts#22:key`, `penetration_tester.ts#56:key` |
| security-106 | The near-perfect results reported for machine-learned filters of false static analysis alarms came from data leakage and duplicated warnings, and their heuristic labels disagree with human judgment | moderate | A re-analysis of the Golden Features studies on Java projects | [98] | `security_engineer.ts#20:key`, `ciso.ts#40:key` |
| security-107 | Machine learning can filter the false alarms out of static analysis output almost perfectly | folklore | — |  | `security_engineer.ts#20:distractor`, `ciso.ts#40:distractor` |
| security-108 | More than half of 46 static analysis tools give poor warning messages and about three quarters offer hardly any fix support | moderate | Mainly non-proprietary tools scored on 36 usability criteria | [93] | `security_engineer.ts#21:key`, `security_analyst.ts#57:key` |
| security-109 | Accounts with multi-factor authentication enabled were compromised in well under one in ten thousand cases, MFA cut the risk of compromise by about 99 percent even where credentials had leaked, and an authenticator app outperformed SMS codes while both far outperformed no second factor | moderate | A commercial identity provider's own population of accounts showing suspicious activity, reported by its staff in a preprint | [99] | `security_analyst.ts#11:key`, `security_analyst.ts#12:key`, `penetration_tester.ts#31:key` |
| security-110 | SMS one-time codes protect an account about as well as an authenticator app does | folklore | — |  | `security_analyst.ts#12:distractor` |
| security-111 | Of 623 papers on multi-factor authentication only about 9 percent evaluated users, and the user studies found low adoption unavoidable and avoidance pervasive where use was mandatory | moderate | A systematic review to 2019 with 57 user-focused studies | [100] | `ciso.ts#11:key`, `security_engineer.ts#30:key`, `ciso.ts#48:key` |
| security-112 | Messaging that addresses users' motivations and mental models, and design patterns proven in other fields, raised two-factor adoption in controlled experiments averaging over 600,000 participants each | moderate | One social network's own users; effect sizes are per experiment | [101] | `ciso.ts#12:key`, `penetration_tester.ts#47:key` |
| security-113 | Users rated five common two-factor methods highly usable over two weeks of daily logins and found setup mostly easy, with a hardware token and a one-time-password app the exceptions | moderate | 72 participants on a simulated banking site plus a 30-participant setup study | [102] | `penetration_tester.ts#13:key`, `security_analyst.ts#48:key` |
| security-114 | People who try two-factor authentication find it too cumbersome for daily use | folklore | — |  | `penetration_tester.ts#13:distractor` |
| security-115 | Only 42 percent of 208 popular account-creating sites offered any multi-factor authentication and 22 percent blocked an obvious hijacking attempt, while signing in through a single-sign-on provider that offers them would raise those to 80 and 73 percent | moderate | Tranco top-5,000 sites in 2023; the SSO gain comes with a tracking trade-off | [103] | `security_engineer.ts#12:key`, `ciso.ts#31:key` |
| security-116 | Many users of two major consumer account providers would lose access to their account on losing a single authentication device, and account security differs significantly between the two providers | moderate | A study of real users' MFA and recovery settings on Google and Apple accounts | [104] | `security_analyst.ts#13:key`, `security_engineer.ts#31:key`, `security_analyst.ts#49:key` |
| security-117 | Once multi-factor authentication is switched on, account recovery needs no further care | folklore | — |  | `security_analyst.ts#13:distractor`, `security_engineer.ts#31:distractor`, `security_analyst.ts#49:distractor` |
| security-118 | Under a threat model with phishing, malware and human omission, hardware-bound second factors resist attack scenarios that code-based two-step variants do not | moderate | A formal, automated protocol analysis, not field measurement | [105] | `security_engineer.ts#13:key`, `penetration_tester.ts#48:key` |
| security-119 | The large majority of applications that use a cryptographic API misuse it at least once: 88 percent of 11,748 Android apps in 2013, 95 percent of 10,000 apps and 63 percent of 204,788 Maven artefacts in 2018, and 88 percent of 936 Java applications in 2022 | strong | Java and Android; about one misuse in four of the most-flagged hashing class is a non-security context, and about half of misuses are high severity | [106][107][108] | `security_analyst.ts#23:key`, `penetration_tester.ts#43:key` |
| security-120 | Cryptographic API misuse marks a developer who lacks the competence to use the library | folklore | — |  | `penetration_tester.ts#23:distractor`, `security_analyst.ts#59:distractor`, `penetration_tester.ts#59:distractor` |
| security-121 | Cryptographic APIs designed for simplicity prevent insecure parameter choices, but poor documentation and missing examples made even users of simplified libraries fail, good documentation compensated for functional correctness and not for security, and about 20 percent of functionally correct solutions were believed secure when they were not | moderate | 256 Python developers across five libraries in a controlled experiment | [109] | `security_analyst.ts#24:key`, `ciso.ts#43:key` |
| security-122 | Code that encrypts and decrypts correctly is secure | folklore | — |  | `security_analyst.ts#24:distractor`, `ciso.ts#43:distractor` |
| security-123 | Java developers struggle to use cryptographic algorithms correctly while feeling confident about choosing the right concepts, find the APIs too low-level, and prefer task-based interfaces | moderate | 100 forum posts, 100 repositories and 48 surveyed developers | [110] | `penetration_tester.ts#23:key`, `security_analyst.ts#61:key` |
| security-124 | Security advice integrated into the API or the IDE, with fix suggestions, significantly improved code security: 73 percent of participants who saw it fixed their insecure code, and an IDE plugin both raised security and sped up cryptographic tasks | moderate | Controlled experiments with 53 and 24 developers | [111][112] | `security_engineer.ts#25:key`, `penetration_tester.ts#60:key` |
| security-125 | About 52 percent of 895 popular Python projects misuse a cryptographic API, well below the rates measured in Java and C, and the design of the Python libraries is credited for the difference | moderate | Static analysis of GitHub projects in 2021 | [113] | `penetration_tester.ts#24:key`, `penetration_tester.ts#61:key` |
| security-126 | About 85 percent of cryptographic API uses in open-source Java projects were misuses, not every misuse is severe, documentation rarely carries security caveats, and misuses often originate in third-party code | moderate | Hundreds of Java projects with maintainer feedback | [114] | `security_analyst.ts#59:key` |
| security-127 | Almost all open-source developers model threats ad hoc, and structured threat modelling methods are seen as costly with limited benefit for volunteer, decentralised projects | moderate | 25 interviews with open-source developers | [115] | `penetration_tester.ts#25:key`, `security_engineer.ts#60:key` |
| security-128 | Designers of cryptographic libraries choose abstraction levels from standards, other libraries, legacy code and intuition, lack systematic knowledge of usability, and rely on self-tests and opinion | moderate | 21 interviews with experienced library developers | [116] | `penetration_tester.ts#59:key` |
| security-129 | Average developers do not correctly identify a static analysis security warning, only developers with specific experience beat chance, and tool experience doubled correct answers while security plus tool experience nearly tripled them | moderate | One industry experiment in 2009 with real vulnerabilities | [117] | `penetration_tester.ts#19:key`, `security_analyst.ts#54:key` |
| security-130 | An experienced developer can tell a real security warning from a false one | folklore | — |  | `penetration_tester.ts#19:distractor`, `security_analyst.ts#54:distractor` |
| security-131 | Reviewers reject wrong candidate security patches more easily than they recognise correct ones, and adopt a patch more often when told it came from a security-specialised tool, whether or not it is correct | moderate | 72 master's students and a limited set of repair tools | [118] | `security_engineer.ts#19:key`, `penetration_tester.ts#53:key` |
| security-132 | A security patch proposed by a security-specialised tool deserves more trust than one from a generic tool | folklore | — |  | `security_engineer.ts#19:distractor`, `penetration_tester.ts#53:distractor` |
| security-133 | Directing inspection with an incremental learner found 95 percent of a browser's vulnerabilities after inspecting 20 percent of its files, and that effort still ran to thousands of files | moderate | Firefox vulnerability data only | [119] | `ciso.ts#18:key`, `penetration_tester.ts#54:key` |
| security-134 | No cryptographic-misuse detector was universally better than the others on three benchmarks, and developers rejected 30 of the 39 vulnerability reports they answered over doubts about tool capability, fix correctness and exploitability | moderate | Six tools, three benchmarks and 200 Apache projects | [120] | `security_engineer.ts#22:key`, `penetration_tester.ts#57:key` |
| security-135 | On 1,080 AI-generated code samples with a human ground truth, two widely used static security tools matched the truth on only 61 and 65 percent of samples despite near-identical aggregate secure rates | moderate | A 2026 companion-track paper on generated code | [121] | `ciso.ts#20:key`, `security_engineer.ts#56:key` |
| security-136 | Mass attackers exploit about one vulnerability per software version, prefer vulnerabilities of low attack complexity and are slow to weaponise new ones, because exploit development has large fixed costs | moderate | Two million attack signatures; mass attacks, not targeted ones | [122] | `security_engineer.ts#28:key`, `security_engineer.ts#64:key` |
| security-137 | An attacker will eventually exploit every vulnerability present in a system | folklore | — |  | `security_engineer.ts#28:distractor`, `security_engineer.ts#64:distractor` |
| security-138 | Fixing a vulnerability after release costs a fixed large multiple, such as a hundred times, of fixing it at design time | folklore | — |  | `ciso.ts#25:distractor` |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-08-30 | L1 | 4 | 40 claims, ungraded |
| 2 | 2026-08-30 | L2 | 4 | all 40 graded; 15 claims added, 8 findings and 7 folklore |
| 3 | 2026-09-15 | L3 | 2 | 47 boundaries; 8 claims added, 7 findings and 1 folklore; 8 sources |
| 4 | 2026-09-15 | L3 | 2 | folklore harvest; 20 claims added, 14 findings and 6 folklore; 15 sources |
| 5 | 2026-09-15 | L3 | 2 | aimed at Awareness Training & Behaviour and Automated Vulnerability Detection; 25 claims added, 20 findings and 5 folklore; 21 sources |
| 6 | 2026-09-15 | L3 | 4 | to the gate: Passwords, Design, Review and Automated; 30 claims added, 21 findings and 9 folklore; 24 sources |
| 7 | 2026-09-15 | L4 | 0 | mapping pass: all forty questions already key one claim each; 69 keyable claims uncovered and listed for the rounds |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `software security practices outcomes empirical study`
- `security awareness training effectiveness systematic literature review`
- `password policy composition rules expiration empirical study user behavior`
- `static analysis security testing tools false positives vulnerability detection effectiveness`
- `mandatory password expiration rotation does not improve security`
- `compliance with security standards does not reduce breaches organizations`
- `code review effectiveness detecting security vulnerabilities empirical`
- `threat modeling effectiveness empirical evaluation secure design`
- `open source security practices Scorecard vulnerability count reporting bias project popularity attention`
- `proportion of code review comments that raise security concerns open source projects empirical`
- `developer security misconceptions beliefs not supported by empirical evidence secure coding`
- `bug bounty program effectiveness vulnerability discovery empirical versus penetration testing`
- `embedded phishing simulation training effectiveness click rate reporting rate field experiment employees`
- `why developers do not use static analysis tools warnings ignored actionable alerts empirical study`
- `multi-factor authentication effectiveness account compromise empirical adoption usability phishing-resistant`
- `cost of fixing security vulnerabilities early versus late lifecycle empirical evidence shift left threat modeling practice`
- `cryptographic API misuse developers empirical study usability of crypto libraries`
- `security code review reviewer expertise checklist tool support experiment vulnerability identification rate`

## Open gaps

### A displaced question with no home, 2026-08-30

QUIZ-098 replaced `principal_frontend.ts#3`, which asked what limits the blast
radius of a reflected cross-site scripting flaw once the code fix is already
shipping, and keyed the Content-Security-Policy header. It is security rather
than frontend practice, so it belongs to this area. It is recorded here because
it has nowhere to go and should not be lost:

    setup:    'A pen test finds reflected XSS. The code fix is shipping, but you
               want a second layer.'
    question: 'What limits the blast radius?'
    a: 'IP blocking'      b: 'Input sanitising'   c: 'CSP header'
    d: 'Output encoding'  e: 'TLS verification'   f: 'Sandboxed process'

**Two reasons it stays here rather than in the bank.** All forty indices in
`security_questions` key a claim, so inserting it displaces a measured question
for one that measures nothing. And no claim in this ledger reaches
Content-Security-Policy, browser-enforced controls, or defence in depth at all:
the ledger covers practices, tooling and human factors, and says nothing about
specific mitigations.

**Recover it when either changes.** A later pass that grades browser-enforced
mitigation would let the question key a claim, and an L3 pass that retires one
would free an index. QUIZ-104 was skipped on this reasoning.

**The L3 pass ran on 2026-09-15 as QUIZ-285**, and every keyable row now carries
a boundary. The three it was aimed at settled this way:

- **security-05 stays `contested`.** Its authors name three confounders, and a
  reported vulnerability count measures attention as well as exposure. A question
  may ask what the count measures. `security-06` is the top rung of Practice
  Adoption & Governance instead.
- **security-11 and security-45 both hold.** One counts weakness categories in
  two projects and the other counts security comments as a share of all
  comments in two others. Breadth and frequency are different measures.
- **security-41 keys a claim about the literature.** The honest stem asks what
  the evidence base contains.

The pass banked what its two queries returned: seven findings and one folklore
row. Secure Code Review gained `-56` to `-59`, and Practice Adoption &
Governance gained `-60` to `-62` on disclosure, patch time and dependency
handling, which were open gaps below. `-63` is the first folklore row for that
line.

**The folklore harvest ran on 2026-09-15 as QUIZ-286**, querying the disconnect
rather than the subject, and it paid in both grades: six folklore rows, `-65`,
`-67`, `-69`, `-72`, `-80` and `-81`, each beside the finding that corrects it,
and fourteen findings. Fourteen folklore rows now serve the bank. Secure Design
& Lifecycle gained `-64`, `-68`, `-70`, `-71` and `-75`, and Practice Adoption
& Governance gained `-66`, `-73` and the bounty rows `-76` to `-83`. The
paragraph below records the shortage as it stood before this pass.

**Pass 5 ran on 2026-09-15 as QUIZ-287**, aimed at the two thinnest lines.
Awareness Training & Behaviour gained `-84` to `-98`, twelve findings and three
folklore rows, led by the randomised null on annual and embedded training.
Automated Vulnerability Detection gained `-99` to `-108`, eight findings and two
folklore rows on how developers actually handle warnings. Static analysis
warning handling is this ledger's ground: the code quality ledger grades what
the analysers measure about code, not what developers do with the output.

**Pass 6 ran on 2026-09-15 as QUIZ-288 and took every line to the gate.**
Passwords & Authentication gained `-109` to `-118` on multi-factor
authentication, its adoption and account recovery. Secure Design & Lifecycle
gained `-119` to `-128` on cryptographic API misuse and ad hoc threat
modelling. Secure Code Review gained `-129` to `-133`, Automated Vulnerability
Detection `-134` and `-135`, and Practice Adoption & Governance `-136` on the
work-averse attacker. **The shift-left cost multiplier is folklore, `-138`.** A
query aimed at the cost of fixing early against late returned simulations,
formulas and position papers and not one measurement, which is the shape
`folklore` names. The displaced CSP question below still has no claim: no pass
has graded a browser-enforced mitigation, so it stays here.

**The L4 mapping pass ran on 2026-09-15 as QUIZ-289.** Every one of the forty
questions already keyed a `strong` or `moderate` claim and no question rests on
folklore, so nothing was rewritten and no index moved. Of 109 keyable claims,
40 carry a question and **69 are uncovered**, by line: Passwords &
Authentication `-26`, `-29`, `-30` and `-109` to `-118`; Awareness Training &
Behaviour `-18` and `-84` to `-98`; Secure Code Review `-11`, `-56` to `-59`,
`-74`, `-129`, `-131`, `-133`; Automated Vulnerability Detection `-99` to `-108`
less the folklore rows, `-134`, `-135`; Secure Design & Lifecycle `-64`, `-68`,
`-70`, `-71`, `-75`, `-119`, `-121`, `-123` to `-128`; Practice Adoption &
Governance `-03`, `-07`, `-60` to `-62`, `-66`, `-73`, `-76` to `-79`, `-82`,
`-83`, `-136`. The rounds draw from this list, appending only. The displaced CSP
question below stays displaced: no pass graded a browser-enforced mitigation.

**Only seven claims are graded `folklore`, and that is the binding shortage.**
The rubric prefers at least one folklore-graded distractor per authored question,
because a question whose wrong answers are invented tests recall while a question
whose wrong answers are real widespread beliefs tests calibration. QUIZ-063
reached five of ten in `security_analyst.ts` and two of ten in
`penetration_tester.ts`. **The shortfall was accepted rather than closed**, on
2026-08-30, and the reason matters more than the number.

The gap is not evenly spread. The password and training claims have obvious
folklore counterparts because those are the beliefs practitioners argue about.
The tool-measurement claims mostly do not: "three quarters of warnings inside a
vulnerable function are irrelevant" corrects a vague optimism rather than a
stated belief anyone would defend out loud. Manufacturing a folklore row to fill
the quota would be the exact failure the rubric warns about, which is grading
something `folklore` on a shallow search. `folklore` means the literature was
consulted and did not back the claim; it does not mean "a wrong answer I need".

**What would actually close it** is an L2-shaped pass aimed at practitioner
belief rather than at findings: query what security practitioners assert about
scanner coverage, penetration testing value, and secure-coding training, then
grade what comes back. That is a research pass, not a question-authoring one, so
QUIZ-063 correctly did not attempt it.

Four subjects the bank tests that no pass has reached, and which want their own
L1-shaped queries:

- **Cryptography practice.** The bank asks about symmetric versus asymmetric
  ciphers and key management. Expect most of it to be settled mathematics with
  nothing to grade, the same shape as DSA. What may have literature is developer
  *misuse* of cryptographic APIs, which is a comprehension question rather than a
  mathematical one.
- **Authentication beyond passwords.** MFA effectiveness, phishing-resistant
  factors, and account recovery as the weak link. Untouched here.
- **Incident response and disclosure.** Time to patch, coordinated disclosure
  outcomes, and whether bug bounty programmes measurably reduce exposure.
- **Dependency and supply chain risk.** Query 1 reached this only through the npm
  Scorecard work; the bank asks about it directly.

**A boundary to hold, and it is the reason this ledger is easy to abuse.** A
great deal of the security bank is *definitional*: what SAST stands for, what a
salt is, what the difference between authentication and authorisation is. None of
that is an empirical claim and none of it may enter this ledger. The claims above
are deliberately about **what practitioners believe works**, because that is the
only part of security a candidate can be confidently wrong about. `## Open gaps`
will keep naming the definitional remainder rather than absorbing it.

## Sources

1. [Security in agile software development: A practitioner survey](https://consensus.app/papers/details/f094bb1a0f7b509d9199471050120c0c/?utm_source=claude_desktop) (Kalle Rindell et al., 2021, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2020.106488)
2. [Systematic Literature Review on Security Risks and its Practices in Secure Software Development](https://consensus.app/papers/details/393515576a505f729363604abc14412a/?utm_source=claude_desktop) (Rafiq Ahmad Khan et al., 2022, IEEE Access, DOI: 10.1109/access.2022.3140181)
3. [Do Software Security Practices Yield Fewer Vulnerabilities?](https://consensus.app/papers/details/c28244a36db75e15b1825779fc30b771/?utm_source=claude_desktop) (Nusrat Zahan et al., 2022, ICSE-SEIP, DOI: 10.1109/icse-seip58684.2023.00032)
4. [Assumptions to Evidence: Evaluating Security Practices Adoption and Their Impact on Outcomes in the npm Ecosystem](https://consensus.app/papers/details/b33db5ee56f85877b2a34378aac5df18/?utm_source=claude_desktop) (Nusrat Zahan et al., 2025, DOI: 10.48550/arxiv.2504.14026)
5. [Surveying Security Practice Adherence in Software Development](https://consensus.app/papers/details/b1f6e196172e508c8b0d8f6f35652367/?utm_source=claude_desktop) (P. Morrison et al., 2017, HotSoS, DOI: 10.1145/3055305.3055312)
6. [Infiltrating security into development: exploring the world's largest software security study](https://consensus.app/papers/details/f7ea4b9a6f2a5a0f8a86ab7373df3aa0/?utm_source=claude_desktop) (Charles Weir et al., 2021, ESEC/FSE, DOI: 10.1145/3468264.3473926)
7. [Measuring Secure Coding Practice and Culture: A Finger Pointing at the Moon is not the Moon](https://consensus.app/papers/details/3d29c6c62d75501b955ef1d3bbef8849/?utm_source=claude_desktop) (Ita Ryan et al., 2023, ICSE, DOI: 10.1109/icse48619.2023.00140)
8. [Security versus Compliance: An Empirical Study of the Impact of Industry Standards Compliance on Application Security](https://consensus.app/papers/details/384010011d4c517592ae0d118bde391b/?utm_source=claude_desktop) (H. Stewart, 2022, Int. J. Softw. Eng. Knowl. Eng., DOI: 10.1142/s0218194022500152)
9. [Toward effective secure code reviews: an empirical study of security-related coding weaknesses](https://consensus.app/papers/details/e87b4a26705f576bba777e403bdb4ffa/?utm_source=claude_desktop) (Wachiraphan Charoenwet et al., 2023, Empirical Software Engineering, DOI: 10.1007/s10664-024-10496-y)
10. [An Empirical Study of Security Smells in Python Applications: Identification, Impact, and Mitigation Practices](https://consensus.app/papers/details/c71e0cba43d550239c801675f04c6b62/?utm_source=claude_desktop) (R. Almutairi et al., 2026, IEEE Access, DOI: 10.1109/access.2026.3686254)
11. [Measuring Security Practice Use: A Case Study at IBM](https://consensus.app/papers/details/318f9aa2ee5c530bb99899ae79e8df46/?utm_source=claude_desktop) (P. Morrison et al., 2017, CESI, DOI: 10.1109/cesi.2017.4)
12. [Exploring the Impact of Software Security Best Practices](https://consensus.app/papers/details/3aa5684e9f325468ab58284f25274ac5/?utm_source=claude_desktop) (M. Aslam et al., 2024, FIT, DOI: 10.1109/fit63703.2024.10838464)
13. [Software security in practice: knowledge and motivation](https://consensus.app/papers/details/3bc9080d1dc0549083eaf6f1ab3f8f0a/?utm_source=claude_desktop) (Hala Assal et al., 2025, J. Cybersecur., DOI: 10.1093/cybsec/tyaf005)
14. [Assessing the effect of cybersecurity training on End-users: A Meta-analysis](https://consensus.app/papers/details/82ab1ab494dc540ab449354762cf60b1/?utm_source=claude_desktop) (Julia Prümmer et al., 2024, Comput. Secur., DOI: 10.1016/j.cose.2024.104206)
15. [A systematic review of current cybersecurity training methods](https://consensus.app/papers/details/6ab7bfea9d445e46a814c51dfd9e70e7/?utm_source=claude_desktop) (Julia Prümmer et al., 2023, Comput. Secur., DOI: 10.1016/j.cose.2023.103585)
16. [A Systematic Review of Residual Risk in Cybersecurity Awareness Training](https://consensus.app/papers/details/42d94ee1679053b7965842977a012fcc/?utm_source=claude_desktop) (Venkat Laxmi Sateesh Nutulapati, 2026, Journal of The Colloquium for Information Systems Security Education, DOI: 10.53735/cisse.v13i1.218)
17. [Effectiveness of and user preferences for security awareness training methodologies](https://consensus.app/papers/details/71d7799963cf568c9895010842cffd05/?utm_source=claude_desktop) (Kai Florian Tschakert et al., 2019, Heliyon, DOI: 10.1016/j.heliyon.2019.e02010)
18. [Assessing the Efficacy of Security Awareness Training in Mitigating Phishing Attacks: A Review](https://consensus.app/papers/details/8f15fb217be058818a72ff5f9474423e/?utm_source=claude_desktop) (2025, International Journal of Advanced Trends in Computer Science and Engineering, DOI: 10.30534/ijatcse/2025/081432025)
19. [Assessment of the Impact of Information Security Awareness Training Methods on Knowledge, Attitude, and Behavior](https://consensus.app/papers/details/a4a9d32a8f545c3d86d51a989067b914/?utm_source=claude_desktop) (Bader Alkhazi et al., 2022, IEEE Access, DOI: 10.1109/access.2022.3230286)
20. [Security Education, Training, and Awareness Programs: Literature Review](https://consensus.app/papers/details/45d215934c785a7c96cadc2ab0c94348/?utm_source=claude_desktop) (Siqi Hu et al., 2021, Journal of Computer Information Systems, DOI: 10.1080/08874417.2021.1913671)
21. [Critical success factors for Security Education, Training and Awareness (SETA) programme effectiveness](https://consensus.app/papers/details/52f852dea09b5cfcbde85642c5f04c46/?utm_source=claude_desktop) (Areej Alyami et al., 2023, Inf. Comput. Secur., DOI: 10.1108/ics-08-2022-0133)
22. [The security of modern password expiration: an algorithmic framework and empirical analysis](https://consensus.app/papers/details/922c2bacd15c50a4a2e3036476afaf32/?utm_source=claude_desktop) (Yinqian Zhang et al., 2010, DOI: 10.1145/1866307.1866328)
23. [User Behaviors and Attitudes Under Password Expiration Policies](https://consensus.app/papers/details/265d283a911059c4b4a2fe574a3f133f/?utm_source=claude_desktop) (Hana Habib et al., 2018)
24. [Designing Password Policies for Strength and Usability](https://consensus.app/papers/details/a2c3c8622e49552e81930d6325acc668/?utm_source=claude_desktop) (Richard Shay et al., 2016, ACM TISSEC, DOI: 10.1145/2891411)
25. [Impact of restrictive composition policy on user password choices](https://consensus.app/papers/details/7153903eceb252e4bc29d7ba599c55a4/?utm_source=claude_desktop) (John Campbell et al., 2011, Behaviour & Information Technology, DOI: 10.1080/0144929x.2010.492876)
26. [Let's Go in for a Closer Look: Observing Passwords in Their Natural Habitat](https://consensus.app/papers/details/a70f8c73c2c851529472c75950d8d7f8/?utm_source=claude_desktop) (Sarah Pearman et al., 2017, ACM CCS, DOI: 10.1145/3133956.3133973)
27. [The true cost of unusable password policies: password use in the wild](https://consensus.app/papers/details/e6dd7f689dfe5139a1c0250121dea01b/?utm_source=claude_desktop) (P. Inglesant et al., 2010, CHI, DOI: 10.1145/1753326.1753384)
28. [Evolution of Password Expiry in Companies: Measuring the Adoption of Recommendations by the German Federal Office for Information Security](https://consensus.app/papers/details/dd45e9034fd752ed92a3e2dd9e392a34/?utm_source=claude_desktop) (Eva Gerlitz et al., 2023)
29. [Of passwords and people: measuring the effect of password-composition policies](https://consensus.app/papers/details/1d2a5ef5118255ba8a45a84333f3f756/?utm_source=claude_desktop) (Saranga Komanduri et al., 2011, CHI, DOI: 10.1145/1978942.1979321)
30. [An empirical study on the effectiveness of static C code analyzers for vulnerability detection](https://consensus.app/papers/details/d949a357f8f35adfb99fdd50dcdf98b0/?utm_source=claude_desktop) (Stephan Lipp et al., 2022, ISSTA, DOI: 10.1145/3533767.3534380)
31. [Comparison and Evaluation on Static Application Security Testing (SAST) Tools for Java](https://consensus.app/papers/details/ee7e48980c0853f4beaf9666d93b4fef/?utm_source=claude_desktop) (Kaixuan Li et al., 2023, ESEC/FSE, DOI: 10.1145/3611643.3616262)
32. [On the capability of static code analysis to detect security vulnerabilities](https://consensus.app/papers/details/5721a25571e4500b80e91afe6304b9d0/?utm_source=claude_desktop) (K. Goseva-Popstojanova et al., 2015, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2015.08.002)
33. [Reducing False Positives in Static Bug Detection with LLMs: An Empirical Study in Industry](https://consensus.app/papers/details/55adca2d59fc54fa81e92099ec30fcea/?utm_source=claude_desktop) (Xueying Du et al., 2026, ICSE-SEIP, DOI: 10.1145/3786583.3786910)
34. [On Combining Static, Dynamic and Interactive Analysis Security Testing Tools to Improve OWASP Top Ten Security Vulnerability Detection in Web Applications](https://consensus.app/papers/details/3468d12429bb5289aa91c09bd2210d6c/?utm_source=claude_desktop) (Francesc Mateo Tudela et al., 2020, Applied Sciences, DOI: 10.3390/app10249119)
35. [Comparison of Static Application Security Testing Tools and Large Language Models for Repo-level Vulnerability Detection](https://consensus.app/papers/details/fe8b4a17a0965054aa335e67866cab8b/?utm_source=claude_desktop) (Xin Zhou et al., 2024, ArXiv, DOI: 10.48550/arxiv.2407.16235)
36. [An Empirical Study of Static Analysis Tools for Secure Code Review](https://consensus.app/papers/details/3d2ace70aa3d507eb2c93d78e4904842/?utm_source=claude_desktop) (Wachiraphan Charoenwet et al., 2024, ISSTA, DOI: 10.1145/3650212.3680313)
37. [Mitigating False Positive Static Analysis Warnings: Progress, Challenges, and Opportunities](https://consensus.app/papers/details/1255de1af4575f33a42c1789e476740a/?utm_source=claude_desktop) (Zhaoqiang Guo et al., 2023, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2023.3329667)
38. [Mandatory Standards and Organizational Information Security](https://consensus.app/papers/details/89b52e1ad749582a956e07678b1e482a/?utm_source=claude_desktop) (Chul-Ho Lee et al., 2016, Inf. Syst. Res., DOI: 10.1287/isre.2015.0607)
39. [Health-Care Security Strategies for Data Protection and Regulatory Compliance](https://consensus.app/papers/details/60c9e9aa41235726a62d3b0ec54630b6/?utm_source=claude_desktop) (Juhee Kwon et al., 2013, Journal of Management Information Systems, DOI: 10.2753/mis0742-1222300202)
40. [Beyond the Firewall: A Critical Analysis of Payment Card Industry Data Security Standard](https://consensus.app/papers/details/48111f7466465e51b7ac4fabcda295d0/?utm_source=claude_desktop) (Faith Tinonetsana et al., 2026, International Journal of Business Ecosystem & Strategy, DOI: 10.36096/ijbes.v7i6.1010)
41. [Examining Differences between Companies that are Compliant and Have Experienced a Data Breach](https://consensus.app/papers/details/7a103834253958c7855922951dd8154b/?utm_source=claude_desktop) (É. David, 2026, International Journal of Scientific and Research Publications, DOI: 10.29322/ijsrp.16.04.2026.p17202)
42. [Quantifying the security advantage of password expiration policies](https://consensus.app/papers/details/e7c7af3f68d959d1a083a9d5783fd695/?utm_source=claude_desktop) (Sonia Chiasson et al., 2015, Designs, Codes and Cryptography, DOI: 10.1007/s10623-015-0071-9)
43. [Revisiting password rules: facilitating human management of passwords](https://consensus.app/papers/details/eb1d51ba9e2459049eb7db1df58745a2/?utm_source=claude_desktop) (L. Zhang-Kennedy et al., 2016, APWG eCrime, DOI: 10.1109/ecrime.2016.7487945)
44. [The compliance budget: managing security behaviour in organisations](https://consensus.app/papers/details/4c18bccb45dd5a28ba1cfb284139e793/?utm_source=claude_desktop) (A. Beautement et al., 2009, DOI: 10.1145/1595676.1595684)
45. [Why we hate IT: two surveys on pre-generated and expiring passwords in an academic setting](https://consensus.app/papers/details/71911f5b957a56afa8c1200b3dd45874/?utm_source=claude_desktop) (Michael Farcasin et al., 2015, Secur. Commun. Networks, DOI: 10.1002/sec.1184)
46. [Large Language Models Versus Static Code Analysis Tools: A Systematic Benchmark for Vulnerability Detection](https://consensus.app/papers/details/898b91f3d86f577b964417ea163f6ed7/?utm_source=claude_desktop) (Damian Gnieciak et al., 2025, IEEE Access, DOI: 10.1109/access.2025.3635168)
47. [Security Defect Detection via Code Review: A Study of the OpenStack and Qt Communities](https://consensus.app/papers/details/840c621615cf5fab9d8d81b804cc15e6/?utm_source=claude_desktop) (Jiaxin Yu et al., 2023, ESEM, DOI: 10.1109/esem56168.2023.10304852)
48. [A Multivocal Literature Review on the Effectiveness of Security Threat Modeling](https://consensus.app/papers/details/2ac266a09c515457ade3405a67d8a294/?utm_source=claude_desktop) (Anh-Duy Tran et al., 2026, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2026.3662996)
49. [Less is More: Supporting Developers in Vulnerability Detection during Code Review](https://consensus.app/papers/details/2cc85dc537625b55892839147a065072/?utm_source=claude_desktop) (Larissa Braz et al., 2022, ICSE, DOI: 10.1145/3510003.3511560)
50. [An empirical investigation of socio-technical code review metrics and security vulnerabilities](https://consensus.app/papers/details/f6f55eb3001c5e79842a52f22150f282/?utm_source=claude_desktop) (Andrew Meneely et al., 2014, SSE, DOI: 10.1145/2661685.2661687)
51. [An Empirical Study on the Effectiveness of Security Code Review](https://consensus.app/papers/details/402474bfff965e1c8e1af2eebaf31c39/?utm_source=claude_desktop) (A. Edmundson et al., 2013, DOI: 10.1007/978-3-642-36563-8_14)
52. [Identifying the characteristics of vulnerable code changes: an empirical study](https://consensus.app/papers/details/024a7f2592fd58ff9afd1b41aba2260d/?utm_source=claude_desktop) (A. Bosu et al., 2014, FSE, DOI: 10.1145/2635868.2635880)
53. [An empirical investigation into human judgments of security threats](https://consensus.app/papers/details/9bdab9d4f9775172a0f0817896d4171b/?utm_source=claude_desktop) (W. Mbaka, 2026, DOI: 10.5463/thesis.1757)
54. [GitHub's Copilot Code Review: Can AI Spot Security Flaws Before You Commit?](https://consensus.app/papers/details/0c81e1e0c31f5ba79316347ea8087252/?utm_source=claude_desktop) (A. Amro et al., 2025, ArXiv, DOI: 10.48550/arxiv.2509.13650)
55. [A Large-Scale Study of Modern Code Review and Security in Open Source Projects](https://consensus.app/papers/details/8b170fbd5bc95b578207f609fca163a2/?utm_source=claude_desktop) (Christopher Thompson et al., 2017, PROMISE, DOI: 10.1145/3127005.3127014)
56. [Why Security Defects Go Unnoticed During Code Reviews? A Case-Control Study of the Chromium OS Project](https://consensus.app/papers/details/b5819a6ec7f5542bb247bdaa9142afee/?utm_source=claude_desktop) (Rajshakhar Paul et al., 2021, ICSE, DOI: 10.1109/icse43902.2021.00124)
57. [Software security during modern code review: the developer's perspective](https://consensus.app/papers/details/396237a14ea15e9bbf37e376fb590fc4/?utm_source=claude_desktop) (Larissa Braz et al., 2022, ESEC/FSE, DOI: 10.1145/3540250.3549135)
58. [Empirical analysis of security-related code reviews in npm packages](https://consensus.app/papers/details/b954b98491a85a1bbc7fca05fb7f427a/?utm_source=claude_desktop) (Mahmoud Alfadel et al., 2023, J. Syst. Softw., DOI: 10.1016/j.jss.2023.111752)
59. [Out of sight, out of mind? How vulnerable dependencies affect open-source projects](https://consensus.app/papers/details/3dfda4a83ba65a2b92301127a454f9c0/?utm_source=claude_desktop) (Gede Artha Azriadi Prana et al., 2021, Empirical Software Engineering, DOI: 10.1007/s10664-021-09959-3)
60. [An Empirical Study on Vulnerability Disclosure Management of Open Source Software Systems](https://consensus.app/papers/details/936dee71543a5ced8e0138b6f86ead1e/?utm_source=claude_desktop) (Shuhan Liu et al., 2025, ACM TOSEM, DOI: 10.1145/3716822)
61. [How do developers deal with security issue reports on GitHub?](https://consensus.app/papers/details/9b77bd7dc1f2510e982eefa8195b5ab9/?utm_source=claude_desktop) (Noah Bühlmann et al., 2021, ACM SAC, DOI: 10.1145/3477314.3507123)
62. [Insights into Vulnerability Trends in Maven Artifacts: Recurrence, Popularity, and User Behavior](https://consensus.app/papers/details/87409c529c2b540282c32cd870f18c42/?utm_source=claude_desktop) (Courtney Bodily et al., 2025, MSR, DOI: 10.1109/msr66628.2025.00051)
63. [Understanding security mistakes developers make: Qualitative analysis from Build It, Break It, Fix It](https://consensus.app/papers/details/f874975787d158a6a2e548fdede8163a/?utm_source=claude_desktop) (Daniel Votipka et al., 2020)
64. [“Immediateshortterm3mthsafterthatlol”: Developer Secure-Coding Sentiment, Practice and Culture in Organisations](https://consensus.app/papers/details/05a915c928b153f686c19375609d7ae2/?utm_source=claude_desktop) (Ita Ryan et al., 2025, ICSE-SEIP, DOI: 10.1109/icse-seip66354.2025.00054)
65. [Exploring the Impact of Intervention Methods on Developers’ Security Behavior in a Manipulated ChatGPT Study](https://consensus.app/papers/details/01bc7fafc52453bf8192683e9b777021/?utm_source=claude_desktop) (Raphael Serafini et al., 2025, CHI, DOI: 10.1145/3706598.3713989)
66. [Schrödinger's Security: Opening the Box on App Developers' Security Rationale](https://consensus.app/papers/details/a860545d778951d1913212d3f85ba822/?utm_source=claude_desktop) (D. Linden et al., 2020, ICSE, DOI: 10.1145/3377811.3380394)
67. [A Qualitative Investigation of Insecure Code Propagation from Online Forums](https://consensus.app/papers/details/f04dfad18f0a5a909d9dfab3b989a2aa/?utm_source=claude_desktop) (Wei Bai et al., 2019, IEEE SecDev, DOI: 10.1109/secdev.2019.00016)
68. ['Think secure from the beginning': A Survey with Software Developers](https://consensus.app/papers/details/19b050ca24fd589cb4a2cdff4fc7bede/?utm_source=claude_desktop) (Hala Assal et al., 2019, CHI, DOI: 10.1145/3290605.3300519)
69. [Influences of developers' perspectives on their engagement with security in code](https://consensus.app/papers/details/d3d7beee90ec5fa3ad803ea98314d7be/?utm_source=claude_desktop) (Irum Rauf et al., 2022, CHASE, DOI: 10.1145/3528579.3529180)
70. [From Preventive to Reactive: How AI Coding Assistants Transform Developers' Security Awareness](https://consensus.app/papers/details/7afa859117815779b0db608df9082877/?utm_source=claude_desktop) (Faisal Haque Bappy et al., 2026, ArXiv, DOI: 10.48550/arxiv.2605.23130)
71. [An Empirical Study of Vulnerability Rewards Programs](https://consensus.app/papers/details/588c8209b8be5132aae04e3ed8e2f0b6/?utm_source=claude_desktop) (Matthew Finifter et al., 2013)
72. [The Benefits of Vulnerability Discovery and Bug Bounty Programs: Case Studies of Chromium and Firefox](https://consensus.app/papers/details/8d385b0776e95f51bbe93b52b93561f0/?utm_source=claude_desktop) (Soodeh Atefi et al., 2023, WWW, DOI: 10.1145/3543507.3583352)
73. [On the Benefits of Bug Bounty Programs: A Study of Chromium Vulnerabilities](https://consensus.app/papers/details/33ef3868136a5e5090e4ceb610cd2045/?utm_source=claude_desktop) (Amutheezan Sivagnanam et al., 2021)
74. [Given enough eyeballs, all bugs are shallow? Revisiting Eric Raymond with bug bounty programs](https://consensus.app/papers/details/d031d84729ec5249808f593642f057d2/?utm_source=claude_desktop) (T. Maillart et al., 2016, J. Cybersecur., DOI: 10.1093/cybsec/tyx008)
75. [Hacking for good: Leveraging HackerOne data to develop an economic model of Bug Bounties](https://consensus.app/papers/details/6d7282bb1d3b5c5b86d7004a7451a73e/?utm_source=claude_desktop) (K. Sridhar et al., 2021, J. Cybersecur., DOI: 10.1093/cybsec/tyab007)
76. ["You've Got Your Nice List of Bugs, Now What?" Vulnerability Discovery and Management Processes in the Wild](https://consensus.app/papers/details/4411a60b9f7a579ea87c151428dfb951/?utm_source=claude_desktop) (Noura Alomar et al., 2020)
77. [Hackers vs. Testers: A Comparison of Software Vulnerability Discovery Processes](https://consensus.app/papers/details/8a44b53442b85a7e92f2356056641e1f/?utm_source=claude_desktop) (Daniel Votipka et al., 2018, IEEE S&P, DOI: 10.1109/sp.2018.00003)
78. [Understanding the Efficacy of Phishing Training in Practice](https://consensus.app/papers/details/d5c189f5c7c6587292aa5d336e8f5574/?utm_source=claude_desktop) (Grant Ho et al., 2025, IEEE S&P, DOI: 10.1109/sp61157.2025.00076)
79. [Anti-Phishing Training (Still) Does Not Work: A Reproduction of Phishing Training Inefficacy Grounded in the NIST Phish Scale](https://consensus.app/papers/details/0fd92eb8e6bb57ec92abf710ea55a7d1/?utm_source=claude_desktop) (Andrew T. Rozema et al., 2025, WWW 2026, DOI: 10.1145/3774904.3792467)
80. [Phishing in Organizations: Findings from a Large-Scale and Long-Term Study](https://consensus.app/papers/details/53a7612c67e555e688cdb99da6e64106/?utm_source=claude_desktop) (Daniele Lain et al., 2021, IEEE S&P 2022, DOI: 10.1109/sp46214.2022.9833766)
81. [Content, Nudges and Incentives: A Study on the Effectiveness and Perception of Embedded Phishing Training](https://consensus.app/papers/details/602a82ebb81e5d7294a5020cbd10d8ad/?utm_source=claude_desktop) (Daniele Lain et al., 2024, ACM CCS, DOI: 10.1145/3658644.3690348)
82. [Going Spear Phishing: Exploring Embedded Training and Awareness](https://consensus.app/papers/details/489899bdb2e659f28a0af02f97f0690f/?utm_source=claude_desktop) (Deanna D. Caputo et al., 2013, IEEE Security & Privacy, DOI: 10.1109/msp.2013.106)
83. [Assessment of Employee Susceptibility to Phishing Attacks at US Health Care Institutions](https://consensus.app/papers/details/28279c39a2965a8aad6ce1ec84f2446a/?utm_source=claude_desktop) (W. Gordon et al., 2019, JAMA Network Open, DOI: 10.1001/jamanetworkopen.2019.0393)
84. [Evaluation of a mandatory phishing training program for high-risk employees at a US healthcare system](https://consensus.app/papers/details/9265d7f410215e739ced71eef5140f32/?utm_source=claude_desktop) (W. Gordon et al., 2019, JAMIA, DOI: 10.1093/jamia/ocz005)
85. [Informing, simulating experience, or both: A field experiment on phishing risks](https://consensus.app/papers/details/f4f8a1b2e61159f18cdae4b4de1240dc/?utm_source=claude_desktop) (A. Baillon et al., 2019, PLoS ONE, DOI: 10.1371/journal.pone.0224216)
86. [Evaluating organizational phishing awareness training on an enterprise scale](https://consensus.app/papers/details/b32bdcbc7c32504b8def40a819782921/?utm_source=claude_desktop) (D. Hillman et al., 2023, Comput. Secur., DOI: 10.1016/j.cose.2023.103364)
87. [Old Hands Won’t Click So Easily - Findings of a Large-Scale Phishing Simulation](https://consensus.app/papers/details/b91a7f6635d15044964b957084761bf2/?utm_source=claude_desktop) (Cedric Westholt et al., 2025, Mensch und Computer, DOI: 10.1145/3743049.3748582)
88. [Human cyber risk in the onboarding process: a quantitative assessment of phishing susceptibility among new hires](https://consensus.app/papers/details/0aacaf950a115bc189fdb16e4c067e5c/?utm_source=claude_desktop) (Serpil Sevimli Deniz et al., 2026, Information & Computer Security, DOI: 10.1108/ics-09-2025-0342)
89. [Avoiding the Hook: Influential Factors of Phishing Awareness Training on Click-Rates and a Data-Driven Approach to Predict Email Difficulty Perception](https://consensus.app/papers/details/56c2992696f4503c9b8b3385e8ca3726/?utm_source=claude_desktop) (Thomas Sutter et al., 2022, IEEE Access, DOI: 10.1109/access.2022.3207272)
90. [Simulated Stress: A Case Study of the Effects of a Simulated Phishing Campaign on Employees' Perception, Stress and Self-Efficacy](https://consensus.app/papers/details/c23aebe266ff53809221cdc25d8274e1/?utm_source=claude_desktop) (Markus Schöps et al., 2024)
91. [Why don't software developers use static analysis tools to find bugs?](https://consensus.app/papers/details/95a4b21acfc9566cb6f78bb24f9c6b62/?utm_source=claude_desktop) (Brittany Johnson et al., 2013, ICSE, DOI: 10.1109/icse.2013.6606613)
92. [How developers engage with static analysis tools in different contexts](https://consensus.app/papers/details/10077e6bd30f5aeb8d10a638611f3201/?utm_source=claude_desktop) (Carmine Vassallo et al., 2019, Empirical Software Engineering, DOI: 10.1007/s10664-019-09750-5)
93. [A large-scale study of usability criteria addressed by static analysis tools](https://consensus.app/papers/details/e977da6f0a265367bfd1117f316d6572/?utm_source=claude_desktop) (Marcus Nachtigall et al., 2022, ISSTA, DOI: 10.1145/3533767.3534374)
94. [Challenges with Responding to Static Analysis Tool Alerts](https://consensus.app/papers/details/59d26f3358295ee8aba0ddc214a2e57a/?utm_source=claude_desktop) (Nasif Imtiaz et al., 2019, MSR, DOI: 10.1109/msr.2019.00049)
95. [How Do Developers Act on Static Analysis Alerts? An Empirical Study of Coverity Usage](https://consensus.app/papers/details/618f61c98d3756238f33bcee5c19a486/?utm_source=claude_desktop) (Nasif Imtiaz et al., 2019, ISSRE, DOI: 10.1109/issre.2019.00040)
96. [An Empirical Study of Suppressed Static Analysis Warnings](https://consensus.app/papers/details/1a279072835c5ce585e9e54e0e266d2f/?utm_source=claude_desktop) (Huimin Hu et al., 2025, Proc. ACM Softw. Eng., DOI: 10.1145/3715729)
97. [Quieting the Static: A Study of Static Analysis Alert Suppressions](https://consensus.app/papers/details/6053aff131b25ba0aaac9e5bbe46fb75/?utm_source=claude_desktop) (Georgios Liargkovas et al., 2023, ArXiv, DOI: 10.48550/arxiv.2311.07482)
98. [Detecting False Alarms from Automatic Static Analysis Tools: How Far are We?](https://consensus.app/papers/details/09e9c8a6396450eba73a666d37633dbc/?utm_source=claude_desktop) (H. Kang et al., 2022, ICSE, DOI: 10.1145/3510003.3510214)
99. [How effective is multifactor authentication at deterring cyberattacks?](https://consensus.app/papers/details/e3ba97203a0c5807bb9a8c860429edf0/?utm_source=claude_desktop) (Lucas Augusto Meyer et al., 2023, ArXiv, DOI: 10.48550/arxiv.2305.00945)
100. [Evaluating User Perception of Multi-Factor Authentication: A Systematic Review](https://consensus.app/papers/details/f96bf83165e7575daacdcad0008183f1/?utm_source=claude_desktop) (Sanchari Das et al., 2019, ArXiv, DOI: 10.48550/arxiv.1908.05901)
101. [Driving 2FA Adoption at Scale: Optimizing Two-Factor Authentication Notification Design Patterns](https://consensus.app/papers/details/77747ca9e5fb55ffb1b7220bc19d137e/?utm_source=claude_desktop) (Maximilian Golla et al., 2021)
102. [A Usability Study of Five Two-Factor Authentication Methods](https://consensus.app/papers/details/cc03fdb7926c53a982709dfc742e636d/?utm_source=claude_desktop) (Ken Reese et al., 2019)
103. [A Study of Multi-Factor and Risk-Based Authentication Availability](https://consensus.app/papers/details/03c3fa3bdecd55d2ab57f3db0de02ab7/?utm_source=claude_desktop) (Anthony Gavazzi et al., 2023)
104. [Evaluating the Influence of Multi-Factor Authentication and Recovery Settings on the Security and Accessibility of User Accounts](https://consensus.app/papers/details/f7320263cac45761ad718dff8d2d5d81/?utm_source=claude_desktop) (Andre Büttner et al., 2024, DOI: 10.5220/0012319000003648)
105. [An Extensive Formal Analysis of Multi-factor Authentication Protocols](https://consensus.app/papers/details/1bb07ecb21ae5bfb9b2a69c7ed2859e6/?utm_source=claude_desktop) (Charlie Jacomme et al., 2018, IEEE CSF, DOI: 10.1145/3440712)
106. [An empirical study of cryptographic misuse in android applications](https://consensus.app/papers/details/99c3caf389c459e7aa2aceabccbfa042/?utm_source=claude_desktop) (Manuel Egele et al., 2013, ACM CCS, DOI: 10.1145/2508859.2516693)
107. [CrySL: An Extensible Approach to Validating the Correct Usage of Cryptographic APIs](https://consensus.app/papers/details/cfcd7eaa730456c48c883e5e86ce7539/?utm_source=claude_desktop) (Stefan Krüger et al., 2018, IEEE TSE, DOI: 10.4230/lipics.ecoop.2018.10)
108. [To Fix or Not to Fix: A Critical Study of Crypto-misuses in the Wild](https://consensus.app/papers/details/bf796243c02655a6acde6232b2d020e8/?utm_source=claude_desktop) (A. Wickert et al., 2022, IEEE TrustCom, DOI: 10.1109/trustcom56396.2022.00051)
109. [Comparing the Usability of Cryptographic APIs](https://consensus.app/papers/details/81ed7f917c595e42bd000246b6d05177/?utm_source=claude_desktop) (Y. Acar et al., 2017, IEEE S&P, DOI: 10.1109/sp.2017.52)
110. ["Jumping Through Hoops": Why do Java Developers Struggle with Cryptography APIs?](https://consensus.app/papers/details/49686d301dc354088bebfaebb98b571f/?utm_source=claude_desktop) (Sarah Nadi et al., 2016, ICSE, DOI: 10.1145/2884781.2884790)
111. [Developers Deserve Security Warnings, Too: On the Effect of Integrated Security Advice on Cryptographic API Misuse](https://consensus.app/papers/details/e2cd777307d35f39bbe95ebd3e8cf902/?utm_source=claude_desktop) (P. Gorski et al., 2018)
112. [Securing Your Crypto-API Usage Through Tool Support - A Usability Study](https://consensus.app/papers/details/d435fb4cfba3505fa858567e60e835b7/?utm_source=claude_desktop) (Stefan Krüger et al., 2023, IEEE SecDev, DOI: 10.1109/secdev56634.2023.00015)
113. [Python Crypto Misuses in the Wild](https://consensus.app/papers/details/99e244615b8b5125bd81f786a615eb73/?utm_source=claude_desktop) (A. Wickert et al., 2021, ESEM, DOI: 10.1145/3475716.3484195)
114. [Java Cryptography Uses in the Wild](https://consensus.app/papers/details/3b638727c4ad5034a967b2aeb845f032/?utm_source=claude_desktop) (Mohammadreza Hazhirpasand et al., 2020, ESEM, DOI: 10.1145/3382494.3422166)
115. ["Threat modeling is very formal, it's very technical, and also very hard to do correctly": Investigating Threat Modeling Practices in Open-Source Software Projects](https://consensus.app/papers/details/d4ee1c1a5866506282b0e4b540a58ecf/?utm_source=claude_desktop) (Harjot Kaur et al., 2025)
116. [“I’m Pretty Expert and I Still Screw It Up”: Qualitative Insights into Experiences and Challenges of Designing and Implementing Cryptographic Library APIs](https://consensus.app/papers/details/0596a2be87cf5353a37b18e7433d5327/?utm_source=claude_desktop) (Philip Klostermeyer et al., 2025, IEEE S&P, DOI: 10.1109/sp61157.2025.00026)
117. [Static Code Analysis to Detect Software Security Vulnerabilities - Does Experience Matter?](https://consensus.app/papers/details/d2016f9cefe2558193de3688f240f9bf/?utm_source=claude_desktop) (D. Baca et al., 2009, ARES, DOI: 10.1109/ares.2009.163)
118. [On the acceptance by code reviewers of candidate security patches suggested by Automated Program Repair tools](https://consensus.app/papers/details/dcb7d628a4fb5b84899de318de4fecf4/?utm_source=claude_desktop) (Aurora Papotti et al., 2022, Empirical Software Engineering, DOI: 10.1007/s10664-024-10506-z)
119. [Improving Vulnerability Inspection Efficiency Using Active Learning](https://consensus.app/papers/details/05cc47e72fe257a3a6669c25e03ff95a/?utm_source=claude_desktop) (Zhe Yu et al., 2018, IEEE TSE, DOI: 10.1109/tse.2019.2949275)
120. [Automatic Detection of Java Cryptographic API Misuses: Are We There Yet?](https://consensus.app/papers/details/9ac5eaa0e66158488f83e5978502121e/?utm_source=claude_desktop) (Y. Zhang et al., 2023, IEEE TSE, DOI: 10.1109/tse.2022.3150302)
121. [Persistent Human Feedback, LLMs, and Static Analyzers for Secure Code Generation and Vulnerability Detection](https://consensus.app/papers/details/367701fbd3d4518c8b2151612d437d77/?utm_source=claude_desktop) (Ehsan Firouzi et al., 2026, SANER-C, DOI: 10.1109/saner-c67878.2026.00042)
122. [The Work‐Averse Cyberattacker Model: Theory and Evidence from Two Million Attack Signatures](https://consensus.app/papers/details/27f012c01a5b554ab5f478639367c232/?utm_source=claude_desktop) (Luca Allodi et al., 2017, Risk Analysis, DOI: 10.1111/risa.13732)
