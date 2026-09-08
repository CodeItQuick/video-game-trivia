// GENERATED FILE - DO NOT EDIT.
// Produced by scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Areas included: software_testing, security, system_design, agile, devops, code_quality, frontend, dsa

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
    /** What the grade is bounded by, from the ledger. Empty when it records none. */
    boundary: string;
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
    "Against which setting?": [
        {
            "area": "system_design",
            "claimId": "system_design-14",
            "claim": "Strong consistency in a replicated store costs roughly 10 to 25 percent of throughput compared with eventual consistency in single-region deployments",
            "grade": "moderate",
            "boundary": "Single-region deployments of three-replica NoSQL clusters. A centralised Cassandra cluster costs up to 22 percent [33]. The figure is per product and per workload [50]",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Performance Evaluation of NoSQL Databases: A Case Study",
                    "url": "https://consensus.app/papers/details/914ebf6e7d0a52db9b936fe94c43ef92/?utm_source=claude_desktop",
                    "authors": "John Klein et al.",
                    "year": 2015
                },
                {
                    "n": 32,
                    "title": "Interplaying Cassandra NoSQL Consistency and Performance: A Benchmarking Approach",
                    "url": "https://consensus.app/papers/details/efbb073bfbab58ae8f88180e007b6606/?utm_source=claude_desktop",
                    "authors": "A. Gorbenko et al.",
                    "year": 2020
                },
                {
                    "n": 50,
                    "title": "Dissecting the Performance of Strongly-Consistent Replication Protocols",
                    "url": "https://consensus.app/papers/details/9715bd933d395f4681b4bba8029e8a35/?utm_source=claude_desktop",
                    "authors": "Ailidani Ailijiang et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How certain is the mirroring?": [
        {
            "area": "agile",
            "claimId": "agile-45",
            "claim": "The mirroring of organisational structure onto system architecture applies to physical systems but does not necessarily apply to software systems; a task-level rather than team-level view is what realises the alignment",
            "grade": "moderate",
            "boundary": "The task-level reframing is proposed rather than tested at scale; [47] is the closest measurement and it does find an organisation-architecture association in agile teams",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Conway's Law Revisited: The Evidence for a Task-Based Perspective",
                    "url": "https://consensus.app/papers/details/5e50db105dda5d06884bb5632264ee61/?utm_source=claude_desktop",
                    "authors": "Irwin Kwan et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "How common is that disagreement?": [
        {
            "area": "frontend",
            "claimId": "frontend-04",
            "claim": "WCAG conformance is hard to apply consistently even for trained evaluators: 65% of success criteria fail to reach 80% inter-rater agreement, and 86% are judged not correctly addressed by automatic tools",
            "grade": "moderate",
            "boundary": "One study, computer science students as evaluators, MOOC content",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "The use of WCAG and automatic tools by computer science students: a case study evaluating MOOC accessibility",
                    "url": "https://consensus.app/papers/details/f0cce08484115e45b70dc248cf1cbc47/?utm_source=claude_desktop",
                    "authors": "Francisco Iniesto et al.",
                    "year": 2024
                }
            ]
        }
    ],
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
    "How common is that?": [
        {
            "area": "system_design",
            "claimId": "system_design-27",
            "claim": "Architectural technical debt accumulates constantly and unavoidably, and refactoring is typically triggered reactively by a delivery crisis rather than planned",
            "grade": "moderate",
            "boundary": "Industrial multiple-case study. \"Unavoidable\" is observed rather than proven",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Investigating Architectural Technical Debt accumulation and refactoring over time: A multiple-case study",
                    "url": "https://consensus.app/papers/details/6d95b4440b2556dd9999c009fb0bb636/?utm_source=claude_desktop",
                    "authors": "A. Martini et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "How did behaviour change compare?": [
        {
            "area": "security",
            "claimId": "security-19",
            "claim": "Security awareness training produces a much weaker effect on actual behaviour than on knowledge, and the behavioural effect is not statistically distinguishable from zero in meta-analysis",
            "grade": "strong",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Assessing the effect of cybersecurity training on End-users: A Meta-analysis",
                    "url": "https://consensus.app/papers/details/82ab1ab494dc540ab449354762cf60b1/?utm_source=claude_desktop",
                    "authors": "Julia Prümmer et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-51",
            "claim": "Security awareness training changes what employees actually do, not only what they know",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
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
    "How did measured reuse respond?": [
        {
            "area": "security",
            "claimId": "security-31",
            "claim": "Password reuse, especially partial reuse, is more prevalent than earlier self-report studies suggested, and password manager use shows no measured effect on reuse or strength",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Let's Go in for a Closer Look: Observing Passwords in Their Natural Habitat",
                    "url": "https://consensus.app/papers/details/a70f8c73c2c851529472c75950d8d7f8/?utm_source=claude_desktop",
                    "authors": "Sarah Pearman et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How did performance differ?": [
        {
            "area": "system_design",
            "claimId": "system_design-74",
            "claim": "Three scaling policies of different styles all improved performance with no significant difference between them; the trade-offs appeared in cost, efficiency and complexity instead",
            "grade": "moderate",
            "boundary": "One representative case study evaluated by simulation, not by deployment",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Architecture-based Evaluation of Scaling Policies for Cloud Applications",
                    "url": "https://consensus.app/papers/details/c5fd0bab36355d76b4c76551d6ad0f7d/?utm_source=claude_desktop",
                    "authors": "Floriment Klinaku et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-73",
            "claim": "The style of a scaling policy, centralised against decentralised, is what decides the performance it delivers",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did the two answers compare?": [
        {
            "area": "security",
            "claimId": "security-02",
            "claim": "The perceived security impact of security engineering practices is lower than their rate of use would imply, indicating a selection bias in which practices developers know about",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Security in agile software development: A practitioner survey",
                    "url": "https://consensus.app/papers/details/f094bb1a0f7b509d9199471050120c0c/?utm_source=claude_desktop",
                    "authors": "Kalle Rindell et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How do defect rates compare?": [
        {
            "area": "system_design",
            "claimId": "system_design-57",
            "claim": "Defect rates differ sharply between patterns in industrial code, ranging from 63 to 154 percent of the average rate",
            "grade": "moderate",
            "boundary": "One 500,000-line commercial C++ product over three years. The ranking is per pattern, not per project",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "Defect frequency and design patterns: an empirical study of industrial code",
                    "url": "https://consensus.app/papers/details/847c3d6128b9562b80d72bb4c680f7d8/?utm_source=claude_desktop",
                    "authors": "Marek Vokác",
                    "year": 2004
                }
            ]
        }
    ],
    "How do mature teams actually split?": [
        {
            "area": "system_design",
            "claimId": "system_design-41",
            "claim": "Mature microservice teams deliberately deviate from standard decomposition advice, splitting services by resource consumption and intended deployment infrastructure rather than by business capability",
            "grade": "moderate",
            "boundary": "Mature teams. Not advice for a first migration",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "Promises and challenges of microservices: an exploratory study",
                    "url": "https://consensus.app/papers/details/35749381f0835197bff71d256a6335cb/?utm_source=claude_desktop",
                    "authors": "Yingying Wang et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-50",
            "claim": "Splitting a monolith along business capabilities is what successful teams do",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How do naming flaws relate to warnings?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-24",
            "claim": "Identifier naming flaws are statistically associated with static-analysis-detected code quality issues at both class and method granularity",
            "grade": "moderate",
            "boundary": "Association only, and both sides are tool-measured",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Relating Identifier Naming Flaws and Code Quality: An Empirical Study",
                    "url": "https://consensus.app/papers/details/d97e9c5c7179566cba1e8b89a1d68a50/?utm_source=claude_desktop",
                    "authors": "Simon Butler et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "How do the benefits compare?": [
        {
            "area": "system_design",
            "claimId": "system_design-22",
            "claim": "The maintenance benefit available from refactoring depends on the shape of the existing architecture, and differs sharply between hierarchical and core-periphery designs",
            "grade": "moderate",
            "boundary": "Hierarchical against core-periphery designs. The benefit is not architecture-independent",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Technical debt and system architecture: The impact of coupling on defect-related activity",
                    "url": "https://consensus.app/papers/details/3d768c420a615e4d839da568d32dc8a8/?utm_source=claude_desktop",
                    "authors": "Alan MacCormack et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How do their change patterns differ?": [
        {
            "area": "system_design",
            "claimId": "system_design-34",
            "claim": "Files carrying architectural smells co-change more frequently than clean files, and the effect strengthens as the files grow larger",
            "grade": "moderate",
            "boundary": "Files carrying smells. The effect strengthens with size, so size is a confound",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "An empirical study on architectural smells through a pipeline for continuous technical debt assessment",
                    "url": "https://consensus.app/papers/details/5663cc896b355152b2268ca58f503e08/?utm_source=claude_desktop",
                    "authors": "Matteo Bochicchio et al.",
                    "year": 2025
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
    "How does architectural debt compare?": [
        {
            "area": "system_design",
            "claimId": "system_design-28",
            "claim": "Architectural debt is much harder to detect and far more expensive to remediate than code-level debt, because it propagates through architectural dependencies",
            "grade": "strong",
            "boundary": "Against code-level debt. Detection and remediation cost, not remediation success",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Building and evaluating a theory of architectural technical debt in software-intensive systems",
                    "url": "https://consensus.app/papers/details/098157b338fc5530acd4925e63e979a7/?utm_source=claude_desktop",
                    "authors": "Roberto Verdecchia et al.",
                    "year": 2021
                },
                {
                    "n": 29,
                    "title": "Tracing the Lifecycle of Architecture Technical Debt in Software Systems: A Dependency Approach",
                    "url": "https://consensus.app/papers/details/3d3be3cd3504559abce6379266372ff1/?utm_source=claude_desktop",
                    "authors": "E. Sutoyo et al.",
                    "year": 2025
                },
                {
                    "n": 24,
                    "title": "Managing architectural technical debt: A unified model and systematic literature review",
                    "url": "https://consensus.app/papers/details/10f26fc6e8cb5cf79d4fec412549dc09/?utm_source=claude_desktop",
                    "authors": "Terese Besker et al.",
                    "year": 2017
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
    "How does sentiment compare to metrics?": [
        {
            "area": "system_design",
            "claimId": "system_design-24",
            "claim": "Developer sentiment about being hindered by complexity aligns with measured architectural complexity, so the intuition is real but need not be relied on alone",
            "grade": "moderate",
            "boundary": "Alignment in aggregate, not per developer",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Understanding Architectural Complexity, Maintenance Burden, and Developer Sentiment: A Large-Scale Study",
                    "url": "https://consensus.app/papers/details/7febbc4a6589571eb48e01f097efb5d5/?utm_source=claude_desktop",
                    "authors": "Yuanfang Cai et al.",
                    "year": 2025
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
    "How far apart are they?": [
        {
            "area": "system_design",
            "claimId": "system_design-71",
            "claim": "Serverless autoscaling spends the equivalent of 10 to 40 percent of request-handling CPU cycles on instance churn, and allocates 2 to 10 times more memory than is actively used",
            "grade": "moderate",
            "boundary": "Replayed real workloads on a system approximating AWS Lambda and Google Cloud Run",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "The High Cost of Keeping Warm: Characterizing Overhead in Serverless Autoscaling Policies",
                    "url": "https://consensus.app/papers/details/9194e19300b8502a91780fecaf690f29/?utm_source=claude_desktop",
                    "authors": "Leonid Kondrashov et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How far apart was throughput?": [
        {
            "area": "system_design",
            "claimId": "system_design-19",
            "claim": "Which database product is chosen changes throughput by an order of magnitude for the same workload, and the highest-throughput product is not the lowest-latency one",
            "grade": "moderate",
            "boundary": "The same workload on the same hardware. The ranking is workload-specific and protocol-specific [50]",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Performance Evaluation of NoSQL Databases: A Case Study",
                    "url": "https://consensus.app/papers/details/914ebf6e7d0a52db9b936fe94c43ef92/?utm_source=claude_desktop",
                    "authors": "John Klein et al.",
                    "year": 2015
                },
                {
                    "n": 50,
                    "title": "Dissecting the Performance of Strongly-Consistent Replication Protocols",
                    "url": "https://consensus.app/papers/details/9715bd933d395f4681b4bba8029e8a35/?utm_source=claude_desktop",
                    "authors": "Ailidani Ailijiang et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How far can throughput fall?": [
        {
            "area": "system_design",
            "claimId": "system_design-15",
            "claim": "Strong consistency costs far more than that under specific workloads, with reported throughput reductions up to 95 percent and execution times over 20 times slower",
            "grade": "moderate",
            "boundary": "Specific products and workloads: Cassandra reads and Redis writes. Not a general price",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Benchmarking Consistency Levels of Cloud-Distributed NoSQL Databases Using YCSB",
                    "url": "https://consensus.app/papers/details/206599943aa6535ca1f3c8f60e802cca/?utm_source=claude_desktop",
                    "authors": "Saulo Ferreira et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How is that possible?": [
        {
            "area": "frontend",
            "claimId": "frontend-08",
            "claim": "Simple completion metrics such as onLoad are knowingly inaccurate proxies for perceived experience, while metrics better correlated with it are computationally expensive and largely confined to the lab",
            "grade": "strong",
            "boundary": "Two independent lines of evidence, one analytic and one a large crowdsourced perception study in which onLoad and time-to-first-byte matched majority human perception less than 60% of the time",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Measuring the Quality of Experience of Web users",
                    "url": "https://consensus.app/papers/details/e1c4363280af591b8d03082fc2620a9d/?utm_source=claude_desktop",
                    "authors": "E. Bocchi et al.",
                    "year": 2016
                },
                {
                    "n": 42,
                    "title": "Perceived Performance of Top Retail Webpages In the Wild: Insights from Large-scale Crowdsourcing of Above-the-Fold QoE",
                    "url": "https://consensus.app/papers/details/90586de618845bc287c458ab02b889b2/?utm_source=claude_desktop",
                    "authors": "Qingzhu Gao et al.",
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
    "How large was the gap?": [
        {
            "area": "system_design",
            "claimId": "system_design-19",
            "claim": "Which database product is chosen changes throughput by an order of magnitude for the same workload, and the highest-throughput product is not the lowest-latency one",
            "grade": "moderate",
            "boundary": "The same workload on the same hardware. The ranking is workload-specific and protocol-specific [50]",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Performance Evaluation of NoSQL Databases: A Case Study",
                    "url": "https://consensus.app/papers/details/914ebf6e7d0a52db9b936fe94c43ef92/?utm_source=claude_desktop",
                    "authors": "John Klein et al.",
                    "year": 2015
                },
                {
                    "n": 50,
                    "title": "Dissecting the Performance of Strongly-Consistent Replication Protocols",
                    "url": "https://consensus.app/papers/details/9715bd933d395f4681b4bba8029e8a35/?utm_source=claude_desktop",
                    "authors": "Ailidani Ailijiang et al.",
                    "year": 2019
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
    "How long does one alarm take?": [
        {
            "area": "security",
            "claimId": "security-37",
            "claim": "False positives dominate static analysis output in industrial settings and impose a measurable per-alarm manual inspection cost",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Reducing False Positives in Static Bug Detection with LLMs: An Empirical Study in Industry",
                    "url": "https://consensus.app/papers/details/55adca2d59fc54fa81e92099ec30fcea/?utm_source=claude_desktop",
                    "authors": "Xueying Du et al.",
                    "year": 2026
                },
                {
                    "n": 37,
                    "title": "Mitigating False Positive Static Analysis Warnings: Progress, Challenges, and Opportunities",
                    "url": "https://consensus.app/papers/details/1255de1af4575f33a42c1789e476740a/?utm_source=claude_desktop",
                    "authors": "Zhaoqiang Guo et al.",
                    "year": 2023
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
    "How many companies still required it?": [
        {
            "area": "security",
            "claimId": "security-33",
            "claim": "Password expiry remained in use in roughly half of surveyed companies three years after the national guidance recommending it was withdrawn",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Evolution of Password Expiry in Companies: Measuring the Adoption of Recommendations by the German Federal Office for Information Security",
                    "url": "https://consensus.app/papers/details/dd45e9034fd752ed92a3e2dd9e392a34/?utm_source=claude_desktop",
                    "authors": "Eva Gerlitz et al.",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-49",
            "claim": "Requiring users to change their passwords periodically improves account security",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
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
    "How many formal experiments existed?": [
        {
            "area": "system_design",
            "claimId": "system_design-56",
            "claim": "A systematic mapping of the 23 catalogued patterns found no firm support for any of the claims made for patterns in general, with only qualitative support for their use as a maintenance framework",
            "grade": "strong",
            "boundary": "The literature up to 2009, and only eleven formal experiments existed to review",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "What Do We Know about the Effectiveness of Software Design Patterns?",
                    "url": "https://consensus.app/papers/details/b4685f3a31ed5b4ba6db7aa6dd08c56a/?utm_source=claude_desktop",
                    "authors": "Cheng Zhang et al.",
                    "year": 2012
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
    "How many real vulnerabilities do scanners miss?": [
        {
            "area": "security",
            "claimId": "security-34",
            "claim": "Static application security testing tools perform well on synthetic benchmarks but miss the large majority of vulnerabilities in real-world code",
            "grade": "strong",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "An empirical study on the effectiveness of static C code analyzers for vulnerability detection",
                    "url": "https://consensus.app/papers/details/d949a357f8f35adfb99fdd50dcdf98b0/?utm_source=claude_desktop",
                    "authors": "Stephan Lipp et al.",
                    "year": 2022
                },
                {
                    "n": 31,
                    "title": "Comparison and Evaluation on Static Application Security Testing (SAST) Tools for Java",
                    "url": "https://consensus.app/papers/details/ee7e48980c0853f4beaf9666d93b4fef/?utm_source=claude_desktop",
                    "authors": "Kaixuan Li et al.",
                    "year": 2023
                },
                {
                    "n": 32,
                    "title": "On the capability of static code analysis to detect security vulnerabilities",
                    "url": "https://consensus.app/papers/details/5721a25571e4500b80e91afe6304b9d0/?utm_source=claude_desktop",
                    "authors": "K. Goseva-Popstojanova et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-52",
            "claim": "A clean static analysis run means the code has no security vulnerabilities",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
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
    "How much do teams vary?": [
        {
            "area": "system_design",
            "claimId": "system_design-39",
            "claim": "Microservice systems built in industry vary widely in the practices they adopt and the benefits they achieve, differing markedly from what the literature advocates",
            "grade": "moderate",
            "boundary": "Industry systems surveyed. The variation is itself the finding",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "No Free Lunch: Microservice Practices Reconsidered in Industry",
                    "url": "https://consensus.app/papers/details/55b81d1c96785c67a97b2a6e2cf6465c/?utm_source=claude_desktop",
                    "authors": "Qilin Xiang et al.",
                    "year": 2021
                },
                {
                    "n": 42,
                    "title": "Revisiting the practices and pains of microservice architecture in reality: An industrial inquiry",
                    "url": "https://consensus.app/papers/details/fe44ac4c69fd532997652fe5459772f4/?utm_source=claude_desktop",
                    "authors": "Xiaoxia Zhou et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How much does being watched cost?": [
        {
            "area": "dsa",
            "claimId": "dsa-14",
            "claim": "Being watched by an interviewer more than halves technical interview performance: a randomised controlled trial comparing public and private whiteboard settings found performance reduced by more than half, with significantly higher stress and cognitive load",
            "grade": "moderate",
            "boundary": "Randomised controlled trial, but 48 computer science students rather than practising engineers, on interview-style tasks. The direction is hard to dismiss; the magnitude should not be quoted as though it were measured on professionals",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Does stress impact technical interview performance?",
                    "url": "https://consensus.app/papers/details/e5d99377a82c56179aecb37892c5fb58/?utm_source=claude_desktop",
                    "authors": "Mahnaz Behroozi et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How much faster are full words read?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-23",
            "claim": "Full-word identifier names are comprehended faster and more accurately than single letters or abbreviations, with the gap largest on tasks requiring semantic understanding",
            "grade": "strong",
            "boundary": "Replicated across four controlled experiments including 72 professional developers",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Shorter identifier names take longer to comprehend",
                    "url": "https://consensus.app/papers/details/416dc7be214358509fe68b044739aa09/?utm_source=claude_desktop",
                    "authors": "Johannes C. Hofmeister et al.",
                    "year": 2017
                },
                {
                    "n": 29,
                    "title": "Descriptive Compound Identifier Names Improve Source Code Comprehension",
                    "url": "https://consensus.app/papers/details/129014cd7a285020a92a9cefd846bb41/?utm_source=claude_desktop",
                    "authors": "Andrea Schankin et al.",
                    "year": 2018
                },
                {
                    "n": 30,
                    "title": "Effective identifier names for comprehension and memory",
                    "url": "https://consensus.app/papers/details/858e3e0adeac57c2a339aeb562f5a3fe/?utm_source=claude_desktop",
                    "authors": "Dawn J Lawrie et al.",
                    "year": 2007
                },
                {
                    "n": 43,
                    "title": "An eye tracking study assessing source code readability rules for program comprehension",
                    "url": "https://consensus.app/papers/details/a873f8cd59065bbe8651b85b312f4058/?utm_source=claude_desktop",
                    "authors": "Kang-il Park et al.",
                    "year": 2024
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
    "How much throughput does that cost?": [
        {
            "area": "system_design",
            "claimId": "system_design-14",
            "claim": "Strong consistency in a replicated store costs roughly 10 to 25 percent of throughput compared with eventual consistency in single-region deployments",
            "grade": "moderate",
            "boundary": "Single-region deployments of three-replica NoSQL clusters. A centralised Cassandra cluster costs up to 22 percent [33]. The figure is per product and per workload [50]",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Performance Evaluation of NoSQL Databases: A Case Study",
                    "url": "https://consensus.app/papers/details/914ebf6e7d0a52db9b936fe94c43ef92/?utm_source=claude_desktop",
                    "authors": "John Klein et al.",
                    "year": 2015
                },
                {
                    "n": 32,
                    "title": "Interplaying Cassandra NoSQL Consistency and Performance: A Benchmarking Approach",
                    "url": "https://consensus.app/papers/details/efbb073bfbab58ae8f88180e007b6606/?utm_source=claude_desktop",
                    "authors": "A. Gorbenko et al.",
                    "year": 2020
                },
                {
                    "n": 50,
                    "title": "Dissecting the Performance of Strongly-Consistent Replication Protocols",
                    "url": "https://consensus.app/papers/details/9715bd933d395f4681b4bba8029e8a35/?utm_source=claude_desktop",
                    "authors": "Ailidani Ailijiang et al.",
                    "year": 2019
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
    "How often does the warning describe it?": [
        {
            "area": "security",
            "claimId": "security-38",
            "claim": "Most static analysis warnings that land in a vulnerable function are unrelated to the vulnerability that function actually contains",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "An Empirical Study of Static Analysis Tools for Secure Code Review",
                    "url": "https://consensus.app/papers/details/3d2ace70aa3d507eb2c93d78e4904842/?utm_source=claude_desktop",
                    "authors": "Wachiraphan Charoenwet et al.",
                    "year": 2024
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
    "How solid is that proof?": [
        {
            "area": "system_design",
            "claimId": "system_design-38",
            "claim": "Domain-Driven Design is reported to improve systems and is widely applied to microservice decomposition, but a substantial share of the studies reporting this lack empirical evaluation",
            "grade": "moderate",
            "boundary": "Studies reporting improvement. The empirical thinness is the boundary",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Domain-Driven Design in Software Development: A Systematic Literature Review on Implementation, Challenges, and Effectiveness",
                    "url": "https://consensus.app/papers/details/cc6ff356d6ef50e8b4470e97b5e8f481/?utm_source=claude_desktop",
                    "authors": "Ozan Özkan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How strong is that link observed?": [
        {
            "area": "system_design",
            "claimId": "system_design-46",
            "claim": "The relationship between DevOps adoption and microservice adoption is weaker in observed teams than the literature describes",
            "grade": "moderate",
            "boundary": "Observed teams. Weaker than the literature describes, not absent",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "A Cross-Company Ethnographic Study on Software Teams for DevOps and Microservices: Organization, Benefits, and Issues",
                    "url": "https://consensus.app/papers/details/05bd03d8efab578f957a21a8625cc6c8/?utm_source=claude_desktop",
                    "authors": "Xin Zhou et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How unusual is that cycle?": [
        {
            "area": "system_design",
            "claimId": "system_design-29",
            "claim": "Microservice architectures are promised loose coupling and are nonetheless notably vulnerable to technical debt, cycling rapidly through accumulation and repayment",
            "grade": "moderate",
            "boundary": "Microservice systems, observed in large industrial cases",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "The Technical Debt Gamble: A Case Study on Technical Debt in a Large-Scale Industrial Microservice Architecture",
                    "url": "https://consensus.app/papers/details/83ee158d57da5066ab931169f3835b74/?utm_source=claude_desktop",
                    "authors": "Klara Borowa et al.",
                    "year": 2025
                },
                {
                    "n": 25,
                    "title": "Identifying architectural technical debt, principal, and interest in microservices: A multiple-case study",
                    "url": "https://consensus.app/papers/details/b7eb7a883e3159f3af04bcb2f9585510/?utm_source=claude_desktop",
                    "authors": "S. S. D. Toledo et al.",
                    "year": 2021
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
    "How unusual is that?": [
        {
            "area": "system_design",
            "claimId": "system_design-39",
            "claim": "Microservice systems built in industry vary widely in the practices they adopt and the benefits they achieve, differing markedly from what the literature advocates",
            "grade": "moderate",
            "boundary": "Industry systems surveyed. The variation is itself the finding",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "No Free Lunch: Microservice Practices Reconsidered in Industry",
                    "url": "https://consensus.app/papers/details/55b81d1c96785c67a97b2a6e2cf6465c/?utm_source=claude_desktop",
                    "authors": "Qilin Xiang et al.",
                    "year": 2021
                },
                {
                    "n": 42,
                    "title": "Revisiting the practices and pains of microservice architecture in reality: An industrial inquiry",
                    "url": "https://consensus.app/papers/details/fe44ac4c69fd532997652fe5459772f4/?utm_source=claude_desktop",
                    "authors": "Xiaoxia Zhou et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How well does evidence support that?": [
        {
            "area": "system_design",
            "claimId": "system_design-46",
            "claim": "The relationship between DevOps adoption and microservice adoption is weaker in observed teams than the literature describes",
            "grade": "moderate",
            "boundary": "Observed teams. Weaker than the literature describes, not absent",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "A Cross-Company Ethnographic Study on Software Teams for DevOps and Microservices: Organization, Benefits, and Issues",
                    "url": "https://consensus.app/papers/details/05bd03d8efab578f957a21a8625cc6c8/?utm_source=claude_desktop",
                    "authors": "Xin Zhou et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Is it also lowest latency?": [
        {
            "area": "system_design",
            "claimId": "system_design-19",
            "claim": "Which database product is chosen changes throughput by an order of magnitude for the same workload, and the highest-throughput product is not the lowest-latency one",
            "grade": "moderate",
            "boundary": "The same workload on the same hardware. The ranking is workload-specific and protocol-specific [50]",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Performance Evaluation of NoSQL Databases: A Case Study",
                    "url": "https://consensus.app/papers/details/914ebf6e7d0a52db9b936fe94c43ef92/?utm_source=claude_desktop",
                    "authors": "John Klein et al.",
                    "year": 2015
                },
                {
                    "n": 50,
                    "title": "Dissecting the Performance of Strongly-Consistent Replication Protocols",
                    "url": "https://consensus.app/papers/details/9715bd933d395f4681b4bba8029e8a35/?utm_source=claude_desktop",
                    "authors": "Ailidani Ailijiang et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "On what was it better?": [
        {
            "area": "system_design",
            "claimId": "system_design-76",
            "claim": "The autoscalers offered by the three major cloud providers are outperformed in most cases by control-theoretic and queueing-theoretic alternatives on the trade-off between SLA violations and resource use",
            "grade": "moderate",
            "boundary": "Synthetic and real workloads, in simulation and in cloud deployments. \"Most cases\" rather than all",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Autoscaling Solutions for Cloud Applications Under Dynamic Workloads",
                    "url": "https://consensus.app/papers/details/1a8eb38314f95f0e9f01b53f34c70e71/?utm_source=claude_desktop",
                    "authors": "G. Quattrocchi et al.",
                    "year": 2024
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
    "What accumulates faster now?": [
        {
            "area": "system_design",
            "claimId": "system_design-31",
            "claim": "Misalignment between architectural structure and organisational structure worsens technical debt accumulation in microservice systems",
            "grade": "moderate",
            "boundary": "Microservice systems where structure and organisation were compared",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "The Technical Debt Gamble: A Case Study on Technical Debt in a Large-Scale Industrial Microservice Architecture",
                    "url": "https://consensus.app/papers/details/83ee158d57da5066ab931169f3835b74/?utm_source=claude_desktop",
                    "authors": "Klara Borowa et al.",
                    "year": 2025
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
    "What actually carries the benefit?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-07",
            "claim": "The benefits attributed to TDD come from fine-grained, uniform development cycles rather than from the test-first ordering itself",
            "grade": "moderate",
            "boundary": "One dissection study and one experiment family, same research group",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?",
                    "url": "https://consensus.app/papers/details/ab77b4486d155c40b4f2cb88bffd5374/?utm_source=claude_desktop",
                    "authors": "D. Fucci et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What actually predicted performance?": [
        {
            "area": "dsa",
            "claimId": "dsa-16",
            "claim": "Coding-challenge performance is predicted by exam grades and programming experience, and conscientious as well as sad software engineers performed worse",
            "grade": "moderate",
            "boundary": "Exploratory study, 32 students, explicitly offered as a theory for later testing rather than as a result",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "A theory on individual characteristics of successful coding challenge solvers",
                    "url": "https://consensus.app/papers/details/85708489ef075c5aa489d16b7637d577/?utm_source=claude_desktop",
                    "authors": "Marvin Wyrich et al.",
                    "year": 2019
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
    "What actually raises detection eightfold?": [
        {
            "area": "security",
            "claimId": "security-42",
            "claim": "Simply asking a reviewer to focus on security during code review increases the probability of vulnerability detection roughly eightfold, and adding a security checklist on top produces no further significant improvement",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Less is More: Supporting Developers in Vulnerability Detection during Code Review",
                    "url": "https://consensus.app/papers/details/2cc85dc537625b55892839147a065072/?utm_source=claude_desktop",
                    "authors": "Larissa Braz et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-53",
            "claim": "Putting more reviewers on a change catches more security defects",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What actually triggers refactoring?": [
        {
            "area": "system_design",
            "claimId": "system_design-27",
            "claim": "Architectural technical debt accumulates constantly and unavoidably, and refactoring is typically triggered reactively by a delivery crisis rather than planned",
            "grade": "moderate",
            "boundary": "Industrial multiple-case study. \"Unavoidable\" is observed rather than proven",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Investigating Architectural Technical Debt accumulation and refactoring over time: A multiple-case study",
                    "url": "https://consensus.app/papers/details/6d95b4440b2556dd9999c009fb0bb636/?utm_source=claude_desktop",
                    "authors": "A. Martini et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What affects agility more?": [
        {
            "area": "agile",
            "claimId": "agile-07",
            "claim": "No development method or practice guarantees or prevents agility; the selection of practices affects the degree of agility more strongly than the choice of method",
            "grade": "moderate",
            "boundary": "Corroborated at the scaling level by [89], where choosing among SAFe, LeSS, Scrum of Scrums and custom approaches produced differences too small to matter for team effectiveness",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "What Makes Agile Software Development Agile?",
                    "url": "https://consensus.app/papers/details/0b998031fef7528c816de75168fdbf49/?utm_source=claude_desktop",
                    "authors": "M. Kuhrmann et al.",
                    "year": 2021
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
    "What are they evidence for?": [
        {
            "area": "system_design",
            "claimId": "system_design-04",
            "claim": "The benefits smaller organisations expect from microservice migration, extrapolated from large-platform case studies, are not supported by the evidence for systems that can still be scaled vertically",
            "grade": "moderate",
            "boundary": "Organisations that can still scale vertically. Says nothing about platforms that cannot",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Monolithic vs. Microservice Architecture: A Performance and Scalability Evaluation",
                    "url": "https://consensus.app/papers/details/0ee46fad63a552bbb75d588b3b25938b/?utm_source=claude_desktop",
                    "authors": "G. Blinowski et al.",
                    "year": 2022
                },
                {
                    "n": 39,
                    "title": "No Free Lunch: Microservice Practices Reconsidered in Industry",
                    "url": "https://consensus.app/papers/details/55b81d1c96785c67a97b2a6e2cf6465c/?utm_source=claude_desktop",
                    "authors": "Qilin Xiang et al.",
                    "year": 2021
                },
                {
                    "n": 40,
                    "title": "Microservices in Industry: Insights into Technologies, Characteristics, and Software Quality",
                    "url": "https://consensus.app/papers/details/2c505837bdfa5642aa78dcd4293eca56/?utm_source=claude_desktop",
                    "authors": "J. Bogner et al.",
                    "year": 2019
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
    "What can also rise?": [
        {
            "area": "system_design",
            "claimId": "system_design-35",
            "claim": "Repaying architectural debt improves quality in the short term while increasing dependency centralisation, so the architecture can become more complex after the repayment",
            "grade": "moderate",
            "boundary": "A short-term quality gain. Centralisation is the longer-term cost",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Tracing the Lifecycle of Architecture Technical Debt in Software Systems: A Dependency Approach",
                    "url": "https://consensus.app/papers/details/3d3be3cd3504559abce6379266372ff1/?utm_source=claude_desktop",
                    "authors": "E. Sutoyo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can an alternative library save?": [
        {
            "area": "dsa",
            "claimId": "dsa-21",
            "claim": "Alternative collection implementations can cut memory consumption by 60% to 88% against the standard library while matching or beating its execution time, with some operations 1.5x to 50x faster, for minimal code change",
            "grade": "moderate",
            "boundary": "One study mining 10,986 projects and benchmarking six libraries; Java specific and library versions date",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Empirical Study of Usage and Performance of Java Collections",
                    "url": "https://consensus.app/papers/details/9ba440d6d90e57e2945604ed57d59a89/?utm_source=claude_desktop",
                    "authors": "D. Costa et al.",
                    "year": 2017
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
    "What can happen instead?": [
        {
            "area": "system_design",
            "claimId": "system_design-81",
            "claim": "A weaker isolation level does not always mean more integrity violations: in part of the configuration space snapshot isolation produces more of them than multi-version read committed",
            "grade": "moderate",
            "boundary": "A microbenchmark, in an identified region of the configuration space set by multiprogramming level and contention. It is an inversion, not a reversal everywhere",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Quantifying Isolation Anomalies",
                    "url": "https://consensus.app/papers/details/f5de29f31e685508878b090b0aaf92eb/?utm_source=claude_desktop",
                    "authors": "A. Fekete et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What can reduce that cost?": [
        {
            "area": "system_design",
            "claimId": "system_design-18",
            "claim": "Coordinating read and write consistency settings together can minimise latency while still guaranteeing strong consistency, so the cost is a function of configuration rather than a fixed price",
            "grade": "moderate",
            "boundary": "Per-workload tuning with read and write settings coordinated. The floor stays above eventual consistency",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Interplaying Cassandra NoSQL Consistency and Performance: A Benchmarking Approach",
                    "url": "https://consensus.app/papers/details/efbb073bfbab58ae8f88180e007b6606/?utm_source=claude_desktop",
                    "authors": "A. Gorbenko et al.",
                    "year": 2020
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
    "What can that do?": [
        {
            "area": "system_design",
            "claimId": "system_design-83",
            "claim": "The number of consistency anomalies an application actually experiences depends on its transaction mix, and introducing one new transaction type can change that number dramatically",
            "grade": "moderate",
            "boundary": "Multi-tier applications running at read committed or above, measured at runtime",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Consistency anomalies in multi-tier architectures: automatic detection and prevention",
                    "url": "https://consensus.app/papers/details/a91b5248027c5677b63bd4d9ad803997/?utm_source=claude_desktop",
                    "authors": "Kamal Zellag et al.",
                    "year": 2013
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
    "What can the worst case reach?": [
        {
            "area": "system_design",
            "claimId": "system_design-15",
            "claim": "Strong consistency costs far more than that under specific workloads, with reported throughput reductions up to 95 percent and execution times over 20 times slower",
            "grade": "moderate",
            "boundary": "Specific products and workloads: Cassandra reads and Redis writes. Not a general price",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Benchmarking Consistency Levels of Cloud-Distributed NoSQL Databases Using YCSB",
                    "url": "https://consensus.app/papers/details/206599943aa6535ca1f3c8f60e802cca/?utm_source=claude_desktop",
                    "authors": "Saulo Ferreira et al.",
                    "year": 2025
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
    "What causes appear most often?": [
        {
            "area": "system_design",
            "claimId": "system_design-36",
            "claim": "Rapid evolution, frequent change, and lack of developer awareness are the most commonly reported causes of architectural degradation in open-source systems",
            "grade": "strong",
            "boundary": "Open-source systems",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Software Architecture Degradation in Open Source Software: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/c7ee0fd4546d5a239f7d8d28ef21c535/?utm_source=claude_desktop",
                    "authors": "Ahmed Baabad et al.",
                    "year": 2020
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
    "What change strengthens passwords most?": [
        {
            "area": "security",
            "claimId": "security-28",
            "claim": "Password policies emphasising length produce passwords that are both stronger and more usable than policies emphasising character-class complexity",
            "grade": "strong",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Designing Password Policies for Strength and Usability",
                    "url": "https://consensus.app/papers/details/a2c3c8622e49552e81930d6325acc668/?utm_source=claude_desktop",
                    "authors": "Richard Shay et al.",
                    "year": 2016
                },
                {
                    "n": 29,
                    "title": "Of passwords and people: measuring the effect of password-composition policies",
                    "url": "https://consensus.app/papers/details/1d2a5ef5118255ba8a45a84333f3f756/?utm_source=claude_desktop",
                    "authors": "Saranga Komanduri et al.",
                    "year": 2011
                },
                {
                    "n": 43,
                    "title": "Revisiting password rules: facilitating human management of passwords",
                    "url": "https://consensus.app/papers/details/eb1d51ba9e2459049eb7db1df58745a2/?utm_source=claude_desktop",
                    "authors": "L. Zhang-Kennedy et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-55",
            "claim": "Character-class complexity rules produce stronger passwords than length requirements do",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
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
    "What confounds that measurement?": [
        {
            "area": "system_design",
            "claimId": "system_design-34",
            "claim": "Files carrying architectural smells co-change more frequently than clean files, and the effect strengthens as the files grow larger",
            "grade": "moderate",
            "boundary": "Files carrying smells. The effect strengthens with size, so size is a confound",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "An empirical study on architectural smells through a pipeline for continuous technical debt assessment",
                    "url": "https://consensus.app/papers/details/5663cc896b355152b2268ca58f503e08/?utm_source=claude_desktop",
                    "authors": "Matteo Bochicchio et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What consumes a large share?": [
        {
            "area": "system_design",
            "claimId": "system_design-71",
            "claim": "Serverless autoscaling spends the equivalent of 10 to 40 percent of request-handling CPU cycles on instance churn, and allocates 2 to 10 times more memory than is actively used",
            "grade": "moderate",
            "boundary": "Replayed real workloads on a system approximating AWS Lambda and Google Cloud Run",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "The High Cost of Keeping Warm: Characterizing Overhead in Serverless Autoscaling Policies",
                    "url": "https://consensus.app/papers/details/9194e19300b8502a91780fecaf690f29/?utm_source=claude_desktop",
                    "authors": "Leonid Kondrashov et al.",
                    "year": 2025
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
    "What debt do practitioners report most?": [
        {
            "area": "system_design",
            "claimId": "system_design-30",
            "claim": "Shared databases and poor API design are the architectural debts practitioners most often report in microservice systems, and both create coupling between teams",
            "grade": "moderate",
            "boundary": "What practitioners report most often, not what costs most",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Identifying architectural technical debt, principal, and interest in microservices: A multiple-case study",
                    "url": "https://consensus.app/papers/details/b7eb7a883e3159f3af04bcb2f9585510/?utm_source=claude_desktop",
                    "authors": "S. S. D. Toledo et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-51",
            "claim": "Loose coupling means a microservice system avoids architectural technical debt",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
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
    "What decides the payoff?": [
        {
            "area": "system_design",
            "claimId": "system_design-22",
            "claim": "The maintenance benefit available from refactoring depends on the shape of the existing architecture, and differs sharply between hierarchical and core-periphery designs",
            "grade": "moderate",
            "boundary": "Hierarchical against core-periphery designs. The benefit is not architecture-independent",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Technical debt and system architecture: The impact of coupling on defect-related activity",
                    "url": "https://consensus.app/papers/details/3d768c420a615e4d839da568d32dc8a8/?utm_source=claude_desktop",
                    "authors": "Alan MacCormack et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What decides the price you pay?": [
        {
            "area": "system_design",
            "claimId": "system_design-85",
            "claim": "Cloud providers charge materially different amounts for configurations that meet equivalent SLAs, so the cost of an SLA is a function of contract type, instance type and scaling parameters rather than of the SLA itself",
            "grade": "moderate",
            "boundary": "Modelled and validated against a real testbed at 95 percent confidence",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Performance-Cost Trade-Off in Auto-Scaling Mechanisms for Cloud Computing",
                    "url": "https://consensus.app/papers/details/cab2eb02ca325369926a7cf164bdddfe/?utm_source=claude_desktop",
                    "authors": "Iure Fé et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What decides whether the pattern helps?": [
        {
            "area": "system_design",
            "claimId": "system_design-55",
            "claim": "Whether a pattern helps depends on which pattern it is and on whether the developer already knows it: Decorator beats the simpler solution given prior knowledge, while Abstract Factory is mostly equivalent to it",
            "grade": "moderate",
            "boundary": "Two patterns, across five universities and twelve companies. Prior knowledge of the pattern is the moderator, not experience in general",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "A Multi-Site Joint Replication of a Design Patterns Experiment Using Moderator Variables to Generalize across Contexts",
                    "url": "https://consensus.app/papers/details/86c0419da622528180d3c7310570c9e4/?utm_source=claude_desktop",
                    "authors": "Jonathan L. Krein et al.",
                    "year": 2016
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
    "What deployment does that assume?": [
        {
            "area": "system_design",
            "claimId": "system_design-14",
            "claim": "Strong consistency in a replicated store costs roughly 10 to 25 percent of throughput compared with eventual consistency in single-region deployments",
            "grade": "moderate",
            "boundary": "Single-region deployments of three-replica NoSQL clusters. A centralised Cassandra cluster costs up to 22 percent [33]. The figure is per product and per workload [50]",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Performance Evaluation of NoSQL Databases: A Case Study",
                    "url": "https://consensus.app/papers/details/914ebf6e7d0a52db9b936fe94c43ef92/?utm_source=claude_desktop",
                    "authors": "John Klein et al.",
                    "year": 2015
                },
                {
                    "n": 32,
                    "title": "Interplaying Cassandra NoSQL Consistency and Performance: A Benchmarking Approach",
                    "url": "https://consensus.app/papers/details/efbb073bfbab58ae8f88180e007b6606/?utm_source=claude_desktop",
                    "authors": "A. Gorbenko et al.",
                    "year": 2020
                },
                {
                    "n": 50,
                    "title": "Dissecting the Performance of Strongly-Consistent Replication Protocols",
                    "url": "https://consensus.app/papers/details/9715bd933d395f4681b4bba8029e8a35/?utm_source=claude_desktop",
                    "authors": "Ailidani Ailijiang et al.",
                    "year": 2019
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
    "What did causal work measure?": [
        {
            "area": "frontend",
            "claimId": "frontend-19",
            "claim": "Code smells in web applications do contribute causally to issues, bugs and time-to-release, but the contribution is between 10% and 20%: real and statistically detectable rather than dominant",
            "grade": "moderate",
            "boundary": "One causal-inference study; the causal claim is stronger than the usual correlational work here, and rests on a single design",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Causal inference of server- and client-side code smells in web apps evolution",
                    "url": "https://consensus.app/papers/details/cf3e7a4d4038578c82f328509eea1cb6/?utm_source=claude_desktop",
                    "authors": "Américo Rio et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did Chromium data show?": [
        {
            "area": "security",
            "claimId": "security-43",
            "claim": "Linus's Law does not hold for vulnerabilities: files reviewed by more developers are counter-intuitively more likely to be vulnerable, while files reviewed by developers with prior vulnerability-fixing experience are less so",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "An empirical investigation of socio-technical code review metrics and security vulnerabilities",
                    "url": "https://consensus.app/papers/details/f6f55eb3001c5e79842a52f22150f282/?utm_source=claude_desktop",
                    "authors": "Andrew Meneely et al.",
                    "year": 2014
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-53",
            "claim": "Putting more reviewers on a change catches more security defects",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did comparison of variants find?": [
        {
            "area": "security",
            "claimId": "security-47",
            "claim": "The choice between STRIDE variants has no practical impact on threat elicitation performance, so selection should follow organisational need rather than claimed method superiority",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "An empirical investigation into human judgments of security threats",
                    "url": "https://consensus.app/papers/details/9bdab9d4f9775172a0f0817896d4171b/?utm_source=claude_desktop",
                    "authors": "W. Mbaka",
                    "year": 2026
                }
            ]
        }
    ],
    "What did controlled review experiments show?": [
        {
            "area": "security",
            "claimId": "security-44",
            "claim": "No individual reviewer finds every vulnerability in a review, and more development experience does not predict greater accuracy at security review",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "An Empirical Study on the Effectiveness of Security Code Review",
                    "url": "https://consensus.app/papers/details/402474bfff965e1c8e1af2eebaf31c39/?utm_source=claude_desktop",
                    "authors": "A. Edmundson et al.",
                    "year": 2013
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
    "What did head-to-head evaluation find?": [
        {
            "area": "security",
            "claimId": "security-35",
            "claim": "Different static analysis tools do not differ significantly from one another in their ability to detect security vulnerabilities, and per-category recall is often at or below 50%",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "On the capability of static code analysis to detect security vulnerabilities",
                    "url": "https://consensus.app/papers/details/5721a25571e4500b80e91afe6304b9d0/?utm_source=claude_desktop",
                    "authors": "K. Goseva-Popstojanova et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did industrial case studies find?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-22",
            "claim": "In real industrial development projects pair programming did not consistently deliver the quality or productivity benefits reported in the experimental literature",
            "grade": "moderate",
            "boundary": "Multiple case study, small n, one organisation",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "A multiple case study on the impact of pair programming on product quality",
                    "url": "https://consensus.app/papers/details/89f0e08aea925dfb861bee9d6269ea8c/?utm_source=claude_desktop",
                    "authors": "H. Hulkko et al.",
                    "year": 2005
                }
            ]
        }
    ],
    "What did interviews with practitioners find?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-35",
            "claim": "There is no commonly accepted definition of code quality among students, educators and professional developers; readability is the property all three groups name most often",
            "grade": "strong",
            "boundary": "Interview studies across Europe and the US plus a 50-practitioner follow-up; formal education ranked lowest as a source of quality knowledge in every group",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Developers talking about code quality",
                    "url": "https://consensus.app/papers/details/6662043848015e4fac97d65b1fdd2a43/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2023
                },
                {
                    "n": 52,
                    "title": "\"I know it when I see it\" Perceptions of Code Quality: ITiCSE '17 Working Group Report",
                    "url": "https://consensus.app/papers/details/769776da036e5a9ea72bd27c861c8ae7/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2018
                },
                {
                    "n": 53,
                    "title": "How have views on Software Quality differed over time? Research and practice viewpoints",
                    "url": "https://consensus.app/papers/details/b1544411770355e4a38c5494be3a33fc/?utm_source=claude_desktop",
                    "authors": "Ifeanyi G. Ndukwe et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did it find?": [
        {
            "area": "system_design",
            "claimId": "system_design-80",
            "claim": "A black-box checker found 48 unique isolation anomalies across five widely used relational databases and all of their supported isolation levels",
            "grade": "moderate",
            "boundary": "MySQL, PostgreSQL, MariaDB, CockroachDB and TiDB, under generated workloads rather than production ones",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Detecting Isolation Anomalies in Relational DBMSs",
                    "url": "https://consensus.app/papers/details/9eb32b1e594053cfaf03c18eed4c10c5/?utm_source=claude_desktop",
                    "authors": "Rui Yang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did large-scale measurement find?": [
        {
            "area": "security",
            "claimId": "security-25",
            "claim": "Periodic password expiration is ineffective against its own stated goal, because an attacker holding an old password can efficiently derive the replacement",
            "grade": "strong",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "The security of modern password expiration: an algorithmic framework and empirical analysis",
                    "url": "https://consensus.app/papers/details/922c2bacd15c50a4a2e3036476afaf32/?utm_source=claude_desktop",
                    "authors": "Yinqian Zhang et al.",
                    "year": 2010
                },
                {
                    "n": 42,
                    "title": "Quantifying the security advantage of password expiration policies",
                    "url": "https://consensus.app/papers/details/e7c7af3f68d959d1a083a9d5783fd695/?utm_source=claude_desktop",
                    "authors": "Sonia Chiasson et al.",
                    "year": 2015
                },
                {
                    "n": 43,
                    "title": "Revisiting password rules: facilitating human management of passwords",
                    "url": "https://consensus.app/papers/details/eb1d51ba9e2459049eb7db1df58745a2/?utm_source=claude_desktop",
                    "authors": "L. Zhang-Kennedy et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-49",
            "claim": "Requiring users to change their passwords periodically improves account security",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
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
    "What did reviews of measured outcomes report?": [
        {
            "area": "security",
            "claimId": "security-20",
            "claim": "Substantial residual risk persists after awareness training, with post-training phishing susceptibility commonly above 10% and knowledge gaps above 30%",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "A Systematic Review of Residual Risk in Cybersecurity Awareness Training",
                    "url": "https://consensus.app/papers/details/42d94ee1679053b7965842977a012fcc/?utm_source=claude_desktop",
                    "authors": "Venkat Laxmi Sateesh Nutulapati",
                    "year": 2026
                }
            ]
        }
    ],
    "What did reviews rank hardest?": [
        {
            "area": "system_design",
            "claimId": "system_design-07",
            "claim": "The hardest parts of a microservice migration in practice are inter-service communication and database decomposition, not identifying the service boundaries",
            "grade": "strong",
            "boundary": "Teams that completed a decomposition. Silent on teams that abandoned one",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Migration of monolithic systems to microservices: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/16768cd06c615fb8a2bd0b8a166a091a/?utm_source=claude_desktop",
                    "authors": "Ana C. Martínez Saucedo et al.",
                    "year": 2024
                },
                {
                    "n": 7,
                    "title": "Challenges and Solution Directions of Microservice Architectures: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/57c7e74b390b552caa41f88c78d58902/?utm_source=claude_desktop",
                    "authors": "M. Söylemez et al.",
                    "year": 2022
                },
                {
                    "n": 47,
                    "title": "Data Management in Microservices: State of the Practice, Challenges, and Research Directions",
                    "url": "https://consensus.app/papers/details/0766384e758255edaeae3248774e2f52/?utm_source=claude_desktop",
                    "authors": "Rodrigo Laigner et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did successful teams build first?": [
        {
            "area": "system_design",
            "claimId": "system_design-42",
            "claim": "Teams that succeeded with microservices identify robust shared infrastructure established early in development as a main contributing factor",
            "grade": "moderate",
            "boundary": "Teams that succeeded, so survivorship applies",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "Promises and challenges of microservices: an exploratory study",
                    "url": "https://consensus.app/papers/details/35749381f0835197bff71d256a6335cb/?utm_source=claude_desktop",
                    "authors": "Yingying Wang et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did successful teams build?": [
        {
            "area": "system_design",
            "claimId": "system_design-42",
            "claim": "Teams that succeeded with microservices identify robust shared infrastructure established early in development as a main contributing factor",
            "grade": "moderate",
            "boundary": "Teams that succeeded, so survivorship applies",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "Promises and challenges of microservices: an exploratory study",
                    "url": "https://consensus.app/papers/details/35749381f0835197bff71d256a6335cb/?utm_source=claude_desktop",
                    "authors": "Yingying Wang et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did that change deliver?": [
        {
            "area": "system_design",
            "claimId": "system_design-77",
            "claim": "Replacing a CPU-threshold autoscaler with multi-objective optimisation of cost against availability yielded one to two more nines of availability and 6 to 18 percent lower cost",
            "grade": "moderate",
            "boundary": "Two open-source microservice applications. The gap is against the default CPU-based autoscaler, not against a tuned one",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Cost-Availability Aware Scaling: Towards Optimal Scaling of Cloud Services",
                    "url": "https://consensus.app/papers/details/493984d1705450f88ad79ad64251bfaa/?utm_source=claude_desktop",
                    "authors": "André Bento et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the case study find?": [
        {
            "area": "system_design",
            "claimId": "system_design-59",
            "claim": "Classes participating in design patterns are among the most change-prone in a system, and the relationship holds after accounting for class size",
            "grade": "moderate",
            "boundary": "One industrial system over 39 versions. Change-proneness, not defect-proneness",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "OO design patterns, design structure, and program changes: an industrial case study",
                    "url": "https://consensus.app/papers/details/9dbb0194092457bcb5f6b5f5bc682684/?utm_source=claude_desktop",
                    "authors": "J. Bieman et al.",
                    "year": 2001
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-58",
            "claim": "Classes that follow a design pattern are more stable and change less often",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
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
    "What did the cohort study find?": [
        {
            "area": "system_design",
            "claimId": "system_design-88",
            "claim": "Microservice adoption showed no statistically significant effect on velocity: projects built with microservices from the start delivered features and fixes no faster than comparable monolithic ones",
            "grade": "moderate",
            "boundary": "A retrospective cohort study of GitHub projects, which is a design chosen to assess causality. Velocity only, not the qualities migration is usually sold on",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Does microservice adoption impact the velocity? A cohort study",
                    "url": "https://consensus.app/papers/details/eca4fbd995bd50da91f2ce7baabe9353/?utm_source=claude_desktop",
                    "authors": "Nyyti Saarimäki et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-48",
            "claim": "Migrating a system to microservices makes it faster",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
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
    "What did the data show?": [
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
            "area": "system_design",
            "claimId": "system_design-60",
            "claim": "Service-based patterns showed no decisive positive effect on evolvability in a controlled experiment, improving coupling metrics while worsening size and granularity",
            "grade": "moderate",
            "boundary": "Inexperienced developers on a service-based web shop. The authors expect the effect to appear only with more experience or a larger system",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "On the impact of service-oriented patterns on software evolvability: a controlled experiment and metric-based analysis",
                    "url": "https://consensus.app/papers/details/afa9e5d187205b679052adaf5fff06d4/?utm_source=claude_desktop",
                    "authors": "J. Bogner et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did the mapping conclude?": [
        {
            "area": "system_design",
            "claimId": "system_design-56",
            "claim": "A systematic mapping of the 23 catalogued patterns found no firm support for any of the claims made for patterns in general, with only qualitative support for their use as a maintenance framework",
            "grade": "strong",
            "boundary": "The literature up to 2009, and only eleven formal experiments existed to review",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "What Do We Know about the Effectiveness of Software Design Patterns?",
                    "url": "https://consensus.app/papers/details/b4685f3a31ed5b4ba6db7aa6dd08c56a/?utm_source=claude_desktop",
                    "authors": "Cheng Zhang et al.",
                    "year": 2012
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
    "What did the models achieve?": [
        {
            "area": "system_design",
            "claimId": "system_design-92",
            "claim": "Architectural decay can be forecast: models built from structural and semantic architectural views predict which elements will decay before the decay occurs, including sudden decay in a module",
            "grade": "moderate",
            "boundary": "38 versions of five systems. Prediction of low architectural quality, which is a proxy for decay rather than decay itself",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Forecasting Architectural Decay From Evolutionary History",
                    "url": "https://consensus.app/papers/details/5cbbc6ebb4b451be9bd3ca2273271e38/?utm_source=claude_desktop",
                    "authors": "Joshua Garcia et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the trial measure?": [
        {
            "area": "security",
            "claimId": "security-22",
            "claim": "Adding instructor-led classroom training to an existing multi-method training package does not significantly further reduce phishing susceptibility",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Effectiveness of and user preferences for security awareness training methodologies",
                    "url": "https://consensus.app/papers/details/71d7799963cf568c9895010842cffd05/?utm_source=claude_desktop",
                    "authors": "Kai Florian Tschakert et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did they name most?": [
        {
            "area": "system_design",
            "claimId": "system_design-63",
            "claim": "Architectural decisions are the most important source of technical debt, and practitioners report that existing tools do not help manage the details",
            "grade": "strong",
            "boundary": "Survey of 1,831 practitioners on long-lived software-intensive projects in three large organisations",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Measure it? Manage it? Ignore it? software practitioners and technical debt",
                    "url": "https://consensus.app/papers/details/3d73e375af385cdbb7b1a42245456e68/?utm_source=claude_desktop",
                    "authors": "Neil A. Ernst et al.",
                    "year": 2015
                },
                {
                    "n": 23,
                    "title": "Building and evaluating a theory of architectural technical debt in software-intensive systems",
                    "url": "https://consensus.app/papers/details/098157b338fc5530acd4925e63e979a7/?utm_source=claude_desktop",
                    "authors": "Roberto Verdecchia et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did they name?": [
        {
            "area": "system_design",
            "claimId": "system_design-42",
            "claim": "Teams that succeeded with microservices identify robust shared infrastructure established early in development as a main contributing factor",
            "grade": "moderate",
            "boundary": "Teams that succeeded, so survivorship applies",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "Promises and challenges of microservices: an exploratory study",
                    "url": "https://consensus.app/papers/details/35749381f0835197bff71d256a6335cb/?utm_source=claude_desktop",
                    "authors": "Yingying Wang et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did they report?": [
        {
            "area": "system_design",
            "claimId": "system_design-27",
            "claim": "Architectural technical debt accumulates constantly and unavoidably, and refactoring is typically triggered reactively by a delivery crisis rather than planned",
            "grade": "moderate",
            "boundary": "Industrial multiple-case study. \"Unavoidable\" is observed rather than proven",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Investigating Architectural Technical Debt accumulation and refactoring over time: A multiple-case study",
                    "url": "https://consensus.app/papers/details/6d95b4440b2556dd9999c009fb0bb636/?utm_source=claude_desktop",
                    "authors": "A. Martini et al.",
                    "year": 2015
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
    "What do adoption surveys show?": [
        {
            "area": "agile",
            "claimId": "agile-52",
            "claim": "Scrum is the most frequently adopted agile method in industry, ahead of Extreme Programming and Kanban",
            "grade": "strong",
            "boundary": "A prevalence claim measured by surveying practitioners who already use agile; it says nothing about fit or outcome",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Empirical Study of Agile Software Development Methodologies: A Comparative Analysis",
                    "url": "https://consensus.app/papers/details/0aea1cad42d151ca828da1952ac24df4/?utm_source=claude_desktop",
                    "authors": "G. Matharu et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What do agile teams mostly use?": [
        {
            "area": "agile",
            "claimId": "agile-17",
            "claim": "Expert-based estimation — planning poker, analogy and expert judgement — remains the most frequently used approach in agile, with story points the dominant size metric",
            "grade": "strong",
            "boundary": "A claim about prevalence, not effectiveness. It describes what teams do; agile-20 to agile-23 record that prevalence and accuracy are different questions",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "An Update on Effort Estimation in Agile Software Development: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/5ea735a8094057489ca235eb34dd73e7/?utm_source=claude_desktop",
                    "authors": "M. Fernández-Diego et al.",
                    "year": 2020
                },
                {
                    "n": 23,
                    "title": "Effort estimation in agile software development: a systematic literature review",
                    "url": "https://consensus.app/papers/details/15ecb74d00505aef90076261f2d41a05/?utm_source=claude_desktop",
                    "authors": "M. Usman et al.",
                    "year": 2014
                },
                {
                    "n": 24,
                    "title": "Effort estimation in agile software development: a survey on the state of the practice",
                    "url": "https://consensus.app/papers/details/1643717fd47654b799fa30b15668caef/?utm_source=claude_desktop",
                    "authors": "M. Usman et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What do case studies observe?": [
        {
            "area": "system_design",
            "claimId": "system_design-29",
            "claim": "Microservice architectures are promised loose coupling and are nonetheless notably vulnerable to technical debt, cycling rapidly through accumulation and repayment",
            "grade": "moderate",
            "boundary": "Microservice systems, observed in large industrial cases",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "The Technical Debt Gamble: A Case Study on Technical Debt in a Large-Scale Industrial Microservice Architecture",
                    "url": "https://consensus.app/papers/details/83ee158d57da5066ab931169f3835b74/?utm_source=claude_desktop",
                    "authors": "Klara Borowa et al.",
                    "year": 2025
                },
                {
                    "n": 25,
                    "title": "Identifying architectural technical debt, principal, and interest in microservices: A multiple-case study",
                    "url": "https://consensus.app/papers/details/b7eb7a883e3159f3af04bcb2f9585510/?utm_source=claude_desktop",
                    "authors": "S. S. D. Toledo et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What do critics of CAP argue?": [
        {
            "area": "system_design",
            "claimId": "system_design-45",
            "claim": "CAP's definitions are ambiguous and its formalisation contested enough that its usefulness as a practical reasoning tool is disputed",
            "grade": "moderate",
            "boundary": "A critique of the formalisation, not of the trade-off",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "A Critique of the CAP Theorem",
                    "url": "https://consensus.app/papers/details/b6624b9734555996bb3e041a27056e18/?utm_source=claude_desktop",
                    "authors": "Martin Kleppmann",
                    "year": 2015
                }
            ]
        }
    ],
    "What do developers report it carries?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-19",
            "claim": "Developers perceive refactoring as carrying substantial cost and risk, and its measured benefit is multi-dimensional, reduced inter-module dependencies and complexity alongside increased size",
            "grade": "moderate",
            "boundary": "Microsoft only",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "An Empirical Study of Refactoring Challenges and Benefits at Microsoft",
                    "url": "https://consensus.app/papers/details/f130b13f890c5ce7a51f195a1e1887d2/?utm_source=claude_desktop",
                    "authors": "Miryung Kim et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What do industrial systems show?": [
        {
            "area": "system_design",
            "claimId": "system_design-40",
            "claim": "Most industrial microservice systems do not exhibit the technological diversity commonly expected of the style, and very few teams strictly follow the principle that the team which builds a service also runs it",
            "grade": "moderate",
            "boundary": "Observed industrial systems, not what the style permits",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Microservices in Industry: Insights into Technologies, Characteristics, and Software Quality",
                    "url": "https://consensus.app/papers/details/2c505837bdfa5642aa78dcd4293eca56/?utm_source=claude_desktop",
                    "authors": "J. Bogner et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-49",
            "claim": "Microservices let each team choose its own language and database, and teams do",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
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
    "What do measurements usually favour?": [
        {
            "area": "dsa",
            "claimId": "dsa-27",
            "claim": "Array-based lists outperform linked lists for sequential access by roughly an order of magnitude, because of spatial locality rather than operation count",
            "grade": "moderate",
            "boundary": "Measured on 1998 hardware and again in cache-conscious STL work reporting 5x to 10x faster traversals; the direction is stable across decades, the multiplier is not a constant to quote",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "RIP Linked List",
                    "url": "https://consensus.app/papers/details/21e4352ec4ab5540886a0618af2a6dc3/?utm_source=claude_desktop",
                    "authors": "B. Sonntag et al.",
                    "year": 2023
                },
                {
                    "n": 30,
                    "title": "Graph and Hashing Algorithms for Modern Architectures: Design and Performance",
                    "url": "https://consensus.app/papers/details/cf362e0e1bd3583fae72a65e5fded360/?utm_source=claude_desktop",
                    "authors": "John R. Black et al.",
                    "year": 1998
                },
                {
                    "n": 31,
                    "title": "Lists revisited: Cache-conscious STL lists",
                    "url": "https://consensus.app/papers/details/a66e986a9bea501e99f2b072fc83394c/?utm_source=claude_desktop",
                    "authors": "Leonor Frias et al.",
                    "year": 2009
                }
            ]
        },
        {
            "area": "dsa",
            "claimId": "dsa-25",
            "claim": "A linked list is the right structure when insertion and deletion are frequent",
            "grade": "folklore",
            "boundary": "The asymptotic advantage is real and the measured outcome usually is not: array-based lists run much faster than linked lists for sequential access, often by a factor of ten, and array-based alternatives generally win on both memory and execution speed. The reason is spatial locality, which the complexity analysis does not model. Cache-conscious list variants recover much of the gap, which shows the loss was layout, not linking",
            "role": "distractor",
            "sources": [
                {
                    "n": 29,
                    "title": "RIP Linked List",
                    "url": "https://consensus.app/papers/details/21e4352ec4ab5540886a0618af2a6dc3/?utm_source=claude_desktop",
                    "authors": "B. Sonntag et al.",
                    "year": 2023
                },
                {
                    "n": 30,
                    "title": "Graph and Hashing Algorithms for Modern Architectures: Design and Performance",
                    "url": "https://consensus.app/papers/details/cf362e0e1bd3583fae72a65e5fded360/?utm_source=claude_desktop",
                    "authors": "John R. Black et al.",
                    "year": 1998
                },
                {
                    "n": 31,
                    "title": "Lists revisited: Cache-conscious STL lists",
                    "url": "https://consensus.app/papers/details/a66e986a9bea501e99f2b072fc83394c/?utm_source=claude_desktop",
                    "authors": "Leonor Frias et al.",
                    "year": 2009
                },
                {
                    "n": 32,
                    "title": "Making Pointer-Based Data Structures Cache Conscious",
                    "url": "https://consensus.app/papers/details/d57d3b9f4b12551fbb7bab5f15b07fed/?utm_source=claude_desktop",
                    "authors": "Trishul M. Chilimbi et al.",
                    "year": 2000
                }
            ]
        }
    ],
    "What do most actually do?": [
        {
            "area": "system_design",
            "claimId": "system_design-26",
            "claim": "Most architectural debts accrue interest at a stable linear rate, while a minority accrue at an exponential rate and are the ones worth prioritising",
            "grade": "moderate",
            "boundary": "The minority accruing exponentially is what makes prioritising worth doing",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Detecting the Locations and Predicting the Maintenance Costs of Compound Architectural Debts",
                    "url": "https://consensus.app/papers/details/7a20b7e5f0cd507191f1f2aeac2dd2c1/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2021
                }
            ]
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
    "What do practitioners report instead?": [
        {
            "area": "system_design",
            "claimId": "system_design-07",
            "claim": "The hardest parts of a microservice migration in practice are inter-service communication and database decomposition, not identifying the service boundaries",
            "grade": "strong",
            "boundary": "Teams that completed a decomposition. Silent on teams that abandoned one",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Migration of monolithic systems to microservices: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/16768cd06c615fb8a2bd0b8a166a091a/?utm_source=claude_desktop",
                    "authors": "Ana C. Martínez Saucedo et al.",
                    "year": 2024
                },
                {
                    "n": 7,
                    "title": "Challenges and Solution Directions of Microservice Architectures: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/57c7e74b390b552caa41f88c78d58902/?utm_source=claude_desktop",
                    "authors": "M. Söylemez et al.",
                    "year": 2022
                },
                {
                    "n": 47,
                    "title": "Data Management in Microservices: State of the Practice, Challenges, and Research Directions",
                    "url": "https://consensus.app/papers/details/0766384e758255edaeae3248774e2f52/?utm_source=claude_desktop",
                    "authors": "Rodrigo Laigner et al.",
                    "year": 2021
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
    "What do practitioners report?": [
        {
            "area": "system_design",
            "claimId": "system_design-63",
            "claim": "Architectural decisions are the most important source of technical debt, and practitioners report that existing tools do not help manage the details",
            "grade": "strong",
            "boundary": "Survey of 1,831 practitioners on long-lived software-intensive projects in three large organisations",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Measure it? Manage it? Ignore it? software practitioners and technical debt",
                    "url": "https://consensus.app/papers/details/3d73e375af385cdbb7b1a42245456e68/?utm_source=claude_desktop",
                    "authors": "Neil A. Ernst et al.",
                    "year": 2015
                },
                {
                    "n": 23,
                    "title": "Building and evaluating a theory of architectural technical debt in software-intensive systems",
                    "url": "https://consensus.app/papers/details/098157b338fc5530acd4925e63e979a7/?utm_source=claude_desktop",
                    "authors": "Roberto Verdecchia et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What do production applications do?": [
        {
            "area": "system_design",
            "claimId": "system_design-20",
            "claim": "Consistency requirements are per-operation rather than per-system in practice, and production applications use several levels within one deployment",
            "grade": "moderate",
            "boundary": "Production applications on stores that offer tunable levels",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Tunable Consistency in MongoDB",
                    "url": "https://consensus.app/papers/details/b66dd6662a9a5a93a6ddb6af84fe3dda/?utm_source=claude_desktop",
                    "authors": "William Schultz et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What do production systems do?": [
        {
            "area": "system_design",
            "claimId": "system_design-20",
            "claim": "Consistency requirements are per-operation rather than per-system in practice, and production applications use several levels within one deployment",
            "grade": "moderate",
            "boundary": "Production applications on stores that offer tunable levels",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Tunable Consistency in MongoDB",
                    "url": "https://consensus.app/papers/details/b66dd6662a9a5a93a6ddb6af84fe3dda/?utm_source=claude_desktop",
                    "authors": "William Schultz et al.",
                    "year": 2019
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
    "What do the case studies show?": [
        {
            "area": "system_design",
            "claimId": "system_design-29",
            "claim": "Microservice architectures are promised loose coupling and are nonetheless notably vulnerable to technical debt, cycling rapidly through accumulation and repayment",
            "grade": "moderate",
            "boundary": "Microservice systems, observed in large industrial cases",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "The Technical Debt Gamble: A Case Study on Technical Debt in a Large-Scale Industrial Microservice Architecture",
                    "url": "https://consensus.app/papers/details/83ee158d57da5066ab931169f3835b74/?utm_source=claude_desktop",
                    "authors": "Klara Borowa et al.",
                    "year": 2025
                },
                {
                    "n": 25,
                    "title": "Identifying architectural technical debt, principal, and interest in microservices: A multiple-case study",
                    "url": "https://consensus.app/papers/details/b7eb7a883e3159f3af04bcb2f9585510/?utm_source=claude_desktop",
                    "authors": "S. S. D. Toledo et al.",
                    "year": 2021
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
    "What do the measurements show?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-15",
            "claim": "Refactoring does not uniformly improve quality: individual refactoring scenarios have opposite effects on different internal and external quality attributes",
            "grade": "strong",
            "boundary": "Systematic review plus independent empirical work",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Empirical Evaluation of the Impact of Object-Oriented Code Refactoring on Quality Attributes: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/1f5dfb2166375415b9fb8263dac30d80/?utm_source=claude_desktop",
                    "authors": "Jehad Al Dallal et al.",
                    "year": 2017
                },
                {
                    "n": 20,
                    "title": "Empirical investigation of refactoring effect on software quality",
                    "url": "https://consensus.app/papers/details/49f0facf46f35d9cb66030cde48c4617/?utm_source=claude_desktop",
                    "authors": "M. Alshayeb",
                    "year": 2009
                }
            ]
        }
    ],
    "What do the models use?": [
        {
            "area": "system_design",
            "claimId": "system_design-92",
            "claim": "Architectural decay can be forecast: models built from structural and semantic architectural views predict which elements will decay before the decay occurs, including sudden decay in a module",
            "grade": "moderate",
            "boundary": "38 versions of five systems. Prediction of low architectural quality, which is a proxy for decay rather than decay itself",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Forecasting Architectural Decay From Evolutionary History",
                    "url": "https://consensus.app/papers/details/5cbbc6ebb4b451be9bd3ca2273271e38/?utm_source=claude_desktop",
                    "authors": "Joshua Garcia et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What do the papers lack?": [
        {
            "area": "system_design",
            "claimId": "system_design-84",
            "claim": "A newly published autoscaling policy is seldom compared against the state of the art, and relative performance differs by workload, so a policy's reported advantage does not transfer",
            "grade": "moderate",
            "boundary": "Workflow workloads across seven policies. The criticism is of the evaluation practice as much as of the policies",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "An Experimental Performance Evaluation of Autoscalers for Complex Workflows",
                    "url": "https://consensus.app/papers/details/9c43458513bd5681960a97bac4d1907e/?utm_source=claude_desktop",
                    "authors": "A. Ilyushkin et al.",
                    "year": 2018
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
    "What do the smells track?": [
        {
            "area": "system_design",
            "claimId": "system_design-91",
            "claim": "Architectural smells have measurable consequences rather than aesthetic ones: their instances line up with reported issues and with commits that demand more maintenance effort",
            "grade": "moderate",
            "boundary": "421 versions of eight open-source systems, using automatically detected smells. Association with issue reports, not proof of cause",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "An Empirical Study of Architectural Decay in Open-Source Software",
                    "url": "https://consensus.app/papers/details/469d929a440d5d269450fc4287d661fa/?utm_source=claude_desktop",
                    "authors": "D. Le et al.",
                    "year": 2018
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
    "What do the studies report?": [
        {
            "area": "system_design",
            "claimId": "system_design-06",
            "claim": "Scalability and maintainability drive migration to microservices, yet few studies actually assess whether the migration delivered either",
            "grade": "moderate",
            "boundary": "A gap in the literature, not a finding that the migrations failed",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Migration of monolithic systems to microservices: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/16768cd06c615fb8a2bd0b8a166a091a/?utm_source=claude_desktop",
                    "authors": "Ana C. Martínez Saucedo et al.",
                    "year": 2024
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
    "What do they have that you lack?": [
        {
            "area": "system_design",
            "claimId": "system_design-02",
            "claim": "Vertical scaling is more cost-effective than horizontal scaling for applications that do not have very large concurrent user counts",
            "grade": "moderate",
            "boundary": "Applications below very large concurrent user counts. Untested above them",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Monolithic vs. Microservice Architecture: A Performance and Scalability Evaluation",
                    "url": "https://consensus.app/papers/details/0ee46fad63a552bbb75d588b3b25938b/?utm_source=claude_desktop",
                    "authors": "G. Blinowski et al.",
                    "year": 2022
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
    "What do they weigh most?": [
        {
            "area": "system_design",
            "claimId": "system_design-41",
            "claim": "Mature microservice teams deliberately deviate from standard decomposition advice, splitting services by resource consumption and intended deployment infrastructure rather than by business capability",
            "grade": "moderate",
            "boundary": "Mature teams. Not advice for a first migration",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "Promises and challenges of microservices: an exploratory study",
                    "url": "https://consensus.app/papers/details/35749381f0835197bff71d256a6335cb/?utm_source=claude_desktop",
                    "authors": "Yingying Wang et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-50",
            "claim": "Splitting a monolith along business capabilities is what successful teams do",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What do those predict about code smells?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-05",
            "claim": "Code review process smells (LGTM reviews, review buddies, sleeping reviews, large changesets) show little to no correlation with the level of code smells in the reviewed code",
            "grade": "moderate",
            "boundary": "Recent and thinly cited; measures code smells specifically, not defects",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Do code reviews lead to fewer code smells?",
                    "url": "https://consensus.app/papers/details/1272c90389605ac9b43b467236179a97/?utm_source=claude_desktop",
                    "authors": "Erdem Tuna et al.",
                    "year": 2024
                },
                {
                    "n": 7,
                    "title": "Towards a taxonomy of code review smells",
                    "url": "https://consensus.app/papers/details/0e04af9fc639529eab9f917849ad5cfb/?utm_source=claude_desktop",
                    "authors": "Emre Dogan et al.",
                    "year": 2021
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
    "What do toggles cost?": [
        {
            "area": "devops",
            "claimId": "devops-17",
            "claim": "Adopting feature toggles reduces average merge effort but increases the average total time needed to fix defects",
            "grade": "moderate",
            "boundary": "Measured across 949 open-source projects in 6 languages [32]. The benefit and the cost are both real and land on different metrics — this is the finding devops-07 said did not exist",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "How the adoption of feature toggles affects branch merges and defects in open-source projects?",
                    "url": "https://consensus.app/papers/details/98842ce0b07d50d0994f9b9a602030e0/?utm_source=claude_desktop",
                    "authors": "Eduardo Smil Prutchi et al.",
                    "year": 2020
                },
                {
                    "n": 7,
                    "title": "How the adoption of feature toggles correlates with branch merges and defects in open‐source projects?",
                    "url": "https://consensus.app/papers/details/353450cd63665fbb9ed500eafce95539/?utm_source=claude_desktop",
                    "authors": "Eduardo Smil Prutchi et al.",
                    "year": 2020
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-18",
            "claim": "Feature toggles accumulate as technical debt: removal lags addition, and a small fraction become permanent",
            "grade": "moderate",
            "boundary": "Consistent across Chrome [33], Python projects where 75% are removed within 49 weeks but not all [34], and Kubernetes/GitLab where removal lags additions by 35% and 13% [35]. Toggle usage patterns also measurably raise code complexity [36]",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Feature Toggles: Practitioner Practices and a Case Study",
                    "url": "https://consensus.app/papers/details/b3f2d5f0090c5a12bb3de14281d80f78/?utm_source=claude_desktop",
                    "authors": "Md Tajmilur Rahman et al.",
                    "year": 2016
                },
                {
                    "n": 34,
                    "title": "On the Removal of Feature Toggles",
                    "url": "https://consensus.app/papers/details/d85f8ed9a0e35aae9f0742db9a59a1ca/?utm_source=claude_desktop",
                    "authors": "J. Hoyos et al.",
                    "year": 2021
                },
                {
                    "n": 35,
                    "title": "Feature Toggle Dynamics in Large-Scale Systems: Prevalence, Growth, Lifespan, and Benchmarking",
                    "url": "https://consensus.app/papers/details/455d1b78018e5ffaa5c9dfba31864689/?utm_source=claude_desktop",
                    "authors": "Xhevahire Tërnava",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "Feature toggles as code: Heuristics and metrics for structuring feature toggles",
                    "url": "https://consensus.app/papers/details/d38d5ae612e75616bf71d6155b751326/?utm_source=claude_desktop",
                    "authors": "Rezvan Mahdavi-Hezaveh et al.",
                    "year": 2022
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
    "What does a per-smell count miss?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-12",
            "claim": "Interactions between co-located and coupled code smells degrade maintainability beyond the effect of the individual smells",
            "grade": "moderate",
            "boundary": "Single study, industrial setting",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "Exploring the impact of inter-smell relations on software maintainability: An empirical study",
                    "url": "https://consensus.app/papers/details/f02b16619a32570b858a351e75199cff/?utm_source=claude_desktop",
                    "authors": "A. Yamashita et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What does a realistic sequence change?": [
        {
            "area": "dsa",
            "claimId": "dsa-24",
            "claim": "Benchmarking collections with realistic sequences of calls rather than single methods reverses common results: TreeMap and LinkedHashMap outperformed HashMap in 84% of sequence-based benchmarks",
            "grade": "moderate",
            "boundary": "One tool, Java collections; directly contradicts single-method benchmarking, which is why it is worth recording rather than folding into `-20`",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "JBrainy: Micro-benchmarking Java Collections with Interference",
                    "url": "https://consensus.app/papers/details/62837d71a9495431b950dfdf98f2b658/?utm_source=claude_desktop",
                    "authors": "N. Couderc et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does a WIP limit do?": [
        {
            "area": "agile",
            "claimId": "agile-33",
            "claim": "The Kanban benefits carrying the most empirical confidence are work visibility, control of project activities, flow of work and time-to-market; organisational culture is the dominant challenge",
            "grade": "strong",
            "boundary": "These are the four benefits with the strongest aggregation confidence, not the only ones claimed. agile-35 records that negative results are largely absent, so the confidence attaching to any Kanban benefit is inflated by publication practice",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "On the benefits and challenges of using kanban in software engineering: a structured synthesis study",
                    "url": "https://consensus.app/papers/details/ef10901e768255c9883448de6d62d1a9/?utm_source=claude_desktop",
                    "authors": "Paulo Santos et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does accumulated debt affect?": [
        {
            "area": "system_design",
            "claimId": "system_design-32",
            "claim": "Technical debt measurably reduces the reliability of enterprise systems over a multi-year lifecycle",
            "grade": "moderate",
            "boundary": "Multi-year enterprise lifecycles",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Technical Debt and the Reliability of Enterprise Software Systems: A Competing Risks Analysis",
                    "url": "https://consensus.app/papers/details/9992e03904d95e9882e13efc63d5f7af/?utm_source=claude_desktop",
                    "authors": "Narayan Ramasubbu et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What does adding a second analyser cost?": [
        {
            "area": "security",
            "claimId": "security-36",
            "claim": "Combining multiple static analysers reduces the false negative rate at the cost of flagging substantially more code for review",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "An empirical study on the effectiveness of static C code analyzers for vulnerability detection",
                    "url": "https://consensus.app/papers/details/d949a357f8f35adfb99fdd50dcdf98b0/?utm_source=claude_desktop",
                    "authors": "Stephan Lipp et al.",
                    "year": 2022
                },
                {
                    "n": 31,
                    "title": "Comparison and Evaluation on Static Application Security Testing (SAST) Tools for Java",
                    "url": "https://consensus.app/papers/details/ee7e48980c0853f4beaf9666d93b4fef/?utm_source=claude_desktop",
                    "authors": "Kaixuan Li et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-52",
            "claim": "A clean static analysis run means the code has no security vulnerabilities",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does adoption usually look like?": [
        {
            "area": "agile",
            "claimId": "agile-58",
            "claim": "Most organisations adopting SAFe continue to run a mix of old and new methods and take up only a subset of the framework's practices",
            "grade": "moderate",
            "boundary": "Finnish and Irish samples. Whether partial adoption is a transitional state or a stable end state is not established",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "SAFe Adoptions in Finland: A Survey Research",
                    "url": "https://consensus.app/papers/details/f2a353878b825639a5bbe7c791e78dc1/?utm_source=claude_desktop",
                    "authors": "M. Laanti et al.",
                    "year": 2019
                },
                {
                    "n": 86,
                    "title": "Scaling Agile across the Global Organization: An Early Stage Industrial SAFe Self-Assessment",
                    "url": "https://consensus.app/papers/details/edb39e9689ef54b8827aae7d0462405a/?utm_source=claude_desktop",
                    "authors": "M. Razzak et al.",
                    "year": 2018
                }
            ]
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
    "What does an unusable policy actually cost?": [
        {
            "area": "security",
            "claimId": "security-32",
            "claim": "Unusable password policies impose measurable productivity costs and drive users into insecure workarounds",
            "grade": "strong",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "The true cost of unusable password policies: password use in the wild",
                    "url": "https://consensus.app/papers/details/e6dd7f689dfe5139a1c0250121dea01b/?utm_source=claude_desktop",
                    "authors": "P. Inglesant et al.",
                    "year": 2010
                },
                {
                    "n": 44,
                    "title": "The compliance budget: managing security behaviour in organisations",
                    "url": "https://consensus.app/papers/details/4c18bccb45dd5a28ba1cfb284139e793/?utm_source=claude_desktop",
                    "authors": "A. Beautement et al.",
                    "year": 2009
                },
                {
                    "n": 45,
                    "title": "Why we hate IT: two surveys on pre-generated and expiring passwords in an academic setting",
                    "url": "https://consensus.app/papers/details/71911f5b957a56afa8c1200b3dd45874/?utm_source=claude_desktop",
                    "authors": "Michael Farcasin et al.",
                    "year": 2015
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
    "What does atrophy produce?": [
        {
            "area": "system_design",
            "claimId": "system_design-93",
            "claim": "System atrophy stunts a system's evolution, makes it more bug-prone and disengages its developers, and it also makes new systems harder to introduce alongside it",
            "grade": "moderate",
            "boundary": "1,300 systems over 19 million changes and 25 years. An econometric study of open-source code",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Atrophy in Aging Systems: Evidence, Dynamics, and Antidote",
                    "url": "https://consensus.app/papers/details/fa4aeb3d83b258a88827cf6397b64d8e/?utm_source=claude_desktop",
                    "authors": "A. Tiwana et al.",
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
    "What does explicit partition handling allow?": [
        {
            "area": "system_design",
            "claimId": "system_design-44",
            "claim": "By handling partitions explicitly, a designer can trade off all three CAP properties rather than surrendering one of them outright",
            "grade": "strong",
            "boundary": "Designers who handle partitions explicitly",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "CAP twelve years later: How the \"rules\" have changed",
                    "url": "https://consensus.app/papers/details/fb140daceab451c69058083f02a495b8/?utm_source=claude_desktop",
                    "authors": "E. Brewer",
                    "year": 2012
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-47",
            "claim": "A distributed system must give up one of consistency, availability or partition tolerance",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does flattening measurably improve?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-32",
            "claim": "Minimising nesting reduces the time spent reading code and raises the reader's confidence in their understanding",
            "grade": "moderate",
            "boundary": "Replicated once, online then by eye tracking; the accuracy gain in finding bugs was not significant",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "An eye tracking study assessing source code readability rules for program comprehension",
                    "url": "https://consensus.app/papers/details/a873f8cd59065bbe8651b85b312f4058/?utm_source=claude_desktop",
                    "authors": "Kang-il Park et al.",
                    "year": 2024
                },
                {
                    "n": 44,
                    "title": "An Empirical Study Assessing Source Code Readability in Comprehension",
                    "url": "https://consensus.app/papers/details/daf3cb306ec3520eaf1b1a7fb3b93f1c/?utm_source=claude_desktop",
                    "authors": "John Johnson et al.",
                    "year": 2019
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
    "What does holding them not guarantee?": [
        {
            "area": "agile",
            "claimId": "agile-25",
            "claim": "Holding retrospective meetings does not by itself produce the deeper levels of reflection the practice is meant to achieve",
            "grade": "strong",
            "boundary": "Established across student and industry samples. [74] is the dissenting case, finding teams satisfied and able to implement improvements, though still reaching only single-loop learning",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Reflection in Agile Retrospectives",
                    "url": "https://consensus.app/papers/details/d66b441a04e75c2389ca716ead806073/?utm_source=claude_desktop",
                    "authors": "Yanti Andriyani et al.",
                    "year": 2017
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
    "What does its feedback mostly address?": [
        {
            "area": "security",
            "claimId": "security-48",
            "claim": "General-purpose AI code review assistants frequently miss critical vulnerability classes such as injection and cross-site scripting, and direct their feedback at style and typographical issues instead",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "GitHub's Copilot Code Review: Can AI Spot Security Flaws Before You Commit?",
                    "url": "https://consensus.app/papers/details/0c81e1e0c31f5ba79316347ea8087252/?utm_source=claude_desktop",
                    "authors": "A. Amro et al.",
                    "year": 2025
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
    "What does modular maintenance shift?": [
        {
            "area": "system_design",
            "claimId": "system_design-33",
            "claim": "Modular maintenance is markedly more effective than architectural maintenance at reducing failures caused by local errors, while increasing failures arising from the underlying platform",
            "grade": "moderate",
            "boundary": "Modular against architectural maintenance. The shift is in which failures occur, not in fewer failures",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Technical Debt and the Reliability of Enterprise Software Systems: A Competing Risks Analysis",
                    "url": "https://consensus.app/papers/details/9992e03904d95e9882e13efc63d5f7af/?utm_source=claude_desktop",
                    "authors": "Narayan Ramasubbu et al.",
                    "year": 2016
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
    "What does restructuring require to work?": [
        {
            "area": "agile",
            "claimId": "agile-40",
            "claim": "In a large-scale transformation, team interchangeability can be limited and specialisation may be required; without a common framework and sufficient training and coaching, the implementation lacks common direction",
            "grade": "moderate",
            "boundary": "The \"cooking recipe\" failure mode is independently corroborated by [85]",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Large-scale agile transformation at Ericsson: a case study",
                    "url": "https://consensus.app/papers/details/3f3fe545a09855f79c5361c27b0c222b/?utm_source=claude_desktop",
                    "authors": "M. Paasivaara et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does SAFe most reliably deliver?": [
        {
            "area": "agile",
            "claimId": "agile-54",
            "claim": "The benefits most consistently reported from SAFe adoption are transparency and visibility, and improved collaboration and dependency management between teams",
            "grade": "strong",
            "boundary": "These are perceived benefits reported by adopters. [89] measured team effectiveness directly across scaling approaches and found the choice negligible, so the perception may track the act of transforming rather than the framework itself",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Why Do Organizations Adopt Agile Scaling Frameworks?: A Survey of Practitioners",
                    "url": "https://consensus.app/papers/details/803b4941510253c9bb67a7a47db4f224/?utm_source=claude_desktop",
                    "authors": "Abheeshta Putta et al.",
                    "year": 2021
                },
                {
                    "n": 80,
                    "title": "Benefits and Challenges of Adopting SAFe - An Empirical Survey",
                    "url": "https://consensus.app/papers/details/93283663a9bf5646b51f363d6f0354ba/?utm_source=claude_desktop",
                    "authors": "Abheeshta Putta et al.",
                    "year": 2021
                },
                {
                    "n": 82,
                    "title": "Perceived Impacts of Using the Scaled Agile Framework for Large-Scale Agile Software Development",
                    "url": "https://consensus.app/papers/details/116966979009578aa9c6095ccda33142/?utm_source=claude_desktop",
                    "authors": "Tomas Gustavsson et al.",
                    "year": 2019
                },
                {
                    "n": 83,
                    "title": "SAFe Adoptions in Finland: A Survey Research",
                    "url": "https://consensus.app/papers/details/f2a353878b825639a5bbe7c791e78dc1/?utm_source=claude_desktop",
                    "authors": "M. Laanti et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does Scrum success depend on?": [
        {
            "area": "agile",
            "claimId": "agile-13",
            "claim": "Success at Scrum depends on team maturity, on team composition (full allocation, low turnover, required skills, self-management), on Scrum values, on all three roles, and on holding all the events",
            "grade": "moderate",
            "boundary": "Perceived success self-reported by 182 team members, with no outcome measure. [89] suggests the framework wrapper matters less than the team-level factors this claim lists",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Mastering scrum with a focus on team maturity and key components of scrum",
                    "url": "https://consensus.app/papers/details/f0c1a2c9c9da5b69bdfee68c989d9e24/?utm_source=claude_desktop",
                    "authors": "M. Kadenic et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does self-service buy them?": [
        {
            "area": "devops",
            "claimId": "devops-14",
            "claim": "In software teams, autonomy increases psychological safety, and psychological safety has a positive effect on both team reflexivity and team performance",
            "grade": "moderate",
            "boundary": "Two halves with different standing. The psychological-safety-to-performance link is strong and general — see devops-19. The autonomy antecedent is contested against [13]",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Psychological Safety in Agile Software Development Teams: Work Design Antecedents and Performance Consequences",
                    "url": "https://consensus.app/papers/details/9e975470d49550848f79e955dbb60582/?utm_source=claude_desktop",
                    "authors": "M. Buvik et al.",
                    "year": 2021
                },
                {
                    "n": 42,
                    "title": "Psychological safety in software workplaces: A systematic literature review",
                    "url": "https://consensus.app/papers/details/2c9636071f4456cea743613d31444f1d/?utm_source=claude_desktop",
                    "authors": "Beatriz Santana et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does shortening it trade against?": [
        {
            "area": "devops",
            "claimId": "devops-22",
            "claim": "Reducing continuous-integration build duration and reducing build breakage can trade off against each other",
            "grade": "moderate",
            "boundary": "Across 924,616 builds in 588 projects, nearly a third showed one measure sacrificed for the other; actions taken to fix breakages increase duration without guaranteeing passing builds [23]. Bounds the \"speed and stability rise together\" story in devops-01 at the build level, where the trade-off is real. CI practices can also introduce constraints that hurt cycle time [46]",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Studying the Interplay Between the Durations and Breakages of Continuous Integration Builds",
                    "url": "https://consensus.app/papers/details/50cc2dc0ba10571fbadd04bdb6434e9b/?utm_source=claude_desktop",
                    "authors": "T. A. Ghaleb et al.",
                    "year": 2023
                },
                {
                    "n": 46,
                    "title": "Uncovering the Benefits and Challenges of Continuous Integration Practices",
                    "url": "https://consensus.app/papers/details/d8b765ef358f59708eee6a3a606ee9d9/?utm_source=claude_desktop",
                    "authors": "Omar Elazhary et al.",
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
    "What does sustained refactoring do?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-16",
            "claim": "A sustained refactoring period significantly improves maintainability even though single refactorings make little difference and sometimes decrease it",
            "grade": "moderate",
            "boundary": "One industrial programme; the aggregate effect is what was measured, not any single change",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Empirical study on refactoring large-scale industrial systems and its effects on maintainability",
                    "url": "https://consensus.app/papers/details/92a404a7008a516b94d124498e86c0ab/?utm_source=claude_desktop",
                    "authors": "Gábor Szoke et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does that assumption miss?": [
        {
            "area": "frontend",
            "claimId": "frontend-14",
            "claim": "The effect of delay is moderated rather than uniform: familiarity with the site, site breadth, task type and device all change how much a given delay costs",
            "grade": "strong",
            "boundary": "Replicated across controlled experiments and one real e-commerce platform; mobile users and fast navigators are the more sensitive groups",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "On Latency of E-Commerce Platforms",
                    "url": "https://consensus.app/papers/details/d33d9550af3d562ba2bbe4ceb8e2834a/?utm_source=claude_desktop",
                    "authors": "Marcus Basalla et al.",
                    "year": 2021
                },
                {
                    "n": 23,
                    "title": "Web Site Delays: How Tolerant are Users?",
                    "url": "https://consensus.app/papers/details/ee7d76e7deae537ba3425bcd983e26cb/?utm_source=claude_desktop",
                    "authors": "D. Galletta et al.",
                    "year": 2004
                },
                {
                    "n": 24,
                    "title": "When the Wait Isn't So Bad: The Interacting Effects of Website Delay, Familiarity, and Breadth",
                    "url": "https://consensus.app/papers/details/e0074f584683575588096b4a652361a2/?utm_source=claude_desktop",
                    "authors": "D. Galletta et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "What does that budget miss?": [
        {
            "area": "system_design",
            "claimId": "system_design-13",
            "claim": "A microservice migration is a long-running organisational change rather than a technical one, and a large share of the work is building supporting infrastructure and changing how software is developed",
            "grade": "strong",
            "boundary": "Large organisational migrations. Not a single service extraction",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "An empirical study of the systemic and technical migration towards microservices",
                    "url": "https://consensus.app/papers/details/5ef048dcd8865c05bdc30ffc0dfaad4f/?utm_source=claude_desktop",
                    "authors": "Hamdy Michael Ayas et al.",
                    "year": 2023
                },
                {
                    "n": 43,
                    "title": "A Cross-Company Ethnographic Study on Software Teams for DevOps and Microservices: Organization, Benefits, and Issues",
                    "url": "https://consensus.app/papers/details/05bd03d8efab578f957a21a8625cc6c8/?utm_source=claude_desktop",
                    "authors": "Xin Zhou et al.",
                    "year": 2022
                },
                {
                    "n": 44,
                    "title": "Migrating Towards Microservice Architectures: An Industrial Survey",
                    "url": "https://consensus.app/papers/details/9b4e4529708f531697184a9e28ba4daf/?utm_source=claude_desktop",
                    "authors": "Paolo Di Francesco et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does that buy you?": [
        {
            "area": "system_design",
            "claimId": "system_design-44",
            "claim": "By handling partitions explicitly, a designer can trade off all three CAP properties rather than surrendering one of them outright",
            "grade": "strong",
            "boundary": "Designers who handle partitions explicitly",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "CAP twelve years later: How the \"rules\" have changed",
                    "url": "https://consensus.app/papers/details/fb140daceab451c69058083f02a495b8/?utm_source=claude_desktop",
                    "authors": "E. Brewer",
                    "year": 2012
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
            "area": "agile",
            "claimId": "agile-49",
            "claim": "Team autonomy and agile communication contribute to psychological empowerment, which produces innovative team behaviour, which in turn affects project performance",
            "grade": "moderate",
            "boundary": "Autonomy as a factor is independently corroborated by [15] and [17]",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Agile practices and performance: Examining the role of psychological empowerment",
                    "url": "https://consensus.app/papers/details/e4493a0cf78b5774b5b9fd2c05600fce/?utm_source=claude_desktop",
                    "authors": "Mohsin Malik et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does that count overstate?": [
        {
            "area": "security",
            "claimId": "security-12",
            "claim": "A substantial share of security concerns raised in code review are merely acknowledged or left unfixed over disagreement about the solution, so identification in review does not imply remediation",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Toward effective secure code reviews: an empirical study of security-related coding weaknesses",
                    "url": "https://consensus.app/papers/details/e87b4a26705f576bba777e403bdb4ffa/?utm_source=claude_desktop",
                    "authors": "Wachiraphan Charoenwet et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Security Defect Detection via Code Review: A Study of the OpenStack and Qt Communities",
                    "url": "https://consensus.app/papers/details/840c621615cf5fab9d8d81b804cc15e6/?utm_source=claude_desktop",
                    "authors": "Jiaxin Yu et al.",
                    "year": 2023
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
    "What does that imply?": [
        {
            "area": "system_design",
            "claimId": "system_design-20",
            "claim": "Consistency requirements are per-operation rather than per-system in practice, and production applications use several levels within one deployment",
            "grade": "moderate",
            "boundary": "Production applications on stores that offer tunable levels",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Tunable Consistency in MongoDB",
                    "url": "https://consensus.app/papers/details/b66dd6662a9a5a93a6ddb6af84fe3dda/?utm_source=claude_desktop",
                    "authors": "William Schultz et al.",
                    "year": 2019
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
    "What does that misalignment cost?": [
        {
            "area": "system_design",
            "claimId": "system_design-31",
            "claim": "Misalignment between architectural structure and organisational structure worsens technical debt accumulation in microservice systems",
            "grade": "moderate",
            "boundary": "Microservice systems where structure and organisation were compared",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "The Technical Debt Gamble: A Case Study on Technical Debt in a Large-Scale Industrial Microservice Architecture",
                    "url": "https://consensus.app/papers/details/83ee158d57da5066ab931169f3835b74/?utm_source=claude_desktop",
                    "authors": "Klara Borowa et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does that mismatch produce?": [
        {
            "area": "system_design",
            "claimId": "system_design-31",
            "claim": "Misalignment between architectural structure and organisational structure worsens technical debt accumulation in microservice systems",
            "grade": "moderate",
            "boundary": "Microservice systems where structure and organisation were compared",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "The Technical Debt Gamble: A Case Study on Technical Debt in a Large-Scale Industrial Microservice Architecture",
                    "url": "https://consensus.app/papers/details/83ee158d57da5066ab931169f3835b74/?utm_source=claude_desktop",
                    "authors": "Klara Borowa et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does that not establish?": [
        {
            "area": "system_design",
            "claimId": "system_design-84",
            "claim": "A newly published autoscaling policy is seldom compared against the state of the art, and relative performance differs by workload, so a policy's reported advantage does not transfer",
            "grade": "moderate",
            "boundary": "Workflow workloads across seven policies. The criticism is of the evaluation practice as much as of the policies",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "An Experimental Performance Evaluation of Autoscalers for Complex Workflows",
                    "url": "https://consensus.app/papers/details/9c43458513bd5681960a97bac4d1907e/?utm_source=claude_desktop",
                    "authors": "A. Ilyushkin et al.",
                    "year": 2018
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
    "What does that number miss?": [
        {
            "area": "system_design",
            "claimId": "system_design-62",
            "claim": "Measured technical debt and self-admitted technical debt differ significantly in amount, so a tool reading alone misstates what a system owes",
            "grade": "moderate",
            "boundary": "Fourteen production-grade products. Tools are strong on low-level rule violations and weak on higher-level design decisions",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "The Gap between the Admitted and the Measured Technical Debt: An Empirical Study",
                    "url": "https://consensus.app/papers/details/3042e2f8c38551248f322e11ba2f374b/?utm_source=claude_desktop",
                    "authors": "Luka Pavlič et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-61",
            "claim": "A technical debt tool tells you how much debt the system actually has",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does that ordering miss?": [
        {
            "area": "security",
            "claimId": "security-15",
            "claim": "Developers' perceived frequency of a vulnerability class is not associated with its perceived impact, so prioritising by how often something is seen can miss high-impact classes",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "An Empirical Study of Security Smells in Python Applications: Identification, Impact, and Mitigation Practices",
                    "url": "https://consensus.app/papers/details/c71e0cba43d550239c801675f04c6b62/?utm_source=claude_desktop",
                    "authors": "R. Almutairi et al.",
                    "year": 2026
                }
            ]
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
    "What does that pattern cost?": [
        {
            "area": "system_design",
            "claimId": "system_design-27",
            "claim": "Architectural technical debt accumulates constantly and unavoidably, and refactoring is typically triggered reactively by a delivery crisis rather than planned",
            "grade": "moderate",
            "boundary": "Industrial multiple-case study. \"Unavoidable\" is observed rather than proven",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Investigating Architectural Technical Debt accumulation and refactoring over time: A multiple-case study",
                    "url": "https://consensus.app/papers/details/6d95b4440b2556dd9999c009fb0bb636/?utm_source=claude_desktop",
                    "authors": "A. Martini et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What does that plan miss?": [
        {
            "area": "system_design",
            "claimId": "system_design-13",
            "claim": "A microservice migration is a long-running organisational change rather than a technical one, and a large share of the work is building supporting infrastructure and changing how software is developed",
            "grade": "strong",
            "boundary": "Large organisational migrations. Not a single service extraction",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "An empirical study of the systemic and technical migration towards microservices",
                    "url": "https://consensus.app/papers/details/5ef048dcd8865c05bdc30ffc0dfaad4f/?utm_source=claude_desktop",
                    "authors": "Hamdy Michael Ayas et al.",
                    "year": 2023
                },
                {
                    "n": 43,
                    "title": "A Cross-Company Ethnographic Study on Software Teams for DevOps and Microservices: Organization, Benefits, and Issues",
                    "url": "https://consensus.app/papers/details/05bd03d8efab578f957a21a8625cc6c8/?utm_source=claude_desktop",
                    "authors": "Xin Zhou et al.",
                    "year": 2022
                },
                {
                    "n": 44,
                    "title": "Migrating Towards Microservice Architectures: An Industrial Survey",
                    "url": "https://consensus.app/papers/details/9b4e4529708f531697184a9e28ba4daf/?utm_source=claude_desktop",
                    "authors": "Paolo Di Francesco et al.",
                    "year": 2018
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
    "What does that predict about culture?": [
        {
            "area": "security",
            "claimId": "security-09",
            "claim": "Security practice and security culture do not reliably correlate: organisations with strong secure-coding practice can still have weak secure-coding culture",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Measuring Secure Coding Practice and Culture: A Finger Pointing at the Moon is not the Moon",
                    "url": "https://consensus.app/papers/details/3d29c6c62d75501b955ef1d3bbef8849/?utm_source=claude_desktop",
                    "authors": "Ita Ryan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does that ranking omit?": [
        {
            "area": "system_design",
            "claimId": "system_design-05",
            "claim": "Maintainability and scalability are consistently ranked by practitioners as the dominant motivations for migrating to microservices, ahead of performance",
            "grade": "strong",
            "boundary": "What practitioners say motivated them, not what the migration delivered, which is `-06`",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Processes, Motivations, and Issues for Migrating to Microservices Architectures: An Empirical Investigation",
                    "url": "https://consensus.app/papers/details/09ffec8f82ed5affa4c552e677e84374/?utm_source=claude_desktop",
                    "authors": "D. Taibi et al.",
                    "year": 2017
                },
                {
                    "n": 44,
                    "title": "Migrating Towards Microservice Architectures: An Industrial Survey",
                    "url": "https://consensus.app/papers/details/9b4e4529708f531697184a9e28ba4daf/?utm_source=claude_desktop",
                    "authors": "Paolo Di Francesco et al.",
                    "year": 2018
                },
                {
                    "n": 45,
                    "title": "Insights on Microservice Architecture Through the Eyes of Industry Practitioners",
                    "url": "https://consensus.app/papers/details/a722f92bbf0754978766ee9f1512b18f/?utm_source=claude_desktop",
                    "authors": "Vinicius L. Nogueira et al.",
                    "year": 2024
                },
                {
                    "n": 46,
                    "title": "Are we speaking the industry language? The practice and literature of modernizing legacy systems with microservices",
                    "url": "https://consensus.app/papers/details/d1578f4382be50e9a74c2d46ce359301/?utm_source=claude_desktop",
                    "authors": "T. Colanzi et al.",
                    "year": 2021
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
    "What does that rating fail to predict?": [
        {
            "area": "dsa",
            "claimId": "dsa-30",
            "claim": "Self-rated experience does not correlate with actual performance on comprehension tasks, although confidence in a specific answer does track its correctness",
            "grade": "moderate",
            "boundary": "Aggregated across several student experiments, on model comprehension rather than algorithm tasks; it matters here because self-rated experience is what most tier placement rests on",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Reliability of self-rated experience and confidence as predictors for student performance in software engineering",
                    "url": "https://consensus.app/papers/details/7ee6fbc57b3f5921916c99a1ee46d96f/?utm_source=claude_desktop",
                    "authors": "Marian Daun et al.",
                    "year": 2021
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
    "What does that skip?": [
        {
            "area": "system_design",
            "claimId": "system_design-68",
            "claim": "Scaling out carries much lower overhead than scaling up, while scaling up is the more cost-effective way to sustain a heavier sustained workload",
            "grade": "moderate",
            "boundary": "Five benchmarks on one IaaS platform. The crossover is set by workload pattern and utilisation rate, not by instance count",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Cloud Performance Modeling with Benchmark Evaluation of Elastic Scaling Strategies",
                    "url": "https://consensus.app/papers/details/cfa12be51f745bb0b3e121cec271ad0d/?utm_source=claude_desktop",
                    "authors": "K. Hwang et al.",
                    "year": 2015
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
    "What does that trade?": [
        {
            "area": "system_design",
            "claimId": "system_design-33",
            "claim": "Modular maintenance is markedly more effective than architectural maintenance at reducing failures caused by local errors, while increasing failures arising from the underlying platform",
            "grade": "moderate",
            "boundary": "Modular against architectural maintenance. The shift is in which failures occur, not in fewer failures",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Technical Debt and the Reliability of Enterprise Software Systems: A Competing Risks Analysis",
                    "url": "https://consensus.app/papers/details/9992e03904d95e9882e13efc63d5f7af/?utm_source=claude_desktop",
                    "authors": "Narayan Ramasubbu et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What does that waste?": [
        {
            "area": "system_design",
            "claimId": "system_design-86",
            "claim": "Releasing a surplus instance immediately wastes the rest of its billing period, and quarantining it until that period ends cut rental cost by about 7 percent",
            "grade": "moderate",
            "boundary": "Simulation of web application autoscaling under per-period billing. The gain depends on the billing granularity",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Auto-scaling web applications in clouds: A cost-aware approach",
                    "url": "https://consensus.app/papers/details/5f39cdab98f358b5a5f31b2277fd2a93/?utm_source=claude_desktop",
                    "authors": "M. Aslanpour et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does the atrophy do?": [
        {
            "area": "system_design",
            "claimId": "system_design-93",
            "claim": "System atrophy stunts a system's evolution, makes it more bug-prone and disengages its developers, and it also makes new systems harder to introduce alongside it",
            "grade": "moderate",
            "boundary": "1,300 systems over 19 million changes and 25 years. An econometric study of open-source code",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Atrophy in Aging Systems: Evidence, Dynamics, and Antidote",
                    "url": "https://consensus.app/papers/details/fa4aeb3d83b258a88827cf6397b64d8e/?utm_source=claude_desktop",
                    "authors": "A. Tiwana et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does the audit result tell you?": [
        {
            "area": "security",
            "claimId": "security-10",
            "claim": "Compliance with an industry security standard is not equivalent to being secure, and adherence alone does not prevent exploitable flaws",
            "grade": "strong",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Security versus Compliance: An Empirical Study of the Impact of Industry Standards Compliance on Application Security",
                    "url": "https://consensus.app/papers/details/384010011d4c517592ae0d118bde391b/?utm_source=claude_desktop",
                    "authors": "H. Stewart",
                    "year": 2022
                },
                {
                    "n": 38,
                    "title": "Mandatory Standards and Organizational Information Security",
                    "url": "https://consensus.app/papers/details/89b52e1ad749582a956e07678b1e482a/?utm_source=claude_desktop",
                    "authors": "Chul-Ho Lee et al.",
                    "year": 2016
                },
                {
                    "n": 39,
                    "title": "Health-Care Security Strategies for Data Protection and Regulatory Compliance",
                    "url": "https://consensus.app/papers/details/60c9e9aa41235726a62d3b0ec54630b6/?utm_source=claude_desktop",
                    "authors": "Juhee Kwon et al.",
                    "year": 2013
                },
                {
                    "n": 40,
                    "title": "Beyond the Firewall: A Critical Analysis of Payment Card Industry Data Security Standard",
                    "url": "https://consensus.app/papers/details/48111f7466465e51b7ac4fabcda295d0/?utm_source=claude_desktop",
                    "authors": "Faith Tinonetsana et al.",
                    "year": 2026
                },
                {
                    "n": 41,
                    "title": "Examining Differences between Companies that are Compliant and Have Experienced a Data Breach",
                    "url": "https://consensus.app/papers/details/7a103834253958c7855922951dd8154b/?utm_source=claude_desktop",
                    "authors": "É. David",
                    "year": 2026
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-50",
            "claim": "Passing a security compliance audit means the system is secure",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the B-tree win?": [
        {
            "area": "dsa",
            "claimId": "dsa-27",
            "claim": "Array-based lists outperform linked lists for sequential access by roughly an order of magnitude, because of spatial locality rather than operation count",
            "grade": "moderate",
            "boundary": "Measured on 1998 hardware and again in cache-conscious STL work reporting 5x to 10x faster traversals; the direction is stable across decades, the multiplier is not a constant to quote",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "RIP Linked List",
                    "url": "https://consensus.app/papers/details/21e4352ec4ab5540886a0618af2a6dc3/?utm_source=claude_desktop",
                    "authors": "B. Sonntag et al.",
                    "year": 2023
                },
                {
                    "n": 30,
                    "title": "Graph and Hashing Algorithms for Modern Architectures: Design and Performance",
                    "url": "https://consensus.app/papers/details/cf362e0e1bd3583fae72a65e5fded360/?utm_source=claude_desktop",
                    "authors": "John R. Black et al.",
                    "year": 1998
                },
                {
                    "n": 31,
                    "title": "Lists revisited: Cache-conscious STL lists",
                    "url": "https://consensus.app/papers/details/a66e986a9bea501e99f2b072fc83394c/?utm_source=claude_desktop",
                    "authors": "Leonor Frias et al.",
                    "year": 2009
                }
            ]
        },
        {
            "area": "dsa",
            "claimId": "dsa-28",
            "claim": "Asymptotic complexity identifies which of two implementations will run faster on real input",
            "grade": "folklore",
            "boundary": "This is the practical inference, not the mathematics, and it is the inference the measurements contradict. Structures with the lowest big O are not always the best performing, rankings invert across architectures, and the benchmark harness alone can move reported results by 10x to 100x. **Nothing here disputes the asymptotics.** The claim being graded is that they answer the question a developer is actually asking",
            "role": "distractor",
            "sources": [
                {
                    "n": 23,
                    "title": "Data structures for non-dominated sets: implementations and empirical assessment of two decades of advances",
                    "url": "https://consensus.app/papers/details/bc945a290ede5609bb5f82d318a74e4f/?utm_source=claude_desktop",
                    "authors": "J. Fieldsend",
                    "year": 2020
                },
                {
                    "n": 26,
                    "title": "Performance Anomalies in Concurrent Data Structure Microbenchmarks",
                    "url": "https://consensus.app/papers/details/85150846925559988ae1c0e80eecbadb/?utm_source=claude_desktop",
                    "authors": "Rosina F. Kharal et al.",
                    "year": 2022
                },
                {
                    "n": 27,
                    "title": "JBrainy: Micro-benchmarking Java Collections with Interference",
                    "url": "https://consensus.app/papers/details/62837d71a9495431b950dfdf98f2b658/?utm_source=claude_desktop",
                    "authors": "N. Couderc et al.",
                    "year": 2020
                },
                {
                    "n": 29,
                    "title": "RIP Linked List",
                    "url": "https://consensus.app/papers/details/21e4352ec4ab5540886a0618af2a6dc3/?utm_source=claude_desktop",
                    "authors": "B. Sonntag et al.",
                    "year": 2023
                },
                {
                    "n": 30,
                    "title": "Graph and Hashing Algorithms for Modern Architectures: Design and Performance",
                    "url": "https://consensus.app/papers/details/cf362e0e1bd3583fae72a65e5fded360/?utm_source=claude_desktop",
                    "authors": "John R. Black et al.",
                    "year": 1998
                }
            ]
        }
    ],
    "What does the benchmark show?": [
        {
            "area": "system_design",
            "claimId": "system_design-18",
            "claim": "Coordinating read and write consistency settings together can minimise latency while still guaranteeing strong consistency, so the cost is a function of configuration rather than a fixed price",
            "grade": "moderate",
            "boundary": "Per-workload tuning with read and write settings coordinated. The floor stays above eventual consistency",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Interplaying Cassandra NoSQL Consistency and Performance: A Benchmarking Approach",
                    "url": "https://consensus.app/papers/details/efbb073bfbab58ae8f88180e007b6606/?utm_source=claude_desktop",
                    "authors": "A. Gorbenko et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the case study show?": [
        {
            "area": "system_design",
            "claimId": "system_design-08",
            "claim": "Migration effort and performance cost are already significant at the intermediate step of a modular monolith, before any move to separate services",
            "grade": "moderate",
            "boundary": "One case study of the modular monolith step",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Stepwise Migration of a Monolith to a Microservices Architecture: Performance and Migration Effort Evaluation",
                    "url": "https://consensus.app/papers/details/ad7335f16c1559b792c5a9486071d303/?utm_source=claude_desktop",
                    "authors": "Diogo Faustino et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the choice affect?": [
        {
            "area": "system_design",
            "claimId": "system_design-65",
            "claim": "Existing debt raises the propensity of developers to introduce new debt: working in a high-debt system makes them more likely to reimplement rather than reuse and to introduce new smells",
            "grade": "moderate",
            "boundary": "Controlled experiment with 29 developers extending existing systems. Broken windows, demonstrated causally rather than correlationally",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "The broken windows theory applies to technical debt",
                    "url": "https://consensus.app/papers/details/2debf3e378cf58a8a9c2e91fcac0bce8/?utm_source=claude_desktop",
                    "authors": "William Levén et al.",
                    "year": 2022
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
    "What does the comparison evidence show?": [
        {
            "area": "agile",
            "claimId": "agile-43",
            "claim": "Large-scale agile methods have not been compared against each other on empirical evidence until recently, and the literature emphasises the practices of commercial frameworks at the expense of their underlying principles",
            "grade": "strong",
            "boundary": "Partly superseded. [89] is the cross-method empirical comparison this claim says was missing, and it finds the differences between methods negligible",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Comparing Methods for Large-Scale Agile Software Development: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/b8499e5b9939500c9e6312159b24d89d/?utm_source=claude_desktop",
                    "authors": "Henry Edison et al.",
                    "year": 2022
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
    "What does the debt affect?": [
        {
            "area": "system_design",
            "claimId": "system_design-32",
            "claim": "Technical debt measurably reduces the reliability of enterprise systems over a multi-year lifecycle",
            "grade": "moderate",
            "boundary": "Multi-year enterprise lifecycles",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Technical Debt and the Reliability of Enterprise Software Systems: A Competing Risks Analysis",
                    "url": "https://consensus.app/papers/details/9992e03904d95e9882e13efc63d5f7af/?utm_source=claude_desktop",
                    "authors": "Narayan Ramasubbu et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What does the evidence advise?": [
        {
            "area": "system_design",
            "claimId": "system_design-54",
            "claim": "Design patterns in practice impact several quality attributes negatively during maintenance and evolution, against the belief that they improve quality",
            "grade": "moderate",
            "boundary": "Measured on quality attributes in maintenance and evolution, not on the design problem the pattern solves",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Do Design Patterns Impact Software Quality Positively?",
                    "url": "https://consensus.app/papers/details/78817a591e8d593b830f6ad9fc7d0181/?utm_source=claude_desktop",
                    "authors": "F. Khomh et al.",
                    "year": 2008
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-53",
            "claim": "Applying a design pattern improves the quality of the code it touches",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the evidence base contain?": [
        {
            "area": "security",
            "claimId": "security-41",
            "claim": "No direct causal evidence exists that threat modelling improves the security of a shipped application, across a review of 109 white and grey literature sources; the absence of evidence is not itself evidence of ineffectiveness",
            "grade": "strong",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "A Multivocal Literature Review on the Effectiveness of Security Threat Modeling",
                    "url": "https://consensus.app/papers/details/2ac266a09c515457ade3405a67d8a294/?utm_source=claude_desktop",
                    "authors": "Anh-Duy Tran et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-54",
            "claim": "Threat modelling has been shown to reduce vulnerabilities in shipped software",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the evidence favour?": [
        {
            "area": "devops",
            "claimId": "devops-06",
            "claim": "Developing on mainline (via feature toggles, or branch by abstraction for larger changes) is more suited to continuous delivery than branch-by-feature workflows",
            "grade": "moderate",
            "boundary": "The corroborating evidence is about branch isolation rather than mainline specifically — see devops-20. What is supported is that long-lived isolation is costly; that mainline is the best answer to it is argued from literature [6], not measured",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Branching Strategies for Developing New Features within the Context of Continuous Delivery",
                    "url": "https://consensus.app/papers/details/98e56c41101b5c2ca31eaf62f6bc0205/?utm_source=claude_desktop",
                    "authors": "K. Schneid",
                    "year": 2017
                },
                {
                    "n": 37,
                    "title": "An empirical investigation into merge conflicts and their effect on software quality",
                    "url": "https://consensus.app/papers/details/517de64c8e7355238a9efbf21e7f0dac/?utm_source=claude_desktop",
                    "authors": "Caius Brindescu et al.",
                    "year": 2019
                },
                {
                    "n": 38,
                    "title": "On the Nature of Merge Conflicts: A Study of 2,731 Open Source Java Projects Hosted by GitHub",
                    "url": "https://consensus.app/papers/details/97a50c7cd26a58f2a2b49b274bed52e1/?utm_source=claude_desktop",
                    "authors": "Gleiph Ghiotto et al.",
                    "year": 2020
                },
                {
                    "n": 39,
                    "title": "Factors that Affect Merge Conflicts: A Software Developers’ Perspective",
                    "url": "https://consensus.app/papers/details/8db1e83206435ec39700a89aec2447f3/?utm_source=claude_desktop",
                    "authors": "Catarina Costa et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-20",
            "claim": "Merge conflicts are frequent, the code involved is substantially more defect-prone, and branch isolation time is the factor practitioners most associate with conflicts",
            "grade": "strong",
            "boundary": "Roughly 1 in 5 merges conflict, and conflicted code is twice as likely to carry a bug — 26x when manual resolution is needed [37]; 10–20% conflict rate across 2,731 projects [38]; practitioners name isolation duration and communication as the leading factors [39]",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "An empirical investigation into merge conflicts and their effect on software quality",
                    "url": "https://consensus.app/papers/details/517de64c8e7355238a9efbf21e7f0dac/?utm_source=claude_desktop",
                    "authors": "Caius Brindescu et al.",
                    "year": 2019
                },
                {
                    "n": 38,
                    "title": "On the Nature of Merge Conflicts: A Study of 2,731 Open Source Java Projects Hosted by GitHub",
                    "url": "https://consensus.app/papers/details/97a50c7cd26a58f2a2b49b274bed52e1/?utm_source=claude_desktop",
                    "authors": "Gleiph Ghiotto et al.",
                    "year": 2020
                },
                {
                    "n": 39,
                    "title": "Factors that Affect Merge Conflicts: A Software Developers’ Perspective",
                    "url": "https://consensus.app/papers/details/8db1e83206435ec39700a89aec2447f3/?utm_source=claude_desktop",
                    "authors": "Catarina Costa et al.",
                    "year": 2021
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
    "What does the evidence report?": [
        {
            "area": "devops",
            "claimId": "devops-02",
            "claim": "Mature CI/CD implementation increases deployment frequency, reduces lead time, and improves system stability through a lower change failure rate",
            "grade": "moderate",
            "boundary": "The direction is corroborated by industrial measurement [20], [21], [22] and by continuous-deployment studies at scale [18], [19]; the specific four-metric DORA formulation still rests on a 0-citation source [2]",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Redefining Speed and Stability: A Meta Analysis of CI/CD Performance through DORA Metrics",
                    "url": "https://consensus.app/papers/details/85b4f1c5b7a252599872cdfc13f78f24/?utm_source=claude_desktop",
                    "authors": "Sugianto Universitas Jayabaya",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "Continuous Deployment at Facebook and OANDA",
                    "url": "https://consensus.app/papers/details/f0fa2281285553bc801876a3b271eb81/?utm_source=claude_desktop",
                    "authors": "T. Savor et al.",
                    "year": 2016
                },
                {
                    "n": 19,
                    "title": "Continuous deployment of mobile software at facebook (showcase)",
                    "url": "https://consensus.app/papers/details/42e1ade6041c5063889e72ddf94efcd5/?utm_source=claude_desktop",
                    "authors": "Chuck Rossi et al.",
                    "year": 2016
                },
                {
                    "n": 20,
                    "title": "On the importance of CI/CD practices for database applications",
                    "url": "https://consensus.app/papers/details/b9d9e0482c0a5dd2a34e48c54caa0338/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2024
                },
                {
                    "n": 21,
                    "title": "Measuring the Benefits of CI/CD Practices for Database Application Development",
                    "url": "https://consensus.app/papers/details/1aad60920f2454f388c5440ad4fd3985/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2023
                },
                {
                    "n": 22,
                    "title": "DevOps Capabilities, Practices, and Challenges: Insights from a Case Study",
                    "url": "https://consensus.app/papers/details/d908285b5a2e53929c4c3ce19c57598d/?utm_source=claude_desktop",
                    "authors": "Mali Senapathi et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the evidence require?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-28",
            "claim": "There is no universal quality model: the design-measure-to-fault-proneness relationship holds in broad shape across systems but must be calibrated locally",
            "grade": "moderate",
            "boundary": "Replicated case studies, one research group",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Replicated Case Studies for Investigating Quality Factors in Object-Oriented Designs",
                    "url": "https://consensus.app/papers/details/cfe782ff77315986af5f80bb817e78dc/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 2001
                }
            ]
        }
    ],
    "What does the evidence say about alternatives?": [
        {
            "area": "agile",
            "claimId": "agile-22",
            "claim": "Planning Poker, the Bucket System and Affinity Estimation do not differ significantly in accuracy, but the latter two take about half the time",
            "grade": "moderate",
            "boundary": "Student teams on a three-week project. The efficiency difference is the more robust half; the accuracy equivalence rests on a small sample",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Agile Effort Estimation: Comparing the Accuracy and Efficiency of Planning Poker, Bucket System, and Affinity Estimation methods",
                    "url": "https://consensus.app/papers/details/c67a8162c9a45a2ba6542c4af1d5c126/?utm_source=claude_desktop",
                    "authors": "Marko Pozenel et al.",
                    "year": 2023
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
    "What does the evidence say?": [
        {
            "area": "system_design",
            "claimId": "system_design-02",
            "claim": "Vertical scaling is more cost-effective than horizontal scaling for applications that do not have very large concurrent user counts",
            "grade": "moderate",
            "boundary": "Applications below very large concurrent user counts. Untested above them",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Monolithic vs. Microservice Architecture: A Performance and Scalability Evaluation",
                    "url": "https://consensus.app/papers/details/0ee46fad63a552bbb75d588b3b25938b/?utm_source=claude_desktop",
                    "authors": "G. Blinowski et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the evidence show?": [
        {
            "area": "system_design",
            "claimId": "system_design-54",
            "claim": "Design patterns in practice impact several quality attributes negatively during maintenance and evolution, against the belief that they improve quality",
            "grade": "moderate",
            "boundary": "Measured on quality attributes in maintenance and evolution, not on the design problem the pattern solves",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Do Design Patterns Impact Software Quality Positively?",
                    "url": "https://consensus.app/papers/details/78817a591e8d593b830f6ad9fc7d0181/?utm_source=claude_desktop",
                    "authors": "F. Khomh et al.",
                    "year": 2008
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-53",
            "claim": "Applying a design pattern improves the quality of the code it touches",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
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
    "What does the evidence suggest?": [
        {
            "area": "system_design",
            "claimId": "system_design-94",
            "claim": "Small increments of modularity as a system evolves are a powerful antidote to atrophy, but the antidote loses potency as the system ages, so architectural improvement slows atrophy without stopping it",
            "grade": "moderate",
            "boundary": "The same 25-year corpus. The authors' conclusion is that organisations must plan to retire systems rather than expect to maintain them indefinitely",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Atrophy in Aging Systems: Evidence, Dynamics, and Antidote",
                    "url": "https://consensus.app/papers/details/fa4aeb3d83b258a88827cf6397b64d8e/?utm_source=claude_desktop",
                    "authors": "A. Tiwana et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-95",
            "claim": "Refactoring the architecture of an aging system will arrest its decay",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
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
            "area": "system_design",
            "claimId": "system_design-04",
            "claim": "The benefits smaller organisations expect from microservice migration, extrapolated from large-platform case studies, are not supported by the evidence for systems that can still be scaled vertically",
            "grade": "moderate",
            "boundary": "Organisations that can still scale vertically. Says nothing about platforms that cannot",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Monolithic vs. Microservice Architecture: A Performance and Scalability Evaluation",
                    "url": "https://consensus.app/papers/details/0ee46fad63a552bbb75d588b3b25938b/?utm_source=claude_desktop",
                    "authors": "G. Blinowski et al.",
                    "year": 2022
                },
                {
                    "n": 39,
                    "title": "No Free Lunch: Microservice Practices Reconsidered in Industry",
                    "url": "https://consensus.app/papers/details/55b81d1c96785c67a97b2a6e2cf6465c/?utm_source=claude_desktop",
                    "authors": "Qilin Xiang et al.",
                    "year": 2021
                },
                {
                    "n": 40,
                    "title": "Microservices in Industry: Insights into Technologies, Characteristics, and Software Quality",
                    "url": "https://consensus.app/papers/details/2c505837bdfa5642aa78dcd4293eca56/?utm_source=claude_desktop",
                    "authors": "J. Bogner et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does the experiment predict?": [
        {
            "area": "system_design",
            "claimId": "system_design-65",
            "claim": "Existing debt raises the propensity of developers to introduce new debt: working in a high-debt system makes them more likely to reimplement rather than reuse and to introduce new smells",
            "grade": "moderate",
            "boundary": "Controlled experiment with 29 developers extending existing systems. Broken windows, demonstrated causally rather than correlationally",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "The broken windows theory applies to technical debt",
                    "url": "https://consensus.app/papers/details/2debf3e378cf58a8a9c2e91fcac0bce8/?utm_source=claude_desktop",
                    "authors": "William Levén et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the field provide?": [
        {
            "area": "system_design",
            "claimId": "system_design-12",
            "claim": "Monolith decomposition into microservices remains immature as a practice: standardised metrics, datasets and baselines have not been established, and tool support is thin",
            "grade": "strong",
            "boundary": "The research practice and its tooling, not any one team's migration",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Decomposition of Monolith Applications Into Microservices Architectures: A Systematic Review",
                    "url": "https://consensus.app/papers/details/410066e0a3265e6a97b3945d724b2894/?utm_source=claude_desktop",
                    "authors": "Yalemisew M. Abgaz et al.",
                    "year": 2023
                },
                {
                    "n": 9,
                    "title": "A Survey on Microservices Architecture: Principles, Patterns and Migration Challenges",
                    "url": "https://consensus.app/papers/details/fb2ce3446d075152aa64f1d987e4c0c9/?utm_source=claude_desktop",
                    "authors": "Victor Velepucha et al.",
                    "year": 2023
                },
                {
                    "n": 1,
                    "title": "Migration of monolithic systems to microservices: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/16768cd06c615fb8a2bd0b8a166a091a/?utm_source=claude_desktop",
                    "authors": "Ana C. Martínez Saucedo et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the gap mean?": [
        {
            "area": "system_design",
            "claimId": "system_design-06",
            "claim": "Scalability and maintainability drive migration to microservices, yet few studies actually assess whether the migration delivered either",
            "grade": "moderate",
            "boundary": "A gap in the literature, not a finding that the migrations failed",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Migration of monolithic systems to microservices: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/16768cd06c615fb8a2bd0b8a166a091a/?utm_source=claude_desktop",
                    "authors": "Ana C. Martínez Saucedo et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the joint session buy?": [
        {
            "area": "agile",
            "claimId": "agile-54",
            "claim": "The benefits most consistently reported from SAFe adoption are transparency and visibility, and improved collaboration and dependency management between teams",
            "grade": "strong",
            "boundary": "These are perceived benefits reported by adopters. [89] measured team effectiveness directly across scaling approaches and found the choice negligible, so the perception may track the act of transforming rather than the framework itself",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Why Do Organizations Adopt Agile Scaling Frameworks?: A Survey of Practitioners",
                    "url": "https://consensus.app/papers/details/803b4941510253c9bb67a7a47db4f224/?utm_source=claude_desktop",
                    "authors": "Abheeshta Putta et al.",
                    "year": 2021
                },
                {
                    "n": 80,
                    "title": "Benefits and Challenges of Adopting SAFe - An Empirical Survey",
                    "url": "https://consensus.app/papers/details/93283663a9bf5646b51f363d6f0354ba/?utm_source=claude_desktop",
                    "authors": "Abheeshta Putta et al.",
                    "year": 2021
                },
                {
                    "n": 82,
                    "title": "Perceived Impacts of Using the Scaled Agile Framework for Large-Scale Agile Software Development",
                    "url": "https://consensus.app/papers/details/116966979009578aa9c6095ccda33142/?utm_source=claude_desktop",
                    "authors": "Tomas Gustavsson et al.",
                    "year": 2019
                },
                {
                    "n": 83,
                    "title": "SAFe Adoptions in Finland: A Survey Research",
                    "url": "https://consensus.app/papers/details/f2a353878b825639a5bbe7c791e78dc1/?utm_source=claude_desktop",
                    "authors": "M. Laanti et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does the lab score prove?": [
        {
            "area": "frontend",
            "claimId": "frontend-09",
            "claim": "Quality-of-experience metrics designed for desktop do not transfer to mobile: metrics focusing on fast initiation or fast completion of page load fail to estimate actual experience, and measuring only the above-the-fold area is insufficient",
            "grade": "moderate",
            "boundary": "Single study",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "WebMythBusters: An In-depth Study of Mobile Web Experience",
                    "url": "https://consensus.app/papers/details/4df0385fed2c5bf981a6bc77e17fe289/?utm_source=claude_desktop",
                    "authors": "Seonghoon Park et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "frontend",
            "claimId": "frontend-29",
            "claim": "A high lab performance score means users experience the page as fast",
            "grade": "folklore",
            "boundary": "Navigation metrics such as onLoad and time-to-first-byte match majority human perception less than 60% of the time, desktop quality-of-experience metrics fail on mobile, and a session is a series of waits rather than one load. This is the belief `-08`, `-09` and `-10` correct, stated as practitioners hold it",
            "role": "distractor",
            "sources": [
                {
                    "n": 12,
                    "title": "Measuring the Quality of Experience of Web users",
                    "url": "https://consensus.app/papers/details/e1c4363280af591b8d03082fc2620a9d/?utm_source=claude_desktop",
                    "authors": "E. Bocchi et al.",
                    "year": 2016
                },
                {
                    "n": 13,
                    "title": "WebMythBusters: An In-depth Study of Mobile Web Experience",
                    "url": "https://consensus.app/papers/details/4df0385fed2c5bf981a6bc77e17fe289/?utm_source=claude_desktop",
                    "authors": "Seonghoon Park et al.",
                    "year": 2021
                },
                {
                    "n": 14,
                    "title": "Beyond First Impressions: Estimating Quality of Experience for Interactive Web Applications",
                    "url": "https://consensus.app/papers/details/d1d8d5e60bb75dc89f7265aacd05fea0/?utm_source=claude_desktop",
                    "authors": "Hamed Z. Jahromi et al.",
                    "year": 2020
                },
                {
                    "n": 42,
                    "title": "Perceived Performance of Top Retail Webpages In the Wild: Insights from Large-scale Crowdsourcing of Above-the-Fold QoE",
                    "url": "https://consensus.app/papers/details/90586de618845bc287c458ab02b889b2/?utm_source=claude_desktop",
                    "authors": "Qingzhu Gao et al.",
                    "year": 2017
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
    "What does the literature offer?": [
        {
            "area": "system_design",
            "claimId": "system_design-12",
            "claim": "Monolith decomposition into microservices remains immature as a practice: standardised metrics, datasets and baselines have not been established, and tool support is thin",
            "grade": "strong",
            "boundary": "The research practice and its tooling, not any one team's migration",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Decomposition of Monolith Applications Into Microservices Architectures: A Systematic Review",
                    "url": "https://consensus.app/papers/details/410066e0a3265e6a97b3945d724b2894/?utm_source=claude_desktop",
                    "authors": "Yalemisew M. Abgaz et al.",
                    "year": 2023
                },
                {
                    "n": 9,
                    "title": "A Survey on Microservices Architecture: Principles, Patterns and Migration Challenges",
                    "url": "https://consensus.app/papers/details/fb2ce3446d075152aa64f1d987e4c0c9/?utm_source=claude_desktop",
                    "authors": "Victor Velepucha et al.",
                    "year": 2023
                },
                {
                    "n": 1,
                    "title": "Migration of monolithic systems to microservices: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/16768cd06c615fb8a2bd0b8a166a091a/?utm_source=claude_desktop",
                    "authors": "Ana C. Martínez Saucedo et al.",
                    "year": 2024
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
    "What does the overlay reliably fix?": [
        {
            "area": "frontend",
            "claimId": "frontend-22",
            "claim": "Overlays do reliably fix a narrow class of failures, principally missing alt text and unlabelled form fields",
            "grade": "moderate",
            "boundary": "The same evaluations that reject the conformance claim in `-21` record this; the boundary is what makes `-21` a measured finding rather than a slogan",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Evaluating AI-Powered Website Accessibility Overlays",
                    "url": "https://consensus.app/papers/details/25fff7ed78cb5829a3049d9c8852e3a0/?utm_source=claude_desktop",
                    "authors": "Parker Hartman et al.",
                    "year": 2025
                },
                {
                    "n": 34,
                    "title": "Overlay Tools as a Support for Accessible Websites - Possibilities and Limitations",
                    "url": "https://consensus.app/papers/details/df82607173415fbe9093bbd25e5c2c2c/?utm_source=claude_desktop",
                    "authors": "Niklas Egger et al.",
                    "year": 2022
                },
                {
                    "n": 35,
                    "title": "Future Imperfect? Evaluating Whether AI-Powered Web Accessibility Overlays are Worth the Hype",
                    "url": "https://consensus.app/papers/details/73ff998180175a0b9d6d7349ecd11b2c/?utm_source=claude_desktop",
                    "authors": "Parker Hartman et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "frontend",
            "claimId": "frontend-21",
            "claim": "Installing an accessibility overlay widget makes a site conformant and removes the legal exposure of an inaccessible site",
            "grade": "folklore",
            "boundary": "Four evaluations agree. Automated checks report improvement while manual keyboard and screen-reader testing finds severe violations remaining, including on pages the overlay itself reports as 100% compliant. Blind and low-vision users report overlays conflicting with their assistive technology and making navigation harder",
            "role": "distractor",
            "sources": [
                {
                    "n": 32,
                    "title": "Evaluating AI-Powered Website Accessibility Overlays",
                    "url": "https://consensus.app/papers/details/25fff7ed78cb5829a3049d9c8852e3a0/?utm_source=claude_desktop",
                    "authors": "Parker Hartman et al.",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "The Promise and Pitfalls of Web Accessibility Overlays for Blind and Low Vision Users",
                    "url": "https://consensus.app/papers/details/5ab53188049a59aabe634681fab211d3/?utm_source=claude_desktop",
                    "authors": "Tlamelo Makati et al.",
                    "year": 2024
                },
                {
                    "n": 34,
                    "title": "Overlay Tools as a Support for Accessible Websites - Possibilities and Limitations",
                    "url": "https://consensus.app/papers/details/df82607173415fbe9093bbd25e5c2c2c/?utm_source=claude_desktop",
                    "authors": "Niklas Egger et al.",
                    "year": 2022
                },
                {
                    "n": 35,
                    "title": "Future Imperfect? Evaluating Whether AI-Powered Web Accessibility Overlays are Worth the Hype",
                    "url": "https://consensus.app/papers/details/73ff998180175a0b9d6d7349ecd11b2c/?utm_source=claude_desktop",
                    "authors": "Parker Hartman et al.",
                    "year": 2026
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
    "What does the review report?": [
        {
            "area": "dsa",
            "claimId": "dsa-07",
            "claim": "Despite four decades of literature on teaching recursion, evidence for the effectiveness of most published teaching methods is absent; a review of 224 papers found many present a method with no efficacy evidence",
            "grade": "strong",
            "boundary": "A review of 224 papers finding absence of efficacy evidence. Read it precisely: it says the methods are untested, not that they fail",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "What Does Literature Tell Us About Recursion?",
                    "url": "https://consensus.app/papers/details/f3e2e876b99e56e0853cdc84e6b37fa1/?utm_source=claude_desktop",
                    "authors": "S. Mackay",
                    "year": 2022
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
    "What does the widening band mean?": [
        {
            "area": "agile",
            "claimId": "agile-33",
            "claim": "The Kanban benefits carrying the most empirical confidence are work visibility, control of project activities, flow of work and time-to-market; organisational culture is the dominant challenge",
            "grade": "strong",
            "boundary": "These are the four benefits with the strongest aggregation confidence, not the only ones claimed. agile-35 records that negative results are largely absent, so the confidence attaching to any Kanban benefit is inflated by publication practice",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "On the benefits and challenges of using kanban in software engineering: a structured synthesis study",
                    "url": "https://consensus.app/papers/details/ef10901e768255c9883448de6d62d1a9/?utm_source=claude_desktop",
                    "authors": "Paulo Santos et al.",
                    "year": 2018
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
    "What dominates the literature instead?": [
        {
            "area": "system_design",
            "claimId": "system_design-37",
            "claim": "Architecture evaluation is among the more mature sub-areas of software architecture research, while most empirical work in the field is case-study based rather than experimental",
            "grade": "moderate",
            "boundary": "The research field, not any one evaluation",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Evidence in software architecture, a systematic literature review",
                    "url": "https://consensus.app/papers/details/a750fb7c12f2568baedf48dde699a68c/?utm_source=claude_desktop",
                    "authors": "Nadia Qureshi et al.",
                    "year": 2013
                },
                {
                    "n": 17,
                    "title": "Applying empirical software engineering to software architecture: challenges and lessons learned",
                    "url": "https://consensus.app/papers/details/cdf2aa383e295baeb47e8a643dc0e998/?utm_source=claude_desktop",
                    "authors": "D. Falessi et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "What effect on external quality?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-06",
            "claim": "Test-driven development has a small positive effect on external quality and little to no effect on productivity, with both the quality gain and the productivity cost larger in industrial than in academic settings",
            "grade": "strong",
            "boundary": "Meta-analysis plus two independent systematic reviews; the effect is small, not absent and not large",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "The Effects of Test-Driven Development on External Quality and Productivity: A Meta-Analysis",
                    "url": "https://consensus.app/papers/details/f0aed334e38b577aa13a8de6d0fc33ae/?utm_source=claude_desktop",
                    "authors": "Yahya Rafique et al.",
                    "year": 2013
                },
                {
                    "n": 9,
                    "title": "The effects of test driven development on internal quality, external quality and productivity: A systematic review",
                    "url": "https://consensus.app/papers/details/75cbf04a440c52a6ae981b6260306b14/?utm_source=claude_desktop",
                    "authors": "Wilson Bissi et al.",
                    "year": 2016
                },
                {
                    "n": 10,
                    "title": "Considering rigor and relevance when evaluating test driven development: A systematic review",
                    "url": "https://consensus.app/papers/details/30433e3a040754f48f012f1dc87f9bb7/?utm_source=claude_desktop",
                    "authors": "Hussan Munir et al.",
                    "year": 2014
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
    "What else does low review coverage predict?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-03",
            "claim": "Components with low review coverage or low review participation are more prone to design anti-patterns, not only to post-release defects",
            "grade": "moderate",
            "boundary": "Single case study over the same three projects as [2][3]",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Do code review practices impact design quality? A case study of the Qt, VTK, and ITK projects",
                    "url": "https://consensus.app/papers/details/50e4c7390df25709a5770a6b29a43a96/?utm_source=claude_desktop",
                    "authors": "Rodrigo Morales et al.",
                    "year": 2015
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
    "What eventually happens?": [
        {
            "area": "system_design",
            "claimId": "system_design-03",
            "claim": "Scaling out beyond a certain number of instances degrades application performance rather than improving it",
            "grade": "moderate",
            "boundary": "One scaled-out service. The instance count where it turns is workload-specific and is not a fixed number",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Monolithic vs. Microservice Architecture: A Performance and Scalability Evaluation",
                    "url": "https://consensus.app/papers/details/0ee46fad63a552bbb75d588b3b25938b/?utm_source=claude_desktop",
                    "authors": "G. Blinowski et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What explained the difference best?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-09",
            "claim": "The task being developed determines external quality in TDD experiments more than the development approach does",
            "grade": "moderate",
            "boundary": "Experiment family with student and professional subjects",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "A family of experiments on test-driven development",
                    "url": "https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop",
                    "authors": "Adrián Santos et al.",
                    "year": 2020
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
    "What explains that best?": [
        {
            "area": "system_design",
            "claimId": "system_design-59",
            "claim": "Classes participating in design patterns are among the most change-prone in a system, and the relationship holds after accounting for class size",
            "grade": "moderate",
            "boundary": "One industrial system over 39 versions. Change-proneness, not defect-proneness",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "OO design patterns, design structure, and program changes: an industrial case study",
                    "url": "https://consensus.app/papers/details/9dbb0194092457bcb5f6b5f5bc682684/?utm_source=claude_desktop",
                    "authors": "J. Bieman et al.",
                    "year": 2001
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-58",
            "claim": "Classes that follow a design pattern are more stable and change less often",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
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
    "What explains the larger cost?": [
        {
            "area": "system_design",
            "claimId": "system_design-16",
            "claim": "Geographic distribution, not the consistency setting alone, is what makes strong consistency expensive: the same cluster spread across regions showed read and write latency increases of several hundred percent",
            "grade": "moderate",
            "boundary": "Multi-region deployments. The same cluster centralised costs about 22 percent and globally distributed up to 600 percent [33], and which operation suffers differs by product [35]",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Performance evaluation of various deployment scenarios of the 3-replicated Cassandra NoSQL cluster on AWS",
                    "url": "https://consensus.app/papers/details/b376ec2db6195d7f9096ab5b769cef7f/?utm_source=claude_desktop",
                    "authors": "A. Gorbenko et al.",
                    "year": 2021
                },
                {
                    "n": 35,
                    "title": "Impacts of data consistency levels in cloud-based NoSQL for data-intensive applications",
                    "url": "https://consensus.app/papers/details/0b5142664a7159afacc5f75c1e0c8955/?utm_source=claude_desktop",
                    "authors": "Saulo Ferreira et al.",
                    "year": 2024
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
    "What finds the rest?": [
        {
            "area": "frontend",
            "claimId": "frontend-23",
            "claim": "Automated evaluation covers under 40% of accessibility problem types on websites and under 20% on mobile apps, and a significant share of real problems are found only by testing with disabled users",
            "grade": "strong",
            "boundary": "Meta-analysis over 38 studies; expert inspection sits between automation and user testing",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "A Systematic Mapping of Accessibility Problems Encountered on Websites and Mobile Apps: A Comparison Between Automated Tests, Manual Inspections and User Evaluations",
                    "url": "https://consensus.app/papers/details/043d243f5be259b099458e8b7e4354c2/?utm_source=claude_desktop",
                    "authors": "D. A. Mateus et al.",
                    "year": 2021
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
    "What fixes the anchoring?": [
        {
            "area": "agile",
            "claimId": "agile-60",
            "claim": "Planning poker produces less optimistic and more accurate estimates than mechanically averaging the same individuals' estimates",
            "grade": "strong",
            "boundary": "The comparison is against averaging the same group's first-round estimates. Against individual experts it does not hold (agile-61), and the advantage narrows as estimator expertise rises [21]",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "On using planning poker for estimating user stories",
                    "url": "https://consensus.app/papers/details/74a11f62a54d5733952f39f78744f519/?utm_source=claude_desktop",
                    "authors": "V. Mahnic et al.",
                    "year": 2012
                },
                {
                    "n": 55,
                    "title": "Using planning poker for combining expert estimates in software projects",
                    "url": "https://consensus.app/papers/details/3d4ee5cf55705ea88f20dd2d73b1b46d/?utm_source=claude_desktop",
                    "authors": "Kjetil Moløkken-Østvold et al.",
                    "year": 2008
                },
                {
                    "n": 56,
                    "title": "Combining Estimates with Planning Poker--An Empirical Study",
                    "url": "https://consensus.app/papers/details/38ac2137f48251e6888ff5420cab686a/?utm_source=claude_desktop",
                    "authors": "Kjetil Moløkken-Østvold et al.",
                    "year": 2007
                },
                {
                    "n": 57,
                    "title": "Group Processes in Software Effort Estimation",
                    "url": "https://consensus.app/papers/details/4c16f1c1aeb55587afebf06c76f25e4a/?utm_source=claude_desktop",
                    "authors": "Kjetil Moløkken-Østvold et al.",
                    "year": 2004
                },
                {
                    "n": 58,
                    "title": "Planning Poker in cost estimation in Agile methods: Averaging Vs. Consensus",
                    "url": "https://consensus.app/papers/details/ad3482a6a6045a7e9fa38dc3c14bc75b/?utm_source=claude_desktop",
                    "authors": "T. Gandomani et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What follows from that?": [
        {
            "area": "system_design",
            "claimId": "system_design-81",
            "claim": "A weaker isolation level does not always mean more integrity violations: in part of the configuration space snapshot isolation produces more of them than multi-version read committed",
            "grade": "moderate",
            "boundary": "A microbenchmark, in an identified region of the configuration space set by multiprogramming level and contention. It is an inversion, not a reversal everywhere",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Quantifying Isolation Anomalies",
                    "url": "https://consensus.app/papers/details/f5de29f31e685508878b090b0aaf92eb/?utm_source=claude_desktop",
                    "authors": "A. Fekete et al.",
                    "year": 2009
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
    "What grows with that split?": [
        {
            "area": "system_design",
            "claimId": "system_design-89",
            "claim": "Decoupling services improves modularity and maintenance while significantly increasing inter-process and cross-machine communication overhead, which costs performance and scalability",
            "grade": "moderate",
            "boundary": "One application deployed at several granularities across one and two virtual machines. The overhead scales with how chatty the split is",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Performance Impact of Microservice Granularity Decisions: An Empirical Evaluation Using the Service Weaver Framework",
                    "url": "https://consensus.app/papers/details/1ba40f2d7e9550e090987a3bb0e0759c/?utm_source=claude_desktop",
                    "authors": "Ricardo César Mendonça Filho et al.",
                    "year": 2024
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
    "What happens past a certain count?": [
        {
            "area": "system_design",
            "claimId": "system_design-03",
            "claim": "Scaling out beyond a certain number of instances degrades application performance rather than improving it",
            "grade": "moderate",
            "boundary": "One scaled-out service. The instance count where it turns is workload-specific and is not a fixed number",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Monolithic vs. Microservice Architecture: A Performance and Scalability Evaluation",
                    "url": "https://consensus.app/papers/details/0ee46fad63a552bbb75d588b3b25938b/?utm_source=claude_desktop",
                    "authors": "G. Blinowski et al.",
                    "year": 2022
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
    "What happens to false positives?": [
        {
            "area": "security",
            "claimId": "security-40",
            "claim": "Large language models achieve markedly higher vulnerability detection recall than static analysers while producing markedly more false positives and mislocating findings",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Comparison of Static Application Security Testing Tools and Large Language Models for Repo-level Vulnerability Detection",
                    "url": "https://consensus.app/papers/details/fe8b4a17a0965054aa335e67866cab8b/?utm_source=claude_desktop",
                    "authors": "Xin Zhou et al.",
                    "year": 2024
                },
                {
                    "n": 46,
                    "title": "Large Language Models Versus Static Code Analysis Tools: A Systematic Benchmark for Vulnerability Detection",
                    "url": "https://consensus.app/papers/details/898b91f3d86f577b964417ea163f6ed7/?utm_source=claude_desktop",
                    "authors": "Damian Gnieciak et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happens to inheritance measures?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-27",
            "claim": "Coupling and size metrics are the strongest structural predictors of class fault-proneness, while most cohesion and inheritance metrics add little once class size is controlled",
            "grade": "strong",
            "boundary": "Confirmed by vote-counting across 99 primary studies; inheritance measures may be context-dependent rather than useless",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "A Validation of Object-Oriented Design Metrics as Quality Indicators",
                    "url": "https://consensus.app/papers/details/361ab63e9f255f1c86421ea6335a7cbd/?utm_source=claude_desktop",
                    "authors": "V. Basili et al.",
                    "year": 1995
                },
                {
                    "n": 36,
                    "title": "A comprehensive empirical validation of design measures for object-oriented systems",
                    "url": "https://consensus.app/papers/details/8cfdd722eb765898901e883de23b0e7d/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 1998
                },
                {
                    "n": 37,
                    "title": "A Validation of Object-oriented Metrics",
                    "url": "https://consensus.app/papers/details/59514cc14cde5ac09af803e779098516/?utm_source=claude_desktop",
                    "authors": "K. Emam et al.",
                    "year": 1999
                },
                {
                    "n": 38,
                    "title": "A Systematic Review of the Empirical Validation of Object-Oriented Metrics towards Fault-proneness Prediction",
                    "url": "https://consensus.app/papers/details/4d0b98cc08335a5fb70b42079c660c46/?utm_source=claude_desktop",
                    "authors": "Bassey Isong et al.",
                    "year": 2013
                },
                {
                    "n": 61,
                    "title": "Empirical evidence on the link between object-oriented measures and external quality attributes: a systematic literature review",
                    "url": "https://consensus.app/papers/details/e75b8091248956f8847f0481fc04554d/?utm_source=claude_desktop",
                    "authors": "Ronald Jabangwe et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What happens to performance?": [
        {
            "area": "system_design",
            "claimId": "system_design-72",
            "claim": "Reducing that serverless scaling overhead degrades performance in current systems, so it is a trade rather than waste",
            "grade": "moderate",
            "boundary": "Current control-plane designs. The authors read it as a call for new policies rather than a fixed law",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "The High Cost of Keeping Warm: Characterizing Overhead in Serverless Autoscaling Policies",
                    "url": "https://consensus.app/papers/details/9194e19300b8502a91780fecaf690f29/?utm_source=claude_desktop",
                    "authors": "Leonid Kondrashov et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happens to refactored classes?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-18",
            "claim": "Refactored classes are significantly less fault-prone during and after the refactoring period, and less change-prone afterwards, than comparable non-refactored classes",
            "grade": "moderate",
            "boundary": "One commercial C# system; selection effect not ruled out, since developers choose what to refactor",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "The effect of refactoring on change and fault-proneness in commercial C# software",
                    "url": "https://consensus.app/papers/details/739e869c53ac573b84841cd770842999/?utm_source=claude_desktop",
                    "authors": "Matt Gatrell et al.",
                    "year": 2015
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
    "What happens to the cost?": [
        {
            "area": "system_design",
            "claimId": "system_design-16",
            "claim": "Geographic distribution, not the consistency setting alone, is what makes strong consistency expensive: the same cluster spread across regions showed read and write latency increases of several hundred percent",
            "grade": "moderate",
            "boundary": "Multi-region deployments. The same cluster centralised costs about 22 percent and globally distributed up to 600 percent [33], and which operation suffers differs by product [35]",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Performance evaluation of various deployment scenarios of the 3-replicated Cassandra NoSQL cluster on AWS",
                    "url": "https://consensus.app/papers/details/b376ec2db6195d7f9096ab5b769cef7f/?utm_source=claude_desktop",
                    "authors": "A. Gorbenko et al.",
                    "year": 2021
                },
                {
                    "n": 35,
                    "title": "Impacts of data consistency levels in cloud-based NoSQL for data-intensive applications",
                    "url": "https://consensus.app/papers/details/0b5142664a7159afacc5f75c1e0c8955/?utm_source=claude_desktop",
                    "authors": "Saulo Ferreira et al.",
                    "year": 2024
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
    "What happens to total effort?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-20",
            "claim": "Pair programming has a small positive overall effect on quality, a medium positive effect on duration, and a medium negative effect on effort",
            "grade": "strong",
            "boundary": "Meta-analysis; mostly short experimental tasks",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "The effectiveness of pair programming: A meta-analysis",
                    "url": "https://consensus.app/papers/details/1b2f19124125581a961cd1977bf0bf58/?utm_source=claude_desktop",
                    "authors": "J. Hannay et al.",
                    "year": 2009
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
    "What has controlled experiment actually shown?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-36",
            "claim": "Applying object-oriented quality design guidelines improves the maintainability of designs",
            "grade": "moderate",
            "boundary": "Two controlled experiments, replicating each other, on Coad and Yourdon guidelines. The authors state the result likely generalises only to programmers with little object-oriented experience",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "A Controlled Experiment for Evaluating Quality Guidelines on the Maintainability of Object-Oriented Designs",
                    "url": "https://consensus.app/papers/details/fb07591e80b75d7eab2d8923db1bbe97/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 2001
                }
            ]
        },
        {
            "area": "code_quality",
            "claimId": "code_quality-37",
            "claim": "The SOLID principles specifically improve maintainability and scalability",
            "grade": "folklore",
            "boundary": "The literature advancing SOLID is expository, or prototype-scale metric exercises with no controlled comparison and no defect or effort outcome. [58] supports design guidelines in general, not these five",
            "role": "distractor",
            "sources": [
                {
                    "n": 60,
                    "title": "Effect of SOLID Design Principles on Quality of Software: An Empirical Assessment",
                    "url": "https://consensus.app/papers/details/ebe25a215d2f52bab6d6e343998b5b84/?utm_source=claude_desktop",
                    "authors": "Syed Harmeet Singh et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "code_quality",
            "claimId": "code_quality-38",
            "claim": "Using GoF design patterns improves software quality",
            "grade": "folklore",
            "boundary": "A systematic review of 611 candidate papers found firm support for none of the claims made for patterns in general, with qualitative indication they do not help novices learn design. Later maintainability-index studies are small and measure a metric, not an outcome",
            "role": "distractor",
            "sources": [
                {
                    "n": 59,
                    "title": "What Do We Know about the Effectiveness of Software Design Patterns?",
                    "url": "https://consensus.app/papers/details/b4685f3a31ed5b4ba6db7aa6dd08c56a/?utm_source=claude_desktop",
                    "authors": "Cheng Zhang et al.",
                    "year": 2012
                },
                {
                    "n": 62,
                    "title": "An Empirical Study on Maintainability Index of Software Design Patterns",
                    "url": "https://consensus.app/papers/details/e92e48e470f95dd4a977392b02dabcff/?utm_source=claude_desktop",
                    "authors": "Mahmoud O. Elish",
                    "year": 2025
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
    "What has that established?": [
        {
            "area": "system_design",
            "claimId": "system_design-79",
            "claim": "Many production databases do not provide the isolation guarantees they claim, and every checker built to look has found violations in databases that advertise the level",
            "grade": "strong",
            "boundary": "Databases examined by isolation checkers, which are the ones people suspected. Absence of a found anomaly is not proof of correctness",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Elle: Inferring Isolation Anomalies from Experimental Observations",
                    "url": "https://consensus.app/papers/details/5d1077ef1c86559391112912fc70a560/?utm_source=claude_desktop",
                    "authors": "Kyle Kingsbury et al.",
                    "year": 2020
                },
                {
                    "n": 74,
                    "title": "Detecting Isolation Anomalies in Relational DBMSs",
                    "url": "https://consensus.app/papers/details/9eb32b1e594053cfaf03c18eed4c10c5/?utm_source=claude_desktop",
                    "authors": "Rui Yang et al.",
                    "year": 2025
                },
                {
                    "n": 78,
                    "title": "Efficient Black-box Checking of Snapshot Isolation in Databases",
                    "url": "https://consensus.app/papers/details/73126b6256d459558f5ffcaac07edec9/?utm_source=claude_desktop",
                    "authors": "Kaile Huang et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-78",
            "claim": "A database that documents an isolation level provides it",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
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
    "What has the estimate omitted?": [
        {
            "area": "system_design",
            "claimId": "system_design-13",
            "claim": "A microservice migration is a long-running organisational change rather than a technical one, and a large share of the work is building supporting infrastructure and changing how software is developed",
            "grade": "strong",
            "boundary": "Large organisational migrations. Not a single service extraction",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "An empirical study of the systemic and technical migration towards microservices",
                    "url": "https://consensus.app/papers/details/5ef048dcd8865c05bdc30ffc0dfaad4f/?utm_source=claude_desktop",
                    "authors": "Hamdy Michael Ayas et al.",
                    "year": 2023
                },
                {
                    "n": 43,
                    "title": "A Cross-Company Ethnographic Study on Software Teams for DevOps and Microservices: Organization, Benefits, and Issues",
                    "url": "https://consensus.app/papers/details/05bd03d8efab578f957a21a8625cc6c8/?utm_source=claude_desktop",
                    "authors": "Xin Zhou et al.",
                    "year": 2022
                },
                {
                    "n": 44,
                    "title": "Migrating Towards Microservice Architectures: An Industrial Survey",
                    "url": "https://consensus.app/papers/details/9b4e4529708f531697184a9e28ba4daf/?utm_source=claude_desktop",
                    "authors": "Paolo Di Francesco et al.",
                    "year": 2018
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
    "What have isolation checkers found?": [
        {
            "area": "system_design",
            "claimId": "system_design-79",
            "claim": "Many production databases do not provide the isolation guarantees they claim, and every checker built to look has found violations in databases that advertise the level",
            "grade": "strong",
            "boundary": "Databases examined by isolation checkers, which are the ones people suspected. Absence of a found anomaly is not proof of correctness",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Elle: Inferring Isolation Anomalies from Experimental Observations",
                    "url": "https://consensus.app/papers/details/5d1077ef1c86559391112912fc70a560/?utm_source=claude_desktop",
                    "authors": "Kyle Kingsbury et al.",
                    "year": 2020
                },
                {
                    "n": 74,
                    "title": "Detecting Isolation Anomalies in Relational DBMSs",
                    "url": "https://consensus.app/papers/details/9eb32b1e594053cfaf03c18eed4c10c5/?utm_source=claude_desktop",
                    "authors": "Rui Yang et al.",
                    "year": 2025
                },
                {
                    "n": 78,
                    "title": "Efficient Black-box Checking of Snapshot Isolation in Databases",
                    "url": "https://consensus.app/papers/details/73126b6256d459558f5ffcaac07edec9/?utm_source=claude_desktop",
                    "authors": "Kaile Huang et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-78",
            "claim": "A database that documents an isolation level provides it",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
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
    "What have you imported?": [
        {
            "area": "system_design",
            "claimId": "system_design-22",
            "claim": "The maintenance benefit available from refactoring depends on the shape of the existing architecture, and differs sharply between hierarchical and core-periphery designs",
            "grade": "moderate",
            "boundary": "Hierarchical against core-periphery designs. The benefit is not architecture-independent",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Technical debt and system architecture: The impact of coupling on defect-related activity",
                    "url": "https://consensus.app/papers/details/3d768c420a615e4d839da568d32dc8a8/?utm_source=claude_desktop",
                    "authors": "Alan MacCormack et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What is cheapest to change?": [
        {
            "area": "system_design",
            "claimId": "system_design-55",
            "claim": "Whether a pattern helps depends on which pattern it is and on whether the developer already knows it: Decorator beats the simpler solution given prior knowledge, while Abstract Factory is mostly equivalent to it",
            "grade": "moderate",
            "boundary": "Two patterns, across five universities and twelve companies. Prior knowledge of the pattern is the moderator, not experience in general",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "A Multi-Site Joint Replication of a Design Patterns Experiment Using Moderator Variables to Generalize across Contexts",
                    "url": "https://consensus.app/papers/details/86c0419da622528180d3c7310570c9e4/?utm_source=claude_desktop",
                    "authors": "Jonathan L. Krein et al.",
                    "year": 2016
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
    "What is left unreplicated?": [
        {
            "area": "system_design",
            "claimId": "system_design-10",
            "claim": "A replicated microservice deployment reaches a performance ceiling unless the API gateway is replicated too, at which point it becomes the bottleneck",
            "grade": "moderate",
            "boundary": "Holds while the gateway is the one unreplicated component",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Is it Worth Migrating a Monolith to Microservices? An Experience Report on Performance, Availability and Energy Usage",
                    "url": "https://consensus.app/papers/details/8f232e5c89b45f0ca3e0ba4bfbbd30dd/?utm_source=claude_desktop",
                    "authors": "Vincent Berry et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is measurably different about it?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-10",
            "claim": "Classes containing code smells are more change-prone and more fault-prone than smell-free classes",
            "grade": "strong",
            "boundary": "Two large independent studies; smell detection is tool-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "On the diffuseness and the impact on maintainability of code smells: a large scale empirical investigation",
                    "url": "https://consensus.app/papers/details/b97c49bb00f15324a32d61b65fb195e6/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2017
                },
                {
                    "n": 14,
                    "title": "An Exploratory Study of the Impact of Code Smells on Software Change-proneness",
                    "url": "https://consensus.app/papers/details/a11f93389c3e5db498861f5206be1676/?utm_source=claude_desktop",
                    "authors": "F. Khomh et al.",
                    "year": 2009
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
    "What is often measured instead?": [
        {
            "area": "system_design",
            "claimId": "system_design-70",
            "claim": "Autoscaling tends to over-provision, and can leave a lower resource utilisation rate than a fixed scale-out or scale-up strategy",
            "grade": "moderate",
            "boundary": "Benchmarked autoscalers on IaaS. Says nothing about whether the over-provision was worth its availability",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Cloud Performance Modeling with Benchmark Evaluation of Elastic Scaling Strategies",
                    "url": "https://consensus.app/papers/details/cfa12be51f745bb0b3e121cec271ad0d/?utm_source=claude_desktop",
                    "authors": "K. Hwang et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-69",
            "claim": "Turning on autoscaling raises how well a system uses the resources it pays for",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What is reported hardest next?": [
        {
            "area": "system_design",
            "claimId": "system_design-07",
            "claim": "The hardest parts of a microservice migration in practice are inter-service communication and database decomposition, not identifying the service boundaries",
            "grade": "strong",
            "boundary": "Teams that completed a decomposition. Silent on teams that abandoned one",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Migration of monolithic systems to microservices: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/16768cd06c615fb8a2bd0b8a166a091a/?utm_source=claude_desktop",
                    "authors": "Ana C. Martínez Saucedo et al.",
                    "year": 2024
                },
                {
                    "n": 7,
                    "title": "Challenges and Solution Directions of Microservice Architectures: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/57c7e74b390b552caa41f88c78d58902/?utm_source=claude_desktop",
                    "authors": "M. Söylemez et al.",
                    "year": 2022
                },
                {
                    "n": 47,
                    "title": "Data Management in Microservices: State of the Practice, Challenges, and Research Directions",
                    "url": "https://consensus.app/papers/details/0766384e758255edaeae3248774e2f52/?utm_source=claude_desktop",
                    "authors": "Rodrigo Laigner et al.",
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
    "What is the floor?": [
        {
            "area": "system_design",
            "claimId": "system_design-18",
            "claim": "Coordinating read and write consistency settings together can minimise latency while still guaranteeing strong consistency, so the cost is a function of configuration rather than a fixed price",
            "grade": "moderate",
            "boundary": "Per-workload tuning with read and write settings coordinated. The floor stays above eventual consistency",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Interplaying Cassandra NoSQL Consistency and Performance: A Benchmarking Approach",
                    "url": "https://consensus.app/papers/details/efbb073bfbab58ae8f88180e007b6606/?utm_source=claude_desktop",
                    "authors": "A. Gorbenko et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What is the honest answer?": [
        {
            "area": "system_design",
            "claimId": "system_design-03",
            "claim": "Scaling out beyond a certain number of instances degrades application performance rather than improving it",
            "grade": "moderate",
            "boundary": "One scaled-out service. The instance count where it turns is workload-specific and is not a fixed number",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Monolithic vs. Microservice Architecture: A Performance and Scalability Evaluation",
                    "url": "https://consensus.app/papers/details/0ee46fad63a552bbb75d588b3b25938b/?utm_source=claude_desktop",
                    "authors": "G. Blinowski et al.",
                    "year": 2022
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
    "What is the likely bottleneck?": [
        {
            "area": "system_design",
            "claimId": "system_design-10",
            "claim": "A replicated microservice deployment reaches a performance ceiling unless the API gateway is replicated too, at which point it becomes the bottleneck",
            "grade": "moderate",
            "boundary": "Holds while the gateway is the one unreplicated component",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Is it Worth Migrating a Monolith to Microservices? An Experience Report on Performance, Availability and Energy Usage",
                    "url": "https://consensus.app/papers/details/8f232e5c89b45f0ca3e0ba4bfbbd30dd/?utm_source=claude_desktop",
                    "authors": "Vincent Berry et al.",
                    "year": 2024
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
    "What is the right answer?": [
        {
            "area": "system_design",
            "claimId": "system_design-43",
            "claim": "The CAP theorem constrains a system only while a partition is occurring, and imposes no restriction on its capabilities during normal operation",
            "grade": "strong",
            "boundary": "While a partition is occurring, and nothing else",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Consistency Tradeoffs in Modern Distributed Database System Design: CAP is Only Part of the Story",
                    "url": "https://consensus.app/papers/details/d7a9524717475bfc8eb97005f5b453cd/?utm_source=claude_desktop",
                    "authors": "D. Abadi",
                    "year": 2012
                },
                {
                    "n": 49,
                    "title": "CAP twelve years later: How the \"rules\" have changed",
                    "url": "https://consensus.app/papers/details/fb140daceab451c69058083f02a495b8/?utm_source=claude_desktop",
                    "authors": "E. Brewer",
                    "year": 2012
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
    "What is the right next step?": [
        {
            "area": "frontend",
            "claimId": "frontend-02",
            "claim": "Different automated accessibility tools return materially different results for the same page, and a combination of tools reaches higher coverage than any one of them",
            "grade": "strong",
            "boundary": "Four independent comparisons; no single tool was best on every axis in any of them",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Towards Automated Web Accessibility Evaluation: A Comparative Study",
                    "url": "https://consensus.app/papers/details/50bea2267aff554191f2c2b6f82bc738/?utm_source=claude_desktop",
                    "authors": "Siddikjon Gaibullojonovich Abduganiev",
                    "year": 2017
                },
                {
                    "n": 6,
                    "title": "Comparison of Online Accessibility Evaluation Tools: An Analysis of Tool Effectiveness",
                    "url": "https://consensus.app/papers/details/7550ee6b08af5d54baeddae3d1105ef6/?utm_source=claude_desktop",
                    "authors": "Rita Ismailova et al.",
                    "year": 2022
                },
                {
                    "n": 7,
                    "title": "Comparing ten WCAG tools for accessibility evaluation of websites",
                    "url": "https://consensus.app/papers/details/392f43752f8d5ddea8bcff53359be815/?utm_source=claude_desktop",
                    "authors": "Shashank Kumar et al.",
                    "year": 2021
                },
                {
                    "n": 10,
                    "title": "The use of WCAG and automatic tools by computer science students: a case study evaluating MOOC accessibility",
                    "url": "https://consensus.app/papers/details/f0cce08484115e45b70dc248cf1cbc47/?utm_source=claude_desktop",
                    "authors": "Francisco Iniesto et al.",
                    "year": 2024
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
    "What is the worst reported cost?": [
        {
            "area": "system_design",
            "claimId": "system_design-15",
            "claim": "Strong consistency costs far more than that under specific workloads, with reported throughput reductions up to 95 percent and execution times over 20 times slower",
            "grade": "moderate",
            "boundary": "Specific products and workloads: Cassandra reads and Redis writes. Not a general price",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Benchmarking Consistency Levels of Cloud-Distributed NoSQL Databases Using YCSB",
                    "url": "https://consensus.app/papers/details/206599943aa6535ca1f3c8f60e802cca/?utm_source=claude_desktop",
                    "authors": "Saulo Ferreira et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is their report worth?": [
        {
            "area": "system_design",
            "claimId": "system_design-24",
            "claim": "Developer sentiment about being hindered by complexity aligns with measured architectural complexity, so the intuition is real but need not be relied on alone",
            "grade": "moderate",
            "boundary": "Alignment in aggregate, not per developer",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Understanding Architectural Complexity, Maintenance Burden, and Developer Sentiment: A Large-Scale Study",
                    "url": "https://consensus.app/papers/details/7febbc4a6589571eb48e01f097efb5d5/?utm_source=claude_desktop",
                    "authors": "Yuanfang Cai et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is usually found instead?": [
        {
            "area": "system_design",
            "claimId": "system_design-40",
            "claim": "Most industrial microservice systems do not exhibit the technological diversity commonly expected of the style, and very few teams strictly follow the principle that the team which builds a service also runs it",
            "grade": "moderate",
            "boundary": "Observed industrial systems, not what the style permits",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Microservices in Industry: Insights into Technologies, Characteristics, and Software Quality",
                    "url": "https://consensus.app/papers/details/2c505837bdfa5642aa78dcd4293eca56/?utm_source=claude_desktop",
                    "authors": "J. Bogner et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-49",
            "claim": "Microservices let each team choose its own language and database, and teams do",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What is wrong with that split?": [
        {
            "area": "system_design",
            "claimId": "system_design-08",
            "claim": "Migration effort and performance cost are already significant at the intermediate step of a modular monolith, before any move to separate services",
            "grade": "moderate",
            "boundary": "One case study of the modular monolith step",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Stepwise Migration of a Monolith to a Microservices Architecture: Performance and Migration Effort Evaluation",
                    "url": "https://consensus.app/papers/details/ad7335f16c1559b792c5a9486071d303/?utm_source=claude_desktop",
                    "authors": "Diogo Faustino et al.",
                    "year": 2022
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
    "What kind of figure is that?": [
        {
            "area": "system_design",
            "claimId": "system_design-64",
            "claim": "About 36 percent of development time is estimated to be wasted on technical debt interest, and the largest share of that goes on understanding and measuring the debt rather than repaying it",
            "grade": "moderate",
            "boundary": "Self-estimated by 258 survey respondents and 32 interviewees. The figure is a practitioner estimate, not a measurement",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "The Pricey Bill of Technical Debt: When and by Whom will it be Paid?",
                    "url": "https://consensus.app/papers/details/5ec522cbeda85ffc92f2ca82f0ce26aa/?utm_source=claude_desktop",
                    "authors": "Terese Besker et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What limits that evidence?": [
        {
            "area": "system_design",
            "claimId": "system_design-38",
            "claim": "Domain-Driven Design is reported to improve systems and is widely applied to microservice decomposition, but a substantial share of the studies reporting this lack empirical evaluation",
            "grade": "moderate",
            "boundary": "Studies reporting improvement. The empirical thinness is the boundary",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Domain-Driven Design in Software Development: A Systematic Literature Review on Implementation, Challenges, and Effectiveness",
                    "url": "https://consensus.app/papers/details/cc6ff356d6ef50e8b4470e97b5e8f481/?utm_source=claude_desktop",
                    "authors": "Ozan Özkan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What limits the security benefit?": [
        {
            "area": "security",
            "claimId": "security-45",
            "claim": "Security defects are not prevalently discussed in code review, so security coverage is thin even where reviewers are capable of it",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Security Defect Detection via Code Review: A Study of the OpenStack and Qt Communities",
                    "url": "https://consensus.app/papers/details/840c621615cf5fab9d8d81b804cc15e6/?utm_source=claude_desktop",
                    "authors": "Jiaxin Yu et al.",
                    "year": 2023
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
    "What makes simulation training work?": [
        {
            "area": "security",
            "claimId": "security-23",
            "claim": "Simulation-based phishing training reduces susceptibility most when it is adaptive, behaviour-aware and reinforced over time rather than delivered once",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Assessing the Efficacy of Security Awareness Training in Mitigating Phishing Attacks: A Review",
                    "url": "https://consensus.app/papers/details/8f15fb217be058818a72ff5f9474423e/?utm_source=claude_desktop",
                    "authors": "2025",
                    "year": null
                }
            ]
        },
        {
            "area": "security",
            "claimId": "security-51",
            "claim": "Security awareness training changes what employees actually do, not only what they know",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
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
    "What makes them measurably work?": [
        {
            "area": "agile",
            "claimId": "agile-59",
            "claim": "Retrospectives measurably improve process when action items are given owners, tracked independently and sponsored by management",
            "grade": "moderate",
            "boundary": "The one study demonstrating the effect [73] also required a dedicated facilitator; without that scaffolding, follow-through on formulated actions is inconsistent [78]",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "The impact of project retrospectives on process improvement initiatives: A case study",
                    "url": "https://consensus.app/papers/details/c783ac72b9ad57b296b9380c54914636/?utm_source=claude_desktop",
                    "authors": "D. Hayes et al.",
                    "year": 2011
                },
                {
                    "n": 74,
                    "title": "Agile Retrospectives: An Empirical Study of Characteristics and Organizational Learning",
                    "url": "https://consensus.app/papers/details/9dad69e7fa9b5c0599d40fd2b05fa6c7/?utm_source=claude_desktop",
                    "authors": "Alf Magnus Stålesen et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What may a question not claim?": [
        {
            "area": "system_design",
            "claimId": "system_design-23",
            "claim": "Higher architectural complexity is associated with more of a team's effort going to bug fixing rather than to adding features",
            "grade": "moderate",
            "boundary": "Correlational across 1,252 projects and the direction is not established. The effect is amplified only where complexity is already high [51], and code-metric studies contradict one another unless the context and the granularity are fixed [52]",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Understanding Architectural Complexity, Maintenance Burden, and Developer Sentiment: A Large-Scale Study",
                    "url": "https://consensus.app/papers/details/7febbc4a6589571eb48e01f097efb5d5/?utm_source=claude_desktop",
                    "authors": "Yuanfang Cai et al.",
                    "year": 2025
                },
                {
                    "n": 51,
                    "title": "How Much Does Software Complexity Matter for Maintenance Productivity? The Link Between Team Instability and Diversity",
                    "url": "https://consensus.app/papers/details/b71747c8b2a856a9b04d83c0d6dbc9de/?utm_source=claude_desktop",
                    "authors": "M. Benaroch et al.",
                    "year": 2023
                },
                {
                    "n": 52,
                    "title": "Revisiting the debate: Are code metrics useful for measuring maintenance effort?",
                    "url": "https://consensus.app/papers/details/48898fadfbed50d58538aff60353a74d/?utm_source=claude_desktop",
                    "authors": "Reid Holmes et al.",
                    "year": 2022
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
    "What may it not have checked?": [
        {
            "area": "system_design",
            "claimId": "system_design-87",
            "claim": "Distinguishing repeatable read from serializable requires checking predicate operations, which most isolation checkers cannot do, so a database can pass a check and still be wrong at that boundary",
            "grade": "moderate",
            "boundary": "The state of checking tools rather than of databases. Predicate operations are common in real workloads",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Validating Database System Isolation Level Implementations with Version Certificate Recovery",
                    "url": "https://consensus.app/papers/details/d839bb744b285e51a7c8c7c2acb1ec11/?utm_source=claude_desktop",
                    "authors": "Jack Clark et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What may you conclude?": [
        {
            "area": "system_design",
            "claimId": "system_design-23",
            "claim": "Higher architectural complexity is associated with more of a team's effort going to bug fixing rather than to adding features",
            "grade": "moderate",
            "boundary": "Correlational across 1,252 projects and the direction is not established. The effect is amplified only where complexity is already high [51], and code-metric studies contradict one another unless the context and the granularity are fixed [52]",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Understanding Architectural Complexity, Maintenance Burden, and Developer Sentiment: A Large-Scale Study",
                    "url": "https://consensus.app/papers/details/7febbc4a6589571eb48e01f097efb5d5/?utm_source=claude_desktop",
                    "authors": "Yuanfang Cai et al.",
                    "year": 2025
                },
                {
                    "n": 51,
                    "title": "How Much Does Software Complexity Matter for Maintenance Productivity? The Link Between Team Instability and Diversity",
                    "url": "https://consensus.app/papers/details/b71747c8b2a856a9b04d83c0d6dbc9de/?utm_source=claude_desktop",
                    "authors": "M. Benaroch et al.",
                    "year": 2023
                },
                {
                    "n": 52,
                    "title": "Revisiting the debate: Are code metrics useful for measuring maintenance effort?",
                    "url": "https://consensus.app/papers/details/48898fadfbed50d58538aff60353a74d/?utm_source=claude_desktop",
                    "authors": "Reid Holmes et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What most commonly blocks adoption?": [
        {
            "area": "devops",
            "claimId": "devops-10",
            "claim": "Successful DevOps adoption is hindered by organizational culture, technical infrastructure gaps, skill gaps, regulatory compliance requirements, and resource constraints",
            "grade": "strong",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Challenges Affecting the Successful Adoption of DevOps Practices: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/0a91db543e4c5acaa247b250202e77e9/?utm_source=claude_desktop",
                    "authors": "Akalanka Nayanajith et al.",
                    "year": 2024
                },
                {
                    "n": 25,
                    "title": "Critical Challenges to Adopt DevOps Culture in Software Organizations: A Systematic Review",
                    "url": "https://consensus.app/papers/details/4dbb2b7c85575028afc55799821695d7/?utm_source=claude_desktop",
                    "authors": "Muhammad Shoaib Khan et al.",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "Management challenges for DevOps adoption within UK SMEs",
                    "url": "https://consensus.app/papers/details/e77558f54ae25c569a9b6f522e5e7af9/?utm_source=claude_desktop",
                    "authors": "Stephen D. Jones et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-11",
            "claim": "DevOps adoption success factors span technical, organizational, and social/cultural dimensions, with nearly 100 distinct critical success factors identified across the literature",
            "grade": "strong",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "DevOps critical success factors - A systematic literature review",
                    "url": "https://consensus.app/papers/details/7e9f262e7ffd57faae64a6ab42888af7/?utm_source=claude_desktop",
                    "authors": "Nasreen Azad et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-12",
            "claim": "Team collaboration and communication is the DevOps capability most consistently reinforced as crucial across the literature",
            "grade": "strong",
            "boundary": "Converges from three directions: as the top capability [12], as the top critical challenge when absent [25], and as the first CSF grouping [11]",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "DevOps critical success factors - A systematic literature review",
                    "url": "https://consensus.app/papers/details/7e9f262e7ffd57faae64a6ab42888af7/?utm_source=claude_desktop",
                    "authors": "Nasreen Azad et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Capabilities and Practices in DevOps: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/de065ff059c35238981ac36e4d81276f/?utm_source=claude_desktop",
                    "authors": "Ricardo Amaro et al.",
                    "year": 2023
                },
                {
                    "n": 25,
                    "title": "Critical Challenges to Adopt DevOps Culture in Software Organizations: A Systematic Review",
                    "url": "https://consensus.app/papers/details/4dbb2b7c85575028afc55799821695d7/?utm_source=claude_desktop",
                    "authors": "Muhammad Shoaib Khan et al.",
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
    "What most likely differs?": [
        {
            "area": "dsa",
            "claimId": "dsa-23",
            "claim": "Microbenchmark design itself changes reported concurrent data structure performance by 10x to 100x, and can invert which of two implementations looks better",
            "grade": "moderate",
            "boundary": "Single study across three microbenchmarks; the size of the effect is the alarming part and rests on one design",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Performance Anomalies in Concurrent Data Structure Microbenchmarks",
                    "url": "https://consensus.app/papers/details/85150846925559988ae1c0e80eecbadb/?utm_source=claude_desktop",
                    "authors": "Rosina F. Kharal et al.",
                    "year": 2022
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
    "What most likely explains it?": [
        {
            "area": "dsa",
            "claimId": "dsa-17",
            "claim": "Candidates and interviewers disagree about what a technical interview assesses, and the criteria interviewers actually apply vary significantly across companies",
            "grade": "moderate",
            "boundary": "70 evaluations across 9 companies, mock interviews",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "The Tech-Talk Balance: What Technical Interviewers Expect from Technical Candidates",
                    "url": "https://consensus.app/papers/details/7372e4e4dad15d798434e48981393710/?utm_source=claude_desktop",
                    "authors": "Denae Ford et al.",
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
    "What most predicts transformation success?": [
        {
            "area": "agile",
            "claimId": "agile-37",
            "claim": "The most salient success factors for large-scale agile transformation are management support, choosing and customising the agile model, training and coaching, and mindset and alignment",
            "grade": "strong",
            "boundary": "Derived overwhelmingly from experience reports (agile-38). [89] bounds the practical stakes: since framework choice contributes negligibly to team effectiveness, these factors concern the transition rather than the steady state",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "Challenges and success factors for large-scale agile transformations: A systematic literature review",
                    "url": "https://consensus.app/papers/details/09caf9809b345639a8d4ff80e269746e/?utm_source=claude_desktop",
                    "authors": "Kim-Karol Dikert et al.",
                    "year": 2016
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
    "What must be held equal?": [
        {
            "area": "system_design",
            "claimId": "system_design-11",
            "claim": "Microservice deployments consume more CPU and more energy than the equivalent monolith when services are not replicated",
            "grade": "moderate",
            "boundary": "Services not replicated, and workloads held equivalent",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Is it Worth Migrating a Monolith to Microservices? An Experience Report on Performance, Availability and Energy Usage",
                    "url": "https://consensus.app/papers/details/8f232e5c89b45f0ca3e0ba4bfbbd30dd/?utm_source=claude_desktop",
                    "authors": "Vincent Berry et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What must be replicated too?": [
        {
            "area": "system_design",
            "claimId": "system_design-10",
            "claim": "A replicated microservice deployment reaches a performance ceiling unless the API gateway is replicated too, at which point it becomes the bottleneck",
            "grade": "moderate",
            "boundary": "Holds while the gateway is the one unreplicated component",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Is it Worth Migrating a Monolith to Microservices? An Experience Report on Performance, Availability and Energy Usage",
                    "url": "https://consensus.app/papers/details/8f232e5c89b45f0ca3e0ba4bfbbd30dd/?utm_source=claude_desktop",
                    "authors": "Vincent Berry et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What must first be established?": [
        {
            "area": "system_design",
            "claimId": "system_design-82",
            "claim": "For a fixed set of transaction programs, read committed can give the same guarantees as serializability, so the level a workload needs is a property of the workload rather than of the database",
            "grade": "moderate",
            "boundary": "Transaction programs known in advance, as in TPC-C. Robustness must be tested, not assumed",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Robustness Against Read Committed: A Free Transactional Lunch",
                    "url": "https://consensus.app/papers/details/80021d739dce53a8877bac58c05b184c/?utm_source=claude_desktop",
                    "authors": "Brecht Vandevoort et al.",
                    "year": 2022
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
    "What must the system do?": [
        {
            "area": "system_design",
            "claimId": "system_design-44",
            "claim": "By handling partitions explicitly, a designer can trade off all three CAP properties rather than surrendering one of them outright",
            "grade": "strong",
            "boundary": "Designers who handle partitions explicitly",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "CAP twelve years later: How the \"rules\" have changed",
                    "url": "https://consensus.app/papers/details/fb140daceab451c69058083f02a495b8/?utm_source=claude_desktop",
                    "authors": "E. Brewer",
                    "year": 2012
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
    "What often happens to complexity?": [
        {
            "area": "system_design",
            "claimId": "system_design-35",
            "claim": "Repaying architectural debt improves quality in the short term while increasing dependency centralisation, so the architecture can become more complex after the repayment",
            "grade": "moderate",
            "boundary": "A short-term quality gain. Centralisation is the longer-term cost",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Tracing the Lifecycle of Architecture Technical Debt in Software Systems: A Dependency Approach",
                    "url": "https://consensus.app/papers/details/3d3be3cd3504559abce6379266372ff1/?utm_source=claude_desktop",
                    "authors": "E. Sutoyo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What order does adoption actually take?": [
        {
            "area": "security",
            "claimId": "security-08",
            "claim": "Activities for detecting and responding to vulnerabilities are adopted earlier than activities for preventing them",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Infiltrating security into development: exploring the world's largest software security study",
                    "url": "https://consensus.app/papers/details/f7ea4b9a6f2a5a0f8a86ab7373df3aa0/?utm_source=claude_desktop",
                    "authors": "Charles Weir et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What outcome do developers actually report?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-04",
            "claim": "Defect-finding is the stated motivation for code review, but the outcomes developers actually realise are dominated by knowledge transfer, team awareness and generation of alternative solutions",
            "grade": "strong",
            "boundary": "Replicated across Microsoft and open source, by survey and by observation",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Expectations, outcomes, and challenges of modern code review",
                    "url": "https://consensus.app/papers/details/6fc7253ce1565f6b928f40b0b98cafe1/?utm_source=claude_desktop",
                    "authors": "Alberto Bacchelli et al.",
                    "year": 2013
                },
                {
                    "n": 57,
                    "title": "Process Aspects and Social Dynamics of Contemporary Code Review: Insights from Open Source Development and Industrial Practice at Microsoft",
                    "url": "https://consensus.app/papers/details/752cda1dcba25c619b0afca4752a5649/?utm_source=claude_desktop",
                    "authors": "A. Bosu et al.",
                    "year": 2016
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
    "What predicts job performance best?": [
        {
            "area": "dsa",
            "claimId": "dsa-29",
            "claim": "General mental ability is the strongest single predictor of job performance for entry-level jobs, with mean validity around .53, and work sample tests are slightly higher at .54 for selection on current performance",
            "grade": "strong",
            "boundary": "Large meta-analysis, and the most cited work in this ledger by an order of magnitude. It is about jobs generally rather than software specifically, and the authors record adverse impact on minority groups as a finding, not a footnote",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Validity and Utility of Alternative Predictors of Job Performance",
                    "url": "https://consensus.app/papers/details/848d0ece674c59f69b43aacbc5284570/?utm_source=claude_desktop",
                    "authors": "J. Hunter et al.",
                    "year": 1984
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
    "What produced that confidence?": [
        {
            "area": "security",
            "claimId": "security-27",
            "claim": "Repeated security advice is internalised by users as important even when the evidence supporting it is scant",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "User Behaviors and Attitudes Under Password Expiration Policies",
                    "url": "https://consensus.app/papers/details/265d283a911059c4b4a2fe574a3f133f/?utm_source=claude_desktop",
                    "authors": "Hana Habib et al.",
                    "year": null
                }
            ]
        }
    ],
    "What raises detection most?": [
        {
            "area": "security",
            "claimId": "security-39",
            "claim": "Combining static, dynamic and interactive analysis detects more vulnerability classes than any one technique alone",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "On Combining Static, Dynamic and Interactive Analysis Security Testing Tools to Improve OWASP Top Ten Security Vulnerability Detection in Web Applications",
                    "url": "https://consensus.app/papers/details/3468d12429bb5289aa91c09bd2210d6c/?utm_source=claude_desktop",
                    "authors": "Francesc Mateo Tudela et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What raises the level of reflection?": [
        {
            "area": "agile",
            "claimId": "agile-28",
            "claim": "Structured retrospective formats — games, and scaffolding that prompts justification and critique — raise participation and the measured depth of reflection",
            "grade": "strong",
            "boundary": "Includes a randomised controlled experiment [75] and an automated-feedback case study [76], not only qualitative reports",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Game-based Sprint retrospectives: multiple action research",
                    "url": "https://consensus.app/papers/details/6d1865aa62c0569d944bf709e3ad97d4/?utm_source=claude_desktop",
                    "authors": "Adam Przybyłek et al.",
                    "year": 2021
                },
                {
                    "n": 33,
                    "title": "Improving Agile Retrospectives through Metacognitive Scaffolding",
                    "url": "https://consensus.app/papers/details/89b620859b3e5893b9bdebf477f96579/?utm_source=claude_desktop",
                    "authors": "Ahsun Tariq et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What ranked highest?": [
        {
            "area": "system_design",
            "claimId": "system_design-05",
            "claim": "Maintainability and scalability are consistently ranked by practitioners as the dominant motivations for migrating to microservices, ahead of performance",
            "grade": "strong",
            "boundary": "What practitioners say motivated them, not what the migration delivered, which is `-06`",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Processes, Motivations, and Issues for Migrating to Microservices Architectures: An Empirical Investigation",
                    "url": "https://consensus.app/papers/details/09ffec8f82ed5affa4c552e677e84374/?utm_source=claude_desktop",
                    "authors": "D. Taibi et al.",
                    "year": 2017
                },
                {
                    "n": 44,
                    "title": "Migrating Towards Microservice Architectures: An Industrial Survey",
                    "url": "https://consensus.app/papers/details/9b4e4529708f531697184a9e28ba4daf/?utm_source=claude_desktop",
                    "authors": "Paolo Di Francesco et al.",
                    "year": 2018
                },
                {
                    "n": 45,
                    "title": "Insights on Microservice Architecture Through the Eyes of Industry Practitioners",
                    "url": "https://consensus.app/papers/details/a722f92bbf0754978766ee9f1512b18f/?utm_source=claude_desktop",
                    "authors": "Vinicius L. Nogueira et al.",
                    "year": 2024
                },
                {
                    "n": 46,
                    "title": "Are we speaking the industry language? The practice and literature of modernizing legacy systems with microservices",
                    "url": "https://consensus.app/papers/details/d1578f4382be50e9a74c2d46ce359301/?utm_source=claude_desktop",
                    "authors": "T. Colanzi et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What reconciles the two results?": [
        {
            "area": "system_design",
            "claimId": "system_design-01",
            "claim": "On a single machine, a monolith outperforms an equivalent microservice-based implementation of the same application",
            "grade": "moderate",
            "boundary": "One machine, no replication. Reverses once both are replicated and scaled out, which is `-09`",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Monolithic vs. Microservice Architecture: A Performance and Scalability Evaluation",
                    "url": "https://consensus.app/papers/details/0ee46fad63a552bbb75d588b3b25938b/?utm_source=claude_desktop",
                    "authors": "G. Blinowski et al.",
                    "year": 2022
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
    "What reduces the cost most?": [
        {
            "area": "system_design",
            "claimId": "system_design-18",
            "claim": "Coordinating read and write consistency settings together can minimise latency while still guaranteeing strong consistency, so the cost is a function of configuration rather than a fixed price",
            "grade": "moderate",
            "boundary": "Per-workload tuning with read and write settings coordinated. The floor stays above eventual consistency",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Interplaying Cassandra NoSQL Consistency and Performance: A Benchmarking Approach",
                    "url": "https://consensus.app/papers/details/efbb073bfbab58ae8f88180e007b6606/?utm_source=claude_desktop",
                    "authors": "A. Gorbenko et al.",
                    "year": 2020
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
    "What rose alongside the speed?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-29",
            "claim": "AI-assisted code generation reduces development time while raising defect density and cyclomatic complexity relative to manual implementation",
            "grade": "moderate",
            "boundary": "Weakest sourcing in this ledger: one 0-citation 2026 paper and one 21-participant study using lines added and deleted as a proxy. Do not grade higher without corroboration",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Vibe Coding and its Quality Implication: An Empirical Study of AI-Native Development Practices on Software Reliability",
                    "url": "https://consensus.app/papers/details/cdd6e65038555f2cb99f0ed56191ebb8/?utm_source=claude_desktop",
                    "authors": "Somasundaraprabhu Suryanarayanan",
                    "year": 2026
                },
                {
                    "n": 41,
                    "title": "Is GitHub Copilot a Substitute for Human Pair-programming? An Empirical Study",
                    "url": "https://consensus.app/papers/details/3902cb4af62d57c2b4293606f7628304/?utm_source=claude_desktop",
                    "authors": "Saki Imai",
                    "year": 2022
                }
            ]
        }
    ],
    "What separates the two?": [
        {
            "area": "system_design",
            "claimId": "system_design-15",
            "claim": "Strong consistency costs far more than that under specific workloads, with reported throughput reductions up to 95 percent and execution times over 20 times slower",
            "grade": "moderate",
            "boundary": "Specific products and workloads: Cassandra reads and Redis writes. Not a general price",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Benchmarking Consistency Levels of Cloud-Distributed NoSQL Databases Using YCSB",
                    "url": "https://consensus.app/papers/details/206599943aa6535ca1f3c8f60e802cca/?utm_source=claude_desktop",
                    "authors": "Saulo Ferreira et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What separates their external quality?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-08",
            "claim": "Test-first and iterative test-last produce indistinguishable external quality once cycle granularity is held constant",
            "grade": "moderate",
            "boundary": "Same evidence base as -07",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?",
                    "url": "https://consensus.app/papers/details/ab77b4486d155c40b4f2cb88bffd5374/?utm_source=claude_desktop",
                    "authors": "D. Fucci et al.",
                    "year": 2016
                },
                {
                    "n": 12,
                    "title": "A family of experiments on test-driven development",
                    "url": "https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop",
                    "authors": "Adrián Santos et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What settles it?": [
        {
            "area": "dsa",
            "claimId": "dsa-20",
            "claim": "The data structure with the lowest asymptotic complexity is not always the fastest in practice, and performance profiles vary drastically and non-linearly with the computational architecture",
            "grade": "moderate",
            "boundary": "One study, and its domain is non-dominated set structures rather than general-purpose collections. The pattern it reports is corroborated by [30] and [26]",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Data structures for non-dominated sets: implementations and empirical assessment of two decades of advances",
                    "url": "https://consensus.app/papers/details/bc945a290ede5609bb5f82d318a74e4f/?utm_source=claude_desktop",
                    "authors": "J. Fieldsend",
                    "year": 2020
                }
            ]
        },
        {
            "area": "dsa",
            "claimId": "dsa-28",
            "claim": "Asymptotic complexity identifies which of two implementations will run faster on real input",
            "grade": "folklore",
            "boundary": "This is the practical inference, not the mathematics, and it is the inference the measurements contradict. Structures with the lowest big O are not always the best performing, rankings invert across architectures, and the benchmark harness alone can move reported results by 10x to 100x. **Nothing here disputes the asymptotics.** The claim being graded is that they answer the question a developer is actually asking",
            "role": "distractor",
            "sources": [
                {
                    "n": 23,
                    "title": "Data structures for non-dominated sets: implementations and empirical assessment of two decades of advances",
                    "url": "https://consensus.app/papers/details/bc945a290ede5609bb5f82d318a74e4f/?utm_source=claude_desktop",
                    "authors": "J. Fieldsend",
                    "year": 2020
                },
                {
                    "n": 26,
                    "title": "Performance Anomalies in Concurrent Data Structure Microbenchmarks",
                    "url": "https://consensus.app/papers/details/85150846925559988ae1c0e80eecbadb/?utm_source=claude_desktop",
                    "authors": "Rosina F. Kharal et al.",
                    "year": 2022
                },
                {
                    "n": 27,
                    "title": "JBrainy: Micro-benchmarking Java Collections with Interference",
                    "url": "https://consensus.app/papers/details/62837d71a9495431b950dfdf98f2b658/?utm_source=claude_desktop",
                    "authors": "N. Couderc et al.",
                    "year": 2020
                },
                {
                    "n": 29,
                    "title": "RIP Linked List",
                    "url": "https://consensus.app/papers/details/21e4352ec4ab5540886a0618af2a6dc3/?utm_source=claude_desktop",
                    "authors": "B. Sonntag et al.",
                    "year": 2023
                },
                {
                    "n": 30,
                    "title": "Graph and Hashing Algorithms for Modern Architectures: Design and Performance",
                    "url": "https://consensus.app/papers/details/cf362e0e1bd3583fae72a65e5fded360/?utm_source=claude_desktop",
                    "authors": "John R. Black et al.",
                    "year": 1998
                }
            ]
        }
    ],
    "What shape does it take?": [
        {
            "area": "system_design",
            "claimId": "system_design-21",
            "claim": "Tightly coupled components cost significantly more to maintain than loosely coupled ones, and a small number of components generate a large proportion of total maintenance cost",
            "grade": "strong",
            "boundary": "Component-level coupling in large codebases. Correlational",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Technical debt and system architecture: The impact of coupling on defect-related activity",
                    "url": "https://consensus.app/papers/details/3d768c420a615e4d839da568d32dc8a8/?utm_source=claude_desktop",
                    "authors": "Alan MacCormack et al.",
                    "year": 2016
                },
                {
                    "n": 19,
                    "title": "Understanding Architectural Complexity, Maintenance Burden, and Developer Sentiment: A Large-Scale Study",
                    "url": "https://consensus.app/papers/details/7febbc4a6589571eb48e01f097efb5d5/?utm_source=claude_desktop",
                    "authors": "Yuanfang Cai et al.",
                    "year": 2025
                },
                {
                    "n": 20,
                    "title": "Identifying and Quantifying Architectural Debt",
                    "url": "https://consensus.app/papers/details/ca477bc13fbe5720954093d7eda2866e/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2016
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
    "What share can automation actually check?": [
        {
            "area": "frontend",
            "claimId": "frontend-01",
            "claim": "Automated accessibility tools cover at most about half of the WCAG success criteria, with completeness between 14% and 38% and correctness between 66% and 71%, so relying on them alone leaves most criteria unexamined",
            "grade": "strong",
            "boundary": "The exact percentages are tool-specific and move as tools improve; the shape, that automation covers a minority, is what replicates",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Towards Automated Web Accessibility Evaluation: A Comparative Study",
                    "url": "https://consensus.app/papers/details/50bea2267aff554191f2c2b6f82bc738/?utm_source=claude_desktop",
                    "authors": "Siddikjon Gaibullojonovich Abduganiev",
                    "year": 2017
                },
                {
                    "n": 2,
                    "title": "Benchmarking web accessibility evaluation tools: measuring the harm of sole reliance on automated tests",
                    "url": "https://consensus.app/papers/details/8ebad74318df5081a74b1b8090972199/?utm_source=claude_desktop",
                    "authors": "Markel Vigo et al.",
                    "year": 2013
                },
                {
                    "n": 5,
                    "title": "Coverage of web accessibility guidelines provided by automated checking tools",
                    "url": "https://consensus.app/papers/details/af5f0795db985afa9aa3d50df321c922/?utm_source=claude_desktop",
                    "authors": "Thomas Fischer et al.",
                    "year": 2025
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
    "What share of effort do they take?": [
        {
            "area": "system_design",
            "claimId": "system_design-25",
            "claim": "A small share of a project's files, when architecturally connected through design flaws, accounts for a large share of its maintenance effort",
            "grade": "strong",
            "boundary": "Files connected through design flaws, not any small share of files",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Identifying and Quantifying Architectural Debt",
                    "url": "https://consensus.app/papers/details/ca477bc13fbe5720954093d7eda2866e/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2016
                },
                {
                    "n": 21,
                    "title": "Detecting the Locations and Predicting the Maintenance Costs of Compound Architectural Debts",
                    "url": "https://consensus.app/papers/details/7a20b7e5f0cd507191f1f2aeac2dd2c1/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2021
                },
                {
                    "n": 18,
                    "title": "Technical debt and system architecture: The impact of coupling on defect-related activity",
                    "url": "https://consensus.app/papers/details/3d768c420a615e4d839da568d32dc8a8/?utm_source=claude_desktop",
                    "authors": "Alan MacCormack et al.",
                    "year": 2016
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
    "What should be checked first?": [
        {
            "area": "system_design",
            "claimId": "system_design-02",
            "claim": "Vertical scaling is more cost-effective than horizontal scaling for applications that do not have very large concurrent user counts",
            "grade": "moderate",
            "boundary": "Applications below very large concurrent user counts. Untested above them",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Monolithic vs. Microservice Architecture: A Performance and Scalability Evaluation",
                    "url": "https://consensus.app/papers/details/0ee46fad63a552bbb75d588b3b25938b/?utm_source=claude_desktop",
                    "authors": "G. Blinowski et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-52",
            "claim": "Horizontal scaling is the cost-effective way to add capacity",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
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
    "What should you check next?": [
        {
            "area": "system_design",
            "claimId": "system_design-35",
            "claim": "Repaying architectural debt improves quality in the short term while increasing dependency centralisation, so the architecture can become more complex after the repayment",
            "grade": "moderate",
            "boundary": "A short-term quality gain. Centralisation is the longer-term cost",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Tracing the Lifecycle of Architecture Technical Debt in Software Systems: A Dependency Approach",
                    "url": "https://consensus.app/papers/details/3d3be3cd3504559abce6379266372ff1/?utm_source=claude_desktop",
                    "authors": "E. Sutoyo et al.",
                    "year": 2025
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
    "What should you compare instead?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-14",
            "claim": "Code smell counts are strongly confounded by system size and are unsuitable for comparing maintainability across systems of differing size; expert judgement was the more accurate system-level assessment",
            "grade": "moderate",
            "boundary": "Four systems, one study",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Code smells as system-level indicators of maintainability: An empirical study",
                    "url": "https://consensus.app/papers/details/58ad0b8b4b1f5d51add1f85feac20ce7/?utm_source=claude_desktop",
                    "authors": "A. Yamashita et al.",
                    "year": 2013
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
    "What should you look at?": [
        {
            "area": "system_design",
            "claimId": "system_design-25",
            "claim": "A small share of a project's files, when architecturally connected through design flaws, accounts for a large share of its maintenance effort",
            "grade": "strong",
            "boundary": "Files connected through design flaws, not any small share of files",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Identifying and Quantifying Architectural Debt",
                    "url": "https://consensus.app/papers/details/ca477bc13fbe5720954093d7eda2866e/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2016
                },
                {
                    "n": 21,
                    "title": "Detecting the Locations and Predicting the Maintenance Costs of Compound Architectural Debts",
                    "url": "https://consensus.app/papers/details/7a20b7e5f0cd507191f1f2aeac2dd2c1/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2021
                },
                {
                    "n": 18,
                    "title": "Technical debt and system architecture: The impact of coupling on defect-related activity",
                    "url": "https://consensus.app/papers/details/3d768c420a615e4d839da568d32dc8a8/?utm_source=claude_desktop",
                    "authors": "Alan MacCormack et al.",
                    "year": 2016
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
    "What sits below the top two?": [
        {
            "area": "system_design",
            "claimId": "system_design-05",
            "claim": "Maintainability and scalability are consistently ranked by practitioners as the dominant motivations for migrating to microservices, ahead of performance",
            "grade": "strong",
            "boundary": "What practitioners say motivated them, not what the migration delivered, which is `-06`",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Processes, Motivations, and Issues for Migrating to Microservices Architectures: An Empirical Investigation",
                    "url": "https://consensus.app/papers/details/09ffec8f82ed5affa4c552e677e84374/?utm_source=claude_desktop",
                    "authors": "D. Taibi et al.",
                    "year": 2017
                },
                {
                    "n": 44,
                    "title": "Migrating Towards Microservice Architectures: An Industrial Survey",
                    "url": "https://consensus.app/papers/details/9b4e4529708f531697184a9e28ba4daf/?utm_source=claude_desktop",
                    "authors": "Paolo Di Francesco et al.",
                    "year": 2018
                },
                {
                    "n": 45,
                    "title": "Insights on Microservice Architecture Through the Eyes of Industry Practitioners",
                    "url": "https://consensus.app/papers/details/a722f92bbf0754978766ee9f1512b18f/?utm_source=claude_desktop",
                    "authors": "Vinicius L. Nogueira et al.",
                    "year": 2024
                },
                {
                    "n": 46,
                    "title": "Are we speaking the industry language? The practice and literature of modernizing legacy systems with microservices",
                    "url": "https://consensus.app/papers/details/d1578f4382be50e9a74c2d46ce359301/?utm_source=claude_desktop",
                    "authors": "T. Colanzi et al.",
                    "year": 2021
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
    "What still constrains the design?": [
        {
            "area": "system_design",
            "claimId": "system_design-17",
            "claim": "The consistency and latency trade-off applies even when no network partition is occurring, which is the part of the design space the CAP theorem does not describe",
            "grade": "strong",
            "boundary": "Normal operation with no partition. The partition case is `-43`",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Consistency Tradeoffs in Modern Distributed Database System Design: CAP is Only Part of the Story",
                    "url": "https://consensus.app/papers/details/d7a9524717475bfc8eb97005f5b453cd/?utm_source=claude_desktop",
                    "authors": "D. Abadi",
                    "year": 2012
                },
                {
                    "n": 37,
                    "title": "Consistency issue and related trade-offs in distributed replicated systems and databases: a review",
                    "url": "https://consensus.app/papers/details/edb424a495165c61b1d93209d7f4d224/?utm_source=claude_desktop",
                    "authors": "J. Ahmed et al.",
                    "year": 2023
                },
                {
                    "n": 48,
                    "title": "A Critique of the CAP Theorem",
                    "url": "https://consensus.app/papers/details/b6624b9734555996bb3e041a27056e18/?utm_source=claude_desktop",
                    "authors": "Martin Kleppmann",
                    "year": 2015
                }
            ]
        }
    ],
    "What still trades against consistency?": [
        {
            "area": "system_design",
            "claimId": "system_design-17",
            "claim": "The consistency and latency trade-off applies even when no network partition is occurring, which is the part of the design space the CAP theorem does not describe",
            "grade": "strong",
            "boundary": "Normal operation with no partition. The partition case is `-43`",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Consistency Tradeoffs in Modern Distributed Database System Design: CAP is Only Part of the Story",
                    "url": "https://consensus.app/papers/details/d7a9524717475bfc8eb97005f5b453cd/?utm_source=claude_desktop",
                    "authors": "D. Abadi",
                    "year": 2012
                },
                {
                    "n": 37,
                    "title": "Consistency issue and related trade-offs in distributed replicated systems and databases: a review",
                    "url": "https://consensus.app/papers/details/edb424a495165c61b1d93209d7f4d224/?utm_source=claude_desktop",
                    "authors": "J. Ahmed et al.",
                    "year": 2023
                },
                {
                    "n": 48,
                    "title": "A Critique of the CAP Theorem",
                    "url": "https://consensus.app/papers/details/b6624b9734555996bb3e041a27056e18/?utm_source=claude_desktop",
                    "authors": "Martin Kleppmann",
                    "year": 2015
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-47",
            "claim": "A distributed system must give up one of consistency, availability or partition tolerance",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What stops you?": [
        {
            "area": "system_design",
            "claimId": "system_design-12",
            "claim": "Monolith decomposition into microservices remains immature as a practice: standardised metrics, datasets and baselines have not been established, and tool support is thin",
            "grade": "strong",
            "boundary": "The research practice and its tooling, not any one team's migration",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Decomposition of Monolith Applications Into Microservices Architectures: A Systematic Review",
                    "url": "https://consensus.app/papers/details/410066e0a3265e6a97b3945d724b2894/?utm_source=claude_desktop",
                    "authors": "Yalemisew M. Abgaz et al.",
                    "year": 2023
                },
                {
                    "n": 9,
                    "title": "A Survey on Microservices Architecture: Principles, Patterns and Migration Challenges",
                    "url": "https://consensus.app/papers/details/fb2ce3446d075152aa64f1d987e4c0c9/?utm_source=claude_desktop",
                    "authors": "Victor Velepucha et al.",
                    "year": 2023
                },
                {
                    "n": 1,
                    "title": "Migration of monolithic systems to microservices: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/16768cd06c615fb8a2bd0b8a166a091a/?utm_source=claude_desktop",
                    "authors": "Ana C. Martínez Saucedo et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What strengthens the effect?": [
        {
            "area": "system_design",
            "claimId": "system_design-34",
            "claim": "Files carrying architectural smells co-change more frequently than clean files, and the effect strengthens as the files grow larger",
            "grade": "moderate",
            "boundary": "Files carrying smells. The effect strengthens with size, so size is a confound",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "An empirical study on architectural smells through a pipeline for continuous technical debt assessment",
                    "url": "https://consensus.app/papers/details/5663cc896b355152b2268ca58f503e08/?utm_source=claude_desktop",
                    "authors": "Matteo Bochicchio et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What transfers to your site?": [
        {
            "area": "frontend",
            "claimId": "frontend-11",
            "claim": "Longer page load time is associated with lower conversion and higher abandonment, but the effect size varies enough between sites, metrics and acquisition channels that it has to be measured per site",
            "grade": "strong",
            "boundary": "Four independent commercial settings plus a controlled online-retail study; direction is not in doubt, magnitude always is",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "The Impact of Web Pages' Load Time on the Conversion Rate of an E-Commerce Platform",
                    "url": "https://consensus.app/papers/details/df8e637d8ecc5ebead7191cb50f01da7/?utm_source=claude_desktop",
                    "authors": "Wiktor Stadnik et al.",
                    "year": 2017
                },
                {
                    "n": 16,
                    "title": "EFFECTS OF LOADING SPEED ON THE SITE TRAFFIC CONVERSION",
                    "url": "https://consensus.app/papers/details/c5ec158f572359ffa39301f07a9e955a/?utm_source=claude_desktop",
                    "authors": "M. Yakovliev et al.",
                    "year": 2019
                },
                {
                    "n": 17,
                    "title": "On Latency of E-Commerce Platforms",
                    "url": "https://consensus.app/papers/details/d33d9550af3d562ba2bbe4ceb8e2834a/?utm_source=claude_desktop",
                    "authors": "Marcus Basalla et al.",
                    "year": 2021
                },
                {
                    "n": 18,
                    "title": "Measuring the Effect of User-Perceived Load Metrics on Conversion Rate in the Context of TransferWise",
                    "url": "https://consensus.app/papers/details/23d81f1690ef57aeb04a85fb6b401e07/?utm_source=claude_desktop",
                    "authors": "Oliver Viljamaa et al.",
                    "year": null
                },
                {
                    "n": 40,
                    "title": "Need for Speed: The Impact of In-Process Delays on Customer Behavior in Online Retail",
                    "url": "https://consensus.app/papers/details/05bb8ce52f185cd58e2f8e933fe956ac/?utm_source=claude_desktop",
                    "authors": "Santiago Gallino et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "frontend",
            "claimId": "frontend-28",
            "claim": "The widely quoted per-100-milliseconds conversion figures transfer between sites",
            "grade": "folklore",
            "boundary": "The best-known figures come from single companies in single years, and the controlled work reports effects varying by site, device, familiarity, acquisition channel and journey stage. The direction replicates everywhere; the coefficient replicates nowhere. `-11` is the supported form of this",
            "role": "distractor",
            "sources": [
                {
                    "n": 17,
                    "title": "On Latency of E-Commerce Platforms",
                    "url": "https://consensus.app/papers/details/d33d9550af3d562ba2bbe4ceb8e2834a/?utm_source=claude_desktop",
                    "authors": "Marcus Basalla et al.",
                    "year": 2021
                },
                {
                    "n": 40,
                    "title": "Need for Speed: The Impact of In-Process Delays on Customer Behavior in Online Retail",
                    "url": "https://consensus.app/papers/details/05bb8ce52f185cd58e2f8e933fe956ac/?utm_source=claude_desktop",
                    "authors": "Santiago Gallino et al.",
                    "year": 2022
                },
                {
                    "n": 41,
                    "title": "Seven rules of thumb for web site experimenters",
                    "url": "https://consensus.app/papers/details/7a9217ae30875239aa48c3f1e0759e96/?utm_source=claude_desktop",
                    "authors": "Ron Kohavi et al.",
                    "year": 2014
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
    "What usually follows?": [
        {
            "area": "system_design",
            "claimId": "system_design-96",
            "claim": "Erosion symptoms surface in code review discussions, and most reviews that identify one lead to its removal, though the share of review comments that discuss erosion is small",
            "grade": "moderate",
            "boundary": "Two OpenStack projects, 21,274 comments checked by hand. Architectural violation, duplicate functionality and cyclic dependency were the symptoms found most",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Symptoms of Architecture Erosion in Code Reviews: A Study of Two OpenStack Projects",
                    "url": "https://consensus.app/papers/details/15def7a6ea685ecea36edf3846676a86/?utm_source=claude_desktop",
                    "authors": "Ruiyin Li et al.",
                    "year": 2022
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
    "What varies most between the two?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-01",
            "claim": "Low-quality code carries substantially more defects, takes markedly longer to change, and has far less predictable issue-resolution times than high-quality code",
            "grade": "moderate",
            "boundary": "One study of 39 proprietary codebases, with quality assessed by the authors' own tool; the direction is consistent with the metric literature but the effect sizes are not replicated",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Code Red: The Business Impact of Code Quality - A Quantitative Study of 39 Proprietary Production Codebases",
                    "url": "https://consensus.app/papers/details/5c782fd4c19a59cea50dd50bc502d224/?utm_source=claude_desktop",
                    "authors": "Adam Tornhill et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What was that baseline?": [
        {
            "area": "system_design",
            "claimId": "system_design-77",
            "claim": "Replacing a CPU-threshold autoscaler with multi-objective optimisation of cost against availability yielded one to two more nines of availability and 6 to 18 percent lower cost",
            "grade": "moderate",
            "boundary": "Two open-source microservice applications. The gap is against the default CPU-based autoscaler, not against a tuned one",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Cost-Availability Aware Scaling: Towards Optimal Scaling of Cloud Services",
                    "url": "https://consensus.app/papers/details/493984d1705450f88ad79ad64251bfaa/?utm_source=claude_desktop",
                    "authors": "André Bento et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What was the average prediction error?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-41",
            "claim": "Structural code measures alone cannot predict code understandability to a useful accuracy",
            "grade": "moderate",
            "boundary": "One study with students on real maintenance tasks; average prediction error around 30 percent. Argues process measures are needed, which is untested here",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "An empirical study on software understandability and its dependence on code characteristics",
                    "url": "https://consensus.app/papers/details/46c14e17ca0f5699bbe874453cbbc7da/?utm_source=claude_desktop",
                    "authors": "L. Lavazza et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What weakens it as a tool?": [
        {
            "area": "system_design",
            "claimId": "system_design-45",
            "claim": "CAP's definitions are ambiguous and its formalisation contested enough that its usefulness as a practical reasoning tool is disputed",
            "grade": "moderate",
            "boundary": "A critique of the formalisation, not of the trade-off",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "A Critique of the CAP Theorem",
                    "url": "https://consensus.app/papers/details/b6624b9734555996bb3e041a27056e18/?utm_source=claude_desktop",
                    "authors": "Martin Kleppmann",
                    "year": 2015
                }
            ]
        }
    ],
    "What weakens that evidence base?": [
        {
            "area": "security",
            "claimId": "security-21",
            "claim": "Most primary studies report training as effective regardless of topic or delivery method, but the literature is dominated by small samples and non-experimental pretest-posttest designs",
            "grade": "strong",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "A systematic review of current cybersecurity training methods",
                    "url": "https://consensus.app/papers/details/6ab7bfea9d445e46a814c51dfd9e70e7/?utm_source=claude_desktop",
                    "authors": "Julia Prümmer et al.",
                    "year": 2023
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
    "What will their list favour?": [
        {
            "area": "system_design",
            "claimId": "system_design-67",
            "claim": "What a practitioner names as the causes and effects of technical debt depends on their experience level, and a team of uniform experience is worse at managing it",
            "grade": "moderate",
            "boundary": "Survey of 227 practitioners. Experienced developers name human factors as causes, less experienced ones name technical issues",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "How Experience Impacts Practitioners' Perception of Causes and Effects of Technical Debt",
                    "url": "https://consensus.app/papers/details/cbb36b4a0e5852158dfefdcac8e95c2b/?utm_source=claude_desktop",
                    "authors": "S. Freire et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-66",
            "claim": "Developers agree on what causes technical debt",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What will you mostly find?": [
        {
            "area": "system_design",
            "claimId": "system_design-37",
            "claim": "Architecture evaluation is among the more mature sub-areas of software architecture research, while most empirical work in the field is case-study based rather than experimental",
            "grade": "moderate",
            "boundary": "The research field, not any one evaluation",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Evidence in software architecture, a systematic literature review",
                    "url": "https://consensus.app/papers/details/a750fb7c12f2568baedf48dde699a68c/?utm_source=claude_desktop",
                    "authors": "Nadia Qureshi et al.",
                    "year": 2013
                },
                {
                    "n": 17,
                    "title": "Applying empirical software engineering to software architecture: challenges and lessons learned",
                    "url": "https://consensus.app/papers/details/cdf2aa383e295baeb47e8a643dc0e998/?utm_source=claude_desktop",
                    "authors": "D. Falessi et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "What would cost less?": [
        {
            "area": "system_design",
            "claimId": "system_design-86",
            "claim": "Releasing a surplus instance immediately wastes the rest of its billing period, and quarantining it until that period ends cut rental cost by about 7 percent",
            "grade": "moderate",
            "boundary": "Simulation of web application autoscaling under per-period billing. The gain depends on the billing granularity",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Auto-scaling web applications in clouds: A cost-aware approach",
                    "url": "https://consensus.app/papers/details/5f39cdab98f358b5a5f31b2277fd2a93/?utm_source=claude_desktop",
                    "authors": "M. Aslanpour et al.",
                    "year": 2017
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
    "What would reduce it most?": [
        {
            "area": "system_design",
            "claimId": "system_design-16",
            "claim": "Geographic distribution, not the consistency setting alone, is what makes strong consistency expensive: the same cluster spread across regions showed read and write latency increases of several hundred percent",
            "grade": "moderate",
            "boundary": "Multi-region deployments. The same cluster centralised costs about 22 percent and globally distributed up to 600 percent [33], and which operation suffers differs by product [35]",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Performance evaluation of various deployment scenarios of the 3-replicated Cassandra NoSQL cluster on AWS",
                    "url": "https://consensus.app/papers/details/b376ec2db6195d7f9096ab5b769cef7f/?utm_source=claude_desktop",
                    "authors": "A. Gorbenko et al.",
                    "year": 2021
                },
                {
                    "n": 35,
                    "title": "Impacts of data consistency levels in cloud-based NoSQL for data-intensive applications",
                    "url": "https://consensus.app/papers/details/0b5142664a7159afacc5f75c1e0c8955/?utm_source=claude_desktop",
                    "authors": "Saulo Ferreira et al.",
                    "year": 2024
                }
            ]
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
    "When are most smells introduced?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-13",
            "claim": "Most code smells are introduced when the affected file is first committed, contradicting the common belief that smells accumulate gradually through evolutionary maintenance",
            "grade": "moderate",
            "boundary": "One large mining study; introduction at creation is measured against commit history, not intent",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "When and Why Your Code Starts to Smell Bad (and Whether the Smells Go Away)",
                    "url": "https://consensus.app/papers/details/ce1ec644d1d954b19ad6fe105483c2b7/?utm_source=claude_desktop",
                    "authors": "Michele Tufano et al.",
                    "year": 2017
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
    "When does CAP actually constrain you?": [
        {
            "area": "system_design",
            "claimId": "system_design-43",
            "claim": "The CAP theorem constrains a system only while a partition is occurring, and imposes no restriction on its capabilities during normal operation",
            "grade": "strong",
            "boundary": "While a partition is occurring, and nothing else",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Consistency Tradeoffs in Modern Distributed Database System Design: CAP is Only Part of the Story",
                    "url": "https://consensus.app/papers/details/d7a9524717475bfc8eb97005f5b453cd/?utm_source=claude_desktop",
                    "authors": "D. Abadi",
                    "year": 2012
                },
                {
                    "n": 49,
                    "title": "CAP twelve years later: How the \"rules\" have changed",
                    "url": "https://consensus.app/papers/details/fb140daceab451c69058083f02a495b8/?utm_source=claude_desktop",
                    "authors": "E. Brewer",
                    "year": 2012
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-47",
            "claim": "A distributed system must give up one of consistency, availability or partition tolerance",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "When does that match serializability?": [
        {
            "area": "system_design",
            "claimId": "system_design-82",
            "claim": "For a fixed set of transaction programs, read committed can give the same guarantees as serializability, so the level a workload needs is a property of the workload rather than of the database",
            "grade": "moderate",
            "boundary": "Transaction programs known in advance, as in TPC-C. Robustness must be tested, not assumed",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Robustness Against Read Committed: A Free Transactional Lunch",
                    "url": "https://consensus.app/papers/details/80021d739dce53a8877bac58c05b184c/?utm_source=claude_desktop",
                    "authors": "Brecht Vandevoort et al.",
                    "year": 2022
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
    "Where did it surface?": [
        {
            "area": "system_design",
            "claimId": "system_design-96",
            "claim": "Erosion symptoms surface in code review discussions, and most reviews that identify one lead to its removal, though the share of review comments that discuss erosion is small",
            "grade": "moderate",
            "boundary": "Two OpenStack projects, 21,274 comments checked by hand. Architectural violation, duplicate functionality and cyclic dependency were the symptoms found most",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Symptoms of Architecture Erosion in Code Reviews: A Study of Two OpenStack Projects",
                    "url": "https://consensus.app/papers/details/15def7a6ea685ecea36edf3846676a86/?utm_source=claude_desktop",
                    "authors": "Ruiyin Li et al.",
                    "year": 2022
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
    "Where does coupling reappear?": [
        {
            "area": "system_design",
            "claimId": "system_design-90",
            "claim": "The recommended one-service-per-team arrangement is rare in practice, and the organisational coupling that results is caused mainly by the leaders and major contributors who work across several services",
            "grade": "moderate",
            "boundary": "38 open-source microservice projects. Contribution coupling, which is visible in commits rather than in the code structure",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Exploring microservice ownership and organizational coupling in open-source projects: an empirical study",
                    "url": "https://consensus.app/papers/details/92d6e8db97c7560c81dc125976df9496/?utm_source=claude_desktop",
                    "authors": "Xiaozhou Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where does detection actually concentrate?": [
        {
            "area": "security",
            "claimId": "security-14",
            "claim": "Vulnerability detection effort concentrates in the testing phase rather than being distributed across the lifecycle, despite the lifecycle-wide guidance in secure-SDLC models",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "An Empirical Study of Security Smells in Python Applications: Identification, Impact, and Mitigation Practices",
                    "url": "https://consensus.app/papers/details/c71e0cba43d550239c801675f04c6b62/?utm_source=claude_desktop",
                    "authors": "R. Almutairi et al.",
                    "year": 2026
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
    "Where does format actually matter?": [
        {
            "area": "security",
            "claimId": "security-24",
            "claim": "Delivery methods are close to equivalent for raising knowledge, but differ for changing behaviour and for shifting attitudes",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Assessment of the Impact of Information Security Awareness Training Methods on Knowledge, Attitude, and Behavior",
                    "url": "https://consensus.app/papers/details/a4a9d32a8f545c3d86d51a989067b914/?utm_source=claude_desktop",
                    "authors": "Bader Alkhazi et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Where does its adoption actually sit?": [
        {
            "area": "security",
            "claimId": "security-13",
            "claim": "Threat modelling is among the least adopted security practices in reported industry surveys, far behind penetration testing and code review",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "An Empirical Study of Security Smells in Python Applications: Identification, Impact, and Mitigation Practices",
                    "url": "https://consensus.app/papers/details/c71e0cba43d550239c801675f04c6b62/?utm_source=claude_desktop",
                    "authors": "R. Almutairi et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "A Multivocal Literature Review on the Effectiveness of Security Threat Modeling",
                    "url": "https://consensus.app/papers/details/2ac266a09c515457ade3405a67d8a294/?utm_source=claude_desktop",
                    "authors": "Anh-Duy Tran et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where does most of it go?": [
        {
            "area": "system_design",
            "claimId": "system_design-64",
            "claim": "About 36 percent of development time is estimated to be wasted on technical debt interest, and the largest share of that goes on understanding and measuring the debt rather than repaying it",
            "grade": "moderate",
            "boundary": "Self-estimated by 258 survey respondents and 32 interviewees. The figure is a practitioner estimate, not a measurement",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "The Pricey Bill of Technical Debt: When and by Whom will it be Paid?",
                    "url": "https://consensus.app/papers/details/5ec522cbeda85ffc92f2ca82f0ce26aa/?utm_source=claude_desktop",
                    "authors": "Terese Besker et al.",
                    "year": 2017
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
    "Where does the bundle pay off most?": [
        {
            "area": "security",
            "claimId": "security-06",
            "claim": "Repository characteristics moderate practice effectiveness: mature, actively maintained, larger and widely used projects gain more from the same practices than small or inactive ones",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Assumptions to Evidence: Evaluating Security Practices Adoption and Their Impact on Outcomes in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/b33db5ee56f85877b2a34378aac5df18/?utm_source=claude_desktop",
                    "authors": "Nusrat Zahan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where does the cost actually concentrate?": [
        {
            "area": "system_design",
            "claimId": "system_design-25",
            "claim": "A small share of a project's files, when architecturally connected through design flaws, accounts for a large share of its maintenance effort",
            "grade": "strong",
            "boundary": "Files connected through design flaws, not any small share of files",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Identifying and Quantifying Architectural Debt",
                    "url": "https://consensus.app/papers/details/ca477bc13fbe5720954093d7eda2866e/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2016
                },
                {
                    "n": 21,
                    "title": "Detecting the Locations and Predicting the Maintenance Costs of Compound Architectural Debts",
                    "url": "https://consensus.app/papers/details/7a20b7e5f0cd507191f1f2aeac2dd2c1/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2021
                },
                {
                    "n": 18,
                    "title": "Technical debt and system architecture: The impact of coupling on defect-related activity",
                    "url": "https://consensus.app/papers/details/3d768c420a615e4d839da568d32dc8a8/?utm_source=claude_desktop",
                    "authors": "Alan MacCormack et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Where does the cost concentrate?": [
        {
            "area": "system_design",
            "claimId": "system_design-21",
            "claim": "Tightly coupled components cost significantly more to maintain than loosely coupled ones, and a small number of components generate a large proportion of total maintenance cost",
            "grade": "strong",
            "boundary": "Component-level coupling in large codebases. Correlational",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Technical debt and system architecture: The impact of coupling on defect-related activity",
                    "url": "https://consensus.app/papers/details/3d768c420a615e4d839da568d32dc8a8/?utm_source=claude_desktop",
                    "authors": "Alan MacCormack et al.",
                    "year": 2016
                },
                {
                    "n": 19,
                    "title": "Understanding Architectural Complexity, Maintenance Burden, and Developer Sentiment: A Large-Scale Study",
                    "url": "https://consensus.app/papers/details/7febbc4a6589571eb48e01f097efb5d5/?utm_source=claude_desktop",
                    "authors": "Yuanfang Cai et al.",
                    "year": 2025
                },
                {
                    "n": 20,
                    "title": "Identifying and Quantifying Architectural Debt",
                    "url": "https://consensus.app/papers/details/ca477bc13fbe5720954093d7eda2866e/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Where does the decline flatten?": [
        {
            "area": "frontend",
            "claimId": "frontend-25",
            "claim": "The cost of delay is non-linear and flattens: performance and behavioural intentions stop declining much beyond about four seconds, attitudes beyond about eight",
            "grade": "moderate",
            "boundary": "One experiment, 196 students, seven delay levels; explained variance was low except on the familiar site",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Towards Automated Web Accessibility Evaluation: A Comparative Study",
                    "url": "https://consensus.app/papers/details/50bea2267aff554191f2c2b6f82bc738/?utm_source=claude_desktop",
                    "authors": "Siddikjon Gaibullojonovich Abduganiev",
                    "year": 2017
                }
            ]
        }
    ],
    "Where does the difficulty concentrate?": [
        {
            "area": "dsa",
            "claimId": "dsa-05",
            "claim": "Difficulty with dynamic programming concentrates in three places, technique selection, recurrence building and inefficient implementation, and this replicated across larger samples at public, private and liberal arts institutions",
            "grade": "moderate",
            "boundary": "A replication at larger scale across institution types, which is why this is not graded lower; still interview-based and qualitative",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Student misconceptions of dynamic programming: a replication study",
                    "url": "https://consensus.app/papers/details/b180ef67dfc35385bdc8e9fd797176c7/?utm_source=claude_desktop",
                    "authors": "Michael Shindler et al.",
                    "year": 2022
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
    "Where does the effect run larger?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-06",
            "claim": "Test-driven development has a small positive effect on external quality and little to no effect on productivity, with both the quality gain and the productivity cost larger in industrial than in academic settings",
            "grade": "strong",
            "boundary": "Meta-analysis plus two independent systematic reviews; the effect is small, not absent and not large",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "The Effects of Test-Driven Development on External Quality and Productivity: A Meta-Analysis",
                    "url": "https://consensus.app/papers/details/f0aed334e38b577aa13a8de6d0fc33ae/?utm_source=claude_desktop",
                    "authors": "Yahya Rafique et al.",
                    "year": 2013
                },
                {
                    "n": 9,
                    "title": "The effects of test driven development on internal quality, external quality and productivity: A systematic review",
                    "url": "https://consensus.app/papers/details/75cbf04a440c52a6ae981b6260306b14/?utm_source=claude_desktop",
                    "authors": "Wilson Bissi et al.",
                    "year": 2016
                },
                {
                    "n": 10,
                    "title": "Considering rigor and relevance when evaluating test driven development: A systematic review",
                    "url": "https://consensus.app/papers/details/30433e3a040754f48f012f1dc87f9bb7/?utm_source=claude_desktop",
                    "authors": "Hussan Munir et al.",
                    "year": 2014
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
    "Where does the quality benefit concentrate?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-21",
            "claim": "The quality benefit of pair programming concentrates on complex tasks and less experienced developers; on simple tasks it buys speed at the cost of quality",
            "grade": "strong",
            "boundary": "Meta-analysis plus the large controlled experiment underlying the moderator",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "The effectiveness of pair programming: A meta-analysis",
                    "url": "https://consensus.app/papers/details/1b2f19124125581a961cd1977bf0bf58/?utm_source=claude_desktop",
                    "authors": "J. Hannay et al.",
                    "year": 2009
                },
                {
                    "n": 26,
                    "title": "Evaluating Pair Programming with Respect to System Complexity and Programmer Expertise",
                    "url": "https://consensus.app/papers/details/f292d9fe596a5724a9ff2a18a3c71e9f/?utm_source=claude_desktop",
                    "authors": "E. Arisholm et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "Where is that effort going?": [
        {
            "area": "system_design",
            "claimId": "system_design-23",
            "claim": "Higher architectural complexity is associated with more of a team's effort going to bug fixing rather than to adding features",
            "grade": "moderate",
            "boundary": "Correlational across 1,252 projects and the direction is not established. The effect is amplified only where complexity is already high [51], and code-metric studies contradict one another unless the context and the granularity are fixed [52]",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Understanding Architectural Complexity, Maintenance Burden, and Developer Sentiment: A Large-Scale Study",
                    "url": "https://consensus.app/papers/details/7febbc4a6589571eb48e01f097efb5d5/?utm_source=claude_desktop",
                    "authors": "Yuanfang Cai et al.",
                    "year": 2025
                },
                {
                    "n": 51,
                    "title": "How Much Does Software Complexity Matter for Maintenance Productivity? The Link Between Team Instability and Diversity",
                    "url": "https://consensus.app/papers/details/b71747c8b2a856a9b04d83c0d6dbc9de/?utm_source=claude_desktop",
                    "authors": "M. Benaroch et al.",
                    "year": 2023
                },
                {
                    "n": 52,
                    "title": "Revisiting the debate: Are code metrics useful for measuring maintenance effort?",
                    "url": "https://consensus.app/papers/details/48898fadfbed50d58538aff60353a74d/?utm_source=claude_desktop",
                    "authors": "Reid Holmes et al.",
                    "year": 2022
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
            "area": "system_design",
            "claimId": "system_design-90",
            "claim": "The recommended one-service-per-team arrangement is rare in practice, and the organisational coupling that results is caused mainly by the leaders and major contributors who work across several services",
            "grade": "moderate",
            "boundary": "38 open-source microservice projects. Contribution coupling, which is visible in commits rather than in the code structure",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Exploring microservice ownership and organizational coupling in open-source projects: an empirical study",
                    "url": "https://consensus.app/papers/details/92d6e8db97c7560c81dc125976df9496/?utm_source=claude_desktop",
                    "authors": "Xiaozhou Li et al.",
                    "year": 2025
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
    "Which causes recur most?": [
        {
            "area": "system_design",
            "claimId": "system_design-36",
            "claim": "Rapid evolution, frequent change, and lack of developer awareness are the most commonly reported causes of architectural degradation in open-source systems",
            "grade": "strong",
            "boundary": "Open-source systems",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Software Architecture Degradation in Open Source Software: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/c7ee0fd4546d5a239f7d8d28ef21c535/?utm_source=claude_desktop",
                    "authors": "Ahmed Baabad et al.",
                    "year": 2020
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
    "Which changes carry most risk?": [
        {
            "area": "security",
            "claimId": "security-46",
            "claim": "Changes authored by less experienced contributors are substantially more likely to be vulnerable, and vulnerability likelihood rises with the number of lines changed",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Identifying the characteristics of vulnerable code changes: an empirical study",
                    "url": "https://consensus.app/papers/details/024a7f2592fd58ff9afd1b41aba2260d/?utm_source=claude_desktop",
                    "authors": "A. Bosu et al.",
                    "year": 2014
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
    "Which checks matter most?": [
        {
            "area": "security",
            "claimId": "security-04",
            "claim": "Of the automatically measurable repository practices, Maintained, Code Review, Branch Protection and Security Policy have the largest association with vulnerability count",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Do Software Security Practices Yield Fewer Vulnerabilities?",
                    "url": "https://consensus.app/papers/details/c28244a36db75e15b1825779fc30b771/?utm_source=claude_desktop",
                    "authors": "Nusrat Zahan et al.",
                    "year": 2022
                },
                {
                    "n": 4,
                    "title": "Assumptions to Evidence: Evaluating Security Practices Adoption and Their Impact on Outcomes in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/b33db5ee56f85877b2a34378aac5df18/?utm_source=claude_desktop",
                    "authors": "Nusrat Zahan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which components cost most?": [
        {
            "area": "system_design",
            "claimId": "system_design-21",
            "claim": "Tightly coupled components cost significantly more to maintain than loosely coupled ones, and a small number of components generate a large proportion of total maintenance cost",
            "grade": "strong",
            "boundary": "Component-level coupling in large codebases. Correlational",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Technical debt and system architecture: The impact of coupling on defect-related activity",
                    "url": "https://consensus.app/papers/details/3d768c420a615e4d839da568d32dc8a8/?utm_source=claude_desktop",
                    "authors": "Alan MacCormack et al.",
                    "year": 2016
                },
                {
                    "n": 19,
                    "title": "Understanding Architectural Complexity, Maintenance Burden, and Developer Sentiment: A Large-Scale Study",
                    "url": "https://consensus.app/papers/details/7febbc4a6589571eb48e01f097efb5d5/?utm_source=claude_desktop",
                    "authors": "Yuanfang Cai et al.",
                    "year": 2025
                },
                {
                    "n": 20,
                    "title": "Identifying and Quantifying Architectural Debt",
                    "url": "https://consensus.app/papers/details/ca477bc13fbe5720954093d7eda2866e/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Which consumes more CPU and energy?": [
        {
            "area": "system_design",
            "claimId": "system_design-11",
            "claim": "Microservice deployments consume more CPU and more energy than the equivalent monolith when services are not replicated",
            "grade": "moderate",
            "boundary": "Services not replicated, and workloads held equivalent",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Is it Worth Migrating a Monolith to Microservices? An Experience Report on Performance, Availability and Energy Usage",
                    "url": "https://consensus.app/papers/details/8f232e5c89b45f0ca3e0ba4bfbbd30dd/?utm_source=claude_desktop",
                    "authors": "Vincent Berry et al.",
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
    "Which direction did the evidence show?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-42",
            "claim": "Increases in perceived code quality are followed by increases in self-reported developer productivity, and not the reverse",
            "grade": "moderate",
            "boundary": "Lagged panel analysis at Google, self-reported on both sides; the strongest directional evidence available and still one company",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "What improves developer productivity at google? code quality",
                    "url": "https://consensus.app/papers/details/6ed1ffbc13c6533da75849d9dbbcb822/?utm_source=claude_desktop",
                    "authors": "Lan Cheng et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "code_quality",
            "claimId": "code_quality-34",
            "claim": "Static quality metrics capture the quality improvement developers believe they have made",
            "grade": "folklore",
            "boundary": "Two independent studies mined commits where the developer stated the intended improvement; more often than not, cohesion, coupling, readability and complexity metrics did not register it. Some metrics do move on perfective changes, so the failure is per-attribute rather than total",
            "role": "distractor",
            "sources": [
                {
                    "n": 51,
                    "title": "Improving Code: The (Mis) Perception of Quality Metrics",
                    "url": "https://consensus.app/papers/details/eb48ccc57e5e5d9ba7dae4d292d27eaf/?utm_source=claude_desktop",
                    "authors": "Jevgenija Pantiuchina et al.",
                    "year": 2018
                },
                {
                    "n": 54,
                    "title": "Improving Source Code Readability: Theory and Practice",
                    "url": "https://consensus.app/papers/details/2cd491879e4a55d298b5f3fcd231c8ca/?utm_source=claude_desktop",
                    "authors": "Sarah Fakhoury et al.",
                    "year": 2019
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
    "Which draws more?": [
        {
            "area": "system_design",
            "claimId": "system_design-11",
            "claim": "Microservice deployments consume more CPU and more energy than the equivalent monolith when services are not replicated",
            "grade": "moderate",
            "boundary": "Services not replicated, and workloads held equivalent",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Is it Worth Migrating a Monolith to Microservices? An Experience Report on Performance, Availability and Energy Usage",
                    "url": "https://consensus.app/papers/details/8f232e5c89b45f0ca3e0ba4bfbbd30dd/?utm_source=claude_desktop",
                    "authors": "Vincent Berry et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which effectiveness factor is missing?": [
        {
            "area": "agile",
            "claimId": "agile-12",
            "claim": "Scrum team effectiveness depends on five factors: responsiveness, stakeholder concern, continuous improvement, team autonomy and management support",
            "grade": "moderate",
            "boundary": "One very large validated study (~5,000 developers, 2,000 teams); autonomy and management support are independently corroborated by [17] and [41]",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "A Theory of Scrum Team Effectiveness",
                    "url": "https://consensus.app/papers/details/788f7fd5186f5903a4b30b38aea5372c/?utm_source=claude_desktop",
                    "authors": "Christiaan Verwijs et al.",
                    "year": 2021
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
    "Which factor most affects team productivity?": [
        {
            "area": "agile",
            "claimId": "agile-14",
            "claim": "Agile team management is the most influential factor in agile team productivity; member turnover is negative for it and team design remains a major factor",
            "grade": "moderate",
            "boundary": "Turnover as a negative is independently corroborated by [17]",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "Interpretative case studies on agile team productivity and management",
                    "url": "https://consensus.app/papers/details/96f5235d099456939e20dcd51c4a0f5e/?utm_source=claude_desktop",
                    "authors": "C. Melo et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "Which factor tracked actual use?": [
        {
            "area": "security",
            "claimId": "security-16",
            "claim": "Training is positively correlated with security practice use, while perceived ease of use and perceived effectiveness are not consistently correlated with it",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Surveying Security Practice Adherence in Software Development",
                    "url": "https://consensus.app/papers/details/b1f6e196172e508c8b0d8f6f35652367/?utm_source=claude_desktop",
                    "authors": "P. Morrison et al.",
                    "year": 2017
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
    "Which handled the trade-off better?": [
        {
            "area": "system_design",
            "claimId": "system_design-76",
            "claim": "The autoscalers offered by the three major cloud providers are outperformed in most cases by control-theoretic and queueing-theoretic alternatives on the trade-off between SLA violations and resource use",
            "grade": "moderate",
            "boundary": "Synthetic and real workloads, in simulation and in cloud deployments. \"Most cases\" rather than all",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Autoscaling Solutions for Cloud Applications Under Dynamic Workloads",
                    "url": "https://consensus.app/papers/details/1a8eb38314f95f0e9f01b53f34c70e71/?utm_source=claude_desktop",
                    "authors": "G. Quattrocchi et al.",
                    "year": 2024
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
    "Which is more cost-effective here?": [
        {
            "area": "system_design",
            "claimId": "system_design-68",
            "claim": "Scaling out carries much lower overhead than scaling up, while scaling up is the more cost-effective way to sustain a heavier sustained workload",
            "grade": "moderate",
            "boundary": "Five benchmarks on one IaaS platform. The crossover is set by workload pattern and utilisation rate, not by instance count",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Cloud Performance Modeling with Benchmark Evaluation of Elastic Scaling Strategies",
                    "url": "https://consensus.app/papers/details/cfa12be51f745bb0b3e121cec271ad0d/?utm_source=claude_desktop",
                    "authors": "K. Hwang et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Which kind induces faults most often?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-17",
            "claim": "Refactorings are not uniformly safe: hierarchy-involving refactorings such as pull-up method induce faults frequently, while other kinds rarely do",
            "grade": "moderate",
            "boundary": "Single mining study, detector-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "When Does a Refactoring Induce Bugs? An Empirical Study",
                    "url": "https://consensus.app/papers/details/aefa98066d475eacaec73d5524ec042f/?utm_source=claude_desktop",
                    "authors": "G. Bavota et al.",
                    "year": 2012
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
    "Which measures predict fault-proneness best?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-27",
            "claim": "Coupling and size metrics are the strongest structural predictors of class fault-proneness, while most cohesion and inheritance metrics add little once class size is controlled",
            "grade": "strong",
            "boundary": "Confirmed by vote-counting across 99 primary studies; inheritance measures may be context-dependent rather than useless",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "A Validation of Object-Oriented Design Metrics as Quality Indicators",
                    "url": "https://consensus.app/papers/details/361ab63e9f255f1c86421ea6335a7cbd/?utm_source=claude_desktop",
                    "authors": "V. Basili et al.",
                    "year": 1995
                },
                {
                    "n": 36,
                    "title": "A comprehensive empirical validation of design measures for object-oriented systems",
                    "url": "https://consensus.app/papers/details/8cfdd722eb765898901e883de23b0e7d/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 1998
                },
                {
                    "n": 37,
                    "title": "A Validation of Object-oriented Metrics",
                    "url": "https://consensus.app/papers/details/59514cc14cde5ac09af803e779098516/?utm_source=claude_desktop",
                    "authors": "K. Emam et al.",
                    "year": 1999
                },
                {
                    "n": 38,
                    "title": "A Systematic Review of the Empirical Validation of Object-Oriented Metrics towards Fault-proneness Prediction",
                    "url": "https://consensus.app/papers/details/4d0b98cc08335a5fb70b42079c660c46/?utm_source=claude_desktop",
                    "authors": "Bassey Isong et al.",
                    "year": 2013
                },
                {
                    "n": 61,
                    "title": "Empirical evidence on the link between object-oriented measures and external quality attributes: a systematic literature review",
                    "url": "https://consensus.app/papers/details/e75b8091248956f8847f0481fc04554d/?utm_source=claude_desktop",
                    "authors": "Ronald Jabangwe et al.",
                    "year": 2014
                }
            ]
        },
        {
            "area": "code_quality",
            "claimId": "code_quality-40",
            "claim": "Cognitive Complexity measures code understandability better than traditional size and control-flow metrics",
            "grade": "folklore",
            "boundary": "Introduced in 2018 for exactly this purpose and tested twice by the same group: models using it perform extremely close to models without it. [56] separately found the SonarSource measure deviates considerably from measured programmer cognitive load",
            "role": "distractor",
            "sources": [
                {
                    "n": 56,
                    "title": "On the accuracy of code complexity metrics: A neuroscience-based guideline for improvement",
                    "url": "https://consensus.app/papers/details/084bbd86690e5e63a8391b7551ced036/?utm_source=claude_desktop",
                    "authors": "Gao Hao et al.",
                    "year": 2023
                },
                {
                    "n": 66,
                    "title": "An empirical evaluation of the \"Cognitive Complexity\" measure as a predictor of code understandability",
                    "url": "https://consensus.app/papers/details/70aafd5de61e5e9fbca964b896d9f591/?utm_source=claude_desktop",
                    "authors": "L. Lavazza et al.",
                    "year": 2022
                },
                {
                    "n": 67,
                    "title": "An empirical study on software understandability and its dependence on code characteristics",
                    "url": "https://consensus.app/papers/details/46c14e17ca0f5699bbe874453cbbc7da/?utm_source=claude_desktop",
                    "authors": "L. Lavazza et al.",
                    "year": 2023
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
    "Which one covers both?": [
        {
            "area": "system_design",
            "claimId": "system_design-17",
            "claim": "The consistency and latency trade-off applies even when no network partition is occurring, which is the part of the design space the CAP theorem does not describe",
            "grade": "strong",
            "boundary": "Normal operation with no partition. The partition case is `-43`",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Consistency Tradeoffs in Modern Distributed Database System Design: CAP is Only Part of the Story",
                    "url": "https://consensus.app/papers/details/d7a9524717475bfc8eb97005f5b453cd/?utm_source=claude_desktop",
                    "authors": "D. Abadi",
                    "year": 2012
                },
                {
                    "n": 37,
                    "title": "Consistency issue and related trade-offs in distributed replicated systems and databases: a review",
                    "url": "https://consensus.app/papers/details/edb424a495165c61b1d93209d7f4d224/?utm_source=claude_desktop",
                    "authors": "J. Ahmed et al.",
                    "year": 2023
                },
                {
                    "n": 48,
                    "title": "A Critique of the CAP Theorem",
                    "url": "https://consensus.app/papers/details/b6624b9734555996bb3e041a27056e18/?utm_source=claude_desktop",
                    "authors": "Martin Kleppmann",
                    "year": 2015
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
    "Which ones deserve priority?": [
        {
            "area": "system_design",
            "claimId": "system_design-26",
            "claim": "Most architectural debts accrue interest at a stable linear rate, while a minority accrue at an exponential rate and are the ones worth prioritising",
            "grade": "moderate",
            "boundary": "The minority accruing exponentially is what makes prioritising worth doing",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Detecting the Locations and Predicting the Maintenance Costs of Compound Architectural Debts",
                    "url": "https://consensus.app/papers/details/7a20b7e5f0cd507191f1f2aeac2dd2c1/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which ones repay the effort?": [
        {
            "area": "system_design",
            "claimId": "system_design-26",
            "claim": "Most architectural debts accrue interest at a stable linear rate, while a minority accrue at an exponential rate and are the ones worth prioritising",
            "grade": "moderate",
            "boundary": "The minority accruing exponentially is what makes prioritising worth doing",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Detecting the Locations and Predicting the Maintenance Costs of Compound Architectural Debts",
                    "url": "https://consensus.app/papers/details/7a20b7e5f0cd507191f1f2aeac2dd2c1/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2021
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
    "Which part is most often wrong?": [
        {
            "area": "dsa",
            "claimId": "dsa-04",
            "claim": "Recognising the base case is a specific persistent difficulty: students write redundant base cases, ignore boundary and degenerate values, avoid out-of-range values, and sometimes define no base case at all",
            "grade": "moderate",
            "boundary": "Single study from 2002; the difficulty is widely reported since, but this is the source that isolates it",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "The case of base cases: why are they so difficult to recognize? student difficulties with recursion",
                    "url": "https://consensus.app/papers/details/f3cf958fce4f599496a0fce7c99b2c33/?utm_source=claude_desktop",
                    "authors": "B. Haberman et al.",
                    "year": 2002
                }
            ]
        }
    ],
    "Which performs better there?": [
        {
            "area": "system_design",
            "claimId": "system_design-01",
            "claim": "On a single machine, a monolith outperforms an equivalent microservice-based implementation of the same application",
            "grade": "moderate",
            "boundary": "One machine, no replication. Reverses once both are replicated and scaled out, which is `-09`",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Monolithic vs. Microservice Architecture: A Performance and Scalability Evaluation",
                    "url": "https://consensus.app/papers/details/0ee46fad63a552bbb75d588b3b25938b/?utm_source=claude_desktop",
                    "authors": "G. Blinowski et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-48",
            "claim": "Migrating a system to microservices makes it faster",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which phase do practitioners rate highest?": [
        {
            "area": "security",
            "claimId": "security-01",
            "claim": "Security activities performed early in the development lifecycle, in requirements and design, are the ones practitioners rate as most impactful",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Security in agile software development: A practitioner survey",
                    "url": "https://consensus.app/papers/details/f094bb1a0f7b509d9199471050120c0c/?utm_source=claude_desktop",
                    "authors": "Kalle Rindell et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which practice was most likely skipped?": [
        {
            "area": "agile",
            "claimId": "agile-02",
            "claim": "Adopting agile principles relates significantly to project success, with regular delivery, technical excellence, team proactivity and customer collaboration showing the highest impact, while process simplicity is not significant",
            "grade": "moderate",
            "boundary": "Perceptions self-reported by 298 practitioners. [88] finds published records report stronger effects than unpublished ones, so perception measures of this kind sit at the optimistic end",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Perceived impact of agile principles: Insights from a survey-based study on agile software development project success",
                    "url": "https://consensus.app/papers/details/b8995210a398585896726d2cc151f1f0/?utm_source=claude_desktop",
                    "authors": "Yulianus Palopak et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which produced better security outcomes?": [
        {
            "area": "security",
            "claimId": "security-17",
            "claim": "Developers who are internally motivated toward security produce better security outcomes than those responding to external mandates",
            "grade": "moderate",
            "boundary": "",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Software security in practice: knowledge and motivation",
                    "url": "https://consensus.app/papers/details/3bc9080d1dc0549083eaf6f1ab3f8f0a/?utm_source=claude_desktop",
                    "authors": "Hala Assal et al.",
                    "year": 2025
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
    "Which reaches optimum sooner?": [
        {
            "area": "system_design",
            "claimId": "system_design-09",
            "claim": "A microservice architecture outperforms a monolith once the workload is replicated and scaled out, and is more efficient in memory and CPU use at that point",
            "grade": "moderate",
            "boundary": "Replicated and scaled out. Reverses on a single machine, which is `-01`",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Is it Worth Migrating a Monolith to Microservices? An Experience Report on Performance, Availability and Energy Usage",
                    "url": "https://consensus.app/papers/details/8f232e5c89b45f0ca3e0ba4bfbbd30dd/?utm_source=claude_desktop",
                    "authors": "Vincent Berry et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which review property most predicts that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-02",
            "claim": "Code review coverage, reviewer participation and reviewer expertise are each significantly associated with post-release defect density",
            "grade": "strong",
            "boundary": "Observational, so association not causation; open-source projects (Qt, VTK, ITK)",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "An empirical study of the impact of modern code review practices on software quality",
                    "url": "https://consensus.app/papers/details/9dea1065648b551c9fc55580884f63e2/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2015
                },
                {
                    "n": 3,
                    "title": "The impact of code review coverage and code review participation on software quality: a case study of the qt, VTK, and ITK projects",
                    "url": "https://consensus.app/papers/details/9df353c159125748a2059e3dd7a7388c/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Which risk does that not address?": [
        {
            "area": "agile",
            "claimId": "agile-08",
            "claim": "Two risks remain intractable to agile requirements practices: customer inability and lack of concurrence among customers, and the neglect of non-functional requirements such as security and scalability",
            "grade": "moderate",
            "boundary": "Sixteen US organisations, 2007. The customer-availability half is corroborated by later work on client collaboration [99]; the non-functional-requirements half is not",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Agile requirements engineering practices and challenges: an empirical study",
                    "url": "https://consensus.app/papers/details/e359202561075b9eb2992d25dbfa6ed5/?utm_source=claude_desktop",
                    "authors": "B. Ramesh et al.",
                    "year": 2007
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
    "Which scaling approach costs less?": [
        {
            "area": "system_design",
            "claimId": "system_design-02",
            "claim": "Vertical scaling is more cost-effective than horizontal scaling for applications that do not have very large concurrent user counts",
            "grade": "moderate",
            "boundary": "Applications below very large concurrent user counts. Untested above them",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Monolithic vs. Microservice Architecture: A Performance and Scalability Evaluation",
                    "url": "https://consensus.app/papers/details/0ee46fad63a552bbb75d588b3b25938b/?utm_source=claude_desktop",
                    "authors": "G. Blinowski et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-52",
            "claim": "Horizontal scaling is the cost-effective way to add capacity",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which scaling mode suffers more?": [
        {
            "area": "system_design",
            "claimId": "system_design-75",
            "claim": "Horizontal autoscaling is more susceptible than vertical to transient metric anomalies, and infrastructure faults bias autoscalers into systematic over- or under-provisioning",
            "grade": "moderate",
            "boundary": "Controlled fault-injection simulation. Storage faults cost the most, routing anomalies bias towards under-provisioning",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Quantifying Autoscaler Vulnerabilities: An Empirical Study of Resource Misallocation Induced by Cloud Infrastructure Faults",
                    "url": "https://consensus.app/papers/details/1a689b61687355a6b9d331d8e927d3b1/?utm_source=claude_desktop",
                    "authors": "Gijung Park",
                    "year": 2026
                }
            ]
        }
    ],
    "Which shape do novices find hardest?": [
        {
            "area": "dsa",
            "claimId": "dsa-09",
            "claim": "Tasks with more than one recursive call are markedly harder for novices, and the passive flow of control and the end of the recursion chain are counterintuitive to them",
            "grade": "moderate",
            "boundary": "Eleven first-year students, think-aloud protocol",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Mental Models of Recursion: A Secondary Analysis of Novice Learners' Steps and Errors in Java Exercises",
                    "url": "https://consensus.app/papers/details/f4e880f54d445a179b7d994a8da1f08d/?utm_source=claude_desktop",
                    "authors": "Natalie Kiesler",
                    "year": 2022
                }
            ]
        }
    ],
    "Which should you trust?": [
        {
            "area": "system_design",
            "claimId": "system_design-62",
            "claim": "Measured technical debt and self-admitted technical debt differ significantly in amount, so a tool reading alone misstates what a system owes",
            "grade": "moderate",
            "boundary": "Fourteen production-grade products. Tools are strong on low-level rule violations and weak on higher-level design decisions",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "The Gap between the Admitted and the Measured Technical Debt: An Empirical Study",
                    "url": "https://consensus.app/papers/details/3042e2f8c38551248f322e11ba2f374b/?utm_source=claude_desktop",
                    "authors": "Luka Pavlič et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-61",
            "claim": "A technical debt tool tells you how much debt the system actually has",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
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
    "Which source ranked lowest for practitioners?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-35",
            "claim": "There is no commonly accepted definition of code quality among students, educators and professional developers; readability is the property all three groups name most often",
            "grade": "strong",
            "boundary": "Interview studies across Europe and the US plus a 50-practitioner follow-up; formal education ranked lowest as a source of quality knowledge in every group",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Developers talking about code quality",
                    "url": "https://consensus.app/papers/details/6662043848015e4fac97d65b1fdd2a43/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2023
                },
                {
                    "n": 52,
                    "title": "\"I know it when I see it\" Perceptions of Code Quality: ITiCSE '17 Working Group Report",
                    "url": "https://consensus.app/papers/details/769776da036e5a9ea72bd27c861c8ae7/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2018
                },
                {
                    "n": 53,
                    "title": "How have views on Software Quality differed over time? Research and practice viewpoints",
                    "url": "https://consensus.app/papers/details/b1544411770355e4a38c5494be3a33fc/?utm_source=claude_desktop",
                    "authors": "Ifeanyi G. Ndukwe et al.",
                    "year": 2022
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
    "Which type links most strongly to faults?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-11",
            "claim": "The impact of code smells is not uniform: smells characterised by long or complex code are the most diffused and the most strongly linked to faults, while other smell types show weak or opposite effects on different quality attributes",
            "grade": "strong",
            "boundary": "Holds across a large study and a systematic review",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "On the diffuseness and the impact on maintainability of code smells: a large scale empirical investigation",
                    "url": "https://consensus.app/papers/details/b97c49bb00f15324a32d61b65fb195e6/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2017
                },
                {
                    "n": 15,
                    "title": "A Systematic Literature Review on Empirical Analysis of the Relationship Between Code Smells and Software Quality Attributes",
                    "url": "https://consensus.app/papers/details/f57cfaf80ab6549082e7dfd72c8d4767/?utm_source=claude_desktop",
                    "authors": "Amandeep Kaur",
                    "year": 2019
                }
            ]
        }
    ],
    "Which uses memory and CPU better?": [
        {
            "area": "system_design",
            "claimId": "system_design-09",
            "claim": "A microservice architecture outperforms a monolith once the workload is replicated and scaled out, and is more efficient in memory and CPU use at that point",
            "grade": "moderate",
            "boundary": "Replicated and scaled out. Reverses on a single machine, which is `-01`",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Is it Worth Migrating a Monolith to Microservices? An Experience Report on Performance, Availability and Energy Usage",
                    "url": "https://consensus.app/papers/details/8f232e5c89b45f0ca3e0ba4bfbbd30dd/?utm_source=claude_desktop",
                    "authors": "Vincent Berry et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which uses resources more efficiently?": [
        {
            "area": "system_design",
            "claimId": "system_design-09",
            "claim": "A microservice architecture outperforms a monolith once the workload is replicated and scaled out, and is more efficient in memory and CPU use at that point",
            "grade": "moderate",
            "boundary": "Replicated and scaled out. Reverses on a single machine, which is `-01`",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Is it Worth Migrating a Monolith to Microservices? An Experience Report on Performance, Availability and Energy Usage",
                    "url": "https://consensus.app/papers/details/8f232e5c89b45f0ca3e0ba4bfbbd30dd/?utm_source=claude_desktop",
                    "authors": "Vincent Berry et al.",
                    "year": 2024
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
    "Which way does it err?": [
        {
            "area": "system_design",
            "claimId": "system_design-75",
            "claim": "Horizontal autoscaling is more susceptible than vertical to transient metric anomalies, and infrastructure faults bias autoscalers into systematic over- or under-provisioning",
            "grade": "moderate",
            "boundary": "Controlled fault-injection simulation. Storage faults cost the most, routing anomalies bias towards under-provisioning",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Quantifying Autoscaler Vulnerabilities: An Empirical Study of Resource Misallocation Induced by Cloud Infrastructure Faults",
                    "url": "https://consensus.app/papers/details/1a689b61687355a6b9d331d8e927d3b1/?utm_source=claude_desktop",
                    "authors": "Gijung Park",
                    "year": 2026
                }
            ]
        }
    ],
    "Which wins under that setup?": [
        {
            "area": "system_design",
            "claimId": "system_design-01",
            "claim": "On a single machine, a monolith outperforms an equivalent microservice-based implementation of the same application",
            "grade": "moderate",
            "boundary": "One machine, no replication. Reverses once both are replicated and scaled out, which is `-09`",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Monolithic vs. Microservice Architecture: A Performance and Scalability Evaluation",
                    "url": "https://consensus.app/papers/details/0ee46fad63a552bbb75d588b3b25938b/?utm_source=claude_desktop",
                    "authors": "G. Blinowski et al.",
                    "year": 2022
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
    "Who does the choice measurably affect?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-25",
            "claim": "Identifier casing style affects accuracy and effort for beginners but has little effect on experienced developers",
            "grade": "moderate",
            "boundary": "Single large controlled experiment",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "The impact of identifier style on effort and comprehension",
                    "url": "https://consensus.app/papers/details/bc1de475661950889dce2516487e97a5/?utm_source=claude_desktop",
                    "authors": "D. Binkley et al.",
                    "year": 2013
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
    "Why does that not follow?": [
        {
            "area": "system_design",
            "claimId": "system_design-28",
            "claim": "Architectural debt is much harder to detect and far more expensive to remediate than code-level debt, because it propagates through architectural dependencies",
            "grade": "strong",
            "boundary": "Against code-level debt. Detection and remediation cost, not remediation success",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Building and evaluating a theory of architectural technical debt in software-intensive systems",
                    "url": "https://consensus.app/papers/details/098157b338fc5530acd4925e63e979a7/?utm_source=claude_desktop",
                    "authors": "Roberto Verdecchia et al.",
                    "year": 2021
                },
                {
                    "n": 29,
                    "title": "Tracing the Lifecycle of Architecture Technical Debt in Software Systems: A Dependency Approach",
                    "url": "https://consensus.app/papers/details/3d3be3cd3504559abce6379266372ff1/?utm_source=claude_desktop",
                    "authors": "E. Sutoyo et al.",
                    "year": 2025
                },
                {
                    "n": 24,
                    "title": "Managing architectural technical debt: A unified model and systematic literature review",
                    "url": "https://consensus.app/papers/details/10f26fc6e8cb5cf79d4fec412549dc09/?utm_source=claude_desktop",
                    "authors": "Terese Besker et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "system_design",
            "claimId": "system_design-51",
            "claim": "Loose coupling means a microservice system avoids architectural technical debt",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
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
    "Why does the design matter?": [
        {
            "area": "system_design",
            "claimId": "system_design-88",
            "claim": "Microservice adoption showed no statistically significant effect on velocity: projects built with microservices from the start delivered features and fixes no faster than comparable monolithic ones",
            "grade": "moderate",
            "boundary": "A retrospective cohort study of GitHub projects, which is a design chosen to assess causality. Velocity only, not the qualities migration is usually sold on",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Does microservice adoption impact the velocity? A cohort study",
                    "url": "https://consensus.app/papers/details/eca4fbd995bd50da91f2ce7baabe9353/?utm_source=claude_desktop",
                    "authors": "Nyyti Saarimäki et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why is naming the person costly?": [
        {
            "area": "devops",
            "claimId": "devops-19",
            "claim": "Psychological safety predicts team learning behaviour and team performance, with learning behaviour mediating the effect",
            "grade": "strong",
            "boundary": "The foundational study [40] plus a meta-analysis over 136 samples and ~22,000 individuals [41]. General to work teams, not software-specific — the software-specific extensions are devops-14 and devops-16",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Psychological Safety and Learning Behavior in Work Teams",
                    "url": "https://consensus.app/papers/details/6406e13b009c58afa46c3ef11857f3fe/?utm_source=claude_desktop",
                    "authors": "A. Edmondson",
                    "year": 1999
                },
                {
                    "n": 41,
                    "title": "Psychological Safety: A Meta‐Analytic Review and Extension",
                    "url": "https://consensus.app/papers/details/028006c040fd5b0b9a3d82e7c50f0395/?utm_source=claude_desktop",
                    "authors": "J. Nightingale et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-16",
            "claim": "Psychological safety in agile teams promotes software quality by making developers more willing to admit mistakes and take initiative on quality issues",
            "grade": "moderate",
            "boundary": "One large mixed-methods study, 20 interviews plus N=423 survey [16]",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "The role of psychological safety in promoting software quality in agile teams",
                    "url": "https://consensus.app/papers/details/fbe8ecff9e4d542b97b80623f9c6cbbd/?utm_source=claude_desktop",
                    "authors": "Adam Alami et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why is the second harder?": [
        {
            "area": "system_design",
            "claimId": "system_design-28",
            "claim": "Architectural debt is much harder to detect and far more expensive to remediate than code-level debt, because it propagates through architectural dependencies",
            "grade": "strong",
            "boundary": "Against code-level debt. Detection and remediation cost, not remediation success",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Building and evaluating a theory of architectural technical debt in software-intensive systems",
                    "url": "https://consensus.app/papers/details/098157b338fc5530acd4925e63e979a7/?utm_source=claude_desktop",
                    "authors": "Roberto Verdecchia et al.",
                    "year": 2021
                },
                {
                    "n": 29,
                    "title": "Tracing the Lifecycle of Architecture Technical Debt in Software Systems: A Dependency Approach",
                    "url": "https://consensus.app/papers/details/3d3be3cd3504559abce6379266372ff1/?utm_source=claude_desktop",
                    "authors": "E. Sutoyo et al.",
                    "year": 2025
                },
                {
                    "n": 24,
                    "title": "Managing architectural technical debt: A unified model and systematic literature review",
                    "url": "https://consensus.app/papers/details/10f26fc6e8cb5cf79d4fec412549dc09/?utm_source=claude_desktop",
                    "authors": "Terese Besker et al.",
                    "year": 2017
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
