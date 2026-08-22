# Software Testing — Practice Evidence

- **Area:** `software_testing`
- **Banks:** `domain/src/software_testing_questions/{mid_tester,senior_tester,staff_tester}.ts`
- **Maturity:** L1
- **Passes:** 1
- **Last researched:** 2026-08-22

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| software_testing-01 | No single defect-detection technique dominates: code reading, functional testing and structural testing find broadly similar numbers of faults, and their relative effectiveness depends on the program and the fault type | | — | [1][2][4] | — |
| software_testing-02 | Defect-detection techniques are consistently far more effective in combination than any one of them used alone | | — | [2] | — |
| software_testing-03 | Inspection is the better instrument for requirements and design defects while testing is the better instrument for code defects | | — | [3] | — |
| software_testing-04 | Exploratory testing detects defects at least as efficiently as pre-designed test-case-based testing, and produces significantly fewer false defect reports | | — | [5] | — |
| software_testing-05 | Developers' perceptions of which testing technique is most effective do not match measured effectiveness, and the mismatch is costly in quality terms | | — | [6] | — |
| software_testing-06 | Code coverage is at best low-to-moderately correlated with test suite fault-detection effectiveness once test suite size is controlled, and stronger coverage criteria do not improve the relationship | | — | [7] | — |
| software_testing-07 | Coverage remains useful for identifying under-tested parts of a program but is not a valid quality target or stopping rule | | — | [7][9] | — |
| software_testing-08 | Mutation score predicts real fault-detection capability better than any code coverage metric, with statement coverage the weakest of the metrics compared | | — | [10][11] | — |
| software_testing-09 | Reported coverage-effectiveness correlations are inflated by test-suite-size confounding and by the use of randomly constructed pseudo test suites rather than real ones | | — | [11][12] | — |
| software_testing-10 | Mutation testing deployed at scale changes developer behaviour — developers write more tests and leave fewer surviving mutants — and surviving mutants are coupled with real high-priority faults | | — | [13] | — |
| software_testing-11 | Mutation score is not a stable measure: the same test suite and program yield very different mutation scores depending on which mutation operators are used | | — | [14] | — |
| software_testing-12 | High code coverage does not imply a high mutation score; suites reaching roughly 80% coverage commonly sit near 35% mutation score, and suites at 100% coverage can score as low as 4% | | — | [15][16] | — |
| software_testing-13 | Studies using real bugs in large systems have found statistically significant coverage-to-bug-detection correlations, contradicting the mutation-based studies — whether coverage predicts effectiveness is disputed rather than settled | | — | [8] | — |
| software_testing-14 | Test flakiness is pervasive across ecosystems and is dominated by a small number of root causes — async wait and concurrency, test order dependency, and test infrastructure | | — | [17][18][19][21] | — |
| software_testing-15 | The dominant causes of flakiness differ by language: order dependency dominates in Python while concurrency and async wait dominate in Java and JavaScript | | — | [19][21] | — |
| software_testing-16 | Most flaky tests are flaky from the moment they are added, so running detectors on newly added and directly modified tests catches around 85% of them | | — | [20] | — |
| software_testing-17 | Flaky tests erode developer trust in the test suite, and developers who encounter them more often become more likely to ignore genuine test failures | | — | [18][23] | — |
| software_testing-18 | Blanket retrying and quarantining are the common industrial response to flakiness, but the effective mitigations reported are root-cause categorisation, stable infrastructure, and explicit team guidelines | | — | [22][23] | — |
| software_testing-19 | Average test execution time is the test characteristic most strongly correlated with flakiness rate, and splitting long-running tests is an effective mitigation; infrastructure load was not correlated | | — | [24] | — |
| software_testing-20 | Flaky failures cluster rather than occurring independently — roughly 75% of flaky tests belong to a group sharing a root cause — so fixing causes is cheaper than fixing tests individually | | — | [25] | — |
| software_testing-21 | Test smells are highly prevalent — around 86% of JUnit test classes carry at least one — and their presence substantially degrades comprehension of both test and production code | | — | [26][27] | — |
| software_testing-22 | Test code containing smells is more change- and defect-prone, and the production code exercised by smelly tests is itself more defect-prone | | — | [28] | — |
| software_testing-23 | Test smells are usually introduced when the test code is first committed and survive a long time; most removals are a by-product of other maintenance rather than deliberate refactoring | | — | [29][31] | — |
| software_testing-24 | Most individual test smell types have only a minimal effect on post-release defects, and current smell-detection rules are widely judged too strict and poorly matched to real maintainability concerns | | — | [30][31] | — |
| software_testing-25 | Regression test selection and prioritisation meaningfully reduce CI feedback time, with reported savings around 84% of test execution time while still triggering roughly 90% of failures | | — | [32][34] | — |
| software_testing-26 | History-based prioritisation using failure history alone is effective in CI and frequently matches or beats complex machine-learned models | | — | [34][35] | — |
| software_testing-27 | Coverage-based prioritisation performs poorly relative to failure-history heuristics under the resource constraints of industrial CI | | — | [34] | — |
| software_testing-28 | Splitting testing into a pre-submit phase using test selection and a post-submit phase using prioritisation is more cost-effective than either alone, and can be done without coverage information | | — | [33] | — |
| software_testing-29 | Parallelising test execution and prioritising tests are orthogonal optimisations that combine, with cost-aware prioritisation outperforming other techniques under parallel execution | | — | [36] | — |
| software_testing-30 | The perceived cost of unit testing is exaggerated relative to its defect-detection benefit in safety-related industrial projects | | — | [37] | — |
| software_testing-31 | In at least one industrial context the monetary cost of writing unit tests exceeded the savings from the defects they prevented | | — | [38] | — |
| software_testing-32 | Integration strategy affects defect detection — top-down integration corrected the most defects — while results favoured neither the presence nor the absence of spot unit testing | | — | [39] | — |
| software_testing-33 | Developers mock selectively and by architectural role: dependencies that make testing difficult (infrastructure, external services) are mocked, while classes encapsulating domain concepts are deliberately not | | — | [40][41] | — |
| software_testing-34 | Mocking increases coupling between test and production code; mocks introduced with a test persist for its whole lifetime and force test changes whenever production code changes | | — | [40] | — |
| software_testing-35 | Mocking frameworks are used in roughly a quarter of open-source projects that have tests and two-thirds of Apache Java projects, but only a subset of any class's dependencies is ever mocked | | — | [42][43] | — |
| software_testing-36 | Test doubles can themselves introduce test smells and outright mistakes into test code | | — | [44] | — |
| software_testing-37 | Consumer-driven contract testing establishes syntactic compatibility between independently deployed services and complements rather than replaces the other test levels | | — | [45][46] | — |
| software_testing-38 | End-to-end regression test selection does not transfer to microservice systems, because the per-test execution traces those techniques depend on are confined to a single process | | — | [48] | — |
| software_testing-39 | Practitioners report unit and end-to-end testing as the most-used microservice testing strategies while also reporting that no dedicated solutions exist for the design, monitoring and testing complexity microservices introduce | | — | [47][49] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-08-22 | L1 | 8 | 39 claims, ungraded |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `software testing practices effectiveness defect detection empirical study`
- `code coverage correlation test suite effectiveness mutation score empirical`
- `flaky tests prevalence causes impact empirical study`
- `test smells impact on maintenance and defect proneness empirical study`
- `regression test selection prioritization continuous integration industrial evaluation`
- `unit integration system test level effectiveness cost comparison empirical`
- `mocking test doubles practice empirical study developers when to mock`
- `microservices testing end-to-end contract testing challenges empirical study`

## Open gaps

**Scope decision recorded (2026-08-22):** coverage thresholds and mutation testing
belong to this area, not to `code_quality`. Claims `software_testing-06` through
`software_testing-13` are the home for them. `clean_coder.ts#9`,
`principal_engineer.ts#6` and `principal_engineer.ts#10` in the `code_quality`
bank rest on those claims and should be assessed against this ledger when either
area reaches L4.

**Grade first at L2:** `software_testing-06` through `software_testing-13` —
the coverage/mutation cluster. It is the best-evidenced cluster in the ledger
(Inozemtseva at 508 citations, Gopinath at 197, Petrović at 72) and it is the
one the bank leans on hardest: `senior_tester.ts#3` keys mutation testing
against a 95%-coverage scenario and `junior_tester.ts#4` (out of scope, but
indicative) keys the coverage fallacy directly. It is also the cluster where the
evidence is genuinely split — `software_testing-13` contradicts
`software_testing-06`, and L2 must decide whether the honest grade for the
headline claim is `strong` or `contested`.

**Grade second:** `software_testing-14` through `software_testing-20`
(flakiness). Sources are numerous, recent and consistent, and four in-scope
questions turn on flakiness (`mid_tester.ts#5`, `senior_tester.ts#8`,
`staff_tester.ts#2`, `staff_tester.ts#8`). `software_testing-18` is the one most
likely to expose folklore: blanket retries are the widespread practice and
`staff_tester.ts#2` appears to key against them.

**Weakest sourcing, treat with caution:** `software_testing-12` rests on [15]
(2 citations, 2026) and [16], both of which report the coverage/mutation gap as
context for proposing a tool rather than as their own primary finding. The
claim needs a first-hand source before it can be graded above `moderate`.
`software_testing-31` rests on a single small case study [38] and is a
counterweight to `software_testing-30`, not an independent result — L2 should
probably grade the pair together or retire one.

**What these eight queries did not reach, and should be targeted next:**

- **The test pyramid as a claim.** `senior_tester.ts#2` keys the ice-cream-cone
  anti-pattern and `senior_tester.ts#9` keys the E2E cost trade-off, but no
  query returned evidence for or against the pyramid's prescribed ratios. The
  sixth query aimed at this and came back with integration-order and stubbing-cost
  work instead. This is the largest gap and needs a differently-phrased query.
- **Test isolation and shared fixtures** — `senior_tester.ts#7`,
  `senior_tester.ts#8` and `mid_tester.ts#7` all turn on order dependency and
  shared state. `software_testing-14` touches it only as a flakiness cause.
- **Property-based testing** (`senior_tester.ts#4`) and **boundary-value
  analysis** (`mid_tester.ts#10`) — the 1987 and 1997 comparison studies used
  equivalence partitioning and boundary values as a treatment, but nothing
  returned addresses property-based testing at all.
- **Snapshot/approval testing** (`mid_tester.ts#8`) — no claim.
- **Performance and load testing** (`senior_tester.ts#10`) — no claim; the
  microservices queries returned performance testing only as a named challenge.
- **Canary releases and testing in production** (`staff_tester.ts#3`,
  `staff_tester.ts#9`) — likely belongs to `devops` rather than here; the
  boundary needs deciding before either area spends queries on it.
- **Test selection under feature-flag combinations** (`staff_tester.ts#6`) — no
  claim; combinatorial testing appeared in the first query's results but was not
  pursued.

**Question mapping (defer to L4):** unlike `code_quality`, this bank is already
scenario-based rather than definitional, and several questions plausibly key
claims that are in this ledger. The L4 pass here should be a genuine
spot-check rather than a rewrite recommendation.

**Validator note:** `countQuestions` in `validate-ledger.mjs` hard-excludes
`rookie.ts` only, exactly as its own comment predicts would become a problem
when `software_testing` started. This area's entry tier is `junior_tester.ts`
and the validator will currently accept it as a question target. That exclusion
must be generalised before any L4 or authoring pass records a `Questions` row —
the same fix `code_quality` needs for `code_reviewer.ts`.

## Sources

1. [Comparing the Effectiveness of Software Testing Strategies](https://consensus.app/papers/details/1f823d200c275fbb9537af3e97ff7fed/?utm_source=claude_desktop) (V. Basili et al., 1987, 580 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.1987.232881)
2. [Comparing and combining software defect detection techniques: a replicated empirical study](https://consensus.app/papers/details/e931567b2dda55df8c77d189ab4e38d8/?utm_source=claude_desktop) (M. Wood et al., 1997, 122 citations, DOI: 10.1145/267895.267915)
3. [What do we know about defect detection methods? [software testing]](https://consensus.app/papers/details/b3575777b64256e48a99a7db48896dda/?utm_source=claude_desktop) (P. Runeson et al., 2006, 72 citations, IEEE Softw., DOI: 10.1109/ms.2006.89)
4. [A replicated empirical study to evaluate software testing methods](https://consensus.app/papers/details/8df4831581be5ca1b9f5bf5e8b52a5a8/?utm_source=claude_desktop) (Sheikh Umar Farooq et al., 2017, 10 citations, Journal of Software: Evolution and Process, DOI: 10.1002/smr.1883)
5. [Defect Detection Efficiency: Test Case Based vs. Exploratory Testing](https://consensus.app/papers/details/3491c3e7d3b5512cba40221f9a9d838e/?utm_source=claude_desktop) (Juha Itkonen et al., 2007, 100 citations, ESEM 2007, DOI: 10.1109/esem.2007.56)
6. [On (Mis)perceptions of testing effectiveness: an empirical study](https://consensus.app/papers/details/2471233ffcaa5ef780127ef27133fd83/?utm_source=claude_desktop) (S. Vegas et al., 2020, 4 citations, Empirical Software Engineering, DOI: 10.1007/s10664-020-09805-y)
7. [Coverage is not strongly correlated with test suite effectiveness](https://consensus.app/papers/details/df376df48f1851f489715142d8610d1b/?utm_source=claude_desktop) (L. Inozemtseva et al., 2014, 508 citations, ICSE 2014, DOI: 10.1145/2568225.2568271)
8. [Code coverage and test suite effectiveness: Empirical study with real bugs in large systems](https://consensus.app/papers/details/57933170b0a95fb291ea35275fc9d11e/?utm_source=claude_desktop) (Pavneet Singh Kochhar et al., 2015, 108 citations, IEEE SANER 2015, DOI: 10.1109/saner.2015.7081877)
9. [Code coverage for suite evaluation by developers](https://consensus.app/papers/details/172ecd94961657678e4d9691b11ff821/?utm_source=claude_desktop) (Rahul Gopinath et al., 2014, 197 citations, ICSE 2014, DOI: 10.1145/2568225.2568278)
10. [Assessing Effectiveness of Test Suites: What Do We Know and What Should We Do?](https://consensus.app/papers/details/f82aa85d22b15a7f8e89c6efbeec17c8/?utm_source=claude_desktop) (Peng Zhang et al., 2023, 5 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3635713)
11. [Understanding the Potentially Confounding Effect of Test Suite Size in Test Effectiveness Evaluation](https://consensus.app/papers/details/1b507b9a4f9d58ccb2e5cc3a1476b67b/?utm_source=claude_desktop) (Zeyu Lu et al., 2025, 0 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3748504)
12. [Do Pseudo Test Suites Lead to Inflated Correlation in Measuring Test Effectiveness?](https://consensus.app/papers/details/c6dc539add735efd8451fb9e908138cf/?utm_source=claude_desktop) (Jie M. Zhang et al., 2019, 9 citations, ICST 2019, DOI: 10.1109/icst.2019.00033)
13. [Does Mutation Testing Improve Testing Practices?](https://consensus.app/papers/details/cb90a0681f0959c5b0c8de38e6c5f3c8/?utm_source=claude_desktop) (Goran R. Petrović et al., 2021, 72 citations, ICSE 2021, DOI: 10.1109/icse43902.2021.00087)
14. [Mutation Coverage is Not Strongly Correlated with Mutation Coverage](https://consensus.app/papers/details/9c35d1b1fbb45f40b89de27fa83271b7/?utm_source=claude_desktop) (Samia Alblwi et al., 2024, 5 citations, IEEE/ACM AST 2024, DOI: 10.1145/3644032.3644442)
15. [Beyond Coverage: Automatic Test Suite Augmentation for Enhanced Effectiveness using Large Language Models](https://consensus.app/papers/details/d7e0e78332165c81ab894f666de58c18/?utm_source=claude_desktop) (Zeyu Lu et al., 2026, 2 citations, Proceedings of the ACM on Programming Languages, DOI: 10.1145/3798251)
16. [Mutation-Guided Unit Test Generation With a Large Language Model](https://consensus.app/papers/details/1294c8851429553fa813ae4994584a5f/?utm_source=claude_desktop) (Guancheng Wang et al., 2025, 10 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2026.3682975)
17. [An empirical analysis of flaky tests](https://consensus.app/papers/details/2a95d4714d415879a9847a2c427a8d9a/?utm_source=claude_desktop) (Q. Luo et al., 2014, 501 citations, FSE 2014, DOI: 10.1145/2635868.2635920)
18. [A Survey of Flaky Tests](https://consensus.app/papers/details/3f5d5d111ba15665b4967ca396d0febd/?utm_source=claude_desktop) (Owain Parry et al., 2022, 163 citations, ACM Trans. Softw. Eng. Methodol., DOI: 10.1145/3476105)
19. [An Empirical Study of Flaky Tests in Python](https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop) (Martin Gruber et al., 2021, 79 citations, ICST 2021, DOI: 10.1109/icst49551.2021.00026)
20. [A large-scale longitudinal study of flaky tests](https://consensus.app/papers/details/5cd5e4a501c3583a982affe1f59210e1/?utm_source=claude_desktop) (Wing Lam et al., 2020, 67 citations, Proceedings of the ACM on Programming Languages, DOI: 10.1145/3428270)
21. [Test Flakiness Across Programming Languages](https://consensus.app/papers/details/27e95cbeb3ec5118b63d3911e1124766/?utm_source=claude_desktop) (Keila Costa et al., 2023, 17 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2022.3208864)
22. [A Qualitative Study on the Sources, Impacts, and Mitigation Strategies of Flaky Tests](https://consensus.app/papers/details/5374864c0b5c5675a8e51a480ced77f3/?utm_source=claude_desktop) (Sarra Habchi et al., 2021, 39 citations, ICST 2022, DOI: 10.1109/icst53961.2022.00034)
23. [Surveying the Developer Experience of Flaky Tests](https://consensus.app/papers/details/853fece02ac05ed3a5f25b53b805e1ca/?utm_source=claude_desktop) (Michael C Hilton, 2022, 32 citations, ICSE-SEIP 2022, DOI: 10.1145/3510457.3513037)
24. [Do Test and Environmental Complexity Increase Flakiness? An Empirical Study of SAP HANA](https://consensus.app/papers/details/4cb650001bf05f148b6f9eccc3377cb1/?utm_source=claude_desktop) (Alexander Berndt et al., 2024, 6 citations, ESEM 2024, DOI: 10.1145/3674805.3695407)
25. [Systemic Flakiness: An Empirical Analysis of Co-Occurring Flaky Test Failures](https://consensus.app/papers/details/b87a9c9412ad5719a987f0132e8eed13/?utm_source=claude_desktop) (Owain Parry et al., 2025, 5 citations, EASE 2025, DOI: 10.1145/3756681.3756945)
26. [Are test smells really harmful? An empirical study](https://consensus.app/papers/details/5d9e069a13375a28b7af1eaa739b6607/?utm_source=claude_desktop) (G. Bavota et al., 2015, 199 citations, Empirical Software Engineering, DOI: 10.1007/s10664-014-9313-0)
27. [An empirical analysis of the distribution of unit test smells and their impact on software maintenance](https://consensus.app/papers/details/a39b6d6e35d25a19ab2c4ad8c1412c06/?utm_source=claude_desktop) (G. Bavota et al., 2012, 178 citations, ICSM 2012, DOI: 10.1109/icsm.2012.6405253)
28. [On the Relation of Test Smells to Software Code Quality](https://consensus.app/papers/details/3fa4b4d805b95d3c8d58239e50b439a8/?utm_source=claude_desktop) (D. Spadini et al., 2018, 180 citations, ICSME 2018, DOI: 10.1109/icsme.2018.00010)
29. [An empirical investigation into the nature of test smells](https://consensus.app/papers/details/85d4bdd891765aa6a8039bb862afabb5/?utm_source=claude_desktop) (Michele Tufano et al., 2016, 169 citations, ASE 2016, DOI: 10.1145/2970276.2970340)
30. [Test smells 20 years later: detectability, validity, and reliability](https://consensus.app/papers/details/d35bc8a91d2258cc99c0adae558f9e65/?utm_source=claude_desktop) (Annibale Panichella et al., 2022, 43 citations, Empirical Software Engineering, DOI: 10.1007/s10664-022-10207-5)
31. [The secret life of test smells - an empirical study on test smell evolution and maintenance](https://consensus.app/papers/details/8678a777a8415f6ab8b734aac2a6f2fa/?utm_source=claude_desktop) (Dong Jae Kim et al., 2021, 43 citations, Empirical Software Engineering, DOI: 10.1007/s10664-021-09969-1)
32. [Regression testing minimization, selection and prioritization: a survey](https://consensus.app/papers/details/63602ac645d956da8f7c20695c2d957f/?utm_source=claude_desktop) (S. Yoo et al., 2012, 1634 citations, Software Testing, DOI: 10.1002/stvr.430)
33. [Techniques for improving regression testing in continuous integration development environments](https://consensus.app/papers/details/20d38f2945345ac1afaf41b96713720b/?utm_source=claude_desktop) (Sebastian G. Elbaum et al., 2014, 358 citations, FSE 2014, DOI: 10.1145/2635868.2635910)
34. [Empirically evaluating readily available information for regression test optimization in continuous integration](https://consensus.app/papers/details/faaf70458fee58adb60a92387c18fd02/?utm_source=claude_desktop) (Daniel Elsner et al., 2021, 54 citations, ISSTA 2021, DOI: 10.1145/3460319.3464834)
35. [Test Prioritization in Continuous Integration Environments](https://consensus.app/papers/details/a4ffb770f51657fb8b51456006bd15fa/?utm_source=claude_desktop) (Alireza Haghighatkhah et al., 2018, 61 citations, DOI: 10.1016/j.jss.2018.08.061)
36. [Parallel Test Prioritization](https://consensus.app/papers/details/f54731c50c345430bd1ca2be92a85f14/?utm_source=claude_desktop) (Jianyi Zhou et al., 2022, 14 citations, ACM Trans. Softw. Eng. Methodol., DOI: 10.1145/3471906)
37. [The Economics of Unit Testing](https://consensus.app/papers/details/ad30875539dd51c583dfed8c733d8989/?utm_source=claude_desktop) (M. Ellims et al., 2006, 63 citations, Empirical Software Engineering, DOI: 10.1007/s10664-006-5964-9)
38. [Cost Effectiveness of Unit Testing: A Case Study in a Financial Institution](https://consensus.app/papers/details/6e5d6e1add6f59468872241cfc9e3706/?utm_source=claude_desktop) (Diego B. Delgado et al., 2013, 5 citations, ESEM 2013, DOI: 10.1109/esem.2013.50)
39. [An Empirical Study of Testing and Integration Strategies Using Artificial Software Systems](https://consensus.app/papers/details/e4be36b130035b67a206d7e9f3a7d02c/?utm_source=claude_desktop) (Jeffery A. Solheim et al., 1993, 40 citations, IEEE Trans. Software Eng., DOI: 10.1109/32.245736)
40. [Mock objects for testing java systems](https://consensus.app/papers/details/9d5bd6153a6b5f23bafac4b9042f5e03/?utm_source=claude_desktop) (D. Spadini et al., 2018, 52 citations, Empirical Software Engineering, DOI: 10.1007/s10664-018-9663-0)
41. [To Mock or Not to Mock? An Empirical Study on Mocking Practices](https://consensus.app/papers/details/8dc0aceea0b755c8ad560a3c7cc02cad/?utm_source=claude_desktop) (D. Spadini et al., 2017, 30 citations, MSR 2017, DOI: 10.1109/msr.2017.61)
42. [An Empirical Study on the Usage of Mocking Frameworks in Software Testing](https://consensus.app/papers/details/6bf594df9f5e5094ba4556c4659fae0a/?utm_source=claude_desktop) (Shaikh Mostafa et al., 2014, 59 citations, QSIC 2014, DOI: 10.1109/qsic.2014.19)
43. [An empirical study on the usage of mocking frameworks in Apache software foundation](https://consensus.app/papers/details/f2d2cc281bfe59b2b86077036ea228df/?utm_source=claude_desktop) (Lu Xiao et al., 2024, 8 citations, Empirical Software Engineering, DOI: 10.1007/s10664-023-10410-y)
44. [Use of Test Doubles in Android Testing: An In-Depth Investigation](https://consensus.app/papers/details/fa9b3062f1ff5070a69c709d2d062390/?utm_source=claude_desktop) (M. Fazzini et al., 2022, 26 citations, ICSE 2022, DOI: 10.1145/3510003.3510175)
45. [An Empirical Analysis of Microservices Systems Using Consumer-Driven Contract Testing](https://consensus.app/papers/details/bc2c3fda4b5654da8685565c4a270c38/?utm_source=claude_desktop) (Hamdy Michael Ayas et al., 2022, 6 citations, SEAA 2022, DOI: 10.1109/seaa56994.2022.00022)
46. [Ensuring Syntactic Interoperability Using Consumer-Driven Contract Testing](https://consensus.app/papers/details/dc373f1e3277552188deb9c4ee1b1043/?utm_source=claude_desktop) (Georg-Daniel Schwarz et al., 2025, 3 citations, Software Testing, DOI: 10.1002/stvr.70006)
47. [Design, Monitoring, and Testing of Microservices Systems: The Practitioners' Perspective](https://consensus.app/papers/details/0629ed5fb2f75284a49e11a08b052928/?utm_source=claude_desktop) (M. Waseem et al., 2021, 155 citations, DOI: 10.1016/j.jss.2021.111061)
48. [Challenges in Regression Test Selection for End-to-End Testing of Microservice-based Software Systems](https://consensus.app/papers/details/72fdf147ee6e587ca91db90cb6036dc9/?utm_source=claude_desktop) (Daniel Elsner et al., 2022, 9 citations, IEEE/ACM AST 2022, DOI: 10.1145/3524481.3527217)
49. [Unveiling the microservices testing methods, challenges, solutions, and solutions gaps: A systematic mapping study](https://consensus.app/papers/details/3484dadcc0765d1f9d178ff3a2ff5cc2/?utm_source=claude_desktop) (Mingxuan Hui et al., 2024, 13 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2024.112232)
