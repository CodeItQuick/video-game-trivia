# Security — Practice Evidence

- **Area:** `security`
- **Banks:** `domain/src/security_questions/{security_analyst,security_engineer,penetration_tester,ciso}.ts`
- **Maturity:** L1
- **Passes:** 1
- **Last researched:** 2026-08-30

Opened by QUIZ-092. All four tiers are in scope rather than the usual
rookie-excluded three, for the same reason `software_testing` lists
`junior_tester.ts`: every candidate starts at the entry tier and most never
leave it, so excluding it puts the evidence base out of reach of almost everyone
who plays.

**L1 is a landscape pass.** Claims are enumerated and sourced, not graded. The
L2 pass queries each claim individually and assigns its grade. Nothing here may
key an answer yet.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| security-01 | Security activities performed early in the development lifecycle, in requirements and design, are the ones practitioners rate as most impactful | | — | [1] | — |
| security-02 | The perceived security impact of security engineering practices is lower than their rate of use would imply, indicating a selection bias in which practices developers know about | | — | [1] | — |
| security-03 | Adoption of a bundle of measurable repository security practices is associated with fewer open vulnerabilities and substantially faster remediation and dependency-update times | | — | [4] | — |
| security-04 | Of the automatically measurable repository practices, Maintained, Code Review, Branch Protection and Security Policy have the largest association with vulnerability count | | — | [3][4] | — |
| security-05 | Aggregate security-practice scores predict vulnerability counts very weakly, and higher aggregate scores are associated with *more* reported vulnerabilities rather than fewer | | — | [3] | — |
| security-06 | Repository characteristics moderate practice effectiveness: mature, actively maintained, larger and widely used projects gain more from the same practices than small or inactive ones | | — | [4] | — |
| security-07 | Industry-wide adoption of software security activities showed little consistent growth until around 2015 and has increased strongly since | | — | [6] | — |
| security-08 | Activities for detecting and responding to vulnerabilities are adopted earlier than activities for preventing them | | — | [6] | — |
| security-09 | Security practice and security culture do not reliably correlate: organisations with strong secure-coding practice can still have weak secure-coding culture | | — | [7] | — |
| security-10 | Compliance with an industry security standard is not equivalent to being secure, and adherence alone does not prevent exploitable flaws | | — | [8] | — |
| security-11 | Code reviewers do raise security concerns across the great majority of coding weakness categories, so review is a viable security control and not only a quality one | | — | [9] | — |
| security-12 | A substantial share of security concerns raised in code review are merely acknowledged or left unfixed over disagreement about the solution, so identification in review does not imply remediation | | — | [9] | — |
| security-13 | Threat modelling is among the least adopted security practices in reported industry surveys, far behind penetration testing and code review | | — | [10] | — |
| security-14 | Vulnerability detection effort concentrates in the testing phase rather than being distributed across the lifecycle, despite the lifecycle-wide guidance in secure-SDLC models | | — | [10] | — |
| security-15 | Developers' perceived frequency of a vulnerability class is not associated with its perceived impact, so prioritising by how often something is seen can miss high-impact classes | | — | [10] | — |
| security-16 | Training is positively correlated with security practice use, while perceived ease of use and perceived effectiveness are not consistently correlated with it | | — | [5] | — |
| security-17 | Developers who are internally motivated toward security produce better security outcomes than those responding to external mandates | | — | [13] | — |
| security-18 | Security awareness training produces a large positive effect on knowledge and attitudes | | — | [14][20] | — |
| security-19 | Security awareness training produces a much weaker effect on actual behaviour than on knowledge, and the behavioural effect is not statistically distinguishable from zero in meta-analysis | | — | [14] | — |
| security-20 | Substantial residual risk persists after awareness training, with post-training phishing susceptibility commonly above 10% and knowledge gaps above 30% | | — | [16] | — |
| security-21 | Most primary studies report training as effective regardless of topic or delivery method, but the literature is dominated by small samples and non-experimental pretest-posttest designs | | — | [15] | — |
| security-22 | Adding instructor-led classroom training to an existing multi-method training package does not significantly further reduce phishing susceptibility | | — | [17] | — |
| security-23 | Simulation-based phishing training reduces susceptibility most when it is adaptive, behaviour-aware and reinforced over time rather than delivered once | | — | [18] | — |
| security-24 | Delivery methods are close to equivalent for raising knowledge, but differ for changing behaviour and for shifting attitudes | | — | [19] | — |
| security-25 | Periodic password expiration is ineffective against its own stated goal, because an attacker holding an old password can efficiently derive the replacement | | — | [22] | — |
| security-26 | Users forced to change passwords do not adopt markedly less secure coping behaviours, but the replacement passwords are no stronger than the ones they replace | | — | [23] | — |
| security-27 | Repeated security advice is internalised by users as important even when the evidence supporting it is scant | | — | [23] | — |
| security-28 | Password policies emphasising length produce passwords that are both stronger and more usable than policies emphasising character-class complexity | | — | [24][29] | — |
| security-29 | Password strength and usability are not necessarily inversely correlated, so a stricter policy is not automatically a more burdensome one | | — | [24] | — |
| security-30 | Restrictive composition rules reduce dictionary-word similarity but do not reduce the use of personally meaningful information or password recycling | | — | [25] | — |
| security-31 | Password reuse, especially partial reuse, is more prevalent than earlier self-report studies suggested, and password manager use shows no measured effect on reuse or strength | | — | [26] | — |
| security-32 | Unusable password policies impose measurable productivity costs and drive users into insecure workarounds | | — | [27] | — |
| security-33 | Password expiry remained in use in roughly half of surveyed companies three years after the national guidance recommending it was withdrawn | | — | [28] | — |
| security-34 | Static application security testing tools perform well on synthetic benchmarks but miss the large majority of vulnerabilities in real-world code | | — | [30][31][32] | — |
| security-35 | Different static analysis tools do not differ significantly from one another in their ability to detect security vulnerabilities, and per-category recall is often at or below 50% | | — | [32] | — |
| security-36 | Combining multiple static analysers reduces the false negative rate at the cost of flagging substantially more code for review | | — | [30][31] | — |
| security-37 | False positives dominate static analysis output in industrial settings and impose a measurable per-alarm manual inspection cost | | — | [33][37] | — |
| security-38 | Most static analysis warnings that land in a vulnerable function are unrelated to the vulnerability that function actually contains | | — | [36] | — |
| security-39 | Combining static, dynamic and interactive analysis detects more vulnerability classes than any one technique alone | | — | [34] | — |
| security-40 | Large language models achieve markedly higher vulnerability detection recall than static analysers while producing markedly more false positives and mislocating findings | | — | [35] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-08-30 | L1 | 4 | 40 claims, ungraded |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `software security practices outcomes empirical study`
- `security awareness training effectiveness systematic literature review`
- `password policy composition rules expiration empirical study user behavior`
- `static analysis security testing tools false positives vulnerability detection effectiveness`

## Open gaps

**The L2 pass grades all 40 claims**, one query per claim phrased as the claim.
Nothing may key a question until then.

Four subjects the bank tests that this pass did not reach, and which want their
own L1 queries before or alongside L2:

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
