# Code Quality — Practice Evidence

- **Area:** `code_quality`
- **Banks:** `domain/src/code_quality_questions/{clean_coder,software_craftsperson,principal_engineer}.ts`
- **Maturity:** L1
- **Passes:** 1
- **Last researched:** 2026-08-22

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| code_quality-01 | Low-quality code carries substantially more defects, takes markedly longer to change, and has far less predictable issue-resolution times than high-quality code | | — | [1] | — |
| code_quality-02 | Code review coverage, reviewer participation and reviewer expertise are each significantly associated with post-release defect density | | — | [2][3] | — |
| code_quality-03 | Components with low review coverage or low review participation are more prone to design anti-patterns, not only to post-release defects | | — | [4] | — |
| code_quality-04 | Defect-finding is the stated motivation for code review, but the outcomes developers actually realise are dominated by knowledge transfer, team awareness and generation of alternative solutions | | — | [5] | — |
| code_quality-05 | Code review process smells (LGTM reviews, review buddies, sleeping reviews, large changesets) show little to no correlation with the level of code smells in the reviewed code | | — | [6][7] | — |
| code_quality-06 | Test-driven development has a small positive effect on external quality and little to no effect on productivity, with both the quality gain and the productivity cost larger in industrial than in academic settings | | — | [8][9][10] | — |
| code_quality-07 | The benefits attributed to TDD come from fine-grained, uniform development cycles rather than from the test-first ordering itself | | — | [11] | — |
| code_quality-08 | Test-first and iterative test-last produce indistinguishable external quality once cycle granularity is held constant | | — | [11][12] | — |
| code_quality-09 | The task being developed determines external quality in TDD experiments more than the development approach does | | — | [12] | — |
| code_quality-10 | Classes containing code smells are more change-prone and more fault-prone than smell-free classes | | — | [13][14] | — |
| code_quality-11 | The impact of code smells is not uniform: smells characterised by long or complex code are the most diffused and the most strongly linked to faults, while other smell types show weak or opposite effects on different quality attributes | | — | [13][15] | — |
| code_quality-12 | Interactions between co-located and coupled code smells degrade maintainability beyond the effect of the individual smells | | — | [16] | — |
| code_quality-13 | Most code smells are introduced when the affected file is first committed, contradicting the common belief that smells accumulate gradually through evolutionary maintenance | | — | [17] | — |
| code_quality-14 | Code smell counts are strongly confounded by system size and are unsuitable for comparing maintainability across systems of differing size; expert judgement was the more accurate system-level assessment | | — | [18] | — |
| code_quality-15 | Refactoring does not uniformly improve quality: individual refactoring scenarios have opposite effects on different internal and external quality attributes | | — | [19][20] | — |
| code_quality-16 | A sustained refactoring period significantly improves maintainability even though single refactorings make little difference and sometimes decrease it | | — | [21] | — |
| code_quality-17 | Refactorings are not uniformly safe: hierarchy-involving refactorings such as pull-up method induce faults frequently, while other kinds rarely do | | — | [22] | — |
| code_quality-18 | Refactored classes are significantly less fault-prone during and after the refactoring period, and less change-prone afterwards, than comparable non-refactored classes | | — | [23] | — |
| code_quality-19 | Developers perceive refactoring as carrying substantial cost and risk, and its measured benefit is multi-dimensional — reduced inter-module dependencies and complexity alongside increased size | | — | [24] | — |
| code_quality-20 | Pair programming has a small positive overall effect on quality, a medium positive effect on duration, and a medium negative effect on effort | | — | [25] | — |
| code_quality-21 | The quality benefit of pair programming concentrates on complex tasks and less experienced developers; on simple tasks it buys speed at the cost of quality | | — | [25][26] | — |
| code_quality-22 | In real industrial development projects pair programming did not consistently deliver the quality or productivity benefits reported in the experimental literature | | — | [27] | — |
| code_quality-23 | Full-word identifier names are comprehended faster and more accurately than single letters or abbreviations, with the gap largest on tasks requiring semantic understanding | | — | [28][29][30] | — |
| code_quality-24 | Identifier naming flaws are statistically associated with static-analysis-detected code quality issues at both class and method granularity | | — | [31] | — |
| code_quality-25 | Identifier casing style affects accuracy and effort for beginners but has little effect on experienced developers | | — | [32] | — |
| code_quality-26 | Comments improve perceived readability but their effect on measured comprehension is inconsistent and varies by snippet; perceived readability is a poor proxy for comprehension | | — | [33][34] | — |
| code_quality-27 | Coupling and size metrics are the strongest structural predictors of class fault-proneness, while most cohesion and inheritance metrics add little once class size is controlled | | — | [35][36][37][38] | — |
| code_quality-28 | There is no universal quality model: the design-measure-to-fault-proneness relationship holds in broad shape across systems but must be calibrated locally | | — | [39] | — |
| code_quality-29 | AI-assisted code generation reduces development time while raising defect density and cyclomatic complexity relative to manual implementation | | — | [40][41] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-08-22 | L1 | 7 | 29 claims, ungraded |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `software code quality practices defect density empirical study`
- `code review practices software quality systematic literature review`
- `test driven development external quality productivity meta-analysis`
- `code smells maintainability change proneness fault proneness empirical study`
- `refactoring effect on software maintainability and defects empirical study`
- `pair programming effect on quality and effort meta-analysis`
- `code readability comprehension identifier naming comments empirical study`

## Open gaps

**Grade first at L2:** `code_quality-06` through `code_quality-09` (TDD) and
`code_quality-20` through `code_quality-22` (pair programming). Both clusters
have meta-analytic anchors with high citation counts ([8], [25]) *and* named
disconfirming industrial work ([12], [27]), which is exactly the shape that
separates a `strong` claim from a `contested` one. They are also the two
practices the banks most plausibly assume are unambiguously good — `clean_coder.ts#1`
is the TDD cycle question.

**Grade second:** `code_quality-10` through `code_quality-14` (code smells) and
`code_quality-15` through `code_quality-19` (refactoring). Sources here are
strong on citation count and venue (Palomba, Khomh, Tufano, Bavota, Kim), and
the claims are mutually qualifying rather than mutually reinforcing — 10 vs 11,
15 vs 16, 17 vs 18 — so L2 must decide each on its own evidence rather than
grading the cluster.

**Weakest sourcing, treat with caution:** `code_quality-29` rests on [40] (a
0-citation 2026 conference paper) and [41] (well-cited but a 21-participant
lines-of-code-added/deleted proxy). It should not be graded above `moderate`
without corroboration, and it may be the wrong area for it — AI-assisted
development is arguably a `devops` or new-area concern.

**What these seven queries did not reach, and should be targeted next:**

- **Design principles as claims.** Nothing was asked about SOLID, DRY/YAGNI,
  Law of Demeter, tell-don't-ask, CQS or connascence as *practices with
  outcomes*. This is the single largest gap, because 12 of the 30 in-scope
  questions are definitions of exactly these. `code_quality-27` is the closest
  thing to evidence and it is about metrics, not principles.
- **Cyclomatic complexity as a maintainability predictor beyond size** —
  `software_craftsperson.ts#8` asserts it matters; nothing here supports or
  contradicts that independent of LOC.
- ~~**Coverage thresholds and mutation testing**~~ — **resolved 2026-08-22:
  these belong to `software_testing`, not here.** `clean_coder.ts#9`,
  `principal_engineer.ts#6` and `principal_engineer.ts#10` rest on claims about
  what coverage does and does not measure; those claims are now
  `software_testing-06` through `software_testing-13` in
  `docs/research/practice/software_testing.md`. This area should not spend
  queries on them, and the L4 pass here must assess those three questions
  against that ledger rather than this one.
- **Legacy-code practice** — seams, characterisation testing, Strangler Fig and
  the Mikado Method (`principal_engineer.ts#1,3,5,8`) are four questions with no
  claim behind them at all.
- **Design patterns** — `software_craftsperson.ts#3,5,7` test Strategy,
  Decorator and Observer. Whether pattern use predicts any quality outcome went
  unasked.

**Question mapping (defer to L4, but the shape is already visible):** all 30
in-scope questions are "What is X?" definitional items. Not one of them keys a
claim in this ledger. The L4 pass will be a near-total rewrite recommendation
rather than a spot-check, and step 6 authoring should expect to displace rather
than supplement.

**Validator note:** `countQuestions` in `validate-ledger.mjs` hard-excludes
`rookie.ts` only. This area's entry tier is `code_reviewer.ts` (mmr 250), which
the validator will happily accept as a question target. Before any L4 or
authoring pass records a `Questions` reference, that exclusion needs
generalising — the same generalisation `software_testing` will need for
`junior_tester.ts`.

## Sources

1. [Code Red: The Business Impact of Code Quality - A Quantitative Study of 39 Proprietary Production Codebases](https://consensus.app/papers/details/5c782fd4c19a59cea50dd50bc502d224/?utm_source=claude_desktop) (Adam Tornhill et al., 2022, 47 citations, IEEE/ACM International Conference on Technical Debt, DOI: 10.1145/3524843.3528091)
2. [An empirical study of the impact of modern code review practices on software quality](https://consensus.app/papers/details/9dea1065648b551c9fc55580884f63e2/?utm_source=claude_desktop) (Shane McIntosh et al., 2015, 362 citations, Empirical Software Engineering, DOI: 10.1007/s10664-015-9381-9)
3. [The impact of code review coverage and code review participation on software quality: a case study of the qt, VTK, and ITK projects](https://consensus.app/papers/details/9df353c159125748a2059e3dd7a7388c/?utm_source=claude_desktop) (Shane McIntosh et al., 2014, 345 citations, DOI: 10.1145/2597073.2597076)
4. [Do code review practices impact design quality? A case study of the Qt, VTK, and ITK projects](https://consensus.app/papers/details/50e4c7390df25709a5770a6b29a43a96/?utm_source=claude_desktop) (Rodrigo Morales et al., 2015, 143 citations, IEEE SANER 2015, DOI: 10.1109/saner.2015.7081827)
5. [Expectations, outcomes, and challenges of modern code review](https://consensus.app/papers/details/6fc7253ce1565f6b928f40b0b98cafe1/?utm_source=claude_desktop) (Alberto Bacchelli et al., 2013, 870 citations, ICSE 2013, DOI: 10.1109/icse.2013.6606617)
6. [Do code reviews lead to fewer code smells?](https://consensus.app/papers/details/1272c90389605ac9b43b467236179a97/?utm_source=claude_desktop) (Erdem Tuna et al., 2024, 7 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2024.112101)
7. [Towards a taxonomy of code review smells](https://consensus.app/papers/details/0e04af9fc639529eab9f917849ad5cfb/?utm_source=claude_desktop) (Emre Dogan et al., 2021, 49 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2021.106737)
8. [The Effects of Test-Driven Development on External Quality and Productivity: A Meta-Analysis](https://consensus.app/papers/details/f0aed334e38b577aa13a8de6d0fc33ae/?utm_source=claude_desktop) (Yahya Rafique et al., 2013, 124 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2012.28)
9. [The effects of test driven development on internal quality, external quality and productivity: A systematic review](https://consensus.app/papers/details/75cbf04a440c52a6ae981b6260306b14/?utm_source=claude_desktop) (Wilson Bissi et al., 2016, 75 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2016.02.004)
10. [Considering rigor and relevance when evaluating test driven development: A systematic review](https://consensus.app/papers/details/30433e3a040754f48f012f1dc87f9bb7/?utm_source=claude_desktop) (Hussan Munir et al., 2014, 109 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2014.01.002)
11. [A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?](https://consensus.app/papers/details/ab77b4486d155c40b4f2cb88bffd5374/?utm_source=claude_desktop) (D. Fucci et al., 2016, 84 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2016.2616877)
12. [A family of experiments on test-driven development](https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop) (Adrián Santos et al., 2020, 30 citations, Empirical Software Engineering, DOI: 10.1007/s10664-020-09895-8)
13. [On the diffuseness and the impact on maintainability of code smells: a large scale empirical investigation](https://consensus.app/papers/details/b97c49bb00f15324a32d61b65fb195e6/?utm_source=claude_desktop) (Fabio Palomba et al., 2017, 343 citations, Empirical Software Engineering, DOI: 10.1007/s10664-017-9535-z)
14. [An Exploratory Study of the Impact of Code Smells on Software Change-proneness](https://consensus.app/papers/details/a11f93389c3e5db498861f5206be1676/?utm_source=claude_desktop) (F. Khomh et al., 2009, 339 citations, WCRE 2009, DOI: 10.1109/wcre.2009.28)
15. [A Systematic Literature Review on Empirical Analysis of the Relationship Between Code Smells and Software Quality Attributes](https://consensus.app/papers/details/f57cfaf80ab6549082e7dfd72c8d4767/?utm_source=claude_desktop) (Amandeep Kaur, 2019, 59 citations, Archives of Computational Methods in Engineering, DOI: 10.1007/s11831-019-09348-6)
16. [Exploring the impact of inter-smell relations on software maintainability: An empirical study](https://consensus.app/papers/details/f02b16619a32570b858a351e75199cff/?utm_source=claude_desktop) (A. Yamashita et al., 2013, 220 citations, ICSE 2013, DOI: 10.1109/icse.2013.6606614)
17. [When and Why Your Code Starts to Smell Bad (and Whether the Smells Go Away)](https://consensus.app/papers/details/ce1ec644d1d954b19ad6fe105483c2b7/?utm_source=claude_desktop) (Michele Tufano et al., 2017, 477 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2017.2653105)
18. [Code smells as system-level indicators of maintainability: An empirical study](https://consensus.app/papers/details/58ad0b8b4b1f5d51add1f85feac20ce7/?utm_source=claude_desktop) (A. Yamashita et al., 2013, 106 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2013.05.007)
19. [Empirical Evaluation of the Impact of Object-Oriented Code Refactoring on Quality Attributes: A Systematic Literature Review](https://consensus.app/papers/details/1f5dfb2166375415b9fb8263dac30d80/?utm_source=claude_desktop) (Jehad Al Dallal et al., 2017, 98 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2017.2658573)
20. [Empirical investigation of refactoring effect on software quality](https://consensus.app/papers/details/49f0facf46f35d9cb66030cde48c4617/?utm_source=claude_desktop) (M. Alshayeb, 2009, 162 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2009.04.002)
21. [Empirical study on refactoring large-scale industrial systems and its effects on maintainability](https://consensus.app/papers/details/92a404a7008a516b94d124498e86c0ab/?utm_source=claude_desktop) (Gábor Szoke et al., 2017, 43 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2016.08.071)
22. [When Does a Refactoring Induce Bugs? An Empirical Study](https://consensus.app/papers/details/aefa98066d475eacaec73d5524ec042f/?utm_source=claude_desktop) (G. Bavota et al., 2012, 186 citations, SCAM 2012, DOI: 10.1109/scam.2012.20)
23. [The effect of refactoring on change and fault-proneness in commercial C# software](https://consensus.app/papers/details/739e869c53ac573b84841cd770842999/?utm_source=claude_desktop) (Matt Gatrell et al., 2015, 39 citations, Sci. Comput. Program., DOI: 10.1016/j.scico.2014.12.002)
24. [An Empirical Study of Refactoring Challenges and Benefits at Microsoft](https://consensus.app/papers/details/f130b13f890c5ce7a51f195a1e1887d2/?utm_source=claude_desktop) (Miryung Kim et al., 2014, 227 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2014.2318734)
25. [The effectiveness of pair programming: A meta-analysis](https://consensus.app/papers/details/1b2f19124125581a961cd1977bf0bf58/?utm_source=claude_desktop) (J. Hannay et al., 2009, 284 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2009.02.001)
26. [Evaluating Pair Programming with Respect to System Complexity and Programmer Expertise](https://consensus.app/papers/details/f292d9fe596a5724a9ff2a18a3c71e9f/?utm_source=claude_desktop) (E. Arisholm et al., 2007, 298 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2007.17)
27. [A multiple case study on the impact of pair programming on product quality](https://consensus.app/papers/details/89f0e08aea925dfb861bee9d6269ea8c/?utm_source=claude_desktop) (H. Hulkko et al., 2005, 169 citations, ICSE 2005, DOI: 10.1145/1062455.1062545)
28. [Shorter identifier names take longer to comprehend](https://consensus.app/papers/details/416dc7be214358509fe68b044739aa09/?utm_source=claude_desktop) (Johannes C. Hofmeister et al., 2017, 138 citations, Empirical Software Engineering, DOI: 10.1007/s10664-018-9621-x)
29. [Descriptive Compound Identifier Names Improve Source Code Comprehension](https://consensus.app/papers/details/129014cd7a285020a92a9cefd846bb41/?utm_source=claude_desktop) (Andrea Schankin et al., 2018, 79 citations, ICPC 2018, DOI: 10.1145/3196321.3196332)
30. [Effective identifier names for comprehension and memory](https://consensus.app/papers/details/858e3e0adeac57c2a339aeb562f5a3fe/?utm_source=claude_desktop) (Dawn J Lawrie et al., 2007, 133 citations, Innovations in Systems and Software Engineering, DOI: 10.1007/s11334-007-0031-2)
31. [Relating Identifier Naming Flaws and Code Quality: An Empirical Study](https://consensus.app/papers/details/d97e9c5c7179566cba1e8b89a1d68a50/?utm_source=claude_desktop) (Simon Butler et al., 2009, 107 citations, WCRE 2009, DOI: 10.1109/wcre.2009.50)
32. [The impact of identifier style on effort and comprehension](https://consensus.app/papers/details/bc1de475661950889dce2516487e97a5/?utm_source=claude_desktop) (D. Binkley et al., 2013, 167 citations, Empirical Software Engineering, DOI: 10.1007/s10664-012-9201-4)
33. [The Role of Method Chains and Comments in Software Readability and Comprehension—An Experiment](https://consensus.app/papers/details/eb2cebffb6d254ab80cbabc154c8386b/?utm_source=claude_desktop) (J. Börstler et al., 2016, 59 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2016.2527791)
34. [On the Investigation of Empirical Contradictions - Aggregated Results of Local Studies on Readability and Comprehensibility of Source Code](https://consensus.app/papers/details/b61e5d596bc35538b608043f19d491de/?utm_source=claude_desktop) (T. V. Ribeiro et al., 2023, 8 citations, Empirical Software Engineering, DOI: 10.1007/s10664-023-10360-5)
35. [A Validation of Object-Oriented Design Metrics as Quality Indicators](https://consensus.app/papers/details/361ab63e9f255f1c86421ea6335a7cbd/?utm_source=claude_desktop) (V. Basili et al., 1995, 1948 citations, IEEE Trans. Software Eng., DOI: 10.1109/32.544352)
36. [A comprehensive empirical validation of design measures for object-oriented systems](https://consensus.app/papers/details/8cfdd722eb765898901e883de23b0e7d/?utm_source=claude_desktop) (L. Briand et al., 1998, 144 citations, Fifth International Software Metrics Symposium, DOI: 10.1109/metric.1998.731251)
37. [A Validation of Object-oriented Metrics](https://consensus.app/papers/details/59514cc14cde5ac09af803e779098516/?utm_source=claude_desktop) (K. Emam et al., 1999, 73 citations)
38. [A Systematic Review of the Empirical Validation of Object-Oriented Metrics towards Fault-proneness Prediction](https://consensus.app/papers/details/4d0b98cc08335a5fb70b42079c660c46/?utm_source=claude_desktop) (Bassey Isong et al., 2013, 25 citations, Int. J. Softw. Eng. Knowl. Eng., DOI: 10.1142/s0218194013500484)
39. [Replicated Case Studies for Investigating Quality Factors in Object-Oriented Designs](https://consensus.app/papers/details/cfe782ff77315986af5f80bb817e78dc/?utm_source=claude_desktop) (L. Briand et al., 2001, 195 citations, Empirical Software Engineering, DOI: 10.1023/a:1009815306478)
40. [Vibe Coding and its Quality Implication: An Empirical Study of AI-Native Development Practices on Software Reliability](https://consensus.app/papers/details/cdd6e65038555f2cb99f0ed56191ebb8/?utm_source=claude_desktop) (Somasundaraprabhu Suryanarayanan, 2026, 0 citations, ICICI 2026, DOI: 10.1109/icici68773.2026.11581171)
41. [Is GitHub Copilot a Substitute for Human Pair-programming? An Empirical Study](https://consensus.app/papers/details/3902cb4af62d57c2b4293606f7628304/?utm_source=claude_desktop) (Saki Imai, 2022, 208 citations, ICSE-Companion 2022, DOI: 10.1145/3510454.3522684)
