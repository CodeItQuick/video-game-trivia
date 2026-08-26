// GENERATED FILE - DO NOT EDIT.
// Produced by scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Areas included: software_testing

export type EvidenceGrade =
    | 'strong'
    | 'moderate'
    | 'contested'
    | 'folklore'
    | 'unsupported'
    | 'retired';

/** 'key' backs the correct answer; 'distractor' names folklore a wrong answer encodes. */
export type CitationRole = 'key' | 'distractor';

export type CitationSource = {
    n: number;
    title: string;
    url: string;
    authors: string;
    year: number | null;
};

export type PracticeCitation = {
    area: string;
    claimId: string;
    claim: string;
    grade: EvidenceGrade;
    role: CitationRole;
    /** Empty for folklore claims, which cite no papers by design. */
    sources: CitationSource[];
};

/**
 * Keyed by the exact question stem. TieredQuestioner receives bare question
 * arrays with no file identity, so the stem is what both sides can agree on.
 * The generator fails if a ledger reference no longer resolves, which is what
 * keeps this honest when a stem is reworded.
 */
export const citationsByStem: Readonly<Record<string, PracticeCitation[]>> = {
    "A mock is a scripted stand-in object. A colleague mocks every collaborator of the class under test, down to the value objects and domain entities. Six months on, what does that suite most likely look like?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-34",
            "claim": "Mocking increases coupling between test and production code; mocks introduced with a test persist for its whole lifetime and force test changes whenever production code changes",
            "grade": "moderate",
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
    "A teammate points a test-generation tool at your service and opens a change that takes line coverage from 48% to 91%. What should you expect it to have changed?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-50",
            "claim": "Automated unit test generation raises code coverage dramatically — up to a threefold increase — without increasing the number of bugs testers actually find",
            "grade": "moderate",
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
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-41",
            "claim": "Reaching a coverage threshold of around 80% is a meaningful quality gate",
            "grade": "folklore",
            "role": "distractor",
            "sources": []
        }
    ],
    "A teammate says your suite should be mostly unit tests, because that is the shape the test pyramid prescribes. What do real project suites look like?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-42",
            "claim": "Real project test suites do not follow the proportions the test pyramid prescribes, and the practitioner literature calls for models better correlated with what industrial projects actually build",
            "grade": "moderate",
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
            "role": "distractor",
            "sources": []
        }
    ],
    "A teammate's test has fifteen lines of setup tangled with the actual check, and it's not obvious what's being verified. What is the Arrange-Act-Assert (AAA) pattern meant to fix here?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-21",
            "claim": "Test smells are highly prevalent — around 86% of JUnit test classes carry at least one — and their presence substantially degrades comprehension of both test and production code",
            "grade": "strong",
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
    "A test calls an async function. Its assertion sits inside the .then() callback that runs once the work finishes. The logs show that assertion failing, yet the test reports green. What is going on?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-15",
            "claim": "The dominant causes of flakiness differ by language: order dependency dominates in Python while concurrency and async wait dominate in Java and JavaScript",
            "grade": "strong",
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
    "A test fails about one run in twenty, with no code changes and no pattern you can find. Where should you look first?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-14",
            "claim": "Test flakiness is pervasive across ecosystems and is dominated by a small number of root causes — async wait and concurrency, test order dependency, and test infrastructure",
            "grade": "strong",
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
            "role": "distractor",
            "sources": []
        }
    ],
    "Feature flags are switches that turn code paths on or off without a deploy. A bug only reproduces when flag A is on and flag B is off, a combination nobody had tested. What does that reveal about testing under flags?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-64",
            "claim": "Combinatorial testing detects real multi-factor faults in industrial systems and beats random testing where failure rates are low",
            "grade": "strong",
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
    "Three teams consume your API. Each uses different parts of it in different ways. You take a consumer-driven contract approach, so you do not write the contract tests yourself. What does each consumer team do instead?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-37",
            "claim": "Consumer-driven contract testing establishes syntactic compatibility between independently deployed services and complements rather than replaces the other test levels",
            "grade": "moderate",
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
    "Two tests in your suite share a seeded \"test_user\" row. Whichever test runs second keeps failing because the first one already modified that row. What's the actual problem?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-14",
            "claim": "Test flakiness is pervasive across ecosystems and is dominated by a small number of root causes — async wait and concurrency, test order dependency, and test infrastructure",
            "grade": "strong",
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
    "You have 5,000 tests. Leadership wants to know which of them earn their keep. Nobody can answer without digging through build logs by hand. What is missing?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-26",
            "claim": "History-based prioritisation using failure history alone is effective in CI and frequently matches or beats complex machine-learned models",
            "grade": "moderate",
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
    "You have thousands of tests. Dozens of them fail at random on any given day. Your budget covers a proper fix for ten this quarter. How do you pick the ten?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-20",
            "claim": "Flaky failures cluster rather than occurring independently — roughly 75% of flaky tests belong to a group sharing a root cause — so fixing causes is cheaper than fixing tests individually",
            "grade": "moderate",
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
            "role": "distractor",
            "sources": []
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-66",
            "claim": "A test that has failed intermittently is untrustworthy and should be deleted or permanently quarantined",
            "grade": "folklore",
            "role": "distractor",
            "sources": []
        }
    ],
    "You spend your first few test cases on 0, -1 and the maximum allowed value. You skip the typical mid-range numbers. Why?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-67",
            "claim": "Boundary inputs find faults at a far higher rate per test case than either equivalence partitioning or random testing: random testing needed roughly 8 cases to match equivalence partitioning and roughly 50,000 to match boundary value analysis",
            "grade": "moderate",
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
    "You split your suite across eight workers. Each worker is a separate machine running part of the suite at the same time. Three previously reliable tests now fail intermittently. All three write to the same hardcoded temp file path. What is the fix?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-14",
            "claim": "Test flakiness is pervasive across ecosystems and is dominated by a small number of root causes — async wait and concurrency, test order dependency, and test infrastructure",
            "grade": "strong",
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
    "You've copy-pasted the same test six times, changing only the input and expected output each time. What's the fix?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-21",
            "claim": "Test smells are highly prevalent — around 86% of JUnit test classes carry at least one — and their presence substantially degrades comprehension of both test and production code",
            "grade": "strong",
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
    "Your manager says \"we're at 95% coverage, so we're basically bug-free.\" What's the flaw in that statement?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-40",
            "claim": "Coverage counts lines executed, not lines checked: even in mature suites a mean of 34 percentage points of covered code is observed by no test oracle, and that gap correlates strongly and negatively with fault detection",
            "grade": "moderate",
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
            "role": "distractor",
            "sources": []
        }
    ],
    "Your org has 40 services owned by different teams, and a critical user flow spans six of them. No single team owns the whole flow. What does verifying it end to end actually require?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-37",
            "claim": "Consumer-driven contract testing establishes syntactic compatibility between independently deployed services and complements rather than replaces the other test levels",
            "grade": "moderate",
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
            "role": "distractor",
            "sources": []
        }
    ],
    "Your pipeline is the automated build and test run on every change. It fails often enough that people have stopped reading it. You have not yet spent a penny on fixing tests. What do you need to know first?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-46",
            "claim": "A large share of CI test failures are not defects in the system under test: 18% of test suite executions fail, 13% of those failures are flaky, and 26% of the non-flaky failures come from broken or obsolete tests",
            "grade": "moderate",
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
            "role": "distractor",
            "sources": []
        }
    ],
    "Your suite has 400 slow, brittle browser tests and 15 unit tests. Every release needs an hour of manual re-runs before anything goes green. What's the strongest case for changing it?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-17",
            "claim": "Flaky tests erode developer trust in the test suite, and developers who encounter them more often become more likely to ignore genuine test failures",
            "grade": "strong",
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
        },
        {
            "area": "software_testing",
            "claimId": "software_testing-44",
            "claim": "A suite should be mostly unit tests because that is the shape the test pyramid prescribes",
            "grade": "folklore",
            "role": "distractor",
            "sources": []
        }
    ],
    "Your suite has 95% line coverage. That means 95% of lines run at least once. Yet a bug slipped through: a test ran the buggy line but never checked its result. What technique would have caught this gap?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-08",
            "claim": "Mutation score predicts real fault-detection capability better than any code coverage metric, with statement coverage the weakest of the metrics compared",
            "grade": "moderate",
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
            "role": "distractor",
            "sources": []
        }
    ],
    "Your team owns a service that three other teams depend on. You want to catch breaking API changes before they reach staging, without spinning up all three consumer applications every time. What should you reach for?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-37",
            "claim": "Consumer-driven contract testing establishes syntactic compatibility between independently deployed services and complements rather than replaces the other test levels",
            "grade": "moderate",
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
    "Your test passes when you run it alone. In the suite it runs right after test_create_user, and there it fails. What does that tell you?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-14",
            "claim": "Test flakiness is pervasive across ecosystems and is dominated by a small number of root causes — async wait and concurrency, test order dependency, and test infrastructure",
            "grade": "strong",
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
    "Your test suite now takes 45 minutes and keeps growing, but most changes only touch a handful of files. What combination of techniques would meaningfully speed up feedback without cutting coverage?": [
        {
            "area": "software_testing",
            "claimId": "software_testing-29",
            "claim": "Parallelising test execution and prioritising tests are orthogonal optimisations that combine, with cost-aware prioritisation outperforming other techniques under parallel execution",
            "grade": "moderate",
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
};
