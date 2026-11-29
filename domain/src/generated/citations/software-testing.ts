// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: software_testing

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "How common is that experience?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-108",
            "claim": "Defining, setting up and maintaining the test environment is a major cost driver in test automation and a recurring source of pitfalls, spanning test management, evolution, configuration and the automation of the environment itself",
            "grade": "moderate",
            "boundary": "A practitioner-facing analysis of challenges rather than a measurement of costs, so it names where the money goes without quantifying it",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Practical Challenges in Test Environment Management",
                    "url": "https://consensus.app/papers/details/244f98b0a7b65e188356534960d7f00c/?utm_source=claude_desktop",
                    "authors": "Rudolf Ramler et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "How common is that outcome?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-49",
            "claim": "Changes developers describe as fixing a flaky test frequently do not reduce that test's failure frequency, so a claimed fix is not evidence of a fix",
            "grade": "moderate",
            "boundary": "Six proprietary projects; \"no reduction\" is measured within a bounded rerun budget",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "A Study on the Lifecycle of Flaky Tests",
                    "url": "https://consensus.app/papers/details/12ebdc71f91455d58249db6525d7b32c/?utm_source=claude_desktop",
                    "authors": "Wing Lam et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How common is that story?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-16",
            "claim": "Most flaky tests are flaky from the moment they are added, so running detectors on newly added and directly modified tests catches around 85% of them",
            "grade": "moderate",
            "boundary": "55 Java projects and two detectors; the other 15% turn flaky through unrelated changes and are missed entirely",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "A large-scale longitudinal study of flaky tests",
                    "url": "https://consensus.app/papers/details/5cd5e4a501c3583a982affe1f59210e1/?utm_source=claude_desktop",
                    "authors": "Wing Lam et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How did belief compare with measurement?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-05",
            "claim": "Developers' perceptions of which testing technique is most effective do not match measured effectiveness, and the mismatch is costly in quality terms",
            "grade": "moderate",
            "boundary": "Perceptions measured in subjects with no prior experience of the techniques; the field evidence is Java and C# IDE users",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "On (Mis)perceptions of testing effectiveness: an empirical study",
                    "url": "https://consensus.app/papers/details/2471233ffcaa5ef780127ef27133fd83/?utm_source=claude_desktop",
                    "authors": "S. Vegas et al.",
                    "year": 2020
                },
                {
                    "n": 73,
                    "title": "Developer Testing in the IDE: Patterns, Beliefs, and Behavior",
                    "url": "https://consensus.app/papers/details/29c1a8a802c8549387e729b839896bb3/?utm_source=claude_desktop",
                    "authors": "M. Beller et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How do they differ from novices?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-55",
            "claim": "Results from subjects inexperienced in TDD do not generalise to practitioners of it: experts conform to the cycle more closely, run shorter cycles and write higher-coverage tests",
            "grade": "moderate",
            "boundary": "Quasi-experiments with small expert samples; experience is measured as exposure, not as demonstrated skill",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "The effect of experience on the test-driven development process",
                    "url": "https://consensus.app/papers/details/2e6f6491c37651f8b2c33364fddc859d/?utm_source=claude_desktop",
                    "authors": "Matthias M. Müller et al.",
                    "year": 2007
                },
                {
                    "n": 111,
                    "title": "Effects of Developer Experience on Learning and Applying Unit Test-Driven Development",
                    "url": "https://consensus.app/papers/details/04f378fe355b59abadf18c3012565585/?utm_source=claude_desktop",
                    "authors": "R. Latorre",
                    "year": 2014
                },
                {
                    "n": 114,
                    "title": "On the effectiveness of unit tests in test-driven development",
                    "url": "https://consensus.app/papers/details/9db4aa3f40115d2baa27e3f2cc428e14/?utm_source=claude_desktop",
                    "authors": "Ayse Tosun Misirli et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How does plain failure history compare?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-26",
            "claim": "History-based prioritisation using failure history alone is effective in CI and frequently matches or beats complex machine-learned models",
            "grade": "moderate",
            "boundary": "Requires a failure history that exists and is stable; new or restructured tests have none, and static techniques compete well on time-aware metrics",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Empirically evaluating readily available information for regression test optimization in continuous integration",
                    "url": "https://consensus.app/papers/details/faaf70458fee58adb60a92387c18fd02/?utm_source=claude_desktop",
                    "authors": "Daniel Elsner et al.",
                    "year": 2021
                },
                {
                    "n": 35,
                    "title": "Test Prioritization in Continuous Integration Environments",
                    "url": "https://consensus.app/papers/details/a4ffb770f51657fb8b51456006bd15fa/?utm_source=claude_desktop",
                    "authors": "Alireza Haghighatkhah et al.",
                    "year": 2018
                },
                {
                    "n": 92,
                    "title": "How Do Static and Dynamic Test Case Prioritization Techniques Perform on Modern Software Systems? An Extensive Study on GitHub Projects",
                    "url": "https://consensus.app/papers/details/0df02c833c8758d0839050bf4977d000/?utm_source=claude_desktop",
                    "authors": "Qi Luo et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How does that compare with other test code?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-103",
            "claim": "End-to-end and GUI test fragility is driven by the interface rather than by the logic: around 70% of the modifications to GUI test methods are induced by GUI changes, and GUI-related causes appear in about 55% of modified test methods",
            "grade": "strong",
            "boundary": "Open-source Android projects across six GUI automation frameworks; the proportions are of modified test methods, and adoption of these frameworks is itself low",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Mobile GUI Testing Fragility: A Study on Open-Source Android Applications",
                    "url": "https://consensus.app/papers/details/b7f0f2fecd685443a332f15a21fdc482/?utm_source=claude_desktop",
                    "authors": "Riccardo Coppola et al.",
                    "year": 2019
                },
                {
                    "n": 154,
                    "title": "Maintenance of Android Widget-Based GUI Testing: A Taxonomy of Test Case Modification Causes",
                    "url": "https://consensus.app/papers/details/6016d122ef7c5c2f8b30834f463dc686/?utm_source=claude_desktop",
                    "authors": "Riccardo Coppola et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How does that compare with picking at random?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-88",
            "claim": "Strategies for choosing which mutants to run barely beat choosing them at random: the theoretical ceiling for improvement over random sampling is about 13%, and no evaluated strategy, including operator selection and stratified sampling, exceeded 5%",
            "grade": "strong",
            "boundary": "Real-world open-source subjects; the comparison is against random sampling of the same size, so it bounds selection strategies rather than mutation testing itself",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Mutation Reduction Strategies Considered Harmful",
                    "url": "https://consensus.app/papers/details/19b1385eeb3c5454bfbb60f2e3edcc20/?utm_source=claude_desktop",
                    "authors": "Rahul Gopinath et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-89",
            "claim": "Choosing the right mutation operators is how a team makes mutation testing affordable",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 140,
                    "title": "Mutation Reduction Strategies Considered Harmful",
                    "url": "https://consensus.app/papers/details/19b1385eeb3c5454bfbb60f2e3edcc20/?utm_source=claude_desktop",
                    "authors": "Rahul Gopinath et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How large is that base?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-75",
            "claim": "The evidence base for test automation's benefits is thinner and more biased than its adoption suggests: benefits are reported from experiments and case studies while limitations come from experience reports, which is publication bias for positive results",
            "grade": "moderate",
            "boundary": "A 2012 systematic review found only 25 papers offering evidence either way, so the imbalance is over a small base",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Benefits and limitations of automated software testing: Systematic literature review and practitioner survey",
                    "url": "https://consensus.app/papers/details/50de02d2d9e55424a3cd6c578ba30d6b/?utm_source=claude_desktop",
                    "authors": "D. Rafi et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "How long does deciding take?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-94",
            "claim": "A legitimate build failure is often unrelated to the change that triggered it, and deciding which it is costs a developer a median of four hours; unrelated test failures account for a fifth of those cases",
            "grade": "moderate",
            "boundary": "77,354 build failures across seven open-source projects; \"unrelated\" is as developers labelled it, which is the judgment being measured",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Is this build failure related to my patch? An empirical study of unrelated build failures in continuous integration",
                    "url": "https://consensus.app/papers/details/aa3a52cd1f6f5343af257276e9549e57/?utm_source=claude_desktop",
                    "authors": "Yonghui Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many actually do?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-45",
            "claim": "Developers substantially over-estimate how much they test: they believe they spend half their time testing and spend about a quarter, half do not run tests in the IDE at all, and TDD is not widely practised",
            "grade": "strong",
            "boundary": "Java and C# in four IDEs, measuring IDE activity — testing that happens in CI or outside the IDE is invisible to it",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Developer Testing in the IDE: Patterns, Beliefs, and Behavior",
                    "url": "https://consensus.app/papers/details/29c1a8a802c8549387e729b839896bb3/?utm_source=claude_desktop",
                    "authors": "M. Beller et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How many causes explain most of them?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-14",
            "claim": "Test flakiness is pervasive across ecosystems and is dominated by a small number of root causes — async wait and concurrency, test order dependency, and test infrastructure",
            "grade": "strong",
            "boundary": "Open-source-dominated samples mined from issues and commits, so proportions reflect what developers recorded",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "An empirical analysis of flaky tests",
                    "url": "https://consensus.app/papers/details/2a95d4714d415879a9847a2c427a8d9a/?utm_source=claude_desktop",
                    "authors": "Q. Luo et al.",
                    "year": 2014
                },
                {
                    "n": 18,
                    "title": "A Survey of Flaky Tests",
                    "url": "https://consensus.app/papers/details/3f5d5d111ba15665b4967ca396d0febd/?utm_source=claude_desktop",
                    "authors": "Owain Parry et al.",
                    "year": 2022
                },
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                },
                {
                    "n": 21,
                    "title": "Test Flakiness Across Programming Languages",
                    "url": "https://consensus.app/papers/details/27e95cbeb3ec5118b63d3911e1124766/?utm_source=claude_desktop",
                    "authors": "Keila Costa et al.",
                    "year": 2023
                },
                {
                    "n": 62,
                    "title": "An Empirical Study of Flaky Tests in JavaScript",
                    "url": "https://consensus.app/papers/details/8d6e6067167d50a69b000dcb1402bded/?utm_source=claude_desktop",
                    "authors": "Negar Hashemi et al.",
                    "year": 2022
                },
                {
                    "n": 63,
                    "title": "Root causing flaky tests in a large-scale industrial setting",
                    "url": "https://consensus.app/papers/details/1b74f9b231455c80821056fca1b93dd7/?utm_source=claude_desktop",
                    "authors": "Wing Lam et al.",
                    "year": 2019
                },
                {
                    "n": 67,
                    "title": "Test flakiness' causes, detection, impact and responses: A multivocal review",
                    "url": "https://consensus.app/papers/details/d071c6bceade51d889479161f3031de0/?utm_source=claude_desktop",
                    "authors": "Amjed Tahir et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many failures are not defects?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-46",
            "claim": "A large share of CI test failures are not defects in the system under test: 18% of test suite executions fail, 13% of those failures are flaky, and 26% of the non-flaky failures come from broken or obsolete tests",
            "grade": "moderate",
            "boundary": "61 Travis CI Java projects; the proportions move with suite maturity and with how aggressively the team prunes tests",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Measuring the cost of regression testing in practice: a study of Java projects using continuous integration",
                    "url": "https://consensus.app/papers/details/51edf4444f895966b33d543a9ae397e5/?utm_source=claude_desktop",
                    "authors": "Adriaan Labuschagne et al.",
                    "year": 2017
                },
                {
                    "n": 84,
                    "title": "So much more than test cases - An industrial study on testing of software units and components",
                    "url": "https://consensus.app/papers/details/45ccd00b3d235021bb393e631ee567c5/?utm_source=claude_desktop",
                    "authors": "Torvald Mårtensson",
                    "year": 2025
                }
            ]
        }
    ],
    "How many green runs suffice?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-56",
            "claim": "Rerunning is an expensive way to establish flakiness: reaching 95% confidence that a passing test is not flaky required an average of 170 reruns",
            "grade": "moderate",
            "boundary": "Python projects; an average across tests whose individual flip rates vary by orders of magnitude",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How many JUnit test classes carry at least one smell?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-21",
            "claim": "Test smells are highly prevalent — around 86% of JUnit test classes carry at least one — and their presence substantially degrades comprehension of both test and production code",
            "grade": "strong",
            "boundary": "A Java/JUnit figure produced by specific detection rules; in Scala with ScalaTest diffusion is low, because the framework removes the fixture smells",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Are test smells really harmful? An empirical study",
                    "url": "https://consensus.app/papers/details/5d9e069a13375a28b7af1eaa739b6607/?utm_source=claude_desktop",
                    "authors": "G. Bavota et al.",
                    "year": 2015
                },
                {
                    "n": 27,
                    "title": "An empirical analysis of the distribution of unit test smells and their impact on software maintenance",
                    "url": "https://consensus.app/papers/details/a39b6d6e35d25a19ab2c4ad8c1412c06/?utm_source=claude_desktop",
                    "authors": "G. Bavota et al.",
                    "year": 2012
                },
                {
                    "n": 99,
                    "title": "Assessing Diffusion and Perception of Test Smells in Scala Projects",
                    "url": "https://consensus.app/papers/details/d459a6b43c2152309eee793ca2e7302b/?utm_source=claude_desktop",
                    "authors": "Jonas De Bleser et al.",
                    "year": 2019
                },
                {
                    "n": 100,
                    "title": "On the diffusion of test smells and their relationship with test code quality of Java projects",
                    "url": "https://consensus.app/papers/details/388a931e6b9a5d6c8808b94e01aac680/?utm_source=claude_desktop",
                    "authors": "L. Martins et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many of the reports are wrong?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-59",
            "claim": "Test smell detection is unreliable: heuristic tools misclassify over 70% of instances and machine-learned detectors do not exceed an average F-measure of 51%",
            "grade": "moderate",
            "boundary": "Four to six smell types on hand-annotated Java datasets; the tools may be accurate on smells nobody measured",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Test smells 20 years later: detectability, validity, and reliability",
                    "url": "https://consensus.app/papers/details/d35bc8a91d2258cc99c0adae558f9e65/?utm_source=claude_desktop",
                    "authors": "Annibale Panichella et al.",
                    "year": 2022
                },
                {
                    "n": 101,
                    "title": "Machine learning-based test smell detection",
                    "url": "https://consensus.app/papers/details/a82e0370c2d95e96ba636b99fc3d4239/?utm_source=claude_desktop",
                    "authors": "Valeria Pontillo et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How many random cases match the groups?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-67",
            "claim": "Boundary inputs find faults at a far higher rate per test case than either equivalence partitioning or random testing: random testing needed roughly 8 cases to match equivalence partitioning and roughly 50,000 to match boundary value analysis",
            "grade": "moderate",
            "boundary": "One 20 kLOC avionics system in Ada, measured exhaustively over each module's input space — tractable only for small numeric domains",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "An empirical analysis of equivalence partitioning, boundary value analysis and random testing",
                    "url": "https://consensus.app/papers/details/c4b556d6429e5dd7bb1cfe43919263fe/?utm_source=claude_desktop",
                    "authors": "S. Reid",
                    "year": 1997
                }
            ]
        }
    ],
    "How many reruns does that take?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-56",
            "claim": "Rerunning is an expensive way to establish flakiness: reaching 95% confidence that a passing test is not flaky required an average of 170 reruns",
            "grade": "moderate",
            "boundary": "Python projects; an average across tests whose individual flip rates vary by orders of magnitude",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How much is mocked?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-35",
            "claim": "Mocking frameworks are used in roughly a quarter of open-source projects that have tests and two-thirds of Apache Java projects, but only a subset of any class's dependencies is ever mocked",
            "grade": "strong",
            "boundary": "Java ecosystems; framework adoption counts do not separate hand-rolled doubles from no doubles at all",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "An Empirical Study on the Usage of Mocking Frameworks in Software Testing",
                    "url": "https://consensus.app/papers/details/6bf594df9f5e5094ba4556c4659fae0a/?utm_source=claude_desktop",
                    "authors": "Shaikh Mostafa et al.",
                    "year": 2014
                },
                {
                    "n": 43,
                    "title": "An empirical study on the usage of mocking frameworks in Apache software foundation",
                    "url": "https://consensus.app/papers/details/f2d2cc281bfe59b2b86077036ea228df/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How much of the problem can that cover?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-20",
            "claim": "Flaky failures cluster rather than occurring independently — roughly 75% of flaky tests belong to a group sharing a root cause — so fixing causes is cheaper than fixing tests individually",
            "grade": "moderate",
            "boundary": "24 Java projects; clusters are found statistically and the shared cause is inferred from stack traces, not confirmed by fixes",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Systemic Flakiness: An Empirical Analysis of Co-Occurring Flaky Test Failures",
                    "url": "https://consensus.app/papers/details/b87a9c9412ad5719a987f0132e8eed13/?utm_source=claude_desktop",
                    "authors": "Owain Parry et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often do they match?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-123",
            "claim": "Two developers asked to name the same thing pick the same name about 7% of the time, yet whichever name is chosen is usually understood by the majority, and naming quality improves measurably when the choice is made as an explicit three-step process",
            "grade": "moderate",
            "boundary": "334 subjects across a sequence of experiments; the quality improvement was judged by two independent judges rather than measured on a task",
            "role": "key",
            "sources": [
                {
                    "n": 173,
                    "title": "How Developers Choose Names",
                    "url": "https://consensus.app/papers/details/f5f8fef92d545326845b5d5aa7a5048b/?utm_source=claude_desktop",
                    "authors": "D. Feitelson et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How often do two developers agree?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-123",
            "claim": "Two developers asked to name the same thing pick the same name about 7% of the time, yet whichever name is chosen is usually understood by the majority, and naming quality improves measurably when the choice is made as an explicit three-step process",
            "grade": "moderate",
            "boundary": "334 subjects across a sequence of experiments; the quality improvement was judged by two independent judges rather than measured on a task",
            "role": "key",
            "sources": [
                {
                    "n": 173,
                    "title": "How Developers Choose Names",
                    "url": "https://consensus.app/papers/details/f5f8fef92d545326845b5d5aa7a5048b/?utm_source=claude_desktop",
                    "authors": "D. Feitelson et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How should you choose them?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-01",
            "claim": "No single defect-detection technique dominates: code reading, functional testing and structural testing find broadly similar numbers of faults, and their relative effectiveness depends on the program and the fault type",
            "grade": "strong",
            "boundary": "Unit-sized programs with seeded faults; the professional/student split decides — code reading led only among professionals",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Comparing the Effectiveness of Software Testing Strategies",
                    "url": "https://consensus.app/papers/details/1f823d200c275fbb9537af3e97ff7fed/?utm_source=claude_desktop",
                    "authors": "V. Basili et al.",
                    "year": 1987
                },
                {
                    "n": 2,
                    "title": "Comparing and combining software defect detection techniques: a replicated empirical study",
                    "url": "https://consensus.app/papers/details/e931567b2dda55df8c77d189ab4e38d8/?utm_source=claude_desktop",
                    "authors": "M. Wood et al.",
                    "year": 1997
                },
                {
                    "n": 4,
                    "title": "A replicated empirical study to evaluate software testing methods",
                    "url": "https://consensus.app/papers/details/8df4831581be5ca1b9f5bf5e8b52a5a8/?utm_source=claude_desktop",
                    "authors": "Sheikh Umar Farooq et al.",
                    "year": 2017
                },
                {
                    "n": 85,
                    "title": "Effectiveness for detecting faults within and outside the scope of testing techniques: an independent replication",
                    "url": "https://consensus.app/papers/details/44055cc4ca3c53c391dca0d35b0bac1a/?utm_source=claude_desktop",
                    "authors": "Cecilia Apa et al.",
                    "year": 2013
                },
                {
                    "n": 86,
                    "title": "An empirical evaluation of defect detection techniques",
                    "url": "https://consensus.app/papers/details/a8a4863f663253fdaf43d72147a5d9a4/?utm_source=claude_desktop",
                    "authors": "M. Roper et al.",
                    "year": 1997
                },
                {
                    "n": 87,
                    "title": "An Empirical Evaluation of Three Defect-Detection Techniques",
                    "url": "https://consensus.app/papers/details/65dce98052175187a642875962f43553/?utm_source=claude_desktop",
                    "authors": "Erik Kamsties et al.",
                    "year": 1995
                },
                {
                    "n": 88,
                    "title": "Functional Testing, Structural Testing, and Code Reading: What Fault Type Do They Each Detect?",
                    "url": "https://consensus.app/papers/details/77e32c3e994453f9b6d233a8d46f9409/?utm_source=claude_desktop",
                    "authors": "Natalia Juristo Juzgado et al.",
                    "year": 2003
                }
            ]
        }
    ],
    "How should you pick the ten?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-20",
            "claim": "Flaky failures cluster rather than occurring independently — roughly 75% of flaky tests belong to a group sharing a root cause — so fixing causes is cheaper than fixing tests individually",
            "grade": "moderate",
            "boundary": "24 Java projects; clusters are found statistically and the shared cause is inferred from stack traces, not confirmed by fixes",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Systemic Flakiness: An Empirical Analysis of Co-Occurring Flaky Test Failures",
                    "url": "https://consensus.app/papers/details/b87a9c9412ad5719a987f0132e8eed13/?utm_source=claude_desktop",
                    "authors": "Owain Parry et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-65",
            "claim": "Test flakiness is chiefly a property of CI hardware and infrastructure capacity rather than of how the tests themselves are written",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-66",
            "claim": "A test that has failed intermittently is untrustworthy and should be deleted or permanently quarantined",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How should you treat the claim?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-49",
            "claim": "Changes developers describe as fixing a flaky test frequently do not reduce that test's failure frequency, so a claimed fix is not evidence of a fix",
            "grade": "moderate",
            "boundary": "Six proprietary projects; \"no reduction\" is measured within a bounded rerun budget",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "A Study on the Lifecycle of Flaky Tests",
                    "url": "https://consensus.app/papers/details/12ebdc71f91455d58249db6525d7b32c/?utm_source=claude_desktop",
                    "authors": "Wing Lam et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How unusual is that suite?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-21",
            "claim": "Test smells are highly prevalent — around 86% of JUnit test classes carry at least one — and their presence substantially degrades comprehension of both test and production code",
            "grade": "strong",
            "boundary": "A Java/JUnit figure produced by specific detection rules; in Scala with ScalaTest diffusion is low, because the framework removes the fixture smells",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Are test smells really harmful? An empirical study",
                    "url": "https://consensus.app/papers/details/5d9e069a13375a28b7af1eaa739b6607/?utm_source=claude_desktop",
                    "authors": "G. Bavota et al.",
                    "year": 2015
                },
                {
                    "n": 27,
                    "title": "An empirical analysis of the distribution of unit test smells and their impact on software maintenance",
                    "url": "https://consensus.app/papers/details/a39b6d6e35d25a19ab2c4ad8c1412c06/?utm_source=claude_desktop",
                    "authors": "G. Bavota et al.",
                    "year": 2012
                },
                {
                    "n": 99,
                    "title": "Assessing Diffusion and Perception of Test Smells in Scala Projects",
                    "url": "https://consensus.app/papers/details/d459a6b43c2152309eee793ca2e7302b/?utm_source=claude_desktop",
                    "authors": "Jonas De Bleser et al.",
                    "year": 2019
                },
                {
                    "n": 100,
                    "title": "On the diffusion of test smells and their relationship with test code quality of Java projects",
                    "url": "https://consensus.app/papers/details/388a931e6b9a5d6c8808b94e01aac680/?utm_source=claude_desktop",
                    "authors": "L. Martins et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Roughly how many are needed?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-67",
            "claim": "Boundary inputs find faults at a far higher rate per test case than either equivalence partitioning or random testing: random testing needed roughly 8 cases to match equivalence partitioning and roughly 50,000 to match boundary value analysis",
            "grade": "moderate",
            "boundary": "One 20 kLOC avionics system in Ada, measured exhaustively over each module's input space — tractable only for small numeric domains",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "An empirical analysis of equivalence partitioning, boundary value analysis and random testing",
                    "url": "https://consensus.app/papers/details/c4b556d6429e5dd7bb1cfe43919263fe/?utm_source=claude_desktop",
                    "authors": "S. Reid",
                    "year": 1997
                }
            ]
        }
    ],
    "Roughly what share is covered?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-82",
            "claim": "Refactoring is a small share of changes and a large share of test churn: refactorings were 8% of atomic changes yet touched 38% of affected tests and were involved in almost half of failing test cases, while only 22% of refactored methods and fields were covered by an existing regression test",
            "grade": "moderate",
            "boundary": "Three open-source Java projects, with refactorings reconstructed by a tool rather than declared by their authors",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "An empirical investigation into the impact of refactoring on regression testing",
                    "url": "https://consensus.app/papers/details/bb92e9e9dd6e5ca09e1bfdfe1d4fb006/?utm_source=claude_desktop",
                    "authors": "Napol Rachatasumrit et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "Roughly what share?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-82",
            "claim": "Refactoring is a small share of changes and a large share of test churn: refactorings were 8% of atomic changes yet touched 38% of affected tests and were involved in almost half of failing test cases, while only 22% of refactored methods and fields were covered by an existing regression test",
            "grade": "moderate",
            "boundary": "Three open-source Java projects, with refactorings reconstructed by a tool rather than declared by their authors",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "An empirical investigation into the impact of refactoring on regression testing",
                    "url": "https://consensus.app/papers/details/bb92e9e9dd6e5ca09e1bfdfe1d4fb006/?utm_source=claude_desktop",
                    "authors": "Napol Rachatasumrit et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What accuracy do the tools reach?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-59",
            "claim": "Test smell detection is unreliable: heuristic tools misclassify over 70% of instances and machine-learned detectors do not exceed an average F-measure of 51%",
            "grade": "moderate",
            "boundary": "Four to six smell types on hand-annotated Java datasets; the tools may be accurate on smells nobody measured",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Test smells 20 years later: detectability, validity, and reliability",
                    "url": "https://consensus.app/papers/details/d35bc8a91d2258cc99c0adae558f9e65/?utm_source=claude_desktop",
                    "authors": "Annibale Panichella et al.",
                    "year": 2022
                },
                {
                    "n": 101,
                    "title": "Machine learning-based test smell detection",
                    "url": "https://consensus.app/papers/details/a82e0370c2d95e96ba636b99fc3d4239/?utm_source=claude_desktop",
                    "authors": "Valeria Pontillo et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What actually predicted the quality gains?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-51",
            "claim": "The benefits attributed to TDD do not come from the test-first ordering: granularity and uniformity of the development steps predict quality and productivity while sequencing does not",
            "grade": "strong",
            "boundary": "Established against an iterative test-last baseline; against a non-iterative or no-unit-test baseline the comparison is untested",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?",
                    "url": "https://consensus.app/papers/details/ab77b4486d155c40b4f2cb88bffd5374/?utm_source=claude_desktop",
                    "authors": "D. Fucci et al.",
                    "year": 2016
                },
                {
                    "n": 106,
                    "title": "A family of experiments on test-driven development",
                    "url": "https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop",
                    "authors": "Adrián Santos et al.",
                    "year": 2020
                },
                {
                    "n": 112,
                    "title": "Impact of test-driven development on productivity, code and tests: A controlled experiment",
                    "url": "https://consensus.app/papers/details/37b8343c1f785b66932bfda8e3300afd/?utm_source=claude_desktop",
                    "authors": "M. Pancur et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What are they checking for?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-93",
            "claim": "A green build is not proof the work was done: 11% of successful jobs are rerun by developers who do not trust them, and silent failures, where a job reports success having skipped part of its tasks, come from artifact operation errors, caching errors and ignored exit codes",
            "grade": "moderate",
            "boundary": "142,387 jobs across 81 industrial projects; the silent-failure categories come from 92 public issues, so the taxonomy is documented rather than measured at scale",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "On the Illusion of Success: An Empirical Study of Build Reruns and Silent Failures in Industrial CI",
                    "url": "https://consensus.app/papers/details/45ee35e31bb95ac295aabe662f345e7a/?utm_source=claude_desktop",
                    "authors": "Henri Aïdasso et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-95",
            "claim": "A build that passes means the change is safe to ship",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 144,
                    "title": "On the Illusion of Success: An Empirical Study of Build Reruns and Silent Failures in Industrial CI",
                    "url": "https://consensus.app/papers/details/45ee35e31bb95ac295aabe662f345e7a/?utm_source=claude_desktop",
                    "authors": "Henri Aïdasso et al.",
                    "year": 2025
                },
                {
                    "n": 146,
                    "title": "Work practices and challenges in continuous integration: A survey with Travis CI users",
                    "url": "https://consensus.app/papers/details/3a65403abc2a5522a8091374a0082f87/?utm_source=claude_desktop",
                    "authors": "Gustavo Pinto et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What are those other findings?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-72",
            "claim": "Roughly three quarters of the defects found in code review do not affect visible functionality: they are evolvability defects that make the code easier to understand and change, which is a benefit execution-based testing cannot deliver at all",
            "grade": "strong",
            "boundary": "Nine industrial C/C++ and 23 student Java reviews, classified by hand; the split is of defects found, not of defects present",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "What Types of Defects Are Really Discovered in Code Reviews?",
                    "url": "https://consensus.app/papers/details/050d35cb22a15bd7a7e75721290f8d5d/?utm_source=claude_desktop",
                    "authors": "M. Mäntylä et al.",
                    "year": 2009
                },
                {
                    "n": 123,
                    "title": "Expectations, outcomes, and challenges of modern code review",
                    "url": "https://consensus.app/papers/details/6fc7253ce1565f6b928f40b0b98cafe1/?utm_source=claude_desktop",
                    "authors": "Alberto Bacchelli et al.",
                    "year": 2013
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-71",
            "claim": "Reviewers say finding defects is the point of code review, and most of what review actually produces is something else",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 122,
                    "title": "What Types of Defects Are Really Discovered in Code Reviews?",
                    "url": "https://consensus.app/papers/details/050d35cb22a15bd7a7e75721290f8d5d/?utm_source=claude_desktop",
                    "authors": "M. Mäntylä et al.",
                    "year": 2009
                },
                {
                    "n": 123,
                    "title": "Expectations, outcomes, and challenges of modern code review",
                    "url": "https://consensus.app/papers/details/6fc7253ce1565f6b928f40b0b98cafe1/?utm_source=claude_desktop",
                    "authors": "Alberto Bacchelli et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What are you looking for?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-101",
            "claim": "An assertion that depends on a value the test does not control is brittle by construction, and both brittle assertions and inputs no assertion ever checks can be found automatically",
            "grade": "moderate",
            "boundary": "Over 4,000 real JUnit tests analysed by dynamic tainting, finding 164 brittle assertions and 1,618 tests with unused inputs",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "Improving oracle quality by detecting brittle assertions and unused inputs in tests",
                    "url": "https://consensus.app/papers/details/6dfe1a392d49507aaf06cfb9113800f3/?utm_source=claude_desktop",
                    "authors": "Chen Huo et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What baseline do you demand?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-88",
            "claim": "Strategies for choosing which mutants to run barely beat choosing them at random: the theoretical ceiling for improvement over random sampling is about 13%, and no evaluated strategy, including operator selection and stratified sampling, exceeded 5%",
            "grade": "strong",
            "boundary": "Real-world open-source subjects; the comparison is against random sampling of the same size, so it bounds selection strategies rather than mutation testing itself",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Mutation Reduction Strategies Considered Harmful",
                    "url": "https://consensus.app/papers/details/19b1385eeb3c5454bfbb60f2e3edcc20/?utm_source=claude_desktop",
                    "authors": "Rahul Gopinath et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-89",
            "claim": "Choosing the right mutation operators is how a team makes mutation testing affordable",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 140,
                    "title": "Mutation Reduction Strategies Considered Harmful",
                    "url": "https://consensus.app/papers/details/19b1385eeb3c5454bfbb60f2e3edcc20/?utm_source=claude_desktop",
                    "authors": "Rahul Gopinath et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What beats rerunning them?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-83",
            "claim": "Ambient state is a flakiness cause in its own right, separate from async wait and order dependency: a test that reads the system clock, a randomness API or the environment is non-deterministic by construction, and controlling those APIs detects such tests more efficiently than rerunning does",
            "grade": "strong",
            "boundary": "Network and randomness APIs account for 13% of Python flakiness; the API-control result is a Java Standard Library technique, and generated tests skew far more to randomness than developer-written ones",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                },
                {
                    "n": 134,
                    "title": "Detecting Flaky Tests by Controlling Nondeterministic API Behavior",
                    "url": "https://consensus.app/papers/details/9bccca2ce2255b51a975d2bb6cefc4b7/?utm_source=claude_desktop",
                    "authors": "Hengchen Yuan et al.",
                    "year": 2026
                },
                {
                    "n": 135,
                    "title": "Detecting flaky tests in probabilistic and machine learning applications",
                    "url": "https://consensus.app/papers/details/eb6b3602957f567d8b224a3c08bfc053/?utm_source=claude_desktop",
                    "authors": "Saikat Dutta et al.",
                    "year": 2020
                },
                {
                    "n": 136,
                    "title": "Do Automatic Test Generation Tools Generate Flaky Tests?",
                    "url": "https://consensus.app/papers/details/b21e9aec1b6453e2863a8a865074ba39/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What breaks first?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-110",
            "claim": "Testing a machine-learning system moves the difficulty into test data collection, entanglement between components and regression in model performance, rather than into executing the tests",
            "grade": "moderate",
            "boundary": "A survey of 87 practitioners plus seven interviews at well-known IT companies; the concerns are reported rather than measured",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "Testing Machine Learning Systems in Industry: An Empirical Study",
                    "url": "https://consensus.app/papers/details/53ffdf6351e158989431a9b21d08b1c4/?utm_source=claude_desktop",
                    "authors": "Jiaqi Guo et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What can go wrong?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-15",
            "claim": "The dominant causes of flakiness differ by language: order dependency dominates in Python while concurrency and async wait dominate in Java and JavaScript",
            "grade": "strong",
            "boundary": "Language is a proxy for what is built in it — Python's order dependency travels with its test frameworks and its workloads",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                },
                {
                    "n": 21,
                    "title": "Test Flakiness Across Programming Languages",
                    "url": "https://consensus.app/papers/details/27e95cbeb3ec5118b63d3911e1124766/?utm_source=claude_desktop",
                    "authors": "Keila Costa et al.",
                    "year": 2023
                },
                {
                    "n": 62,
                    "title": "An Empirical Study of Flaky Tests in JavaScript",
                    "url": "https://consensus.app/papers/details/8d6e6067167d50a69b000dcb1402bded/?utm_source=claude_desktop",
                    "authors": "Negar Hashemi et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What can still order the tests?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-26",
            "claim": "History-based prioritisation using failure history alone is effective in CI and frequently matches or beats complex machine-learned models",
            "grade": "moderate",
            "boundary": "Requires a failure history that exists and is stable; new or restructured tests have none, and static techniques compete well on time-aware metrics",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Empirically evaluating readily available information for regression test optimization in continuous integration",
                    "url": "https://consensus.app/papers/details/faaf70458fee58adb60a92387c18fd02/?utm_source=claude_desktop",
                    "authors": "Daniel Elsner et al.",
                    "year": 2021
                },
                {
                    "n": 35,
                    "title": "Test Prioritization in Continuous Integration Environments",
                    "url": "https://consensus.app/papers/details/a4ffb770f51657fb8b51456006bd15fa/?utm_source=claude_desktop",
                    "authors": "Alireza Haghighatkhah et al.",
                    "year": 2018
                },
                {
                    "n": 92,
                    "title": "How Do Static and Dynamic Test Case Prioritization Techniques Perform on Modern Software Systems? An Extensive Study on GitHub Projects",
                    "url": "https://consensus.app/papers/details/0df02c833c8758d0839050bf4977d000/?utm_source=claude_desktop",
                    "authors": "Qi Luo et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What can that cost you?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-115",
            "claim": "Judged against real failing builds rather than seeded faults, a reduced suite missed every fault the original caught in up to 52% of failed builds, and the traditional reduction metrics were poor predictors of that loss",
            "grade": "strong",
            "boundary": "1,478 failed builds across 32 GitHub projects; a build can carry several faults, so the figure depends on how failures are mapped to faults",
            "role": "key",
            "sources": [
                {
                    "n": 165,
                    "title": "Evaluating test-suite reduction in real software evolution",
                    "url": "https://consensus.app/papers/details/76ffc1c21ecb5be0be3172e1e446215e/?utm_source=claude_desktop",
                    "authors": "A. Shi et al.",
                    "year": 2018
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-118",
            "claim": "A test that covers nothing another test covers is redundant, so removing it costs nothing",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 164,
                    "title": "Empirical studies of test-suite reduction",
                    "url": "https://consensus.app/papers/details/a653e46c22ab53a5a1029a2e5d046175/?utm_source=claude_desktop",
                    "authors": "Gregg Rothermel et al.",
                    "year": 2002
                },
                {
                    "n": 165,
                    "title": "Evaluating test-suite reduction in real software evolution",
                    "url": "https://consensus.app/papers/details/76ffc1c21ecb5be0be3172e1e446215e/?utm_source=claude_desktop",
                    "authors": "A. Shi et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What can that suite still miss?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-90",
            "claim": "A test suite that already satisfies the structural coverage a safety standard requires can still leave faults undetected, and equivalent and duplicate mutants understate the gap until they are removed: a suite that scored 82% scored 92% once trivial compiler equivalence was applied",
            "grade": "moderate",
            "boundary": "One C codebase from the UK nuclear industry; killing the survivors grew the suite by 18%, and the software had no known real faults to validate against",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Evaluation of Mutation Testing in a Nuclear Industry Case Study",
                    "url": "https://consensus.app/papers/details/cf494286f26f5aa1a4433d70617831bf/?utm_source=claude_desktop",
                    "authors": "Pedro Delgado-Pérez et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What can the evidence support?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-81",
            "claim": "Most refactoring operations seldom break tests, and renames are the exception: renaming an attribute or a class has a markedly higher chance of breaking the suite, while adding a parameter or changing a return type takes the most lines to repair",
            "grade": "moderate",
            "boundary": "615,196 test cases; measured on IDE-supported Java refactorings, so a language without that tooling may differ",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Does Refactoring Break Tests and to What Extent?",
                    "url": "https://consensus.app/papers/details/f341eb6f99695199842e77f4dfdee33c/?utm_source=claude_desktop",
                    "authors": "Yutaro Kashiwa et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What can you conclude?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-22",
            "claim": "Test code containing smells is more change- and defect-prone, and the production code exercised by smelly tests is itself more defect-prone",
            "grade": "moderate",
            "boundary": "Correlational: smelly tests may be marking complex production code rather than making it defect-prone",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "On the Relation of Test Smells to Software Code Quality",
                    "url": "https://consensus.app/papers/details/3fa4b4d805b95d3c8d58239e50b439a8/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2018
                },
                {
                    "n": 100,
                    "title": "On the diffusion of test smells and their relationship with test code quality of Java projects",
                    "url": "https://consensus.app/papers/details/388a931e6b9a5d6c8808b94e01aac680/?utm_source=claude_desktop",
                    "authors": "L. Martins et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What can you honestly say?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-61",
            "claim": "The relationship between coverage and fault detection is non-linear and concentrated at the top of the range: detection likelihood rises sharply only as coverage approaches very high levels",
            "grade": "strong",
            "boundary": "Above roughly 90% coverage, and the magnitude of the rise was inconsistent across programs; those levels are hard to reach at all",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Experiments on the effectiveness of dataflow- and control-flow-based test adequacy criteria",
                    "url": "https://consensus.app/papers/details/b6012d55daea5bba9efc7607c902befb/?utm_source=claude_desktop",
                    "authors": "Monica Hutchins et al.",
                    "year": 1994
                },
                {
                    "n": 90,
                    "title": "Further empirical studies of test effectiveness",
                    "url": "https://consensus.app/papers/details/6204cedf3e765a0799167c805f946535/?utm_source=claude_desktop",
                    "authors": "P. Frankl et al.",
                    "year": 1998
                }
            ]
        }
    ],
    "What carries that effect?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-97",
            "claim": "The number of assertions in a test suite correlates strongly with its fault-detection effectiveness, and that factor is what drives the apparent relationship between suite size and effectiveness",
            "grade": "strong",
            "boundary": "6,700 suites composed from 24,000 assertions across five Java projects; assertion count and suite size are correlated with each other, which the analysis separates rather than removes",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Assertions are strongly correlated with test suite effectiveness",
                    "url": "https://consensus.app/papers/details/4c3c2418486c521c9e58ceff90fb735f/?utm_source=claude_desktop",
                    "authors": "Yucheng Zhang et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What catches a defect of that kind?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-03",
            "claim": "Inspection is the better instrument for requirements and design defects while testing is the better instrument for code defects",
            "grade": "moderate",
            "boundary": "A practitioner-facing review of prior work, not a controlled comparison of the two on the same artefacts",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "What do we know about defect detection methods? [software testing]",
                    "url": "https://consensus.app/papers/details/b3575777b64256e48a99a7db48896dda/?utm_source=claude_desktop",
                    "authors": "P. Runeson et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "What category of problem is that?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-108",
            "claim": "Defining, setting up and maintaining the test environment is a major cost driver in test automation and a recurring source of pitfalls, spanning test management, evolution, configuration and the automation of the environment itself",
            "grade": "moderate",
            "boundary": "A practitioner-facing analysis of challenges rather than a measurement of costs, so it names where the money goes without quantifying it",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Practical Challenges in Test Environment Management",
                    "url": "https://consensus.app/papers/details/244f98b0a7b65e188356534960d7f00c/?utm_source=claude_desktop",
                    "authors": "Rudolf Ramler et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What causes most of the changes?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-103",
            "claim": "End-to-end and GUI test fragility is driven by the interface rather than by the logic: around 70% of the modifications to GUI test methods are induced by GUI changes, and GUI-related causes appear in about 55% of modified test methods",
            "grade": "strong",
            "boundary": "Open-source Android projects across six GUI automation frameworks; the proportions are of modified test methods, and adoption of these frameworks is itself low",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Mobile GUI Testing Fragility: A Study on Open-Source Android Applications",
                    "url": "https://consensus.app/papers/details/b7f0f2fecd685443a332f15a21fdc482/?utm_source=claude_desktop",
                    "authors": "Riccardo Coppola et al.",
                    "year": 2019
                },
                {
                    "n": 154,
                    "title": "Maintenance of Android Widget-Based GUI Testing: A Taxonomy of Test Case Modification Causes",
                    "url": "https://consensus.app/papers/details/6016d122ef7c5c2f8b30834f463dc686/?utm_source=claude_desktop",
                    "authors": "Riccardo Coppola et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What changed in developer behaviour?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-10",
            "claim": "Mutation testing deployed at scale changes developer behaviour — developers write more tests and leave fewer surviving mutants — and surviving mutants are coupled with real high-priority faults",
            "grade": "moderate",
            "boundary": "One organisation with a purpose-built mutation service and mutant filtering; no comparison against not deploying it",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Does Mutation Testing Improve Testing Practices?",
                    "url": "https://consensus.app/papers/details/cb90a0681f0959c5b0c8de38e6c5f3c8/?utm_source=claude_desktop",
                    "authors": "Goran R. Petrović et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What combination is supported?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-25",
            "claim": "Regression test selection and prioritisation meaningfully reduce CI feedback time, with reported savings around 84% of test execution time while still triggering roughly 90% of failures",
            "grade": "strong",
            "boundary": "Savings assume a suite big enough that selection pays for itself; only about 39% of the underlying studies are reproducible",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Regression testing minimization, selection and prioritization: a survey",
                    "url": "https://consensus.app/papers/details/63602ac645d956da8f7c20695c2d957f/?utm_source=claude_desktop",
                    "authors": "S. Yoo et al.",
                    "year": 2012
                },
                {
                    "n": 34,
                    "title": "Empirically evaluating readily available information for regression test optimization in continuous integration",
                    "url": "https://consensus.app/papers/details/faaf70458fee58adb60a92387c18fd02/?utm_source=claude_desktop",
                    "authors": "Daniel Elsner et al.",
                    "year": 2021
                },
                {
                    "n": 76,
                    "title": "Optimization of Automated and Manual Software Tests in Industrial Practice: A Survey and Historical Analysis",
                    "url": "https://consensus.app/papers/details/4ebad6f867955de5a614be829a56203b/?utm_source=claude_desktop",
                    "authors": "Roman Haas et al.",
                    "year": 2024
                },
                {
                    "n": 93,
                    "title": "Effective Regression Test Case Selection",
                    "url": "https://consensus.app/papers/details/57f21f749cd2542fb871f0f6043c94b2/?utm_source=claude_desktop",
                    "authors": "Rafaqut Kazmi et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What combines with that?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-29",
            "claim": "Parallelising test execution and prioritising tests are orthogonal optimisations that combine, with cost-aware prioritisation outperforming other techniques under parallel execution",
            "grade": "moderate",
            "boundary": "Cost-aware ordering needs per-test cost data that most projects do not collect",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Parallel Test Prioritization",
                    "url": "https://consensus.app/papers/details/f54731c50c345430bd1ca2be92a85f14/?utm_source=claude_desktop",
                    "authors": "Jianyi Zhou et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What confidence does that give?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-49",
            "claim": "Changes developers describe as fixing a flaky test frequently do not reduce that test's failure frequency, so a claimed fix is not evidence of a fix",
            "grade": "moderate",
            "boundary": "Six proprietary projects; \"no reduction\" is measured within a bounded rerun budget",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "A Study on the Lifecycle of Flaky Tests",
                    "url": "https://consensus.app/papers/details/12ebdc71f91455d58249db6525d7b32c/?utm_source=claude_desktop",
                    "authors": "Wing Lam et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What cuts the wait without new hardware?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-25",
            "claim": "Regression test selection and prioritisation meaningfully reduce CI feedback time, with reported savings around 84% of test execution time while still triggering roughly 90% of failures",
            "grade": "strong",
            "boundary": "Savings assume a suite big enough that selection pays for itself; only about 39% of the underlying studies are reproducible",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Regression testing minimization, selection and prioritization: a survey",
                    "url": "https://consensus.app/papers/details/63602ac645d956da8f7c20695c2d957f/?utm_source=claude_desktop",
                    "authors": "S. Yoo et al.",
                    "year": 2012
                },
                {
                    "n": 34,
                    "title": "Empirically evaluating readily available information for regression test optimization in continuous integration",
                    "url": "https://consensus.app/papers/details/faaf70458fee58adb60a92387c18fd02/?utm_source=claude_desktop",
                    "authors": "Daniel Elsner et al.",
                    "year": 2021
                },
                {
                    "n": 76,
                    "title": "Optimization of Automated and Manual Software Tests in Industrial Practice: A Survey and Historical Analysis",
                    "url": "https://consensus.app/papers/details/4ebad6f867955de5a614be829a56203b/?utm_source=claude_desktop",
                    "authors": "Roman Haas et al.",
                    "year": 2024
                },
                {
                    "n": 93,
                    "title": "Effective Regression Test Case Selection",
                    "url": "https://consensus.app/papers/details/57f21f749cd2542fb871f0f6043c94b2/?utm_source=claude_desktop",
                    "authors": "Rafaqut Kazmi et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What decides between them?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-107",
            "claim": "Finding the covered statements that no oracle observes is a cheap substitute for mutation analysis when locating where a suite falls short: identifying pseudo-tested statements ran in seconds against minutes for dynamic slicing and over an hour for observational slicing, and isolated the code with the lowest mutation scores",
            "grade": "moderate",
            "boundary": "Thirty Java classes from six open-source projects; the three approaches disagree about which statements count as unobserved, so the cheapest is not the most thorough",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Where Tests Fall Short: Empirically Analyzing Oracle Gaps in Covered Code",
                    "url": "https://consensus.app/papers/details/e25514b5ff8f5597ac03a7205f630ce1/?utm_source=claude_desktop",
                    "authors": "Megan Maton et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What decides that?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-47",
            "claim": "Automatically rerunning a failed test costs orders of magnitude less than manually investigating that failure, so retrying can be the economically rational first response even though it fixes nothing",
            "grade": "moderate",
            "boundary": "One project's cost figures; the ratio inverts where reruns are slow or a masked failure is expensive, and reliable rerun-based detection needs far more runs than one",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Cost of Flaky Tests in Continuous Integration: An Industrial Case Study",
                    "url": "https://consensus.app/papers/details/fc119ede8db05a25b2ae82bd40872f70/?utm_source=claude_desktop",
                    "authors": "Fabian Leinen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What decides which one wins?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-63",
            "claim": "Prioritisation is governed by the constraints it runs under: the time budget, the faultiness level and the test granularity determine which technique wins, and static techniques do better than expected on time-aware metrics",
            "grade": "strong",
            "boundary": "Java programs under simulated time budgets; class-level and method-level granularity do not agree on the effectiveness metric",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "The Effects of Time Constraints on Test Case Prioritization: A Series of Controlled Experiments",
                    "url": "https://consensus.app/papers/details/b1b9ecb962a458fb8076262152b8cf38/?utm_source=claude_desktop",
                    "authors": "Hyunsook Do et al.",
                    "year": 2010
                },
                {
                    "n": 92,
                    "title": "How Do Static and Dynamic Test Case Prioritization Techniques Perform on Modern Software Systems? An Extensive Study on GitHub Projects",
                    "url": "https://consensus.app/papers/details/0df02c833c8758d0839050bf4977d000/?utm_source=claude_desktop",
                    "authors": "Qi Luo et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What deserves the closest reading?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-36",
            "claim": "Test doubles can themselves introduce test smells and outright mistakes into test code",
            "grade": "moderate",
            "boundary": "Android applications; several of the mistakes catalogued are specific to that framework's lifecycle",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Use of Test Doubles in Android Testing: An In-Depth Investigation",
                    "url": "https://consensus.app/papers/details/fa9b3062f1ff5070a69c709d2d062390/?utm_source=claude_desktop",
                    "authors": "M. Fazzini et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did deploying it change?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-10",
            "claim": "Mutation testing deployed at scale changes developer behaviour — developers write more tests and leave fewer surviving mutants — and surviving mutants are coupled with real high-priority faults",
            "grade": "moderate",
            "boundary": "One organisation with a purpose-built mutation service and mutant filtering; no comparison against not deploying it",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Does Mutation Testing Improve Testing Practices?",
                    "url": "https://consensus.app/papers/details/cb90a0681f0959c5b0c8de38e6c5f3c8/?utm_source=claude_desktop",
                    "authors": "Goran R. Petrović et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did measurement find?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-77",
            "claim": "Testability smells do not correlate with test smells or with test suite size, and no causal relationship with reported bugs is found, so developers' perspective on them is not supported",
            "grade": "moderate",
            "boundary": "1,115 Java repositories and one detection tool, against a catalogue of four testability smells the authors curated",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Investigating developers' perception on software testability and its effects",
                    "url": "https://consensus.app/papers/details/1c2e1f00f40c52d2a254b87d0bfa46e4/?utm_source=claude_desktop",
                    "authors": "Tushar Sharma et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-76",
            "claim": "Code that is hard to test is buggier, so testability smells predict defects",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 127,
                    "title": "Investigating developers' perception on software testability and its effects",
                    "url": "https://consensus.app/papers/details/1c2e1f00f40c52d2a254b87d0bfa46e4/?utm_source=claude_desktop",
                    "authors": "Tushar Sharma et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did measurement of real developers show?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-45",
            "claim": "Developers substantially over-estimate how much they test: they believe they spend half their time testing and spend about a quarter, half do not run tests in the IDE at all, and TDD is not widely practised",
            "grade": "strong",
            "boundary": "Java and C# in four IDEs, measuring IDE activity — testing that happens in CI or outside the IDE is invisible to it",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Developer Testing in the IDE: Patterns, Beliefs, and Behavior",
                    "url": "https://consensus.app/papers/details/29c1a8a802c8549387e729b839896bb3/?utm_source=claude_desktop",
                    "authors": "M. Beller et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did measurement of such projects find?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-30",
            "claim": "The perceived cost of unit testing is exaggerated relative to its defect-detection benefit in safety-related industrial projects",
            "grade": "moderate",
            "boundary": "Safety-related embedded projects, where an escaped defect is expensive; benefit is counted in defects, not money",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "The Economics of Unit Testing",
                    "url": "https://consensus.app/papers/details/ad30875539dd51c583dfed8c733d8989/?utm_source=claude_desktop",
                    "authors": "M. Ellims et al.",
                    "year": 2006
                },
                {
                    "n": 74,
                    "title": "On the Effectiveness of Unit Test Automation at Microsoft",
                    "url": "https://consensus.app/papers/details/d70885edccd15a839baf024c0d02c88a/?utm_source=claude_desktop",
                    "authors": "L. Williams et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What did one large product measure?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-113",
            "claim": "Complexity does not straightforwardly increase flakiness: distributed tests had a lower flaky failure rate than non-distributed ones, and the relationship between flakiness and the memory or CPU a test needs was inconclusive",
            "grade": "moderate",
            "boundary": "One product over twelve weeks, where average execution time was the strongest correlate at r = 0.79; the surprising results are single-context",
            "role": "key",
            "sources": [
                {
                    "n": 163,
                    "title": "Do Test and Environmental Complexity Increase Flakiness? An Empirical Study of SAP HANA",
                    "url": "https://consensus.app/papers/details/4cb650001bf05f148b6f9eccc3377cb1/?utm_source=claude_desktop",
                    "authors": "Alexander Berndt et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did one product actually measure?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-113",
            "claim": "Complexity does not straightforwardly increase flakiness: distributed tests had a lower flaky failure rate than non-distributed ones, and the relationship between flakiness and the memory or CPU a test needs was inconclusive",
            "grade": "moderate",
            "boundary": "One product over twelve weeks, where average execution time was the strongest correlate at r = 0.79; the surprising results are single-context",
            "role": "key",
            "sources": [
                {
                    "n": 163,
                    "title": "Do Test and Environmental Complexity Increase Flakiness? An Empirical Study of SAP HANA",
                    "url": "https://consensus.app/papers/details/4cb650001bf05f148b6f9eccc3377cb1/?utm_source=claude_desktop",
                    "authors": "Alexander Berndt et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did one product measure?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-113",
            "claim": "Complexity does not straightforwardly increase flakiness: distributed tests had a lower flaky failure rate than non-distributed ones, and the relationship between flakiness and the memory or CPU a test needs was inconclusive",
            "grade": "moderate",
            "boundary": "One product over twelve weeks, where average execution time was the strongest correlate at r = 0.79; the surprising results are single-context",
            "role": "key",
            "sources": [
                {
                    "n": 163,
                    "title": "Do Test and Environmental Complexity Increase Flakiness? An Empirical Study of SAP HANA",
                    "url": "https://consensus.app/papers/details/4cb650001bf05f148b6f9eccc3377cb1/?utm_source=claude_desktop",
                    "authors": "Alexander Berndt et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the check find?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-78",
            "claim": "The characteristics practitioners believe make a good test case are largely unsupported by repository data: of eight belief-derived hypotheses investigated, none found support",
            "grade": "moderate",
            "boundary": "The hypotheses came from a survey of 261 practitioners and were then checked against open-source repositories, so the mismatch may be a measurement gap as much as a wrong belief",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Test case quality: an empirical study on belief and evidence",
                    "url": "https://consensus.app/papers/details/d45ff9765afd5ab8a2ec39b43b9079a6/?utm_source=claude_desktop",
                    "authors": "Daniel Lucrédio et al.",
                    "year": 2023
                },
                {
                    "n": 129,
                    "title": "Practitioners' Views on Good Software Testing Practices",
                    "url": "https://consensus.app/papers/details/8d737d72e7a051b5b0682c9c92d05774/?utm_source=claude_desktop",
                    "authors": "Pavneet Singh Kochhar et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did the comparison find?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-32",
            "claim": "Integration strategy affects defect detection — top-down integration corrected the most defects — while results favoured neither the presence nor the absence of spot unit testing",
            "grade": "moderate",
            "boundary": "Artificial software systems from 1993; no modern replication exists",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "An Empirical Study of Testing and Integration Strategies Using Artificial Software Systems",
                    "url": "https://consensus.app/papers/details/e4be36b130035b67a206d7e9f3a7d02c/?utm_source=claude_desktop",
                    "authors": "Jeffery A. Solheim et al.",
                    "year": 1993
                }
            ]
        }
    ],
    "What did the controlled comparison find?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-04",
            "claim": "Exploratory testing detects defects at least as efficiently as pre-designed test-case-based testing, and produces significantly fewer false defect reports",
            "grade": "moderate",
            "boundary": "One controlled experiment measured per session; says nothing about regression protection over a release",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Defect Detection Efficiency: Test Case Based vs. Exploratory Testing",
                    "url": "https://consensus.app/papers/details/3491c3e7d3b5512cba40221f9a9d838e/?utm_source=claude_desktop",
                    "authors": "Juha Itkonen et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "What did the cost data support?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-105",
            "claim": "Flakiness cost one industrial project about 2.5% of productive developer time, and rerunning is the cheap part: an automatic rerun cost fractions of a cent against several dollars for a manual investigation of the same failure",
            "grade": "moderate",
            "boundary": "One commercial project of about a million lines over five years; the conclusion drawn there was to shift effort from investigation towards automatic reruns, which is context-specific",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Cost of Flaky Tests in Continuous Integration: An Industrial Case Study",
                    "url": "https://consensus.app/papers/details/fc119ede8db05a25b2ae82bd40872f70/?utm_source=claude_desktop",
                    "authors": "Fabian Leinen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the data on hard-to-test classes show?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-77",
            "claim": "Testability smells do not correlate with test smells or with test suite size, and no causal relationship with reported bugs is found, so developers' perspective on them is not supported",
            "grade": "moderate",
            "boundary": "1,115 Java repositories and one detection tool, against a catalogue of four testability smells the authors curated",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Investigating developers' perception on software testability and its effects",
                    "url": "https://consensus.app/papers/details/1c2e1f00f40c52d2a254b87d0bfa46e4/?utm_source=claude_desktop",
                    "authors": "Tushar Sharma et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-76",
            "claim": "Code that is hard to test is buggier, so testability smells predict defects",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 127,
                    "title": "Investigating developers' perception on software testability and its effects",
                    "url": "https://consensus.app/papers/details/1c2e1f00f40c52d2a254b87d0bfa46e4/?utm_source=claude_desktop",
                    "authors": "Tushar Sharma et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the experiment measure?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-04",
            "claim": "Exploratory testing detects defects at least as efficiently as pre-designed test-case-based testing, and produces significantly fewer false defect reports",
            "grade": "moderate",
            "boundary": "One controlled experiment measured per session; says nothing about regression protection over a release",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Defect Detection Efficiency: Test Case Based vs. Exploratory Testing",
                    "url": "https://consensus.app/papers/details/3491c3e7d3b5512cba40221f9a9d838e/?utm_source=claude_desktop",
                    "authors": "Juha Itkonen et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "What did the measurement show?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-121",
            "claim": "Identifiers made of words let developers find defects about 19% faster than single letters or abbreviations, and letters and abbreviations do not differ from each other",
            "grade": "moderate",
            "boundary": "72 professional C# developers locating defects, within-subjects across all three naming styles; the task is defect location rather than general comprehension",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "Shorter identifier names take longer to comprehend",
                    "url": "https://consensus.app/papers/details/416dc7be214358509fe68b044739aa09/?utm_source=claude_desktop",
                    "authors": "Johannes C. Hofmeister et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did those tests record?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-50",
            "claim": "Automated unit test generation raises code coverage dramatically — up to a threefold increase — without increasing the number of bugs testers actually find",
            "grade": "moderate",
            "boundary": "Generated tests without maintained oracles, compared against manual testing under a time limit",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Does Automated Unit Test Generation Really Help Software Testers? A Controlled Empirical Study",
                    "url": "https://consensus.app/papers/details/9c104d42e79a5037b56b7f59544ae62e/?utm_source=claude_desktop",
                    "authors": "Gordon Fraser et al.",
                    "year": 2015
                },
                {
                    "n": 78,
                    "title": "A Large-Scale Evaluation of Automated Unit Test Generation Using EvoSuite",
                    "url": "https://consensus.app/papers/details/a2dc5ad2f71e52288a3937b54ea77a8e/?utm_source=claude_desktop",
                    "authors": "Gordon Fraser et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What differs most likely?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-63",
            "claim": "Prioritisation is governed by the constraints it runs under: the time budget, the faultiness level and the test granularity determine which technique wins, and static techniques do better than expected on time-aware metrics",
            "grade": "strong",
            "boundary": "Java programs under simulated time budgets; class-level and method-level granularity do not agree on the effectiveness metric",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "The Effects of Time Constraints on Test Case Prioritization: A Series of Controlled Experiments",
                    "url": "https://consensus.app/papers/details/b1b9ecb962a458fb8076262152b8cf38/?utm_source=claude_desktop",
                    "authors": "Hyunsook Do et al.",
                    "year": 2010
                },
                {
                    "n": 92,
                    "title": "How Do Static and Dynamic Test Case Prioritization Techniques Perform on Modern Software Systems? An Extensive Study on GitHub Projects",
                    "url": "https://consensus.app/papers/details/0df02c833c8758d0839050bf4977d000/?utm_source=claude_desktop",
                    "authors": "Qi Luo et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What do measured project suites show?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-42",
            "claim": "Real project test suites do not follow the proportions the test pyramid prescribes, and the practitioner literature calls for models better correlated with what industrial projects actually build",
            "grade": "moderate",
            "boundary": "Five agile projects and one Node.js benchmark; describes what suites look like, never whether the shape works",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Test automation pyramid from theory to practice",
                    "url": "https://consensus.app/papers/details/f02b8f8b9d895110bb4a9e59f08b6d60/?utm_source=claude_desktop",
                    "authors": "Andrei Contan et al.",
                    "year": 2018
                },
                {
                    "n": 72,
                    "title": "Augmenting unit test suites from integration tests",
                    "url": "https://consensus.app/papers/details/12b9a9b437e45f36bcd381afc2d0823c/?utm_source=claude_desktop",
                    "authors": "Katerina Paltoglou et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-44",
            "claim": "A suite should be mostly unit tests because that is the shape the test pyramid prescribes",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What do open-source projects show?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-91",
            "claim": "Build failure is dominated by test failures and by recent history: test failures are the largest category, reaching over 80% of failures in some projects, and for most projects more than half of failed builds directly follow another failed build",
            "grade": "strong",
            "boundary": "14 open-source Java projects on Travis CI; the history effect is the strongest factor across every project studied",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "An Empirical Analysis of Build Failures in the Continuous Integration Workflows of Java-Based Open-Source Software",
                    "url": "https://consensus.app/papers/details/1d626d46bfd4543d8edc43d754cf96b2/?utm_source=claude_desktop",
                    "authors": "T. Rausch et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What do practitioners report using?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-39",
            "claim": "Practitioners report unit and end-to-end testing as the most-used microservice testing strategies while also reporting that no dedicated solutions exist for the design, monitoring and testing complexity microservices introduce",
            "grade": "strong",
            "boundary": "Self-reported surveys and a mapping study: this is the perceived state of the tool landscape, not a measured gap",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Design, Monitoring, and Testing of Microservices Systems: The Practitioners' Perspective",
                    "url": "https://consensus.app/papers/details/0629ed5fb2f75284a49e11a08b052928/?utm_source=claude_desktop",
                    "authors": "M. Waseem et al.",
                    "year": 2021
                },
                {
                    "n": 49,
                    "title": "Unveiling the microservices testing methods, challenges, solutions, and solutions gaps: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/3484dadcc0765d1f9d178ff3a2ff5cc2/?utm_source=claude_desktop",
                    "authors": "Mingxuan Hui et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do the accumulated studies find?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-53",
            "claim": "Across the accumulated studies TDD has a small positive effect on external quality and little to no effect on productivity, with both effects larger in industry than in academia and the quality gain growing with task size",
            "grade": "strong",
            "boundary": "A meta-analysis of heterogeneous studies whose control approaches differ; productivity is measured per task, never over a maintenance lifetime",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "The Effects of Test-Driven Development on External Quality and Productivity: A Meta-Analysis",
                    "url": "https://consensus.app/papers/details/f0aed334e38b577aa13a8de6d0fc33ae/?utm_source=claude_desktop",
                    "authors": "Yahya Rafique et al.",
                    "year": 2013
                },
                {
                    "n": 105,
                    "title": "The effects of test driven development on internal quality, external quality and productivity: A systematic review",
                    "url": "https://consensus.app/papers/details/75cbf04a440c52a6ae981b6260306b14/?utm_source=claude_desktop",
                    "authors": "Wilson Bissi et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What do the doubles bring with them?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-36",
            "claim": "Test doubles can themselves introduce test smells and outright mistakes into test code",
            "grade": "moderate",
            "boundary": "Android applications; several of the mistakes catalogued are specific to that framework's lifecycle",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Use of Test Doubles in Android Testing: An In-Depth Investigation",
                    "url": "https://consensus.app/papers/details/fa9b3062f1ff5070a69c709d2d062390/?utm_source=claude_desktop",
                    "authors": "M. Fazzini et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What do the smells measurably cost?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-21",
            "claim": "Test smells are highly prevalent — around 86% of JUnit test classes carry at least one — and their presence substantially degrades comprehension of both test and production code",
            "grade": "strong",
            "boundary": "A Java/JUnit figure produced by specific detection rules; in Scala with ScalaTest diffusion is low, because the framework removes the fixture smells",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Are test smells really harmful? An empirical study",
                    "url": "https://consensus.app/papers/details/5d9e069a13375a28b7af1eaa739b6607/?utm_source=claude_desktop",
                    "authors": "G. Bavota et al.",
                    "year": 2015
                },
                {
                    "n": 27,
                    "title": "An empirical analysis of the distribution of unit test smells and their impact on software maintenance",
                    "url": "https://consensus.app/papers/details/a39b6d6e35d25a19ab2c4ad8c1412c06/?utm_source=claude_desktop",
                    "authors": "G. Bavota et al.",
                    "year": 2012
                },
                {
                    "n": 99,
                    "title": "Assessing Diffusion and Perception of Test Smells in Scala Projects",
                    "url": "https://consensus.app/papers/details/d459a6b43c2152309eee793ca2e7302b/?utm_source=claude_desktop",
                    "authors": "Jonas De Bleser et al.",
                    "year": 2019
                },
                {
                    "n": 100,
                    "title": "On the diffusion of test smells and their relationship with test code quality of Java projects",
                    "url": "https://consensus.app/papers/details/388a931e6b9a5d6c8808b94e01aac680/?utm_source=claude_desktop",
                    "authors": "L. Martins et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What do the studies find about mocks?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-34",
            "claim": "Mocking increases coupling between test and production code; mocks introduced with a test persist for its whole lifetime and force test changes whenever production code changes",
            "grade": "moderate",
            "boundary": "Same Java/Mockito setting; coupling is measured by co-change, not by developer effort or defect escape",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Mock objects for testing java systems",
                    "url": "https://consensus.app/papers/details/9d5bd6153a6b5f23bafac4b9042f5e03/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What do the studies find about that effort?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-24",
            "claim": "Most individual test smell types have only a minimal effect on post-release defects, and current smell-detection rules are widely judged too strict and poorly matched to real maintainability concerns",
            "grade": "moderate",
            "boundary": "Measured through the same detection rules whose accuracy is disputed, so a minimal effect may be a measurement artefact",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Test smells 20 years later: detectability, validity, and reliability",
                    "url": "https://consensus.app/papers/details/d35bc8a91d2258cc99c0adae558f9e65/?utm_source=claude_desktop",
                    "authors": "Annibale Panichella et al.",
                    "year": 2022
                },
                {
                    "n": 31,
                    "title": "The secret life of test smells - an empirical study on test smell evolution and maintenance",
                    "url": "https://consensus.app/papers/details/8678a777a8415f6ab8b734aac2a6f2fa/?utm_source=claude_desktop",
                    "authors": "Dong Jae Kim et al.",
                    "year": 2021
                },
                {
                    "n": 101,
                    "title": "Machine learning-based test smell detection",
                    "url": "https://consensus.app/papers/details/a82e0370c2d95e96ba636b99fc3d4239/?utm_source=claude_desktop",
                    "authors": "Valeria Pontillo et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What do the two scores do?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-11",
            "claim": "Mutation score is not a stable measure: the same test suite and program yield very different mutation scores depending on which mutation operators are used",
            "grade": "moderate",
            "boundary": "Operator sets are researcher-chosen; for control and data-flow criteria mutants still predict real-fault detection",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Mutation Coverage is Not Strongly Correlated with Mutation Coverage",
                    "url": "https://consensus.app/papers/details/9c35d1b1fbb45f40b89de27fa83271b7/?utm_source=claude_desktop",
                    "authors": "Samia Alblwi et al.",
                    "year": 2024
                },
                {
                    "n": 89,
                    "title": "Using Mutation Analysis for Assessing and Comparing Testing Coverage Criteria",
                    "url": "https://consensus.app/papers/details/208447b09f6c5cb78a08c0db961fa3e7/?utm_source=claude_desktop",
                    "authors": "J. Andrews et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "What do they report using most?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-39",
            "claim": "Practitioners report unit and end-to-end testing as the most-used microservice testing strategies while also reporting that no dedicated solutions exist for the design, monitoring and testing complexity microservices introduce",
            "grade": "strong",
            "boundary": "Self-reported surveys and a mapping study: this is the perceived state of the tool landscape, not a measured gap",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Design, Monitoring, and Testing of Microservices Systems: The Practitioners' Perspective",
                    "url": "https://consensus.app/papers/details/0629ed5fb2f75284a49e11a08b052928/?utm_source=claude_desktop",
                    "authors": "M. Waseem et al.",
                    "year": 2021
                },
                {
                    "n": 49,
                    "title": "Unveiling the microservices testing methods, challenges, solutions, and solutions gaps: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/3484dadcc0765d1f9d178ff3a2ff5cc2/?utm_source=claude_desktop",
                    "authors": "Mingxuan Hui et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do those stand-ins add to the tests?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-36",
            "claim": "Test doubles can themselves introduce test smells and outright mistakes into test code",
            "grade": "moderate",
            "boundary": "Android applications; several of the mistakes catalogued are specific to that framework's lifecycle",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Use of Test Doubles in Android Testing: An In-Depth Investigation",
                    "url": "https://consensus.app/papers/details/fa9b3062f1ff5070a69c709d2d062390/?utm_source=claude_desktop",
                    "authors": "M. Fazzini et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What do those tests establish?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-37",
            "claim": "Consumer-driven contract testing establishes syntactic compatibility between independently deployed services and complements rather than replaces the other test levels",
            "grade": "moderate",
            "boundary": "Case studies of teams already committed to the practice; no comparison against comparable teams without it",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "An Empirical Analysis of Microservices Systems Using Consumer-Driven Contract Testing",
                    "url": "https://consensus.app/papers/details/bc2c3fda4b5654da8685565c4a270c38/?utm_source=claude_desktop",
                    "authors": "Hamdy Michael Ayas et al.",
                    "year": 2022
                },
                {
                    "n": 46,
                    "title": "Ensuring Syntactic Interoperability Using Consumer-Driven Contract Testing",
                    "url": "https://consensus.app/papers/details/dc373f1e3277552188deb9c4ee1b1043/?utm_source=claude_desktop",
                    "authors": "Georg-Daniel Schwarz et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do unproductive mutants cost?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-87",
            "claim": "Mutation adequacy is neither practical nor desirable at scale: with unproductive mutants filtered out, mutation testing adds no significant overhead to development, and chasing a perfect mutation score spends effort on mutants that are redundant, equivalent or simply uninteresting",
            "grade": "strong",
            "boundary": "30,000+ developers and 1.9 million change sets across four languages; the cost figures are one organisation's and its tooling is purpose-built",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "An Industrial Application of Mutation Testing: Lessons, Challenges, and Research Directions",
                    "url": "https://consensus.app/papers/details/25e2846417d65857b2b8c8d5a04d008e/?utm_source=claude_desktop",
                    "authors": "Goran Petrović et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What do you expect to change?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-50",
            "claim": "Automated unit test generation raises code coverage dramatically — up to a threefold increase — without increasing the number of bugs testers actually find",
            "grade": "moderate",
            "boundary": "Generated tests without maintained oracles, compared against manual testing under a time limit",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Does Automated Unit Test Generation Really Help Software Testers? A Controlled Empirical Study",
                    "url": "https://consensus.app/papers/details/9c104d42e79a5037b56b7f59544ae62e/?utm_source=claude_desktop",
                    "authors": "Gordon Fraser et al.",
                    "year": 2015
                },
                {
                    "n": 78,
                    "title": "A Large-Scale Evaluation of Automated Unit Test Generation Using EvoSuite",
                    "url": "https://consensus.app/papers/details/a2dc5ad2f71e52288a3937b54ea77a8e/?utm_source=claude_desktop",
                    "authors": "Gordon Fraser et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What do you hand it?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-83",
            "claim": "Ambient state is a flakiness cause in its own right, separate from async wait and order dependency: a test that reads the system clock, a randomness API or the environment is non-deterministic by construction, and controlling those APIs detects such tests more efficiently than rerunning does",
            "grade": "strong",
            "boundary": "Network and randomness APIs account for 13% of Python flakiness; the API-control result is a Java Standard Library technique, and generated tests skew far more to randomness than developer-written ones",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                },
                {
                    "n": 134,
                    "title": "Detecting Flaky Tests by Controlling Nondeterministic API Behavior",
                    "url": "https://consensus.app/papers/details/9bccca2ce2255b51a975d2bb6cefc4b7/?utm_source=claude_desktop",
                    "authors": "Hengchen Yuan et al.",
                    "year": 2026
                },
                {
                    "n": 135,
                    "title": "Detecting flaky tests in probabilistic and machine learning applications",
                    "url": "https://consensus.app/papers/details/eb6b3602957f567d8b224a3c08bfc053/?utm_source=claude_desktop",
                    "authors": "Saikat Dutta et al.",
                    "year": 2020
                },
                {
                    "n": 136,
                    "title": "Do Automatic Test Generation Tools Generate Flaky Tests?",
                    "url": "https://consensus.app/papers/details/b21e9aec1b6453e2863a8a865074ba39/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What do you mutate?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-86",
            "claim": "Mutation testing becomes tractable by changing what is mutated rather than by sampling: mutate only the changed code at review time, filter mutants unlikely to interest a developer, and cap mutants per line, which yields orders of magnitude fewer mutants",
            "grade": "strong",
            "boundary": "Deployed across a two-billion-line codebase, 1,000+ projects and 24,000 developers; the approach assumes a code-review workflow to hang the mutants on",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Practical Mutation Testing at Scale: A view from Google",
                    "url": "https://consensus.app/papers/details/23be5f221a0358acbf9188339b52aac9/?utm_source=claude_desktop",
                    "authors": "Goran Petrović et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What do you need to know first?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-46",
            "claim": "A large share of CI test failures are not defects in the system under test: 18% of test suite executions fail, 13% of those failures are flaky, and 26% of the non-flaky failures come from broken or obsolete tests",
            "grade": "moderate",
            "boundary": "61 Travis CI Java projects; the proportions move with suite maturity and with how aggressively the team prunes tests",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Measuring the cost of regression testing in practice: a study of Java projects using continuous integration",
                    "url": "https://consensus.app/papers/details/51edf4444f895966b33d543a9ae397e5/?utm_source=claude_desktop",
                    "authors": "Adriaan Labuschagne et al.",
                    "year": 2017
                },
                {
                    "n": 84,
                    "title": "So much more than test cases - An industrial study on testing of software units and components",
                    "url": "https://consensus.app/papers/details/45ccd00b3d235021bb393e631ee567c5/?utm_source=claude_desktop",
                    "authors": "Torvald Mårtensson",
                    "year": 2025
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-65",
            "claim": "Test flakiness is chiefly a property of CI hardware and infrastructure capacity rather than of how the tests themselves are written",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does an automatic rerun cost?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-105",
            "claim": "Flakiness cost one industrial project about 2.5% of productive developer time, and rerunning is the cheap part: an automatic rerun cost fractions of a cent against several dollars for a manual investigation of the same failure",
            "grade": "moderate",
            "boundary": "One commercial project of about a million lines over five years; the conclusion drawn there was to shift effort from investigation towards automatic reruns, which is context-specific",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Cost of Flaky Tests in Continuous Integration: An Industrial Case Study",
                    "url": "https://consensus.app/papers/details/fc119ede8db05a25b2ae82bd40872f70/?utm_source=claude_desktop",
                    "authors": "Fabian Leinen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does Arrange-Act-Assert fix here?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-21",
            "claim": "Test smells are highly prevalent — around 86% of JUnit test classes carry at least one — and their presence substantially degrades comprehension of both test and production code",
            "grade": "strong",
            "boundary": "A Java/JUnit figure produced by specific detection rules; in Scala with ScalaTest diffusion is low, because the framework removes the fixture smells",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Are test smells really harmful? An empirical study",
                    "url": "https://consensus.app/papers/details/5d9e069a13375a28b7af1eaa739b6607/?utm_source=claude_desktop",
                    "authors": "G. Bavota et al.",
                    "year": 2015
                },
                {
                    "n": 27,
                    "title": "An empirical analysis of the distribution of unit test smells and their impact on software maintenance",
                    "url": "https://consensus.app/papers/details/a39b6d6e35d25a19ab2c4ad8c1412c06/?utm_source=claude_desktop",
                    "authors": "G. Bavota et al.",
                    "year": 2012
                },
                {
                    "n": 99,
                    "title": "Assessing Diffusion and Perception of Test Smells in Scala Projects",
                    "url": "https://consensus.app/papers/details/d459a6b43c2152309eee793ca2e7302b/?utm_source=claude_desktop",
                    "authors": "Jonas De Bleser et al.",
                    "year": 2019
                },
                {
                    "n": 100,
                    "title": "On the diffusion of test smells and their relationship with test code quality of Java projects",
                    "url": "https://consensus.app/papers/details/388a931e6b9a5d6c8808b94e01aac680/?utm_source=claude_desktop",
                    "authors": "L. Martins et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does better test design buy here?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-104",
            "claim": "GUI test maintenance is cheaper done continuously than in large batches, and writing a new GUI test script costs more than maintaining an existing one",
            "grade": "moderate",
            "boundary": "Two industrial companies using visual GUI testing; the return on investment arrives later the less a company currently spends on manual testing",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "Maintenance of automated test suites in industry: An empirical study on Visual GUI Testing",
                    "url": "https://consensus.app/papers/details/eaad63d0039c5cddab58faa850e7db98/?utm_source=claude_desktop",
                    "authors": "Emil Alégroth et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What does covering all pairs buy?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-64",
            "claim": "Combinatorial testing detects real multi-factor faults in industrial systems and beats random testing where failure rates are low",
            "grade": "strong",
            "boundary": "Needs an input-space model of parameters and constraints; when that information is missing, a large random suite performs comparably at lower cost",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "An Empirical Comparison of Combinatorial Testing, Random Testing and Adaptive Random Testing",
                    "url": "https://consensus.app/papers/details/14768a1a408f58a4b9ec797755922cb2/?utm_source=claude_desktop",
                    "authors": "Huayao Wu et al.",
                    "year": 2020
                },
                {
                    "n": 96,
                    "title": "How does combinatorial testing perform in the real world: an empirical study",
                    "url": "https://consensus.app/papers/details/405db445212f5316a5b814ec171e6b1c/?utm_source=claude_desktop",
                    "authors": "Linghuan Hu et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does each consumer team do?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-37",
            "claim": "Consumer-driven contract testing establishes syntactic compatibility between independently deployed services and complements rather than replaces the other test levels",
            "grade": "moderate",
            "boundary": "Case studies of teams already committed to the practice; no comparison against comparable teams without it",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "An Empirical Analysis of Microservices Systems Using Consumer-Driven Contract Testing",
                    "url": "https://consensus.app/papers/details/bc2c3fda4b5654da8685565c4a270c38/?utm_source=claude_desktop",
                    "authors": "Hamdy Michael Ayas et al.",
                    "year": 2022
                },
                {
                    "n": 46,
                    "title": "Ensuring Syntactic Interoperability Using Consumer-Driven Contract Testing",
                    "url": "https://consensus.app/papers/details/dc373f1e3277552188deb9c4ee1b1043/?utm_source=claude_desktop",
                    "authors": "Georg-Daniel Schwarz et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does fragility research warn about?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-103",
            "claim": "End-to-end and GUI test fragility is driven by the interface rather than by the logic: around 70% of the modifications to GUI test methods are induced by GUI changes, and GUI-related causes appear in about 55% of modified test methods",
            "grade": "strong",
            "boundary": "Open-source Android projects across six GUI automation frameworks; the proportions are of modified test methods, and adoption of these frameworks is itself low",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Mobile GUI Testing Fragility: A Study on Open-Source Android Applications",
                    "url": "https://consensus.app/papers/details/b7f0f2fecd685443a332f15a21fdc482/?utm_source=claude_desktop",
                    "authors": "Riccardo Coppola et al.",
                    "year": 2019
                },
                {
                    "n": 154,
                    "title": "Maintenance of Android Widget-Based GUI Testing: A Taxonomy of Test Case Modification Causes",
                    "url": "https://consensus.app/papers/details/6016d122ef7c5c2f8b30834f463dc686/?utm_source=claude_desktop",
                    "authors": "Riccardo Coppola et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does it actually prove?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-98",
            "claim": "Letting the runtime be the oracle catches under 11% of faults, and embedded runtime assertions catch about 53% of what it misses",
            "grade": "moderate",
            "boundary": "Seven core Java classes and two sample programs against mutation-generated faults; the assertions were written by others, so this is not a best case constructed by the experimenters",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "An Empirical Evaluation of Assertions as Oracles",
                    "url": "https://consensus.app/papers/details/c4a6f9d0396c5b77aadabf8a2775b6b4/?utm_source=claude_desktop",
                    "authors": "Kavir Shrestha et al.",
                    "year": 2011
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-102",
            "claim": "A test that executes the faulty line will catch the fault",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 148,
                    "title": "An Empirical Evaluation of Assertions as Oracles",
                    "url": "https://consensus.app/papers/details/c4a6f9d0396c5b77aadabf8a2775b6b4/?utm_source=claude_desktop",
                    "authors": "Kavir Shrestha et al.",
                    "year": 2011
                },
                {
                    "n": 152,
                    "title": "Where Tests Fall Short: Empirically Analyzing Oracle Gaps in Covered Code",
                    "url": "https://consensus.app/papers/details/e25514b5ff8f5597ac03a7205f630ce1/?utm_source=claude_desktop",
                    "authors": "Megan Maton et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does it prove?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-96",
            "claim": "Developers are not sure what a CI job failure means: inadequate testing is the most common technical reason for build breakage, lack of time the most common social one, and CI creates a false sense of confidence when its results are trusted without asking what they cover",
            "grade": "moderate",
            "boundary": "A survey of 158 CI users, so this is self-reported perception rather than a measurement of the builds themselves",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Work practices and challenges in continuous integration: A survey with Travis CI users",
                    "url": "https://consensus.app/papers/details/3a65403abc2a5522a8091374a0082f87/?utm_source=claude_desktop",
                    "authors": "Gustavo Pinto et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does measured practice draw the line on?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-33",
            "claim": "Developers mock selectively and by architectural role: dependencies that make testing difficult (infrastructure, external services) are mocked, while classes encapsulating domain concepts are deliberately not",
            "grade": "moderate",
            "boundary": "Java open-source plus one industrial case, Mockito-centric; scope-derived bound, no moderator has been tested",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Mock objects for testing java systems",
                    "url": "https://consensus.app/papers/details/9d5bd6153a6b5f23bafac4b9042f5e03/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2018
                },
                {
                    "n": 41,
                    "title": "To Mock or Not to Mock? An Empirical Study on Mocking Practices",
                    "url": "https://consensus.app/papers/details/8dc0aceea0b755c8ad560a3c7cc02cad/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does measured practice leave you with?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-33",
            "claim": "Developers mock selectively and by architectural role: dependencies that make testing difficult (infrastructure, external services) are mocked, while classes encapsulating domain concepts are deliberately not",
            "grade": "moderate",
            "boundary": "Java open-source plus one industrial case, Mockito-centric; scope-derived bound, no moderator has been tested",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Mock objects for testing java systems",
                    "url": "https://consensus.app/papers/details/9d5bd6153a6b5f23bafac4b9042f5e03/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2018
                },
                {
                    "n": 41,
                    "title": "To Mock or Not to Mock? An Empirical Study on Mocking Practices",
                    "url": "https://consensus.app/papers/details/8dc0aceea0b755c8ad560a3c7cc02cad/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does meeting it guarantee?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-90",
            "claim": "A test suite that already satisfies the structural coverage a safety standard requires can still leave faults undetected, and equivalent and duplicate mutants understate the gap until they are removed: a suite that scored 82% scored 92% once trivial compiler equivalence was applied",
            "grade": "moderate",
            "boundary": "One C codebase from the UK nuclear industry; killing the survivors grew the suite by 18%, and the software had no known real faults to validate against",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Evaluation of Mutation Testing in a Nuclear Industry Case Study",
                    "url": "https://consensus.app/papers/details/cf494286f26f5aa1a4433d70617831bf/?utm_source=claude_desktop",
                    "authors": "Pedro Delgado-Pérez et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does move?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-40",
            "claim": "Coverage counts lines executed, not lines checked: even in mature suites a mean of 34 percentage points of covered code is observed by no test oracle, and that gap correlates strongly and negatively with fault detection",
            "grade": "moderate",
            "boundary": "13 Java applications measured against assertion-based oracles; systems checking state by other means are not covered",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Measuring and Mitigating Gaps in Structural Testing",
                    "url": "https://consensus.app/papers/details/4d085a937a8c5d5395c24c046b9c5631/?utm_source=claude_desktop",
                    "authors": "Soneya Binta Hossain et al.",
                    "year": 2023
                },
                {
                    "n": 58,
                    "title": "A Brief Survey on Oracle-based Test Adequacy Metrics",
                    "url": "https://consensus.app/papers/details/bbd58ae3cc0f516d82e1067d09e0d9fe/?utm_source=claude_desktop",
                    "authors": "Soneya Binta Hossain et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does mutation add that branches do not?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-08",
            "claim": "Mutation score predicts real fault-detection capability better than any code coverage metric, with statement coverage the weakest of the metrics compared",
            "grade": "moderate",
            "boundary": "The outcome variable decides: mutation score wins at predicting real-defect detection, statement coverage wins at predicting mutation kills",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Assessing Effectiveness of Test Suites: What Do We Know and What Should We Do?",
                    "url": "https://consensus.app/papers/details/f82aa85d22b15a7f8e89c6efbeec17c8/?utm_source=claude_desktop",
                    "authors": "Peng Zhang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Understanding the Potentially Confounding Effect of Test Suite Size in Test Effectiveness Evaluation",
                    "url": "https://consensus.app/papers/details/1b507b9a4f9d58ccb2e5cc3a1476b67b/?utm_source=claude_desktop",
                    "authors": "Zeyu Lu et al.",
                    "year": 2025
                },
                {
                    "n": 51,
                    "title": "Revisiting the Relationship Between Fault Detection, Test Adequacy Criteria, and Test Set Size",
                    "url": "https://consensus.app/papers/details/579d4859d36957b991bf50edc5903cd2/?utm_source=claude_desktop",
                    "authors": "Yiqun Chen et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does mutation reveal there?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-90",
            "claim": "A test suite that already satisfies the structural coverage a safety standard requires can still leave faults undetected, and equivalent and duplicate mutants understate the gap until they are removed: a suite that scored 82% scored 92% once trivial compiler equivalence was applied",
            "grade": "moderate",
            "boundary": "One C codebase from the UK nuclear industry; killing the survivors grew the suite by 18%, and the software had no known real faults to validate against",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Evaluation of Mutation Testing in a Nuclear Industry Case Study",
                    "url": "https://consensus.app/papers/details/cf494286f26f5aa1a4433d70617831bf/?utm_source=claude_desktop",
                    "authors": "Pedro Delgado-Pérez et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does pairwise coverage miss?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-64",
            "claim": "Combinatorial testing detects real multi-factor faults in industrial systems and beats random testing where failure rates are low",
            "grade": "strong",
            "boundary": "Needs an input-space model of parameters and constraints; when that information is missing, a large random suite performs comparably at lower cost",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "An Empirical Comparison of Combinatorial Testing, Random Testing and Adaptive Random Testing",
                    "url": "https://consensus.app/papers/details/14768a1a408f58a4b9ec797755922cb2/?utm_source=claude_desktop",
                    "authors": "Huayao Wu et al.",
                    "year": 2020
                },
                {
                    "n": 96,
                    "title": "How does combinatorial testing perform in the real world: an empirical study",
                    "url": "https://consensus.app/papers/details/405db445212f5316a5b814ec171e6b1c/?utm_source=claude_desktop",
                    "authors": "Linghuan Hu et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does refactoring the smell do?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-48",
            "claim": "Flakiness and test smells overlap causally: 54% of flaky tests contained a test smell capable of causing the flakiness, and refactoring the smell removed the flakiness in each of those cases",
            "grade": "moderate",
            "boundary": "Three specific smells across 18 Java systems; 54% is the co-occurrence rate, not a general cure rate",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Does Refactoring of Test Smells Induce Fixing Flaky Tests?",
                    "url": "https://consensus.app/papers/details/0d1e355516bb5f289ac0308d9cd1807e/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2017
                },
                {
                    "n": 102,
                    "title": "On the use of test smells for prediction of flaky tests",
                    "url": "https://consensus.app/papers/details/f6388b6b455d5901907d6480a16ff7cb/?utm_source=claude_desktop",
                    "authors": "Bruno Henrique Pachulski Camara et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does size predict?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-68",
            "claim": "Faults concentrate in a small minority of modules and that concentration persists across test phases and releases, while module size does not predict which modules they are",
            "grade": "strong",
            "boundary": "Telecommunications and industrial systems across two independent replications; the pattern establishes that concentration exists, not how to find it in advance",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "A Replicated Quantitative Analysis of Fault Distributions in Complex Software Systems",
                    "url": "https://consensus.app/papers/details/9e8e0e4de96554bc8f9639ea431635dc/?utm_source=claude_desktop",
                    "authors": "Carina Andersson et al.",
                    "year": 2007
                },
                {
                    "n": 118,
                    "title": "A Second Replicated Quantitative Analysis of Fault Distributions in Complex Software Systems",
                    "url": "https://consensus.app/papers/details/d34a271719a45b9d97ec611e4ea6f3f7/?utm_source=claude_desktop",
                    "authors": "Tihana Galinac Grbac et al.",
                    "year": 2007
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-74",
            "claim": "Larger files are the defect-prone ones, so file size is where to aim quality effort",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 125,
                    "title": "Perceptions, Expectations, and Challenges in Defect Prediction",
                    "url": "https://consensus.app/papers/details/2f08f7bd3e3f5d0d8dd68eae09bd39e0/?utm_source=claude_desktop",
                    "authors": "Zhiyuan Wan et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does that change?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-121",
            "claim": "Identifiers made of words let developers find defects about 19% faster than single letters or abbreviations, and letters and abbreviations do not differ from each other",
            "grade": "moderate",
            "boundary": "72 professional C# developers locating defects, within-subjects across all three naming styles; the task is defect location rather than general comprehension",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "Shorter identifier names take longer to comprehend",
                    "url": "https://consensus.app/papers/details/416dc7be214358509fe68b044739aa09/?utm_source=claude_desktop",
                    "authors": "Johannes C. Hofmeister et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does that comparison reveal?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-115",
            "claim": "Judged against real failing builds rather than seeded faults, a reduced suite missed every fault the original caught in up to 52% of failed builds, and the traditional reduction metrics were poor predictors of that loss",
            "grade": "strong",
            "boundary": "1,478 failed builds across 32 GitHub projects; a build can carry several faults, so the figure depends on how failures are mapped to faults",
            "role": "key",
            "sources": [
                {
                    "n": 165,
                    "title": "Evaluating test-suite reduction in real software evolution",
                    "url": "https://consensus.app/papers/details/76ffc1c21ecb5be0be3172e1e446215e/?utm_source=claude_desktop",
                    "authors": "A. Shi et al.",
                    "year": 2018
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-118",
            "claim": "A test that covers nothing another test covers is redundant, so removing it costs nothing",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 164,
                    "title": "Empirical studies of test-suite reduction",
                    "url": "https://consensus.app/papers/details/a653e46c22ab53a5a1029a2e5d046175/?utm_source=claude_desktop",
                    "authors": "Gregg Rothermel et al.",
                    "year": 2002
                },
                {
                    "n": 165,
                    "title": "Evaluating test-suite reduction in real software evolution",
                    "url": "https://consensus.app/papers/details/76ffc1c21ecb5be0be3172e1e446215e/?utm_source=claude_desktop",
                    "authors": "A. Shi et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does that comparison show?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-35",
            "claim": "Mocking frameworks are used in roughly a quarter of open-source projects that have tests and two-thirds of Apache Java projects, but only a subset of any class's dependencies is ever mocked",
            "grade": "strong",
            "boundary": "Java ecosystems; framework adoption counts do not separate hand-rolled doubles from no doubles at all",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "An Empirical Study on the Usage of Mocking Frameworks in Software Testing",
                    "url": "https://consensus.app/papers/details/6bf594df9f5e5094ba4556c4659fae0a/?utm_source=claude_desktop",
                    "authors": "Shaikh Mostafa et al.",
                    "year": 2014
                },
                {
                    "n": 43,
                    "title": "An empirical study on the usage of mocking frameworks in Apache software foundation",
                    "url": "https://consensus.app/papers/details/f2d2cc281bfe59b2b86077036ea228df/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that confidence rest on?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-96",
            "claim": "Developers are not sure what a CI job failure means: inadequate testing is the most common technical reason for build breakage, lack of time the most common social one, and CI creates a false sense of confidence when its results are trusted without asking what they cover",
            "grade": "moderate",
            "boundary": "A survey of 158 CI users, so this is self-reported perception rather than a measurement of the builds themselves",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Work practices and challenges in continuous integration: A survey with Travis CI users",
                    "url": "https://consensus.app/papers/details/3a65403abc2a5522a8091374a0082f87/?utm_source=claude_desktop",
                    "authors": "Gustavo Pinto et al.",
                    "year": 2018
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-95",
            "claim": "A build that passes means the change is safe to ship",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 144,
                    "title": "On the Illusion of Success: An Empirical Study of Build Reruns and Silent Failures in Industrial CI",
                    "url": "https://consensus.app/papers/details/45ee35e31bb95ac295aabe662f345e7a/?utm_source=claude_desktop",
                    "authors": "Henri Aïdasso et al.",
                    "year": 2025
                },
                {
                    "n": 146,
                    "title": "Work practices and challenges in continuous integration: A survey with Travis CI users",
                    "url": "https://consensus.app/papers/details/3a65403abc2a5522a8091374a0082f87/?utm_source=claude_desktop",
                    "authors": "Gustavo Pinto et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does that cost compared with fixing continuously?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-104",
            "claim": "GUI test maintenance is cheaper done continuously than in large batches, and writing a new GUI test script costs more than maintaining an existing one",
            "grade": "moderate",
            "boundary": "Two industrial companies using visual GUI testing; the return on investment arrives later the less a company currently spends on manual testing",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "Maintenance of automated test suites in industry: An empirical study on Visual GUI Testing",
                    "url": "https://consensus.app/papers/details/eaad63d0039c5cddab58faa850e7db98/?utm_source=claude_desktop",
                    "authors": "Emil Alégroth et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What does that cost the team?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-34",
            "claim": "Mocking increases coupling between test and production code; mocks introduced with a test persist for its whole lifetime and force test changes whenever production code changes",
            "grade": "moderate",
            "boundary": "Same Java/Mockito setting; coupling is measured by co-change, not by developer effort or defect escape",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Mock objects for testing java systems",
                    "url": "https://consensus.app/papers/details/9d5bd6153a6b5f23bafac4b9042f5e03/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does that decision lose?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-72",
            "claim": "Roughly three quarters of the defects found in code review do not affect visible functionality: they are evolvability defects that make the code easier to understand and change, which is a benefit execution-based testing cannot deliver at all",
            "grade": "strong",
            "boundary": "Nine industrial C/C++ and 23 student Java reviews, classified by hand; the split is of defects found, not of defects present",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "What Types of Defects Are Really Discovered in Code Reviews?",
                    "url": "https://consensus.app/papers/details/050d35cb22a15bd7a7e75721290f8d5d/?utm_source=claude_desktop",
                    "authors": "M. Mäntylä et al.",
                    "year": 2009
                },
                {
                    "n": 123,
                    "title": "Expectations, outcomes, and challenges of modern code review",
                    "url": "https://consensus.app/papers/details/6fc7253ce1565f6b928f40b0b98cafe1/?utm_source=claude_desktop",
                    "authors": "Alberto Bacchelli et al.",
                    "year": 2013
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-71",
            "claim": "Reviewers say finding defects is the point of code review, and most of what review actually produces is something else",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 122,
                    "title": "What Types of Defects Are Really Discovered in Code Reviews?",
                    "url": "https://consensus.app/papers/details/050d35cb22a15bd7a7e75721290f8d5d/?utm_source=claude_desktop",
                    "authors": "M. Mäntylä et al.",
                    "year": 2009
                },
                {
                    "n": 123,
                    "title": "Expectations, outcomes, and challenges of modern code review",
                    "url": "https://consensus.app/papers/details/6fc7253ce1565f6b928f40b0b98cafe1/?utm_source=claude_desktop",
                    "authors": "Alberto Bacchelli et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What does that do to the results?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-60",
            "claim": "Student subjects are not automatically a threat to validity: given a carefully scoped task on an approach new to both groups, students and professionals produce comparable code quality",
            "grade": "strong",
            "boundary": "Holds when the approach is new to both groups; comparisons on established practice, where professionals have years of habit, are not covered",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Are Students Representatives of Professionals in Software Engineering Experiments?",
                    "url": "https://consensus.app/papers/details/d55b639f74ae5f9d8e3cfd9be5b6ea69/?utm_source=claude_desktop",
                    "authors": "Iflaah Salman et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What does that extra checking buy?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-99",
            "claim": "A more elaborate oracle is not proportionally better: checking part of the output state reveals nearly as many failures as checking all of it, and checking state less often is about as effective as checking it more often",
            "grade": "moderate",
            "boundary": "Model-based testing with ten oracle strategies against two baselines; the finding is about where extra checking stops paying, not about whether checking pays",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Test Oracle Strategies for Model-Based Testing",
                    "url": "https://consensus.app/papers/details/63ab370b461f5dd9a99a368988d9be28/?utm_source=claude_desktop",
                    "authors": "Nan Li et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does that failure rate mean?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-92",
            "claim": "Testing changes in batches rather than one at a time roughly halves CI test executions and shortens feedback: a batch of four cuts executions by about 48% with no bisection required, and any project failing fewer than 40% of its builds gains",
            "grade": "moderate",
            "boundary": "Open-source Travis CI projects; the saving is strongly inverse to the failure rate, so a project that fails often gains nothing",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Software Batch Testing to Save Build Test Resources and to Reduce Feedback Time",
                    "url": "https://consensus.app/papers/details/672a098ca485580397631588384832c7/?utm_source=claude_desktop",
                    "authors": "Mohammad Javad Beheshtian et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does that gate guarantee?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-07",
            "claim": "Coverage remains useful for identifying under-tested parts of a program but is not a valid quality target or stopping rule",
            "grade": "strong",
            "boundary": "Holds for structural criteria; the claim is about coverage as a target, and says nothing about which parts deserve covering",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Coverage is not strongly correlated with test suite effectiveness",
                    "url": "https://consensus.app/papers/details/df376df48f1851f489715142d8610d1b/?utm_source=claude_desktop",
                    "authors": "L. Inozemtseva et al.",
                    "year": 2014
                },
                {
                    "n": 9,
                    "title": "Code coverage for suite evaluation by developers",
                    "url": "https://consensus.app/papers/details/172ecd94961657678e4d9691b11ff821/?utm_source=claude_desktop",
                    "authors": "Rahul Gopinath et al.",
                    "year": 2014
                },
                {
                    "n": 53,
                    "title": "Experiments on the effectiveness of dataflow- and control-flow-based test adequacy criteria",
                    "url": "https://consensus.app/papers/details/b6012d55daea5bba9efc7607c902befb/?utm_source=claude_desktop",
                    "authors": "Monica Hutchins et al.",
                    "year": 1994
                },
                {
                    "n": 56,
                    "title": "The Risks of Coverage-Directed Test Case Generation",
                    "url": "https://consensus.app/papers/details/d109c2b646485830ab3de6ec1c81e7a6/?utm_source=claude_desktop",
                    "authors": "Gregory Gay et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-41",
            "claim": "Reaching a coverage threshold of around 80% is a meaningful quality gate",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does that habit cost?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-100",
            "claim": "Human-written assertions systematically observe less of the program state than they could, and simple changes such as checking intermediate return values or extracting state more deeply improve regression detection by about 36% on average",
            "grade": "moderate",
            "boundary": "Twelve real-world projects under an experimental framework; richer observation also costs more to write and read, which the study treats as a trade-off rather than a free gain",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "Revealing Regressions: A Comparative Study of State-Capture Strategies in Validating Program Behavior",
                    "url": "https://consensus.app/papers/details/5595215b3f495790a918b724f144c2f3/?utm_source=claude_desktop",
                    "authors": "Hang Du et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that make the tests using it?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-36",
            "claim": "Test doubles can themselves introduce test smells and outright mistakes into test code",
            "grade": "moderate",
            "boundary": "Android applications; several of the mistakes catalogued are specific to that framework's lifecycle",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Use of Test Doubles in Android Testing: An In-Depth Investigation",
                    "url": "https://consensus.app/papers/details/fa9b3062f1ff5070a69c709d2d062390/?utm_source=claude_desktop",
                    "authors": "M. Fazzini et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does that number actually count?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-40",
            "claim": "Coverage counts lines executed, not lines checked: even in mature suites a mean of 34 percentage points of covered code is observed by no test oracle, and that gap correlates strongly and negatively with fault detection",
            "grade": "moderate",
            "boundary": "13 Java applications measured against assertion-based oracles; systems checking state by other means are not covered",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Measuring and Mitigating Gaps in Structural Testing",
                    "url": "https://consensus.app/papers/details/4d085a937a8c5d5395c24c046b9c5631/?utm_source=claude_desktop",
                    "authors": "Soneya Binta Hossain et al.",
                    "year": 2023
                },
                {
                    "n": 58,
                    "title": "A Brief Survey on Oracle-based Test Adequacy Metrics",
                    "url": "https://consensus.app/papers/details/bbd58ae3cc0f516d82e1067d09e0d9fe/?utm_source=claude_desktop",
                    "authors": "Soneya Binta Hossain et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-41",
            "claim": "Reaching a coverage threshold of around 80% is a meaningful quality gate",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does that origin make it?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-78",
            "claim": "The characteristics practitioners believe make a good test case are largely unsupported by repository data: of eight belief-derived hypotheses investigated, none found support",
            "grade": "moderate",
            "boundary": "The hypotheses came from a survey of 261 practitioners and were then checked against open-source repositories, so the mismatch may be a measurement gap as much as a wrong belief",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Test case quality: an empirical study on belief and evidence",
                    "url": "https://consensus.app/papers/details/d45ff9765afd5ab8a2ec39b43b9079a6/?utm_source=claude_desktop",
                    "authors": "Daniel Lucrédio et al.",
                    "year": 2023
                },
                {
                    "n": 129,
                    "title": "Practitioners' Views on Good Software Testing Practices",
                    "url": "https://consensus.app/papers/details/8d737d72e7a051b5b0682c9c92d05774/?utm_source=claude_desktop",
                    "authors": "Pavneet Singh Kochhar et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does that outcome establish?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-106",
            "claim": "A technique can be adopted, shown to find defects, and still be abandoned: visual GUI testing was dropped after years of industrial use because its maintenance drawbacks outweighed the defects it found",
            "grade": "moderate",
            "boundary": "One company, replaced by a purpose-built test interface that does not exercise the GUI a user sees, so the replacement traded one limitation for another",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "On the long-term use of visual gui testing in industrial practice: a case study",
                    "url": "https://consensus.app/papers/details/9401a7e2f5675e658b204116fe15600d/?utm_source=claude_desktop",
                    "authors": "Emil Alégroth et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does that pairing show?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-22",
            "claim": "Test code containing smells is more change- and defect-prone, and the production code exercised by smelly tests is itself more defect-prone",
            "grade": "moderate",
            "boundary": "Correlational: smelly tests may be marking complex production code rather than making it defect-prone",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "On the Relation of Test Smells to Software Code Quality",
                    "url": "https://consensus.app/papers/details/3fa4b4d805b95d3c8d58239e50b439a8/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2018
                },
                {
                    "n": 100,
                    "title": "On the diffusion of test smells and their relationship with test code quality of Java projects",
                    "url": "https://consensus.app/papers/details/388a931e6b9a5d6c8808b94e01aac680/?utm_source=claude_desktop",
                    "authors": "L. Martins et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does that policy cost?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-47",
            "claim": "Automatically rerunning a failed test costs orders of magnitude less than manually investigating that failure, so retrying can be the economically rational first response even though it fixes nothing",
            "grade": "moderate",
            "boundary": "One project's cost figures; the ratio inverts where reruns are slow or a masked failure is expensive, and reliable rerun-based detection needs far more runs than one",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Cost of Flaky Tests in Continuous Integration: An Industrial Case Study",
                    "url": "https://consensus.app/papers/details/fc119ede8db05a25b2ae82bd40872f70/?utm_source=claude_desktop",
                    "authors": "Fabian Leinen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that ranking predict?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-19",
            "claim": "Average test execution time is the test characteristic most strongly correlated with flakiness rate, and splitting long-running tests is an effective mitigation; infrastructure load was not correlated",
            "grade": "moderate",
            "boundary": "One product on one infrastructure; the null result on infrastructure load may hold only at that capacity headroom",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Do Test and Environmental Complexity Increase Flakiness? An Empirical Study of SAP HANA",
                    "url": "https://consensus.app/papers/details/4cb650001bf05f148b6f9eccc3377cb1/?utm_source=claude_desktop",
                    "authors": "Alexander Berndt et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that rule out?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-56",
            "claim": "Rerunning is an expensive way to establish flakiness: reaching 95% confidence that a passing test is not flaky required an average of 170 reruns",
            "grade": "moderate",
            "boundary": "Python projects; an average across tests whose individual flip rates vary by orders of magnitude",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does that schedule miss?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-16",
            "claim": "Most flaky tests are flaky from the moment they are added, so running detectors on newly added and directly modified tests catches around 85% of them",
            "grade": "moderate",
            "boundary": "55 Java projects and two detectors; the other 15% turn flaky through unrelated changes and are missed entirely",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "A large-scale longitudinal study of flaky tests",
                    "url": "https://consensus.app/papers/details/5cd5e4a501c3583a982affe1f59210e1/?utm_source=claude_desktop",
                    "authors": "Wing Lam et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does that selection method cost?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-05",
            "claim": "Developers' perceptions of which testing technique is most effective do not match measured effectiveness, and the mismatch is costly in quality terms",
            "grade": "moderate",
            "boundary": "Perceptions measured in subjects with no prior experience of the techniques; the field evidence is Java and C# IDE users",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "On (Mis)perceptions of testing effectiveness: an empirical study",
                    "url": "https://consensus.app/papers/details/2471233ffcaa5ef780127ef27133fd83/?utm_source=claude_desktop",
                    "authors": "S. Vegas et al.",
                    "year": 2020
                },
                {
                    "n": 73,
                    "title": "Developer Testing in the IDE: Patterns, Beliefs, and Behavior",
                    "url": "https://consensus.app/papers/details/29c1a8a802c8549387e729b839896bb3/?utm_source=claude_desktop",
                    "authors": "M. Beller et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does that suite look like six months on?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-34",
            "claim": "Mocking increases coupling between test and production code; mocks introduced with a test persist for its whole lifetime and force test changes whenever production code changes",
            "grade": "moderate",
            "boundary": "Same Java/Mockito setting; coupling is measured by co-change, not by developer effort or defect escape",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Mock objects for testing java systems",
                    "url": "https://consensus.app/papers/details/9d5bd6153a6b5f23bafac4b9042f5e03/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does that tell you?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-70",
            "claim": "Most widely held beliefs about what makes code bug-prone hold only sporadically: an effect appears in one project or release and is absent in the next, which is why a developer's experience of it was real and does not transfer",
            "grade": "moderate",
            "boundary": "300,000+ changes across dozens of open-source projects; two beliefs did hold throughout, that larger changes and files with less owner contribution are more bug-prone",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Assessing Practitioner Beliefs about Software Defect Prediction",
                    "url": "https://consensus.app/papers/details/bdae7100aa4351a18e8cb614882f5201/?utm_source=claude_desktop",
                    "authors": "Shrikanth N. C. et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does the comparison actually cover?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-04",
            "claim": "Exploratory testing detects defects at least as efficiently as pre-designed test-case-based testing, and produces significantly fewer false defect reports",
            "grade": "moderate",
            "boundary": "One controlled experiment measured per session; says nothing about regression protection over a release",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Defect Detection Efficiency: Test Case Based vs. Exploratory Testing",
                    "url": "https://consensus.app/papers/details/3491c3e7d3b5512cba40221f9a9d838e/?utm_source=claude_desktop",
                    "authors": "Juha Itkonen et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "What does the comparison show?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-112",
            "claim": "Automated test generation tools differ sharply from one another on coverage, mutation score, suite size, readability and real fault detection, so choosing one is a trade-off rather than picking the best",
            "grade": "moderate",
            "boundary": "Six Java tools on a common workflow; readability and usability were assessed by the experimenters, which is the softest part of the comparison",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "An Empirical Study on Automated Test Generation Tools for Java: Effectiveness and Challenges",
                    "url": "https://consensus.app/papers/details/9ceaaa9709a95b0ebc6430901dd18ae4/?utm_source=claude_desktop",
                    "authors": "X. Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the comparison support?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-02",
            "claim": "Defect-detection techniques are consistently far more effective in combination than any one of them used alone",
            "grade": "moderate",
            "boundary": "Small C programs and student subjects, across the same replicated experiment family",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Comparing and combining software defect detection techniques: a replicated empirical study",
                    "url": "https://consensus.app/papers/details/e931567b2dda55df8c77d189ab4e38d8/?utm_source=claude_desktop",
                    "authors": "M. Wood et al.",
                    "year": 1997
                },
                {
                    "n": 3,
                    "title": "What do we know about defect detection methods? [software testing]",
                    "url": "https://consensus.app/papers/details/b3575777b64256e48a99a7db48896dda/?utm_source=claude_desktop",
                    "authors": "P. Runeson et al.",
                    "year": 2006
                },
                {
                    "n": 86,
                    "title": "An empirical evaluation of defect detection techniques",
                    "url": "https://consensus.app/papers/details/a8a4863f663253fdaf43d72147a5d9a4/?utm_source=claude_desktop",
                    "authors": "M. Roper et al.",
                    "year": 1997
                }
            ]
        }
    ],
    "What does the cost data support?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-104",
            "claim": "GUI test maintenance is cheaper done continuously than in large batches, and writing a new GUI test script costs more than maintaining an existing one",
            "grade": "moderate",
            "boundary": "Two industrial companies using visual GUI testing; the return on investment arrives later the less a company currently spends on manual testing",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "Maintenance of automated test suites in industry: An empirical study on Visual GUI Testing",
                    "url": "https://consensus.app/papers/details/eaad63d0039c5cddab58faa850e7db98/?utm_source=claude_desktop",
                    "authors": "Emil Alégroth et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What does the coverage report call it?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-40",
            "claim": "Coverage counts lines executed, not lines checked: even in mature suites a mean of 34 percentage points of covered code is observed by no test oracle, and that gap correlates strongly and negatively with fault detection",
            "grade": "moderate",
            "boundary": "13 Java applications measured against assertion-based oracles; systems checking state by other means are not covered",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Measuring and Mitigating Gaps in Structural Testing",
                    "url": "https://consensus.app/papers/details/4d085a937a8c5d5395c24c046b9c5631/?utm_source=claude_desktop",
                    "authors": "Soneya Binta Hossain et al.",
                    "year": 2023
                },
                {
                    "n": 58,
                    "title": "A Brief Survey on Oracle-based Test Adequacy Metrics",
                    "url": "https://consensus.app/papers/details/bbd58ae3cc0f516d82e1067d09e0d9fe/?utm_source=claude_desktop",
                    "authors": "Soneya Binta Hossain et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the evidence favour?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-02",
            "claim": "Defect-detection techniques are consistently far more effective in combination than any one of them used alone",
            "grade": "moderate",
            "boundary": "Small C programs and student subjects, across the same replicated experiment family",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Comparing and combining software defect detection techniques: a replicated empirical study",
                    "url": "https://consensus.app/papers/details/e931567b2dda55df8c77d189ab4e38d8/?utm_source=claude_desktop",
                    "authors": "M. Wood et al.",
                    "year": 1997
                },
                {
                    "n": 3,
                    "title": "What do we know about defect detection methods? [software testing]",
                    "url": "https://consensus.app/papers/details/b3575777b64256e48a99a7db48896dda/?utm_source=claude_desktop",
                    "authors": "P. Runeson et al.",
                    "year": 2006
                },
                {
                    "n": 86,
                    "title": "An empirical evaluation of defect detection techniques",
                    "url": "https://consensus.app/papers/details/a8a4863f663253fdaf43d72147a5d9a4/?utm_source=claude_desktop",
                    "authors": "M. Roper et al.",
                    "year": 1997
                }
            ]
        }
    ],
    "What does the evidence let you assert?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-80",
            "claim": "Tests reach past the public API more often than the advice admits: about 28% of Java projects contain tests that call non-public methods directly, and developers are split on whether that is acceptable, with those favouring public-API-only testing tending to be the more experienced",
            "grade": "moderate",
            "boundary": "4,801 open-source Java projects, plus a survey of 73 developers and 60 StackOverflow posts; the experience split is self-reported",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Private-Keep Out? Understanding How Developers Account for Code Visibility in Unit Testing",
                    "url": "https://consensus.app/papers/details/bf63e3c8bab652bbaa1450722a737954/?utm_source=claude_desktop",
                    "authors": "Muhammad Firhard Roslan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the evidence offer?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-79",
            "claim": "Performance testing carries its own catalogue of recurring mistakes, empirically grounded at 29 bad practices spanning the design, implementation and execution of a performance test",
            "grade": "moderate",
            "boundary": "Gray literature review of 415 practitioner sources plus a practitioner survey and interviews, so this is documented practice rather than measured outcome",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "A Taxonomy of Bad Practices in Software Performance Testing: Insights from Gray Literature and Practitioner Validation",
                    "url": "https://consensus.app/papers/details/3c1075c9b6625e87a28b73e2bfba4c54/?utm_source=claude_desktop",
                    "authors": "S. Di Meglio et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the evidence permit?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-99",
            "claim": "A more elaborate oracle is not proportionally better: checking part of the output state reveals nearly as many failures as checking all of it, and checking state less often is about as effective as checking it more often",
            "grade": "moderate",
            "boundary": "Model-based testing with ten oracle strategies against two baselines; the finding is about where extra checking stops paying, not about whether checking pays",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Test Oracle Strategies for Model-Based Testing",
                    "url": "https://consensus.app/papers/details/63ab370b461f5dd9a99a368988d9be28/?utm_source=claude_desktop",
                    "authors": "Nan Li et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does the evidence predict?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-61",
            "claim": "The relationship between coverage and fault detection is non-linear and concentrated at the top of the range: detection likelihood rises sharply only as coverage approaches very high levels",
            "grade": "strong",
            "boundary": "Above roughly 90% coverage, and the magnitude of the rise was inconsistent across programs; those levels are hard to reach at all",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Experiments on the effectiveness of dataflow- and control-flow-based test adequacy criteria",
                    "url": "https://consensus.app/papers/details/b6012d55daea5bba9efc7607c902befb/?utm_source=claude_desktop",
                    "authors": "Monica Hutchins et al.",
                    "year": 1994
                },
                {
                    "n": 90,
                    "title": "Further empirical studies of test effectiveness",
                    "url": "https://consensus.app/papers/details/6204cedf3e765a0799167c805f946535/?utm_source=claude_desktop",
                    "authors": "P. Frankl et al.",
                    "year": 1998
                }
            ]
        }
    ],
    "What does the evidence recommend?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-73",
            "claim": "Review effectiveness is governed by the rate at which code is read: at 200 lines an hour or slower a reviewer finds nearly two thirds of design defects and more than half of code defects",
            "grade": "moderate",
            "boundary": "Personal Software Process data, so individual review rather than a group inspection meeting; controlled for developer ability",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "The Impact of Design and Code Reviews on Software Quality: An Empirical Study Based on PSP Data",
                    "url": "https://consensus.app/papers/details/1a456709afe9555191f76ae1dca7a75e/?utm_source=claude_desktop",
                    "authors": "C. Kemerer et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What does the evidence say about that substitution?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-62",
            "claim": "Mutants are a defensible stand-in for real faults when comparing test criteria: generated mutants predict the detection of real faults, and hand-seeded faults distort results more",
            "grade": "strong",
            "boundary": "Established for control and data-flow criteria on middle-sized programs; which operators are used still moves the score",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Using Mutation Analysis for Assessing and Comparing Testing Coverage Criteria",
                    "url": "https://consensus.app/papers/details/208447b09f6c5cb78a08c0db961fa3e7/?utm_source=claude_desktop",
                    "authors": "J. Andrews et al.",
                    "year": 2006
                },
                {
                    "n": 94,
                    "title": "On the Use of Mutation Faults in Empirical Assessments of Test Case Prioritization Techniques",
                    "url": "https://consensus.app/papers/details/af1c91f662a756c2bcdad42cc3e022a8/?utm_source=claude_desktop",
                    "authors": "Hyunsook Do et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "What does the evidence say about that?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-24",
            "claim": "Most individual test smell types have only a minimal effect on post-release defects, and current smell-detection rules are widely judged too strict and poorly matched to real maintainability concerns",
            "grade": "moderate",
            "boundary": "Measured through the same detection rules whose accuracy is disputed, so a minimal effect may be a measurement artefact",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Test smells 20 years later: detectability, validity, and reliability",
                    "url": "https://consensus.app/papers/details/d35bc8a91d2258cc99c0adae558f9e65/?utm_source=claude_desktop",
                    "authors": "Annibale Panichella et al.",
                    "year": 2022
                },
                {
                    "n": 31,
                    "title": "The secret life of test smells - an empirical study on test smell evolution and maintenance",
                    "url": "https://consensus.app/papers/details/8678a777a8415f6ab8b734aac2a6f2fa/?utm_source=claude_desktop",
                    "authors": "Dong Jae Kim et al.",
                    "year": 2021
                },
                {
                    "n": 101,
                    "title": "Machine learning-based test smell detection",
                    "url": "https://consensus.app/papers/details/a82e0370c2d95e96ba636b99fc3d4239/?utm_source=claude_desktop",
                    "authors": "Valeria Pontillo et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the evidence suggest doing?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-02",
            "claim": "Defect-detection techniques are consistently far more effective in combination than any one of them used alone",
            "grade": "moderate",
            "boundary": "Small C programs and student subjects, across the same replicated experiment family",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Comparing and combining software defect detection techniques: a replicated empirical study",
                    "url": "https://consensus.app/papers/details/e931567b2dda55df8c77d189ab4e38d8/?utm_source=claude_desktop",
                    "authors": "M. Wood et al.",
                    "year": 1997
                },
                {
                    "n": 3,
                    "title": "What do we know about defect detection methods? [software testing]",
                    "url": "https://consensus.app/papers/details/b3575777b64256e48a99a7db48896dda/?utm_source=claude_desktop",
                    "authors": "P. Runeson et al.",
                    "year": 2006
                },
                {
                    "n": 86,
                    "title": "An empirical evaluation of defect detection techniques",
                    "url": "https://consensus.app/papers/details/a8a4863f663253fdaf43d72147a5d9a4/?utm_source=claude_desktop",
                    "authors": "M. Roper et al.",
                    "year": 1997
                }
            ]
        }
    ],
    "What does the evidence support keeping?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-116",
            "claim": "Deliberately keeping some tests that a coverage criterion calls redundant recovers much of the fault detection that minimisation loses, at a small cost in how much the suite shrinks",
            "grade": "moderate",
            "boundary": "Implemented by modifying an existing minimisation heuristic, so the gain is measured against that heuristic rather than against every reduction approach",
            "role": "key",
            "sources": [
                {
                    "n": 166,
                    "title": "Improving Fault Detection Capability by Selectively Retaining Test Cases during Test Suite Reduction",
                    "url": "https://consensus.app/papers/details/7d644faaa6045ecbb927e2376404324b/?utm_source=claude_desktop",
                    "authors": "D. Jeffrey et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "What does the evidence support?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-02",
            "claim": "Defect-detection techniques are consistently far more effective in combination than any one of them used alone",
            "grade": "moderate",
            "boundary": "Small C programs and student subjects, across the same replicated experiment family",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Comparing and combining software defect detection techniques: a replicated empirical study",
                    "url": "https://consensus.app/papers/details/e931567b2dda55df8c77d189ab4e38d8/?utm_source=claude_desktop",
                    "authors": "M. Wood et al.",
                    "year": 1997
                },
                {
                    "n": 3,
                    "title": "What do we know about defect detection methods? [software testing]",
                    "url": "https://consensus.app/papers/details/b3575777b64256e48a99a7db48896dda/?utm_source=claude_desktop",
                    "authors": "P. Runeson et al.",
                    "year": 2006
                },
                {
                    "n": 86,
                    "title": "An empirical evaluation of defect detection techniques",
                    "url": "https://consensus.app/papers/details/a8a4863f663253fdaf43d72147a5d9a4/?utm_source=claude_desktop",
                    "authors": "M. Roper et al.",
                    "year": 1997
                }
            ]
        }
    ],
    "What does the last stretch consist of?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-87",
            "claim": "Mutation adequacy is neither practical nor desirable at scale: with unproductive mutants filtered out, mutation testing adds no significant overhead to development, and chasing a perfect mutation score spends effort on mutants that are redundant, equivalent or simply uninteresting",
            "grade": "strong",
            "boundary": "30,000+ developers and 1.9 million change sets across four languages; the cost figures are one organisation's and its tooling is purpose-built",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "An Industrial Application of Mutation Testing: Lessons, Challenges, and Research Directions",
                    "url": "https://consensus.app/papers/details/25e2846417d65857b2b8c8d5a04d008e/?utm_source=claude_desktop",
                    "authors": "Goran Petrović et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the literature give you?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-79",
            "claim": "Performance testing carries its own catalogue of recurring mistakes, empirically grounded at 29 bad practices spanning the design, implementation and execution of a performance test",
            "grade": "moderate",
            "boundary": "Gray literature review of 415 practitioner sources plus a practitioner survey and interviews, so this is documented practice rather than measured outcome",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "A Taxonomy of Bad Practices in Software Performance Testing: Insights from Gray Literature and Practitioner Validation",
                    "url": "https://consensus.app/papers/details/3c1075c9b6625e87a28b73e2bfba4c54/?utm_source=claude_desktop",
                    "authors": "S. Di Meglio et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the long-term evidence show?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-106",
            "claim": "A technique can be adopted, shown to find defects, and still be abandoned: visual GUI testing was dropped after years of industrial use because its maintenance drawbacks outweighed the defects it found",
            "grade": "moderate",
            "boundary": "One company, replaced by a purpose-built test interface that does not exercise the GUI a user sees, so the replacement traded one limitation for another",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "On the long-term use of visual gui testing in industrial practice: a case study",
                    "url": "https://consensus.app/papers/details/9401a7e2f5675e658b204116fe15600d/?utm_source=claude_desktop",
                    "authors": "Emil Alégroth et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does the long-term evidence warn about?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-106",
            "claim": "A technique can be adopted, shown to find defects, and still be abandoned: visual GUI testing was dropped after years of industrial use because its maintenance drawbacks outweighed the defects it found",
            "grade": "moderate",
            "boundary": "One company, replaced by a purpose-built test interface that does not exercise the GUI a user sees, so the replacement traded one limitation for another",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "On the long-term use of visual gui testing in industrial practice: a case study",
                    "url": "https://consensus.app/papers/details/9401a7e2f5675e658b204116fe15600d/?utm_source=claude_desktop",
                    "authors": "Emil Alégroth et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does the measured practice suggest?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-33",
            "claim": "Developers mock selectively and by architectural role: dependencies that make testing difficult (infrastructure, external services) are mocked, while classes encapsulating domain concepts are deliberately not",
            "grade": "moderate",
            "boundary": "Java open-source plus one industrial case, Mockito-centric; scope-derived bound, no moderator has been tested",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Mock objects for testing java systems",
                    "url": "https://consensus.app/papers/details/9d5bd6153a6b5f23bafac4b9042f5e03/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2018
                },
                {
                    "n": 41,
                    "title": "To Mock or Not to Mock? An Empirical Study on Mocking Practices",
                    "url": "https://consensus.app/papers/details/8dc0aceea0b755c8ad560a3c7cc02cad/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does the mock cost you later?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-34",
            "claim": "Mocking increases coupling between test and production code; mocks introduced with a test persist for its whole lifetime and force test changes whenever production code changes",
            "grade": "moderate",
            "boundary": "Same Java/Mockito setting; coupling is measured by co-change, not by developer effort or defect escape",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Mock objects for testing java systems",
                    "url": "https://consensus.app/papers/details/9d5bd6153a6b5f23bafac4b9042f5e03/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the naming research suggest?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-123",
            "claim": "Two developers asked to name the same thing pick the same name about 7% of the time, yet whichever name is chosen is usually understood by the majority, and naming quality improves measurably when the choice is made as an explicit three-step process",
            "grade": "moderate",
            "boundary": "334 subjects across a sequence of experiments; the quality improvement was judged by two independent judges rather than measured on a task",
            "role": "key",
            "sources": [
                {
                    "n": 173,
                    "title": "How Developers Choose Names",
                    "url": "https://consensus.app/papers/details/f5f8fef92d545326845b5d5aa7a5048b/?utm_source=claude_desktop",
                    "authors": "D. Feitelson et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does the reduction strategy affect?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-117",
            "claim": "Reducing a suite degrades fault localisation as well as fault detection, and by how much depends on which reduction strategy was used",
            "grade": "moderate",
            "boundary": "Ten reduction strategies against four localisation techniques on eight subject programs; localisation effectiveness is measured as ranked position, not as developer time",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "An empirical study of the effects of test-suite reduction on fault localization",
                    "url": "https://consensus.app/papers/details/eb50e5172dee5c8eaee84d7518ec459d/?utm_source=claude_desktop",
                    "authors": "Yanbing Yu et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "What does the research call that?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-108",
            "claim": "Defining, setting up and maintaining the test environment is a major cost driver in test automation and a recurring source of pitfalls, spanning test management, evolution, configuration and the automation of the environment itself",
            "grade": "moderate",
            "boundary": "A practitioner-facing analysis of challenges rather than a measurement of costs, so it names where the money goes without quantifying it",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Practical Challenges in Test Environment Management",
                    "url": "https://consensus.app/papers/details/244f98b0a7b65e188356534960d7f00c/?utm_source=claude_desktop",
                    "authors": "Rudolf Ramler et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What does the safety-critical evidence show?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-30",
            "claim": "The perceived cost of unit testing is exaggerated relative to its defect-detection benefit in safety-related industrial projects",
            "grade": "moderate",
            "boundary": "Safety-related embedded projects, where an escaped defect is expensive; benefit is counted in defects, not money",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "The Economics of Unit Testing",
                    "url": "https://consensus.app/papers/details/ad30875539dd51c583dfed8c733d8989/?utm_source=claude_desktop",
                    "authors": "M. Ellims et al.",
                    "year": 2006
                },
                {
                    "n": 74,
                    "title": "On the Effectiveness of Unit Test Automation at Microsoft",
                    "url": "https://consensus.app/papers/details/d70885edccd15a839baf024c0d02c88a/?utm_source=claude_desktop",
                    "authors": "L. Williams et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What does the standard omit?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-07",
            "claim": "Coverage remains useful for identifying under-tested parts of a program but is not a valid quality target or stopping rule",
            "grade": "strong",
            "boundary": "Holds for structural criteria; the claim is about coverage as a target, and says nothing about which parts deserve covering",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Coverage is not strongly correlated with test suite effectiveness",
                    "url": "https://consensus.app/papers/details/df376df48f1851f489715142d8610d1b/?utm_source=claude_desktop",
                    "authors": "L. Inozemtseva et al.",
                    "year": 2014
                },
                {
                    "n": 9,
                    "title": "Code coverage for suite evaluation by developers",
                    "url": "https://consensus.app/papers/details/172ecd94961657678e4d9691b11ff821/?utm_source=claude_desktop",
                    "authors": "Rahul Gopinath et al.",
                    "year": 2014
                },
                {
                    "n": 53,
                    "title": "Experiments on the effectiveness of dataflow- and control-flow-based test adequacy criteria",
                    "url": "https://consensus.app/papers/details/b6012d55daea5bba9efc7607c902befb/?utm_source=claude_desktop",
                    "authors": "Monica Hutchins et al.",
                    "year": 1994
                },
                {
                    "n": 56,
                    "title": "The Risks of Coverage-Directed Test Case Generation",
                    "url": "https://consensus.app/papers/details/d109c2b646485830ab3de6ec1c81e7a6/?utm_source=claude_desktop",
                    "authors": "Gregory Gay et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-102",
            "claim": "A test that executes the faulty line will catch the fault",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 148,
                    "title": "An Empirical Evaluation of Assertions as Oracles",
                    "url": "https://consensus.app/papers/details/c4a6f9d0396c5b77aadabf8a2775b6b4/?utm_source=claude_desktop",
                    "authors": "Kavir Shrestha et al.",
                    "year": 2011
                },
                {
                    "n": 152,
                    "title": "Where Tests Fall Short: Empirically Analyzing Oracle Gaps in Covered Code",
                    "url": "https://consensus.app/papers/details/e25514b5ff8f5597ac03a7205f630ce1/?utm_source=claude_desktop",
                    "authors": "Megan Maton et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the strategy choice govern?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-117",
            "claim": "Reducing a suite degrades fault localisation as well as fault detection, and by how much depends on which reduction strategy was used",
            "grade": "moderate",
            "boundary": "Ten reduction strategies against four localisation techniques on eight subject programs; localisation effectiveness is measured as ranked position, not as developer time",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "An empirical study of the effects of test-suite reduction on fault localization",
                    "url": "https://consensus.app/papers/details/eb50e5172dee5c8eaee84d7518ec459d/?utm_source=claude_desktop",
                    "authors": "Yanbing Yu et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "What does the team do with it?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-17",
            "claim": "Flaky tests erode developer trust in the test suite, and developers who encounter them more often become more likely to ignore genuine test failures",
            "grade": "strong",
            "boundary": "Trust is self-reported in surveys and interviews; no study measures real defects actually missed as a result",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "A Survey of Flaky Tests",
                    "url": "https://consensus.app/papers/details/3f5d5d111ba15665b4967ca396d0febd/?utm_source=claude_desktop",
                    "authors": "Owain Parry et al.",
                    "year": 2022
                },
                {
                    "n": 22,
                    "title": "A Qualitative Study on the Sources, Impacts, and Mitigation Strategies of Flaky Tests",
                    "url": "https://consensus.app/papers/details/5374864c0b5c5675a8e51a480ced77f3/?utm_source=claude_desktop",
                    "authors": "Sarra Habchi et al.",
                    "year": 2021
                },
                {
                    "n": 23,
                    "title": "Surveying the Developer Experience of Flaky Tests",
                    "url": "https://consensus.app/papers/details/853fece02ac05ed3a5f25b53b805e1ca/?utm_source=claude_desktop",
                    "authors": "Michael C Hilton",
                    "year": 2022
                }
            ]
        }
    ],
    "What does verifying it require?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-37",
            "claim": "Consumer-driven contract testing establishes syntactic compatibility between independently deployed services and complements rather than replaces the other test levels",
            "grade": "moderate",
            "boundary": "Case studies of teams already committed to the practice; no comparison against comparable teams without it",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "An Empirical Analysis of Microservices Systems Using Consumer-Driven Contract Testing",
                    "url": "https://consensus.app/papers/details/bc2c3fda4b5654da8685565c4a270c38/?utm_source=claude_desktop",
                    "authors": "Hamdy Michael Ayas et al.",
                    "year": 2022
                },
                {
                    "n": 46,
                    "title": "Ensuring Syntactic Interoperability Using Consumer-Driven Contract Testing",
                    "url": "https://consensus.app/papers/details/dc373f1e3277552188deb9c4ee1b1043/?utm_source=claude_desktop",
                    "authors": "Georg-Daniel Schwarz et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-44",
            "claim": "A suite should be mostly unit tests because that is the shape the test pyramid prescribes",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What dominates in Python?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-15",
            "claim": "The dominant causes of flakiness differ by language: order dependency dominates in Python while concurrency and async wait dominate in Java and JavaScript",
            "grade": "strong",
            "boundary": "Language is a proxy for what is built in it — Python's order dependency travels with its test frameworks and its workloads",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                },
                {
                    "n": 21,
                    "title": "Test Flakiness Across Programming Languages",
                    "url": "https://consensus.app/papers/details/27e95cbeb3ec5118b63d3911e1124766/?utm_source=claude_desktop",
                    "authors": "Keila Costa et al.",
                    "year": 2023
                },
                {
                    "n": 62,
                    "title": "An Empirical Study of Flaky Tests in JavaScript",
                    "url": "https://consensus.app/papers/details/8d6e6067167d50a69b000dcb1402bded/?utm_source=claude_desktop",
                    "authors": "Negar Hashemi et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What else did the reduction affect?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-117",
            "claim": "Reducing a suite degrades fault localisation as well as fault detection, and by how much depends on which reduction strategy was used",
            "grade": "moderate",
            "boundary": "Ten reduction strategies against four localisation techniques on eight subject programs; localisation effectiveness is measured as ranked position, not as developer time",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "An empirical study of the effects of test-suite reduction on fault localization",
                    "url": "https://consensus.app/papers/details/eb50e5172dee5c8eaee84d7518ec459d/?utm_source=claude_desktop",
                    "authors": "Yanbing Yu et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "What else must be true?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-40",
            "claim": "Coverage counts lines executed, not lines checked: even in mature suites a mean of 34 percentage points of covered code is observed by no test oracle, and that gap correlates strongly and negatively with fault detection",
            "grade": "moderate",
            "boundary": "13 Java applications measured against assertion-based oracles; systems checking state by other means are not covered",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Measuring and Mitigating Gaps in Structural Testing",
                    "url": "https://consensus.app/papers/details/4d085a937a8c5d5395c24c046b9c5631/?utm_source=claude_desktop",
                    "authors": "Soneya Binta Hossain et al.",
                    "year": 2023
                },
                {
                    "n": 58,
                    "title": "A Brief Survey on Oracle-based Test Adequacy Metrics",
                    "url": "https://consensus.app/papers/details/bbd58ae3cc0f516d82e1067d09e0d9fe/?utm_source=claude_desktop",
                    "authors": "Soneya Binta Hossain et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-102",
            "claim": "A test that executes the faulty line will catch the fault",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 148,
                    "title": "An Empirical Evaluation of Assertions as Oracles",
                    "url": "https://consensus.app/papers/details/c4a6f9d0396c5b77aadabf8a2775b6b4/?utm_source=claude_desktop",
                    "authors": "Kavir Shrestha et al.",
                    "year": 2011
                },
                {
                    "n": 152,
                    "title": "Where Tests Fall Short: Empirically Analyzing Oracle Gaps in Covered Code",
                    "url": "https://consensus.app/papers/details/e25514b5ff8f5597ac03a7205f630ce1/?utm_source=claude_desktop",
                    "authors": "Megan Maton et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What explains it best?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-70",
            "claim": "Most widely held beliefs about what makes code bug-prone hold only sporadically: an effect appears in one project or release and is absent in the next, which is why a developer's experience of it was real and does not transfer",
            "grade": "moderate",
            "boundary": "300,000+ changes across dozens of open-source projects; two beliefs did hold throughout, that larger changes and files with less owner contribution are more bug-prone",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Assessing Practitioner Beliefs about Software Defect Prediction",
                    "url": "https://consensus.app/papers/details/bdae7100aa4351a18e8cb614882f5201/?utm_source=claude_desktop",
                    "authors": "Shrikanth N. C. et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What explains the difference?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-54",
            "claim": "What is being built dominates the technique: in TDD experiments the task, and how finely the task description is broken down, predict quality more strongly than the development approach does",
            "grade": "strong",
            "boundary": "Established in experiments that deliberately varied the task; it bounds experiments rather than describing long-lived production work",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "A family of experiments on test-driven development",
                    "url": "https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop",
                    "authors": "Adrián Santos et al.",
                    "year": 2020
                },
                {
                    "n": 107,
                    "title": "An industry experiment on the effects of test-driven development on external quality and productivity",
                    "url": "https://consensus.app/papers/details/c577bb3641ec5ea8a7f45ff29bd21a8e/?utm_source=claude_desktop",
                    "authors": "Ayse Tosun Misirli et al.",
                    "year": 2016
                },
                {
                    "n": 108,
                    "title": "Investigating the Impact of Development Task on External Quality in Test-Driven Development: An Industry Experiment",
                    "url": "https://consensus.app/papers/details/bcbc49b86be35136996184ce37640b2d/?utm_source=claude_desktop",
                    "authors": "A. Tosun et al.",
                    "year": 2021
                },
                {
                    "n": 109,
                    "title": "A Controlled Experiment with Novice Developers on the Impact of Task Description Granularity on Software Quality in Test-Driven Development",
                    "url": "https://consensus.app/papers/details/8a20508e1a7f51a181c07488ab5447f4/?utm_source=claude_desktop",
                    "authors": "Evrim I. Karac et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What explains the green result?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-15",
            "claim": "The dominant causes of flakiness differ by language: order dependency dominates in Python while concurrency and async wait dominate in Java and JavaScript",
            "grade": "strong",
            "boundary": "Language is a proxy for what is built in it — Python's order dependency travels with its test frameworks and its workloads",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                },
                {
                    "n": 21,
                    "title": "Test Flakiness Across Programming Languages",
                    "url": "https://consensus.app/papers/details/27e95cbeb3ec5118b63d3911e1124766/?utm_source=claude_desktop",
                    "authors": "Keila Costa et al.",
                    "year": 2023
                },
                {
                    "n": 62,
                    "title": "An Empirical Study of Flaky Tests in JavaScript",
                    "url": "https://consensus.app/papers/details/8d6e6067167d50a69b000dcb1402bded/?utm_source=claude_desktop",
                    "authors": "Negar Hashemi et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What figure should you assume?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-103",
            "claim": "End-to-end and GUI test fragility is driven by the interface rather than by the logic: around 70% of the modifications to GUI test methods are induced by GUI changes, and GUI-related causes appear in about 55% of modified test methods",
            "grade": "strong",
            "boundary": "Open-source Android projects across six GUI automation frameworks; the proportions are of modified test methods, and adoption of these frameworks is itself low",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Mobile GUI Testing Fragility: A Study on Open-Source Android Applications",
                    "url": "https://consensus.app/papers/details/b7f0f2fecd685443a332f15a21fdc482/?utm_source=claude_desktop",
                    "authors": "Riccardo Coppola et al.",
                    "year": 2019
                },
                {
                    "n": 154,
                    "title": "Maintenance of Android Widget-Based GUI Testing: A Taxonomy of Test Case Modification Causes",
                    "url": "https://consensus.app/papers/details/6016d122ef7c5c2f8b30834f463dc686/?utm_source=claude_desktop",
                    "authors": "Riccardo Coppola et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What finds these faults cheaply?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-64",
            "claim": "Combinatorial testing detects real multi-factor faults in industrial systems and beats random testing where failure rates are low",
            "grade": "strong",
            "boundary": "Needs an input-space model of parameters and constraints; when that information is missing, a large random suite performs comparably at lower cost",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "An Empirical Comparison of Combinatorial Testing, Random Testing and Adaptive Random Testing",
                    "url": "https://consensus.app/papers/details/14768a1a408f58a4b9ec797755922cb2/?utm_source=claude_desktop",
                    "authors": "Huayao Wu et al.",
                    "year": 2020
                },
                {
                    "n": 96,
                    "title": "How does combinatorial testing perform in the real world: an empirical study",
                    "url": "https://consensus.app/papers/details/405db445212f5316a5b814ec171e6b1c/?utm_source=claude_desktop",
                    "authors": "Linghuan Hu et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What grows fastest?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-82",
            "claim": "Refactoring is a small share of changes and a large share of test churn: refactorings were 8% of atomic changes yet touched 38% of affected tests and were involved in almost half of failing test cases, while only 22% of refactored methods and fields were covered by an existing regression test",
            "grade": "moderate",
            "boundary": "Three open-source Java projects, with refactorings reconstructed by a tool rather than declared by their authors",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "An empirical investigation into the impact of refactoring on regression testing",
                    "url": "https://consensus.app/papers/details/bb92e9e9dd6e5ca09e1bfdfe1d4fb006/?utm_source=claude_desktop",
                    "authors": "Napol Rachatasumrit et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What halves the executions?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-92",
            "claim": "Testing changes in batches rather than one at a time roughly halves CI test executions and shortens feedback: a batch of four cuts executions by about 48% with no bisection required, and any project failing fewer than 40% of its builds gains",
            "grade": "moderate",
            "boundary": "Open-source Travis CI projects; the saving is strongly inverse to the failure rate, so a project that fails often gains nothing",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Software Batch Testing to Save Build Test Resources and to Reduce Feedback Time",
                    "url": "https://consensus.app/papers/details/672a098ca485580397631588384832c7/?utm_source=claude_desktop",
                    "authors": "Mohammad Javad Beheshtian et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What happened when those smells were refactored?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-48",
            "claim": "Flakiness and test smells overlap causally: 54% of flaky tests contained a test smell capable of causing the flakiness, and refactoring the smell removed the flakiness in each of those cases",
            "grade": "moderate",
            "boundary": "Three specific smells across 18 Java systems; 54% is the co-occurrence rate, not a general cure rate",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Does Refactoring of Test Smells Induce Fixing Flaky Tests?",
                    "url": "https://consensus.app/papers/details/0d1e355516bb5f289ac0308d9cd1807e/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2017
                },
                {
                    "n": 102,
                    "title": "On the use of test smells for prediction of flaky tests",
                    "url": "https://consensus.app/papers/details/f6388b6b455d5901907d6480a16ff7cb/?utm_source=claude_desktop",
                    "authors": "Bruno Henrique Pachulski Camara et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What happens to bugs found?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-50",
            "claim": "Automated unit test generation raises code coverage dramatically — up to a threefold increase — without increasing the number of bugs testers actually find",
            "grade": "moderate",
            "boundary": "Generated tests without maintained oracles, compared against manual testing under a time limit",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Does Automated Unit Test Generation Really Help Software Testers? A Controlled Empirical Study",
                    "url": "https://consensus.app/papers/details/9c104d42e79a5037b56b7f59544ae62e/?utm_source=claude_desktop",
                    "authors": "Gordon Fraser et al.",
                    "year": 2015
                },
                {
                    "n": 78,
                    "title": "A Large-Scale Evaluation of Automated Unit Test Generation Using EvoSuite",
                    "url": "https://consensus.app/papers/details/a2dc5ad2f71e52288a3937b54ea77a8e/?utm_source=claude_desktop",
                    "authors": "Gordon Fraser et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What happens to the bugs testers find?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-50",
            "claim": "Automated unit test generation raises code coverage dramatically — up to a threefold increase — without increasing the number of bugs testers actually find",
            "grade": "moderate",
            "boundary": "Generated tests without maintained oracles, compared against manual testing under a time limit",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Does Automated Unit Test Generation Really Help Software Testers? A Controlled Empirical Study",
                    "url": "https://consensus.app/papers/details/9c104d42e79a5037b56b7f59544ae62e/?utm_source=claude_desktop",
                    "authors": "Gordon Fraser et al.",
                    "year": 2015
                },
                {
                    "n": 78,
                    "title": "A Large-Scale Evaluation of Automated Unit Test Generation Using EvoSuite",
                    "url": "https://consensus.app/papers/details/a2dc5ad2f71e52288a3937b54ea77a8e/?utm_source=claude_desktop",
                    "authors": "Gordon Fraser et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What happens to the concentration?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-68",
            "claim": "Faults concentrate in a small minority of modules and that concentration persists across test phases and releases, while module size does not predict which modules they are",
            "grade": "strong",
            "boundary": "Telecommunications and industrial systems across two independent replications; the pattern establishes that concentration exists, not how to find it in advance",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "A Replicated Quantitative Analysis of Fault Distributions in Complex Software Systems",
                    "url": "https://consensus.app/papers/details/9e8e0e4de96554bc8f9639ea431635dc/?utm_source=claude_desktop",
                    "authors": "Carina Andersson et al.",
                    "year": 2007
                },
                {
                    "n": 118,
                    "title": "A Second Replicated Quantitative Analysis of Fault Distributions in Complex Software Systems",
                    "url": "https://consensus.app/papers/details/d34a271719a45b9d97ec611e4ea6f3f7/?utm_source=claude_desktop",
                    "authors": "Tihana Galinac Grbac et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "What happens to the score?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-90",
            "claim": "A test suite that already satisfies the structural coverage a safety standard requires can still leave faults undetected, and equivalent and duplicate mutants understate the gap until they are removed: a suite that scored 82% scored 92% once trivial compiler equivalence was applied",
            "grade": "moderate",
            "boundary": "One C codebase from the UK nuclear industry; killing the survivors grew the suite by 18%, and the software had no known real faults to validate against",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Evaluation of Mutation Testing in a Nuclear Industry Case Study",
                    "url": "https://consensus.app/papers/details/cf494286f26f5aa1a4433d70617831bf/?utm_source=claude_desktop",
                    "authors": "Pedro Delgado-Pérez et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What happens to those smells?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-58",
            "claim": "The test-smell catalogue is partly an artefact of Java and JUnit: under a framework with better fixture reuse the fixture-related smells largely disappear",
            "grade": "moderate",
            "boundary": "One language and framework pair across 164 projects; the smells that survive the change are the ones the framework does not address",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Assessing Diffusion and Perception of Test Smells in Scala Projects",
                    "url": "https://consensus.app/papers/details/d459a6b43c2152309eee793ca2e7302b/?utm_source=claude_desktop",
                    "authors": "Jonas De Bleser et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What happens to those tests?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-36",
            "claim": "Test doubles can themselves introduce test smells and outright mistakes into test code",
            "grade": "moderate",
            "boundary": "Android applications; several of the mistakes catalogued are specific to that framework's lifecycle",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Use of Test Doubles in Android Testing: An In-Depth Investigation",
                    "url": "https://consensus.app/papers/details/fa9b3062f1ff5070a69c709d2d062390/?utm_source=claude_desktop",
                    "authors": "M. Fazzini et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What has at least one industrial study found?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-31",
            "claim": "In at least one industrial context the monetary cost of writing unit tests exceeded the savings from the defects they prevented",
            "grade": "moderate",
            "boundary": "One application in one financial institution, under that paper's own cost model and its stated limitations",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Cost Effectiveness of Unit Testing: A Case Study in a Financial Institution",
                    "url": "https://consensus.app/papers/details/6e5d6e1add6f59468872241cfc9e3706/?utm_source=claude_desktop",
                    "authors": "Diego B. Delgado et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What has been established?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-56",
            "claim": "Rerunning is an expensive way to establish flakiness: reaching 95% confidence that a passing test is not flaky required an average of 170 reruns",
            "grade": "moderate",
            "boundary": "Python projects; an average across tests whose individual flip rates vary by orders of magnitude",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What has not been generated?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-112",
            "claim": "Automated test generation tools differ sharply from one another on coverage, mutation score, suite size, readability and real fault detection, so choosing one is a trade-off rather than picking the best",
            "grade": "moderate",
            "boundary": "Six Java tools on a common workflow; readability and usability were assessed by the experimenters, which is the softest part of the comparison",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "An Empirical Study on Automated Test Generation Tools for Java: Effectiveness and Challenges",
                    "url": "https://consensus.app/papers/details/9ceaaa9709a95b0ebc6430901dd18ae4/?utm_source=claude_desktop",
                    "authors": "X. Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What has one industrial study found?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-31",
            "claim": "In at least one industrial context the monetary cost of writing unit tests exceeded the savings from the defects they prevented",
            "grade": "moderate",
            "boundary": "One application in one financial institution, under that paper's own cost model and its stated limitations",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Cost Effectiveness of Unit Testing: A Case Study in a Financial Institution",
                    "url": "https://consensus.app/papers/details/6e5d6e1add6f59468872241cfc9e3706/?utm_source=claude_desktop",
                    "authors": "Diego B. Delgado et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What has the analysis found in real suites?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-101",
            "claim": "An assertion that depends on a value the test does not control is brittle by construction, and both brittle assertions and inputs no assertion ever checks can be found automatically",
            "grade": "moderate",
            "boundary": "Over 4,000 real JUnit tests analysed by dynamic tainting, finding 164 brittle assertions and 1,618 tests with unused inputs",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "Improving oracle quality by detecting brittle assertions and unused inputs in tests",
                    "url": "https://consensus.app/papers/details/6dfe1a392d49507aaf06cfb9113800f3/?utm_source=claude_desktop",
                    "authors": "Chen Huo et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What has the analysis of real suites found?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-101",
            "claim": "An assertion that depends on a value the test does not control is brittle by construction, and both brittle assertions and inputs no assertion ever checks can be found automatically",
            "grade": "moderate",
            "boundary": "Over 4,000 real JUnit tests analysed by dynamic tainting, finding 164 brittle assertions and 1,618 tests with unused inputs",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "Improving oracle quality by detecting brittle assertions and unused inputs in tests",
                    "url": "https://consensus.app/papers/details/6dfe1a392d49507aaf06cfb9113800f3/?utm_source=claude_desktop",
                    "authors": "Chen Huo et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What has the pilot not measured?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-106",
            "claim": "A technique can be adopted, shown to find defects, and still be abandoned: visual GUI testing was dropped after years of industrial use because its maintenance drawbacks outweighed the defects it found",
            "grade": "moderate",
            "boundary": "One company, replaced by a purpose-built test interface that does not exercise the GUI a user sees, so the replacement traded one limitation for another",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "On the long-term use of visual gui testing in industrial practice: a case study",
                    "url": "https://consensus.app/papers/details/9401a7e2f5675e658b204116fe15600d/?utm_source=claude_desktop",
                    "authors": "Emil Alégroth et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What has to change too?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-34",
            "claim": "Mocking increases coupling between test and production code; mocks introduced with a test persist for its whole lifetime and force test changes whenever production code changes",
            "grade": "moderate",
            "boundary": "Same Java/Mockito setting; coupling is measured by co-change, not by developer effort or defect escape",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Mock objects for testing java systems",
                    "url": "https://consensus.app/papers/details/9d5bd6153a6b5f23bafac4b9042f5e03/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What has your pipeline produced?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-93",
            "claim": "A green build is not proof the work was done: 11% of successful jobs are rerun by developers who do not trust them, and silent failures, where a job reports success having skipped part of its tasks, come from artifact operation errors, caching errors and ignored exit codes",
            "grade": "moderate",
            "boundary": "142,387 jobs across 81 industrial projects; the silent-failure categories come from 92 public issues, so the taxonomy is documented rather than measured at scale",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "On the Illusion of Success: An Empirical Study of Build Reruns and Silent Failures in Industrial CI",
                    "url": "https://consensus.app/papers/details/45ee35e31bb95ac295aabe662f345e7a/?utm_source=claude_desktop",
                    "authors": "Henri Aïdasso et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What have they established?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-98",
            "claim": "Letting the runtime be the oracle catches under 11% of faults, and embedded runtime assertions catch about 53% of what it misses",
            "grade": "moderate",
            "boundary": "Seven core Java classes and two sample programs against mutation-generated faults; the assertions were written by others, so this is not a best case constructed by the experimenters",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "An Empirical Evaluation of Assertions as Oracles",
                    "url": "https://consensus.app/papers/details/c4a6f9d0396c5b77aadabf8a2775b6b4/?utm_source=claude_desktop",
                    "authors": "Kavir Shrestha et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What have you built in?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-101",
            "claim": "An assertion that depends on a value the test does not control is brittle by construction, and both brittle assertions and inputs no assertion ever checks can be found automatically",
            "grade": "moderate",
            "boundary": "Over 4,000 real JUnit tests analysed by dynamic tainting, finding 164 brittle assertions and 1,618 tests with unused inputs",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "Improving oracle quality by detecting brittle assertions and unused inputs in tests",
                    "url": "https://consensus.app/papers/details/6dfe1a392d49507aaf06cfb9113800f3/?utm_source=claude_desktop",
                    "authors": "Chen Huo et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What have you coupled it to?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-108",
            "claim": "Defining, setting up and maintaining the test environment is a major cost driver in test automation and a recurring source of pitfalls, spanning test management, evolution, configuration and the automation of the environment itself",
            "grade": "moderate",
            "boundary": "A practitioner-facing analysis of challenges rather than a measurement of costs, so it names where the money goes without quantifying it",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Practical Challenges in Test Environment Management",
                    "url": "https://consensus.app/papers/details/244f98b0a7b65e188356534960d7f00c/?utm_source=claude_desktop",
                    "authors": "Rudolf Ramler et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What is coverage good for?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-07",
            "claim": "Coverage remains useful for identifying under-tested parts of a program but is not a valid quality target or stopping rule",
            "grade": "strong",
            "boundary": "Holds for structural criteria; the claim is about coverage as a target, and says nothing about which parts deserve covering",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Coverage is not strongly correlated with test suite effectiveness",
                    "url": "https://consensus.app/papers/details/df376df48f1851f489715142d8610d1b/?utm_source=claude_desktop",
                    "authors": "L. Inozemtseva et al.",
                    "year": 2014
                },
                {
                    "n": 9,
                    "title": "Code coverage for suite evaluation by developers",
                    "url": "https://consensus.app/papers/details/172ecd94961657678e4d9691b11ff821/?utm_source=claude_desktop",
                    "authors": "Rahul Gopinath et al.",
                    "year": 2014
                },
                {
                    "n": 53,
                    "title": "Experiments on the effectiveness of dataflow- and control-flow-based test adequacy criteria",
                    "url": "https://consensus.app/papers/details/b6012d55daea5bba9efc7607c902befb/?utm_source=claude_desktop",
                    "authors": "Monica Hutchins et al.",
                    "year": 1994
                },
                {
                    "n": 56,
                    "title": "The Risks of Coverage-Directed Test Case Generation",
                    "url": "https://consensus.app/papers/details/d109c2b646485830ab3de6ec1c81e7a6/?utm_source=claude_desktop",
                    "authors": "Gregory Gay et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What is it likely to omit?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-120",
            "claim": "Academia and industry only partly agree on what makes test code readable: of fourteen influence factors identified, seven appear in both literatures, two only in academic sources and five only in practitioner ones",
            "grade": "moderate",
            "boundary": "A systematic mapping of 19 primary studies plus 62 grey-literature sources, followed by a controlled experiment that confirmed an effect for half the test cases used",
            "role": "key",
            "sources": [
                {
                    "n": 170,
                    "title": "Investigating the readability of test code",
                    "url": "https://consensus.app/papers/details/6b7cb9d1e2825cb4b1ac24acfdfecefc/?utm_source=claude_desktop",
                    "authors": "Dietmar Winkler et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is missing?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-26",
            "claim": "History-based prioritisation using failure history alone is effective in CI and frequently matches or beats complex machine-learned models",
            "grade": "moderate",
            "boundary": "Requires a failure history that exists and is stable; new or restructured tests have none, and static techniques compete well on time-aware metrics",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Empirically evaluating readily available information for regression test optimization in continuous integration",
                    "url": "https://consensus.app/papers/details/faaf70458fee58adb60a92387c18fd02/?utm_source=claude_desktop",
                    "authors": "Daniel Elsner et al.",
                    "year": 2021
                },
                {
                    "n": 35,
                    "title": "Test Prioritization in Continuous Integration Environments",
                    "url": "https://consensus.app/papers/details/a4ffb770f51657fb8b51456006bd15fa/?utm_source=claude_desktop",
                    "authors": "Alireza Haghighatkhah et al.",
                    "year": 2018
                },
                {
                    "n": 92,
                    "title": "How Do Static and Dynamic Test Case Prioritization Techniques Perform on Modern Software Systems? An Extensive Study on GitHub Projects",
                    "url": "https://consensus.app/papers/details/0df02c833c8758d0839050bf4977d000/?utm_source=claude_desktop",
                    "authors": "Qi Luo et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What is most likely to break?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-81",
            "claim": "Most refactoring operations seldom break tests, and renames are the exception: renaming an attribute or a class has a markedly higher chance of breaking the suite, while adding a parameter or changing a return type takes the most lines to repair",
            "grade": "moderate",
            "boundary": "615,196 test cases; measured on IDE-supported Java refactorings, so a language without that tooling may differ",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Does Refactoring Break Tests and to What Extent?",
                    "url": "https://consensus.app/papers/details/f341eb6f99695199842e77f4dfdee33c/?utm_source=claude_desktop",
                    "authors": "Yutaro Kashiwa et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is that assertion?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-101",
            "claim": "An assertion that depends on a value the test does not control is brittle by construction, and both brittle assertions and inputs no assertion ever checks can be found automatically",
            "grade": "moderate",
            "boundary": "Over 4,000 real JUnit tests analysed by dynamic tainting, finding 164 brittle assertions and 1,618 tests with unused inputs",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "Improving oracle quality by detecting brittle assertions and unused inputs in tests",
                    "url": "https://consensus.app/papers/details/6dfe1a392d49507aaf06cfb9113800f3/?utm_source=claude_desktop",
                    "authors": "Chen Huo et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What is that method?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-107",
            "claim": "Finding the covered statements that no oracle observes is a cheap substitute for mutation analysis when locating where a suite falls short: identifying pseudo-tested statements ran in seconds against minutes for dynamic slicing and over an hour for observational slicing, and isolated the code with the lowest mutation scores",
            "grade": "moderate",
            "boundary": "Thirty Java classes from six open-source projects; the three approaches disagree about which statements count as unobserved, so the cheapest is not the most thorough",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Where Tests Fall Short: Empirically Analyzing Oracle Gaps in Covered Code",
                    "url": "https://consensus.app/papers/details/e25514b5ff8f5597ac03a7205f630ce1/?utm_source=claude_desktop",
                    "authors": "Megan Maton et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is that share?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-82",
            "claim": "Refactoring is a small share of changes and a large share of test churn: refactorings were 8% of atomic changes yet touched 38% of affected tests and were involved in almost half of failing test cases, while only 22% of refactored methods and fields were covered by an existing regression test",
            "grade": "moderate",
            "boundary": "Three open-source Java projects, with refactorings reconstructed by a tool rather than declared by their authors",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "An empirical investigation into the impact of refactoring on regression testing",
                    "url": "https://consensus.app/papers/details/bb92e9e9dd6e5ca09e1bfdfe1d4fb006/?utm_source=claude_desktop",
                    "authors": "Napol Rachatasumrit et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What is that statement called?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-40",
            "claim": "Coverage counts lines executed, not lines checked: even in mature suites a mean of 34 percentage points of covered code is observed by no test oracle, and that gap correlates strongly and negatively with fault detection",
            "grade": "moderate",
            "boundary": "13 Java applications measured against assertion-based oracles; systems checking state by other means are not covered",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Measuring and Mitigating Gaps in Structural Testing",
                    "url": "https://consensus.app/papers/details/4d085a937a8c5d5395c24c046b9c5631/?utm_source=claude_desktop",
                    "authors": "Soneya Binta Hossain et al.",
                    "year": 2023
                },
                {
                    "n": 58,
                    "title": "A Brief Survey on Oracle-based Test Adequacy Metrics",
                    "url": "https://consensus.app/papers/details/bbd58ae3cc0f516d82e1067d09e0d9fe/?utm_source=claude_desktop",
                    "authors": "Soneya Binta Hossain et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-102",
            "claim": "A test that executes the faulty line will catch the fault",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 148,
                    "title": "An Empirical Evaluation of Assertions as Oracles",
                    "url": "https://consensus.app/papers/details/c4a6f9d0396c5b77aadabf8a2775b6b4/?utm_source=claude_desktop",
                    "authors": "Kavir Shrestha et al.",
                    "year": 2011
                },
                {
                    "n": 152,
                    "title": "Where Tests Fall Short: Empirically Analyzing Oracle Gaps in Covered Code",
                    "url": "https://consensus.app/papers/details/e25514b5ff8f5597ac03a7205f630ce1/?utm_source=claude_desktop",
                    "authors": "Megan Maton et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is that test bound to?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-80",
            "claim": "Tests reach past the public API more often than the advice admits: about 28% of Java projects contain tests that call non-public methods directly, and developers are split on whether that is acceptable, with those favouring public-API-only testing tending to be the more experienced",
            "grade": "moderate",
            "boundary": "4,801 open-source Java projects, plus a survey of 73 developers and 60 StackOverflow posts; the experience split is self-reported",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Private-Keep Out? Understanding How Developers Account for Code Visibility in Unit Testing",
                    "url": "https://consensus.app/papers/details/bf63e3c8bab652bbaa1450722a737954/?utm_source=claude_desktop",
                    "authors": "Muhammad Firhard Roslan et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-85",
            "claim": "Renaming a private helper cannot break a test, because tests exercise behaviour through the public API",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 131,
                    "title": "Private-Keep Out? Understanding How Developers Account for Code Visibility in Unit Testing",
                    "url": "https://consensus.app/papers/details/bf63e3c8bab652bbaa1450722a737954/?utm_source=claude_desktop",
                    "authors": "Muhammad Firhard Roslan et al.",
                    "year": 2024
                },
                {
                    "n": 132,
                    "title": "Does Refactoring Break Tests and to What Extent?",
                    "url": "https://consensus.app/papers/details/f341eb6f99695199842e77f4dfdee33c/?utm_source=claude_desktop",
                    "authors": "Yutaro Kashiwa et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is the alternative you are avoiding?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-62",
            "claim": "Mutants are a defensible stand-in for real faults when comparing test criteria: generated mutants predict the detection of real faults, and hand-seeded faults distort results more",
            "grade": "strong",
            "boundary": "Established for control and data-flow criteria on middle-sized programs; which operators are used still moves the score",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Using Mutation Analysis for Assessing and Comparing Testing Coverage Criteria",
                    "url": "https://consensus.app/papers/details/208447b09f6c5cb78a08c0db961fa3e7/?utm_source=claude_desktop",
                    "authors": "J. Andrews et al.",
                    "year": 2006
                },
                {
                    "n": 94,
                    "title": "On the Use of Mutation Faults in Empirical Assessments of Test Case Prioritization Techniques",
                    "url": "https://consensus.app/papers/details/af1c91f662a756c2bcdad42cc3e022a8/?utm_source=claude_desktop",
                    "authors": "Hyunsook Do et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "What is the argument that holds?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-72",
            "claim": "Roughly three quarters of the defects found in code review do not affect visible functionality: they are evolvability defects that make the code easier to understand and change, which is a benefit execution-based testing cannot deliver at all",
            "grade": "strong",
            "boundary": "Nine industrial C/C++ and 23 student Java reviews, classified by hand; the split is of defects found, not of defects present",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "What Types of Defects Are Really Discovered in Code Reviews?",
                    "url": "https://consensus.app/papers/details/050d35cb22a15bd7a7e75721290f8d5d/?utm_source=claude_desktop",
                    "authors": "M. Mäntylä et al.",
                    "year": 2009
                },
                {
                    "n": 123,
                    "title": "Expectations, outcomes, and challenges of modern code review",
                    "url": "https://consensus.app/papers/details/6fc7253ce1565f6b928f40b0b98cafe1/?utm_source=claude_desktop",
                    "authors": "Alberto Bacchelli et al.",
                    "year": 2013
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-71",
            "claim": "Reviewers say finding defects is the point of code review, and most of what review actually produces is something else",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 122,
                    "title": "What Types of Defects Are Really Discovered in Code Reviews?",
                    "url": "https://consensus.app/papers/details/050d35cb22a15bd7a7e75721290f8d5d/?utm_source=claude_desktop",
                    "authors": "M. Mäntylä et al.",
                    "year": 2009
                },
                {
                    "n": 123,
                    "title": "Expectations, outcomes, and challenges of modern code review",
                    "url": "https://consensus.app/papers/details/6fc7253ce1565f6b928f40b0b98cafe1/?utm_source=claude_desktop",
                    "authors": "Alberto Bacchelli et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What is the best available predictor?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-68",
            "claim": "Faults concentrate in a small minority of modules and that concentration persists across test phases and releases, while module size does not predict which modules they are",
            "grade": "strong",
            "boundary": "Telecommunications and industrial systems across two independent replications; the pattern establishes that concentration exists, not how to find it in advance",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "A Replicated Quantitative Analysis of Fault Distributions in Complex Software Systems",
                    "url": "https://consensus.app/papers/details/9e8e0e4de96554bc8f9639ea431635dc/?utm_source=claude_desktop",
                    "authors": "Carina Andersson et al.",
                    "year": 2007
                },
                {
                    "n": 118,
                    "title": "A Second Replicated Quantitative Analysis of Fault Distributions in Complex Software Systems",
                    "url": "https://consensus.app/papers/details/d34a271719a45b9d97ec611e4ea6f3f7/?utm_source=claude_desktop",
                    "authors": "Tihana Galinac Grbac et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "What is the cheaper first move?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-26",
            "claim": "History-based prioritisation using failure history alone is effective in CI and frequently matches or beats complex machine-learned models",
            "grade": "moderate",
            "boundary": "Requires a failure history that exists and is stable; new or restructured tests have none, and static techniques compete well on time-aware metrics",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Empirically evaluating readily available information for regression test optimization in continuous integration",
                    "url": "https://consensus.app/papers/details/faaf70458fee58adb60a92387c18fd02/?utm_source=claude_desktop",
                    "authors": "Daniel Elsner et al.",
                    "year": 2021
                },
                {
                    "n": 35,
                    "title": "Test Prioritization in Continuous Integration Environments",
                    "url": "https://consensus.app/papers/details/a4ffb770f51657fb8b51456006bd15fa/?utm_source=claude_desktop",
                    "authors": "Alireza Haghighatkhah et al.",
                    "year": 2018
                },
                {
                    "n": 92,
                    "title": "How Do Static and Dynamic Test Case Prioritization Techniques Perform on Modern Software Systems? An Extensive Study on GitHub Projects",
                    "url": "https://consensus.app/papers/details/0df02c833c8758d0839050bf4977d000/?utm_source=claude_desktop",
                    "authors": "Qi Luo et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What is the cheaper substitute?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-107",
            "claim": "Finding the covered statements that no oracle observes is a cheap substitute for mutation analysis when locating where a suite falls short: identifying pseudo-tested statements ran in seconds against minutes for dynamic slicing and over an hour for observational slicing, and isolated the code with the lowest mutation scores",
            "grade": "moderate",
            "boundary": "Thirty Java classes from six open-source projects; the three approaches disagree about which statements count as unobserved, so the cheapest is not the most thorough",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Where Tests Fall Short: Empirically Analyzing Oracle Gaps in Covered Code",
                    "url": "https://consensus.app/papers/details/e25514b5ff8f5597ac03a7205f630ce1/?utm_source=claude_desktop",
                    "authors": "Megan Maton et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the cheapest first check?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-113",
            "claim": "Complexity does not straightforwardly increase flakiness: distributed tests had a lower flaky failure rate than non-distributed ones, and the relationship between flakiness and the memory or CPU a test needs was inconclusive",
            "grade": "moderate",
            "boundary": "One product over twelve weeks, where average execution time was the strongest correlate at r = 0.79; the surprising results are single-context",
            "role": "key",
            "sources": [
                {
                    "n": 163,
                    "title": "Do Test and Environmental Complexity Increase Flakiness? An Empirical Study of SAP HANA",
                    "url": "https://consensus.app/papers/details/4cb650001bf05f148b6f9eccc3377cb1/?utm_source=claude_desktop",
                    "authors": "Alexander Berndt et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is the defensible reason?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-116",
            "claim": "Deliberately keeping some tests that a coverage criterion calls redundant recovers much of the fault detection that minimisation loses, at a small cost in how much the suite shrinks",
            "grade": "moderate",
            "boundary": "Implemented by modifying an existing minimisation heuristic, so the gain is measured against that heuristic rather than against every reduction approach",
            "role": "key",
            "sources": [
                {
                    "n": 166,
                    "title": "Improving Fault Detection Capability by Selectively Retaining Test Cases during Test Suite Reduction",
                    "url": "https://consensus.app/papers/details/7d644faaa6045ecbb927e2376404324b/?utm_source=claude_desktop",
                    "authors": "D. Jeffrey et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "What is the established approach?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-111",
            "claim": "Testing in the deployed field, to catch what in-house testing cannot, is an established family of techniques rather than an anomaly, with a body of approaches categorised by the environment and the system they run against",
            "grade": "moderate",
            "boundary": "A systematic survey of 80 studies; a catalogue of what exists rather than evidence that field testing outperforms in-house testing",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "A Survey of Field-based Testing Techniques",
                    "url": "https://consensus.app/papers/details/9b5ab8cbbc1e528ea9b2d404df9e8dc6/?utm_source=claude_desktop",
                    "authors": "A. Bertolino et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is the expected outcome?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-112",
            "claim": "Automated test generation tools differ sharply from one another on coverage, mutation score, suite size, readability and real fault detection, so choosing one is a trade-off rather than picking the best",
            "grade": "moderate",
            "boundary": "Six Java tools on a common workflow; readability and usability were assessed by the experimenters, which is the softest part of the comparison",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "An Empirical Study on Automated Test Generation Tools for Java: Effectiveness and Challenges",
                    "url": "https://consensus.app/papers/details/9ceaaa9709a95b0ebc6430901dd18ae4/?utm_source=claude_desktop",
                    "authors": "X. Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is the first risk to manage?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-79",
            "claim": "Performance testing carries its own catalogue of recurring mistakes, empirically grounded at 29 bad practices spanning the design, implementation and execution of a performance test",
            "grade": "moderate",
            "boundary": "Gray literature review of 415 practitioner sources plus a practitioner survey and interviews, so this is documented practice rather than measured outcome",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "A Taxonomy of Bad Practices in Software Performance Testing: Insights from Gray Literature and Practitioner Validation",
                    "url": "https://consensus.app/papers/details/3c1075c9b6625e87a28b73e2bfba4c54/?utm_source=claude_desktop",
                    "authors": "S. Di Meglio et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the fix?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-14",
            "claim": "Test flakiness is pervasive across ecosystems and is dominated by a small number of root causes — async wait and concurrency, test order dependency, and test infrastructure",
            "grade": "strong",
            "boundary": "Open-source-dominated samples mined from issues and commits, so proportions reflect what developers recorded",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "An empirical analysis of flaky tests",
                    "url": "https://consensus.app/papers/details/2a95d4714d415879a9847a2c427a8d9a/?utm_source=claude_desktop",
                    "authors": "Q. Luo et al.",
                    "year": 2014
                },
                {
                    "n": 18,
                    "title": "A Survey of Flaky Tests",
                    "url": "https://consensus.app/papers/details/3f5d5d111ba15665b4967ca396d0febd/?utm_source=claude_desktop",
                    "authors": "Owain Parry et al.",
                    "year": 2022
                },
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                },
                {
                    "n": 21,
                    "title": "Test Flakiness Across Programming Languages",
                    "url": "https://consensus.app/papers/details/27e95cbeb3ec5118b63d3911e1124766/?utm_source=claude_desktop",
                    "authors": "Keila Costa et al.",
                    "year": 2023
                },
                {
                    "n": 62,
                    "title": "An Empirical Study of Flaky Tests in JavaScript",
                    "url": "https://consensus.app/papers/details/8d6e6067167d50a69b000dcb1402bded/?utm_source=claude_desktop",
                    "authors": "Negar Hashemi et al.",
                    "year": 2022
                },
                {
                    "n": 63,
                    "title": "Root causing flaky tests in a large-scale industrial setting",
                    "url": "https://consensus.app/papers/details/1b74f9b231455c80821056fca1b93dd7/?utm_source=claude_desktop",
                    "authors": "Wing Lam et al.",
                    "year": 2019
                },
                {
                    "n": 67,
                    "title": "Test flakiness' causes, detection, impact and responses: A multivocal review",
                    "url": "https://consensus.app/papers/details/d071c6bceade51d889479161f3031de0/?utm_source=claude_desktop",
                    "authors": "Amjed Tahir et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What is the honest answer?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-105",
            "claim": "Flakiness cost one industrial project about 2.5% of productive developer time, and rerunning is the cheap part: an automatic rerun cost fractions of a cent against several dollars for a manual investigation of the same failure",
            "grade": "moderate",
            "boundary": "One commercial project of about a million lines over five years; the conclusion drawn there was to shift effort from investigation towards automatic reruns, which is context-specific",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Cost of Flaky Tests in Continuous Integration: An Industrial Case Study",
                    "url": "https://consensus.app/papers/details/fc119ede8db05a25b2ae82bd40872f70/?utm_source=claude_desktop",
                    "authors": "Fabian Leinen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is the honest counter-argument?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-99",
            "claim": "A more elaborate oracle is not proportionally better: checking part of the output state reveals nearly as many failures as checking all of it, and checking state less often is about as effective as checking it more often",
            "grade": "moderate",
            "boundary": "Model-based testing with ten oracle strategies against two baselines; the finding is about where extra checking stops paying, not about whether checking pays",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Test Oracle Strategies for Model-Based Testing",
                    "url": "https://consensus.app/papers/details/63ab370b461f5dd9a99a368988d9be28/?utm_source=claude_desktop",
                    "authors": "Nan Li et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What is the honest figure?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-46",
            "claim": "A large share of CI test failures are not defects in the system under test: 18% of test suite executions fail, 13% of those failures are flaky, and 26% of the non-flaky failures come from broken or obsolete tests",
            "grade": "moderate",
            "boundary": "61 Travis CI Java projects; the proportions move with suite maturity and with how aggressively the team prunes tests",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Measuring the cost of regression testing in practice: a study of Java projects using continuous integration",
                    "url": "https://consensus.app/papers/details/51edf4444f895966b33d543a9ae397e5/?utm_source=claude_desktop",
                    "authors": "Adriaan Labuschagne et al.",
                    "year": 2017
                },
                {
                    "n": 84,
                    "title": "So much more than test cases - An industrial study on testing of software units and components",
                    "url": "https://consensus.app/papers/details/45ccd00b3d235021bb393e631ee567c5/?utm_source=claude_desktop",
                    "authors": "Torvald Mårtensson",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the known remedy?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-116",
            "claim": "Deliberately keeping some tests that a coverage criterion calls redundant recovers much of the fault detection that minimisation loses, at a small cost in how much the suite shrinks",
            "grade": "moderate",
            "boundary": "Implemented by modifying an existing minimisation heuristic, so the gain is measured against that heuristic rather than against every reduction approach",
            "role": "key",
            "sources": [
                {
                    "n": 166,
                    "title": "Improving Fault Detection Capability by Selectively Retaining Test Cases during Test Suite Reduction",
                    "url": "https://consensus.app/papers/details/7d644faaa6045ecbb927e2376404324b/?utm_source=claude_desktop",
                    "authors": "D. Jeffrey et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "What is the largest known category?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-94",
            "claim": "A legitimate build failure is often unrelated to the change that triggered it, and deciding which it is costs a developer a median of four hours; unrelated test failures account for a fifth of those cases",
            "grade": "moderate",
            "boundary": "77,354 build failures across seven open-source projects; \"unrelated\" is as developers labelled it, which is the judgment being measured",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Is this build failure related to my patch? An empirical study of unrelated build failures in continuous integration",
                    "url": "https://consensus.app/papers/details/aa3a52cd1f6f5343af257276e9549e57/?utm_source=claude_desktop",
                    "authors": "Yonghui Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the measured cost?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-17",
            "claim": "Flaky tests erode developer trust in the test suite, and developers who encounter them more often become more likely to ignore genuine test failures",
            "grade": "strong",
            "boundary": "Trust is self-reported in surveys and interviews; no study measures real defects actually missed as a result",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "A Survey of Flaky Tests",
                    "url": "https://consensus.app/papers/details/3f5d5d111ba15665b4967ca396d0febd/?utm_source=claude_desktop",
                    "authors": "Owain Parry et al.",
                    "year": 2022
                },
                {
                    "n": 22,
                    "title": "A Qualitative Study on the Sources, Impacts, and Mitigation Strategies of Flaky Tests",
                    "url": "https://consensus.app/papers/details/5374864c0b5c5675a8e51a480ced77f3/?utm_source=claude_desktop",
                    "authors": "Sarra Habchi et al.",
                    "year": 2021
                },
                {
                    "n": 23,
                    "title": "Surveying the Developer Experience of Flaky Tests",
                    "url": "https://consensus.app/papers/details/853fece02ac05ed3a5f25b53b805e1ca/?utm_source=claude_desktop",
                    "authors": "Michael C Hilton",
                    "year": 2022
                }
            ]
        }
    ],
    "What is the most likely cause?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-14",
            "claim": "Test flakiness is pervasive across ecosystems and is dominated by a small number of root causes — async wait and concurrency, test order dependency, and test infrastructure",
            "grade": "strong",
            "boundary": "Open-source-dominated samples mined from issues and commits, so proportions reflect what developers recorded",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "An empirical analysis of flaky tests",
                    "url": "https://consensus.app/papers/details/2a95d4714d415879a9847a2c427a8d9a/?utm_source=claude_desktop",
                    "authors": "Q. Luo et al.",
                    "year": 2014
                },
                {
                    "n": 18,
                    "title": "A Survey of Flaky Tests",
                    "url": "https://consensus.app/papers/details/3f5d5d111ba15665b4967ca396d0febd/?utm_source=claude_desktop",
                    "authors": "Owain Parry et al.",
                    "year": 2022
                },
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                },
                {
                    "n": 21,
                    "title": "Test Flakiness Across Programming Languages",
                    "url": "https://consensus.app/papers/details/27e95cbeb3ec5118b63d3911e1124766/?utm_source=claude_desktop",
                    "authors": "Keila Costa et al.",
                    "year": 2023
                },
                {
                    "n": 62,
                    "title": "An Empirical Study of Flaky Tests in JavaScript",
                    "url": "https://consensus.app/papers/details/8d6e6067167d50a69b000dcb1402bded/?utm_source=claude_desktop",
                    "authors": "Negar Hashemi et al.",
                    "year": 2022
                },
                {
                    "n": 63,
                    "title": "Root causing flaky tests in a large-scale industrial setting",
                    "url": "https://consensus.app/papers/details/1b74f9b231455c80821056fca1b93dd7/?utm_source=claude_desktop",
                    "authors": "Wing Lam et al.",
                    "year": 2019
                },
                {
                    "n": 67,
                    "title": "Test flakiness' causes, detection, impact and responses: A multivocal review",
                    "url": "https://consensus.app/papers/details/d071c6bceade51d889479161f3031de0/?utm_source=claude_desktop",
                    "authors": "Amjed Tahir et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What is the most likely gap?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-111",
            "claim": "Testing in the deployed field, to catch what in-house testing cannot, is an established family of techniques rather than an anomaly, with a body of approaches categorised by the environment and the system they run against",
            "grade": "moderate",
            "boundary": "A systematic survey of 80 studies; a catalogue of what exists rather than evidence that field testing outperforms in-house testing",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "A Survey of Field-based Testing Techniques",
                    "url": "https://consensus.app/papers/details/9b5ab8cbbc1e528ea9b2d404df9e8dc6/?utm_source=claude_desktop",
                    "authors": "A. Bertolino et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is the recognised response?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-111",
            "claim": "Testing in the deployed field, to catch what in-house testing cannot, is an established family of techniques rather than an anomaly, with a body of approaches categorised by the environment and the system they run against",
            "grade": "moderate",
            "boundary": "A systematic survey of 80 studies; a catalogue of what exists rather than evidence that field testing outperforms in-house testing",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "A Survey of Field-based Testing Techniques",
                    "url": "https://consensus.app/papers/details/9b5ab8cbbc1e528ea9b2d404df9e8dc6/?utm_source=claude_desktop",
                    "authors": "A. Bertolino et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is the report worth?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-59",
            "claim": "Test smell detection is unreliable: heuristic tools misclassify over 70% of instances and machine-learned detectors do not exceed an average F-measure of 51%",
            "grade": "moderate",
            "boundary": "Four to six smell types on hand-annotated Java datasets; the tools may be accurate on smells nobody measured",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Test smells 20 years later: detectability, validity, and reliability",
                    "url": "https://consensus.app/papers/details/d35bc8a91d2258cc99c0adae558f9e65/?utm_source=claude_desktop",
                    "authors": "Annibale Panichella et al.",
                    "year": 2022
                },
                {
                    "n": 101,
                    "title": "Machine learning-based test smell detection",
                    "url": "https://consensus.app/papers/details/a82e0370c2d95e96ba636b99fc3d4239/?utm_source=claude_desktop",
                    "authors": "Valeria Pontillo et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What is the right comparison?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-88",
            "claim": "Strategies for choosing which mutants to run barely beat choosing them at random: the theoretical ceiling for improvement over random sampling is about 13%, and no evaluated strategy, including operator selection and stratified sampling, exceeded 5%",
            "grade": "strong",
            "boundary": "Real-world open-source subjects; the comparison is against random sampling of the same size, so it bounds selection strategies rather than mutation testing itself",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Mutation Reduction Strategies Considered Harmful",
                    "url": "https://consensus.app/papers/details/19b1385eeb3c5454bfbb60f2e3edcc20/?utm_source=claude_desktop",
                    "authors": "Rahul Gopinath et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-89",
            "claim": "Choosing the right mutation operators is how a team makes mutation testing affordable",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 140,
                    "title": "Mutation Reduction Strategies Considered Harmful",
                    "url": "https://consensus.app/papers/details/19b1385eeb3c5454bfbb60f2e3edcc20/?utm_source=claude_desktop",
                    "authors": "Rahul Gopinath et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What is the right response?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-24",
            "claim": "Most individual test smell types have only a minimal effect on post-release defects, and current smell-detection rules are widely judged too strict and poorly matched to real maintainability concerns",
            "grade": "moderate",
            "boundary": "Measured through the same detection rules whose accuracy is disputed, so a minimal effect may be a measurement artefact",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Test smells 20 years later: detectability, validity, and reliability",
                    "url": "https://consensus.app/papers/details/d35bc8a91d2258cc99c0adae558f9e65/?utm_source=claude_desktop",
                    "authors": "Annibale Panichella et al.",
                    "year": 2022
                },
                {
                    "n": 31,
                    "title": "The secret life of test smells - an empirical study on test smell evolution and maintenance",
                    "url": "https://consensus.app/papers/details/8678a777a8415f6ab8b734aac2a6f2fa/?utm_source=claude_desktop",
                    "authors": "Dong Jae Kim et al.",
                    "year": 2021
                },
                {
                    "n": 101,
                    "title": "Machine learning-based test smell detection",
                    "url": "https://consensus.app/papers/details/a82e0370c2d95e96ba636b99fc3d4239/?utm_source=claude_desktop",
                    "authors": "Valeria Pontillo et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What is the sharpest evidence?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-93",
            "claim": "A green build is not proof the work was done: 11% of successful jobs are rerun by developers who do not trust them, and silent failures, where a job reports success having skipped part of its tasks, come from artifact operation errors, caching errors and ignored exit codes",
            "grade": "moderate",
            "boundary": "142,387 jobs across 81 industrial projects; the silent-failure categories come from 92 public issues, so the taxonomy is documented rather than measured at scale",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "On the Illusion of Success: An Empirical Study of Build Reruns and Silent Failures in Industrial CI",
                    "url": "https://consensus.app/papers/details/45ee35e31bb95ac295aabe662f345e7a/?utm_source=claude_desktop",
                    "authors": "Henri Aïdasso et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the state of that evidence?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-13",
            "claim": "Studies using real bugs in large systems have found statistically significant coverage-to-bug-detection correlations, contradicting the mutation-based studies — whether coverage predicts effectiveness is disputed rather than settled",
            "grade": "strong",
            "boundary": "Documents a disagreement rather than resolving it; both sides are Java-dominated and use generated suites",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Code coverage and test suite effectiveness: Empirical study with real bugs in large systems",
                    "url": "https://consensus.app/papers/details/57933170b0a95fb291ea35275fc9d11e/?utm_source=claude_desktop",
                    "authors": "Pavneet Singh Kochhar et al.",
                    "year": 2015
                },
                {
                    "n": 50,
                    "title": "On factors that impact the relationship between code coverage and test suite effectiveness: a survey",
                    "url": "https://consensus.app/papers/details/b9b54a478dd05a82873a2a7939a04cb7/?utm_source=claude_desktop",
                    "authors": "Maryam Barani et al.",
                    "year": 2023
                },
                {
                    "n": 51,
                    "title": "Revisiting the Relationship Between Fault Detection, Test Adequacy Criteria, and Test Set Size",
                    "url": "https://consensus.app/papers/details/579d4859d36957b991bf50edc5903cd2/?utm_source=claude_desktop",
                    "authors": "Yiqun Chen et al.",
                    "year": 2020
                },
                {
                    "n": 52,
                    "title": "The influence of size and coverage on test suite effectiveness",
                    "url": "https://consensus.app/papers/details/6315869ad630510da35ccad00b763cd6/?utm_source=claude_desktop",
                    "authors": "A. Namin et al.",
                    "year": 2009
                },
                {
                    "n": 54,
                    "title": "Effect of test set size and block coverage on the fault detection effectiveness",
                    "url": "https://consensus.app/papers/details/df7f445e1bf75050b0b378f007d2c196/?utm_source=claude_desktop",
                    "authors": "W. E. Wong et al.",
                    "year": 1994
                }
            ]
        }
    ],
    "What is the strongest case for changing it?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-17",
            "claim": "Flaky tests erode developer trust in the test suite, and developers who encounter them more often become more likely to ignore genuine test failures",
            "grade": "strong",
            "boundary": "Trust is self-reported in surveys and interviews; no study measures real defects actually missed as a result",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "A Survey of Flaky Tests",
                    "url": "https://consensus.app/papers/details/3f5d5d111ba15665b4967ca396d0febd/?utm_source=claude_desktop",
                    "authors": "Owain Parry et al.",
                    "year": 2022
                },
                {
                    "n": 22,
                    "title": "A Qualitative Study on the Sources, Impacts, and Mitigation Strategies of Flaky Tests",
                    "url": "https://consensus.app/papers/details/5374864c0b5c5675a8e51a480ced77f3/?utm_source=claude_desktop",
                    "authors": "Sarra Habchi et al.",
                    "year": 2021
                },
                {
                    "n": 23,
                    "title": "Surveying the Developer Experience of Flaky Tests",
                    "url": "https://consensus.app/papers/details/853fece02ac05ed3a5f25b53b805e1ca/?utm_source=claude_desktop",
                    "authors": "Michael C Hilton",
                    "year": 2022
                }
            ]
        }
    ],
    "What is the strongest objection?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-07",
            "claim": "Coverage remains useful for identifying under-tested parts of a program but is not a valid quality target or stopping rule",
            "grade": "strong",
            "boundary": "Holds for structural criteria; the claim is about coverage as a target, and says nothing about which parts deserve covering",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Coverage is not strongly correlated with test suite effectiveness",
                    "url": "https://consensus.app/papers/details/df376df48f1851f489715142d8610d1b/?utm_source=claude_desktop",
                    "authors": "L. Inozemtseva et al.",
                    "year": 2014
                },
                {
                    "n": 9,
                    "title": "Code coverage for suite evaluation by developers",
                    "url": "https://consensus.app/papers/details/172ecd94961657678e4d9691b11ff821/?utm_source=claude_desktop",
                    "authors": "Rahul Gopinath et al.",
                    "year": 2014
                },
                {
                    "n": 53,
                    "title": "Experiments on the effectiveness of dataflow- and control-flow-based test adequacy criteria",
                    "url": "https://consensus.app/papers/details/b6012d55daea5bba9efc7607c902befb/?utm_source=claude_desktop",
                    "authors": "Monica Hutchins et al.",
                    "year": 1994
                },
                {
                    "n": 56,
                    "title": "The Risks of Coverage-Directed Test Case Generation",
                    "url": "https://consensus.app/papers/details/d109c2b646485830ab3de6ec1c81e7a6/?utm_source=claude_desktop",
                    "authors": "Gregory Gay et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What is the suite proving?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-36",
            "claim": "Test doubles can themselves introduce test smells and outright mistakes into test code",
            "grade": "moderate",
            "boundary": "Android applications; several of the mistakes catalogued are specific to that framework's lifecycle",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Use of Test Doubles in Android Testing: An In-Depth Investigation",
                    "url": "https://consensus.app/papers/details/fa9b3062f1ff5070a69c709d2d062390/?utm_source=claude_desktop",
                    "authors": "M. Fazzini et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What is the technical answer?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-96",
            "claim": "Developers are not sure what a CI job failure means: inadequate testing is the most common technical reason for build breakage, lack of time the most common social one, and CI creates a false sense of confidence when its results are trusted without asking what they cover",
            "grade": "moderate",
            "boundary": "A survey of 158 CI users, so this is self-reported perception rather than a measurement of the builds themselves",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Work practices and challenges in continuous integration: A survey with Travis CI users",
                    "url": "https://consensus.app/papers/details/3a65403abc2a5522a8091374a0082f87/?utm_source=claude_desktop",
                    "authors": "Gustavo Pinto et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What is the underlying issue?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-83",
            "claim": "Ambient state is a flakiness cause in its own right, separate from async wait and order dependency: a test that reads the system clock, a randomness API or the environment is non-deterministic by construction, and controlling those APIs detects such tests more efficiently than rerunning does",
            "grade": "strong",
            "boundary": "Network and randomness APIs account for 13% of Python flakiness; the API-control result is a Java Standard Library technique, and generated tests skew far more to randomness than developer-written ones",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                },
                {
                    "n": 134,
                    "title": "Detecting Flaky Tests by Controlling Nondeterministic API Behavior",
                    "url": "https://consensus.app/papers/details/9bccca2ce2255b51a975d2bb6cefc4b7/?utm_source=claude_desktop",
                    "authors": "Hengchen Yuan et al.",
                    "year": 2026
                },
                {
                    "n": 135,
                    "title": "Detecting flaky tests in probabilistic and machine learning applications",
                    "url": "https://consensus.app/papers/details/eb6b3602957f567d8b224a3c08bfc053/?utm_source=claude_desktop",
                    "authors": "Saikat Dutta et al.",
                    "year": 2020
                },
                {
                    "n": 136,
                    "title": "Do Automatic Test Generation Tools Generate Flaky Tests?",
                    "url": "https://consensus.app/papers/details/b21e9aec1b6453e2863a8a865074ba39/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What justifies using mutants?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-62",
            "claim": "Mutants are a defensible stand-in for real faults when comparing test criteria: generated mutants predict the detection of real faults, and hand-seeded faults distort results more",
            "grade": "strong",
            "boundary": "Established for control and data-flow criteria on middle-sized programs; which operators are used still moves the score",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Using Mutation Analysis for Assessing and Comparing Testing Coverage Criteria",
                    "url": "https://consensus.app/papers/details/208447b09f6c5cb78a08c0db961fa3e7/?utm_source=claude_desktop",
                    "authors": "J. Andrews et al.",
                    "year": 2006
                },
                {
                    "n": 94,
                    "title": "On the Use of Mutation Faults in Empirical Assessments of Test Case Prioritization Techniques",
                    "url": "https://consensus.app/papers/details/af1c91f662a756c2bcdad42cc3e022a8/?utm_source=claude_desktop",
                    "authors": "Hyunsook Do et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "What kind of failure follows?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-29",
            "claim": "Parallelising test execution and prioritising tests are orthogonal optimisations that combine, with cost-aware prioritisation outperforming other techniques under parallel execution",
            "grade": "moderate",
            "boundary": "Cost-aware ordering needs per-test cost data that most projects do not collect",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Parallel Test Prioritization",
                    "url": "https://consensus.app/papers/details/f54731c50c345430bd1ca2be92a85f14/?utm_source=claude_desktop",
                    "authors": "Jianyi Zhou et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What makes it affordable?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-86",
            "claim": "Mutation testing becomes tractable by changing what is mutated rather than by sampling: mutate only the changed code at review time, filter mutants unlikely to interest a developer, and cap mutants per line, which yields orders of magnitude fewer mutants",
            "grade": "strong",
            "boundary": "Deployed across a two-billion-line codebase, 1,000+ projects and 24,000 developers; the approach assumes a code-review workflow to hang the mutants on",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Practical Mutation Testing at Scale: A view from Google",
                    "url": "https://consensus.app/papers/details/23be5f221a0358acbf9188339b52aac9/?utm_source=claude_desktop",
                    "authors": "Goran Petrović et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What makes that affordable?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-86",
            "claim": "Mutation testing becomes tractable by changing what is mutated rather than by sampling: mutate only the changed code at review time, filter mutants unlikely to interest a developer, and cap mutants per line, which yields orders of magnitude fewer mutants",
            "grade": "strong",
            "boundary": "Deployed across a two-billion-line codebase, 1,000+ projects and 24,000 developers; the approach assumes a code-review workflow to hang the mutants on",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Practical Mutation Testing at Scale: A view from Google",
                    "url": "https://consensus.app/papers/details/23be5f221a0358acbf9188339b52aac9/?utm_source=claude_desktop",
                    "authors": "Goran Petrović et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What makes that comparison unsafe?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-11",
            "claim": "Mutation score is not a stable measure: the same test suite and program yield very different mutation scores depending on which mutation operators are used",
            "grade": "moderate",
            "boundary": "Operator sets are researcher-chosen; for control and data-flow criteria mutants still predict real-fault detection",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Mutation Coverage is Not Strongly Correlated with Mutation Coverage",
                    "url": "https://consensus.app/papers/details/9c35d1b1fbb45f40b89de27fa83271b7/?utm_source=claude_desktop",
                    "authors": "Samia Alblwi et al.",
                    "year": 2024
                },
                {
                    "n": 89,
                    "title": "Using Mutation Analysis for Assessing and Comparing Testing Coverage Criteria",
                    "url": "https://consensus.app/papers/details/208447b09f6c5cb78a08c0db961fa3e7/?utm_source=claude_desktop",
                    "authors": "J. Andrews et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "What makes the report actionable?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-86",
            "claim": "Mutation testing becomes tractable by changing what is mutated rather than by sampling: mutate only the changed code at review time, filter mutants unlikely to interest a developer, and cap mutants per line, which yields orders of magnitude fewer mutants",
            "grade": "strong",
            "boundary": "Deployed across a two-billion-line codebase, 1,000+ projects and 24,000 developers; the approach assumes a code-review workflow to hang the mutants on",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Practical Mutation Testing at Scale: A view from Google",
                    "url": "https://consensus.app/papers/details/23be5f221a0358acbf9188339b52aac9/?utm_source=claude_desktop",
                    "authors": "Goran Petrović et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What may it justify?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-59",
            "claim": "Test smell detection is unreliable: heuristic tools misclassify over 70% of instances and machine-learned detectors do not exceed an average F-measure of 51%",
            "grade": "moderate",
            "boundary": "Four to six smell types on hand-annotated Java datasets; the tools may be accurate on smells nobody measured",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Test smells 20 years later: detectability, validity, and reliability",
                    "url": "https://consensus.app/papers/details/d35bc8a91d2258cc99c0adae558f9e65/?utm_source=claude_desktop",
                    "authors": "Annibale Panichella et al.",
                    "year": 2022
                },
                {
                    "n": 101,
                    "title": "Machine learning-based test smell detection",
                    "url": "https://consensus.app/papers/details/a82e0370c2d95e96ba636b99fc3d4239/?utm_source=claude_desktop",
                    "authors": "Valeria Pontillo et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What most likely changed?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-11",
            "claim": "Mutation score is not a stable measure: the same test suite and program yield very different mutation scores depending on which mutation operators are used",
            "grade": "moderate",
            "boundary": "Operator sets are researcher-chosen; for control and data-flow criteria mutants still predict real-fault detection",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Mutation Coverage is Not Strongly Correlated with Mutation Coverage",
                    "url": "https://consensus.app/papers/details/9c35d1b1fbb45f40b89de27fa83271b7/?utm_source=claude_desktop",
                    "authors": "Samia Alblwi et al.",
                    "year": 2024
                },
                {
                    "n": 89,
                    "title": "Using Mutation Analysis for Assessing and Comparing Testing Coverage Criteria",
                    "url": "https://consensus.app/papers/details/208447b09f6c5cb78a08c0db961fa3e7/?utm_source=claude_desktop",
                    "authors": "J. Andrews et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "What most likely ended it?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-106",
            "claim": "A technique can be adopted, shown to find defects, and still be abandoned: visual GUI testing was dropped after years of industrial use because its maintenance drawbacks outweighed the defects it found",
            "grade": "moderate",
            "boundary": "One company, replaced by a purpose-built test interface that does not exercise the GUI a user sees, so the replacement traded one limitation for another",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "On the long-term use of visual gui testing in industrial practice: a case study",
                    "url": "https://consensus.app/papers/details/9401a7e2f5675e658b204116fe15600d/?utm_source=claude_desktop",
                    "authors": "Emil Alégroth et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What most likely happened to its failure rate?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-49",
            "claim": "Changes developers describe as fixing a flaky test frequently do not reduce that test's failure frequency, so a claimed fix is not evidence of a fix",
            "grade": "moderate",
            "boundary": "Six proprietary projects; \"no reduction\" is measured within a bounded rerun budget",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "A Study on the Lifecycle of Flaky Tests",
                    "url": "https://consensus.app/papers/details/12ebdc71f91455d58249db6525d7b32c/?utm_source=claude_desktop",
                    "authors": "Wing Lam et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What most reduces your reading time?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-119",
            "claim": "What makes test code comprehensible is not what makes production code comprehensible: prior knowledge of the project reduces reading time, experience with the language shifts how long is spent in the arrange section against the assert section, and experience with automated tests predicts the ability to extend a suite",
            "grade": "moderate",
            "boundary": "44 developers on Java test suites; the outcome measures are reading time, stating the purpose, and producing further test cases",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "Comprehending Test Code: An Empirical Study",
                    "url": "https://consensus.app/papers/details/0788658d1a6959e0bf374eb87e5958fc/?utm_source=claude_desktop",
                    "authors": "C. S. Yu et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What must accompany that mock?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-37",
            "claim": "Consumer-driven contract testing establishes syntactic compatibility between independently deployed services and complements rather than replaces the other test levels",
            "grade": "moderate",
            "boundary": "Case studies of teams already committed to the practice; no comparison against comparable teams without it",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "An Empirical Analysis of Microservices Systems Using Consumer-Driven Contract Testing",
                    "url": "https://consensus.app/papers/details/bc2c3fda4b5654da8685565c4a270c38/?utm_source=claude_desktop",
                    "authors": "Hamdy Michael Ayas et al.",
                    "year": 2022
                },
                {
                    "n": 46,
                    "title": "Ensuring Syntactic Interoperability Using Consumer-Driven Contract Testing",
                    "url": "https://consensus.app/papers/details/dc373f1e3277552188deb9c4ee1b1043/?utm_source=claude_desktop",
                    "authors": "Georg-Daniel Schwarz et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What must accompany that standard?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-78",
            "claim": "The characteristics practitioners believe make a good test case are largely unsupported by repository data: of eight belief-derived hypotheses investigated, none found support",
            "grade": "moderate",
            "boundary": "The hypotheses came from a survey of 261 practitioners and were then checked against open-source repositories, so the mismatch may be a measurement gap as much as a wrong belief",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Test case quality: an empirical study on belief and evidence",
                    "url": "https://consensus.app/papers/details/d45ff9765afd5ab8a2ec39b43b9079a6/?utm_source=claude_desktop",
                    "authors": "Daniel Lucrédio et al.",
                    "year": 2023
                },
                {
                    "n": 129,
                    "title": "Practitioners' Views on Good Software Testing Practices",
                    "url": "https://consensus.app/papers/details/8d737d72e7a051b5b0682c9c92d05774/?utm_source=claude_desktop",
                    "authors": "Pavneet Singh Kochhar et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What must the budget account for?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-84",
            "claim": "Among the flakiness factors practitioners name, test case size and test case simplicity are the two with a strong measured effect on the test artefacts",
            "grade": "moderate",
            "boundary": "A multiple-case study in closed-source development; 19 perceived factors were catalogued and only these two held against the artefacts",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Empirical analysis of practitioners' perceptions of test flakiness factors",
                    "url": "https://consensus.app/papers/details/2362516b1b0055b79decb179e711c493/?utm_source=claude_desktop",
                    "authors": "Azeem Ahmad et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What must the plan add?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-110",
            "claim": "Testing a machine-learning system moves the difficulty into test data collection, entanglement between components and regression in model performance, rather than into executing the tests",
            "grade": "moderate",
            "boundary": "A survey of 87 practitioners plus seven interviews at well-known IT companies; the concerns are reported rather than measured",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "Testing Machine Learning Systems in Industry: An Empirical Study",
                    "url": "https://consensus.app/papers/details/53ffdf6351e158989431a9b21d08b1c4/?utm_source=claude_desktop",
                    "authors": "Jiaqi Guo et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What must the policy separate?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-56",
            "claim": "Rerunning is an expensive way to establish flakiness: reaching 95% confidence that a passing test is not flaky required an average of 170 reruns",
            "grade": "moderate",
            "boundary": "Python projects; an average across tests whose individual flip rates vary by orders of magnitude",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What must the proposal quantify?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-115",
            "claim": "Judged against real failing builds rather than seeded faults, a reduced suite missed every fault the original caught in up to 52% of failed builds, and the traditional reduction metrics were poor predictors of that loss",
            "grade": "strong",
            "boundary": "1,478 failed builds across 32 GitHub projects; a build can carry several faults, so the figure depends on how failures are mapped to faults",
            "role": "key",
            "sources": [
                {
                    "n": 165,
                    "title": "Evaluating test-suite reduction in real software evolution",
                    "url": "https://consensus.app/papers/details/76ffc1c21ecb5be0be3172e1e446215e/?utm_source=claude_desktop",
                    "authors": "A. Shi et al.",
                    "year": 2018
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-118",
            "claim": "A test that covers nothing another test covers is redundant, so removing it costs nothing",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 164,
                    "title": "Empirical studies of test-suite reduction",
                    "url": "https://consensus.app/papers/details/a653e46c22ab53a5a1029a2e5d046175/?utm_source=claude_desktop",
                    "authors": "Gregg Rothermel et al.",
                    "year": 2002
                },
                {
                    "n": 165,
                    "title": "Evaluating test-suite reduction in real software evolution",
                    "url": "https://consensus.app/papers/details/76ffc1c21ecb5be0be3172e1e446215e/?utm_source=claude_desktop",
                    "authors": "A. Shi et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What must you supply for that to work?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-38",
            "claim": "End-to-end regression test selection does not transfer to microservice systems, because the per-test execution traces those techniques depend on are confined to a single process",
            "grade": "moderate",
            "boundary": "One study of one technique family; it bounds trace-based selection, not selection for microservices in general",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Challenges in Regression Test Selection for End-to-End Testing of Microservice-based Software Systems",
                    "url": "https://consensus.app/papers/details/72fdf147ee6e587ca91db90cb6036dc9/?utm_source=claude_desktop",
                    "authors": "Daniel Elsner et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What number supports the case?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-121",
            "claim": "Identifiers made of words let developers find defects about 19% faster than single letters or abbreviations, and letters and abbreviations do not differ from each other",
            "grade": "moderate",
            "boundary": "72 professional C# developers locating defects, within-subjects across all three naming styles; the task is defect location rather than general comprehension",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "Shorter identifier names take longer to comprehend",
                    "url": "https://consensus.app/papers/details/416dc7be214358509fe68b044739aa09/?utm_source=claude_desktop",
                    "authors": "Johannes C. Hofmeister et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What pattern should you expect?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-35",
            "claim": "Mocking frameworks are used in roughly a quarter of open-source projects that have tests and two-thirds of Apache Java projects, but only a subset of any class's dependencies is ever mocked",
            "grade": "strong",
            "boundary": "Java ecosystems; framework adoption counts do not separate hand-rolled doubles from no doubles at all",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "An Empirical Study on the Usage of Mocking Frameworks in Software Testing",
                    "url": "https://consensus.app/papers/details/6bf594df9f5e5094ba4556c4659fae0a/?utm_source=claude_desktop",
                    "authors": "Shaikh Mostafa et al.",
                    "year": 2014
                },
                {
                    "n": 43,
                    "title": "An empirical study on the usage of mocking frameworks in Apache software foundation",
                    "url": "https://consensus.app/papers/details/f2d2cc281bfe59b2b86077036ea228df/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What position is defensible?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-115",
            "claim": "Judged against real failing builds rather than seeded faults, a reduced suite missed every fault the original caught in up to 52% of failed builds, and the traditional reduction metrics were poor predictors of that loss",
            "grade": "strong",
            "boundary": "1,478 failed builds across 32 GitHub projects; a build can carry several faults, so the figure depends on how failures are mapped to faults",
            "role": "key",
            "sources": [
                {
                    "n": 165,
                    "title": "Evaluating test-suite reduction in real software evolution",
                    "url": "https://consensus.app/papers/details/76ffc1c21ecb5be0be3172e1e446215e/?utm_source=claude_desktop",
                    "authors": "A. Shi et al.",
                    "year": 2018
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-114",
            "claim": "Whether removing redundant tests preserves fault detection is disputed: early studies found little loss, replications on the same designs found detection severely compromised, and studies of real JUnit suites found no substantial loss",
            "grade": "contested",
            "boundary": "The disagreement tracks the subject programs and how the suites were built, so neither direction is keyable",
            "role": "distractor",
            "sources": [
                {
                    "n": 164,
                    "title": "Empirical studies of test-suite reduction",
                    "url": "https://consensus.app/papers/details/a653e46c22ab53a5a1029a2e5d046175/?utm_source=claude_desktop",
                    "authors": "Gregg Rothermel et al.",
                    "year": 2002
                },
                {
                    "n": 166,
                    "title": "Improving Fault Detection Capability by Selectively Retaining Test Cases during Test Suite Reduction",
                    "url": "https://consensus.app/papers/details/7d644faaa6045ecbb927e2376404324b/?utm_source=claude_desktop",
                    "authors": "D. Jeffrey et al.",
                    "year": 2007
                },
                {
                    "n": 168,
                    "title": "An Empirical Study of JUnit Test-Suite Reduction",
                    "url": "https://consensus.app/papers/details/e458638cf9d45e22be9d920671348547/?utm_source=claude_desktop",
                    "authors": "Lingming Zhang et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What predicts that best?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-119",
            "claim": "What makes test code comprehensible is not what makes production code comprehensible: prior knowledge of the project reduces reading time, experience with the language shifts how long is spent in the arrange section against the assert section, and experience with automated tests predicts the ability to extend a suite",
            "grade": "moderate",
            "boundary": "44 developers on Java test suites; the outcome measures are reading time, stating the purpose, and producing further test cases",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "Comprehending Test Code: An Empirical Study",
                    "url": "https://consensus.app/papers/details/0788658d1a6959e0bf374eb87e5958fc/?utm_source=claude_desktop",
                    "authors": "C. S. Yu et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What predicts the next result best?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-91",
            "claim": "Build failure is dominated by test failures and by recent history: test failures are the largest category, reaching over 80% of failures in some projects, and for most projects more than half of failed builds directly follow another failed build",
            "grade": "strong",
            "boundary": "14 open-source Java projects on Travis CI; the history effect is the strongest factor across every project studied",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "An Empirical Analysis of Build Failures in the Continuous Integration Workflows of Java-Based Open-Source Software",
                    "url": "https://consensus.app/papers/details/1d626d46bfd4543d8edc43d754cf96b2/?utm_source=claude_desktop",
                    "authors": "T. Rausch et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What predicts the quality difference?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-51",
            "claim": "The benefits attributed to TDD do not come from the test-first ordering: granularity and uniformity of the development steps predict quality and productivity while sequencing does not",
            "grade": "strong",
            "boundary": "Established against an iterative test-last baseline; against a non-iterative or no-unit-test baseline the comparison is untested",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?",
                    "url": "https://consensus.app/papers/details/ab77b4486d155c40b4f2cb88bffd5374/?utm_source=claude_desktop",
                    "authors": "D. Fucci et al.",
                    "year": 2016
                },
                {
                    "n": 106,
                    "title": "A family of experiments on test-driven development",
                    "url": "https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop",
                    "authors": "Adrián Santos et al.",
                    "year": 2020
                },
                {
                    "n": 112,
                    "title": "Impact of test-driven development on productivity, code and tests: A controlled experiment",
                    "url": "https://consensus.app/papers/details/37b8343c1f785b66932bfda8e3300afd/?utm_source=claude_desktop",
                    "authors": "M. Pancur et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What recovers most of it?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-116",
            "claim": "Deliberately keeping some tests that a coverage criterion calls redundant recovers much of the fault detection that minimisation loses, at a small cost in how much the suite shrinks",
            "grade": "moderate",
            "boundary": "Implemented by modifying an existing minimisation heuristic, so the gain is measured against that heuristic rather than against every reduction approach",
            "role": "key",
            "sources": [
                {
                    "n": 166,
                    "title": "Improving Fault Detection Capability by Selectively Retaining Test Cases during Test Suite Reduction",
                    "url": "https://consensus.app/papers/details/7d644faaa6045ecbb927e2376404324b/?utm_source=claude_desktop",
                    "authors": "D. Jeffrey et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "What removes the coupling?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-14",
            "claim": "Test flakiness is pervasive across ecosystems and is dominated by a small number of root causes — async wait and concurrency, test order dependency, and test infrastructure",
            "grade": "strong",
            "boundary": "Open-source-dominated samples mined from issues and commits, so proportions reflect what developers recorded",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "An empirical analysis of flaky tests",
                    "url": "https://consensus.app/papers/details/2a95d4714d415879a9847a2c427a8d9a/?utm_source=claude_desktop",
                    "authors": "Q. Luo et al.",
                    "year": 2014
                },
                {
                    "n": 18,
                    "title": "A Survey of Flaky Tests",
                    "url": "https://consensus.app/papers/details/3f5d5d111ba15665b4967ca396d0febd/?utm_source=claude_desktop",
                    "authors": "Owain Parry et al.",
                    "year": 2022
                },
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                },
                {
                    "n": 21,
                    "title": "Test Flakiness Across Programming Languages",
                    "url": "https://consensus.app/papers/details/27e95cbeb3ec5118b63d3911e1124766/?utm_source=claude_desktop",
                    "authors": "Keila Costa et al.",
                    "year": 2023
                },
                {
                    "n": 62,
                    "title": "An Empirical Study of Flaky Tests in JavaScript",
                    "url": "https://consensus.app/papers/details/8d6e6067167d50a69b000dcb1402bded/?utm_source=claude_desktop",
                    "authors": "Negar Hashemi et al.",
                    "year": 2022
                },
                {
                    "n": 63,
                    "title": "Root causing flaky tests in a large-scale industrial setting",
                    "url": "https://consensus.app/papers/details/1b74f9b231455c80821056fca1b93dd7/?utm_source=claude_desktop",
                    "authors": "Wing Lam et al.",
                    "year": 2019
                },
                {
                    "n": 67,
                    "title": "Test flakiness' causes, detection, impact and responses: A multivocal review",
                    "url": "https://consensus.app/papers/details/d071c6bceade51d889479161f3031de0/?utm_source=claude_desktop",
                    "authors": "Amjed Tahir et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What shape does the return take?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-61",
            "claim": "The relationship between coverage and fault detection is non-linear and concentrated at the top of the range: detection likelihood rises sharply only as coverage approaches very high levels",
            "grade": "strong",
            "boundary": "Above roughly 90% coverage, and the magnitude of the rise was inconsistent across programs; those levels are hard to reach at all",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Experiments on the effectiveness of dataflow- and control-flow-based test adequacy criteria",
                    "url": "https://consensus.app/papers/details/b6012d55daea5bba9efc7607c902befb/?utm_source=claude_desktop",
                    "authors": "Monica Hutchins et al.",
                    "year": 1994
                },
                {
                    "n": 90,
                    "title": "Further empirical studies of test effectiveness",
                    "url": "https://consensus.app/papers/details/6204cedf3e765a0799167c805f946535/?utm_source=claude_desktop",
                    "authors": "P. Frankl et al.",
                    "year": 1998
                }
            ]
        }
    ],
    "What share does that miss?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-16",
            "claim": "Most flaky tests are flaky from the moment they are added, so running detectors on newly added and directly modified tests catches around 85% of them",
            "grade": "moderate",
            "boundary": "55 Java projects and two detectors; the other 15% turn flaky through unrelated changes and are missed entirely",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "A large-scale longitudinal study of flaky tests",
                    "url": "https://consensus.app/papers/details/5cd5e4a501c3583a982affe1f59210e1/?utm_source=claude_desktop",
                    "authors": "Wing Lam et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What share of failures still appear?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-25",
            "claim": "Regression test selection and prioritisation meaningfully reduce CI feedback time, with reported savings around 84% of test execution time while still triggering roughly 90% of failures",
            "grade": "strong",
            "boundary": "Savings assume a suite big enough that selection pays for itself; only about 39% of the underlying studies are reproducible",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Regression testing minimization, selection and prioritization: a survey",
                    "url": "https://consensus.app/papers/details/63602ac645d956da8f7c20695c2d957f/?utm_source=claude_desktop",
                    "authors": "S. Yoo et al.",
                    "year": 2012
                },
                {
                    "n": 34,
                    "title": "Empirically evaluating readily available information for regression test optimization in continuous integration",
                    "url": "https://consensus.app/papers/details/faaf70458fee58adb60a92387c18fd02/?utm_source=claude_desktop",
                    "authors": "Daniel Elsner et al.",
                    "year": 2021
                },
                {
                    "n": 76,
                    "title": "Optimization of Automated and Manual Software Tests in Industrial Practice: A Survey and Historical Analysis",
                    "url": "https://consensus.app/papers/details/4ebad6f867955de5a614be829a56203b/?utm_source=claude_desktop",
                    "authors": "Roman Haas et al.",
                    "year": 2024
                },
                {
                    "n": 93,
                    "title": "Effective Regression Test Case Selection",
                    "url": "https://consensus.app/papers/details/57f21f749cd2542fb871f0f6043c94b2/?utm_source=claude_desktop",
                    "authors": "Rafaqut Kazmi et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What share of faults does that catch?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-98",
            "claim": "Letting the runtime be the oracle catches under 11% of faults, and embedded runtime assertions catch about 53% of what it misses",
            "grade": "moderate",
            "boundary": "Seven core Java classes and two sample programs against mutation-generated faults; the assertions were written by others, so this is not a best case constructed by the experimenters",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "An Empirical Evaluation of Assertions as Oracles",
                    "url": "https://consensus.app/papers/details/c4a6f9d0396c5b77aadabf8a2775b6b4/?utm_source=claude_desktop",
                    "authors": "Kavir Shrestha et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What share of productive time goes there?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-105",
            "claim": "Flakiness cost one industrial project about 2.5% of productive developer time, and rerunning is the cheap part: an automatic rerun cost fractions of a cent against several dollars for a manual investigation of the same failure",
            "grade": "moderate",
            "boundary": "One commercial project of about a million lines over five years; the conclusion drawn there was to shift effort from investigation towards automatic reruns, which is context-specific",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Cost of Flaky Tests in Continuous Integration: An Industrial Case Study",
                    "url": "https://consensus.app/papers/details/fc119ede8db05a25b2ae82bd40872f70/?utm_source=claude_desktop",
                    "authors": "Fabian Leinen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of projects do otherwise?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-80",
            "claim": "Tests reach past the public API more often than the advice admits: about 28% of Java projects contain tests that call non-public methods directly, and developers are split on whether that is acceptable, with those favouring public-API-only testing tending to be the more experienced",
            "grade": "moderate",
            "boundary": "4,801 open-source Java projects, plus a survey of 73 developers and 60 StackOverflow posts; the experience split is self-reported",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Private-Keep Out? Understanding How Developers Account for Code Visibility in Unit Testing",
                    "url": "https://consensus.app/papers/details/bf63e3c8bab652bbaa1450722a737954/?utm_source=claude_desktop",
                    "authors": "Muhammad Firhard Roslan et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-85",
            "claim": "Renaming a private helper cannot break a test, because tests exercise behaviour through the public API",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 131,
                    "title": "Private-Keep Out? Understanding How Developers Account for Code Visibility in Unit Testing",
                    "url": "https://consensus.app/papers/details/bf63e3c8bab652bbaa1450722a737954/?utm_source=claude_desktop",
                    "authors": "Muhammad Firhard Roslan et al.",
                    "year": 2024
                },
                {
                    "n": 132,
                    "title": "Does Refactoring Break Tests and to What Extent?",
                    "url": "https://consensus.app/papers/details/f341eb6f99695199842e77f4dfdee33c/?utm_source=claude_desktop",
                    "authors": "Yutaro Kashiwa et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What share of the failures are flaky?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-46",
            "claim": "A large share of CI test failures are not defects in the system under test: 18% of test suite executions fail, 13% of those failures are flaky, and 26% of the non-flaky failures come from broken or obsolete tests",
            "grade": "moderate",
            "boundary": "61 Travis CI Java projects; the proportions move with suite maturity and with how aggressively the team prunes tests",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Measuring the cost of regression testing in practice: a study of Java projects using continuous integration",
                    "url": "https://consensus.app/papers/details/51edf4444f895966b33d543a9ae397e5/?utm_source=claude_desktop",
                    "authors": "Adriaan Labuschagne et al.",
                    "year": 2017
                },
                {
                    "n": 84,
                    "title": "So much more than test cases - An industrial study on testing of software units and components",
                    "url": "https://consensus.app/papers/details/45ccd00b3d235021bb393e631ee567c5/?utm_source=claude_desktop",
                    "authors": "Torvald Mårtensson",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of the tests can that reach?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-20",
            "claim": "Flaky failures cluster rather than occurring independently — roughly 75% of flaky tests belong to a group sharing a root cause — so fixing causes is cheaper than fixing tests individually",
            "grade": "moderate",
            "boundary": "24 Java projects; clusters are found statistically and the shared cause is inferred from stack traces, not confirmed by fixes",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Systemic Flakiness: An Empirical Analysis of Co-Occurring Flaky Test Failures",
                    "url": "https://consensus.app/papers/details/b87a9c9412ad5719a987f0132e8eed13/?utm_source=claude_desktop",
                    "authors": "Owain Parry et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of them actually do?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-35",
            "claim": "Mocking frameworks are used in roughly a quarter of open-source projects that have tests and two-thirds of Apache Java projects, but only a subset of any class's dependencies is ever mocked",
            "grade": "strong",
            "boundary": "Java ecosystems; framework adoption counts do not separate hand-rolled doubles from no doubles at all",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "An Empirical Study on the Usage of Mocking Frameworks in Software Testing",
                    "url": "https://consensus.app/papers/details/6bf594df9f5e5094ba4556c4659fae0a/?utm_source=claude_desktop",
                    "authors": "Shaikh Mostafa et al.",
                    "year": 2014
                },
                {
                    "n": 43,
                    "title": "An empirical study on the usage of mocking frameworks in Apache software foundation",
                    "url": "https://consensus.app/papers/details/f2d2cc281bfe59b2b86077036ea228df/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of them do?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-35",
            "claim": "Mocking frameworks are used in roughly a quarter of open-source projects that have tests and two-thirds of Apache Java projects, but only a subset of any class's dependencies is ever mocked",
            "grade": "strong",
            "boundary": "Java ecosystems; framework adoption counts do not separate hand-rolled doubles from no doubles at all",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "An Empirical Study on the Usage of Mocking Frameworks in Software Testing",
                    "url": "https://consensus.app/papers/details/6bf594df9f5e5094ba4556c4659fae0a/?utm_source=claude_desktop",
                    "authors": "Shaikh Mostafa et al.",
                    "year": 2014
                },
                {
                    "n": 43,
                    "title": "An empirical study on the usage of mocking frameworks in Apache software foundation",
                    "url": "https://consensus.app/papers/details/f2d2cc281bfe59b2b86077036ea228df/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should appear there?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-10",
            "claim": "Mutation testing deployed at scale changes developer behaviour — developers write more tests and leave fewer surviving mutants — and surviving mutants are coupled with real high-priority faults",
            "grade": "moderate",
            "boundary": "One organisation with a purpose-built mutation service and mutant filtering; no comparison against not deploying it",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Does Mutation Testing Improve Testing Practices?",
                    "url": "https://consensus.app/papers/details/cb90a0681f0959c5b0c8de38e6c5f3c8/?utm_source=claude_desktop",
                    "authors": "Goran R. Petrović et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What should each investigation target?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-20",
            "claim": "Flaky failures cluster rather than occurring independently — roughly 75% of flaky tests belong to a group sharing a root cause — so fixing causes is cheaper than fixing tests individually",
            "grade": "moderate",
            "boundary": "24 Java projects; clusters are found statistically and the shared cause is inferred from stack traces, not confirmed by fixes",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Systemic Flakiness: An Empirical Analysis of Co-Occurring Flaky Test Failures",
                    "url": "https://consensus.app/papers/details/b87a9c9412ad5719a987f0132e8eed13/?utm_source=claude_desktop",
                    "authors": "Owain Parry et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should it prescribe?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-123",
            "claim": "Two developers asked to name the same thing pick the same name about 7% of the time, yet whichever name is chosen is usually understood by the majority, and naming quality improves measurably when the choice is made as an explicit three-step process",
            "grade": "moderate",
            "boundary": "334 subjects across a sequence of experiments; the quality improvement was judged by two independent judges rather than measured on a task",
            "role": "key",
            "sources": [
                {
                    "n": 173,
                    "title": "How Developers Choose Names",
                    "url": "https://consensus.app/papers/details/f5f8fef92d545326845b5d5aa7a5048b/?utm_source=claude_desktop",
                    "authors": "D. Feitelson et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What should replace the target?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-87",
            "claim": "Mutation adequacy is neither practical nor desirable at scale: with unproductive mutants filtered out, mutation testing adds no significant overhead to development, and chasing a perfect mutation score spends effort on mutants that are redundant, equivalent or simply uninteresting",
            "grade": "strong",
            "boundary": "30,000+ developers and 1.9 million change sets across four languages; the cost figures are one organisation's and its tooling is purpose-built",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "An Industrial Application of Mutation Testing: Lessons, Challenges, and Research Directions",
                    "url": "https://consensus.app/papers/details/25e2846417d65857b2b8c8d5a04d008e/?utm_source=claude_desktop",
                    "authors": "Goran Petrović et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What should the budget assume?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-82",
            "claim": "Refactoring is a small share of changes and a large share of test churn: refactorings were 8% of atomic changes yet touched 38% of affected tests and were involved in almost half of failing test cases, while only 22% of refactored methods and fields were covered by an existing regression test",
            "grade": "moderate",
            "boundary": "Three open-source Java projects, with refactorings reconstructed by a tool rather than declared by their authors",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "An empirical investigation into the impact of refactoring on regression testing",
                    "url": "https://consensus.app/papers/details/bb92e9e9dd6e5ca09e1bfdfe1d4fb006/?utm_source=claude_desktop",
                    "authors": "Napol Rachatasumrit et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What should the control arm be?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-88",
            "claim": "Strategies for choosing which mutants to run barely beat choosing them at random: the theoretical ceiling for improvement over random sampling is about 13%, and no evaluated strategy, including operator selection and stratified sampling, exceeded 5%",
            "grade": "strong",
            "boundary": "Real-world open-source subjects; the comparison is against random sampling of the same size, so it bounds selection strategies rather than mutation testing itself",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Mutation Reduction Strategies Considered Harmful",
                    "url": "https://consensus.app/papers/details/19b1385eeb3c5454bfbb60f2e3edcc20/?utm_source=claude_desktop",
                    "authors": "Rahul Gopinath et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What should the dashboard rank?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-20",
            "claim": "Flaky failures cluster rather than occurring independently — roughly 75% of flaky tests belong to a group sharing a root cause — so fixing causes is cheaper than fixing tests individually",
            "grade": "moderate",
            "boundary": "24 Java projects; clusters are found statistically and the shared cause is inferred from stack traces, not confirmed by fixes",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Systemic Flakiness: An Empirical Analysis of Co-Occurring Flaky Test Failures",
                    "url": "https://consensus.app/papers/details/b87a9c9412ad5719a987f0132e8eed13/?utm_source=claude_desktop",
                    "authors": "Owain Parry et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should the detector do?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-83",
            "claim": "Ambient state is a flakiness cause in its own right, separate from async wait and order dependency: a test that reads the system clock, a randomness API or the environment is non-deterministic by construction, and controlling those APIs detects such tests more efficiently than rerunning does",
            "grade": "strong",
            "boundary": "Network and randomness APIs account for 13% of Python flakiness; the API-control result is a Java Standard Library technique, and generated tests skew far more to randomness than developer-written ones",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                },
                {
                    "n": 134,
                    "title": "Detecting Flaky Tests by Controlling Nondeterministic API Behavior",
                    "url": "https://consensus.app/papers/details/9bccca2ce2255b51a975d2bb6cefc4b7/?utm_source=claude_desktop",
                    "authors": "Hengchen Yuan et al.",
                    "year": 2026
                },
                {
                    "n": 135,
                    "title": "Detecting flaky tests in probabilistic and machine learning applications",
                    "url": "https://consensus.app/papers/details/eb6b3602957f567d8b224a3c08bfc053/?utm_source=claude_desktop",
                    "authors": "Saikat Dutta et al.",
                    "year": 2020
                },
                {
                    "n": 136,
                    "title": "Do Automatic Test Generation Tools Generate Flaky Tests?",
                    "url": "https://consensus.app/papers/details/b21e9aec1b6453e2863a8a865074ba39/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What should the guidance say?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-99",
            "claim": "A more elaborate oracle is not proportionally better: checking part of the output state reveals nearly as many failures as checking all of it, and checking state less often is about as effective as checking it more often",
            "grade": "moderate",
            "boundary": "Model-based testing with ten oracle strategies against two baselines; the finding is about where extra checking stops paying, not about whether checking pays",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Test Oracle Strategies for Model-Based Testing",
                    "url": "https://consensus.app/papers/details/63ab370b461f5dd9a99a368988d9be28/?utm_source=claude_desktop",
                    "authors": "Nan Li et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What should the model use?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-68",
            "claim": "Faults concentrate in a small minority of modules and that concentration persists across test phases and releases, while module size does not predict which modules they are",
            "grade": "strong",
            "boundary": "Telecommunications and industrial systems across two independent replications; the pattern establishes that concentration exists, not how to find it in advance",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "A Replicated Quantitative Analysis of Fault Distributions in Complex Software Systems",
                    "url": "https://consensus.app/papers/details/9e8e0e4de96554bc8f9639ea431635dc/?utm_source=claude_desktop",
                    "authors": "Carina Andersson et al.",
                    "year": 2007
                },
                {
                    "n": 118,
                    "title": "A Second Replicated Quantitative Analysis of Fault Distributions in Complex Software Systems",
                    "url": "https://consensus.app/papers/details/d34a271719a45b9d97ec611e4ea6f3f7/?utm_source=claude_desktop",
                    "authors": "Tihana Galinac Grbac et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "What should the organisation conclude?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-70",
            "claim": "Most widely held beliefs about what makes code bug-prone hold only sporadically: an effect appears in one project or release and is absent in the next, which is why a developer's experience of it was real and does not transfer",
            "grade": "moderate",
            "boundary": "300,000+ changes across dozens of open-source projects; two beliefs did hold throughout, that larger changes and files with less owner contribution are more bug-prone",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Assessing Practitioner Beliefs about Software Defect Prediction",
                    "url": "https://consensus.app/papers/details/bdae7100aa4351a18e8cb614882f5201/?utm_source=claude_desktop",
                    "authors": "Shrikanth N. C. et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What should the policy cap?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-73",
            "claim": "Review effectiveness is governed by the rate at which code is read: at 200 lines an hour or slower a reviewer finds nearly two thirds of design defects and more than half of code defects",
            "grade": "moderate",
            "boundary": "Personal Software Process data, so individual review rather than a group inspection meeting; controlled for developer ability",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "The Impact of Design and Code Reviews on Software Quality: An Empirical Study Based on PSP Data",
                    "url": "https://consensus.app/papers/details/1a456709afe9555191f76ae1dca7a75e/?utm_source=claude_desktop",
                    "authors": "C. Kemerer et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What should the policy forbid?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-100",
            "claim": "Human-written assertions systematically observe less of the program state than they could, and simple changes such as checking intermediate return values or extracting state more deeply improve regression detection by about 36% on average",
            "grade": "moderate",
            "boundary": "Twelve real-world projects under an experimental framework; richer observation also costs more to write and read, which the study treats as a trade-off rather than a free gain",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "Revealing Regressions: A Comparative Study of State-Capture Strategies in Validating Program Behavior",
                    "url": "https://consensus.app/papers/details/5595215b3f495790a918b724f144c2f3/?utm_source=claude_desktop",
                    "authors": "Hang Du et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the policy vary by?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-47",
            "claim": "Automatically rerunning a failed test costs orders of magnitude less than manually investigating that failure, so retrying can be the economically rational first response even though it fixes nothing",
            "grade": "moderate",
            "boundary": "One project's cost figures; the ratio inverts where reruns are slow or a masked failure is expensive, and reliable rerun-based detection needs far more runs than one",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Cost of Flaky Tests in Continuous Integration: An Industrial Case Study",
                    "url": "https://consensus.app/papers/details/fc119ede8db05a25b2ae82bd40872f70/?utm_source=claude_desktop",
                    "authors": "Fabian Leinen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should the policy weigh?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-47",
            "claim": "Automatically rerunning a failed test costs orders of magnitude less than manually investigating that failure, so retrying can be the economically rational first response even though it fixes nothing",
            "grade": "moderate",
            "boundary": "One project's cost figures; the ratio inverts where reruns are slow or a masked failure is expensive, and reliable rerun-based detection needs far more runs than one",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Cost of Flaky Tests in Continuous Integration: An Industrial Case Study",
                    "url": "https://consensus.app/papers/details/fc119ede8db05a25b2ae82bd40872f70/?utm_source=claude_desktop",
                    "authors": "Fabian Leinen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should the proposal state?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-50",
            "claim": "Automated unit test generation raises code coverage dramatically — up to a threefold increase — without increasing the number of bugs testers actually find",
            "grade": "moderate",
            "boundary": "Generated tests without maintained oracles, compared against manual testing under a time limit",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Does Automated Unit Test Generation Really Help Software Testers? A Controlled Empirical Study",
                    "url": "https://consensus.app/papers/details/9c104d42e79a5037b56b7f59544ae62e/?utm_source=claude_desktop",
                    "authors": "Gordon Fraser et al.",
                    "year": 2015
                },
                {
                    "n": 78,
                    "title": "A Large-Scale Evaluation of Automated Unit Test Generation Using EvoSuite",
                    "url": "https://consensus.app/papers/details/a2dc5ad2f71e52288a3937b54ea77a8e/?utm_source=claude_desktop",
                    "authors": "Gordon Fraser et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What should the report contain?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-96",
            "claim": "Developers are not sure what a CI job failure means: inadequate testing is the most common technical reason for build breakage, lack of time the most common social one, and CI creates a false sense of confidence when its results are trusted without asking what they cover",
            "grade": "moderate",
            "boundary": "A survey of 158 CI users, so this is self-reported perception rather than a measurement of the builds themselves",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Work practices and challenges in continuous integration: A survey with Travis CI users",
                    "url": "https://consensus.app/papers/details/3a65403abc2a5522a8091374a0082f87/?utm_source=claude_desktop",
                    "authors": "Gustavo Pinto et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What should the second phase carry?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-28",
            "claim": "Splitting testing into a pre-submit phase using test selection and a post-submit phase using prioritisation is more cost-effective than either alone, and can be done without coverage information",
            "grade": "moderate",
            "boundary": "One organisation at very large scale; unreplicated at a scale where a full suite still fits in the pre-submit budget",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Techniques for improving regression testing in continuous integration development environments",
                    "url": "https://consensus.app/papers/details/20d38f2945345ac1afaf41b96713720b/?utm_source=claude_desktop",
                    "authors": "Sebastian G. Elbaum et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What should the second phase do?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-28",
            "claim": "Splitting testing into a pre-submit phase using test selection and a post-submit phase using prioritisation is more cost-effective than either alone, and can be done without coverage information",
            "grade": "moderate",
            "boundary": "One organisation at very large scale; unreplicated at a scale where a full suite still fits in the pre-submit budget",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Techniques for improving regression testing in continuous integration development environments",
                    "url": "https://consensus.app/papers/details/20d38f2945345ac1afaf41b96713720b/?utm_source=claude_desktop",
                    "authors": "Sebastian G. Elbaum et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What should the standard mandate instead?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-51",
            "claim": "The benefits attributed to TDD do not come from the test-first ordering: granularity and uniformity of the development steps predict quality and productivity while sequencing does not",
            "grade": "strong",
            "boundary": "Established against an iterative test-last baseline; against a non-iterative or no-unit-test baseline the comparison is untested",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?",
                    "url": "https://consensus.app/papers/details/ab77b4486d155c40b4f2cb88bffd5374/?utm_source=claude_desktop",
                    "authors": "D. Fucci et al.",
                    "year": 2016
                },
                {
                    "n": 106,
                    "title": "A family of experiments on test-driven development",
                    "url": "https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop",
                    "authors": "Adrián Santos et al.",
                    "year": 2020
                },
                {
                    "n": 112,
                    "title": "Impact of test-driven development on productivity, code and tests: A controlled experiment",
                    "url": "https://consensus.app/papers/details/37b8343c1f785b66932bfda8e3300afd/?utm_source=claude_desktop",
                    "authors": "M. Pancur et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What should the strategy accept?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-104",
            "claim": "GUI test maintenance is cheaper done continuously than in large batches, and writing a new GUI test script costs more than maintaining an existing one",
            "grade": "moderate",
            "boundary": "Two industrial companies using visual GUI testing; the return on investment arrives later the less a company currently spends on manual testing",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "Maintenance of automated test suites in industry: An empirical study on Visual GUI Testing",
                    "url": "https://consensus.app/papers/details/eaad63d0039c5cddab58faa850e7db98/?utm_source=claude_desktop",
                    "authors": "Emil Alégroth et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What should they expect?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-77",
            "claim": "Testability smells do not correlate with test smells or with test suite size, and no causal relationship with reported bugs is found, so developers' perspective on them is not supported",
            "grade": "moderate",
            "boundary": "1,115 Java repositories and one detection tool, against a catalogue of four testability smells the authors curated",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Investigating developers' perception on software testability and its effects",
                    "url": "https://consensus.app/papers/details/1c2e1f00f40c52d2a254b87d0bfa46e4/?utm_source=claude_desktop",
                    "authors": "Tushar Sharma et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-76",
            "claim": "Code that is hard to test is buggier, so testability smells predict defects",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 127,
                    "title": "Investigating developers' perception on software testability and its effects",
                    "url": "https://consensus.app/papers/details/1c2e1f00f40c52d2a254b87d0bfa46e4/?utm_source=claude_desktop",
                    "authors": "Tushar Sharma et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What should they use?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-80",
            "claim": "Tests reach past the public API more often than the advice admits: about 28% of Java projects contain tests that call non-public methods directly, and developers are split on whether that is acceptable, with those favouring public-API-only testing tending to be the more experienced",
            "grade": "moderate",
            "boundary": "4,801 open-source Java projects, plus a survey of 73 developers and 60 StackOverflow posts; the experience split is self-reported",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Private-Keep Out? Understanding How Developers Account for Code Visibility in Unit Testing",
                    "url": "https://consensus.app/papers/details/bf63e3c8bab652bbaa1450722a737954/?utm_source=claude_desktop",
                    "authors": "Muhammad Firhard Roslan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should you add?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-97",
            "claim": "The number of assertions in a test suite correlates strongly with its fault-detection effectiveness, and that factor is what drives the apparent relationship between suite size and effectiveness",
            "grade": "strong",
            "boundary": "6,700 suites composed from 24,000 assertions across five Java projects; assertion count and suite size are correlated with each other, which the analysis separates rather than removes",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Assertions are strongly correlated with test suite effectiveness",
                    "url": "https://consensus.app/papers/details/4c3c2418486c521c9e58ceff90fb735f/?utm_source=claude_desktop",
                    "authors": "Yucheng Zhang et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What should you ask for?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-05",
            "claim": "Developers' perceptions of which testing technique is most effective do not match measured effectiveness, and the mismatch is costly in quality terms",
            "grade": "moderate",
            "boundary": "Perceptions measured in subjects with no prior experience of the techniques; the field evidence is Java and C# IDE users",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "On (Mis)perceptions of testing effectiveness: an empirical study",
                    "url": "https://consensus.app/papers/details/2471233ffcaa5ef780127ef27133fd83/?utm_source=claude_desktop",
                    "authors": "S. Vegas et al.",
                    "year": 2020
                },
                {
                    "n": 73,
                    "title": "Developer Testing in the IDE: Patterns, Beliefs, and Behavior",
                    "url": "https://consensus.app/papers/details/29c1a8a802c8549387e729b839896bb3/?utm_source=claude_desktop",
                    "authors": "M. Beller et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What should you attack first?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-103",
            "claim": "End-to-end and GUI test fragility is driven by the interface rather than by the logic: around 70% of the modifications to GUI test methods are induced by GUI changes, and GUI-related causes appear in about 55% of modified test methods",
            "grade": "strong",
            "boundary": "Open-source Android projects across six GUI automation frameworks; the proportions are of modified test methods, and adoption of these frameworks is itself low",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Mobile GUI Testing Fragility: A Study on Open-Source Android Applications",
                    "url": "https://consensus.app/papers/details/b7f0f2fecd685443a332f15a21fdc482/?utm_source=claude_desktop",
                    "authors": "Riccardo Coppola et al.",
                    "year": 2019
                },
                {
                    "n": 154,
                    "title": "Maintenance of Android Widget-Based GUI Testing: A Taxonomy of Test Case Modification Causes",
                    "url": "https://consensus.app/papers/details/6016d122ef7c5c2f8b30834f463dc686/?utm_source=claude_desktop",
                    "authors": "Riccardo Coppola et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What should you audit first?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-50",
            "claim": "Automated unit test generation raises code coverage dramatically — up to a threefold increase — without increasing the number of bugs testers actually find",
            "grade": "moderate",
            "boundary": "Generated tests without maintained oracles, compared against manual testing under a time limit",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Does Automated Unit Test Generation Really Help Software Testers? A Controlled Empirical Study",
                    "url": "https://consensus.app/papers/details/9c104d42e79a5037b56b7f59544ae62e/?utm_source=claude_desktop",
                    "authors": "Gordon Fraser et al.",
                    "year": 2015
                },
                {
                    "n": 78,
                    "title": "A Large-Scale Evaluation of Automated Unit Test Generation Using EvoSuite",
                    "url": "https://consensus.app/papers/details/a2dc5ad2f71e52288a3937b54ea77a8e/?utm_source=claude_desktop",
                    "authors": "Gordon Fraser et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What should you build first?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-94",
            "claim": "A legitimate build failure is often unrelated to the change that triggered it, and deciding which it is costs a developer a median of four hours; unrelated test failures account for a fifth of those cases",
            "grade": "moderate",
            "boundary": "77,354 build failures across seven open-source projects; \"unrelated\" is as developers labelled it, which is the judgment being measured",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Is this build failure related to my patch? An empirical study of unrelated build failures in continuous integration",
                    "url": "https://consensus.app/papers/details/aa3a52cd1f6f5343af257276e9549e57/?utm_source=claude_desktop",
                    "authors": "Yonghui Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you check before debugging?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-94",
            "claim": "A legitimate build failure is often unrelated to the change that triggered it, and deciding which it is costs a developer a median of four hours; unrelated test failures account for a fifth of those cases",
            "grade": "moderate",
            "boundary": "77,354 build failures across seven open-source projects; \"unrelated\" is as developers labelled it, which is the judgment being measured",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Is this build failure related to my patch? An empirical study of unrelated build failures in continuous integration",
                    "url": "https://consensus.app/papers/details/aa3a52cd1f6f5343af257276e9549e57/?utm_source=claude_desktop",
                    "authors": "Yonghui Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you check first?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-70",
            "claim": "Most widely held beliefs about what makes code bug-prone hold only sporadically: an effect appears in one project or release and is absent in the next, which is why a developer's experience of it was real and does not transfer",
            "grade": "moderate",
            "boundary": "300,000+ changes across dozens of open-source projects; two beliefs did hold throughout, that larger changes and files with less owner contribution are more bug-prone",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Assessing Practitioner Beliefs about Software Defect Prediction",
                    "url": "https://consensus.app/papers/details/bdae7100aa4351a18e8cb614882f5201/?utm_source=claude_desktop",
                    "authors": "Shrikanth N. C. et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What should you check?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-49",
            "claim": "Changes developers describe as fixing a flaky test frequently do not reduce that test's failure frequency, so a claimed fix is not evidence of a fix",
            "grade": "moderate",
            "boundary": "Six proprietary projects; \"no reduction\" is measured within a bounded rerun budget",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "A Study on the Lifecycle of Flaky Tests",
                    "url": "https://consensus.app/papers/details/12ebdc71f91455d58249db6525d7b32c/?utm_source=claude_desktop",
                    "authors": "Wing Lam et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What should you conclude?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-11",
            "claim": "Mutation score is not a stable measure: the same test suite and program yield very different mutation scores depending on which mutation operators are used",
            "grade": "moderate",
            "boundary": "Operator sets are researcher-chosen; for control and data-flow criteria mutants still predict real-fault detection",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Mutation Coverage is Not Strongly Correlated with Mutation Coverage",
                    "url": "https://consensus.app/papers/details/9c35d1b1fbb45f40b89de27fa83271b7/?utm_source=claude_desktop",
                    "authors": "Samia Alblwi et al.",
                    "year": 2024
                },
                {
                    "n": 89,
                    "title": "Using Mutation Analysis for Assessing and Comparing Testing Coverage Criteria",
                    "url": "https://consensus.app/papers/details/208447b09f6c5cb78a08c0db961fa3e7/?utm_source=claude_desktop",
                    "authors": "J. Andrews et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "What should you control first?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-83",
            "claim": "Ambient state is a flakiness cause in its own right, separate from async wait and order dependency: a test that reads the system clock, a randomness API or the environment is non-deterministic by construction, and controlling those APIs detects such tests more efficiently than rerunning does",
            "grade": "strong",
            "boundary": "Network and randomness APIs account for 13% of Python flakiness; the API-control result is a Java Standard Library technique, and generated tests skew far more to randomness than developer-written ones",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                },
                {
                    "n": 134,
                    "title": "Detecting Flaky Tests by Controlling Nondeterministic API Behavior",
                    "url": "https://consensus.app/papers/details/9bccca2ce2255b51a975d2bb6cefc4b7/?utm_source=claude_desktop",
                    "authors": "Hengchen Yuan et al.",
                    "year": 2026
                },
                {
                    "n": 135,
                    "title": "Detecting flaky tests in probabilistic and machine learning applications",
                    "url": "https://consensus.app/papers/details/eb6b3602957f567d8b224a3c08bfc053/?utm_source=claude_desktop",
                    "authors": "Saikat Dutta et al.",
                    "year": 2020
                },
                {
                    "n": 136,
                    "title": "Do Automatic Test Generation Tools Generate Flaky Tests?",
                    "url": "https://consensus.app/papers/details/b21e9aec1b6453e2863a8a865074ba39/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What should you do about that?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-13",
            "claim": "Studies using real bugs in large systems have found statistically significant coverage-to-bug-detection correlations, contradicting the mutation-based studies — whether coverage predicts effectiveness is disputed rather than settled",
            "grade": "strong",
            "boundary": "Documents a disagreement rather than resolving it; both sides are Java-dominated and use generated suites",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Code coverage and test suite effectiveness: Empirical study with real bugs in large systems",
                    "url": "https://consensus.app/papers/details/57933170b0a95fb291ea35275fc9d11e/?utm_source=claude_desktop",
                    "authors": "Pavneet Singh Kochhar et al.",
                    "year": 2015
                },
                {
                    "n": 50,
                    "title": "On factors that impact the relationship between code coverage and test suite effectiveness: a survey",
                    "url": "https://consensus.app/papers/details/b9b54a478dd05a82873a2a7939a04cb7/?utm_source=claude_desktop",
                    "authors": "Maryam Barani et al.",
                    "year": 2023
                },
                {
                    "n": 51,
                    "title": "Revisiting the Relationship Between Fault Detection, Test Adequacy Criteria, and Test Set Size",
                    "url": "https://consensus.app/papers/details/579d4859d36957b991bf50edc5903cd2/?utm_source=claude_desktop",
                    "authors": "Yiqun Chen et al.",
                    "year": 2020
                },
                {
                    "n": 52,
                    "title": "The influence of size and coverage on test suite effectiveness",
                    "url": "https://consensus.app/papers/details/6315869ad630510da35ccad00b763cd6/?utm_source=claude_desktop",
                    "authors": "A. Namin et al.",
                    "year": 2009
                },
                {
                    "n": 54,
                    "title": "Effect of test set size and block coverage on the fault detection effectiveness",
                    "url": "https://consensus.app/papers/details/df7f445e1bf75050b0b378f007d2c196/?utm_source=claude_desktop",
                    "authors": "W. E. Wong et al.",
                    "year": 1994
                }
            ]
        }
    ],
    "What should you do instead?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-20",
            "claim": "Flaky failures cluster rather than occurring independently — roughly 75% of flaky tests belong to a group sharing a root cause — so fixing causes is cheaper than fixing tests individually",
            "grade": "moderate",
            "boundary": "24 Java projects; clusters are found statistically and the shared cause is inferred from stack traces, not confirmed by fixes",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Systemic Flakiness: An Empirical Analysis of Co-Occurring Flaky Test Failures",
                    "url": "https://consensus.app/papers/details/b87a9c9412ad5719a987f0132e8eed13/?utm_source=claude_desktop",
                    "authors": "Owain Parry et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you do with that figure?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-70",
            "claim": "Most widely held beliefs about what makes code bug-prone hold only sporadically: an effect appears in one project or release and is absent in the next, which is why a developer's experience of it was real and does not transfer",
            "grade": "moderate",
            "boundary": "300,000+ changes across dozens of open-source projects; two beliefs did hold throughout, that larger changes and files with less owner contribution are more bug-prone",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Assessing Practitioner Beliefs about Software Defect Prediction",
                    "url": "https://consensus.app/papers/details/bdae7100aa4351a18e8cb614882f5201/?utm_source=claude_desktop",
                    "authors": "Shrikanth N. C. et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What should you establish first?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-05",
            "claim": "Developers' perceptions of which testing technique is most effective do not match measured effectiveness, and the mismatch is costly in quality terms",
            "grade": "moderate",
            "boundary": "Perceptions measured in subjects with no prior experience of the techniques; the field evidence is Java and C# IDE users",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "On (Mis)perceptions of testing effectiveness: an empirical study",
                    "url": "https://consensus.app/papers/details/2471233ffcaa5ef780127ef27133fd83/?utm_source=claude_desktop",
                    "authors": "S. Vegas et al.",
                    "year": 2020
                },
                {
                    "n": 73,
                    "title": "Developer Testing in the IDE: Patterns, Beliefs, and Behavior",
                    "url": "https://consensus.app/papers/details/29c1a8a802c8549387e729b839896bb3/?utm_source=claude_desktop",
                    "authors": "M. Beller et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What should you investigate first?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-109",
            "claim": "Whether a large-scale test environment succeeds depends first on things outside it, namely alignment with the business strategy, the test organisation and the testability of the product, and only then on its own capability, usability and stability",
            "grade": "moderate",
            "boundary": "Interviews and workshops across five large companies in different segments; the factors are practitioner-validated rather than measured against outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Test environments for large-scale software systems, an industrial study of intrinsic and extrinsic success factors",
                    "url": "https://consensus.app/papers/details/3dba823d3244591db758afb095c332bc/?utm_source=claude_desktop",
                    "authors": "Torvald Mårtensson et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What should you keep?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-116",
            "claim": "Deliberately keeping some tests that a coverage criterion calls redundant recovers much of the fault detection that minimisation loses, at a small cost in how much the suite shrinks",
            "grade": "moderate",
            "boundary": "Implemented by modifying an existing minimisation heuristic, so the gain is measured against that heuristic rather than against every reduction approach",
            "role": "key",
            "sources": [
                {
                    "n": 166,
                    "title": "Improving Fault Detection Capability by Selectively Retaining Test Cases during Test Suite Reduction",
                    "url": "https://consensus.app/papers/details/7d644faaa6045ecbb927e2376404324b/?utm_source=claude_desktop",
                    "authors": "D. Jeffrey et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "What should you look for first?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-10",
            "claim": "Mutation testing deployed at scale changes developer behaviour — developers write more tests and leave fewer surviving mutants — and surviving mutants are coupled with real high-priority faults",
            "grade": "moderate",
            "boundary": "One organisation with a purpose-built mutation service and mutant filtering; no comparison against not deploying it",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Does Mutation Testing Improve Testing Practices?",
                    "url": "https://consensus.app/papers/details/cb90a0681f0959c5b0c8de38e6c5f3c8/?utm_source=claude_desktop",
                    "authors": "Goran R. Petrović et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What should you measure it against?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-115",
            "claim": "Judged against real failing builds rather than seeded faults, a reduced suite missed every fault the original caught in up to 52% of failed builds, and the traditional reduction metrics were poor predictors of that loss",
            "grade": "strong",
            "boundary": "1,478 failed builds across 32 GitHub projects; a build can carry several faults, so the figure depends on how failures are mapped to faults",
            "role": "key",
            "sources": [
                {
                    "n": 165,
                    "title": "Evaluating test-suite reduction in real software evolution",
                    "url": "https://consensus.app/papers/details/76ffc1c21ecb5be0be3172e1e446215e/?utm_source=claude_desktop",
                    "authors": "A. Shi et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What should you measure next?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-100",
            "claim": "Human-written assertions systematically observe less of the program state than they could, and simple changes such as checking intermediate return values or extracting state more deeply improve regression detection by about 36% on average",
            "grade": "moderate",
            "boundary": "Twelve real-world projects under an experimental framework; richer observation also costs more to write and read, which the study treats as a trade-off rather than a free gain",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "Revealing Regressions: A Comparative Study of State-Capture Strategies in Validating Program Behavior",
                    "url": "https://consensus.app/papers/details/5595215b3f495790a918b724f144c2f3/?utm_source=claude_desktop",
                    "authors": "Hang Du et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you measure?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-20",
            "claim": "Flaky failures cluster rather than occurring independently — roughly 75% of flaky tests belong to a group sharing a root cause — so fixing causes is cheaper than fixing tests individually",
            "grade": "moderate",
            "boundary": "24 Java projects; clusters are found statistically and the shared cause is inferred from stack traces, not confirmed by fixes",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Systemic Flakiness: An Empirical Analysis of Co-Occurring Flaky Test Failures",
                    "url": "https://consensus.app/papers/details/b87a9c9412ad5719a987f0132e8eed13/?utm_source=claude_desktop",
                    "authors": "Owain Parry et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you put there instead?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-87",
            "claim": "Mutation adequacy is neither practical nor desirable at scale: with unproductive mutants filtered out, mutation testing adds no significant overhead to development, and chasing a perfect mutation score spends effort on mutants that are redundant, equivalent or simply uninteresting",
            "grade": "strong",
            "boundary": "30,000+ developers and 1.9 million change sets across four languages; the cost figures are one organisation's and its tooling is purpose-built",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "An Industrial Application of Mutation Testing: Lessons, Challenges, and Research Directions",
                    "url": "https://consensus.app/papers/details/25e2846417d65857b2b8c8d5a04d008e/?utm_source=claude_desktop",
                    "authors": "Goran Petrović et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What should you reach for?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-37",
            "claim": "Consumer-driven contract testing establishes syntactic compatibility between independently deployed services and complements rather than replaces the other test levels",
            "grade": "moderate",
            "boundary": "Case studies of teams already committed to the practice; no comparison against comparable teams without it",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "An Empirical Analysis of Microservices Systems Using Consumer-Driven Contract Testing",
                    "url": "https://consensus.app/papers/details/bc2c3fda4b5654da8685565c4a270c38/?utm_source=claude_desktop",
                    "authors": "Hamdy Michael Ayas et al.",
                    "year": 2022
                },
                {
                    "n": 46,
                    "title": "Ensuring Syntactic Interoperability Using Consumer-Driven Contract Testing",
                    "url": "https://consensus.app/papers/details/dc373f1e3277552188deb9c4ee1b1043/?utm_source=claude_desktop",
                    "authors": "Georg-Daniel Schwarz et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you recommend?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-01",
            "claim": "No single defect-detection technique dominates: code reading, functional testing and structural testing find broadly similar numbers of faults, and their relative effectiveness depends on the program and the fault type",
            "grade": "strong",
            "boundary": "Unit-sized programs with seeded faults; the professional/student split decides — code reading led only among professionals",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Comparing the Effectiveness of Software Testing Strategies",
                    "url": "https://consensus.app/papers/details/1f823d200c275fbb9537af3e97ff7fed/?utm_source=claude_desktop",
                    "authors": "V. Basili et al.",
                    "year": 1987
                },
                {
                    "n": 2,
                    "title": "Comparing and combining software defect detection techniques: a replicated empirical study",
                    "url": "https://consensus.app/papers/details/e931567b2dda55df8c77d189ab4e38d8/?utm_source=claude_desktop",
                    "authors": "M. Wood et al.",
                    "year": 1997
                },
                {
                    "n": 4,
                    "title": "A replicated empirical study to evaluate software testing methods",
                    "url": "https://consensus.app/papers/details/8df4831581be5ca1b9f5bf5e8b52a5a8/?utm_source=claude_desktop",
                    "authors": "Sheikh Umar Farooq et al.",
                    "year": 2017
                },
                {
                    "n": 85,
                    "title": "Effectiveness for detecting faults within and outside the scope of testing techniques: an independent replication",
                    "url": "https://consensus.app/papers/details/44055cc4ca3c53c391dca0d35b0bac1a/?utm_source=claude_desktop",
                    "authors": "Cecilia Apa et al.",
                    "year": 2013
                },
                {
                    "n": 86,
                    "title": "An empirical evaluation of defect detection techniques",
                    "url": "https://consensus.app/papers/details/a8a4863f663253fdaf43d72147a5d9a4/?utm_source=claude_desktop",
                    "authors": "M. Roper et al.",
                    "year": 1997
                },
                {
                    "n": 87,
                    "title": "An Empirical Evaluation of Three Defect-Detection Techniques",
                    "url": "https://consensus.app/papers/details/65dce98052175187a642875962f43553/?utm_source=claude_desktop",
                    "authors": "Erik Kamsties et al.",
                    "year": 1995
                },
                {
                    "n": 88,
                    "title": "Functional Testing, Structural Testing, and Code Reading: What Fault Type Do They Each Detect?",
                    "url": "https://consensus.app/papers/details/77e32c3e994453f9b6d233a8d46f9409/?utm_source=claude_desktop",
                    "authors": "Natalia Juristo Juzgado et al.",
                    "year": 2003
                }
            ]
        }
    ],
    "What should you refuse to give?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-96",
            "claim": "Developers are not sure what a CI job failure means: inadequate testing is the most common technical reason for build breakage, lack of time the most common social one, and CI creates a false sense of confidence when its results are trusted without asking what they cover",
            "grade": "moderate",
            "boundary": "A survey of 158 CI users, so this is self-reported perception rather than a measurement of the builds themselves",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Work practices and challenges in continuous integration: A survey with Travis CI users",
                    "url": "https://consensus.app/papers/details/3a65403abc2a5522a8091374a0082f87/?utm_source=claude_desktop",
                    "authors": "Gustavo Pinto et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What should you require first?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-78",
            "claim": "The characteristics practitioners believe make a good test case are largely unsupported by repository data: of eight belief-derived hypotheses investigated, none found support",
            "grade": "moderate",
            "boundary": "The hypotheses came from a survey of 261 practitioners and were then checked against open-source repositories, so the mismatch may be a measurement gap as much as a wrong belief",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Test case quality: an empirical study on belief and evidence",
                    "url": "https://consensus.app/papers/details/d45ff9765afd5ab8a2ec39b43b9079a6/?utm_source=claude_desktop",
                    "authors": "Daniel Lucrédio et al.",
                    "year": 2023
                },
                {
                    "n": 129,
                    "title": "Practitioners' Views on Good Software Testing Practices",
                    "url": "https://consensus.app/papers/details/8d737d72e7a051b5b0682c9c92d05774/?utm_source=claude_desktop",
                    "authors": "Pavneet Singh Kochhar et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What should you suspect?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-108",
            "claim": "Defining, setting up and maintaining the test environment is a major cost driver in test automation and a recurring source of pitfalls, spanning test management, evolution, configuration and the automation of the environment itself",
            "grade": "moderate",
            "boundary": "A practitioner-facing analysis of challenges rather than a measurement of costs, so it names where the money goes without quantifying it",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Practical Challenges in Test Environment Management",
                    "url": "https://consensus.app/papers/details/244f98b0a7b65e188356534960d7f00c/?utm_source=claude_desktop",
                    "authors": "Rudolf Ramler et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What should you tell them?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-87",
            "claim": "Mutation adequacy is neither practical nor desirable at scale: with unproductive mutants filtered out, mutation testing adds no significant overhead to development, and chasing a perfect mutation score spends effort on mutants that are redundant, equivalent or simply uninteresting",
            "grade": "strong",
            "boundary": "30,000+ developers and 1.9 million change sets across four languages; the cost figures are one organisation's and its tooling is purpose-built",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "An Industrial Application of Mutation Testing: Lessons, Challenges, and Research Directions",
                    "url": "https://consensus.app/papers/details/25e2846417d65857b2b8c8d5a04d008e/?utm_source=claude_desktop",
                    "authors": "Goran Petrović et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What should you try first?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-19",
            "claim": "Average test execution time is the test characteristic most strongly correlated with flakiness rate, and splitting long-running tests is an effective mitigation; infrastructure load was not correlated",
            "grade": "moderate",
            "boundary": "One product on one infrastructure; the null result on infrastructure load may hold only at that capacity headroom",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Do Test and Environmental Complexity Increase Flakiness? An Empirical Study of SAP HANA",
                    "url": "https://consensus.app/papers/details/4cb650001bf05f148b6f9eccc3377cb1/?utm_source=claude_desktop",
                    "authors": "Alexander Berndt et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should you write down?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-113",
            "claim": "Complexity does not straightforwardly increase flakiness: distributed tests had a lower flaky failure rate than non-distributed ones, and the relationship between flakiness and the memory or CPU a test needs was inconclusive",
            "grade": "moderate",
            "boundary": "One product over twelve weeks, where average execution time was the strongest correlate at r = 0.79; the surprising results are single-context",
            "role": "key",
            "sources": [
                {
                    "n": 163,
                    "title": "Do Test and Environmental Complexity Increase Flakiness? An Empirical Study of SAP HANA",
                    "url": "https://consensus.app/papers/details/4cb650001bf05f148b6f9eccc3377cb1/?utm_source=claude_desktop",
                    "authors": "Alexander Berndt et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What sinks the proposal?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-120",
            "claim": "Academia and industry only partly agree on what makes test code readable: of fourteen influence factors identified, seven appear in both literatures, two only in academic sources and five only in practitioner ones",
            "grade": "moderate",
            "boundary": "A systematic mapping of 19 primary studies plus 62 grey-literature sources, followed by a controlled experiment that confirmed an effect for half the test cases used",
            "role": "key",
            "sources": [
                {
                    "n": 170,
                    "title": "Investigating the readability of test code",
                    "url": "https://consensus.app/papers/details/6b7cb9d1e2825cb4b1ac24acfdfecefc/?utm_source=claude_desktop",
                    "authors": "Dietmar Winkler et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What stacks with parallel execution?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-29",
            "claim": "Parallelising test execution and prioritising tests are orthogonal optimisations that combine, with cost-aware prioritisation outperforming other techniques under parallel execution",
            "grade": "moderate",
            "boundary": "Cost-aware ordering needs per-test cost data that most projects do not collect",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Parallel Test Prioritization",
                    "url": "https://consensus.app/papers/details/f54731c50c345430bd1ca2be92a85f14/?utm_source=claude_desktop",
                    "authors": "Jianyi Zhou et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What travels between teams?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-11",
            "claim": "Mutation score is not a stable measure: the same test suite and program yield very different mutation scores depending on which mutation operators are used",
            "grade": "moderate",
            "boundary": "Operator sets are researcher-chosen; for control and data-flow criteria mutants still predict real-fault detection",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Mutation Coverage is Not Strongly Correlated with Mutation Coverage",
                    "url": "https://consensus.app/papers/details/9c35d1b1fbb45f40b89de27fa83271b7/?utm_source=claude_desktop",
                    "authors": "Samia Alblwi et al.",
                    "year": 2024
                },
                {
                    "n": 89,
                    "title": "Using Mutation Analysis for Assessing and Comparing Testing Coverage Criteria",
                    "url": "https://consensus.app/papers/details/208447b09f6c5cb78a08c0db961fa3e7/?utm_source=claude_desktop",
                    "authors": "J. Andrews et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "What usually decides success?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-109",
            "claim": "Whether a large-scale test environment succeeds depends first on things outside it, namely alignment with the business strategy, the test organisation and the testability of the product, and only then on its own capability, usability and stability",
            "grade": "moderate",
            "boundary": "Interviews and workshops across five large companies in different segments; the factors are practitioner-validated rather than measured against outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Test environments for large-scale software systems, an industrial study of intrinsic and extrinsic success factors",
                    "url": "https://consensus.app/papers/details/3dba823d3244591db758afb095c332bc/?utm_source=claude_desktop",
                    "authors": "Torvald Mårtensson et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What usually formed that belief?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-69",
            "claim": "Developers hold strong beliefs about what drives software quality, form them from personal experience rather than from research, and those beliefs do not necessarily match the evidence in the very project they work on",
            "grade": "strong",
            "boundary": "Microsoft developers plus a tool-evaluation survey; belief is self-reported and the projects are the ones the believers worked on, which is the point rather than a limitation",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Belief & Evidence in Empirical Software Engineering",
                    "url": "https://consensus.app/papers/details/104791c922f6565db95cf8c38803ecf8/?utm_source=claude_desktop",
                    "authors": "Premkumar T. Devanbu et al.",
                    "year": 2016
                },
                {
                    "n": 121,
                    "title": "Practitioner Evaluations on Software Testing Tools",
                    "url": "https://consensus.app/papers/details/e70364cb46d055a8ad041510560c270c/?utm_source=claude_desktop",
                    "authors": "Päivi Raulamo-Jurvanen et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What will batching buy you?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-92",
            "claim": "Testing changes in batches rather than one at a time roughly halves CI test executions and shortens feedback: a batch of four cuts executions by about 48% with no bisection required, and any project failing fewer than 40% of its builds gains",
            "grade": "moderate",
            "boundary": "Open-source Travis CI projects; the saving is strongly inverse to the failure rate, so a project that fails often gains nothing",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Software Batch Testing to Save Build Test Resources and to Reduce Feedback Time",
                    "url": "https://consensus.app/papers/details/672a098ca485580397631588384832c7/?utm_source=claude_desktop",
                    "authors": "Mohammad Javad Beheshtian et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What will that standard miss?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-120",
            "claim": "Academia and industry only partly agree on what makes test code readable: of fourteen influence factors identified, seven appear in both literatures, two only in academic sources and five only in practitioner ones",
            "grade": "moderate",
            "boundary": "A systematic mapping of 19 primary studies plus 62 grey-literature sources, followed by a controlled experiment that confirmed an effect for half the test cases used",
            "role": "key",
            "sources": [
                {
                    "n": 170,
                    "title": "Investigating the readability of test code",
                    "url": "https://consensus.app/papers/details/6b7cb9d1e2825cb4b1ac24acfdfecefc/?utm_source=claude_desktop",
                    "authors": "Dietmar Winkler et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What would have caught that gap?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-08",
            "claim": "Mutation score predicts real fault-detection capability better than any code coverage metric, with statement coverage the weakest of the metrics compared",
            "grade": "moderate",
            "boundary": "The outcome variable decides: mutation score wins at predicting real-defect detection, statement coverage wins at predicting mutation kills",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Assessing Effectiveness of Test Suites: What Do We Know and What Should We Do?",
                    "url": "https://consensus.app/papers/details/f82aa85d22b15a7f8e89c6efbeec17c8/?utm_source=claude_desktop",
                    "authors": "Peng Zhang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Understanding the Potentially Confounding Effect of Test Suite Size in Test Effectiveness Evaluation",
                    "url": "https://consensus.app/papers/details/1b507b9a4f9d58ccb2e5cc3a1476b67b/?utm_source=claude_desktop",
                    "authors": "Zeyu Lu et al.",
                    "year": 2025
                },
                {
                    "n": 51,
                    "title": "Revisiting the Relationship Between Fault Detection, Test Adequacy Criteria, and Test Set Size",
                    "url": "https://consensus.app/papers/details/579d4859d36957b991bf50edc5903cd2/?utm_source=claude_desktop",
                    "authors": "Yiqun Chen et al.",
                    "year": 2020
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-41",
            "claim": "Reaching a coverage threshold of around 80% is a meaningful quality gate",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What would that improve?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-98",
            "claim": "Letting the runtime be the oracle catches under 11% of faults, and embedded runtime assertions catch about 53% of what it misses",
            "grade": "moderate",
            "boundary": "Seven core Java classes and two sample programs against mutation-generated faults; the assertions were written by others, so this is not a best case constructed by the experimenters",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "An Empirical Evaluation of Assertions as Oracles",
                    "url": "https://consensus.app/papers/details/c4a6f9d0396c5b77aadabf8a2775b6b4/?utm_source=claude_desktop",
                    "authors": "Kavir Shrestha et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "When are smells introduced?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-23",
            "claim": "Test smells are usually introduced when the test code is first committed and survive a long time; most removals are a by-product of other maintenance rather than deliberate refactoring",
            "grade": "strong",
            "boundary": "Open-source maintenance histories; the 17% of deliberate removals concentrate in Exception Catch/Throw and Sleepy Test",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "An empirical investigation into the nature of test smells",
                    "url": "https://consensus.app/papers/details/85d4bdd891765aa6a8039bb862afabb5/?utm_source=claude_desktop",
                    "authors": "Michele Tufano et al.",
                    "year": 2016
                },
                {
                    "n": 31,
                    "title": "The secret life of test smells - an empirical study on test smell evolution and maintenance",
                    "url": "https://consensus.app/papers/details/8678a777a8415f6ab8b734aac2a6f2fa/?utm_source=claude_desktop",
                    "authors": "Dong Jae Kim et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "When are test smells usually introduced?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-23",
            "claim": "Test smells are usually introduced when the test code is first committed and survive a long time; most removals are a by-product of other maintenance rather than deliberate refactoring",
            "grade": "strong",
            "boundary": "Open-source maintenance histories; the 17% of deliberate removals concentrate in Exception Catch/Throw and Sleepy Test",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "An empirical investigation into the nature of test smells",
                    "url": "https://consensus.app/papers/details/85d4bdd891765aa6a8039bb862afabb5/?utm_source=claude_desktop",
                    "authors": "Michele Tufano et al.",
                    "year": 2016
                },
                {
                    "n": 31,
                    "title": "The secret life of test smells - an empirical study on test smell evolution and maintenance",
                    "url": "https://consensus.app/papers/details/8678a777a8415f6ab8b734aac2a6f2fa/?utm_source=claude_desktop",
                    "authors": "Dong Jae Kim et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "When does that pay off?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-122",
            "claim": "Longer descriptive identifier names help find semantic defects about 14% faster, the effect disappears when the defect is syntactic, and it appears for experienced developers rather than for less experienced ones",
            "grade": "moderate",
            "boundary": "88 Java developers in a web-based study; the benefit is specific to defects that require understanding the code rather than scanning it",
            "role": "key",
            "sources": [
                {
                    "n": 172,
                    "title": "Descriptive Compound Identifier Names Improve Source Code Comprehension",
                    "url": "https://consensus.app/papers/details/129014cd7a285020a92a9cefd846bb41/?utm_source=claude_desktop",
                    "authors": "Andrea Schankin et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "When does that stop paying?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-92",
            "claim": "Testing changes in batches rather than one at a time roughly halves CI test executions and shortens feedback: a batch of four cuts executions by about 48% with no bisection required, and any project failing fewer than 40% of its builds gains",
            "grade": "moderate",
            "boundary": "Open-source Travis CI projects; the saving is strongly inverse to the failure rate, so a project that fails often gains nothing",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Software Batch Testing to Save Build Test Resources and to Reduce Feedback Time",
                    "url": "https://consensus.app/papers/details/672a098ca485580397631588384832c7/?utm_source=claude_desktop",
                    "authors": "Mohammad Javad Beheshtian et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "When does that transfer?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-60",
            "claim": "Student subjects are not automatically a threat to validity: given a carefully scoped task on an approach new to both groups, students and professionals produce comparable code quality",
            "grade": "strong",
            "boundary": "Holds when the approach is new to both groups; comparisons on established practice, where professionals have years of habit, are not covered",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Are Students Representatives of Professionals in Software Engineering Experiments?",
                    "url": "https://consensus.app/papers/details/d55b639f74ae5f9d8e3cfd9be5b6ea69/?utm_source=claude_desktop",
                    "authors": "Iflaah Salman et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Where do most flaky failures come from?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-14",
            "claim": "Test flakiness is pervasive across ecosystems and is dominated by a small number of root causes — async wait and concurrency, test order dependency, and test infrastructure",
            "grade": "strong",
            "boundary": "Open-source-dominated samples mined from issues and commits, so proportions reflect what developers recorded",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "An empirical analysis of flaky tests",
                    "url": "https://consensus.app/papers/details/2a95d4714d415879a9847a2c427a8d9a/?utm_source=claude_desktop",
                    "authors": "Q. Luo et al.",
                    "year": 2014
                },
                {
                    "n": 18,
                    "title": "A Survey of Flaky Tests",
                    "url": "https://consensus.app/papers/details/3f5d5d111ba15665b4967ca396d0febd/?utm_source=claude_desktop",
                    "authors": "Owain Parry et al.",
                    "year": 2022
                },
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                },
                {
                    "n": 21,
                    "title": "Test Flakiness Across Programming Languages",
                    "url": "https://consensus.app/papers/details/27e95cbeb3ec5118b63d3911e1124766/?utm_source=claude_desktop",
                    "authors": "Keila Costa et al.",
                    "year": 2023
                },
                {
                    "n": 62,
                    "title": "An Empirical Study of Flaky Tests in JavaScript",
                    "url": "https://consensus.app/papers/details/8d6e6067167d50a69b000dcb1402bded/?utm_source=claude_desktop",
                    "authors": "Negar Hashemi et al.",
                    "year": 2022
                },
                {
                    "n": 63,
                    "title": "Root causing flaky tests in a large-scale industrial setting",
                    "url": "https://consensus.app/papers/details/1b74f9b231455c80821056fca1b93dd7/?utm_source=claude_desktop",
                    "authors": "Wing Lam et al.",
                    "year": 2019
                },
                {
                    "n": 67,
                    "title": "Test flakiness' causes, detection, impact and responses: A multivocal review",
                    "url": "https://consensus.app/papers/details/d071c6bceade51d889479161f3031de0/?utm_source=claude_desktop",
                    "authors": "Amjed Tahir et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-65",
            "claim": "Test flakiness is chiefly a property of CI hardware and infrastructure capacity rather than of how the tests themselves are written",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "Where do the limitations come from?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-75",
            "claim": "The evidence base for test automation's benefits is thinner and more biased than its adoption suggests: benefits are reported from experiments and case studies while limitations come from experience reports, which is publication bias for positive results",
            "grade": "moderate",
            "boundary": "A 2012 systematic review found only 25 papers offering evidence either way, so the imbalance is over a small base",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Benefits and limitations of automated software testing: Systematic literature review and practitioner survey",
                    "url": "https://consensus.app/papers/details/50de02d2d9e55424a3cd6c578ba30d6b/?utm_source=claude_desktop",
                    "authors": "D. Rafi et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "Where do those traces stop?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-38",
            "claim": "End-to-end regression test selection does not transfer to microservice systems, because the per-test execution traces those techniques depend on are confined to a single process",
            "grade": "moderate",
            "boundary": "One study of one technique family; it bounds trace-based selection, not selection for microservices in general",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Challenges in Regression Test Selection for End-to-End Testing of Microservice-based Software Systems",
                    "url": "https://consensus.app/papers/details/72fdf147ee6e587ca91db90cb6036dc9/?utm_source=claude_desktop",
                    "authors": "Daniel Elsner et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Where does fault detection actually improve?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-61",
            "claim": "The relationship between coverage and fault detection is non-linear and concentrated at the top of the range: detection likelihood rises sharply only as coverage approaches very high levels",
            "grade": "strong",
            "boundary": "Above roughly 90% coverage, and the magnitude of the rise was inconsistent across programs; those levels are hard to reach at all",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Experiments on the effectiveness of dataflow- and control-flow-based test adequacy criteria",
                    "url": "https://consensus.app/papers/details/b6012d55daea5bba9efc7607c902befb/?utm_source=claude_desktop",
                    "authors": "Monica Hutchins et al.",
                    "year": 1994
                },
                {
                    "n": 90,
                    "title": "Further empirical studies of test effectiveness",
                    "url": "https://consensus.app/papers/details/6204cedf3e765a0799167c805f946535/?utm_source=claude_desktop",
                    "authors": "P. Frankl et al.",
                    "year": 1998
                }
            ]
        }
    ],
    "Where does most of that time go?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-105",
            "claim": "Flakiness cost one industrial project about 2.5% of productive developer time, and rerunning is the cheap part: an automatic rerun cost fractions of a cent against several dollars for a manual investigation of the same failure",
            "grade": "moderate",
            "boundary": "One commercial project of about a million lines over five years; the conclusion drawn there was to shift effort from investigation towards automatic reruns, which is context-specific",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Cost of Flaky Tests in Continuous Integration: An Industrial Case Study",
                    "url": "https://consensus.app/papers/details/fc119ede8db05a25b2ae82bd40872f70/?utm_source=claude_desktop",
                    "authors": "Fabian Leinen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where does that certainty come from?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-69",
            "claim": "Developers hold strong beliefs about what drives software quality, form them from personal experience rather than from research, and those beliefs do not necessarily match the evidence in the very project they work on",
            "grade": "strong",
            "boundary": "Microsoft developers plus a tool-evaluation survey; belief is self-reported and the projects are the ones the believers worked on, which is the point rather than a limitation",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Belief & Evidence in Empirical Software Engineering",
                    "url": "https://consensus.app/papers/details/104791c922f6565db95cf8c38803ecf8/?utm_source=claude_desktop",
                    "authors": "Premkumar T. Devanbu et al.",
                    "year": 2016
                },
                {
                    "n": 121,
                    "title": "Practitioner Evaluations on Software Testing Tools",
                    "url": "https://consensus.app/papers/details/e70364cb46d055a8ad041510560c270c/?utm_source=claude_desktop",
                    "authors": "Päivi Raulamo-Jurvanen et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Where does the difficulty move?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-110",
            "claim": "Testing a machine-learning system moves the difficulty into test data collection, entanglement between components and regression in model performance, rather than into executing the tests",
            "grade": "moderate",
            "boundary": "A survey of 87 practitioners plus seven interviews at well-known IT companies; the concerns are reported rather than measured",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "Testing Machine Learning Systems in Industry: An Empirical Study",
                    "url": "https://consensus.app/papers/details/53ffdf6351e158989431a9b21d08b1c4/?utm_source=claude_desktop",
                    "authors": "Jiaqi Guo et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Where does the evidence point?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-91",
            "claim": "Build failure is dominated by test failures and by recent history: test failures are the largest category, reaching over 80% of failures in some projects, and for most projects more than half of failed builds directly follow another failed build",
            "grade": "strong",
            "boundary": "14 open-source Java projects on Travis CI; the history effect is the strongest factor across every project studied",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "An Empirical Analysis of Build Failures in the Continuous Integration Workflows of Java-Based Open-Source Software",
                    "url": "https://consensus.app/papers/details/1d626d46bfd4543d8edc43d754cf96b2/?utm_source=claude_desktop",
                    "authors": "T. Rausch et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Where does the gain grow?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-53",
            "claim": "Across the accumulated studies TDD has a small positive effect on external quality and little to no effect on productivity, with both effects larger in industry than in academia and the quality gain growing with task size",
            "grade": "strong",
            "boundary": "A meta-analysis of heterogeneous studies whose control approaches differ; productivity is measured per task, never over a maintenance lifetime",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "The Effects of Test-Driven Development on External Quality and Productivity: A Meta-Analysis",
                    "url": "https://consensus.app/papers/details/f0aed334e38b577aa13a8de6d0fc33ae/?utm_source=claude_desktop",
                    "authors": "Yahya Rafique et al.",
                    "year": 2013
                },
                {
                    "n": 105,
                    "title": "The effects of test driven development on internal quality, external quality and productivity: A systematic review",
                    "url": "https://consensus.app/papers/details/75cbf04a440c52a6ae981b6260306b14/?utm_source=claude_desktop",
                    "authors": "Wilson Bissi et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Where should the money go?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-107",
            "claim": "Finding the covered statements that no oracle observes is a cheap substitute for mutation analysis when locating where a suite falls short: identifying pseudo-tested statements ran in seconds against minutes for dynamic slicing and over an hour for observational slicing, and isolated the code with the lowest mutation scores",
            "grade": "moderate",
            "boundary": "Thirty Java classes from six open-source projects; the three approaches disagree about which statements count as unobserved, so the cheapest is not the most thorough",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Where Tests Fall Short: Empirically Analyzing Oracle Gaps in Covered Code",
                    "url": "https://consensus.app/papers/details/e25514b5ff8f5597ac03a7205f630ce1/?utm_source=claude_desktop",
                    "authors": "Megan Maton et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where should you look first?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-14",
            "claim": "Test flakiness is pervasive across ecosystems and is dominated by a small number of root causes — async wait and concurrency, test order dependency, and test infrastructure",
            "grade": "strong",
            "boundary": "Open-source-dominated samples mined from issues and commits, so proportions reflect what developers recorded",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "An empirical analysis of flaky tests",
                    "url": "https://consensus.app/papers/details/2a95d4714d415879a9847a2c427a8d9a/?utm_source=claude_desktop",
                    "authors": "Q. Luo et al.",
                    "year": 2014
                },
                {
                    "n": 18,
                    "title": "A Survey of Flaky Tests",
                    "url": "https://consensus.app/papers/details/3f5d5d111ba15665b4967ca396d0febd/?utm_source=claude_desktop",
                    "authors": "Owain Parry et al.",
                    "year": 2022
                },
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                },
                {
                    "n": 21,
                    "title": "Test Flakiness Across Programming Languages",
                    "url": "https://consensus.app/papers/details/27e95cbeb3ec5118b63d3911e1124766/?utm_source=claude_desktop",
                    "authors": "Keila Costa et al.",
                    "year": 2023
                },
                {
                    "n": 62,
                    "title": "An Empirical Study of Flaky Tests in JavaScript",
                    "url": "https://consensus.app/papers/details/8d6e6067167d50a69b000dcb1402bded/?utm_source=claude_desktop",
                    "authors": "Negar Hashemi et al.",
                    "year": 2022
                },
                {
                    "n": 63,
                    "title": "Root causing flaky tests in a large-scale industrial setting",
                    "url": "https://consensus.app/papers/details/1b74f9b231455c80821056fca1b93dd7/?utm_source=claude_desktop",
                    "authors": "Wing Lam et al.",
                    "year": 2019
                },
                {
                    "n": 67,
                    "title": "Test flakiness' causes, detection, impact and responses: A multivocal review",
                    "url": "https://consensus.app/papers/details/d071c6bceade51d889479161f3031de0/?utm_source=claude_desktop",
                    "authors": "Amjed Tahir et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-65",
            "claim": "Test flakiness is chiefly a property of CI hardware and infrastructure capacity rather than of how the tests themselves are written",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "Where should you look?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-109",
            "claim": "Whether a large-scale test environment succeeds depends first on things outside it, namely alignment with the business strategy, the test organisation and the testability of the product, and only then on its own capability, usability and stability",
            "grade": "moderate",
            "boundary": "Interviews and workshops across five large companies in different segments; the factors are practitioner-validated rather than measured against outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Test environments for large-scale software systems, an industrial study of intrinsic and extrinsic success factors",
                    "url": "https://consensus.app/papers/details/3dba823d3244591db758afb095c332bc/?utm_source=claude_desktop",
                    "authors": "Torvald Mårtensson et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which arrangement pays best?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-28",
            "claim": "Splitting testing into a pre-submit phase using test selection and a post-submit phase using prioritisation is more cost-effective than either alone, and can be done without coverage information",
            "grade": "moderate",
            "boundary": "One organisation at very large scale; unreplicated at a scale where a full suite still fits in the pre-submit budget",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Techniques for improving regression testing in continuous integration development environments",
                    "url": "https://consensus.app/papers/details/20d38f2945345ac1afaf41b96713720b/?utm_source=claude_desktop",
                    "authors": "Sebastian G. Elbaum et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Which budget does it come from?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-105",
            "claim": "Flakiness cost one industrial project about 2.5% of productive developer time, and rerunning is the cheap part: an automatic rerun cost fractions of a cent against several dollars for a manual investigation of the same failure",
            "grade": "moderate",
            "boundary": "One commercial project of about a million lines over five years; the conclusion drawn there was to shift effort from investigation towards automatic reruns, which is context-specific",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Cost of Flaky Tests in Continuous Integration: An Industrial Case Study",
                    "url": "https://consensus.app/papers/details/fc119ede8db05a25b2ae82bd40872f70/?utm_source=claude_desktop",
                    "authors": "Fabian Leinen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which buys more detection?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-98",
            "claim": "Letting the runtime be the oracle catches under 11% of faults, and embedded runtime assertions catch about 53% of what it misses",
            "grade": "moderate",
            "boundary": "Seven core Java classes and two sample programs against mutation-generated faults; the assertions were written by others, so this is not a best case constructed by the experimenters",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "An Empirical Evaluation of Assertions as Oracles",
                    "url": "https://consensus.app/papers/details/c4a6f9d0396c5b77aadabf8a2775b6b4/?utm_source=claude_desktop",
                    "authors": "Kavir Shrestha et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "Which category leads?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-91",
            "claim": "Build failure is dominated by test failures and by recent history: test failures are the largest category, reaching over 80% of failures in some projects, and for most projects more than half of failed builds directly follow another failed build",
            "grade": "strong",
            "boundary": "14 open-source Java projects on Travis CI; the history effect is the strongest factor across every project studied",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "An Empirical Analysis of Build Failures in the Continuous Integration Workflows of Java-Based Open-Source Software",
                    "url": "https://consensus.app/papers/details/1d626d46bfd4543d8edc43d754cf96b2/?utm_source=claude_desktop",
                    "authors": "T. Rausch et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Which change keeps the coverage?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-25",
            "claim": "Regression test selection and prioritisation meaningfully reduce CI feedback time, with reported savings around 84% of test execution time while still triggering roughly 90% of failures",
            "grade": "strong",
            "boundary": "Savings assume a suite big enough that selection pays for itself; only about 39% of the underlying studies are reproducible",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Regression testing minimization, selection and prioritization: a survey",
                    "url": "https://consensus.app/papers/details/63602ac645d956da8f7c20695c2d957f/?utm_source=claude_desktop",
                    "authors": "S. Yoo et al.",
                    "year": 2012
                },
                {
                    "n": 34,
                    "title": "Empirically evaluating readily available information for regression test optimization in continuous integration",
                    "url": "https://consensus.app/papers/details/faaf70458fee58adb60a92387c18fd02/?utm_source=claude_desktop",
                    "authors": "Daniel Elsner et al.",
                    "year": 2021
                },
                {
                    "n": 76,
                    "title": "Optimization of Automated and Manual Software Tests in Industrial Practice: A Survey and Historical Analysis",
                    "url": "https://consensus.app/papers/details/4ebad6f867955de5a614be829a56203b/?utm_source=claude_desktop",
                    "authors": "Roman Haas et al.",
                    "year": 2024
                },
                {
                    "n": 93,
                    "title": "Effective Regression Test Case Selection",
                    "url": "https://consensus.app/papers/details/57f21f749cd2542fb871f0f6043c94b2/?utm_source=claude_desktop",
                    "authors": "Rafaqut Kazmi et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Which characteristic correlates most strongly?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-19",
            "claim": "Average test execution time is the test characteristic most strongly correlated with flakiness rate, and splitting long-running tests is an effective mitigation; infrastructure load was not correlated",
            "grade": "moderate",
            "boundary": "One product on one infrastructure; the null result on infrastructure load may hold only at that capacity headroom",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Do Test and Environmental Complexity Increase Flakiness? An Empirical Study of SAP HANA",
                    "url": "https://consensus.app/papers/details/4cb650001bf05f148b6f9eccc3377cb1/?utm_source=claude_desktop",
                    "authors": "Alexander Berndt et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which correlates with fault detection?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-07",
            "claim": "Coverage remains useful for identifying under-tested parts of a program but is not a valid quality target or stopping rule",
            "grade": "strong",
            "boundary": "Holds for structural criteria; the claim is about coverage as a target, and says nothing about which parts deserve covering",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Coverage is not strongly correlated with test suite effectiveness",
                    "url": "https://consensus.app/papers/details/df376df48f1851f489715142d8610d1b/?utm_source=claude_desktop",
                    "authors": "L. Inozemtseva et al.",
                    "year": 2014
                },
                {
                    "n": 9,
                    "title": "Code coverage for suite evaluation by developers",
                    "url": "https://consensus.app/papers/details/172ecd94961657678e4d9691b11ff821/?utm_source=claude_desktop",
                    "authors": "Rahul Gopinath et al.",
                    "year": 2014
                },
                {
                    "n": 53,
                    "title": "Experiments on the effectiveness of dataflow- and control-flow-based test adequacy criteria",
                    "url": "https://consensus.app/papers/details/b6012d55daea5bba9efc7607c902befb/?utm_source=claude_desktop",
                    "authors": "Monica Hutchins et al.",
                    "year": 1994
                },
                {
                    "n": 56,
                    "title": "The Risks of Coverage-Directed Test Case Generation",
                    "url": "https://consensus.app/papers/details/d109c2b646485830ab3de6ec1c81e7a6/?utm_source=claude_desktop",
                    "authors": "Gregory Gay et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Which distorts the result more?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-62",
            "claim": "Mutants are a defensible stand-in for real faults when comparing test criteria: generated mutants predict the detection of real faults, and hand-seeded faults distort results more",
            "grade": "strong",
            "boundary": "Established for control and data-flow criteria on middle-sized programs; which operators are used still moves the score",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Using Mutation Analysis for Assessing and Comparing Testing Coverage Criteria",
                    "url": "https://consensus.app/papers/details/208447b09f6c5cb78a08c0db961fa3e7/?utm_source=claude_desktop",
                    "authors": "J. Andrews et al.",
                    "year": 2006
                },
                {
                    "n": 94,
                    "title": "On the Use of Mutation Faults in Empirical Assessments of Test Case Prioritization Techniques",
                    "url": "https://consensus.app/papers/details/af1c91f662a756c2bcdad42cc3e022a8/?utm_source=claude_desktop",
                    "authors": "Hyunsook Do et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "Which factor carries the effect?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-51",
            "claim": "The benefits attributed to TDD do not come from the test-first ordering: granularity and uniformity of the development steps predict quality and productivity while sequencing does not",
            "grade": "strong",
            "boundary": "Established against an iterative test-last baseline; against a non-iterative or no-unit-test baseline the comparison is untested",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?",
                    "url": "https://consensus.app/papers/details/ab77b4486d155c40b4f2cb88bffd5374/?utm_source=claude_desktop",
                    "authors": "D. Fucci et al.",
                    "year": 2016
                },
                {
                    "n": 106,
                    "title": "A family of experiments on test-driven development",
                    "url": "https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop",
                    "authors": "Adrián Santos et al.",
                    "year": 2020
                },
                {
                    "n": 112,
                    "title": "Impact of test-driven development on productivity, code and tests: A controlled experiment",
                    "url": "https://consensus.app/papers/details/37b8343c1f785b66932bfda8e3300afd/?utm_source=claude_desktop",
                    "authors": "M. Pancur et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "Which finds a wrong requirement?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-03",
            "claim": "Inspection is the better instrument for requirements and design defects while testing is the better instrument for code defects",
            "grade": "moderate",
            "boundary": "A practitioner-facing review of prior work, not a controlled comparison of the two on the same artefacts",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "What do we know about defect detection methods? [software testing]",
                    "url": "https://consensus.app/papers/details/b3575777b64256e48a99a7db48896dda/?utm_source=claude_desktop",
                    "authors": "P. Runeson et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "Which inputs earn the first cases?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-67",
            "claim": "Boundary inputs find faults at a far higher rate per test case than either equivalence partitioning or random testing: random testing needed roughly 8 cases to match equivalence partitioning and roughly 50,000 to match boundary value analysis",
            "grade": "moderate",
            "boundary": "One 20 kLOC avionics system in Ada, measured exhaustively over each module's input space — tractable only for small numeric domains",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "An empirical analysis of equivalence partitioning, boundary value analysis and random testing",
                    "url": "https://consensus.app/papers/details/c4b556d6429e5dd7bb1cfe43919263fe/?utm_source=claude_desktop",
                    "authors": "S. Reid",
                    "year": 1997
                }
            ]
        }
    ],
    "Which kind is left alone?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-33",
            "claim": "Developers mock selectively and by architectural role: dependencies that make testing difficult (infrastructure, external services) are mocked, while classes encapsulating domain concepts are deliberately not",
            "grade": "moderate",
            "boundary": "Java open-source plus one industrial case, Mockito-centric; scope-derived bound, no moderator has been tested",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Mock objects for testing java systems",
                    "url": "https://consensus.app/papers/details/9d5bd6153a6b5f23bafac4b9042f5e03/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2018
                },
                {
                    "n": 41,
                    "title": "To Mock or Not to Mock? An Empirical Study on Mocking Practices",
                    "url": "https://consensus.app/papers/details/8dc0aceea0b755c8ad560a3c7cc02cad/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Which kind performs best there?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-29",
            "claim": "Parallelising test execution and prioritising tests are orthogonal optimisations that combine, with cost-aware prioritisation outperforming other techniques under parallel execution",
            "grade": "moderate",
            "boundary": "Cost-aware ordering needs per-test cost data that most projects do not collect",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Parallel Test Prioritization",
                    "url": "https://consensus.app/papers/details/f54731c50c345430bd1ca2be92a85f14/?utm_source=claude_desktop",
                    "authors": "Jianyi Zhou et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which lever comes first?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-109",
            "claim": "Whether a large-scale test environment succeeds depends first on things outside it, namely alignment with the business strategy, the test organisation and the testability of the product, and only then on its own capability, usability and stability",
            "grade": "moderate",
            "boundary": "Interviews and workshops across five large companies in different segments; the factors are practitioner-validated rather than measured against outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Test environments for large-scale software systems, an industrial study of intrinsic and extrinsic success factors",
                    "url": "https://consensus.app/papers/details/3dba823d3244591db758afb095c332bc/?utm_source=claude_desktop",
                    "authors": "Torvald Mårtensson et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which measurement makes the case?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-100",
            "claim": "Human-written assertions systematically observe less of the program state than they could, and simple changes such as checking intermediate return values or extracting state more deeply improve regression detection by about 36% on average",
            "grade": "moderate",
            "boundary": "Twelve real-world projects under an experimental framework; richer observation also costs more to write and read, which the study treats as a trade-off rather than a free gain",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "Revealing Regressions: A Comparative Study of State-Capture Strategies in Validating Program Behavior",
                    "url": "https://consensus.app/papers/details/5595215b3f495790a918b724f144c2f3/?utm_source=claude_desktop",
                    "authors": "Hang Du et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which mechanism is most common?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-93",
            "claim": "A green build is not proof the work was done: 11% of successful jobs are rerun by developers who do not trust them, and silent failures, where a job reports success having skipped part of its tasks, come from artifact operation errors, caching errors and ignored exit codes",
            "grade": "moderate",
            "boundary": "142,387 jobs across 81 industrial projects; the silent-failure categories come from 92 public issues, so the taxonomy is documented rather than measured at scale",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "On the Illusion of Success: An Empirical Study of Build Reruns and Silent Failures in Industrial CI",
                    "url": "https://consensus.app/papers/details/45ee35e31bb95ac295aabe662f345e7a/?utm_source=claude_desktop",
                    "authors": "Henri Aïdasso et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which metric misleads least?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-08",
            "claim": "Mutation score predicts real fault-detection capability better than any code coverage metric, with statement coverage the weakest of the metrics compared",
            "grade": "moderate",
            "boundary": "The outcome variable decides: mutation score wins at predicting real-defect detection, statement coverage wins at predicting mutation kills",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Assessing Effectiveness of Test Suites: What Do We Know and What Should We Do?",
                    "url": "https://consensus.app/papers/details/f82aa85d22b15a7f8e89c6efbeec17c8/?utm_source=claude_desktop",
                    "authors": "Peng Zhang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Understanding the Potentially Confounding Effect of Test Suite Size in Test Effectiveness Evaluation",
                    "url": "https://consensus.app/papers/details/1b507b9a4f9d58ccb2e5cc3a1476b67b/?utm_source=claude_desktop",
                    "authors": "Zeyu Lu et al.",
                    "year": 2025
                },
                {
                    "n": 51,
                    "title": "Revisiting the Relationship Between Fault Detection, Test Adequacy Criteria, and Test Set Size",
                    "url": "https://consensus.app/papers/details/579d4859d36957b991bf50edc5903cd2/?utm_source=claude_desktop",
                    "authors": "Yiqun Chen et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which metric predicts mutation kills?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-08",
            "claim": "Mutation score predicts real fault-detection capability better than any code coverage metric, with statement coverage the weakest of the metrics compared",
            "grade": "moderate",
            "boundary": "The outcome variable decides: mutation score wins at predicting real-defect detection, statement coverage wins at predicting mutation kills",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Assessing Effectiveness of Test Suites: What Do We Know and What Should We Do?",
                    "url": "https://consensus.app/papers/details/f82aa85d22b15a7f8e89c6efbeec17c8/?utm_source=claude_desktop",
                    "authors": "Peng Zhang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Understanding the Potentially Confounding Effect of Test Suite Size in Test Effectiveness Evaluation",
                    "url": "https://consensus.app/papers/details/1b507b9a4f9d58ccb2e5cc3a1476b67b/?utm_source=claude_desktop",
                    "authors": "Zeyu Lu et al.",
                    "year": 2025
                },
                {
                    "n": 51,
                    "title": "Revisiting the Relationship Between Fault Detection, Test Adequacy Criteria, and Test Set Size",
                    "url": "https://consensus.app/papers/details/579d4859d36957b991bf50edc5903cd2/?utm_source=claude_desktop",
                    "authors": "Yiqun Chen et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which modules hold the next faults?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-68",
            "claim": "Faults concentrate in a small minority of modules and that concentration persists across test phases and releases, while module size does not predict which modules they are",
            "grade": "strong",
            "boundary": "Telecommunications and industrial systems across two independent replications; the pattern establishes that concentration exists, not how to find it in advance",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "A Replicated Quantitative Analysis of Fault Distributions in Complex Software Systems",
                    "url": "https://consensus.app/papers/details/9e8e0e4de96554bc8f9639ea431635dc/?utm_source=claude_desktop",
                    "authors": "Carina Andersson et al.",
                    "year": 2007
                },
                {
                    "n": 118,
                    "title": "A Second Replicated Quantitative Analysis of Fault Distributions in Complex Software Systems",
                    "url": "https://consensus.app/papers/details/d34a271719a45b9d97ec611e4ea6f3f7/?utm_source=claude_desktop",
                    "authors": "Tihana Galinac Grbac et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "Which number actually moves?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-50",
            "claim": "Automated unit test generation raises code coverage dramatically — up to a threefold increase — without increasing the number of bugs testers actually find",
            "grade": "moderate",
            "boundary": "Generated tests without maintained oracles, compared against manual testing under a time limit",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Does Automated Unit Test Generation Really Help Software Testers? A Controlled Empirical Study",
                    "url": "https://consensus.app/papers/details/9c104d42e79a5037b56b7f59544ae62e/?utm_source=claude_desktop",
                    "authors": "Gordon Fraser et al.",
                    "year": 2015
                },
                {
                    "n": 78,
                    "title": "A Large-Scale Evaluation of Automated Unit Test Generation Using EvoSuite",
                    "url": "https://consensus.app/papers/details/a2dc5ad2f71e52288a3937b54ea77a8e/?utm_source=claude_desktop",
                    "authors": "Gordon Fraser et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Which number adds most?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-08",
            "claim": "Mutation score predicts real fault-detection capability better than any code coverage metric, with statement coverage the weakest of the metrics compared",
            "grade": "moderate",
            "boundary": "The outcome variable decides: mutation score wins at predicting real-defect detection, statement coverage wins at predicting mutation kills",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Assessing Effectiveness of Test Suites: What Do We Know and What Should We Do?",
                    "url": "https://consensus.app/papers/details/f82aa85d22b15a7f8e89c6efbeec17c8/?utm_source=claude_desktop",
                    "authors": "Peng Zhang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Understanding the Potentially Confounding Effect of Test Suite Size in Test Effectiveness Evaluation",
                    "url": "https://consensus.app/papers/details/1b507b9a4f9d58ccb2e5cc3a1476b67b/?utm_source=claude_desktop",
                    "authors": "Zeyu Lu et al.",
                    "year": 2025
                },
                {
                    "n": 51,
                    "title": "Revisiting the Relationship Between Fault Detection, Test Adequacy Criteria, and Test Set Size",
                    "url": "https://consensus.app/papers/details/579d4859d36957b991bf50edc5903cd2/?utm_source=claude_desktop",
                    "authors": "Yiqun Chen et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which number predicts best?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-08",
            "claim": "Mutation score predicts real fault-detection capability better than any code coverage metric, with statement coverage the weakest of the metrics compared",
            "grade": "moderate",
            "boundary": "The outcome variable decides: mutation score wins at predicting real-defect detection, statement coverage wins at predicting mutation kills",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Assessing Effectiveness of Test Suites: What Do We Know and What Should We Do?",
                    "url": "https://consensus.app/papers/details/f82aa85d22b15a7f8e89c6efbeec17c8/?utm_source=claude_desktop",
                    "authors": "Peng Zhang et al.",
                    "year": 2023
                },
                {
                    "n": 11,
                    "title": "Understanding the Potentially Confounding Effect of Test Suite Size in Test Effectiveness Evaluation",
                    "url": "https://consensus.app/papers/details/1b507b9a4f9d58ccb2e5cc3a1476b67b/?utm_source=claude_desktop",
                    "authors": "Zeyu Lu et al.",
                    "year": 2025
                },
                {
                    "n": 51,
                    "title": "Revisiting the Relationship Between Fault Detection, Test Adequacy Criteria, and Test Set Size",
                    "url": "https://consensus.app/papers/details/579d4859d36957b991bf50edc5903cd2/?utm_source=claude_desktop",
                    "authors": "Yiqun Chen et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which one costs most to repair?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-81",
            "claim": "Most refactoring operations seldom break tests, and renames are the exception: renaming an attribute or a class has a markedly higher chance of breaking the suite, while adding a parameter or changing a return type takes the most lines to repair",
            "grade": "moderate",
            "boundary": "615,196 test cases; measured on IDE-supported Java refactorings, so a language without that tooling may differ",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Does Refactoring Break Tests and to What Extent?",
                    "url": "https://consensus.app/papers/details/f341eb6f99695199842e77f4dfdee33c/?utm_source=claude_desktop",
                    "authors": "Yutaro Kashiwa et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which one do you replace with a stand-in?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-33",
            "claim": "Developers mock selectively and by architectural role: dependencies that make testing difficult (infrastructure, external services) are mocked, while classes encapsulating domain concepts are deliberately not",
            "grade": "moderate",
            "boundary": "Java open-source plus one industrial case, Mockito-centric; scope-derived bound, no moderator has been tested",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Mock objects for testing java systems",
                    "url": "https://consensus.app/papers/details/9d5bd6153a6b5f23bafac4b9042f5e03/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2018
                },
                {
                    "n": 41,
                    "title": "To Mock or Not to Mock? An Empirical Study on Mocking Practices",
                    "url": "https://consensus.app/papers/details/8dc0aceea0b755c8ad560a3c7cc02cad/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Which one gets the stand-in?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-33",
            "claim": "Developers mock selectively and by architectural role: dependencies that make testing difficult (infrastructure, external services) are mocked, while classes encapsulating domain concepts are deliberately not",
            "grade": "moderate",
            "boundary": "Java open-source plus one industrial case, Mockito-centric; scope-derived bound, no moderator has been tested",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Mock objects for testing java systems",
                    "url": "https://consensus.app/papers/details/9d5bd6153a6b5f23bafac4b9042f5e03/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2018
                },
                {
                    "n": 41,
                    "title": "To Mock or Not to Mock? An Empirical Study on Mocking Practices",
                    "url": "https://consensus.app/papers/details/8dc0aceea0b755c8ad560a3c7cc02cad/?utm_source=claude_desktop",
                    "authors": "D. Spadini et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Which one moves detection?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-97",
            "claim": "The number of assertions in a test suite correlates strongly with its fault-detection effectiveness, and that factor is what drives the apparent relationship between suite size and effectiveness",
            "grade": "strong",
            "boundary": "6,700 suites composed from 24,000 assertions across five Java projects; assertion count and suite size are correlated with each other, which the analysis separates rather than removes",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Assertions are strongly correlated with test suite effectiveness",
                    "url": "https://consensus.app/papers/details/4c3c2418486c521c9e58ceff90fb735f/?utm_source=claude_desktop",
                    "authors": "Yucheng Zhang et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Which operation should you automate first?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-81",
            "claim": "Most refactoring operations seldom break tests, and renames are the exception: renaming an attribute or a class has a markedly higher chance of breaking the suite, while adding a parameter or changing a return type takes the most lines to repair",
            "grade": "moderate",
            "boundary": "615,196 test cases; measured on IDE-supported Java refactorings, so a language without that tooling may differ",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Does Refactoring Break Tests and to What Extent?",
                    "url": "https://consensus.app/papers/details/f341eb6f99695199842e77f4dfdee33c/?utm_source=claude_desktop",
                    "authors": "Yutaro Kashiwa et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which property should you sort on?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-84",
            "claim": "Among the flakiness factors practitioners name, test case size and test case simplicity are the two with a strong measured effect on the test artefacts",
            "grade": "moderate",
            "boundary": "A multiple-case study in closed-source development; 19 perceived factors were catalogued and only these two held against the artefacts",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Empirical analysis of practitioners' perceptions of test flakiness factors",
                    "url": "https://consensus.app/papers/details/2362516b1b0055b79decb179e711c493/?utm_source=claude_desktop",
                    "authors": "Azeem Ahmad et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which proxy is quickest?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-107",
            "claim": "Finding the covered statements that no oracle observes is a cheap substitute for mutation analysis when locating where a suite falls short: identifying pseudo-tested statements ran in seconds against minutes for dynamic slicing and over an hour for observational slicing, and isolated the code with the lowest mutation scores",
            "grade": "moderate",
            "boundary": "Thirty Java classes from six open-source projects; the three approaches disagree about which statements count as unobserved, so the cheapest is not the most thorough",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Where Tests Fall Short: Empirically Analyzing Oracle Gaps in Covered Code",
                    "url": "https://consensus.app/papers/details/e25514b5ff8f5597ac03a7205f630ce1/?utm_source=claude_desktop",
                    "authors": "Megan Maton et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which rule has measured support?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-84",
            "claim": "Among the flakiness factors practitioners name, test case size and test case simplicity are the two with a strong measured effect on the test artefacts",
            "grade": "moderate",
            "boundary": "A multiple-case study in closed-source development; 19 perceived factors were catalogued and only these two held against the artefacts",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Empirical analysis of practitioners' perceptions of test flakiness factors",
                    "url": "https://consensus.app/papers/details/2362516b1b0055b79decb179e711c493/?utm_source=claude_desktop",
                    "authors": "Azeem Ahmad et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which signal is least reliable?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-59",
            "claim": "Test smell detection is unreliable: heuristic tools misclassify over 70% of instances and machine-learned detectors do not exceed an average F-measure of 51%",
            "grade": "moderate",
            "boundary": "Four to six smell types on hand-annotated Java datasets; the tools may be accurate on smells nobody measured",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Test smells 20 years later: detectability, validity, and reliability",
                    "url": "https://consensus.app/papers/details/d35bc8a91d2258cc99c0adae558f9e65/?utm_source=claude_desktop",
                    "authors": "Annibale Panichella et al.",
                    "year": 2022
                },
                {
                    "n": 101,
                    "title": "Machine learning-based test smell detection",
                    "url": "https://consensus.app/papers/details/a82e0370c2d95e96ba636b99fc3d4239/?utm_source=claude_desktop",
                    "authors": "Valeria Pontillo et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which signal orders them worst?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-27",
            "claim": "Coverage-based prioritisation performs poorly relative to failure-history heuristics under the resource constraints of industrial CI",
            "grade": "moderate",
            "boundary": "Measured under industrial CI time budgets; time constraints themselves change which technique wins",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Empirically evaluating readily available information for regression test optimization in continuous integration",
                    "url": "https://consensus.app/papers/details/faaf70458fee58adb60a92387c18fd02/?utm_source=claude_desktop",
                    "authors": "Daniel Elsner et al.",
                    "year": 2021
                },
                {
                    "n": 91,
                    "title": "The Effects of Time Constraints on Test Case Prioritization: A Series of Controlled Experiments",
                    "url": "https://consensus.app/papers/details/b1b9ecb962a458fb8076262152b8cf38/?utm_source=claude_desktop",
                    "authors": "Hyunsook Do et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "Which slice earns the budget?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-16",
            "claim": "Most flaky tests are flaky from the moment they are added, so running detectors on newly added and directly modified tests catches around 85% of them",
            "grade": "moderate",
            "boundary": "55 Java projects and two detectors; the other 15% turn flaky through unrelated changes and are missed entirely",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "A large-scale longitudinal study of flaky tests",
                    "url": "https://consensus.app/papers/details/5cd5e4a501c3583a982affe1f59210e1/?utm_source=claude_desktop",
                    "authors": "Wing Lam et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which standard has the evidence?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-48",
            "claim": "Flakiness and test smells overlap causally: 54% of flaky tests contained a test smell capable of causing the flakiness, and refactoring the smell removed the flakiness in each of those cases",
            "grade": "moderate",
            "boundary": "Three specific smells across 18 Java systems; 54% is the co-occurrence rate, not a general cure rate",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Does Refactoring of Test Smells Induce Fixing Flaky Tests?",
                    "url": "https://consensus.app/papers/details/0d1e355516bb5f289ac0308d9cd1807e/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2017
                },
                {
                    "n": 102,
                    "title": "On the use of test smells for prediction of flaky tests",
                    "url": "https://consensus.app/papers/details/f6388b6b455d5901907d6480a16ff7cb/?utm_source=claude_desktop",
                    "authors": "Bruno Henrique Pachulski Camara et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which standard has the strongest support?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-97",
            "claim": "The number of assertions in a test suite correlates strongly with its fault-detection effectiveness, and that factor is what drives the apparent relationship between suite size and effectiveness",
            "grade": "strong",
            "boundary": "6,700 suites composed from 24,000 assertions across five Java projects; assertion count and suite size are correlated with each other, which the analysis separates rather than removes",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Assertions are strongly correlated with test suite effectiveness",
                    "url": "https://consensus.app/papers/details/4c3c2418486c521c9e58ceff90fb735f/?utm_source=claude_desktop",
                    "authors": "Yucheng Zhang et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Which strategy corrected the most defects?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-32",
            "claim": "Integration strategy affects defect detection — top-down integration corrected the most defects — while results favoured neither the presence nor the absence of spot unit testing",
            "grade": "moderate",
            "boundary": "Artificial software systems from 1993; no modern replication exists",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "An Empirical Study of Testing and Integration Strategies Using Artificial Software Systems",
                    "url": "https://consensus.app/papers/details/e4be36b130035b67a206d7e9f3a7d02c/?utm_source=claude_desktop",
                    "authors": "Jeffery A. Solheim et al.",
                    "year": 1993
                }
            ]
        }
    ],
    "Which suite finds more faults?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-97",
            "claim": "The number of assertions in a test suite correlates strongly with its fault-detection effectiveness, and that factor is what drives the apparent relationship between suite size and effectiveness",
            "grade": "strong",
            "boundary": "6,700 suites composed from 24,000 assertions across five Java projects; assertion count and suite size are correlated with each other, which the analysis separates rather than removes",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Assertions are strongly correlated with test suite effectiveness",
                    "url": "https://consensus.app/papers/details/4c3c2418486c521c9e58ceff90fb735f/?utm_source=claude_desktop",
                    "authors": "Yucheng Zhang et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Which technique finds them cheaply?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-64",
            "claim": "Combinatorial testing detects real multi-factor faults in industrial systems and beats random testing where failure rates are low",
            "grade": "strong",
            "boundary": "Needs an input-space model of parameters and constraints; when that information is missing, a large random suite performs comparably at lower cost",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "An Empirical Comparison of Combinatorial Testing, Random Testing and Adaptive Random Testing",
                    "url": "https://consensus.app/papers/details/14768a1a408f58a4b9ec797755922cb2/?utm_source=claude_desktop",
                    "authors": "Huayao Wu et al.",
                    "year": 2020
                },
                {
                    "n": 96,
                    "title": "How does combinatorial testing perform in the real world: an empirical study",
                    "url": "https://consensus.app/papers/details/405db445212f5316a5b814ec171e6b1c/?utm_source=claude_desktop",
                    "authors": "Linghuan Hu et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which tests should the detector run on?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-16",
            "claim": "Most flaky tests are flaky from the moment they are added, so running detectors on newly added and directly modified tests catches around 85% of them",
            "grade": "moderate",
            "boundary": "55 Java projects and two detectors; the other 15% turn flaky through unrelated changes and are missed entirely",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "A large-scale longitudinal study of flaky tests",
                    "url": "https://consensus.app/papers/details/5cd5e4a501c3583a982affe1f59210e1/?utm_source=claude_desktop",
                    "authors": "Wing Lam et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which theory did measurement support?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-84",
            "claim": "Among the flakiness factors practitioners name, test case size and test case simplicity are the two with a strong measured effect on the test artefacts",
            "grade": "moderate",
            "boundary": "A multiple-case study in closed-source development; 19 perceived factors were catalogued and only these two held against the artefacts",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Empirical analysis of practitioners' perceptions of test flakiness factors",
                    "url": "https://consensus.app/papers/details/2362516b1b0055b79decb179e711c493/?utm_source=claude_desktop",
                    "authors": "Azeem Ahmad et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which tool should you pick?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-112",
            "claim": "Automated test generation tools differ sharply from one another on coverage, mutation score, suite size, readability and real fault detection, so choosing one is a trade-off rather than picking the best",
            "grade": "moderate",
            "boundary": "Six Java tools on a common workflow; readability and usability were assessed by the experimenters, which is the softest part of the comparison",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "An Empirical Study on Automated Test Generation Tools for Java: Effectiveness and Challenges",
                    "url": "https://consensus.app/papers/details/9ceaaa9709a95b0ebc6430901dd18ae4/?utm_source=claude_desktop",
                    "authors": "X. Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which two survived?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-84",
            "claim": "Among the flakiness factors practitioners name, test case size and test case simplicity are the two with a strong measured effect on the test artefacts",
            "grade": "moderate",
            "boundary": "A multiple-case study in closed-source development; 19 perceived factors were catalogued and only these two held against the artefacts",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Empirical analysis of practitioners' perceptions of test flakiness factors",
                    "url": "https://consensus.app/papers/details/2362516b1b0055b79decb179e711c493/?utm_source=claude_desktop",
                    "authors": "Azeem Ahmad et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which view does experience track?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-80",
            "claim": "Tests reach past the public API more often than the advice admits: about 28% of Java projects contain tests that call non-public methods directly, and developers are split on whether that is acceptable, with those favouring public-API-only testing tending to be the more experienced",
            "grade": "moderate",
            "boundary": "4,801 open-source Java projects, plus a survey of 73 developers and 60 StackOverflow posts; the experience split is self-reported",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Private-Keep Out? Understanding How Developers Account for Code Visibility in Unit Testing",
                    "url": "https://consensus.app/papers/details/bf63e3c8bab652bbaa1450722a737954/?utm_source=claude_desktop",
                    "authors": "Muhammad Firhard Roslan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Who do the results describe?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-55",
            "claim": "Results from subjects inexperienced in TDD do not generalise to practitioners of it: experts conform to the cycle more closely, run shorter cycles and write higher-coverage tests",
            "grade": "moderate",
            "boundary": "Quasi-experiments with small expert samples; experience is measured as exposure, not as demonstrated skill",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "The effect of experience on the test-driven development process",
                    "url": "https://consensus.app/papers/details/2e6f6491c37651f8b2c33364fddc859d/?utm_source=claude_desktop",
                    "authors": "Matthias M. Müller et al.",
                    "year": 2007
                },
                {
                    "n": 111,
                    "title": "Effects of Developer Experience on Learning and Applying Unit Test-Driven Development",
                    "url": "https://consensus.app/papers/details/04f378fe355b59abadf18c3012565585/?utm_source=claude_desktop",
                    "authors": "R. Latorre",
                    "year": 2014
                },
                {
                    "n": 114,
                    "title": "On the effectiveness of unit tests in test-driven development",
                    "url": "https://consensus.app/papers/details/9db4aa3f40115d2baa27e3f2cc428e14/?utm_source=claude_desktop",
                    "authors": "Ayse Tosun Misirli et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Who should not judge it alone?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-119",
            "claim": "What makes test code comprehensible is not what makes production code comprehensible: prior knowledge of the project reduces reading time, experience with the language shifts how long is spent in the arrange section against the assert section, and experience with automated tests predicts the ability to extend a suite",
            "grade": "moderate",
            "boundary": "44 developers on Java test suites; the outcome measures are reading time, stating the purpose, and producing further test cases",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "Comprehending Test Code: An Empirical Study",
                    "url": "https://consensus.app/papers/details/0788658d1a6959e0bf374eb87e5958fc/?utm_source=claude_desktop",
                    "authors": "C. S. Yu et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Whose reading time tells you least?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-119",
            "claim": "What makes test code comprehensible is not what makes production code comprehensible: prior knowledge of the project reduces reading time, experience with the language shifts how long is spent in the arrange section against the assert section, and experience with automated tests predicts the ability to extend a suite",
            "grade": "moderate",
            "boundary": "44 developers on Java test suites; the outcome measures are reading time, stating the purpose, and producing further test cases",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "Comprehending Test Code: An Empirical Study",
                    "url": "https://consensus.app/papers/details/0788658d1a6959e0bf374eb87e5958fc/?utm_source=claude_desktop",
                    "authors": "C. S. Yu et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Why do teams rerun instead?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-47",
            "claim": "Automatically rerunning a failed test costs orders of magnitude less than manually investigating that failure, so retrying can be the economically rational first response even though it fixes nothing",
            "grade": "moderate",
            "boundary": "One project's cost figures; the ratio inverts where reruns are slow or a masked failure is expensive, and reliable rerun-based detection needs far more runs than one",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Cost of Flaky Tests in Continuous Integration: An Industrial Case Study",
                    "url": "https://consensus.app/papers/details/fc119ede8db05a25b2ae82bd40872f70/?utm_source=claude_desktop",
                    "authors": "Fabian Leinen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why do the edges earn that priority?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-67",
            "claim": "Boundary inputs find faults at a far higher rate per test case than either equivalence partitioning or random testing: random testing needed roughly 8 cases to match equivalence partitioning and roughly 50,000 to match boundary value analysis",
            "grade": "moderate",
            "boundary": "One 20 kLOC avionics system in Ada, measured exhaustively over each module's input space — tractable only for small numeric domains",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "An empirical analysis of equivalence partitioning, boundary value analysis and random testing",
                    "url": "https://consensus.app/papers/details/c4b556d6429e5dd7bb1cfe43919263fe/?utm_source=claude_desktop",
                    "authors": "S. Reid",
                    "year": 1997
                }
            ]
        }
    ],
    "Why does rerunning suit them badly?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-56",
            "claim": "Rerunning is an expensive way to establish flakiness: reaching 95% confidence that a passing test is not flaky required an average of 170 reruns",
            "grade": "moderate",
            "boundary": "Python projects; an average across tests whose individual flip rates vary by orders of magnitude",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "An Empirical Study of Flaky Tests in Python",
                    "url": "https://consensus.app/papers/details/3e620a144d0051cc9d6c8a638ed0db3f/?utm_source=claude_desktop",
                    "authors": "Martin Gruber et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Why does that technique transfer badly?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-38",
            "claim": "End-to-end regression test selection does not transfer to microservice systems, because the per-test execution traces those techniques depend on are confined to a single process",
            "grade": "moderate",
            "boundary": "One study of one technique family; it bounds trace-based selection, not selection for microservices in general",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Challenges in Regression Test Selection for End-to-End Testing of Microservice-based Software Systems",
                    "url": "https://consensus.app/papers/details/72fdf147ee6e587ca91db90cb6036dc9/?utm_source=claude_desktop",
                    "authors": "Daniel Elsner et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Why would that be?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-117",
            "claim": "Reducing a suite degrades fault localisation as well as fault detection, and by how much depends on which reduction strategy was used",
            "grade": "moderate",
            "boundary": "Ten reduction strategies against four localisation techniques on eight subject programs; localisation effectiveness is measured as ranked position, not as developer time",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "An empirical study of the effects of test-suite reduction on fault localization",
                    "url": "https://consensus.app/papers/details/eb50e5172dee5c8eaee84d7518ec459d/?utm_source=claude_desktop",
                    "authors": "Yanbing Yu et al.",
                    "year": 2008
                }
            ]
        }
    ],
};
