# Software Testing — Practice Evidence

- **Area:** `software_testing`
- **Banks:** `domain/src/software-testing-questions/{junior-tester,mid-tester,senior-tester,staff-tester}.ts`
- **Maturity:** L4
- **Passes:** 8
- **Last researched:** 2026-09-07

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| software_testing-01 | No single defect-detection technique dominates: code reading, functional testing and structural testing find broadly similar numbers of faults, and their relative effectiveness depends on the program and the fault type | strong | Unit-sized programs with seeded faults; the professional/student split decides — code reading led only among professionals | [1][2][4][85][86][87][88] | `mid-tester.ts#10:d`, `staff-tester.ts#61:key`, `junior-tester.ts#100:key` |
| software_testing-02 | Defect-detection techniques are consistently far more effective in combination than any one of them used alone | moderate | Small C programs and student subjects, across the same replicated experiment family | [2][3][86] | `junior-tester.ts#24:key`, `mid-tester.ts#62:key`, `senior-tester.ts#62:key`, `staff-tester.ts#98:key` |
| software_testing-03 | Inspection is the better instrument for requirements and design defects while testing is the better instrument for code defects | moderate | A practitioner-facing review of prior work, not a controlled comparison of the two on the same artefacts | [3] | `junior-tester.ts#25:key`, `junior-tester.ts#61:key` |
| software_testing-04 | Exploratory testing detects defects at least as efficiently as pre-designed test-case-based testing, and produces significantly fewer false defect reports | moderate | One controlled experiment measured per session; says nothing about regression protection over a release | [5] | `senior-tester.ts#4:key`, `mid-tester.ts#98:key`, `senior-tester.ts#100:key` |
| software_testing-05 | Developers' perceptions of which testing technique is most effective do not match measured effectiveness, and the mismatch is costly in quality terms | moderate | Perceptions measured in subjects with no prior experience of the techniques; the field evidence is Java and C# IDE users | [6][73] | `senior-tester.ts#30:key`, `senior-tester.ts#79:key`, `mid-tester.ts#99:key`, `staff-tester.ts#99:key` |
| software_testing-06 | Code coverage is at best low-to-moderately correlated with test suite fault-detection effectiveness once test suite size is controlled, and stronger coverage criteria do not improve the relationship | contested | Both directions hold within their own designs and the disagreement is methodological, so neither direction is keyable | [7][8][50][51][52] | — |
| software_testing-07 | Coverage remains useful for identifying under-tested parts of a program but is not a valid quality target or stopping rule | strong | Holds for structural criteria; the claim is about coverage as a target, and says nothing about which parts deserve covering | [7][9][53][56] | `junior-tester.ts#17:key`, `mid-tester.ts#25:key`, `mid-tester.ts#57:key`, `staff-tester.ts#54:key`, `staff-tester.ts#75:key` |
| software_testing-08 | Mutation score predicts real fault-detection capability better than any code coverage metric, with statement coverage the weakest of the metrics compared | moderate | The outcome variable decides: mutation score wins at predicting real-defect detection, statement coverage wins at predicting mutation kills | [10][11][51] | `senior-tester.ts#3:key`, `mid-tester.ts#24:key`, `staff-tester.ts#23:key`, `junior-tester.ts#56:key`, `mid-tester.ts#55:key`, `junior-tester.ts#74:key` |
| software_testing-09 | Reported coverage-effectiveness correlations are inflated by test-suite-size confounding and by the use of randomly constructed pseudo test suites rather than real ones | contested | Rests on size-control designs that Chen argues are themselves invalid, so the inflation is asserted by a disputed method | [11][12][51][54] | — |
| software_testing-10 | Mutation testing deployed at scale changes developer behaviour — developers write more tests and leave fewer surviving mutants — and surviving mutants are coupled with real high-priority faults | moderate | One organisation with a purpose-built mutation service and mutant filtering; no comparison against not deploying it | [13] | `mid-tester.ts#21:key`, `staff-tester.ts#20:key`, `junior-tester.ts#94:key`, `staff-tester.ts#94:key` |
| software_testing-11 | Mutation score is not a stable measure: the same test suite and program yield very different mutation scores depending on which mutation operators are used | moderate | Operator sets are researcher-chosen; for control and data-flow criteria mutants still predict real-fault detection | [14][89] | `mid-tester.ts#22:key`, `senior-tester.ts#26:key`, `mid-tester.ts#72:key`, `staff-tester.ts#73:key`, `mid-tester.ts#94:key` |
| software_testing-12 | High code coverage does not imply a high mutation score; suites reaching roughly 80% coverage commonly sit near 35% mutation score, and suites at 100% coverage can score as low as 4% | unsupported | — | — | — |
| software_testing-13 | Studies using real bugs in large systems have found statistically significant coverage-to-bug-detection correlations, contradicting the mutation-based studies — whether coverage predicts effectiveness is disputed rather than settled | strong | Documents a disagreement rather than resolving it; both sides are Java-dominated and use generated suites | [8][50][51][52][54] | `staff-tester.ts#9:key`, `senior-tester.ts#99:key` |
| software_testing-14 | Test flakiness is pervasive across ecosystems and is dominated by a small number of root causes — async wait and concurrency, test order dependency, and test infrastructure | strong | Open-source-dominated samples mined from issues and commits, so proportions reflect what developers recorded | [17][18][19][21][62][63][67] | `mid-tester.ts#5:key`, `senior-tester.ts#7:key`, `senior-tester.ts#8:key`, `senior-tester.ts#5:d`, `junior-tester.ts#3:key`, `junior-tester.ts#23:key`, `senior-tester.ts#23:key` |
| software_testing-15 | The dominant causes of flakiness differ by language: order dependency dominates in Python while concurrency and async wait dominate in Java and JavaScript | strong | Language is a proxy for what is built in it — Python's order dependency travels with its test frameworks and its workloads | [19][21][62] | `senior-tester.ts#5:key`, `senior-tester.ts#20:key`, `mid-tester.ts#60:key` |
| software_testing-16 | Most flaky tests are flaky from the moment they are added, so running detectors on newly added and directly modified tests catches around 85% of them | moderate | 55 Java projects and two detectors; the other 15% turn flaky through unrelated changes and are missed entirely | [20] | `junior-tester.ts#21:key`, `staff-tester.ts#24:key`, `mid-tester.ts#42:key`, `staff-tester.ts#43:key`, `mid-tester.ts#76:key` |
| software_testing-17 | Flaky tests erode developer trust in the test suite, and developers who encounter them more often become more likely to ignore genuine test failures | strong | Trust is self-reported in surveys and interviews; no study measures real defects actually missed as a result | [18][22][23] | `senior-tester.ts#2:key`, `junior-tester.ts#22:key`, `staff-tester.ts#25:key` |
| software_testing-18 | Blanket retrying and quarantining are the common industrial response to flakiness, but the effective mitigations reported are root-cause categorisation, stable infrastructure, and explicit team guidelines | contested | Retrying is diagnostically useless and economically rational at once; which response wins depends on rerun cost against investigation cost | [22][23][61][62][66][83] | — |
| software_testing-19 | Average test execution time is the test characteristic most strongly correlated with flakiness rate, and splitting long-running tests is an effective mitigation; infrastructure load was not correlated | moderate | One product on one infrastructure; the null result on infrastructure load may hold only at that capacity headroom | [24] | `mid-tester.ts#8:key`, `senior-tester.ts#21:key`, `junior-tester.ts#76:key` |
| software_testing-20 | Flaky failures cluster rather than occurring independently — roughly 75% of flaky tests belong to a group sharing a root cause — so fixing causes is cheaper than fixing tests individually | moderate | 24 Java projects; clusters are found statistically and the shared cause is inferred from stack traces, not confirmed by fixes | [25] | `staff-tester.ts#2:key`, `senior-tester.ts#22:key`, `staff-tester.ts#26:key`, `staff-tester.ts#41:key`, `junior-tester.ts#77:key`, `senior-tester.ts#76:key`, `staff-tester.ts#76:key` |
| software_testing-21 | Test smells are highly prevalent — around 86% of JUnit test classes carry at least one — and their presence substantially degrades comprehension of both test and production code | strong | A Java/JUnit figure produced by specific detection rules; in Scala with ScalaTest diffusion is low, because the framework removes the fixture smells | [26][27][99][100] | `mid-tester.ts#4:key`, `junior-tester.ts#1:key`, `senior-tester.ts#12:key`, `junior-tester.ts#70:key` |
| software_testing-22 | Test code containing smells is more change- and defect-prone, and the production code exercised by smelly tests is itself more defect-prone | moderate | Correlational: smelly tests may be marking complex production code rather than making it defect-prone | [28][100] | `junior-tester.ts#12:key`, `staff-tester.ts#14:key` |
| software_testing-23 | Test smells are usually introduced when the test code is first committed and survive a long time; most removals are a by-product of other maintenance rather than deliberate refactoring | strong | Open-source maintenance histories; the 17% of deliberate removals concentrate in Exception Catch/Throw and Sleepy Test | [29][31] | `mid-tester.ts#6:key`, `senior-tester.ts#13:key` |
| software_testing-24 | Most individual test smell types have only a minimal effect on post-release defects, and current smell-detection rules are widely judged too strict and poorly matched to real maintainability concerns | moderate | Measured through the same detection rules whose accuracy is disputed, so a minimal effect may be a measurement artefact | [30][31][101] | `mid-tester.ts#11:key`, `staff-tester.ts#13:key`, `mid-tester.ts#70:key` |
| software_testing-25 | Regression test selection and prioritisation meaningfully reduce CI feedback time, with reported savings around 84% of test execution time while still triggering roughly 90% of failures | strong | Savings assume a suite big enough that selection pays for itself; only about 39% of the underlying studies are reproducible | [32][34][76][93] | `staff-tester.ts#5:d`, `junior-tester.ts#28:key`, `mid-tester.ts#29:key`, `junior-tester.ts#64:key`, `junior-tester.ts#82:key` |
| software_testing-26 | History-based prioritisation using failure history alone is effective in CI and frequently matches or beats complex machine-learned models | moderate | Requires a failure history that exists and is stable; new or restructured tests have none, and static techniques compete well on time-aware metrics | [34][35][92] | `staff-tester.ts#7:key`, `junior-tester.ts#30:key`, `staff-tester.ts#63:key`, `mid-tester.ts#81:key` |
| software_testing-27 | Coverage-based prioritisation performs poorly relative to failure-history heuristics under the resource constraints of industrial CI | moderate | Measured under industrial CI time budgets; time constraints themselves change which technique wins | [34][91] | `mid-tester.ts#26:key` |
| software_testing-28 | Splitting testing into a pre-submit phase using test selection and a post-submit phase using prioritisation is more cost-effective than either alone, and can be done without coverage information | moderate | One organisation at very large scale; unreplicated at a scale where a full suite still fits in the pre-submit budget | [33] | `mid-tester.ts#27:key`, `senior-tester.ts#63:key`, `staff-tester.ts#82:key` |
| software_testing-29 | Parallelising test execution and prioritising tests are orthogonal optimisations that combine, with cost-aware prioritisation outperforming other techniques under parallel execution | moderate | Cost-aware ordering needs per-test cost data that most projects do not collect | [36] | `staff-tester.ts#5:key`, `senior-tester.ts#28:key`, `senior-tester.ts#65:key`, `junior-tester.ts#83:key` |
| software_testing-30 | The perceived cost of unit testing is exaggerated relative to its defect-detection benefit in safety-related industrial projects | moderate | Safety-related embedded projects, where an escaped defect is expensive; benefit is counted in defects, not money | [37][74] | `mid-tester.ts#16:key`, `mid-tester.ts#79:key` |
| software_testing-31 | In at least one industrial context the monetary cost of writing unit tests exceeded the savings from the defects they prevented | moderate | One application in one financial institution, under that paper's own cost model and its stated limitations | [38] | `mid-tester.ts#17:key`, `junior-tester.ts#91:key` |
| software_testing-32 | Integration strategy affects defect detection — top-down integration corrected the most defects — while results favoured neither the presence nor the absence of spot unit testing | moderate | Artificial software systems from 1993; no modern replication exists | [39] | `mid-tester.ts#7:key`, `mid-tester.ts#80:key` |
| software_testing-33 | Developers mock selectively and by architectural role: dependencies that make testing difficult (infrastructure, external services) are mocked, while classes encapsulating domain concepts are deliberately not | moderate | Java open-source plus one industrial case, Mockito-centric; scope-derived bound, no moderator has been tested | [40][41] | `mid-tester.ts#1:d`, `junior-tester.ts#13:key`, `mid-tester.ts#13:key`, `senior-tester.ts#18:key`, `staff-tester.ts#16:key`, `junior-tester.ts#35:key`, `staff-tester.ts#68:key` |
| software_testing-34 | Mocking increases coupling between test and production code; mocks introduced with a test persist for its whole lifetime and force test changes whenever production code changes | moderate | Same Java/Mockito setting; coupling is measured by co-change, not by developer effort or defect escape | [40] | `mid-tester.ts#1:key`, `junior-tester.ts#14:key`, `mid-tester.ts#14:key`, `senior-tester.ts#17:key`, `staff-tester.ts#17:key` |
| software_testing-35 | Mocking frameworks are used in roughly a quarter of open-source projects that have tests and two-thirds of Apache Java projects, but only a subset of any class's dependencies is ever mocked | strong | Java ecosystems; framework adoption counts do not separate hand-rolled doubles from no doubles at all | [42][43] | `junior-tester.ts#15:key`, `senior-tester.ts#16:key`, `staff-tester.ts#15:key`, `senior-tester.ts#36:key`, `senior-tester.ts#68:key` |
| software_testing-36 | Test doubles can themselves introduce test smells and outright mistakes into test code | moderate | Android applications; several of the mistakes catalogued are specific to that framework's lifecycle | [44] | `mid-tester.ts#3:key`, `junior-tester.ts#16:key`, `mid-tester.ts#15:key`, `senior-tester.ts#19:key`, `staff-tester.ts#18:key`, `junior-tester.ts#68:key` |
| software_testing-37 | Consumer-driven contract testing establishes syntactic compatibility between independently deployed services and complements rather than replaces the other test levels | moderate | Case studies of teams already committed to the practice; no comparison against comparable teams without it | [45][46] | `senior-tester.ts#1:key`, `staff-tester.ts#1:key`, `staff-tester.ts#10:key`, `junior-tester.ts#29:key`, `mid-tester.ts#68:key` |
| software_testing-38 | End-to-end regression test selection does not transfer to microservice systems, because the per-test execution traces those techniques depend on are confined to a single process | moderate | One study of one technique family; it bounds trace-based selection, not selection for microservices in general | [48] | `staff-tester.ts#4:key`, `senior-tester.ts#29:key`, `senior-tester.ts#82:key` |
| software_testing-39 | Practitioners report unit and end-to-end testing as the most-used microservice testing strategies while also reporting that no dedicated solutions exist for the design, monitoring and testing complexity microservices introduce | strong | Self-reported surveys and a mapping study: this is the perceived state of the tool landscape, not a measured gap | [47][49] | `mid-tester.ts#28:key`, `mid-tester.ts#82:key` |
| software_testing-40 | Coverage counts lines executed, not lines checked: even in mature suites a mean of 34 percentage points of covered code is observed by no test oracle, and that gap correlates strongly and negatively with fault detection | moderate | 13 Java applications measured against assertion-based oracles; systems checking state by other means are not covered | [57][58] | `senior-tester.ts#3:d`, `junior-tester.ts#4:key`, `junior-tester.ts#19:key`, `senior-tester.ts#24:key`, `junior-tester.ts#55:key`, `mid-tester.ts#56:key` |
| software_testing-41 | Reaching a coverage threshold of around 80% is a meaningful quality gate | folklore | — | — | `senior-tester.ts#3:distractor`, `junior-tester.ts#4:distractor`, `mid-tester.ts#25:distractor` |
| software_testing-42 | Real project test suites do not follow the proportions the test pyramid prescribes, and the practitioner literature calls for models better correlated with what industrial projects actually build | moderate | Five agile projects and one Node.js benchmark; describes what suites look like, never whether the shape works | [69][72] | `junior-tester.ts#6:key` |
| software_testing-43 | Component and service-level tests detect business-logic defects at a substantially higher rate than end-to-end tests and surface them earlier in the pipeline | unsupported | — | — | — |
| software_testing-44 | A suite should be mostly unit tests because that is the shape the test pyramid prescribes | folklore | — | — | `staff-tester.ts#10:distractor`, `junior-tester.ts#6:distractor` |
| software_testing-45 | Developers substantially over-estimate how much they test: they believe they spend half their time testing and spend about a quarter, half do not run tests in the IDE at all, and TDD is not widely practised | strong | Java and C# in four IDEs, measuring IDE activity — testing that happens in CI or outside the IDE is invisible to it | [73] | `mid-tester.ts#9:key`, `junior-tester.ts#80:key` |
| software_testing-46 | A large share of CI test failures are not defects in the system under test: 18% of test suite executions fail, 13% of those failures are flaky, and 26% of the non-flaky failures come from broken or obsolete tests | moderate | 61 Travis CI Java projects; the proportions move with suite maturity and with how aggressively the team prunes tests | [75][84] | `staff-tester.ts#3:key`, `junior-tester.ts#26:key`, `mid-tester.ts#30:key`, `junior-tester.ts#81:key` |
| software_testing-47 | Automatically rerunning a failed test costs orders of magnitude less than manually investigating that failure, so retrying can be the economically rational first response even though it fixes nothing | moderate | One project's cost figures; the ratio inverts where reruns are slow or a masked failure is expensive, and reliable rerun-based detection needs far more runs than one | [61] | `staff-tester.ts#3:d`, `junior-tester.ts#27:key`, `junior-tester.ts#59:key`, `junior-tester.ts#97:key`, `mid-tester.ts#96:key`, `staff-tester.ts#96:key` |
| software_testing-48 | Flakiness and test smells overlap causally: 54% of flaky tests contained a test smell capable of causing the flakiness, and refactoring the smell removed the flakiness in each of those cases | moderate | Three specific smells across 18 Java systems; 54% is the co-occurrence rate, not a general cure rate | [65][102] | `mid-tester.ts#18:key`, `mid-tester.ts#77:key`, `staff-tester.ts#97:key` |
| software_testing-49 | Changes developers describe as fixing a flaky test frequently do not reduce that test's failure frequency, so a claimed fix is not evidence of a fix | moderate | Six proprietary projects; "no reduction" is measured within a bounded rerun budget | [64] | `mid-tester.ts#19:key`, `junior-tester.ts#41:key`, `senior-tester.ts#42:key`, `senior-tester.ts#77:key`, `senior-tester.ts#98:key` |
| software_testing-50 | Automated unit test generation raises code coverage dramatically — up to a threefold increase — without increasing the number of bugs testers actually find | moderate | Generated tests without maintained oracles, compared against manual testing under a time limit | [77][78] | `senior-tester.ts#9:key`, `junior-tester.ts#20:key`, `staff-tester.ts#22:key`, `staff-tester.ts#50:key`, `staff-tester.ts#66:key`, `junior-tester.ts#73:key`, `staff-tester.ts#72:key` |
| software_testing-51 | The benefits attributed to TDD do not come from the test-first ordering: granularity and uniformity of the development steps predict quality and productivity while sequencing does not | strong | Established against an iterative test-last baseline; against a non-iterative or no-unit-test baseline the comparison is untested | [79][106][112] | `senior-tester.ts#6:key`, `staff-tester.ts#30:key`, `staff-tester.ts#79:key`, `junior-tester.ts#99:key` |
| software_testing-52 | Teams adopting TDD report substantially lower pre-release defect density — between 40% and 90% — at a 15–35% increase in initial development time | contested | Uncontrolled industrial case studies without randomisation; the meta-analytic effect over 27 studies is small, and disappears against an equally iterative test-last baseline | [80][81][82][104][112] | — |
| software_testing-53 | Across the accumulated studies TDD has a small positive effect on external quality and little to no effect on productivity, with both effects larger in industry than in academia and the quality gain growing with task size | strong | A meta-analysis of heterogeneous studies whose control approaches differ; productivity is measured per task, never over a maintenance lifetime | [104][105] | `mid-tester.ts#2:key`, `staff-tester.ts#31:key` |
| software_testing-54 | What is being built dominates the technique: in TDD experiments the task, and how finely the task description is broken down, predict quality more strongly than the development approach does | strong | Established in experiments that deliberately varied the task; it bounds experiments rather than describing long-lived production work | [106][107][108][109] | `staff-tester.ts#27:key` |
| software_testing-55 | Results from subjects inexperienced in TDD do not generalise to practitioners of it: experts conform to the cycle more closely, run shorter cycles and write higher-coverage tests | moderate | Quasi-experiments with small expert samples; experience is measured as exposure, not as demonstrated skill | [110][111][114] | `staff-tester.ts#28:key`, `senior-tester.ts#80:key` |
| software_testing-56 | Rerunning is an expensive way to establish flakiness: reaching 95% confidence that a passing test is not flaky required an average of 170 reruns | moderate | Python projects; an average across tests whose individual flip rates vary by orders of magnitude | [19] | `staff-tester.ts#2:d`, `mid-tester.ts#20:key`, `junior-tester.ts#63:key`, `mid-tester.ts#59:key`, `senior-tester.ts#59:key`, `staff-tester.ts#58:key`, `staff-tester.ts#78:key` |
| software_testing-57 | Flakiness is a property of the environment as much as of the test: across one ecosystem 70% of unit tests were flaky in some projects while remaining stable in others | unsupported | — | — | — |
| software_testing-58 | The test-smell catalogue is partly an artefact of Java and JUnit: under a framework with better fixture reuse the fixture-related smells largely disappear | moderate | One language and framework pair across 164 projects; the smells that survive the change are the ones the framework does not address | [99] | `mid-tester.ts#12:key` |
| software_testing-59 | Test smell detection is unreliable: heuristic tools misclassify over 70% of instances and machine-learned detectors do not exceed an average F-measure of 51% | moderate | Four to six smell types on hand-annotated Java datasets; the tools may be accurate on smells nobody measured | [30][101] | `senior-tester.ts#11:key`, `mid-tester.ts#32:key`, `staff-tester.ts#32:key`, `senior-tester.ts#69:key`, `staff-tester.ts#70:key` |
| software_testing-60 | Student subjects are not automatically a threat to validity: given a carefully scoped task on an approach new to both groups, students and professionals produce comparable code quality | strong | Holds when the approach is new to both groups; comparisons on established practice, where professionals have years of habit, are not covered | [113] | `staff-tester.ts#29:key`, `staff-tester.ts#80:key` |
| software_testing-61 | The relationship between coverage and fault detection is non-linear and concentrated at the top of the range: detection likelihood rises sharply only as coverage approaches very high levels | strong | Above roughly 90% coverage, and the magnitude of the rise was inconsistent across programs; those levels are hard to reach at all | [53][90] | `junior-tester.ts#18:key`, `senior-tester.ts#25:key`, `junior-tester.ts#72:key`, `senior-tester.ts#74:key` |
| software_testing-62 | Mutants are a defensible stand-in for real faults when comparing test criteria: generated mutants predict the detection of real faults, and hand-seeded faults distort results more | strong | Established for control and data-flow criteria on middle-sized programs; which operators are used still moves the score | [89][94] | `mid-tester.ts#23:key`, `staff-tester.ts#21:key`, `senior-tester.ts#56:key`, `mid-tester.ts#73:key` |
| software_testing-63 | Prioritisation is governed by the constraints it runs under: the time budget, the faultiness level and the test granularity determine which technique wins, and static techniques do better than expected on time-aware metrics | strong | Java programs under simulated time budgets; class-level and method-level granularity do not agree on the effectiveness metric | [91][92] | `senior-tester.ts#27:key`, `senior-tester.ts#81:key` |
| software_testing-64 | Combinatorial testing detects real multi-factor faults in industrial systems and beats random testing where failure rates are low | strong | Needs an input-space model of parameters and constraints; when that information is missing, a large random suite performs comparably at lower cost | [95][96] | `staff-tester.ts#6:key`, `senior-tester.ts#14:key`, `staff-tester.ts#12:key`, `senior-tester.ts#70:key` |
| software_testing-65 | Test flakiness is chiefly a property of CI hardware and infrastructure capacity rather than of how the tests themselves are written | folklore | — | — | `staff-tester.ts#2:distractor`, `staff-tester.ts#3:distractor`, `mid-tester.ts#5:distractor`, `junior-tester.ts#23:distractor` |
| software_testing-66 | A test that has failed intermittently is untrustworthy and should be deleted or permanently quarantined | folklore | — | — | `staff-tester.ts#2:distractor` |
| software_testing-67 | Boundary inputs find faults at a far higher rate per test case than either equivalence partitioning or random testing: random testing needed roughly 8 cases to match equivalence partitioning and roughly 50,000 to match boundary value analysis | moderate | One 20 kLOC avionics system in Ada, measured exhaustively over each module's input space — tractable only for small numeric domains | [116] | `mid-tester.ts#10:key`, `junior-tester.ts#11:key`, `senior-tester.ts#15:key`, `mid-tester.ts#33:key` |
| software_testing-68 | Faults concentrate in a small minority of modules and that concentration persists across test phases and releases, while module size does not predict which modules they are | strong | Telecommunications and industrial systems across two independent replications; the pattern establishes that concentration exists, not how to find it in advance | [117][118] | `staff-tester.ts#11:key`, `mid-tester.ts#31:key`, `senior-tester.ts#32:key`, `senior-tester.ts#71:key`, `staff-tester.ts#71:key` |
| software_testing-69 | Developers hold strong beliefs about what drives software quality, form them from personal experience rather than from research, and those beliefs do not necessarily match the evidence in the very project they work on | strong | Microsoft developers plus a tool-evaluation survey; belief is self-reported and the projects are the ones the believers worked on, which is the point rather than a limitation | [119][121] | `junior-tester.ts#44:key`, `senior-tester.ts#43:key` |
| software_testing-70 | Most widely held beliefs about what makes code bug-prone hold only sporadically: an effect appears in one project or release and is absent in the next, which is why a developer's experience of it was real and does not transfer | moderate | 300,000+ changes across dozens of open-source projects; two beliefs did hold throughout, that larger changes and files with less owner contribution are more bug-prone | [120] | `junior-tester.ts#45:key`, `staff-tester.ts#46:key`, `junior-tester.ts#62:key`, `staff-tester.ts#60:key`, `mid-tester.ts#97:key` |
| software_testing-71 | Reviewers say finding defects is the point of code review, and most of what review actually produces is something else | folklore | — | [122][123] | `junior-tester.ts#42:distractor`, `mid-tester.ts#45:distractor`, `staff-tester.ts#45:distractor` |
| software_testing-72 | Roughly three quarters of the defects found in code review do not affect visible functionality: they are evolvability defects that make the code easier to understand and change, which is a benefit execution-based testing cannot deliver at all | strong | Nine industrial C/C++ and 23 student Java reviews, classified by hand; the split is of defects found, not of defects present | [122][123] | `junior-tester.ts#42:key`, `mid-tester.ts#45:key`, `staff-tester.ts#45:key` |
| software_testing-73 | Review effectiveness is governed by the rate at which code is read: at 200 lines an hour or slower a reviewer finds nearly two thirds of design defects and more than half of code defects | moderate | Personal Software Process data, so individual review rather than a group inspection meeting; controlled for developer ability | [124] | `junior-tester.ts#43:key`, `staff-tester.ts#44:key` |
| software_testing-74 | Larger files are the defect-prone ones, so file size is where to aim quality effort | folklore | — | [125] | `mid-tester.ts#31:distractor` |
| software_testing-75 | The evidence base for test automation's benefits is thinner and more biased than its adoption suggests: benefits are reported from experiments and case studies while limitations come from experience reports, which is publication bias for positive results | moderate | A 2012 systematic review found only 25 papers offering evidence either way, so the imbalance is over a small base | [126] | `mid-tester.ts#43:key`, `senior-tester.ts#44:key` |
| software_testing-76 | Code that is hard to test is buggier, so testability smells predict defects | folklore | — | [127] | `junior-tester.ts#32:distractor`, `senior-tester.ts#31:distractor`, `staff-tester.ts#33:distractor` |
| software_testing-77 | Testability smells do not correlate with test smells or with test suite size, and no causal relationship with reported bugs is found, so developers' perspective on them is not supported | moderate | 1,115 Java repositories and one detection tool, against a catalogue of four testability smells the authors curated | [127] | `junior-tester.ts#32:key`, `senior-tester.ts#31:key`, `staff-tester.ts#33:key` |
| software_testing-78 | The characteristics practitioners believe make a good test case are largely unsupported by repository data: of eight belief-derived hypotheses investigated, none found support | moderate | The hypotheses came from a survey of 261 practitioners and were then checked against open-source repositories, so the mismatch may be a measurement gap as much as a wrong belief | [128][129] | `junior-tester.ts#31:key`, `senior-tester.ts#33:key`, `staff-tester.ts#34:key`, `mid-tester.ts#71:key` |
| software_testing-79 | Performance testing carries its own catalogue of recurring mistakes, empirically grounded at 29 bad practices spanning the design, implementation and execution of a performance test | moderate | Gray literature review of 415 practitioner sources plus a practitioner survey and interviews, so this is documented practice rather than measured outcome | [130] | `mid-tester.ts#44:key`, `senior-tester.ts#45:key`, `staff-tester.ts#62:key` |
| software_testing-80 | Tests reach past the public API more often than the advice admits: about 28% of Java projects contain tests that call non-public methods directly, and developers are split on whether that is acceptable, with those favouring public-API-only testing tending to be the more experienced | moderate | 4,801 open-source Java projects, plus a survey of 73 developers and 60 StackOverflow posts; the experience split is self-reported | [131] | `junior-tester.ts#7:key`, `mid-tester.ts#36:key`, `senior-tester.ts#34:key`, `staff-tester.ts#36:key`, `junior-tester.ts#92:key` |
| software_testing-81 | Most refactoring operations seldom break tests, and renames are the exception: renaming an attribute or a class has a markedly higher chance of breaking the suite, while adding a parameter or changing a return type takes the most lines to repair | moderate | 615,196 test cases; measured on IDE-supported Java refactorings, so a language without that tooling may differ | [132] | `junior-tester.ts#33:key`, `mid-tester.ts#34:key`, `staff-tester.ts#35:key`, `senior-tester.ts#92:key` |
| software_testing-82 | Refactoring is a small share of changes and a large share of test churn: refactorings were 8% of atomic changes yet touched 38% of affected tests and were involved in almost half of failing test cases, while only 22% of refactored methods and fields were covered by an existing regression test | moderate | Three open-source Java projects, with refactorings reconstructed by a tool rather than declared by their authors | [133] | `junior-tester.ts#34:key`, `mid-tester.ts#35:key`, `senior-tester.ts#35:key`, `staff-tester.ts#37:key`, `staff-tester.ts#19:key` |
| software_testing-83 | Ambient state is a flakiness cause in its own right, separate from async wait and order dependency: a test that reads the system clock, a randomness API or the environment is non-deterministic by construction, and controlling those APIs detects such tests more efficiently than rerunning does | strong | Network and randomness APIs account for 13% of Python flakiness; the API-control result is a Java Standard Library technique, and generated tests skew far more to randomness than developer-written ones | [19][134][135][136] | `staff-tester.ts#8:key`, `junior-tester.ts#40:key`, `mid-tester.ts#40:key`, `senior-tester.ts#40:key`, `staff-tester.ts#42:key` |
| software_testing-84 | Among the flakiness factors practitioners name, test case size and test case simplicity are the two with a strong measured effect on the test artefacts | moderate | A multiple-case study in closed-source development; 19 perceived factors were catalogued and only these two held against the artefacts | [137] | `junior-tester.ts#39:key`, `mid-tester.ts#41:key`, `senior-tester.ts#41:key`, `senior-tester.ts#60:key`, `senior-tester.ts#97:key` |
| software_testing-85 | Renaming a private helper cannot break a test, because tests exercise behaviour through the public API | folklore | — | [131][132] | `junior-tester.ts#7:distractor`, `mid-tester.ts#36:distractor` |
| software_testing-86 | Mutation testing becomes tractable by changing what is mutated rather than by sampling: mutate only the changed code at review time, filter mutants unlikely to interest a developer, and cap mutants per line, which yields orders of magnitude fewer mutants | strong | Deployed across a two-billion-line codebase, 1,000+ projects and 24,000 developers; the approach assumes a code-review workflow to hang the mutants on | [138] | `junior-tester.ts#36:key`, `mid-tester.ts#38:key`, `senior-tester.ts#39:key`, `staff-tester.ts#74:key` |
| software_testing-87 | Mutation adequacy is neither practical nor desirable at scale: with unproductive mutants filtered out, mutation testing adds no significant overhead to development, and chasing a perfect mutation score spends effort on mutants that are redundant, equivalent or simply uninteresting | strong | 30,000+ developers and 1.9 million change sets across four languages; the cost figures are one organisation's and its tooling is purpose-built | [139] | `mid-tester.ts#37:key`, `senior-tester.ts#37:key`, `staff-tester.ts#40:key`, `senior-tester.ts#57:key`, `staff-tester.ts#56:key` |
| software_testing-88 | Strategies for choosing which mutants to run barely beat choosing them at random: the theoretical ceiling for improvement over random sampling is about 13%, and no evaluated strategy, including operator selection and stratified sampling, exceeded 5% | strong | Real-world open-source subjects; the comparison is against random sampling of the same size, so it bounds selection strategies rather than mutation testing itself | [140] | `junior-tester.ts#37:key`, `senior-tester.ts#38:key`, `staff-tester.ts#38:key`, `mid-tester.ts#74:key` |
| software_testing-89 | Choosing the right mutation operators is how a team makes mutation testing affordable | folklore | — | [140] | `junior-tester.ts#37:distractor`, `senior-tester.ts#38:distractor`, `staff-tester.ts#38:distractor` |
| software_testing-90 | A test suite that already satisfies the structural coverage a safety standard requires can still leave faults undetected, and equivalent and duplicate mutants understate the gap until they are removed: a suite that scored 82% scored 92% once trivial compiler equivalence was applied | moderate | One C codebase from the UK nuclear industry; killing the survivors grew the suite by 18%, and the software had no known real faults to validate against | [141] | `junior-tester.ts#38:key`, `mid-tester.ts#39:key`, `staff-tester.ts#39:key`, `senior-tester.ts#72:key` |
| software_testing-91 | Build failure is dominated by test failures and by recent history: test failures are the largest category, reaching over 80% of failures in some projects, and for most projects more than half of failed builds directly follow another failed build | strong | 14 open-source Java projects on Travis CI; the history effect is the strongest factor across every project studied | [142] | `junior-tester.ts#46:key`, `mid-tester.ts#48:key`, `staff-tester.ts#47:key`, `junior-tester.ts#65:key` |
| software_testing-92 | Testing changes in batches rather than one at a time roughly halves CI test executions and shortens feedback: a batch of four cuts executions by about 48% with no bisection required, and any project failing fewer than 40% of its builds gains | moderate | Open-source Travis CI projects; the saving is strongly inverse to the failure rate, so a project that fails often gains nothing | [143] | `mid-tester.ts#46:key`, `senior-tester.ts#46:key`, `mid-tester.ts#63:key`, `senior-tester.ts#83:key` |
| software_testing-93 | A green build is not proof the work was done: 11% of successful jobs are rerun by developers who do not trust them, and silent failures, where a job reports success having skipped part of its tasks, come from artifact operation errors, caching errors and ignored exit codes | moderate | 142,387 jobs across 81 industrial projects; the silent-failure categories come from 92 public issues, so the taxonomy is documented rather than measured at scale | [144] | `junior-tester.ts#48:key`, `senior-tester.ts#48:key`, `mid-tester.ts#64:key`, `staff-tester.ts#64:key` |
| software_testing-94 | A legitimate build failure is often unrelated to the change that triggered it, and deciding which it is costs a developer a median of four hours; unrelated test failures account for a fifth of those cases | moderate | 77,354 build failures across seven open-source projects; "unrelated" is as developers labelled it, which is the judgment being measured | [145] | `mid-tester.ts#47:key`, `senior-tester.ts#47:key`, `mid-tester.ts#65:key`, `staff-tester.ts#65:key` |
| software_testing-95 | A build that passes means the change is safe to ship | folklore | — | [144][146] | `junior-tester.ts#48:distractor`, `staff-tester.ts#48:distractor` |
| software_testing-96 | Developers are not sure what a CI job failure means: inadequate testing is the most common technical reason for build breakage, lack of time the most common social one, and CI creates a false sense of confidence when its results are trusted without asking what they cover | moderate | A survey of 158 CI users, so this is self-reported perception rather than a measurement of the builds themselves | [146] | `junior-tester.ts#47:key`, `staff-tester.ts#48:key`, `senior-tester.ts#64:key`, `staff-tester.ts#83:key`, `staff-tester.ts#100:key` |
| software_testing-97 | The number of assertions in a test suite correlates strongly with its fault-detection effectiveness, and that factor is what drives the apparent relationship between suite size and effectiveness | strong | 6,700 suites composed from 24,000 assertions across five Java projects; assertion count and suite size are correlated with each other, which the analysis separates rather than removes | [147] | `junior-tester.ts#49:key`, `mid-tester.ts#49:key`, `senior-tester.ts#49:key`, `staff-tester.ts#49:key`, `junior-tester.ts#71:key` |
| software_testing-98 | Letting the runtime be the oracle catches under 11% of faults, and embedded runtime assertions catch about 53% of what it misses | moderate | Seven core Java classes and two sample programs against mutation-generated faults; the assertions were written by others, so this is not a best case constructed by the experimenters | [148] | `junior-tester.ts#50:key`, `mid-tester.ts#50:key`, `senior-tester.ts#50:key`, `junior-tester.ts#93:key`, `mid-tester.ts#93:key` |
| software_testing-99 | A more elaborate oracle is not proportionally better: checking part of the output state reveals nearly as many failures as checking all of it, and checking state less often is about as effective as checking it more often | moderate | Model-based testing with ten oracle strategies against two baselines; the finding is about where extra checking stops paying, not about whether checking pays | [149] | `junior-tester.ts#51:key`, `mid-tester.ts#51:key`, `senior-tester.ts#51:key`, `staff-tester.ts#51:key` |
| software_testing-100 | Human-written assertions systematically observe less of the program state than they could, and simple changes such as checking intermediate return values or extracting state more deeply improve regression detection by about 36% on average | moderate | Twelve real-world projects under an experimental framework; richer observation also costs more to write and read, which the study treats as a trade-off rather than a free gain | [150] | `senior-tester.ts#73:key`, `senior-tester.ts#94:key`, `staff-tester.ts#91:key`, `staff-tester.ts#95:key` |
| software_testing-101 | An assertion that depends on a value the test does not control is brittle by construction, and both brittle assertions and inputs no assertion ever checks can be found automatically | moderate | Over 4,000 real JUnit tests analysed by dynamic tainting, finding 164 brittle assertions and 1,618 tests with unused inputs | [151] | `junior-tester.ts#52:key`, `mid-tester.ts#52:key`, `senior-tester.ts#52:key`, `junior-tester.ts#90:key`, `senior-tester.ts#91:key` |
| software_testing-102 | A test that executes the faulty line will catch the fault | folklore | — | [148][152] | `junior-tester.ts#55:distractor`, `mid-tester.ts#56:distractor`, `staff-tester.ts#54:distractor`, `junior-tester.ts#93:distractor` |
| software_testing-103 | End-to-end and GUI test fragility is driven by the interface rather than by the logic: around 70% of the modifications to GUI test methods are induced by GUI changes, and GUI-related causes appear in about 55% of modified test methods | strong | Open-source Android projects across six GUI automation frameworks; the proportions are of modified test methods, and adoption of these frameworks is itself low | [153][154] | `junior-tester.ts#53:key`, `mid-tester.ts#53:key`, `senior-tester.ts#53:key`, `staff-tester.ts#52:key`, `senior-tester.ts#93:key` |
| software_testing-104 | GUI test maintenance is cheaper done continuously than in large batches, and writing a new GUI test script costs more than maintaining an existing one | moderate | Two industrial companies using visual GUI testing; the return on investment arrives later the less a company currently spends on manual testing | [155] | `junior-tester.ts#54:key`, `mid-tester.ts#54:key`, `senior-tester.ts#54:key`, `staff-tester.ts#69:key` |
| software_testing-105 | Flakiness cost one industrial project about 2.5% of productive developer time, and rerunning is the cheap part: an automatic rerun cost fractions of a cent against several dollars for a manual investigation of the same failure | moderate | One commercial project of about a million lines over five years; the conclusion drawn there was to shift effort from investigation towards automatic reruns, which is context-specific | [156] | `junior-tester.ts#57:key`, `junior-tester.ts#58:key`, `mid-tester.ts#58:key`, `senior-tester.ts#58:key`, `staff-tester.ts#57:key`, `staff-tester.ts#59:key` |
| software_testing-106 | A technique can be adopted, shown to find defects, and still be abandoned: visual GUI testing was dropped after years of industrial use because its maintenance drawbacks outweighed the defects it found | moderate | One company, replaced by a purpose-built test interface that does not exercise the GUI a user sees, so the replacement traded one limitation for another | [157] | `junior-tester.ts#60:key`, `mid-tester.ts#61:key`, `senior-tester.ts#61:key`, `staff-tester.ts#53:key`, `staff-tester.ts#92:key` |
| software_testing-107 | Finding the covered statements that no oracle observes is a cheap substitute for mutation analysis when locating where a suite falls short: identifying pseudo-tested statements ran in seconds against minutes for dynamic slicing and over an hour for observational slicing, and isolated the code with the lowest mutation scores | moderate | Thirty Java classes from six open-source projects; the three approaches disagree about which statements count as unobserved, so the cheapest is not the most thorough | [152] | `senior-tester.ts#55:key`, `staff-tester.ts#55:key`, `mid-tester.ts#92:key`, `senior-tester.ts#95:key`, `staff-tester.ts#93:key` |
| software_testing-108 | Defining, setting up and maintaining the test environment is a major cost driver in test automation and a recurring source of pitfalls, spanning test management, evolution, configuration and the automation of the environment itself | moderate | A practitioner-facing analysis of challenges rather than a measurement of costs, so it names where the money goes without quantifying it | [158] | `junior-tester.ts#66:key`, `mid-tester.ts#66:key`, `senior-tester.ts#67:key`, `junior-tester.ts#98:key`, `mid-tester.ts#95:key` |
| software_testing-109 | Whether a large-scale test environment succeeds depends first on things outside it, namely alignment with the business strategy, the test organisation and the testability of the product, and only then on its own capability, usability and stability | moderate | Interviews and workshops across five large companies in different segments; the factors are practitioner-validated rather than measured against outcomes | [159] | `junior-tester.ts#67:key`, `mid-tester.ts#67:key`, `senior-tester.ts#66:key`, `staff-tester.ts#67:key` |
| software_testing-110 | Testing a machine-learning system moves the difficulty into test data collection, entanglement between components and regression in model performance, rather than into executing the tests | moderate | A survey of 87 practitioners plus seven interviews at well-known IT companies; the concerns are reported rather than measured | [160] | `junior-tester.ts#78:key`, `mid-tester.ts#78:key`, `staff-tester.ts#81:key` |
| software_testing-111 | Testing in the deployed field, to catch what in-house testing cannot, is an established family of techniques rather than an anomaly, with a body of approaches categorised by the environment and the system they run against | moderate | A systematic survey of 80 studies; a catalogue of what exists rather than evidence that field testing outperforms in-house testing | [161] | `junior-tester.ts#79:key`, `senior-tester.ts#78:key`, `mid-tester.ts#100:key` |
| software_testing-112 | Automated test generation tools differ sharply from one another on coverage, mutation score, suite size, readability and real fault detection, so choosing one is a trade-off rather than picking the best | moderate | Six Java tools on a common workflow; readability and usability were assessed by the experimenters, which is the softest part of the comparison | [162] | `junior-tester.ts#69:key`, `mid-tester.ts#69:key`, `junior-tester.ts#95:key`, `senior-tester.ts#96:key` |
| software_testing-113 | Complexity does not straightforwardly increase flakiness: distributed tests had a lower flaky failure rate than non-distributed ones, and the relationship between flakiness and the memory or CPU a test needs was inconclusive | moderate | One product over twelve weeks, where average execution time was the strongest correlate at r = 0.79; the surprising results are single-context | [163] | `junior-tester.ts#75:key`, `mid-tester.ts#75:key`, `senior-tester.ts#75:key`, `staff-tester.ts#77:key`, `junior-tester.ts#96:key` |
| software_testing-114 | Whether removing redundant tests preserves fault detection is disputed: early studies found little loss, replications on the same designs found detection severely compromised, and studies of real JUnit suites found no substantial loss | contested | The disagreement tracks the subject programs and how the suites were built, so neither direction is keyable | [164][166][168] | `staff-tester.ts#87:distractor` |
| software_testing-115 | Judged against real failing builds rather than seeded faults, a reduced suite missed every fault the original caught in up to 52% of failed builds, and the traditional reduction metrics were poor predictors of that loss | strong | 1,478 failed builds across 32 GitHub projects; a build can carry several faults, so the figure depends on how failures are mapped to faults | [165] | `junior-tester.ts#86:key`, `mid-tester.ts#86:key`, `senior-tester.ts#87:key`, `staff-tester.ts#86:key`, `staff-tester.ts#87:key` |
| software_testing-116 | Deliberately keeping some tests that a coverage criterion calls redundant recovers much of the fault detection that minimisation loses, at a small cost in how much the suite shrinks | moderate | Implemented by modifying an existing minimisation heuristic, so the gain is measured against that heuristic rather than against every reduction approach | [166] | `junior-tester.ts#87:key`, `mid-tester.ts#87:key`, `mid-tester.ts#91:key`, `senior-tester.ts#89:key`, `staff-tester.ts#89:key` |
| software_testing-117 | Reducing a suite degrades fault localisation as well as fault detection, and by how much depends on which reduction strategy was used | moderate | Ten reduction strategies against four localisation techniques on eight subject programs; localisation effectiveness is measured as ranked position, not as developer time | [167] | `junior-tester.ts#88:key`, `mid-tester.ts#88:key`, `senior-tester.ts#88:key`, `staff-tester.ts#88:key` |
| software_testing-118 | A test that covers nothing another test covers is redundant, so removing it costs nothing | folklore | — | [164][165] | `junior-tester.ts#86:distractor`, `mid-tester.ts#86:distractor`, `staff-tester.ts#86:distractor` |
| software_testing-119 | What makes test code comprehensible is not what makes production code comprehensible: prior knowledge of the project reduces reading time, experience with the language shifts how long is spent in the arrange section against the assert section, and experience with automated tests predicts the ability to extend a suite | moderate | 44 developers on Java test suites; the outcome measures are reading time, stating the purpose, and producing further test cases | [169] | `junior-tester.ts#89:key`, `mid-tester.ts#89:key`, `senior-tester.ts#90:key`, `staff-tester.ts#90:key` |
| software_testing-120 | Academia and industry only partly agree on what makes test code readable: of fourteen influence factors identified, seven appear in both literatures, two only in academic sources and five only in practitioner ones | moderate | A systematic mapping of 19 primary studies plus 62 grey-literature sources, followed by a controlled experiment that confirmed an effect for half the test cases used | [170] | `mid-tester.ts#85:key`, `senior-tester.ts#86:key`, `staff-tester.ts#85:key` |
| software_testing-121 | Identifiers made of words let developers find defects about 19% faster than single letters or abbreviations, and letters and abbreviations do not differ from each other | moderate | 72 professional C# developers locating defects, within-subjects across all three naming styles; the task is defect location rather than general comprehension | [171] | `junior-tester.ts#84:key`, `mid-tester.ts#83:key`, `senior-tester.ts#84:key` |
| software_testing-122 | Longer descriptive identifier names help find semantic defects about 14% faster, the effect disappears when the defect is syntactic, and it appears for experienced developers rather than for less experienced ones | moderate | 88 Java developers in a web-based study; the benefit is specific to defects that require understanding the code rather than scanning it | [172] | `mid-tester.ts#84:key` |
| software_testing-123 | Two developers asked to name the same thing pick the same name about 7% of the time, yet whichever name is chosen is usually understood by the majority, and naming quality improves measurably when the choice is made as an explicit three-step process | moderate | 334 subjects across a sequence of experiments; the quality improvement was judged by two independent judges rather than measured on a task | [173] | `junior-tester.ts#85:key`, `mid-tester.ts#90:key`, `senior-tester.ts#85:key`, `staff-tester.ts#84:key` |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-08-22 | L1 | 8 | 39 claims, ungraded |
| 2 | 2026-08-24 | L2 | 4 | 39 claims graded, 13 claims added, 35 sources added |
| 3 | 2026-08-24 | L3 | 4 | 45 boundaries added, 12 claims added, 2 regrades, 31 sources added |
| 4 | 2026-08-24 | L4 | 0 | 17 question mappings recorded; 18 of 30 in-scope questions flagged |
| 5 | 2026-08-25 | L4 | 0 | staff-tester.ts: 1 question rewritten, 1 replaced; 2 folklore claims added, 7 rows |
| 6 | 2026-08-25 | L4 | 0 | senior-tester.ts: 1 question rewritten, 1 replaced; 6 rows |
| 7 | 2026-08-25 | L4 | 1 | mid-tester.ts: 2 questions replaced, 1 distractor re-keyed; 2 claims added, 3 sources, 5 rows |
| 8 | 2026-09-07 | L4 | 2 | QUIZ-168 folklore harvest: 11 claims added, 3 of them folklore, 12 sources added |
| 9 | 2026-09-07 | L4 | 2 | QUIZ-169: 6 claims added, 1 folklore, 7 sources; the two warning questions keyed |
| 10 | 2026-09-07 | L4 | 2 | QUIZ-170: 11 claims added, 2 folklore, 9 sources, aimed at Coverage & Mutation and CI |
| 11 | 2026-09-07 | L4 | 2 | QUIZ-172 deepening: 10 claims added, 1 folklore, 11 sources; oracles and GUI fragility |
| 12 | 2026-09-07 | L4 | 1 | QUIZ-173 deepening: 6 claims added, 6 sources; test environments and ML testing |
| 13 | 2026-09-07 | L4 | 2 | QUIZ-174 deepening: 10 claims added, 1 contested, 1 folklore, 10 sources |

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
- `code coverage threshold as test adequacy target fault detection controlling for test suite size`
- `rerunning and quarantining flaky tests effectiveness compared to fixing root causes industrial practice`
- `test pyramid proportion of unit tests versus end-to-end tests empirical evidence for recommended ratios`
- `return on investment of unit testing cost of writing tests versus cost of defects prevented industrial evidence`
- `moderating factors determining whether testing technique effectiveness results generalize subject experience program size fault type`
- `context factors limiting generalizability of flaky test and test smell findings across ecosystems project maturity test level`
- `test driven development meta-analysis moderating variables developer experience task size academic versus industrial settings`
- `empirical distribution of software faults at input boundaries off-by-one errors boundary value analysis effectiveness`
- `practitioner misconceptions about software testing beliefs not supported by empirical evidence`
- `software engineering beliefs about defect distribution and code review effectiveness empirically validated`
- `flaky tests caused by dependence on system time date and randomness empirical study`
- `tests coupled to implementation details break during refactoring brittle test maintenance empirical`
- `mutation testing cost reduction operator selection industrial adoption empirical evaluation`
- `continuous integration build failures developer response time test feedback industrial study`
- `test oracle problem assertion quality and what test suites actually check empirical study`
- `end-to-end user interface test maintenance cost fragility industrial empirical study`
- `test data management and test environment setup challenges empirical study`
- `test suite reduction removing redundant and obsolete tests fault detection loss empirical`
- `test code readability naming and comprehension by developers empirical study`

### Pass 8, the folklore harvest, 2026-09-07

QUIZ-168. Folklore stood at four claims with two already spent twice, and E16
authors 279 more questions, each wanting a wrong answer somebody believes. Two
queries aimed at the disconnect rather than at the subject, which is what a
folklore row needs: a source documenting the belief and then contradicting it.

Three folklore claims came back, `-71`, `-74` and `-76`, each paired with the
graded claim that corrects it: reviewers say review is for finding defects while
three quarters of what it finds is evolvability (`-72`); larger files are where
practitioners aim while the evidence on size and defect density disagrees
(`-68`); hard-to-test code is believed buggier while testability smells show no
causal link to bugs (`-77`). **Pairing is what made the yield high.** A paper
whose abstract says developers' perspectives do not match the evidence gives
both rows at once.

Folklore now stands at seven. The three already spent twice are unchanged, so
the constraint that no trap appear three times in one bank still binds `-41` and
`-44`.

**`-79` covers performance testing practice but does not cover
`senior-tester.ts#10`.** That question asks what a passing functional suite
never exercised, and the answer is the system under load. `-79` is a catalogue
of mistakes made *while* performance testing, which is a different subject. The
question stays uncited by design.

**The meta-claims are the most useful thing this pass found.** `-69` and `-70`
say that developer beliefs come from personal experience rather than research
and hold only sporadically. They key questions about testing beliefs themselves,
which is the subject this whole bank is about, and no question covers either
yet.

### Pass 9, closing the two reachable gaps, 2026-09-07

QUIZ-169. The `## Uncited by design` list introduced by QUIZ-164 deliberately
left two questions off it, because the ledger had already named a reachable
claim for each. Both are now keyed.

`staff-tester.ts#8`, the token that expires at midnight UTC, keys `-83`. Ambient
state is a flakiness cause in its own right: the clock, randomness APIs and the
environment make a test non-deterministic by construction, and controlling those
APIs detects such tests far more cheaply than rerunning does.

`junior-tester.ts#7`, the renamed private helper, keys `-80` and takes `-85` as
its distractor. The folklore is the belief the scenario contradicts, that
renaming a private helper cannot break a test because tests go through the
public API. About 28% of Java projects contain tests that call non-public
methods directly, and renames are the refactoring most likely to break a suite.

**Correction to earlier prose in this section.** The L4 notes still described
`senior-tester.ts#2` as keying pyramid folklore as its correct answer and
`senior-tester.ts#9` as keying the unsupported `-43`. Passes 5 to 7 fixed both:
`#2` now keys `-17` with "Lost trust" as its answer, and `#9` keys `-50`. The
validator reports no folklore or unsupported claim in a keyed role. Those
paragraphs described a bank that no longer existed.

## Claim ceilings

How many questions one claim may key, where the default of five is wrong.
QUIZ-165. A claim earns a higher number by naming the distinct beliefs it holds,
not by being important.

- `software_testing-14` — 6 — names async wait, concurrency, order dependency and
  test infrastructure as separate causes, plus the pervasiveness itself
- `software_testing-105` — 6 — carries four separately measured figures: the total
  share of developer time, the split across investigation and repair and tooling,
  the cost of an automatic rerun, and the cost of a manual investigation
- `software_testing-08` — 6 — three findings: mutation score beats every coverage
  metric at predicting real fault detection, statement coverage is the weakest of
  them, and the ranking inverts when the outcome is predicting mutation kills
- `software_testing-20` — 7 — four findings: failures cluster rather than occurring
  independently, about 75% of flaky tests sit in a cluster, the mean cluster is
  around thirteen tests, and networking and unstable dependencies predominate
- `software_testing-33` — 6 — three findings: what developers replace, what they
  deliberately do not, and that the line follows architectural role rather than
  difficulty
- `software_testing-36` — 6 — three findings: doubles carry defects of their own,
  they introduce test smells, and a wrong double makes every test using it pass
- `software_testing-50` — 7 — three findings: coverage rises up to threefold, the
  bugs testers find do not move, and the missing part is the oracle rather than
  the inputs
- `software_testing-56` — 6 — two findings and their consequence: the average of 170
  reruns for 95% confidence, and that rerunning is therefore a poor instrument for
  proving stability however cheap each run is

**`software_testing-34` is deliberately not listed.** Six questions key it and it
holds three beliefs: mocks couple test to production, a mock outlives the test it
was written for, and production change forces test change. That is the stacking
this ceiling exists to catch, and it stays a warning until a later pass finds
claims to re-key two of those questions to.

## Uncited by design

Questions that key no claim and never will. QUIZ-164. The rule is that every
question keys a `strong` or `moderate` claim; these are the exceptions, and they
are listed so that a deliberate gap can be told from a question somebody forgot
to key. Anything uncited and absent from this list is now a warning.

A question earns a place here by testing something no empirical finding speaks
to. Vocabulary is the honest case: a candidate who cannot say what a fixture is
will not follow a question about fixture smells, and the quiz has to teach the
word somewhere.

- `junior-tester.ts#2` — the unit against integration boundary is a definition
- `junior-tester.ts#5` — names the term "false positive", not a belief evidence corrects
- `junior-tester.ts#8` — what a fixture is
- `junior-tester.ts#9` — that an unasserted test can still fail by throwing
- `junior-tester.ts#10` — a regression test is missing; `-25` is about selection in CI, a different subject
- `senior-tester.ts#10` — load and performance testing, named as a gap at L1 and unreached after sixteen queries

**Two questions are deliberately not listed**, because a claim for each is
reachable and QUIZ-169 goes after it: `junior-tester.ts#7`, a test coupled to a
renamed private helper with no mock in the scenario, and `staff-tester.ts#8`,
which fails at midnight UTC. Both warn until that pass lands, which is the
warning doing its job.

## Open gaps

### Entry tier brought into scope

`junior-tester.ts` was added to `Banks:` after it became clear that excluding it
meant the evidence base reached almost nobody: the quiz opens on that tier, and
promotion takes two consecutive correct answers per tier, so a candidate needed
four right in a row before a cited question could appear.

Four of its ten questions now key a claim: `#1` to `-21`, `#3` to `-14`, `#4` to
`-40`, `#6` to `-42`. `#4` and `#6` also carry a folklore distractor.

**`junior-tester.ts#6` was rewritten.** Its keyed answer was "mostly unit tests,
which are fast, cheap, and catch most bugs early", which is `-44` verbatim, a
`folklore` claim. The question now keys `-42` (real suites do not hold the
proportions the pyramid prescribes) and the prescription became the distractor.
This is the same defect L4 found in `senior-tester.ts#2` and `staff-tester.ts#10`,
so the entry tier was propagating pyramid folklore as the correct answer.

The remaining six are uncovered, and none should be forced:

- `#2` (unit versus integration), `#8` (what a fixture is) and `#9` (a test with
  no assertion) are definitional. Vocabulary is the right thing to test here and
  no claim speaks to it.
- `#5` (a test fails, nothing changed, production is fine) could be stretched
  onto `-14`, but its answer is the term "false positive", not a belief the
  evidence corrects. Left alone deliberately.
- `#7` (a rename breaks a test coupled to internals) has no claim. `-34` covers
  coupling introduced by *mocks*, and no mock appears in the scenario. A claim
  about tests coupled to implementation detail would be worth a future pass.
- `#10` (a fixed bug returns, a regression test was missing) has no claim. `-25`
  is about regression test *selection and prioritisation* in CI, a different
  subject.

### The in-scope tiers, from the L4 pass

L4 read all thirty in-scope questions across `mid-tester.ts`, `senior-tester.ts`
and `staff-tester.ts` against sixty-four graded claims. **Twelve questions trace
to a claim** and are recorded as seventeen `Questions` rows. **Eighteen do not**,
and are recorded here as prose, because a question resting on folklore,
contested or unsourced material cannot be a row.

### Questions that key something this ledger will not support

**`staff-tester.ts#2` — the retry question, exactly as L1 predicted.** It keys
"track failure patterns, then quarantine and investigate causes" against
`software_testing-18`, which L2 demoted to `contested` after Leinen measured a
rerun at $0.0002 against $5.67 for the investigation it replaces. Worse, its
distractor `e` — "retries are an acceptable permanent solution at this scale" —
is the position `software_testing-47` supports, and it is currently marked wrong.
The scenario is a good one; the key needs moving to `-20` (cluster the causes),
`-49` (a claimed fix is not a fix) or `-56` (95% confidence took 170 reruns).

**`mid-tester.ts#10` — boundary values.** The keyed answer is the empirical claim
that "bugs disproportionately cluster at the edges of valid input ranges".
Sixteen queries have never sourced it. Equivalence partitioning and boundary
values appear throughout `-01`'s sources as a *treatment*, never as a measured
property of where bugs live. This is the single clearest folklore-backed key in
the bank and it is not currently graded, because no claim states it — the honest
next step is a claim to grade, not a rewrite.

**`senior-tester.ts#2` — the ice cream cone.** The symptom in the scenario (400
slow brittle browser tests, an hour of manual re-runs) is real and supported. The
keyed answer's framing is not: it treats the pyramid as the correct shape a suite
has departed from, which is `software_testing-44`, graded folklore, and
`software_testing-42` found five agile projects that match no pyramid at all. Its
distractor `b` invents a "testing trophy pattern, the recommended shape for most
teams". Re-key to the measured harm — feedback time and flakiness — rather than
to the geometry.

**`senior-tester.ts#9` — the E2E trade-off.** Keys "realism and confidence,
traded against slow, expensive, often flaky feedback". That is the claim
`software_testing-43` would make, and `-43` is `unsupported`: its only source is
a large but zero-citation 2026 study. Nothing else in sixteen queries measured
whether E2E buys the confidence it is assumed to buy.

**`mid-tester.ts#5` distractor `b`** — "the CI provider's hardware, since flaky
tests are an infrastructure problem" — is marked wrong, but `-14` lists test
infrastructure among the three dominant root causes and Gruber attributes 28% of
Python flakiness to it. A wrong answer that is a third of the right answer is a
weak distractor. `-19`'s finding, that infrastructure *load* was not correlated,
is the sharper version and would make this a real discrimination.

**`mid-tester.ts#2` — the TDD refactor step.** It keys "move to refactor" as
self-evidently correct. Fucci [79], which is what makes `-51` strong, found
refactoring effort *negatively* associated with both quality and productivity,
and attributed it to mixed refactoring. The question is not wrong, but the
ledger's TDD evidence does not endorse it as cleanly as the question assumes.

### Questions with no claim either way

Nine are definitional and out of this skill's reach — test double taxonomy
(`mid-tester.ts#1`, `#3`), fixture hooks (`#6`), the unit/integration boundary
(`#7`), snapshot testing (`#8`), dependency injection for testability (`#9`),
seams (`senior-tester.ts#6`), property-based testing (`senior-tester.ts#4`) and
load testing (`senior-tester.ts#10`). The last three were named as gaps at L1 and
remain unreached after sixteen queries.

Three more sit outside this area's boundary rather than outside the evidence:
`staff-tester.ts#3` and `#9` (canary releases, testing in production) and `#4`
(distributed race conditions). The `devops` boundary still needs deciding before
either area spends a query on them.

`staff-tester.ts#8` (a test that fails at midnight UTC) has no claim because
`-14` names async wait, order dependency and infrastructure but not dependence on
real system time — Gruber puts time and randomness APIs at 13% of Python
flakiness. **A claim for clock- and randomness-driven flakiness is missing and
would cover a question already in the bank.**

### What the mapping shows about the bank

**Three of thirty questions key one claim.** `software_testing-14` is keyed by
`mid-tester.ts#5`, `senior-tester.ts#7` and `senior-tester.ts#8` — flakiness root
causes, asked three times in three costumes. Meanwhile **forty-five of the
fifty-five keyable claims have no question at all**, which the validator now
reports as warnings.

**The best-covered material is the weakest-tested.** The coverage and mutation
cluster — the most heavily sourced part of this ledger — supports exactly one
question, `senior-tester.ts#3`, which is also the bank's best question: it keys
`-08`, takes partial credit on `-40` (covered but unchecked by any oracle, which
is precisely its scenario) and its distractor `f` is `-41`, graded folklore.
That is the shape every authored question should copy.

**Nothing in the bank tests the two findings most likely to separate a calibrated
practitioner from a confident one:** `-54` (the task predicts quality more
strongly than the technique does) and `-53` (TDD's aggregate effect is small, and
larger in industry than academia). `-45` — that developers believe they test half
their time and test a quarter — is untested and is the most directly
self-assessing claim in the ledger.

### Authored on 2026-08-25 — `staff-tester.ts` only

**`#2` rewritten.** The retry question keyed contested `-18` and marked a true
statement wrong. The scenario is kept and narrowed to a triage decision a staff
engineer actually makes — ten fixes of budget, thousands of tests. It now keys
`-20` (flaky failures cluster; 75% share a root cause with others), takes partial
credit on `-56` (ranking by rerun evidence is defensible and expensive — 170 runs
for 95% confidence), and two of its four distractors are graded folklore, `-65`
and `-66`. The retry position `-47` supports is no longer marked wrong; it is
simply not the best use of ten fixes.

**`#3` replaced.** The canary-purpose question was definitional and sits on the
`devops` side of this ledger's own undecided boundary. `#9` remains as the
production-testing representative and is the better-formed of the two, since it
asks what is traded rather than what a canary is. The replacement keys `-46`
(most CI red is not a defect: 18% of executions fail, 13% of those flaky, 26% of
the non-flaky from broken or obsolete tests), with `-47` as partial credit —
rerunning to sort real from flaky is cheap and right as far as it goes, and
misses obsolete tests entirely — and `-65` as a distractor.

**Two folklore claims were added to make this possible**, `-65` (flakiness is an
infrastructure-capacity problem) and `-66` (a test that has ever flaked should be
deleted or quarantined). Both were searched across three flakiness queries and
not backed: `-19` found infrastructure *load* uncorrelated with flakiness rate,
and Hashemi found over 80% of flaky tests are fixed rather than removed. This is
the L4 finding acted on — folklore, not findings, was the binding constraint.

Uncovered keyable claims fell from 45 to 41. **Eight of the ten staff questions
now trace to a claim.** `#4` (distributed race conditions), `#8` (a test that
fails at midnight UTC) and `#9` are the three that do not, and none of them was
touched: `#8` waits on the missing clock-and-randomness flakiness claim, `#4` and
`#9` on the `devops` boundary. Neither is a defect in the question.

**Form was not addressed.** Hand `staff-tester.ts` to `sharpening-quiz-questions`
before considering this tier done — in both authored questions `c` is the longest
option, which is exactly the guessability tell that skill exists to remove.

### Authored on 2026-08-25 — `senior-tester.ts`

**`#2` rewritten.** The ice cream cone question keyed the pyramid as the shape a
suite had departed from, which is folklore `-44`, and its distractor `b` invented
a "testing trophy pattern". The scenario survives unchanged — 400 brittle browser
tests, 15 unit tests, an hour of re-runs — and the key moves to the measured
harm: `-17`, that flaky suites erode trust until developers discount genuine
failures. Partial credit is `-25`, feedback arriving too late to act on. The
pyramid answer is now distractor `a`, keyed to `-44`, which is where a graded
folklore claim belongs — **the belief that was the answer is now the trap.**

**`#9` replaced.** The E2E trade-off question keyed what `-43` would say, and
`-43` is `unsupported`. The slot now asks what a generation tool taking coverage
from 48% to 91% actually changed, keying `-50` (up to a threefold coverage
increase with no increase in bugs found), with `-07` as partial credit — a bigger
number that is not a quality target — and `-41`, the ~80% gate, as a distractor.
It is the second question in the bank to put `-41` where it belongs.

`-07`, `-17` and `-50` had no question before this pass. Uncovered keyable claims
fell from 41 to 38, and **eight of ten senior questions now trace to a claim.**

Untouched, and not defective: `#4` (property-based testing), `#6` (seams) and
`#10` (load testing) are definitional or sit on gaps sixteen queries never
reached. `#1`, `#3`, `#5`, `#7` and `#8` already traced at L4.

### Authored on 2026-08-25 — `mid-tester.ts`, after one research query

This tier needed research before authoring, as the L4 pass predicted, and the
query changed the answer rather than confirming it.

**`#10` was keying the wrong proposition, and it is not the one it looks like.**
The question asserted that "bugs disproportionately cluster at the edges of valid
input ranges" — a claim about where defects live. What the literature actually
measures is the *technique's* yield: Reid [116] tested equivalence partitioning,
boundary value analysis and random testing exhaustively over each module of a
20 kLOC avionics system and found random testing needed roughly 8 cases to match
EP and roughly 50,000 to match BVA. That is `software_testing-67`, and the
rewritten question keys it — boundary inputs pay off *per test case*. Partial
credit goes to `-01`, which gives that claim its first question after seven
passes: edge inputs catch more, and which technique wins still depends on the
program.

**The distribution claim itself remains unmeasured, and the fault-location
literature points somewhere else entirely.** Faults concentrate in a small
minority of *modules*, persistently across phases and releases, and module size
does not predict which ones — that is `-68`, graded `strong` on two independent
replications [117][118]. Nothing returned measures whether faults concentrate at
input boundaries; the assertion appears in recent BVA papers as a premise, never
as a finding. `-68` has no question yet and is the strongest uncovered claim in
the ledger: "where should the next hour of testing go" is a real senior question
with a counter-intuitive answer, since the obvious proxy — size — is the one that
does not work.

**`#1` replaced.** Stub-versus-mock vocabulary became a question about what
over-mocking costs six months later, keying `-34` (mocks couple tests to
production internals and force edits when behaviour has not changed) with `-33`
as partial credit (infrastructure is worth faking, domain objects rarely are).
Neither of its distractors is graded folklore — the folklore claims this ledger
holds are about coverage, pyramids and flakiness, and none fits mocking. That is
a departure from the rubric's preference, recorded here rather than papered over.

**`#5`'s weakest distractor was re-keyed rather than left.** It blamed "the CI
provider's hardware, since flaky tests are an infrastructure problem", which `-14`
partly endorses by listing test infrastructure among the dominant causes. It now
blames runner *load*, which is `-65` and which `-19` measured as uncorrelated
with flakiness rate. A distractor that was a third right is now cleanly wrong.

Uncovered keyable claims fell from 38 to 36. Five of the tier's ten questions
remain pure vocabulary — `#3`, `#6`, `#7`, `#8`, `#9`. **They are entry-tier
material sitting in the mid tier and no amount of authoring against this ledger
fixes that**; the question is whether the mid tier should be re-scoped, which is
a bank-design decision rather than an evidence one.

### Form pass, 2026-08-25 — `sharpening-quiz-questions` over all three tiers

Run after authoring, as the handoff requires. It changed wording only: no key
moved, no claim changed, and every `Questions` row still holds. Two findings are
worth carrying forward for whoever authors here next.

**Authored questions reintroduced the length tell that the bank had already been
cleaned of.** All five flagged answers were mine, `c` running up to +105% against
the wrong-answer average. Fixed by tightening `c`, never by padding distractors.
All three files now measure 0/10 flagged.

**The `d` slot had a structural leak this ledger's traceability was blind to.** In
the definitional questions, `c` and `d` named the *same term* — two options
saying "a fake", "an integration test", "snapshot testing", "contract testing",
"mutation testing", "property-based testing" against four that said something
else. The answer was inferable from the shape of the option set without reading
the stem. Six `d` slots were rewritten to defensible near-misses in different
terms — a stub rather than a fake, a component test, characterization testing,
a versioned schema, fuzzing.

One of those rewrites improves a claim trace rather than merely preserving it:
`senior-tester.ts#3`'s partial credit is now **checked coverage — which executed
lines an assertion actually observes**, which is what `-40` measures, where the
old wording only restated the key. **An authored question can satisfy this ledger
and still leak its answer through form; the two checks are independent and both
are required.**

### If a later pass authors more questions

Ranked by evidence strength against bank absence, with `-46`/`-47` now spent:
`-53`/`-54` (TDD — the bank still has no TDD question above `mid-tester.ts#2`,
and `-54` is the strongest self-assessment claim in the ledger), `-45`,
`-61`/`-62` (why the coverage number behaves as it does), `-23` (smells arrive at
first commit), `-63` (prioritisation is governed by its constraints).

**`mid-tester.ts` is what remains, and authoring alone cannot finish it.** Five of
its ten questions are test-double and test-level vocabulary — entry-tier material
sitting in the mid tier — and none has a claim to key. Its one outstanding
defect, `#10`, keys the belief that bugs cluster at input boundaries; that belief
needs searching and grading before the question can be re-keyed, whichever way it
lands. **A mid-tier pass should be a short research pass first, then authoring** —
the only place in this area where the one-rung rule and the authoring step meet.

Folklore stands at four claims, and two are already spent twice: `-41` in
`senior-tester.ts#3` and `#9`, `-44` in `senior-tester.ts#2` and
`staff-tester.ts#10`. Reuse across tiers is defensible, but a third appearance of
the same trap in one bank would not be.

**Validator fix applied this pass:** `countQuestions` no longer hard-codes
`rookie.ts`. Entry tiers are now listed per area in `ENTRY_TIERS` and looked up
from the ledger's `Area` field, so `junior-tester.ts` here and `code-reviewer.ts`
in `code_quality` are excluded as scope errors. The `Queries` column in the
research log was also corrected to a per-pass count rather than a running total,
matching `agile.md`; a running total makes the growth check unsatisfiable at L4,
where no queries are run.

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
50. [On factors that impact the relationship between code coverage and test suite effectiveness: a survey](https://consensus.app/papers/details/b9b54a478dd05a82873a2a7939a04cb7/?utm_source=claude_desktop) (Maryam Barani et al., 2023, 4 citations, ICSTW 2023, DOI: 10.1109/icstw58534.2023.00071)
51. [Revisiting the Relationship Between Fault Detection, Test Adequacy Criteria, and Test Set Size](https://consensus.app/papers/details/579d4859d36957b991bf50edc5903cd2/?utm_source=claude_desktop) (Yiqun Chen et al., 2020, 64 citations, ASE 2020, DOI: 10.1145/3324884.3416667)
52. [The influence of size and coverage on test suite effectiveness](https://consensus.app/papers/details/6315869ad630510da35ccad00b763cd6/?utm_source=claude_desktop) (A. Namin et al., 2009, 164 citations, DOI: 10.1145/1572272.1572280)
53. [Experiments on the effectiveness of dataflow- and control-flow-based test adequacy criteria](https://consensus.app/papers/details/b6012d55daea5bba9efc7607c902befb/?utm_source=claude_desktop) (Monica Hutchins et al., 1994, 982 citations, ICSE 1994, DOI: 10.1109/icse.1994.296778)
54. [Effect of test set size and block coverage on the fault detection effectiveness](https://consensus.app/papers/details/df7f445e1bf75050b0b378f007d2c196/?utm_source=claude_desktop) (W. E. Wong et al., 1994, 99 citations, ISSRE 1994, DOI: 10.1109/issre.1994.341379)
55. [The effect of code coverage on fault detection under different testing profiles](https://consensus.app/papers/details/7a9e57b1ab3e5afc982aa9a0df920180/?utm_source=claude_desktop) (Xia Cai et al., 2005, 109 citations, ACM SIGSOFT Software Engineering Notes, DOI: 10.1145/1082983.1083288)
56. [The Risks of Coverage-Directed Test Case Generation](https://consensus.app/papers/details/d109c2b646485830ab3de6ec1c81e7a6/?utm_source=claude_desktop) (Gregory Gay et al., 2015, 104 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2015.2421011)
57. [Measuring and Mitigating Gaps in Structural Testing](https://consensus.app/papers/details/4d085a937a8c5d5395c24c046b9c5631/?utm_source=claude_desktop) (Soneya Binta Hossain et al., 2023, 13 citations, ICSE 2023, DOI: 10.1109/icse48619.2023.00147)
58. [A Brief Survey on Oracle-based Test Adequacy Metrics](https://consensus.app/papers/details/bbd58ae3cc0f516d82e1067d09e0d9fe/?utm_source=claude_desktop) (Soneya Binta Hossain et al., 2022, 1 citations, DOI: 10.48550/arxiv.2212.06118)
59. [Towards Refined Code Coverage: A New Predictive Problem in Software Testing](https://consensus.app/papers/details/e815be714c375763956cf3325168fb27/?utm_source=claude_desktop) (C. Brandt et al., 2025, 2 citations, ICST 2025, DOI: 10.1109/icst62969.2025.10989028)
60. [Investigating faults missed by test suites achieving high code coverage](https://consensus.app/papers/details/bf18fee145ce55b8ba0a0c12ed9e7bf7/?utm_source=claude_desktop) (Amanda Schwartz et al., 2018, 16 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2018.06.024)
61. [Cost of Flaky Tests in Continuous Integration: An Industrial Case Study](https://consensus.app/papers/details/fc119ede8db05a25b2ae82bd40872f70/?utm_source=claude_desktop) (Fabian Leinen et al., 2024, 12 citations, ICST 2024, DOI: 10.1109/icst60714.2024.00037)
62. [An Empirical Study of Flaky Tests in JavaScript](https://consensus.app/papers/details/8d6e6067167d50a69b000dcb1402bded/?utm_source=claude_desktop) (Negar Hashemi et al., 2022, 29 citations, ICSME 2022, DOI: 10.1109/icsme55016.2022.00011)
63. [Root causing flaky tests in a large-scale industrial setting](https://consensus.app/papers/details/1b74f9b231455c80821056fca1b93dd7/?utm_source=claude_desktop) (Wing Lam et al., 2019, 149 citations, ISSTA 2019, DOI: 10.1145/3293882.3330570)
64. [A Study on the Lifecycle of Flaky Tests](https://consensus.app/papers/details/12ebdc71f91455d58249db6525d7b32c/?utm_source=claude_desktop) (Wing Lam et al., 2020, 116 citations, ICSE 2020, DOI: 10.1145/3377811.3381749)
65. [Does Refactoring of Test Smells Induce Fixing Flaky Tests?](https://consensus.app/papers/details/0d1e355516bb5f289ac0308d9cd1807e/?utm_source=claude_desktop) (Fabio Palomba et al., 2017, 112 citations, ICSME 2017, DOI: 10.1109/icsme.2017.12)
66. [What Do Developer-Repaired Flaky Tests Tell Us About the Effectiveness of Automated Flaky Test Detection?](https://consensus.app/papers/details/df7554cd3bd05d1d9600fd995524c79c/?utm_source=claude_desktop) (Owain Parry et al., 2022, 12 citations, IEEE/ACM AST 2022, DOI: 10.1145/3524481.3527227)
67. [Test flakiness' causes, detection, impact and responses: A multivocal review](https://consensus.app/papers/details/d071c6bceade51d889479161f3031de0/?utm_source=claude_desktop) (Amjed Tahir et al., 2023, 16 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2023.111837)
68. [An Empirical Analysis of UI-Based Flaky Tests](https://consensus.app/papers/details/67658ded7bee53a69d0f3d0e150e334b/?utm_source=claude_desktop) (Alan Romano et al., 2021, 55 citations, ICSE 2021, DOI: 10.1109/icse43902.2021.00141)
69. [Test automation pyramid from theory to practice](https://consensus.app/papers/details/f02b8f8b9d895110bb4a9e59f08b6d60/?utm_source=claude_desktop) (Andrei Contan et al., 2018, 21 citations, IEEE AQTR 2018, DOI: 10.1109/aqtr.2018.8402699)
70. [Reframing the Test Pyramid for Digitally Transformed Organizations](https://consensus.app/papers/details/381f5574268d58b9819861df8413bcda/?utm_source=claude_desktop) (N. Radziwill et al., 2020, 3 citations, ArXiv, DOI: 10.48550/arxiv.2011.00655)
71. [An Empirical Study of Defect Detectability and Operational Impact of Component vs. End-to-End Testing in Regulated Banking CI/CD Pipelines](https://consensus.app/papers/details/fce249766d9f5cf0b9e22792e0238bd9/?utm_source=claude_desktop) (Bhaskar Manchuri, 2026, 0 citations, ICAISET 2026, DOI: 10.1109/icaiset66439.2026.11541699)
72. [Augmenting unit test suites from integration tests](https://consensus.app/papers/details/12b9a9b437e45f36bcd381afc2d0823c/?utm_source=claude_desktop) (Katerina Paltoglou et al., 2026, 0 citations, ArXiv, DOI: 10.48550/arxiv.2604.17508)
73. [Developer Testing in the IDE: Patterns, Beliefs, and Behavior](https://consensus.app/papers/details/29c1a8a802c8549387e729b839896bb3/?utm_source=claude_desktop) (M. Beller et al., 2019, 114 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2017.2776152)
74. [On the Effectiveness of Unit Test Automation at Microsoft](https://consensus.app/papers/details/d70885edccd15a839baf024c0d02c88a/?utm_source=claude_desktop) (L. Williams et al., 2009, 58 citations, ISSRE 2009, DOI: 10.1109/issre.2009.32)
75. [Measuring the cost of regression testing in practice: a study of Java projects using continuous integration](https://consensus.app/papers/details/51edf4444f895966b33d543a9ae397e5/?utm_source=claude_desktop) (Adriaan Labuschagne et al., 2017, 100 citations, FSE 2017, DOI: 10.1145/3106237.3106288)
76. [Optimization of Automated and Manual Software Tests in Industrial Practice: A Survey and Historical Analysis](https://consensus.app/papers/details/4ebad6f867955de5a614be829a56203b/?utm_source=claude_desktop) (Roman Haas et al., 2024, 7 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2024.3418191)
77. [Does Automated Unit Test Generation Really Help Software Testers? A Controlled Empirical Study](https://consensus.app/papers/details/9c104d42e79a5037b56b7f59544ae62e/?utm_source=claude_desktop) (Gordon Fraser et al., 2015, 116 citations, ACM TOSEM, DOI: 10.1145/2699688)
78. [A Large-Scale Evaluation of Automated Unit Test Generation Using EvoSuite](https://consensus.app/papers/details/a2dc5ad2f71e52288a3937b54ea77a8e/?utm_source=claude_desktop) (Gordon Fraser et al., 2014, 265 citations, ACM TOSEM, DOI: 10.1145/2685612)
79. [A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?](https://consensus.app/papers/details/ab77b4486d155c40b4f2cb88bffd5374/?utm_source=claude_desktop) (D. Fucci et al., 2016, 84 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2016.2616877)
80. [Realizing quality improvement through test driven development: results and experiences of four industrial teams](https://consensus.app/papers/details/f7a5ddf2bb615b74b0c0a470e72e14ad/?utm_source=claude_desktop) (N. Nagappan et al., 2008, 166 citations, Empirical Software Engineering, DOI: 10.1007/s10664-008-9062-z)
81. [Evaluating the efficacy of test-driven development: industrial case studies](https://consensus.app/papers/details/b33ce352303e52d99223a81b80d2be69/?utm_source=claude_desktop) (Thirumalesh Bhat et al., 2006, 180 citations, DOI: 10.1145/1159733.1159787)
82. [Assessing test-driven development at IBM](https://consensus.app/papers/details/16936548203b52dd8d81eeb06bc4b6d9/?utm_source=claude_desktop) (E. Michael et al., 2003, 260 citations, ICSE 2003, DOI: 10.1109/icse.2003.1201238)
83. [De-Flake Your Tests Automatically Locating Root Causes of Flaky Tests in Code At Google](https://consensus.app/papers/details/3d52f4d36b7a54b883709894dfc773d5/?utm_source=claude_desktop) (Celal Ziftci et al., 2020, 41 citations, Unknown Journal)
84. [So much more than test cases - An industrial study on testing of software units and components](https://consensus.app/papers/details/45ccd00b3d235021bb393e631ee567c5/?utm_source=claude_desktop) (Torvald Mårtensson, 2025, 1 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2025.112479)
85. [Effectiveness for detecting faults within and outside the scope of testing techniques: an independent replication](https://consensus.app/papers/details/44055cc4ca3c53c391dca0d35b0bac1a/?utm_source=claude_desktop) (Cecilia Apa et al., 2013, 14 citations, Empirical Software Engineering, DOI: 10.1007/s10664-013-9267-7)
86. [An empirical evaluation of defect detection techniques](https://consensus.app/papers/details/a8a4863f663253fdaf43d72147a5d9a4/?utm_source=claude_desktop) (M. Roper et al., 1997, 72 citations, Inf. Softw. Technol., DOI: 10.1016/s0950-5849(97)00028-1)
87. [An Empirical Evaluation of Three Defect-Detection Techniques](https://consensus.app/papers/details/65dce98052175187a642875962f43553/?utm_source=claude_desktop) (Erik Kamsties et al., 1995, 168 citations, DOI: 10.1007/3-540-60406-5_25)
88. [Functional Testing, Structural Testing, and Code Reading: What Fault Type Do They Each Detect?](https://consensus.app/papers/details/77e32c3e994453f9b6d233a8d46f9409/?utm_source=claude_desktop) (Natalia Juristo Juzgado et al., 2003, 53 citations, DOI: 10.1007/978-3-540-45143-3_12)
89. [Using Mutation Analysis for Assessing and Comparing Testing Coverage Criteria](https://consensus.app/papers/details/208447b09f6c5cb78a08c0db961fa3e7/?utm_source=claude_desktop) (J. Andrews et al., 2006, 511 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2006.83)
90. [Further empirical studies of test effectiveness](https://consensus.app/papers/details/6204cedf3e765a0799167c805f946535/?utm_source=claude_desktop) (P. Frankl et al., 1998, 162 citations, DOI: 10.1145/288195.288298)
91. [The Effects of Time Constraints on Test Case Prioritization: A Series of Controlled Experiments](https://consensus.app/papers/details/b1b9ecb962a458fb8076262152b8cf38/?utm_source=claude_desktop) (Hyunsook Do et al., 2010, 184 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2010.58)
92. [How Do Static and Dynamic Test Case Prioritization Techniques Perform on Modern Software Systems? An Extensive Study on GitHub Projects](https://consensus.app/papers/details/0df02c833c8758d0839050bf4977d000/?utm_source=claude_desktop) (Qi Luo et al., 2018, 50 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2018.2822270)
93. [Effective Regression Test Case Selection](https://consensus.app/papers/details/57f21f749cd2542fb871f0f6043c94b2/?utm_source=claude_desktop) (Rafaqut Kazmi et al., 2017, 73 citations, ACM Computing Surveys, DOI: 10.1145/3057269)
94. [On the Use of Mutation Faults in Empirical Assessments of Test Case Prioritization Techniques](https://consensus.app/papers/details/af1c91f662a756c2bcdad42cc3e022a8/?utm_source=claude_desktop) (Hyunsook Do et al., 2006, 312 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2006.92)
95. [An Empirical Comparison of Combinatorial Testing, Random Testing and Adaptive Random Testing](https://consensus.app/papers/details/14768a1a408f58a4b9ec797755922cb2/?utm_source=claude_desktop) (Huayao Wu et al., 2020, 54 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2018.2852744)
96. [How does combinatorial testing perform in the real world: an empirical study](https://consensus.app/papers/details/405db445212f5316a5b814ec171e6b1c/?utm_source=claude_desktop) (Linghuan Hu et al., 2020, 29 citations, Empirical Software Engineering, DOI: 10.1007/s10664-019-09799-2)
97. [Investigations of the software testing coupling effect](https://consensus.app/papers/details/65694d22cf6f51b0873b7ed6bb823aac/?utm_source=claude_desktop) (A. Offutt, 1992, 440 citations, ACM TOSEM, DOI: 10.1145/125489.125473)
98. [Cross-Project Flakiness: A Case Study of the OpenStack Ecosystem](https://consensus.app/papers/details/4f92eff53e9155ee813d98253409be49/?utm_source=claude_desktop) (Tao Xiao et al., 2026, 0 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2026.3685588)
99. [Assessing Diffusion and Perception of Test Smells in Scala Projects](https://consensus.app/papers/details/d459a6b43c2152309eee793ca2e7302b/?utm_source=claude_desktop) (Jonas De Bleser et al., 2019, 34 citations, MSR 2019, DOI: 10.1109/msr.2019.00072)
100. [On the diffusion of test smells and their relationship with test code quality of Java projects](https://consensus.app/papers/details/388a931e6b9a5d6c8808b94e01aac680/?utm_source=claude_desktop) (L. Martins et al., 2023, 15 citations, Journal of Software: Evolution and Process, DOI: 10.1002/smr.2532)
101. [Machine learning-based test smell detection](https://consensus.app/papers/details/a82e0370c2d95e96ba636b99fc3d4239/?utm_source=claude_desktop) (Valeria Pontillo et al., 2022, 30 citations, Empirical Software Engineering, DOI: 10.1007/s10664-023-10436-2)
102. [On the use of test smells for prediction of flaky tests](https://consensus.app/papers/details/f6388b6b455d5901907d6480a16ff7cb/?utm_source=claude_desktop) (Bruno Henrique Pachulski Camara et al., 2021, 27 citations, SAST 2021, DOI: 10.1145/3482909.3482916)
103. [How Far Are We from Detecting Flaky Tests? On the Limits of Code-Based Detection](https://consensus.app/papers/details/972d7f8f89c356e394d7c25e083288c1/?utm_source=claude_desktop) (Omer Oktay Gultekin et al., 2026, 0 citations, DOI: 10.48550/arxiv.2607.09345)
104. [The Effects of Test-Driven Development on External Quality and Productivity: A Meta-Analysis](https://consensus.app/papers/details/f0aed334e38b577aa13a8de6d0fc33ae/?utm_source=claude_desktop) (Yahya Rafique et al., 2013, 124 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2012.28)
105. [The effects of test driven development on internal quality, external quality and productivity: A systematic review](https://consensus.app/papers/details/75cbf04a440c52a6ae981b6260306b14/?utm_source=claude_desktop) (Wilson Bissi et al., 2016, 75 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2016.02.004)
106. [A family of experiments on test-driven development](https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop) (Adrián Santos et al., 2020, 30 citations, Empirical Software Engineering, DOI: 10.1007/s10664-020-09895-8)
107. [An industry experiment on the effects of test-driven development on external quality and productivity](https://consensus.app/papers/details/c577bb3641ec5ea8a7f45ff29bd21a8e/?utm_source=claude_desktop) (Ayse Tosun Misirli et al., 2016, 45 citations, Empirical Software Engineering, DOI: 10.1007/s10664-016-9490-0)
108. [Investigating the Impact of Development Task on External Quality in Test-Driven Development: An Industry Experiment](https://consensus.app/papers/details/bcbc49b86be35136996184ce37640b2d/?utm_source=claude_desktop) (A. Tosun et al., 2021, 10 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2019.2949811)
109. [A Controlled Experiment with Novice Developers on the Impact of Task Description Granularity on Software Quality in Test-Driven Development](https://consensus.app/papers/details/8a20508e1a7f51a181c07488ab5447f4/?utm_source=claude_desktop) (Evrim I. Karac et al., 2021, 24 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2019.2920377)
110. [The effect of experience on the test-driven development process](https://consensus.app/papers/details/2e6f6491c37651f8b2c33364fddc859d/?utm_source=claude_desktop) (Matthias M. Müller et al., 2007, 49 citations, Empirical Software Engineering, DOI: 10.1007/s10664-007-9048-2)
111. [Effects of Developer Experience on Learning and Applying Unit Test-Driven Development](https://consensus.app/papers/details/04f378fe355b59abadf18c3012565585/?utm_source=claude_desktop) (R. Latorre, 2014, 37 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2013.2295827)
112. [Impact of test-driven development on productivity, code and tests: A controlled experiment](https://consensus.app/papers/details/37b8343c1f785b66932bfda8e3300afd/?utm_source=claude_desktop) (M. Pancur et al., 2011, 57 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2011.02.002)
113. [Are Students Representatives of Professionals in Software Engineering Experiments?](https://consensus.app/papers/details/d55b639f74ae5f9d8e3cfd9be5b6ea69/?utm_source=claude_desktop) (Iflaah Salman et al., 2015, 351 citations, ICSE 2015, DOI: 10.1109/icse.2015.82)
114. [On the effectiveness of unit tests in test-driven development](https://consensus.app/papers/details/9db4aa3f40115d2baa27e3f2cc428e14/?utm_source=claude_desktop) (Ayse Tosun Misirli et al., 2018, 27 citations, ICSSP 2018, DOI: 10.1145/3202710.3203153)
115. [Experimental Evaluation of Test-Driven Development With Interns Working on a Real Industrial Project](https://consensus.app/papers/details/343ea77010485b73b052b0bdcba449f3/?utm_source=claude_desktop) (B. Papis et al., 2022, 5 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2020.3027522)
116. [An empirical analysis of equivalence partitioning, boundary value analysis and random testing](https://consensus.app/papers/details/c4b556d6429e5dd7bb1cfe43919263fe/?utm_source=claude_desktop) (S. Reid, 1997, 121 citations, Fourth International Software Metrics Symposium, DOI: 10.1109/metric.1997.637166)
117. [A Replicated Quantitative Analysis of Fault Distributions in Complex Software Systems](https://consensus.app/papers/details/9e8e0e4de96554bc8f9639ea431635dc/?utm_source=claude_desktop) (Carina Andersson et al., 2007, 156 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2007.1005)
118. [A Second Replicated Quantitative Analysis of Fault Distributions in Complex Software Systems](https://consensus.app/papers/details/d34a271719a45b9d97ec611e4ea6f3f7/?utm_source=claude_desktop) (Tihana Galinac Grbac et al., 2007, 112 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2012.46)
119. [Belief & Evidence in Empirical Software Engineering](https://consensus.app/papers/details/104791c922f6565db95cf8c38803ecf8/?utm_source=claude_desktop) (Premkumar T. Devanbu et al., 2016, 175 citations, 2016 IEEE/ACM 38th International Conference on Software Engineering (ICSE), DOI: 10.1145/2884781.2884812)
120. [Assessing Practitioner Beliefs about Software Defect Prediction](https://consensus.app/papers/details/bdae7100aa4351a18e8cb614882f5201/?utm_source=claude_desktop) (Shrikanth N. C. et al., 2019, 29 citations, 2020 IEEE/ACM 42nd International Conference on Software Engineering: Software Engineering in Practice (ICSE-SEIP), DOI: 10.1145/3377813.3381367)
121. [Practitioner Evaluations on Software Testing Tools](https://consensus.app/papers/details/e70364cb46d055a8ad041510560c270c/?utm_source=claude_desktop) (Päivi Raulamo-Jurvanen et al., 2019, 16 citations, Proceedings of the 23rd International Conference on Evaluation and Assessment in Software Engineering, DOI: 10.1145/3319008.3319018)
122. [What Types of Defects Are Really Discovered in Code Reviews?](https://consensus.app/papers/details/050d35cb22a15bd7a7e75721290f8d5d/?utm_source=claude_desktop) (M. Mäntylä et al., 2009, 220 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2008.71)
123. [Expectations, outcomes, and challenges of modern code review](https://consensus.app/papers/details/6fc7253ce1565f6b928f40b0b98cafe1/?utm_source=claude_desktop) (Alberto Bacchelli et al., 2013, 876 citations, 2013 35th International Conference on Software Engineering (ICSE), DOI: 10.1109/icse.2013.6606617)
124. [The Impact of Design and Code Reviews on Software Quality: An Empirical Study Based on PSP Data](https://consensus.app/papers/details/1a456709afe9555191f76ae1dca7a75e/?utm_source=claude_desktop) (C. Kemerer et al., 2009, 155 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2009.27)
125. [Perceptions, Expectations, and Challenges in Defect Prediction](https://consensus.app/papers/details/2f08f7bd3e3f5d0d8dd68eae09bd39e0/?utm_source=claude_desktop) (Zhiyuan Wan et al., 2020, 155 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2018.2877678)
126. [Benefits and limitations of automated software testing: Systematic literature review and practitioner survey](https://consensus.app/papers/details/50de02d2d9e55424a3cd6c578ba30d6b/?utm_source=claude_desktop) (D. Rafi et al., 2012, 236 citations, 2012 7th International Workshop on Automation of Software Test (AST), DOI: 10.1109/iwast.2012.6228988)
127. [Investigating developers' perception on software testability and its effects](https://consensus.app/papers/details/1c2e1f00f40c52d2a254b87d0bfa46e4/?utm_source=claude_desktop) (Tushar Sharma et al., 2023, 9 citations, Empirical Software Engineering, DOI: 10.1007/s10664-023-10373-0)
128. [Test case quality: an empirical study on belief and evidence](https://consensus.app/papers/details/d45ff9765afd5ab8a2ec39b43b9079a6/?utm_source=claude_desktop) (Daniel Lucrédio et al., 2023, 0 citations, ArXiv, DOI: 10.48550/arxiv.2307.06410)
129. [Practitioners' Views on Good Software Testing Practices](https://consensus.app/papers/details/8d737d72e7a051b5b0682c9c92d05774/?utm_source=claude_desktop) (Pavneet Singh Kochhar et al., 2019, 53 citations, 2019 IEEE/ACM 41st International Conference on Software Engineering: Software Engineering in Practice (ICSE-SEIP), DOI: 10.1109/icse-seip.2019.00015)
130. [A Taxonomy of Bad Practices in Software Performance Testing: Insights from Gray Literature and Practitioner Validation](https://consensus.app/papers/details/3c1075c9b6625e87a28b73e2bfba4c54/?utm_source=claude_desktop) (S. Di Meglio et al., 2026, 0 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3821538)
131. [Private-Keep Out? Understanding How Developers Account for Code Visibility in Unit Testing](https://consensus.app/papers/details/bf63e3c8bab652bbaa1450722a737954/?utm_source=claude_desktop) (Muhammad Firhard Roslan et al., 2024, 4 citations, 2024 IEEE International Conference on Software Maintenance and Evolution (ICSME), DOI: 10.1109/icsme58944.2024.00037)
132. [Does Refactoring Break Tests and to What Extent?](https://consensus.app/papers/details/f341eb6f99695199842e77f4dfdee33c/?utm_source=claude_desktop) (Yutaro Kashiwa et al., 2021, 14 citations, 2021 IEEE International Conference on Software Maintenance and Evolution (ICSME), DOI: 10.26226/morressier.613b5419842293c031b5b63f)
133. [An empirical investigation into the impact of refactoring on regression testing](https://consensus.app/papers/details/bb92e9e9dd6e5ca09e1bfdfe1d4fb006/?utm_source=claude_desktop) (Napol Rachatasumrit et al., 2012, 77 citations, 2012 28th IEEE International Conference on Software Maintenance (ICSM), DOI: 10.1109/icsm.2012.6405293)
134. [Detecting Flaky Tests by Controlling Nondeterministic API Behavior](https://consensus.app/papers/details/9bccca2ce2255b51a975d2bb6cefc4b7/?utm_source=claude_desktop) (Hengchen Yuan et al., 2026, 0 citations, Proceedings of the ACM on Programming Languages, DOI: 10.1145/3798265)
135. [Detecting flaky tests in probabilistic and machine learning applications](https://consensus.app/papers/details/eb6b3602957f567d8b224a3c08bfc053/?utm_source=claude_desktop) (Saikat Dutta et al., 2020, 81 citations, Proceedings of the 29th ACM SIGSOFT International Symposium on Software Testing and Analysis, DOI: 10.1145/3395363.3397366)
136. [Do Automatic Test Generation Tools Generate Flaky Tests?](https://consensus.app/papers/details/b21e9aec1b6453e2863a8a865074ba39/?utm_source=claude_desktop) (Martin Gruber et al., 2023, 21 citations, 2024 IEEE/ACM 46th International Conference on Software Engineering (ICSE), DOI: 10.1145/3597503.3608138)
137. [Empirical analysis of practitioners' perceptions of test flakiness factors](https://consensus.app/papers/details/2362516b1b0055b79decb179e711c493/?utm_source=claude_desktop) (Azeem Ahmad et al., 2019, 22 citations, Software Testing, DOI: 10.1002/stvr.1791)
138. [Practical Mutation Testing at Scale: A view from Google](https://consensus.app/papers/details/23be5f221a0358acbf9188339b52aac9/?utm_source=claude_desktop) (Goran Petrović et al., 2021, 66 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2021.3107634)
139. [An Industrial Application of Mutation Testing: Lessons, Challenges, and Research Directions](https://consensus.app/papers/details/25e2846417d65857b2b8c8d5a04d008e/?utm_source=claude_desktop) (Goran Petrović et al., 2018, 60 citations, 2018 IEEE International Conference on Software Testing, Verification and Validation Workshops (ICSTW), DOI: 10.1109/icstw.2018.00027)
140. [Mutation Reduction Strategies Considered Harmful](https://consensus.app/papers/details/19b1385eeb3c5454bfbb60f2e3edcc20/?utm_source=claude_desktop) (Rahul Gopinath et al., 2017, 48 citations, IEEE Transactions on Reliability, DOI: 10.1109/tr.2017.2705662)
141. [Evaluation of Mutation Testing in a Nuclear Industry Case Study](https://consensus.app/papers/details/cf494286f26f5aa1a4433d70617831bf/?utm_source=claude_desktop) (Pedro Delgado-Pérez et al., 2018, 25 citations, IEEE Transactions on Reliability, DOI: 10.1109/tr.2018.2864678)
142. [An Empirical Analysis of Build Failures in the Continuous Integration Workflows of Java-Based Open-Source Software](https://consensus.app/papers/details/1d626d46bfd4543d8edc43d754cf96b2/?utm_source=claude_desktop) (T. Rausch et al., 2017, 127 citations, 2017 IEEE/ACM 14th International Conference on Mining Software Repositories (MSR), DOI: 10.1109/msr.2017.54)
143. [Software Batch Testing to Save Build Test Resources and to Reduce Feedback Time](https://consensus.app/papers/details/672a098ca485580397631588384832c7/?utm_source=claude_desktop) (Mohammad Javad Beheshtian et al., 2022, 22 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2021.3070269)
144. [On the Illusion of Success: An Empirical Study of Build Reruns and Silent Failures in Industrial CI](https://consensus.app/papers/details/45ee35e31bb95ac295aabe662f345e7a/?utm_source=claude_desktop) (Henri Aïdasso et al., 2025, 4 citations, ArXiv, DOI: 10.48550/arxiv.2509.14347)
145. [Is this build failure related to my patch? An empirical study of unrelated build failures in continuous integration](https://consensus.app/papers/details/aa3a52cd1f6f5343af257276e9549e57/?utm_source=claude_desktop) (Yonghui Huang et al., 2026, 0 citations, Empirical Software Engineering, DOI: 10.1007/s10664-026-10874-8)
146. [Work practices and challenges in continuous integration: A survey with Travis CI users](https://consensus.app/papers/details/3a65403abc2a5522a8091374a0082f87/?utm_source=claude_desktop) (Gustavo Pinto et al., 2018, 31 citations, Software: Practice and Experience, DOI: 10.1002/spe.2637)
147. [Assertions are strongly correlated with test suite effectiveness](https://consensus.app/papers/details/4c3c2418486c521c9e58ceff90fb735f/?utm_source=claude_desktop) (Yucheng Zhang et al., 2015, 118 citations, Proceedings of the 2015 10th Joint Meeting on Foundations of Software Engineering, DOI: 10.1145/2786805.2786858)
148. [An Empirical Evaluation of Assertions as Oracles](https://consensus.app/papers/details/c4a6f9d0396c5b77aadabf8a2775b6b4/?utm_source=claude_desktop) (Kavir Shrestha et al., 2011, 30 citations, 2011 Fourth IEEE International Conference on Software Testing, Verification and Validation, DOI: 10.1109/icst.2011.50)
149. [Test Oracle Strategies for Model-Based Testing](https://consensus.app/papers/details/63ab370b461f5dd9a99a368988d9be28/?utm_source=claude_desktop) (Nan Li et al., 2017, 75 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2016.2597136)
150. [Revealing Regressions: A Comparative Study of State-Capture Strategies in Validating Program Behavior](https://consensus.app/papers/details/5595215b3f495790a918b724f144c2f3/?utm_source=claude_desktop) (Hang Du et al., 2026, 0 citations, Proceedings of the ACM on Software Engineering, DOI: 10.1145/3797107)
151. [Improving oracle quality by detecting brittle assertions and unused inputs in tests](https://consensus.app/papers/details/6dfe1a392d49507aaf06cfb9113800f3/?utm_source=claude_desktop) (Chen Huo et al., 2014, 58 citations, Proceedings of the 22nd ACM SIGSOFT International Symposium on Foundations of Software Engineering, DOI: 10.1145/2635868.2635917)
152. [Where Tests Fall Short: Empirically Analyzing Oracle Gaps in Covered Code](https://consensus.app/papers/details/e25514b5ff8f5597ac03a7205f630ce1/?utm_source=claude_desktop) (Megan Maton et al., 2025, 1 citations, 2025 ACM/IEEE International Symposium on Empirical Software Engineering and Measurement (ESEM), DOI: 10.1109/esem64174.2025.00063)
153. [Mobile GUI Testing Fragility: A Study on Open-Source Android Applications](https://consensus.app/papers/details/b7f0f2fecd685443a332f15a21fdc482/?utm_source=claude_desktop) (Riccardo Coppola et al., 2019, 35 citations, IEEE Transactions on Reliability, DOI: 10.1109/tr.2018.2869227)
154. [Maintenance of Android Widget-Based GUI Testing: A Taxonomy of Test Case Modification Causes](https://consensus.app/papers/details/6016d122ef7c5c2f8b30834f463dc686/?utm_source=claude_desktop) (Riccardo Coppola et al., 2018, 7 citations, 2018 IEEE International Conference on Software Testing, Verification and Validation Workshops (ICSTW), DOI: 10.1109/icstw.2018.00044)
155. [Maintenance of automated test suites in industry: An empirical study on Visual GUI Testing](https://consensus.app/papers/details/eaad63d0039c5cddab58faa850e7db98/?utm_source=claude_desktop) (Emil Alégroth et al., 2016, 81 citations, Information and Software Technology, DOI: 10.1016/j.infsof.2016.01.012)
156. [Cost of Flaky Tests in Continuous Integration: An Industrial Case Study](https://consensus.app/papers/details/fc119ede8db05a25b2ae82bd40872f70/?utm_source=claude_desktop) (Fabian Leinen et al., 2024, 13 citations, 2024 IEEE Conference on Software Testing, Verification and Validation (ICST), DOI: 10.1109/icst60714.2024.00037)
157. [On the long-term use of visual gui testing in industrial practice: a case study](https://consensus.app/papers/details/9401a7e2f5675e658b204116fe15600d/?utm_source=claude_desktop) (Emil Alégroth et al., 2017, 57 citations, Empirical Software Engineering, DOI: 10.1007/s10664-016-9497-6)
158. [Practical Challenges in Test Environment Management](https://consensus.app/papers/details/244f98b0a7b65e188356534960d7f00c/?utm_source=claude_desktop) (Rudolf Ramler et al., 2014, 6 citations, 2014 IEEE Seventh International Conference on Software Testing, Verification and Validation Workshops, DOI: 10.1109/icstw.2014.41)
159. [Test environments for large-scale software systems, an industrial study of intrinsic and extrinsic success factors](https://consensus.app/papers/details/3dba823d3244591db758afb095c332bc/?utm_source=claude_desktop) (Torvald Mårtensson et al., 2023, 3 citations, Software Testing, Verification and Reliability, DOI: 10.1002/stvr.1839)
160. [Testing Machine Learning Systems in Industry: An Empirical Study](https://consensus.app/papers/details/53ffdf6351e158989431a9b21d08b1c4/?utm_source=claude_desktop) (Jiaqi Guo et al., 2022, 16 citations, 2022 IEEE/ACM 44th International Conference on Software Engineering: Software Engineering in Practice (ICSE-SEIP), DOI: 10.1145/3510457.3513036)
161. [A Survey of Field-based Testing Techniques](https://consensus.app/papers/details/9b5ab8cbbc1e528ea9b2d404df9e8dc6/?utm_source=claude_desktop) (A. Bertolino et al., 2021, 37 citations, ACM Computing Surveys, DOI: 10.1145/3447240)
162. [An Empirical Study on Automated Test Generation Tools for Java: Effectiveness and Challenges](https://consensus.app/papers/details/9ceaaa9709a95b0ebc6430901dd18ae4/?utm_source=claude_desktop) (X. Liu et al., 2024, 9 citations, Journal of Computer Science and Technology, DOI: 10.1007/s11390-023-1935-5)
163. [Do Test and Environmental Complexity Increase Flakiness? An Empirical Study of SAP HANA](https://consensus.app/papers/details/4cb650001bf05f148b6f9eccc3377cb1/?utm_source=claude_desktop) (Alexander Berndt et al., 2024, 6 citations, Proceedings of the 18th ACM/IEEE International Symposium on Empirical Software Engineering and Measurement, DOI: 10.1145/3674805.3695407)
164. [Empirical studies of test-suite reduction](https://consensus.app/papers/details/a653e46c22ab53a5a1029a2e5d046175/?utm_source=claude_desktop) (Gregg Rothermel et al., 2002, 269 citations, Software Testing, Verification and Reliability, DOI: 10.1002/stvr.256)
165. [Evaluating test-suite reduction in real software evolution](https://consensus.app/papers/details/76ffc1c21ecb5be0be3172e1e446215e/?utm_source=claude_desktop) (A. Shi et al., 2018, 39 citations, Proceedings of the 27th ACM SIGSOFT International Symposium on Software Testing and Analysis, DOI: 10.1145/3213846.3213875)
166. [Improving Fault Detection Capability by Selectively Retaining Test Cases during Test Suite Reduction](https://consensus.app/papers/details/7d644faaa6045ecbb927e2376404324b/?utm_source=claude_desktop) (D. Jeffrey et al., 2007, 187 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2007.18)
167. [An empirical study of the effects of test-suite reduction on fault localization](https://consensus.app/papers/details/eb50e5172dee5c8eaee84d7518ec459d/?utm_source=claude_desktop) (Yanbing Yu et al., 2008, 267 citations, 2008 ACM/IEEE 30th International Conference on Software Engineering, DOI: 10.1145/1368088.1368116)
168. [An Empirical Study of JUnit Test-Suite Reduction](https://consensus.app/papers/details/e458638cf9d45e22be9d920671348547/?utm_source=claude_desktop) (Lingming Zhang et al., 2011, 85 citations, 2011 IEEE 22nd International Symposium on Software Reliability Engineering, DOI: 10.1109/issre.2011.26)
169. [Comprehending Test Code: An Empirical Study](https://consensus.app/papers/details/0788658d1a6959e0bf374eb87e5958fc/?utm_source=claude_desktop) (C. S. Yu et al., 2019, 20 citations, 2019 IEEE International Conference on Software Maintenance and Evolution (ICSME), DOI: 10.1109/icsme.2019.00084)
170. [Investigating the readability of test code](https://consensus.app/papers/details/6b7cb9d1e2825cb4b1ac24acfdfecefc/?utm_source=claude_desktop) (Dietmar Winkler et al., 2024, 12 citations, Empirical Software Engineering, DOI: 10.1007/s10664-023-10390-z)
171. [Shorter identifier names take longer to comprehend](https://consensus.app/papers/details/416dc7be214358509fe68b044739aa09/?utm_source=claude_desktop) (Johannes C. Hofmeister et al., 2017, 138 citations, Empirical Software Engineering, DOI: 10.1007/s10664-018-9621-x)
172. [Descriptive Compound Identifier Names Improve Source Code Comprehension](https://consensus.app/papers/details/129014cd7a285020a92a9cefd846bb41/?utm_source=claude_desktop) (Andrea Schankin et al., 2018, 79 citations, 2018 IEEE/ACM 26th International Conference on Program Comprehension (ICPC), DOI: 10.1145/3196321.3196332)
173. [How Developers Choose Names](https://consensus.app/papers/details/f5f8fef92d545326845b5d5aa7a5048b/?utm_source=claude_desktop) (D. Feitelson et al., 2021, 41 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2020.2976920)

### The friction pass over `senior-tester.ts`

All ten questions were still in the prose form: no `setup`, the scenario folded
into the question sentence, stems of 28 to 43 words and displayed options
averaging 10.1 words. A player read roughly 74 words before the options meant
anything. `scripts/question-friction.mjs` flagged 10/10. After conversion the
same file reads 22 to 27 words per question and flags 0/10.

Eight questions were reworded and keep their claim. Two were **replaced in
place**, because neither could reach the friction budget and neither keyed a
claim:

- `#4` was "what is property-based testing called", a pure vocabulary item. It
  now keys `-04` (exploratory testing detects defects at least as efficiently as
  pre-designed cases, with significantly fewer false reports).
- `#6` was "find the seam around a hardcoded `new Date()`". Also vocabulary, and
  its `c` ("a seam") and `d` ("an injection point") collapse into one answer once
  options are cut to three words. It now keys `-51` (the benefit of TDD does not
  come from the test-first ordering; step granularity predicts quality, and
  sequencing does not).

Replacing `#6` leaves the senior tier with no legacy-code question. That is a
deliberate trade, recorded here rather than papered over.

Four references were dropped because the rewritten option no longer carries the
claim: `-07`'s only reference (`#9:d`), `-25`'s `#2:d`, `-41`'s `#9:distractor`
and `-44`'s `#2:distractor`. `-07` is a `strong` claim and is now uncovered
again; it wants a question of its own in a later pass.

`senior-tester.ts#10` stays uncited. It asks what a suite of one-request-at-a-time
functional tests never exercises, and the answer is concurrent demand. No graded
claim speaks to load or performance testing, and bending it onto a coverage or
flakiness claim would be a contrivance.

### The friction pass over `staff-tester.ts`

Same defect as the senior tier and slightly worse: stems of 21 to 48 words, no
`setup` anywhere, displayed options averaging 10.2 words, so roughly 75 words to
read before answering. `scripts/question-friction.mjs` flagged 10/10. After
conversion the file reads 21 to 26 words per question and flags 0/10.

Seven questions were reworded and keep their claims. Three were **replaced in
place**:

- `#4` was the distributed race condition. Its stem ran to 48 words, the longest
  in the bank, and it opened by defining "race condition" before the scenario
  began. That gloss is load-bearing, so the question could not reach the budget.
  It now keys `-38` (end-to-end regression test selection does not transfer to
  microservices, because the traces it depends on stay inside one process), which
  keeps the distributed subject in the slot.
- `#9` was canary releases plus synthetic monitoring, and it spent two sentences
  glossing both terms before asking anything. It now keys `-13` (whether coverage
  predicts fault detection is disputed rather than settled).
- `#6` was the feature-flag combination bug. It needed a gloss of "feature flags"
  and its `c` and `d` collapsed into one answer at three words. It was rewritten
  rather than repurposed, and still keys `-64`: the scenario now states the flag
  states directly, which removes the need for the gloss, and the answer is
  pairwise coverage.

**A correction to the triage that produced this pass.** `#4`, `#6` and `#9` were
all reported as keying no claim. `#6` in fact keyed `-64`, a `strong` claim and
its only reference. The triage was built from a truncated read of this ledger
that stopped at `-59`. Rewriting `#6` in place preserves that coverage; had it
been replaced as triaged, `-64` would have silently gone uncovered.

`staff-tester.ts#8` stays uncited. A test that reads the real clock and so fails
only near a date boundary is a determinism defect, and no graded claim covers
non-determinism from ambient state. Worth a future pass.

`-49` (a claimed flaky-test fix frequently does not reduce the failure rate) was
considered for `#6` and not used, because keeping `-64` covered mattered more. It
remains uncovered and would make a good staff-tier question.
