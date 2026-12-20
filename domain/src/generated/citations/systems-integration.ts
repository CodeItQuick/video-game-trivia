// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: systems_integration

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "How did adoption between organizations compare with forecasts?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-54",
            "claim": "Federated identity between organizations stayed far below the adoption that was predicted for a decade, although the technology was mature",
            "grade": "strong",
            "boundary": "Surveys, a literature review and interview studies, several in the Norwegian oil and gas industry",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Federated Identity Management Challenges",
                    "url": "https://consensus.app/papers/details/w:69607ab6-b99c-4292-a39e-d8264879f17c/?utm_source=claude_desktop",
                    "authors": "Jostein Jensen",
                    "year": 2012
                },
                {
                    "n": 34,
                    "title": "30P. Federated Identity Management: Why is Adoption so Low?",
                    "url": "https://consensus.app/papers/details/w:b04c39f2-2826-4c96-bf5c-2bcf85ae2786/?utm_source=claude_desktop",
                    "authors": "Keith Ivy",
                    "year": 2010
                },
                {
                    "n": 35,
                    "title": "Federated Identity Management - We Built It; Why Won't They Come?",
                    "url": "https://consensus.app/papers/details/w:3fca941f-b84e-4e87-97d5-deef139d09ac/?utm_source=claude_desktop",
                    "authors": "Jostein Jensen and Martin Gilje Jaatun",
                    "year": 2013
                },
                {
                    "n": 36,
                    "title": "Benefits of Federated Identity Management - A Survey from an Integrated Operations Viewpoint",
                    "url": "https://consensus.app/papers/details/w:998acc68-18af-4851-80a3-8acc7f0e3ef4/?utm_source=claude_desktop",
                    "authors": "Jostein Jensen",
                    "year": 2011
                },
                {
                    "n": 37,
                    "title": "Federated Identity Management and Usage Control - Obstacles to Industry Adoption",
                    "url": "https://consensus.app/papers/details/w:5c6746ae-2777-4d5a-8f71-8a248ec0d92e/?utm_source=claude_desktop",
                    "authors": "Jostein Jensen and Åsmund Ahlmann Nyre",
                    "year": 2013
                }
            ]
        }
    ],
    "How did popularity relate to breaking changes?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-07",
            "claim": "Libraries with more frequent breaking changes are larger, more popular and more active",
            "grade": "moderate",
            "boundary": "Java libraries. A Maven method-level study found no sign that popularity makes a method stable (Keshani et al. 2023), and popular APIs among 1,491 Java and Android APIs were more unstable than ordinary ones (de Lima and Hora 2019)",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Historical and impact analysis of API breaking changes: A large-scale study",
                    "url": "https://consensus.app/papers/details/w:56446237-cf1f-4080-b46c-1a51997797f1/?utm_source=claude_desktop",
                    "authors": "Laerte Xavier",
                    "year": 2017
                }
            ]
        }
    ],
    "How did they interpret that identical input?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-26",
            "claim": "Independent implementations of one exchange standard interpret identical valid input differently: 59 parser differentials across seven FHIR implementations",
            "grade": "moderate",
            "boundary": "One differential fuzzing study",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Differential Protocol Parsing Exploits in Distributed Health Information Exchange Networks: Language-Theoretic Security Analysis of Federated EHR Interoperability Infrastructure",
                    "url": "https://consensus.app/papers/details/w:512e1b10-90ae-4606-ab44-3052a42279de/?utm_source=claude_desktop",
                    "authors": "Jitendra Gupta",
                    "year": 2026
                }
            ]
        }
    ],
    "How do practitioners describe large legacy landscapes?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-33",
            "claim": "Practitioners describe large legacy landscapes as fragmented and inflexible, made of many dispersed and fragile applications, and report difficulty in a move from batch processing to near real-time",
            "grade": "moderate",
            "boundary": "16 interviews in government and large enterprises",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Redefining Legacy: A Technical Debt Perspective",
                    "url": "https://consensus.app/papers/details/w:64eba95e-7632-4b9e-b196-0d8c3ac80d28/?utm_source=claude_desktop",
                    "authors": "Ben D. Monaghan and Julian Michael Bass",
                    "year": 2020
                }
            ]
        }
    ],
    "How do response time and total execution time move?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-66",
            "claim": "Larger retry parameters (initial backoff, backoff multiplier, maximum retries) reduce response time but increase execution time, and the effect grows as the failure rate grows",
            "grade": "moderate",
            "boundary": "One controlled experiment over 125 configurations in two libraries",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "How The Retry Pattern Impacts Application Performance: A Controlled Experiment",
                    "url": "https://consensus.app/papers/details/w:b084b598-49a7-4fc8-b807-8b56c184e5c4/?utm_source=claude_desktop",
                    "authors": "Carlos Mendes Aderaldo and Nabor C. Mendonça",
                    "year": 2023
                }
            ]
        }
    ],
    "How highly do practitioners value their legacy systems?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-30",
            "claim": "Practitioners value their legacy systems highly, and the challenges of modernization that they report are business and organizational as well as technical",
            "grade": "moderate",
            "boundary": "26 interviews and 198 survey responses",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "How do professionals perceive legacy systems and software modernization?",
                    "url": "https://consensus.app/papers/details/w:6a2b413c-9593-4d6c-b70e-b85bcf71ae45/?utm_source=claude_desktop",
                    "authors": "Ravi Khadka",
                    "year": 2014
                },
                {
                    "n": 21,
                    "title": "Revisiting Legacy Software System Modernization",
                    "url": "https://consensus.app/papers/details/w:79321304-b920-4d0e-858a-4e2a43dfba7b/?utm_source=claude_desktop",
                    "authors": "Ravi Khadka",
                    "year": 2016
                }
            ]
        }
    ],
    "How many client-breaking changes arrive in non-major updates?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-02",
            "claim": "Almost half of the breaking changes that impact Maven clients arrive in non-major updates, and most behavioral breaking changes that fail client tests also arrive in non-major updates",
            "grade": "moderate",
            "boundary": "Java and Maven in the original sources. npm shows the same pattern: 44 percent of manifesting breaking changes arrived in minor or patch releases (Venturini et al. 2023). In Maven, 67 percent of 384 artifacts had at least one semantic versioning violation (Keshani et al. 2023)",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Understanding Breaking Changes in the Wild",
                    "url": "https://consensus.app/papers/details/w:e91bd963-8c68-40e7-9623-b8a49a911221/?utm_source=claude_desktop",
                    "authors": "Dhanushka Jayasuriya",
                    "year": 2023
                },
                {
                    "n": 6,
                    "title": "Understanding the Impact of APIs Behavioral Breaking Changes on Client Applications",
                    "url": "https://consensus.app/papers/details/w:fa284320-b2fa-4960-84da-9a6a7ee015bf/?utm_source=claude_desktop",
                    "authors": "Dhanushka Jayasuriya",
                    "year": 2024
                }
            ]
        }
    ],
    "How many such web APIs keep that promise consistently?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-01",
            "claim": "Many web APIs that use semantic versioning do not signal their breaking changes: of 3,075 APIs, 517 consistently released a major version for a breaking change, and 1,970 sometimes released a breaking change in a minor or patch version",
            "grade": "moderate",
            "boundary": "Open-source OpenAPI descriptions mined from GitHub",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "How Many Web APIs Evolve Following Semantic Versioning?",
                    "url": "https://consensus.app/papers/details/w:8c7f7a42-e867-4b66-b922-f0855efb3bf0/?utm_source=claude_desktop",
                    "authors": "Souhaila Serbout and Cesare Pautasso",
                    "year": 2024
                }
            ]
        }
    ],
    "How many topics covered half the questions per API?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-69",
            "claim": "About five dominant topics cover at least half of the questions that client developers ask about each web API",
            "grade": "moderate",
            "boundary": "32 web APIs, 92,471 forum and Stack Overflow discussions",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "What Do Client Developers Concern When Using Web APIs? An Empirical Study on Developer Forums and Stack Overflow",
                    "url": "https://consensus.app/papers/details/w:80cb4df4-efbf-404f-bb4b-c07accae1209/?utm_source=claude_desktop",
                    "authors": "Pradeep K. Venkatesh",
                    "year": 2016
                }
            ]
        }
    ],
    "How often do providers deprecate an operation before removal?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-04",
            "claim": "Few web API providers deprecate an operation before they remove it: of 41,627 OpenAPI APIs, 0.6 percent deprecated operations first, and 24.6 percent removed operations with no warning",
            "grade": "moderate",
            "boundary": "OpenAPI and Swagger descriptions in public repositories. A second dataset of 1,368 RESTful APIs in APIs.guru also found that most APIs do not follow the deprecate-then-remove protocol (Yasmin et al. 2020). In 26 Java libraries, many APIs were removed with no prior deprecation (Zhou and Walker 2016)",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "To Deprecate or to Simply Drop Operations? An Empirical Study on the Evolution of a Large OpenAPI Collection",
                    "url": "https://consensus.app/papers/details/w:f6d4f9c2-4694-40ce-84df-700988410a64/?utm_source=claude_desktop",
                    "authors": "Fabio Di Lauro",
                    "year": 2022
                }
            ]
        }
    ],
    "How often do timeout bugs produce no error message?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-64",
            "claim": "Timeout problems are widespread in cloud server systems, and 60 percent of timeout bugs produce no error message while 12 percent produce a misleading one",
            "grade": "moderate",
            "boundary": "11 open-source cloud server systems",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Understanding Real-World Timeout Problems in Cloud Server Systems",
                    "url": "https://consensus.app/papers/details/w:f22486ed-1bc1-47e4-9376-aa01a0d52f21/?utm_source=claude_desktop",
                    "authors": "Ting Dai",
                    "year": 2018
                }
            ]
        }
    ],
    "How often is a deprecated operation later removed?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-05",
            "claim": "A deprecated web API operation is rarely removed: 5.2 percent of explicitly deprecated operations ended with a removal",
            "grade": "moderate",
            "boundary": "Same dataset as -04. In 26 Java libraries, deprecated APIs were often un-deprecated and removed APIs were resurrected (Zhou and Walker 2016), so a deprecation is a weak signal of removal in libraries too",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "To Deprecate or to Simply Drop Operations? An Empirical Study on the Evolution of a Large OpenAPI Collection",
                    "url": "https://consensus.app/papers/details/w:f6d4f9c2-4694-40ce-84df-700988410a64/?utm_source=claude_desktop",
                    "authors": "Fabio Di Lauro",
                    "year": 2022
                }
            ]
        }
    ],
    "How well did library developers document those exceptions?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-20",
            "claim": "Library developers did not adequately document the exceptions that precondition violations throw in behavioral breaking changes",
            "grade": "moderate",
            "boundary": "Java and Maven",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Understanding the Impact of APIs Behavioral Breaking Changes on Client Applications",
                    "url": "https://consensus.app/papers/details/w:fa284320-b2fa-4960-84da-9a6a7ee015bf/?utm_source=claude_desktop",
                    "authors": "Dhanushka Jayasuriya",
                    "year": 2024
                }
            ]
        }
    ],
    "How well do academic modernization methods fit industry?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-34",
            "claim": "Academic methods for legacy modernization rarely fit industry, with 97 percent judged unfit for industrial purposes, and the literature lacks empirical studies of their benefits",
            "grade": "moderate",
            "boundary": "One dissertation and one mapping study",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Revisiting Legacy Software System Modernization",
                    "url": "https://consensus.app/papers/details/w:79321304-b920-4d0e-858a-4e2a43dfba7b/?utm_source=claude_desktop",
                    "authors": "Ravi Khadka",
                    "year": 2016
                },
                {
                    "n": 22,
                    "title": "A Systematic Mapping Study on Legacy System Modernization",
                    "url": "https://consensus.app/papers/details/w:4805abbc-6d7d-403e-ae1b-144554f7165d/?utm_source=claude_desktop",
                    "authors": "Everton de Vargas Agilar",
                    "year": 2016
                }
            ]
        }
    ],
    "What blocked patient-level interoperability in that test?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-24",
            "claim": "A common data model did not give patient-level interoperability between two organizations, because they had no uniform patient identifiers, used different vocabularies and mapped source data differently",
            "grade": "moderate",
            "boundary": "Two organizations with different systems and no shared patient identifier. Where two neighboring academic centers ran the same vendor's linkage tool, a six-month audit of 181,567 linkage attempts found no false positive matches and an extrapolated false negative rate of 2.97 percent (Ross et al. 2020, https://consensus.app/papers/details/w:5239bbde-3d9b-4dde-84d8-a07590abe97c/?utm_source=claude_desktop). The barrier is weaker inside one vendor's network.",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Successes and Barriers of Health Information Exchange Participation Across Hospitals in South Carolina From 2014 to 2020: Longitudinal Observational Study",
                    "url": "https://consensus.app/papers/details/w:ade48199-f5af-4328-8765-da1b4a141c56/?utm_source=claude_desktop",
                    "authors": "Zhong Li",
                    "year": 2023
                },
                {
                    "n": 62,
                    "title": "Success and Challenges Querying OMOP-transformed EHR Data from Different Healthcare Organizations",
                    "url": "https://consensus.app/papers/details/w:b7e7d817-ce15-4a36-887b-8ed6d15ff1fd/?utm_source=claude_desktop",
                    "authors": "Colin Purmal",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a case report find in the exchanged results?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-23",
            "claim": "Laboratory results exchanged between two institutions over a standard HL7 platform lost the specimen source, carried inconsistent units and reference ranges, and used discordant LOINC codes",
            "grade": "moderate",
            "boundary": "One case report, nine laboratory tests. [65] finds the same mapping problems in a national FHIR rollout",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Analysis of laboratory data transmission between two healthcare institutions using a widely used point-to-point health information exchange platform: a case report",
                    "url": "https://consensus.app/papers/details/w:d586a2ea-a8e9-4935-b7fe-04d5c3ac8ff0/?utm_source=claude_desktop",
                    "authors": "Hung S. Luu",
                    "year": 2024
                },
                {
                    "n": 65,
                    "title": "Fast Healthcare Interoperability Resources (FHIR)–Based Interoperability Design in Indonesia: Content Analysis of Developer Hub’s Social Networking Service",
                    "url": "https://consensus.app/papers/details/w:e7a55d96-004d-47c8-8029-8d59ccd48126/?utm_source=claude_desktop",
                    "authors": "Lukman Heryawan",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a study across three organizations report?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-42",
            "claim": "The value of integration is usually assumed with no evidence, and practitioners report downsides of application integration as well as benefits",
            "grade": "moderate",
            "boundary": "51 interviews and 926 survey responses in three organizations",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Empirical study of attributes and perceived benefits of applications integration for enterprise systems",
                    "url": "https://consensus.app/papers/details/w:9f17464a-6a1d-4fc3-bb0c-2fe769c2abe1/?utm_source=claude_desktop",
                    "authors": "Lester A. Singletary",
                    "year": 2003
                }
            ]
        }
    ],
    "What did a study of real retry issues find?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-68",
            "claim": "Retry logic is difficult to implement and test, and its ad hoc implementations carry real defects",
            "grade": "moderate",
            "boundary": "Study of real-world retry issues in large systems",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "If At First You Don’t Succeed, Try, Try, Again...? Insights and LLM-informed Tooling for Detecting Retry Bugs in Software Systems",
                    "url": "https://consensus.app/papers/details/w:8b7f4abb-41fd-44f7-b675-42ef58470b25/?utm_source=claude_desktop",
                    "authors": "Bogdan Alexandru Stoica",
                    "year": 2024
                }
            ]
        }
    ],
    "What did measured availability show for many services?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-62",
            "claim": "Cloud outages often affect several related services, some cascade during resolution, some impacts cross organizational boundaries, and measured availability of many cloud services was below 99 percent",
            "grade": "moderate",
            "boundary": "Public outage database, 2013",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Cloud Incident Data: An Empirical Analysis",
                    "url": "https://consensus.app/papers/details/w:9c636ab4-535e-40c1-9db7-6e69f7d665d1/?utm_source=claude_desktop",
                    "authors": "Lance Fiondella",
                    "year": 2013
                }
            ]
        }
    ],
    "What do developers rank as the worst learning obstacle?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-15",
            "claim": "The most severe obstacles that developers meet when they learn a new API concern its documentation and other learning resources",
            "grade": "strong",
            "boundary": "Over 440 Microsoft developers in [15] and [16], and 323 developers in [17]",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "A field study of API learning obstacles",
                    "url": "https://consensus.app/papers/details/w:4fd14a04-d941-4bdb-b119-3a53ad1a3a2a/?utm_source=claude_desktop",
                    "authors": "Martin P. Robillard and Robert A DeLine",
                    "year": 2010
                },
                {
                    "n": 16,
                    "title": "What Makes APIs Hard to Learn? The Answers of Developers",
                    "url": "https://consensus.app/papers/details/w:64a20b8a-66f1-4cf0-8bce-e7b70d0787cc/?utm_source=claude_desktop",
                    "authors": "Martin P. Robillard",
                    "year": 2009
                },
                {
                    "n": 17,
                    "title": "How API Documentation Fails",
                    "url": "https://consensus.app/papers/details/w:1b22b65c-ac51-4824-beba-4c17ef4dfc55/?utm_source=claude_desktop",
                    "authors": "Gias Uddin and Martin P. Robillard",
                    "year": 2015
                }
            ]
        }
    ],
    "What do professionals report as a main maintenance challenge?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-32",
            "claim": "Difficulty in understanding the code and a shortage of people who know the technology are the main reported challenges of maintaining a legacy system, and maintenance cost drives the decision about its future",
            "grade": "moderate",
            "boundary": "One survey of 33 professionals",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "An Industry View about Legacy Systems",
                    "url": "https://consensus.app/papers/details/w:9d484b62-560a-421a-be62-f84303ada945/?utm_source=claude_desktop",
                    "authors": "Andréa Sabedra Bordin and Luiza Garcia",
                    "year": 2024
                }
            ]
        }
    ],
    "What is the leading root cause of data pipeline issues?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-21",
            "claim": "Incorrect data types are the leading root cause of data-related issues in data pipelines (33 percent), and data integration and ingestion are the most frequent topic of developer questions (47 percent)",
            "grade": "moderate",
            "boundary": "GitHub projects and Stack Overflow posts",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Data pipeline quality: Influencing factors, root causes of data-related issues, and processing problem areas for developers",
                    "url": "https://consensus.app/papers/details/w:e93ba261-2b08-480d-961d-8b36adc52fac/?utm_source=claude_desktop",
                    "authors": "Harald Foidl",
                    "year": 2023
                }
            ]
        }
    ],
    "What kind of failure do incident studies find here?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-61",
            "claim": "Many production cloud incidents come from interaction failures between systems, where each system behaves correctly by its own specification, and the unit and integration tests inside each system do not find them",
            "grade": "moderate",
            "boundary": "11 cloud incidents and 120 failure cases in seven open-source systems",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Fail through the Cracks: Cross-System Interaction Failures in Modern Cloud Systems",
                    "url": "https://consensus.app/papers/details/w:149940ee-57f4-4149-83bf-ebfbea28c7df/?utm_source=claude_desktop",
                    "authors": "Lilia Tang",
                    "year": 2023
                }
            ]
        }
    ],
    "What main barriers to federation do studies report?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-55",
            "claim": "The main barriers to federated identity between organizations are trust between partners, the cost of contracts, liability and complexity, and some benefits of adoption are offset by its challenges",
            "grade": "moderate",
            "boundary": "Same studies as -54, mostly enterprise federation. In research and education federations, more than half of the academic federations had joined eduGAIN by September 2013, but institutions joined more slowly. The reported cause was policy and data privacy, in particular the release of user attributes from one jurisdiction to another (Salaun and Hammerle 2013, https://consensus.app/papers/details/w:6e93870b-c22e-4c94-b35e-818e7a89a0d7/?utm_source=claude_desktop). A practitioner report, not a measured study.",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "30P. Federated Identity Management: Why is Adoption so Low?",
                    "url": "https://consensus.app/papers/details/w:b04c39f2-2826-4c96-bf5c-2bcf85ae2786/?utm_source=claude_desktop",
                    "authors": "Keith Ivy",
                    "year": 2010
                },
                {
                    "n": 35,
                    "title": "Federated Identity Management - We Built It; Why Won't They Come?",
                    "url": "https://consensus.app/papers/details/w:3fca941f-b84e-4e87-97d5-deef139d09ac/?utm_source=claude_desktop",
                    "authors": "Jostein Jensen and Martin Gilje Jaatun",
                    "year": 2013
                },
                {
                    "n": 36,
                    "title": "Benefits of Federated Identity Management - A Survey from an Integrated Operations Viewpoint",
                    "url": "https://consensus.app/papers/details/w:998acc68-18af-4851-80a3-8acc7f0e3ef4/?utm_source=claude_desktop",
                    "authors": "Jostein Jensen",
                    "year": 2011
                },
                {
                    "n": 37,
                    "title": "Federated Identity Management and Usage Control - Obstacles to Industry Adoption",
                    "url": "https://consensus.app/papers/details/w:5c6746ae-2777-4d5a-8f71-8a248ec0d92e/?utm_source=claude_desktop",
                    "authors": "Jostein Jensen and Åsmund Ahlmann Nyre",
                    "year": 2013
                }
            ]
        }
    ],
    "What obstacle do developers report that this belief ignores?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-17",
            "claim": "API behavior that the documentation does not explain is a distinct obstacle to learning an API",
            "grade": "moderate",
            "boundary": "Microsoft developers",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "What Makes APIs Hard to Learn? The Answers of Developers",
                    "url": "https://consensus.app/papers/details/w:64a20b8a-66f1-4cf0-8bce-e7b70d0787cc/?utm_source=claude_desktop",
                    "authors": "Martin P. Robillard",
                    "year": 2009
                }
            ]
        }
    ],
    "What often blocks that plan?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-09",
            "claim": "A web API client often cannot stay on the old version, because the provider stops serving it, and web API migration has challenges that library migration does not have",
            "grade": "moderate",
            "boundary": "Web APIs in the original sources. Retired commercial LLM model versions show the same forced migration across 17,703 GitHub repositories (Kim 2026, preprint)",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "How Does Web Service API Evolution Affect Clients?",
                    "url": "https://consensus.app/papers/details/w:e5f04844-70f2-484c-af95-82b1c070cc09/?utm_source=claude_desktop",
                    "authors": "Li Jun",
                    "year": 2013
                },
                {
                    "n": 4,
                    "title": "Web API Growing Pains: Loosely Coupled yet Strongly Tied",
                    "url": "https://consensus.app/papers/details/w:3b8e74d8-2eab-4782-b238-138fb38d9c9c/?utm_source=claude_desktop",
                    "authors": "Tiago Espinha",
                    "year": 2014
                },
                {
                    "n": 9,
                    "title": "A Case Study of Web API Evolution",
                    "url": "https://consensus.app/papers/details/w:eaa260ed-4117-44b9-8225-40622f581053/?utm_source=claude_desktop",
                    "authors": "S. M. Sohan",
                    "year": 2015
                }
            ]
        }
    ],
    "What predicted the intent to adopt EDI most strongly?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-49",
            "claim": "External pressure and organizational readiness predict the intent to adopt EDI more strongly than perceived benefits, and institutional pressures influence that intent",
            "grade": "strong",
            "boundary": "EDI adoption by purchasing managers and executives, and the diversity of e-business use in 294 US firms, where trading partner pressure was the strongest driver (Hsu et al. 2006, https://consensus.app/papers/details/w:b809c584-98aa-4750-b9b8-97e81b92492f/?utm_source=claude_desktop). Partner pressure had no significant effect on B2B e-commerce adoption in 315 manufacturing SMEs in Ghana (Ocloo et al. 2020, https://consensus.app/papers/details/w:7a498162-0892-427f-bc12-27cb62bf78c1/?utm_source=claude_desktop).",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "The Role of Interorganizational and Organizational Factors on the Decision Mode for Adoption of Interorganizational Systems",
                    "url": "https://consensus.app/papers/details/w:d03de4d6-7a4b-4c79-b447-b212e6201afb/?utm_source=claude_desktop",
                    "authors": "G. Prem Premkumar and Keshavamurthy Ramamurthy",
                    "year": 1995
                },
                {
                    "n": 56,
                    "title": "Research Report: Empirical Test of an EDI Adoption Model",
                    "url": "https://consensus.app/papers/details/w:d7c85a54-74bc-4600-bf08-2af4aabbcafb/?utm_source=claude_desktop",
                    "authors": "Paul Chwelos",
                    "year": 2001
                },
                {
                    "n": 57,
                    "title": "Predicting Intention to Adopt Interorganizational Linkages: An Institutional Perspective",
                    "url": "https://consensus.app/papers/details/w:215aeba0-e8b5-45c6-bcd7-ad3260b1aa07/?utm_source=claude_desktop",
                    "authors": "H. H. Teo",
                    "year": 2003
                }
            ]
        }
    ],
    "What raised supplier use of such systems in surveys?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-47",
            "claim": "Coercive power that forces a trading partner onto an interorganizational system does not raise its use, while trust and reciprocal investment by the stronger partner do",
            "grade": "strong",
            "boundary": "EDI between buyers and suppliers, with survey data from 233 suppliers in the 1990s and 2000s. The null effect of power on integration also held for 175 US firms in Web-enabled supply chains in 2019 (Mora-Monge et al. 2019, https://consensus.app/papers/details/w:fdb91758-d63d-443d-9bb9-fca288f7bd20/?utm_source=claude_desktop). No study tested it on public API partnerships.",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Power and Trust: Critical Factors in the Adoption and Use of Electronic Data Interchange",
                    "url": "https://consensus.app/papers/details/w:462bb5d9-e19f-4381-b503-28e3ac23b64b/?utm_source=claude_desktop",
                    "authors": "Paul Hart and Carol Saunders",
                    "year": 1997
                },
                {
                    "n": 52,
                    "title": "Emerging Electronic Partnerships: Antecedents and Dimensions of EDI Use from the Supplier’s Perspective",
                    "url": "https://consensus.app/papers/details/w:f8beb3bc-52bd-4391-b1bf-19352cedec1c/?utm_source=claude_desktop",
                    "authors": "Paul J. Hart and Carol Saunders",
                    "year": 1998
                },
                {
                    "n": 53,
                    "title": "Effects of Relational Factors and Channel Climate on EDI Usage in the Customer-Supplier Relationship",
                    "url": "https://consensus.app/papers/details/w:fb040a71-274a-48eb-bc4e-7f9b202f182d/?utm_source=claude_desktop",
                    "authors": "Jai-Yeol Son",
                    "year": 2005
                }
            ]
        }
    ],
    "What share of security specs does a typical provider skip?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-57",
            "claim": "Identity providers diverge from the standards that they implement: an average OAuth provider leaves 34 percent of the security specifications unimplemented, and 7 of 14 providers fully comply with the native-app best practice",
            "grade": "moderate",
            "boundary": "Conformance only. What the gaps expose belongs to security. Compliance is not fixed: a two-year remeasurement of 100 OAuth implementations found that identity providers became more compliant, while a substantial number still lacked fundamental countermeasures (Philippaerts et al. 2023, https://consensus.app/papers/details/w:36a4ac21-96a6-46f2-9b54-dfba49d21c43/?utm_source=claude_desktop).",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "OAuch: Exploring Security Compliance in the OAuth 2.0 Ecosystem",
                    "url": "https://consensus.app/papers/details/w:53d74640-92a5-42a7-998d-7162a774935e/?utm_source=claude_desktop",
                    "authors": "Pieter Philippaerts",
                    "year": 2022
                },
                {
                    "n": 41,
                    "title": "Best current practices for OAuth/OIDC Native Apps",
                    "url": "https://consensus.app/papers/details/w:97a331c1-0e6d-4e44-8397-f6f31eed1b30/?utm_source=claude_desktop",
                    "authors": "Amir Sharif",
                    "year": 2022
                }
            ]
        }
    ],
    "What share of their API changes break compatibility?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-06",
            "claim": "About 15 percent of API changes in 317 Java libraries break compatibility, the frequency of breaking changes rises over time, and about 2.5 percent of clients are impacted",
            "grade": "moderate",
            "boundary": "Java libraries and their clients, not web APIs. Maven Central shows about one third of releases with at least one breaking change (Raemaekers et al. 2016). An automated update of 142,355 Maven dependencies broke the client in 11.58 percent of updates (Jayasuriya et al. 2023)",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Historical and impact analysis of API breaking changes: A large-scale study",
                    "url": "https://consensus.app/papers/details/w:56446237-cf1f-4080-b46c-1a51997797f1/?utm_source=claude_desktop",
                    "authors": "Laerte Xavier",
                    "year": 2017
                }
            ]
        }
    ],
    "Where did most of the integration faults come from?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-12",
            "claim": "In 2.43 million API error responses at a payment provider, most integration faults trace to invalid or missing request data from the consumer, and consumers name missing guidance on error recovery as a main challenge",
            "grade": "moderate",
            "boundary": "One payment provider (Adyen): 2.43 million API error responses and a survey of 40 of its API consumers. The faults are those of consumers that call a payment API, not of every web API.",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "An exploratory study on faults in web API integration in a large-scale payment company",
                    "url": "https://consensus.app/papers/details/w:14ae71db-c032-4caa-8a7b-9e05d4e3e60e/?utm_source=claude_desktop",
                    "authors": "Joop Aué",
                    "year": 2018
                }
            ]
        }
    ],
    "Where do most enterprise integration challenges come from?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-39",
            "claim": "Most challenges of enterprise systems integration are social and organizational, and management and governance problems affect an integration from design through maintenance",
            "grade": "strong",
            "boundary": "Qualitative studies of enterprise integration professionals and cases. The same pattern appeared in supply chain collaboration: US managers in a survey and 51 case analyses named technology as a barrier but found people issues such as culture and trust more intractable (Fawcett et al. 2008, https://consensus.app/papers/details/w:5f33255a-731e-46fc-9695-af3a0acc0de9/?utm_source=claude_desktop).",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Investigating success factors in enterprise application integration: a case-driven analysis",
                    "url": "https://consensus.app/papers/details/w:c316e3ea-85a4-43c7-862b-60b4f66ace62/?utm_source=claude_desktop",
                    "authors": "Wing Lam",
                    "year": 2005
                },
                {
                    "n": 28,
                    "title": "Understanding and Managing Enterprise Systems Integration",
                    "url": "https://consensus.app/papers/details/w:811cfee9-a498-404f-8054-2db91504bde2/?utm_source=claude_desktop",
                    "authors": "Tommi Kähkönen",
                    "year": 2017
                },
                {
                    "n": 29,
                    "title": "Managing application integration capabilities",
                    "url": "https://consensus.app/papers/details/w:aad709bf-db49-41b1-936b-8222e6061ecb/?utm_source=claude_desktop",
                    "authors": "Annika Jokinen",
                    "year": 2021
                },
                {
                    "n": 32,
                    "title": "A framework for addressing the challenges of business process change during enterprise systems integration",
                    "url": "https://consensus.app/papers/details/w:f6705ab5-ecf2-4f13-87f0-fa7e169ebbae/?utm_source=claude_desktop",
                    "authors": "Vahid Javidroozi",
                    "year": 2019
                }
            ]
        }
    ],
    "Which documentation problems did they rate most severe?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-16",
            "claim": "Ambiguity, incompleteness and incorrectness are the most severe problems in API documentation, and developers name several documentation problems as blockers that made them change to another API",
            "grade": "moderate",
            "boundary": "Two surveys with 323 developers and 179 documentation units",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "How API Documentation Fails",
                    "url": "https://consensus.app/papers/details/w:1b22b65c-ac51-4824-beba-4c17ef4dfc55/?utm_source=claude_desktop",
                    "authors": "Gias Uddin and Martin P. Robillard",
                    "year": 2015
                }
            ]
        }
    ],
    "Which firms integrate the exchanged data internally better?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-50",
            "claim": "Firms that adopt an interorganizational system on their own initiative integrate the exchanged data into their internal applications better than firms that adopt under partner pressure",
            "grade": "moderate",
            "boundary": "201 firms with matched respondents",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "The Role of Interorganizational and Organizational Factors on the Decision Mode for Adoption of Interorganizational Systems",
                    "url": "https://consensus.app/papers/details/w:d03de4d6-7a4b-4c79-b447-b212e6201afb/?utm_source=claude_desktop",
                    "authors": "G. Prem Premkumar and Keshavamurthy Ramamurthy",
                    "year": 1995
                }
            ]
        }
    ],
    "Which is a known root cause of timeout problems?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-65",
            "claim": "The root causes of timeout problems are misused timeouts, missing timeouts, incorrect timeout handling, unnecessary timeouts and clock drift",
            "grade": "moderate",
            "boundary": "Same study as `-64`",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Understanding Real-World Timeout Problems in Cloud Server Systems",
                    "url": "https://consensus.app/papers/details/w:f22486ed-1bc1-47e4-9376-aa01a0d52f21/?utm_source=claude_desktop",
                    "authors": "Ting Dai",
                    "year": 2018
                }
            ]
        }
    ],
    "Which layer fails more often in failure reports?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-63",
            "claim": "User-facing services fail less often than the low-level infrastructure services under them",
            "grade": "moderate",
            "boundary": "Failure reports from users and operators of cloud services, web services and online games, collected for the Cloud Uptime Archive. The authors attribute the lower failure rate of user-facing services to fault tolerance in those services, and they do not test that cause.",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Cloud Uptime Archive: Open-Access Availability Data of Web, Cloud, and Gaming Services",
                    "url": "https://consensus.app/papers/details/w:54e66a03-de26-4b41-914a-6e29ddbbe0b5/?utm_source=claude_desktop",
                    "authors": "Sacheendra Talluri",
                    "year": 2026
                }
            ]
        }
    ],
    "Which pair of problems topped their list?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-11",
            "claim": "The problems that web API consumers rate most critical are changes from API evolution and documentation that is missing or poor",
            "grade": "moderate",
            "boundary": "Developer survey in Argentina [13] and one case study of evolving APIs [9]",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "A Case Study of Web API Evolution",
                    "url": "https://consensus.app/papers/details/w:eaa260ed-4117-44b9-8225-40622f581053/?utm_source=claude_desktop",
                    "authors": "S. M. Sohan",
                    "year": 2015
                },
                {
                    "n": 13,
                    "title": "Usos y problemas de las APIs Web en la República Argentina",
                    "url": "https://consensus.app/papers/details/w:0f82afba-19cd-49af-8b97-be6c4f620e14/?utm_source=claude_desktop",
                    "authors": "Marcela Alejandra Constanzo",
                    "year": 2022
                }
            ]
        }
    ],
    "Which problem area stands apart from the processing stages?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-22",
            "claim": "Compatibility issues form a separate problem area in data pipelines, in addition to the usual processing stages",
            "grade": "moderate",
            "boundary": "Same study as `-21`",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Data pipeline quality: Influencing factors, root causes of data-related issues, and processing problem areas for developers",
                    "url": "https://consensus.app/papers/details/w:e93ba261-2b08-480d-961d-8b36adc52fac/?utm_source=claude_desktop",
                    "authors": "Harald Foidl",
                    "year": 2023
                }
            ]
        }
    ],
    "Which topic ranks among the most asked about?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-13",
            "claim": "Authorization is one of the main topics of questions from developers who build on web services, and authorization error is one of the issue types that web API users meet",
            "grade": "moderate",
            "boundary": "Stack Overflow posts in [12] and [14]",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Web APIs: Features, Issues, and Expectations – A Large-Scale Empirical Study of Web APIs From Two Publicly Accessible Registries Using Stack Overflow and a User Survey",
                    "url": "https://consensus.app/papers/details/w:06da7be4-c5c8-434c-bf35-d4021b357e0f/?utm_source=claude_desktop",
                    "authors": "Neng Zhang",
                    "year": 2022
                },
                {
                    "n": 14,
                    "title": "An Empirical Study of Web Services Topics in Web Developer Discussions on Stack Overflow",
                    "url": "https://consensus.app/papers/details/w:2c4b3f49-3edd-44b6-a76c-bf8d44f92bff/?utm_source=claude_desktop",
                    "authors": "Khalid Mahmood",
                    "year": 2023
                }
            ]
        }
    ],
    "Who do they say sets the pace of change?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-10",
            "claim": "Web API client developers report that the provider sets the pace of change and that they must follow it",
            "grade": "moderate",
            "boundary": "Six interviewed developers in [4] and a national developer survey in [13]",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Web API Growing Pains: Loosely Coupled yet Strongly Tied",
                    "url": "https://consensus.app/papers/details/w:3b8e74d8-2eab-4782-b238-138fb38d9c9c/?utm_source=claude_desktop",
                    "authors": "Tiago Espinha",
                    "year": 2014
                },
                {
                    "n": 13,
                    "title": "Usos y problemas de las APIs Web en la República Argentina",
                    "url": "https://consensus.app/papers/details/w:0f82afba-19cd-49af-8b97-be6c4f620e14/?utm_source=claude_desktop",
                    "authors": "Marcela Alejandra Constanzo",
                    "year": 2022
                }
            ]
        }
    ],
};
