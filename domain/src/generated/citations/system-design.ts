// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: system_design

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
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
    "How does observation compare?": [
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
    "How many decisions is that?": [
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
    "How normal is that?": [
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
    "How realistic is that budget?": [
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
    "How reliable is that expectation?": [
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
    "How should they be treated?": [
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
    "How should you read that?": [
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
    "How should you use both?": [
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
    "How should you weigh it?": [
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
    "How should you weigh that?": [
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
    "How usable is that figure?": [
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
    "How well do they apply now?": [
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
    "How would you detect that?": [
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
    "Is that a contradiction?": [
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
    "Over what horizon does that show?": [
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
    "What breaks the precedent?": [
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
    "What can it settle?": [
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
    "What can still forecast it?": [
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
    "What can the model use?": [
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
    "What can you show them?": [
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
    "What carries the explanation?": [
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
    "What changes about the cost?": [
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
    "What decides the safer one?": [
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
    "What did checking five find?": [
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
    "What did measurement show?": [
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
    "What did that deliver?": [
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
    "What did the authors conclude?": [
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
    "What did the high ones indicate?": [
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
    "What did the merge recover?": [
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
    "What differs between them?": [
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
    "What do many of them lack?": [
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
    "What do mature teams weigh?": [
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
    "What do observed systems show?": [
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
    "What do such checks find?": [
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
    "What do those two share?": [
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
        }
    ],
    "What do you gain?": [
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
    "What does cutting it return?": [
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
    "What does forecasting need?": [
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
    "What does industry data show?": [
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
        }
    ],
    "What does maturity predict?": [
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
    "What does standardising assume?": [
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
    "What does that add?": [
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
    "What does that arrangement create?": [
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
    "What does that buy?": [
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
    "What does that comparison prove?": [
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
    "What does that cost the team?": [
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
        }
    ],
    "What does that cost you?": [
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
    "What does that dismissal miss?": [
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
    "What does that estimate omit?": [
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
    "What does that framing hide?": [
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
    "What does that license?": [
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
    "What does that map predict?": [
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
    "What does that miss?": [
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
    "What does that not tell you?": [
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
    "What does that reading add?": [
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
    "What does that register lose?": [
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
    "What does that reveal?": [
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
    "What does that tell you?": [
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
    "What does the alignment suggest?": [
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
    "What does the benchmark warn?": [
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
    "What does the breakdown suggest?": [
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
    "What does the case study warn?": [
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
    "What does the change threaten?": [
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
    "What does the churn cost?": [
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
    "What does the ethnography show?": [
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
    "What does the evidence favour?": [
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
    "What does the evidence offer?": [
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
    "What does the evidence predict?": [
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
    "What does the evidence recommend?": [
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
    "What does the evidence report?": [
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
    "What does the experiment support?": [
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
    "What does the experiment warn?": [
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
    "What does the field supply?": [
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
    "What does the inversion require?": [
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
    "What does the map buy you?": [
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
    "What does the mapping show?": [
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
    "What does the research emphasise?": [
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
    "What does the timing ignore?": [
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
    "What else does it do?": [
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
    "What else does it need?": [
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
    "What evidence supports that?": [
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
    "What figure did it report?": [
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
    "What figures support that?": [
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
    "What follows about the field?": [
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
    "What follows for maintenance?": [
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
    "What follows for the bill?": [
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
    "What grade does that support?": [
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
    "What happens to the quarantine gain?": [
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
    "What happens to their effect?": [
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
        }
    ],
    "What has changed underneath?": [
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
    "What has not been tested?": [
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
    "What has that left unguarded?": [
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
    "What has that not shown?": [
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
    "What has that regime changed?": [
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
    "What has the crisis chosen?": [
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
    "What have they inherited?": [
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
        }
    ],
    "What have you actually gained?": [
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
    "What have you crossed?": [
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
    "What have you found?": [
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
    "What have you overstated?": [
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
    "What have you protected?": [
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
    "What have you reached?": [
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
    "What holds most of it?": [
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
    "What identifies them?": [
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
    "What is consuming the gain?": [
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
    "What is it missing?": [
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
    "What is it useful for?": [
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
    "What is left to change?": [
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
    "What is likely absent?": [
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
        }
    ],
    "What is likely under-reported?": [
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
        }
    ],
    "What is missing before adoption?": [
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
    "What is most likely different?": [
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
    "What is supported here?": [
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
    "What is systematically missed?": [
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
        }
    ],
    "What is that capacity for?": [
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
    "What is the accurate sentence?": [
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
        }
    ],
    "What is the answer?": [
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
    "What is the correct pairing?": [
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
    "What is the correct reply?": [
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
    "What is the dominant term now?": [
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
    "What is the fair objection?": [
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
    "What is the fair reply?": [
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
    "What is the likely cause?": [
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
        }
    ],
    "What is the likely outcome?": [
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
    "What is the measured risk?": [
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
        }
    ],
    "What is the practical response?": [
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
        }
    ],
    "What is the result worth?": [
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
    "What is the standing cost?": [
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
    "What is the strongest evidence?": [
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
    "What is the truthful answer?": [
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
    "What is the weaker reading?": [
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
    "What is worth comparing?": [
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
    "What is worth ruling out?": [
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
    "What is wrong with that?": [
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
    "What joins them instead?": [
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
    "What makes it costly?": [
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
        }
    ],
    "What makes the price move?": [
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
    "What matches that pattern?": [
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
    "What may explain that?": [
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
    "What may have happened?": [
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
    "What might justify that?": [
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
    "What most likely changed?": [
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
    "What must accompany it?": [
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
    "What must be added?": [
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
    "What must the checker handle?": [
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
    "What must the write-up state?": [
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
    "What must you control for?": [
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
    "What ought to decide it?": [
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
    "What reason do they give?": [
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
    "What reconciles the two?": [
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
    "What restores its value?": [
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
    "What risk does that carry?": [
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
    "What shape should you assume?": [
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
    "What should decide it?": [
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
    "What should narrow the list?": [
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
    "What should the briefing name?": [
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
    "What should the disagreement tell you?": [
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
        }
    ],
    "What should the figure combine?": [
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
        }
    ],
    "What should the plan now include?": [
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
        }
    ],
    "What should you ask for?": [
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
    "What should you check first?": [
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
    "What should you compare?": [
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
    "What should you conclude?": [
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
    "What should you expect?": [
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
    "What should you investigate?": [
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
    "What should you reach for?": [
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
    "What should you report?": [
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
    "What still works against you?": [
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
    "What tells them apart?": [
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
    "What weakens your case?": [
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
    "What will that map predict?": [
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
    "What will the failure profile do?": [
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
    "What would change that?": [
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
    "What would have to be true?": [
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
    "What would help most?": [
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
    "What would reduce that most?": [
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
    "When did successful teams build it?": [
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
    "Where did the failures go?": [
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
    "Where is the ceiling set?": [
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
    "Where should you look next?": [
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
    "Where will maintenance cost most?": [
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
    "Where would you expect them?": [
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
    "Which cause would you address?": [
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
    "Which condition decides it?": [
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
    "Which debts dominate the reports?": [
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
    "Which describes reality better?": [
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
    "Which factor was stronger?": [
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
        }
    ],
    "Which failures rise instead?": [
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
    "Which figure helps you?": [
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
    "Which finding applies to extraction?": [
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
    "Which finding travels furthest?": [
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
    "Which half of that is wrong?": [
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
    "Which handled violations better?": [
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
    "Which kind of claim is that?": [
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
    "Which levels were affected?": [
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
    "Which lever remains?": [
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
    "Which needs fewer?": [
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
    "Which one is it?": [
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
    "Which one should a reviewer weigh?": [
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
    "Which ones got worse?": [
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
    "Which practice is already running?": [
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
    "Which reading fits the evidence?": [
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
    "Which signal arrives earliest?": [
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
    "Which strategy fits?": [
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
    "Which sub-area is that?": [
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
    "Which task is larger?": [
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
    "Which trade-off is live?": [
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
    "Which word is unsupported?": [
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
    "Who pays for a change?": [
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
    "Why does the gateway matter?": [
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
    "Why is that a problem?": [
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
    "Why measure rather than assume?": [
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
    "Why will that fail?": [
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
    "Why will that fall short?": [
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
};
