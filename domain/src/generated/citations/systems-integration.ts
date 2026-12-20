// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: systems_integration

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "About how much more did API-opening firms grow?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-170",
            "claim": "Public firms that opened public APIs to third parties grew about 38.7 percent more over 16 years than similar firms that did not, while APIs used only for internal productivity showed no significant effect.",
            "grade": "moderate",
            "boundary": "US public firms from 2005, with difference-in-differences and synthetic control analysis. Part of the work was funded by API vendors. Public APIs also raised data breach risk.",
            "role": "key",
            "sources": [
                {
                    "n": 223,
                    "title": "How APIs Create Growth by Inverting the Firm",
                    "url": "https://consensus.app/papers/details/w:3815f7ab-dbaf-4b8d-8c7d-75cb2522dee1/?utm_source=claude_desktop",
                    "authors": "Seth G. Benzell et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "At worst, what share still matched another person?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-95",
            "claim": "First and last name alone do not identify a person across records: 16 to 41 percent of records shared a first and last name with another person, and adding date of birth still left 0.16 to 15 percent of records with a matching identifier set.",
            "grade": "moderate",
            "boundary": "Electronic health records at five US healthcare organizations",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Matching identifiers in electronic health records: implications for duplicate records and patient safety",
                    "url": "https://consensus.app/papers/details/w:36fbc074-568a-419c-9d41-a471e9f14f74/?utm_source=claude_desktop",
                    "authors": "McCoy et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "Besides cost, which modernization reason ranks among the most common?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-137",
            "claim": "The most common reasons that organizations give for a modernization of a legacy system are lower operating cost, better performance and scalability, and less complexity.",
            "grade": "moderate",
            "boundary": "Rapid review of 126 studies from about 2014 to 2024.",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "Contemporary Software Modernization: Strategies, Driving Forces, and Research Opportunities",
                    "url": "https://consensus.app/papers/details/w:56e1902b-f1ce-44fc-bb03-60ca06760fde/?utm_source=claude_desktop",
                    "authors": "Wesley K. G. Assunção et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Besides identifiers, what else differed between the organizations?": [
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
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-25",
            "claim": "When two organizations adopt a common standard such as HL7 FHIR or a shared data model, their systems interoperate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [60], [62], [64] and [65]",
            "role": "distractor",
            "sources": []
        }
    ],
    "Besides responsibility, which challenge types did the roles agree on?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-44",
            "claim": "Developers, QA managers and project managers perceive integration challenges very differently, and responsibility, requirements and knowledge are the challenge types that they agree on",
            "grade": "moderate",
            "boundary": "Nine practitioners in one company",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Challenges in enterprise software integration: An industrial study using repertory grids",
                    "url": "https://consensus.app/papers/details/w:682b2a25-9587-4e25-89c7-8b9a36610393/?utm_source=claude_desktop",
                    "authors": "Heidi J. Rognerud and Jo Erskine Hannay",
                    "year": 2009
                }
            ]
        }
    ],
    "Besides technical issues, what modernization challenges do practitioners report?": [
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
    "Besides terminology mapping, what else troubles these implementers?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-29",
            "claim": "Mapping local data to a standard terminology and choosing a profile are major pain points for implementers of a national exchange platform",
            "grade": "moderate",
            "boundary": "Messages in one developer group for one national platform",
            "role": "key",
            "sources": [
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
    "By how much can indirect dependencies amplify reach?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-179",
            "claim": "Indirect dependencies, where a provider itself depends on another provider, amplify the reach of popular CDN and DNS providers by up to 25 times.",
            "grade": "moderate",
            "boundary": "Alexa top 100,000 websites, DNS, CDN and certificate revocation services only.",
            "role": "key",
            "sources": [
                {
                    "n": 233,
                    "title": "Analyzing Third Party Service Dependencies in Modern Web Services: Have We Learned from the Mirai-Dyn Incident?",
                    "url": "https://consensus.app/papers/details/w:47ea802c-0a04-4396-8c1c-dc0f8a32027e/?utm_source=claude_desktop",
                    "authors": "Aqsa Kashaf et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Did that combination identify every record uniquely?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-95",
            "claim": "First and last name alone do not identify a person across records: 16 to 41 percent of records shared a first and last name with another person, and adding date of birth still left 0.16 to 15 percent of records with a matching identifier set.",
            "grade": "moderate",
            "boundary": "Electronic health records at five US healthcare organizations",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Matching identifiers in electronic health records: implications for duplicate records and patient safety",
                    "url": "https://consensus.app/papers/details/w:36fbc074-568a-419c-9d41-a471e9f14f74/?utm_source=claude_desktop",
                    "authors": "McCoy et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "Did the provider likely mark it deprecated first?": [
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
    "Did user reports miss major operator-reported failures?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-194",
            "claim": "User reports of cloud failures capture the major failures that operators report on their own, and they also capture additional failures that operators do not report.",
            "grade": "moderate",
            "boundary": "12 cloud services over 16 months in 2019 and 2020, user reports from one aggregator, compared with operator reports.",
            "role": "key",
            "sources": [
                {
                    "n": 254,
                    "title": "Empirical Characterization of User Reports about Cloud Failures",
                    "url": "https://consensus.app/papers/details/w:8aeca78c-a7eb-4e43-9bb2-f52d9b5cea11/?utm_source=claude_desktop",
                    "authors": "Sacheendra Talluri et al.",
                    "year": 2021
                },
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
    "Do first and last names identify one person?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-95",
            "claim": "First and last name alone do not identify a person across records: 16 to 41 percent of records shared a first and last name with another person, and adding date of birth still left 0.16 to 15 percent of records with a matching identifier set.",
            "grade": "moderate",
            "boundary": "Electronic health records at five US healthcare organizations",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Matching identifiers in electronic health records: implications for duplicate records and patient safety",
                    "url": "https://consensus.app/papers/details/w:36fbc074-568a-419c-9d41-a471e9f14f74/?utm_source=claude_desktop",
                    "authors": "McCoy et al.",
                    "year": 2013
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-115",
            "claim": "Exact matching on name and date of birth is the safe way to link records from two organizations, because it does not miss true matches.",
            "grade": "folklore",
            "boundary": "Searched for and contradicted",
            "role": "distractor",
            "sources": [
                {
                    "n": 121,
                    "title": "Comparing Methods for Record Linkage for Public Health Action: Matching Algorithm Validation Study",
                    "url": "https://consensus.app/papers/details/w:28e32a01-8661-448c-9b48-62e5bdcfe379/?utm_source=claude_desktop",
                    "authors": "Avoundjian et al.",
                    "year": 2020
                },
                {
                    "n": 120,
                    "title": "Results from simulated data sets: probabilistic record linkage outperforms deterministic record linkage",
                    "url": "https://consensus.app/papers/details/w:a3afe326-9e04-451b-90ae-9726a05b23be/?utm_source=claude_desktop",
                    "authors": "Tromp et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "For joint innovation, what mattered more in one survey?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-162",
            "claim": "In IT and business process outsourcing, relational factors such as trust, communication and knowledge sharing explain success more than contract terms do.",
            "grade": "moderate",
            "boundary": "A meta-analysis of 62 IT outsourcing studies and a survey of 335 business process outsourcing ventures from the client side. For joint innovation, a survey of 344 IT staff found that contract mechanisms mattered more.",
            "role": "key",
            "sources": [
                {
                    "n": 207,
                    "title": "THE CONTRIBUTION OF GOVERNANCE AND CAPABILITIES TO IT OUTSOURCING SUCCESS: A META-ANALYTIC STUDY",
                    "url": "https://consensus.app/papers/details/w:753ea7c3-150c-4fb8-bca9-a2366cfb81a8/?utm_source=claude_desktop",
                    "authors": "Jason Cohen et al.",
                    "year": 2022
                },
                {
                    "n": 208,
                    "title": "Hybrid Relational-Contractual Governance for Business Process Outsourcing",
                    "url": "https://consensus.app/papers/details/w:7c719dc8-a8f9-4358-8fe5-2165c7bfc4e1/?utm_source=claude_desktop",
                    "authors": "Arun Rai et al.",
                    "year": 2012
                },
                {
                    "n": 209,
                    "title": "Strategic innovation in IT outsourcing: Exploring the differential and interaction effects of contractual and relational governance mechanisms",
                    "url": "https://consensus.app/papers/details/w:2491fe56-b386-4d00-bf44-8de19ae590b4/?utm_source=claude_desktop",
                    "authors": "Johann J. Kranz",
                    "year": 2021
                }
            ]
        }
    ],
    "Has federated identity between companies met predictions?": [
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
    "How accurate was linkage with the shared tool?": [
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
    "How are the exchange benefits spread across partners?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-52",
            "claim": "The benefits of an interorganizational system are unequal and interdependent, so the way that a partner implements it changes the benefit to the firm that started it",
            "grade": "moderate",
            "boundary": "Two buyer-initiated EDI systems. Consistent with 126 cross-border buyer-supplier dyads, where relational learning affected the buyer and the supplier in different ways (Cheung et al. 2011, https://consensus.app/papers/details/w:188eb803-db48-4cbb-9e00-e75492b5c22a/?utm_source=claude_desktop).",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Interdependent Benefits from Interorganizational Systems: Opportunities for Business Partner Reengineering",
                    "url": "https://consensus.app/papers/details/w:c346be8e-590c-48a5-8215-6948148c421b/?utm_source=claude_desktop",
                    "authors": "Frederick J. Riggins and Tridas Mukhopadhyay",
                    "year": 1994
                }
            ]
        }
    ],
    "How closely do providers follow the OAuth specs?": [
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
    "How common are network defects in Android apps?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-188",
            "claim": "Network programming defects are pervasive in Android apps: a static checker found them in 99 percent of 285 apps, and developers often ignore or misuse the fault-tolerant APIs of network libraries.",
            "grade": "moderate",
            "boundary": "Android apps only. One thesis with 90 studied defects and 285 checked apps, and one study of 50 open-source apps.",
            "role": "key",
            "sources": [
                {
                    "n": 245,
                    "title": "Tooling and Language Support for Robust and Easy Network Programming of Mobile Applications",
                    "url": "https://consensus.app/papers/details/w:29ca646f-1acd-4d9f-869e-6d9583c6de13/?utm_source=claude_desktop",
                    "authors": "Xinxin Jin",
                    "year": 2017
                },
                {
                    "n": 246,
                    "title": "Studying eventual connectivity issues in Android apps",
                    "url": "https://consensus.app/papers/details/w:38866817-6569-4b5e-be74-e0a939f10fe5/?utm_source=claude_desktop",
                    "authors": "Camilo Escobar-Velásquez et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How common are timeout problems in cloud servers?": [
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
    "How common is broker-based SSO among SSO websites?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-58",
            "claim": "About 25 percent of websites with single sign-on integrate it through a third-party broker",
            "grade": "moderate",
            "boundary": "One large web measurement",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "“Only as Strong as the Weakest Link”: On the Security of Brokered Single Sign-On on the Web",
                    "url": "https://consensus.app/papers/details/w:e97ad9bf-d4f2-4ada-9855-23a6ff386787/?utm_source=claude_desktop",
                    "authors": "Tommaso Innocenti",
                    "year": 2025
                }
            ]
        }
    ],
    "How common is OpenID provider non-compliance?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-101",
            "claim": "Many OpenID Providers do not comply with the OpenID Connect specifications, and the misconfiguration hampers interoperability: an automated survey of 10,000 providers in 2025 found non-compliance prevalent.",
            "grade": "moderate",
            "boundary": "Manual review in 2022 and automated compliance analysis in 2025 of OpenID Providers worldwide, private and national. Conformance only",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Best current practices for privacy-preserving OpenID Connect: A study of their adoption in the wild",
                    "url": "https://consensus.app/papers/details/w:221b719f-c907-4bdd-ab2a-3e80e28b533b/?utm_source=claude_desktop",
                    "authors": "Sassetti et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How consistent are published health record migration approaches?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-130",
            "claim": "Peer-reviewed empirical evidence on data migration during a change of electronic health record system is very thin, and no two sites in the literature report the same migration approach.",
            "grade": "moderate",
            "boundary": "Literature review to 2019 plus two new case studies, in health care.",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Data Migration: A Thorny Issue in Electronic Health Record Transitions, Case Studies and Review of the Literature",
                    "url": "https://consensus.app/papers/details/w:c16c279d-bbc8-4012-8461-2b2743d319a8/?utm_source=claude_desktop",
                    "authors": "Richard Schreiber et al.",
                    "year": 2020
                }
            ]
        }
    ],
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
    "How did API availability compare between the two years?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-189",
            "claim": "The availability and latency of popular web APIs vary with the geographic location of the client, during one measurement period, and between years.",
            "grade": "moderate",
            "boundary": "Popular public web APIs, two three-month geo-distributed benchmarks in 2015 and 2018 by one team.",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Benchmarking Web API Quality,  Revisited",
                    "url": "https://consensus.app/papers/details/w:1bd16b5c-7dc1-4fc6-8973-3122e5d6c9a3/?utm_source=claude_desktop",
                    "authors": "David Bermbach et al.",
                    "year": 2020
                },
                {
                    "n": 247,
                    "title": "Benchmarking Web API Quality",
                    "url": "https://consensus.app/papers/details/w:567262a5-13fd-4808-80b6-3d338ad8136f/?utm_source=claude_desktop",
                    "authors": "David Bermbach et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How did API latency differ across client regions?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-83",
            "claim": "The availability and latency of a popular public web API vary with the client's geographic location and over time",
            "grade": "moderate",
            "boundary": "A three-month geo-distributed benchmark of popular web APIs, run in 2015 and repeated in 2018",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Benchmarking Web API Quality,  Revisited",
                    "url": "https://consensus.app/papers/details/w:1bd16b5c-7dc1-4fc6-8973-3122e5d6c9a3/?utm_source=claude_desktop",
                    "authors": "David Bermbach et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How did availability of such services change after year two?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-82",
            "claim": "Public web APIs and web services go out of service at a substantial rate, and the applications built on them fail with them: almost one third of 3,649 published scientific web services were offline, and availability fell after the second year",
            "grade": "strong",
            "boundary": "Scientific web services (3,649 and 2,396 tools), a repeated benchmark of popular web APIs from 2015 to 2018, and the ProgrammableWeb catalog, where obsolescence accelerated after 2018",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "A snapshot of 3649 Web-based services published between 1994 and 2017 shows a decrease in availability after 2 years",
                    "url": "https://consensus.app/papers/details/w:ad0b210e-d1dd-4cae-958d-04dc7d2db04c/?utm_source=claude_desktop",
                    "authors": "Ágnes Ősz et al.",
                    "year": 2017
                },
                {
                    "n": 101,
                    "title": "On the lifetime of bioinformatics web services",
                    "url": "https://consensus.app/papers/details/w:4157509a-4fd0-40d6-ade1-9bdba6c29618/?utm_source=claude_desktop",
                    "authors": "Fabian Kern et al.",
                    "year": 2020
                },
                {
                    "n": 102,
                    "title": "Benchmarking Web API Quality,  Revisited",
                    "url": "https://consensus.app/papers/details/w:1bd16b5c-7dc1-4fc6-8973-3122e5d6c9a3/?utm_source=claude_desktop",
                    "authors": "David Bermbach et al.",
                    "year": 2020
                },
                {
                    "n": 103,
                    "title": "Data correction and evolution analysis of the ProgrammableWeb service ecosystem",
                    "url": "https://consensus.app/papers/details/w:6f6b4753-5d56-4df6-9f03-9b86935f02b8/?utm_source=claude_desktop",
                    "authors": "Mingyi Liu et al.",
                    "year": 2021
                },
                {
                    "n": 104,
                    "title": "A method for predicting service deprecation in service systems",
                    "url": "https://consensus.app/papers/details/w:7ad670ad-650d-46b3-ba55-06e5dad85e99/?utm_source=claude_desktop",
                    "authors": "Bofei Xia et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How did contractual governance relate to trust there?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-161",
            "claim": "Formal contracts and relational governance complement each other: contractual governance goes with more trust and stronger relational norms, and together they improve relationship performance.",
            "grade": "strong",
            "boundary": "Meta-analysis of 33,051 interorganizational relationships in 149 studies, information service exchanges, and IT outsourcing in South Korea. Institutional setting, relationship type and length moderate the link.",
            "role": "key",
            "sources": [
                {
                    "n": 204,
                    "title": "Revisiting the interplay between contractual and relational governance: A qualitative and meta‐analytic investigation",
                    "url": "https://consensus.app/papers/details/w:4eb6b7aa-f59a-4625-8830-9cb80a6ad08f/?utm_source=claude_desktop",
                    "authors": "Zhi Jie Cao et al.",
                    "year": 2014
                },
                {
                    "n": 205,
                    "title": "Do formal contracts and relational governance function as substitutes or complements?",
                    "url": "https://consensus.app/papers/details/w:6c7ca670-6e72-45ab-ac73-c496930e03aa/?utm_source=claude_desktop",
                    "authors": "Laura Poppo et al.",
                    "year": 2002
                },
                {
                    "n": 206,
                    "title": "The Role of Service Level Agreements in Relational Management of Information Technology Outsourcing: An Empirical Study1",
                    "url": "https://consensus.app/papers/details/w:0b908826-782a-411b-b5f4-b828297ea285/?utm_source=claude_desktop",
                    "authors": "Jahyun Goo et al.",
                    "year": 2009
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-174",
            "claim": "Detailed formal contracts undermine trust between partners and invite the opportunism that they try to prevent.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 205,
                    "title": "Do formal contracts and relational governance function as substitutes or complements?",
                    "url": "https://consensus.app/papers/details/w:6c7ca670-6e72-45ab-ac73-c496930e03aa/?utm_source=claude_desktop",
                    "authors": "Laura Poppo et al.",
                    "year": 2002
                },
                {
                    "n": 204,
                    "title": "Revisiting the interplay between contractual and relational governance: A qualitative and meta‐analytic investigation",
                    "url": "https://consensus.app/papers/details/w:4eb6b7aa-f59a-4625-8830-9cb80a6ad08f/?utm_source=claude_desktop",
                    "authors": "Zhi Jie Cao et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "How did Epic export speed compare with other vendors?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-107",
            "claim": "The same certified standard API performed very differently across vendors: bulk FHIR export ran at 1,555 to 2,500 resources per minute at three Epic sites, over 8,000 at Oracle Cerner and 12,000 at a custom HIE build, and the Epic sites exported only a subset of the data.",
            "grade": "moderate",
            "boundary": "Five US sites, four hospitals on certified EHRs and one HIE, April to September 2023, six FHIR resource types",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "Real world performance of the 21st Century Cures Act population-level application programming interface",
                    "url": "https://consensus.app/papers/details/w:78b6e95c-0897-4aaf-89a1-c86f20170c69/?utm_source=claude_desktop",
                    "authors": "Jones et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did firms with public APIs grow versus similar firms?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-170",
            "claim": "Public firms that opened public APIs to third parties grew about 38.7 percent more over 16 years than similar firms that did not, while APIs used only for internal productivity showed no significant effect.",
            "grade": "moderate",
            "boundary": "US public firms from 2005, with difference-in-differences and synthetic control analysis. Part of the work was funded by API vendors. Public APIs also raised data breach risk.",
            "role": "key",
            "sources": [
                {
                    "n": 223,
                    "title": "How APIs Create Growth by Inverting the Firm",
                    "url": "https://consensus.app/papers/details/w:3815f7ab-dbaf-4b8d-8c7d-75cb2522dee1/?utm_source=claude_desktop",
                    "authors": "Seth G. Benzell et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How did issue range vary with API count?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-14",
            "claim": "Developers who use more web APIs report a wider range of web API issue types",
            "grade": "moderate",
            "boundary": "Survey of 191 web API users",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Web APIs: Features, Issues, and Expectations – A Large-Scale Empirical Study of Web APIs From Two Publicly Accessible Registries Using Stack Overflow and a User Survey",
                    "url": "https://consensus.app/papers/details/w:06da7be4-c5c8-434c-bf35-d4021b357e0f/?utm_source=claude_desktop",
                    "authors": "Neng Zhang",
                    "year": 2022
                }
            ]
        }
    ],
    "How did markets react to such acquirers' deals?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-153",
            "claim": "Acquirers with a strong capability to integrate IT across business units earn higher announcement returns and higher long-run operating performance from their acquisitions.",
            "grade": "moderate",
            "boundary": "141 acquisitions by 86 Fortune 1000 firms.",
            "role": "key",
            "sources": [
                {
                    "n": 190,
                    "title": "Cross-Business Information Technology Integration and Acquirer Value Creation in Corporate Mergers and Acquisitions",
                    "url": "https://consensus.app/papers/details/w:fba8e54c-c87e-45c5-b89a-648d88089692/?utm_source=claude_desktop",
                    "authors": "Hüseyin Tanriverdi et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "How did median migration size compare between them?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-77",
            "claim": "The effort of a client migration is small in the typical case but has a long tail: a typical Python library migration changed about 8 lines, while some needed far larger changes",
            "grade": "moderate",
            "boundary": "335 Python library migrations in 311 repositories. LLM model retirements show the same shape: a median of 6 added lines for prompt-only apps and nearly 700 for fine-tuned ones (preprint)",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Characterizing Python Library Migrations",
                    "url": "https://consensus.app/papers/details/w:12914fa7-17a6-4f3a-be92-b29f5e07280b/?utm_source=claude_desktop",
                    "authors": "Mohayeminul Islam et al.",
                    "year": 2024
                },
                {
                    "n": 79,
                    "title": "When the Model Retires: An Empirical Study of LLM Migration in Open-Source Applications",
                    "url": "https://consensus.app/papers/details/w:bde228ae-903c-44a3-ba79-22e164b74ac2/?utm_source=claude_desktop",
                    "authors": "Hyungjin Lukas Kim",
                    "year": 2026
                }
            ]
        }
    ],
    "How did most clients respond to deprecation tags?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-71",
            "claim": "Most clients of a deprecated API element do not react to the deprecation and keep calling the deprecated element",
            "grade": "moderate",
            "boundary": "Java library clients on GitHub: 50 API consumers and 297,254 projects in the 2019 study, 25,357 clients of five Java APIs in the 2016 study",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "To react, or not to react: Patterns of reaction to API deprecation",
                    "url": "https://consensus.app/papers/details/w:28670ae1-064d-4b2b-86c2-6e456a01427d/?utm_source=claude_desktop",
                    "authors": "Anand Ashok Sawant et al.",
                    "year": 2019
                },
                {
                    "n": 78,
                    "title": "On the Reaction to Deprecation of 25,357 Clients of 4+1 Popular Java APIs",
                    "url": "https://consensus.app/papers/details/w:d01de296-0c7d-4cee-9861-e9c04fd38573/?utm_source=claude_desktop",
                    "authors": "Anand Ashok Sawant et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-87",
            "claim": "When a provider marks an API element deprecated or announces a shutdown date, its clients move off the element before it is removed",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 77,
                    "title": "To react, or not to react: Patterns of reaction to API deprecation",
                    "url": "https://consensus.app/papers/details/w:28670ae1-064d-4b2b-86c2-6e456a01427d/?utm_source=claude_desktop",
                    "authors": "Anand Ashok Sawant et al.",
                    "year": 2019
                },
                {
                    "n": 79,
                    "title": "When the Model Retires: An Empirical Study of LLM Migration in Open-Source Applications",
                    "url": "https://consensus.app/papers/details/w:bde228ae-903c-44a3-ba79-22e164b74ac2/?utm_source=claude_desktop",
                    "authors": "Hyungjin Lukas Kim",
                    "year": 2026
                }
            ]
        }
    ],
    "How did one hospital-wide EMR affect interoperability problems?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-93",
            "claim": "Hospitals under regional or organizational privacy regulations had higher odds of semantic interoperability problems (85 percent higher for regional rules), and hospitals with one hospital-wide EMR had 43 percent lower odds than hospitals with several EMR systems.",
            "grade": "moderate",
            "boundary": "Survey of 773 randomly selected hospitals in over 30 European countries, propensity-score analysis of observational data",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Do data security measures, privacy regulations, and communication standards impact the interoperability of patient health information? A cross-country investigation",
                    "url": "https://consensus.app/papers/details/w:4275a7eb-153b-41bf-a797-a08f841dc31f/?utm_source=claude_desktop",
                    "authors": "Shrivastava et al.",
                    "year": 2021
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
    "How did regional rules change interoperability problem odds?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-93",
            "claim": "Hospitals under regional or organizational privacy regulations had higher odds of semantic interoperability problems (85 percent higher for regional rules), and hospitals with one hospital-wide EMR had 43 percent lower odds than hospitals with several EMR systems.",
            "grade": "moderate",
            "boundary": "Survey of 773 randomly selected hospitals in over 30 European countries, propensity-score analysis of observational data",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Do data security measures, privacy regulations, and communication standards impact the interoperability of patient health information? A cross-country investigation",
                    "url": "https://consensus.app/papers/details/w:4275a7eb-153b-41bf-a797-a08f841dc31f/?utm_source=claude_desktop",
                    "authors": "Shrivastava et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How did such mismatched connections perform in a field study?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-106",
            "claim": "When a supplier and a retailer build sending and receiving systems with different characteristics for product data synchronization, the resulting hybrid connection is less efficient than a connection between systems with matching characteristics.",
            "grade": "moderate",
            "boundary": "Field study of product information flows from suppliers to French retailers",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "From Ideal Data Synchronization to Hybrid Forms of Interconnections: Architectures, Processes, and Data",
                    "url": "https://consensus.app/papers/details/w:b3cb919c-fc2e-4ee5-8a56-de78d9b1b86b/?utm_source=claude_desktop",
                    "authors": "de Corbiere et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "How did the message brokers themselves perform?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-191",
            "claim": "In robustness tests of IoT messaging middleware, the message brokers were highly robust, and the client libraries were the weakest link, failing more often on invalid input by passing invalid messages to lower layers.",
            "grade": "moderate",
            "boundary": "ActiveMQ Classic 6.1.5 and RabbitMQ 4.0.5 with MQTT 3.1.1, STOMP 1.2 and AMQP 1.0. One study.",
            "role": "key",
            "sources": [
                {
                    "n": 250,
                    "title": "Testing the Robustness of IoT Messaging Middleware: A Case Study Using Rules and Large Language Models",
                    "url": "https://consensus.app/papers/details/w:23af573f-44b9-4d7d-aa91-3ca3d33759cb/?utm_source=claude_desktop",
                    "authors": "Bruno Jesus et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the payroll project end against budget?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-135",
            "claim": "A cost-bound reimplementation of a state payroll system, estimated from code size and the productivity measured on earlier migrations, stayed within budget over four years.",
            "grade": "moderate",
            "boundary": "One state payroll migration, not bound by time.",
            "role": "key",
            "sources": [
                {
                    "n": 166,
                    "title": "Cost‐driven software migration: An experience report",
                    "url": "https://consensus.app/papers/details/w:9ccc18de-6a7e-43dd-97ef-e0a968394601/?utm_source=claude_desktop",
                    "authors": "Harry Marsh Sneed et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How did the translated system behave in production?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-117",
            "claim": "An automated COBOL-to-Java translation of a two-million-line mainframe application reached functional equivalence and stayed stable in production, at much lower cost than an earlier redevelopment that failed.",
            "grade": "moderate",
            "boundary": "One newspaper home delivery application, translated by a vendor tool, eight months in production. It was delivered later than planned.",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "COBOL to Java and Newspapers Still Get Delivered",
                    "url": "https://consensus.app/papers/details/w:a4f8c67f-5953-4c11-b38c-05aadba45d7d/?utm_source=claude_desktop",
                    "authors": "Alessandro De Marco et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How did these roles see integration challenges in one study?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-44",
            "claim": "Developers, QA managers and project managers perceive integration challenges very differently, and responsibility, requirements and knowledge are the challenge types that they agree on",
            "grade": "moderate",
            "boundary": "Nine practitioners in one company",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Challenges in enterprise software integration: An industrial study using repertory grids",
                    "url": "https://consensus.app/papers/details/w:682b2a25-9587-4e25-89c7-8b9a36610393/?utm_source=claude_desktop",
                    "authors": "Heidi J. Rognerud and Jo Erskine Hannay",
                    "year": 2009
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
    "How did translation cost compare with the failed redevelopment?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-117",
            "claim": "An automated COBOL-to-Java translation of a two-million-line mainframe application reached functional equivalence and stayed stable in production, at much lower cost than an earlier redevelopment that failed.",
            "grade": "moderate",
            "boundary": "One newspaper home delivery application, translated by a vendor tool, eight months in production. It was delivered later than planned.",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "COBOL to Java and Newspapers Still Get Delivered",
                    "url": "https://consensus.app/papers/details/w:a4f8c67f-5953-4c11-b38c-05aadba45d7d/?utm_source=claude_desktop",
                    "authors": "Alessandro De Marco et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How do 104 experts rate legacy cloud migration cost?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-38",
            "claim": "Moving a legacy system to the cloud is a difficult, high-cost process with technical and non-technical challenges",
            "grade": "moderate",
            "boundary": "Literature synthesis validated with 104 domain experts [24]. A separate study of ten international banks found that cloud migration budgets were exceeded.",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Challenges in migrating legacy software systems to the cloud — an empirical study",
                    "url": "https://consensus.app/papers/details/w:a582f424-4960-4ef5-a39a-83d6c7eac031/?utm_source=claude_desktop",
                    "authors": "Mahdi Fahmideh",
                    "year": 2017
                },
                {
                    "n": 73,
                    "title": "The Banking Industry Underestimates Costs of Cloud Migrations",
                    "url": "https://consensus.app/papers/details/w:bb45d9d8-eaa4-41d0-a265-d4f8d28137e1/?utm_source=claude_desktop",
                    "authors": "Fadime Kaya et al.",
                    "year": 2020
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-144",
            "claim": "A move of a legacy system to the public cloud reliably lowers its running cost.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 176,
                    "title": "Reducing Friction in Cloud Migration of Services",
                    "url": "https://consensus.app/papers/details/w:dc90e524-03f5-45cf-9c3b-390eaae7993b/?utm_source=claude_desktop",
                    "authors": "Anders Sundelin et al.",
                    "year": 2025
                },
                {
                    "n": 73,
                    "title": "The Banking Industry Underestimates Costs of Cloud Migrations",
                    "url": "https://consensus.app/papers/details/w:bb45d9d8-eaa4-41d0-a265-d4f8d28137e1/?utm_source=claude_desktop",
                    "authors": "Fadime Kaya et al.",
                    "year": 2020
                },
                {
                    "n": 177,
                    "title": "Cloud Migration: A Case Study of Migrating an Enterprise IT System to IaaS",
                    "url": "https://consensus.app/papers/details/w:f91d04cb-c2f0-4838-806f-26f78dfb4888/?utm_source=claude_desktop",
                    "authors": "Ali Khajeh‐Hosseini et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "How do client extra costs compare with simpler work?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-165",
            "claim": "The client's extra costs for requirements, knowledge transfer, control and coordination are much higher when the outsourced work needs knowledge of the client's own processes and systems, and these costs come from knowledge gaps rather than vendor opportunism.",
            "grade": "moderate",
            "boundary": "Six software projects offshored to Indian vendors by one large German financial services firm. Vendor experience with related client projects reduced the costs but did not offset them.",
            "role": "key",
            "sources": [
                {
                    "n": 213,
                    "title": "Explaining Variations in Client Extra Costs between Software Projects Offshored to India1",
                    "url": "https://consensus.app/papers/details/w:24dafc41-05b6-44cf-bb6a-f4a66440ea5e/?utm_source=claude_desktop",
                    "authors": "Jens Dibbern et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "How do clients recover from about half such breaks?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-78",
            "claim": "Clients recover from about half of the breaking changes that hit them without a code change, most often by moving to another version of the provider",
            "grade": "moderate",
            "boundary": "npm packages whose builds broke after a non-major dependency update. About 12 percent of dependent packages were affected",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "I Depended on You and You Broke Me: An Empirical Study of Manifesting Breaking Changes in Client Packages",
                    "url": "https://consensus.app/papers/details/w:c55c2407-c46d-4c5c-9469-32eb5f043b2a/?utm_source=claude_desktop",
                    "authors": "Daniel Venturini et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How do COBOL defect categories compare with modern languages?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-121",
            "claim": "Developers report that the main defect categories in COBOL systems differ from those in modern-language projects, but COBOL and modern developers use similar strategies to locate a defect.",
            "grade": "moderate",
            "boundary": "Survey of 30 COBOL and 74 modern-language developers. Preliminary results.",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Contemporary COBOL: Developers' Perspectives on Defects and Defect Location",
                    "url": "https://consensus.app/papers/details/w:b503252c-5d21-4b23-b365-ff9ba0adb3ef/?utm_source=claude_desktop",
                    "authors": "Agnieszka Ciborowska et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How do COBOL developers locate defects compared with others?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-121",
            "claim": "Developers report that the main defect categories in COBOL systems differ from those in modern-language projects, but COBOL and modern developers use similar strategies to locate a defect.",
            "grade": "moderate",
            "boundary": "Survey of 30 COBOL and 74 modern-language developers. Preliminary results.",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Contemporary COBOL: Developers' Perspectives on Defects and Defect Location",
                    "url": "https://consensus.app/papers/details/w:b503252c-5d21-4b23-b365-ff9ba0adb3ef/?utm_source=claude_desktop",
                    "authors": "Agnieszka Ciborowska et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How do decision makers judge hidden outsourcing costs?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-166",
            "claim": "Decision makers systematically underestimate the hidden implementation costs of outsourcing, and the error grows with task complexity and shrinks with experience.",
            "grade": "strong",
            "boundary": "Offshoring Research Network survey data, a survey of 50 outsourcing efforts, and one offshore pilot with a 181 percent cost deviation.",
            "role": "key",
            "sources": [
                {
                    "n": 214,
                    "title": "Uncovering the hidden costs of offshoring: The interplay of complexity, organizational design, and experience",
                    "url": "https://consensus.app/papers/details/w:9bc123b4-6b13-4d7a-8c61-7aa6b9eca8a2/?utm_source=claude_desktop",
                    "authors": "Marcus Møller Larsen et al.",
                    "year": 2012
                },
                {
                    "n": 215,
                    "title": "The Hidden Costs of IT Outsourcing",
                    "url": "https://consensus.app/papers/details/w:728947eb-44a2-4227-9c72-645cd845a875/?utm_source=claude_desktop",
                    "authors": "Jérôme Barthélemy",
                    "year": 2001
                },
                {
                    "n": 216,
                    "title": "Offshore Outsourcing Costs: Known or Still Hidden?",
                    "url": "https://consensus.app/papers/details/w:3de3a4e0-49b3-4913-adb8-c05d81a77866/?utm_source=claude_desktop",
                    "authors": "Darja Šmite et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How do developers rate unexplained behavior when learning APIs?": [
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
    "How do EDI partners usually settle the message format?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-102",
            "claim": "An EDI standard does not fix one message format: each trading relationship negotiates its own subset and local meaning of the standard message, and the dominant partner usually decides it.",
            "grade": "moderate",
            "boundary": "Qualitative case analyses and standards analyses of EDI and EDIFACT, 1994 to 2000",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Binary trading relations and the limits of EDI standards: the Procrustean bed of standards",
                    "url": "https://consensus.app/papers/details/w:11fccaa6-b034-4eaf-aca0-c1200be9afb9/?utm_source=claude_desktop",
                    "authors": "Damsgaard et al.",
                    "year": 2000
                },
                {
                    "n": 127,
                    "title": "The pragmatics of electronic data interchange: The use of EDI will unify business procedures",
                    "url": "https://consensus.app/papers/details/w:2e4f6ca8-a687-4711-9492-56e8876b266d/?utm_source=claude_desktop",
                    "authors": "Horluck",
                    "year": 1994
                },
                {
                    "n": 128,
                    "title": "Meta Messages in Electronic Data Interchange (EDI)",
                    "url": "https://consensus.app/papers/details/w:1f0c06ad-8639-40b0-a79e-f07ff74080cd/?utm_source=claude_desktop",
                    "authors": "Huemer et al.",
                    "year": 1999
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-114",
            "claim": "Once both firms adopt one EDI standard such as X12 or EDIFACT, they can exchange documents without partner-specific mapping or agreement.",
            "grade": "folklore",
            "boundary": "Searched for and contradicted",
            "role": "distractor",
            "sources": [
                {
                    "n": 126,
                    "title": "Binary trading relations and the limits of EDI standards: the Procrustean bed of standards",
                    "url": "https://consensus.app/papers/details/w:11fccaa6-b034-4eaf-aca0-c1200be9afb9/?utm_source=claude_desktop",
                    "authors": "Damsgaard et al.",
                    "year": 2000
                },
                {
                    "n": 127,
                    "title": "The pragmatics of electronic data interchange: The use of EDI will unify business procedures",
                    "url": "https://consensus.app/papers/details/w:2e4f6ca8-a687-4711-9492-56e8876b266d/?utm_source=claude_desktop",
                    "authors": "Horluck",
                    "year": 1994
                }
            ]
        }
    ],
    "How do experts describe legacy cloud migration?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-38",
            "claim": "Moving a legacy system to the cloud is a difficult, high-cost process with technical and non-technical challenges",
            "grade": "moderate",
            "boundary": "Literature synthesis validated with 104 domain experts [24]. A separate study of ten international banks found that cloud migration budgets were exceeded.",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Challenges in migrating legacy software systems to the cloud — an empirical study",
                    "url": "https://consensus.app/papers/details/w:a582f424-4960-4ef5-a39a-83d6c7eac031/?utm_source=claude_desktop",
                    "authors": "Mahdi Fahmideh",
                    "year": 2017
                },
                {
                    "n": 73,
                    "title": "The Banking Industry Underestimates Costs of Cloud Migrations",
                    "url": "https://consensus.app/papers/details/w:bb45d9d8-eaa4-41d0-a265-d4f8d28137e1/?utm_source=claude_desktop",
                    "authors": "Fadime Kaya et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How do formal contracts and relational governance relate?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-161",
            "claim": "Formal contracts and relational governance complement each other: contractual governance goes with more trust and stronger relational norms, and together they improve relationship performance.",
            "grade": "strong",
            "boundary": "Meta-analysis of 33,051 interorganizational relationships in 149 studies, information service exchanges, and IT outsourcing in South Korea. Institutional setting, relationship type and length moderate the link.",
            "role": "key",
            "sources": [
                {
                    "n": 204,
                    "title": "Revisiting the interplay between contractual and relational governance: A qualitative and meta‐analytic investigation",
                    "url": "https://consensus.app/papers/details/w:4eb6b7aa-f59a-4625-8830-9cb80a6ad08f/?utm_source=claude_desktop",
                    "authors": "Zhi Jie Cao et al.",
                    "year": 2014
                },
                {
                    "n": 205,
                    "title": "Do formal contracts and relational governance function as substitutes or complements?",
                    "url": "https://consensus.app/papers/details/w:6c7ca670-6e72-45ab-ac73-c496930e03aa/?utm_source=claude_desktop",
                    "authors": "Laura Poppo et al.",
                    "year": 2002
                },
                {
                    "n": 206,
                    "title": "The Role of Service Level Agreements in Relational Management of Information Technology Outsourcing: An Empirical Study1",
                    "url": "https://consensus.app/papers/details/w:0b908826-782a-411b-b5f4-b828297ea285/?utm_source=claude_desktop",
                    "authors": "Jahyun Goo et al.",
                    "year": 2009
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-174",
            "claim": "Detailed formal contracts undermine trust between partners and invite the opportunism that they try to prevent.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 205,
                    "title": "Do formal contracts and relational governance function as substitutes or complements?",
                    "url": "https://consensus.app/papers/details/w:6c7ca670-6e72-45ab-ac73-c496930e03aa/?utm_source=claude_desktop",
                    "authors": "Laura Poppo et al.",
                    "year": 2002
                },
                {
                    "n": 204,
                    "title": "Revisiting the interplay between contractual and relational governance: A qualitative and meta‐analytic investigation",
                    "url": "https://consensus.app/papers/details/w:4eb6b7aa-f59a-4625-8830-9cb80a6ad08f/?utm_source=claude_desktop",
                    "authors": "Zhi Jie Cao et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "How do practitioners characterize sprawling legacy landscapes?": [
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
    "How do practitioners rate their legacy systems?": [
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
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-31",
            "claim": "The organization that runs a legacy system regards it as a low-value burden that waits for replacement",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [20]",
            "role": "distractor",
            "sources": []
        }
    ],
    "How do relationship age and quality affect integration payoff?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-148",
            "claim": "The quality of the relationship between partners and the age of the relationship strengthen the link between supply chain integration and financial performance.",
            "grade": "moderate",
            "boundary": "One meta-analysis of 170 studies. Collectivist national culture also strengthened some links.",
            "role": "key",
            "sources": [
                {
                    "n": 185,
                    "title": "Supply chain integration and firm financial performance: A meta-analysis of positional advantage mediation and moderating factors",
                    "url": "https://consensus.app/papers/details/w:28192408-4cc0-473a-9c89-ee450647e960/?utm_source=claude_desktop",
                    "authors": "Woojung Chang et al.",
                    "year": 2015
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
    "How does industrial SOA practice use legacy code?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-124",
            "claim": "Industrial SOA migration practice converges on one approach that engineers forward from requirements and uses legacy code as a reference, while academic approaches mainly reverse engineer and transform the code.",
            "grade": "moderate",
            "boundary": "Interviews in seven SOA solution provider companies, 2011.",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "A Survey of SOA Migration in Industry",
                    "url": "https://consensus.app/papers/details/w:0732765b-5893-4397-8afe-86c51b627743/?utm_source=claude_desktop",
                    "authors": "Maryam Razavian et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "How does supply chain integration relate to firm performance?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-147",
            "claim": "Supply chain integration with customers and suppliers correlates positively and significantly with firm performance.",
            "grade": "strong",
            "boundary": "Meta-analyses of survey studies of manufacturing supply chains: 80 samples with 17,467 observations, and 170 prior studies. Correlational, not causal.",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "A Meta‐Analysis of Supply Chain Integration and Firm Performance",
                    "url": "https://consensus.app/papers/details/w:8a9b124d-df84-4ea3-a39e-b57df7ba0d46/?utm_source=claude_desktop",
                    "authors": "Rudolf Leuschner et al.",
                    "year": 2013
                },
                {
                    "n": 184,
                    "title": "Assessment of supply chain integration and performance relationships: A meta-analytic investigation of the literature",
                    "url": "https://consensus.app/papers/details/w:9143e30d-1718-4283-b6d0-8a471f909430/?utm_source=claude_desktop",
                    "authors": "Çiğdem Ataseven et al.",
                    "year": 2017
                },
                {
                    "n": 185,
                    "title": "Supply chain integration and firm financial performance: A meta-analysis of positional advantage mediation and moderating factors",
                    "url": "https://consensus.app/papers/details/w:28192408-4cc0-473a-9c89-ee450647e960/?utm_source=claude_desktop",
                    "authors": "Woojung Chang et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-173",
            "claim": "More supply chain integration always gives higher firm performance.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 228,
                    "title": "The Relationship Between Strategic Supply Chain Integration and Performance: A Meta‐Analytic Evaluation and Implications for Supply Chain Management Research",
                    "url": "https://consensus.app/papers/details/w:8add085f-2712-4f10-a5d4-dc88109d5753/?utm_source=claude_desktop",
                    "authors": "Alan W. Mackelprang et al.",
                    "year": 2014
                },
                {
                    "n": 229,
                    "title": "Re-evaluating supply chain integration and firm performance: linking operations strategy to supply chain strategy",
                    "url": "https://consensus.app/papers/details/w:357a6e6d-e063-49b2-b9b8-58f1cdbefc2a/?utm_source=claude_desktop",
                    "authors": "Frank Wiengarten et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How does task complexity affect hidden cost underestimation?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-166",
            "claim": "Decision makers systematically underestimate the hidden implementation costs of outsourcing, and the error grows with task complexity and shrinks with experience.",
            "grade": "strong",
            "boundary": "Offshoring Research Network survey data, a survey of 50 outsourcing efforts, and one offshore pilot with a 181 percent cost deviation.",
            "role": "key",
            "sources": [
                {
                    "n": 214,
                    "title": "Uncovering the hidden costs of offshoring: The interplay of complexity, organizational design, and experience",
                    "url": "https://consensus.app/papers/details/w:9bc123b4-6b13-4d7a-8c61-7aa6b9eca8a2/?utm_source=claude_desktop",
                    "authors": "Marcus Møller Larsen et al.",
                    "year": 2012
                },
                {
                    "n": 215,
                    "title": "The Hidden Costs of IT Outsourcing",
                    "url": "https://consensus.app/papers/details/w:728947eb-44a2-4227-9c72-645cd845a875/?utm_source=claude_desktop",
                    "authors": "Jérôme Barthélemy",
                    "year": 2001
                },
                {
                    "n": 216,
                    "title": "Offshore Outsourcing Costs: Known or Still Hidden?",
                    "url": "https://consensus.app/papers/details/w:3de3a4e0-49b3-4913-adb8-c05d81a77866/?utm_source=claude_desktop",
                    "authors": "Darja Šmite et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How does that goal change IT distance harm?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-152",
            "claim": "A larger difference between the enterprise IT systems of an acquirer and its target predicts worse post-acquisition performance for the acquirer, and more so when the deal seeks operational synergies.",
            "grade": "moderate",
            "boundary": "US acquisitions over seven years. IT distance was measured from each firm's IT systems portfolio.",
            "role": "key",
            "sources": [
                {
                    "n": 189,
                    "title": "Does IT Matter to Acquisitions? The Impacts of IT Distance on Post-Acquisition Performance",
                    "url": "https://consensus.app/papers/details/w:085f61b3-e8f2-4689-b563-2b4404581ca0/?utm_source=claude_desktop",
                    "authors": "Kyung-Hee Lee et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How does the supplier secure its share of benefits?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-159",
            "claim": "A supplier gets its share of the benefits of an integration with a powerful buyer through the buyer's dependence on it, not through a close social relationship.",
            "grade": "moderate",
            "boundary": "A survey of suppliers that use relation-specific IT with powerful buyers, and in-depth buyer and supplier cases in personal care and cosmetics in Brazil.",
            "role": "key",
            "sources": [
                {
                    "n": 201,
                    "title": "Leveraging IT resources, embeddedness, and dependence: A supplier's perspective on appropriating benefits with powerful buyers",
                    "url": "https://consensus.app/papers/details/w:8473269d-5d3d-4da3-b1de-6d7e35738c53/?utm_source=claude_desktop",
                    "authors": "Michael T. Lee et al.",
                    "year": 2015
                },
                {
                    "n": 202,
                    "title": "Power, Governance, and Value in Collaboration: Differences between Buyer and Supplier Perspectives",
                    "url": "https://consensus.app/papers/details/w:10538d51-679e-479c-abba-89e00eaf6e75/?utm_source=claude_desktop",
                    "authors": "Renata Peregrino de Brito et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How does the timing effect of those settings change?": [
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
    "How far does that skill-loss forecast generalize?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-122",
            "claim": "The loss of rare skills that support a legacy system can be forecast, and that loss raises the future cost to support the system enough to feed a business case for replacement.",
            "grade": "moderate",
            "boundary": "One forecasting model and one legacy control system in chemical manufacturing.",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "The Forecasting and Impact of the Loss of Critical Human Skills Necessary for Supporting Legacy Systems",
                    "url": "https://consensus.app/papers/details/w:2f007a58-0436-40f1-955d-37e93698c1a8/?utm_source=claude_desktop",
                    "authors": "Peter A. Sandborn et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "How far does the 25x finding extend?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-179",
            "claim": "Indirect dependencies, where a provider itself depends on another provider, amplify the reach of popular CDN and DNS providers by up to 25 times.",
            "grade": "moderate",
            "boundary": "Alexa top 100,000 websites, DNS, CDN and certificate revocation services only.",
            "role": "key",
            "sources": [
                {
                    "n": 233,
                    "title": "Analyzing Third Party Service Dependencies in Modern Web Services: Have We Learned from the Mirai-Dyn Incident?",
                    "url": "https://consensus.app/papers/details/w:47ea802c-0a04-4396-8c1c-dc0f8a32027e/?utm_source=claude_desktop",
                    "authors": "Aqsa Kashaf et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How hard was hiring Java developers for translated code?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-118",
            "claim": "After an automated COBOL-to-Java translation, new feature work still needed knowledge of COBOL idioms and mainframe concepts, and the team found it hard to recruit Java developers for the translated code.",
            "grade": "moderate",
            "boundary": "One newspaper company, eight months after go-live.",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "COBOL to Java and Newspapers Still Get Delivered",
                    "url": "https://consensus.app/papers/details/w:a4f8c67f-5953-4c11-b38c-05aadba45d7d/?utm_source=claude_desktop",
                    "authors": "Alessandro De Marco et al.",
                    "year": 2018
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
    "How is integration value usually established, per field research?": [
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
    "How large can extreme turnover knowledge loss be?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-139",
            "claim": "Developer turnover leaves abandoned files that often stay in a system for long periods, and extreme knowledge loss from turnover can exceed three times the average loss.",
            "grade": "moderate",
            "boundary": "Eight open source projects plus a replication of an earlier Chromium and Avaya study.",
            "role": "key",
            "sources": [
                {
                    "n": 170,
                    "title": "Revisiting Turnover-Induced Knowledge Loss in Software Projects",
                    "url": "https://consensus.app/papers/details/w:92942d7e-69ca-4177-837d-c755fa96a388/?utm_source=claude_desktop",
                    "authors": "Mathieu Nassif et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How large did the bias in results grow?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-94",
            "claim": "Linkage error biases the results computed on linked data, and the bias is largest when the error rate differs between the sources: in simulation the bias reached 112 percent when linkage error varied by hospital.",
            "grade": "moderate",
            "boundary": "Hospital admission and laboratory infection data from two hospitals, re-linked without unique identifiers, plus simulated data",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Evaluating bias due to data linkage error in electronic healthcare records",
                    "url": "https://consensus.app/papers/details/w:9fa9fbef-fe0b-4ffa-b87f-9c1455b7faa8/?utm_source=claude_desktop",
                    "authors": "Harron et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "How large was the reported cost deviation?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-166",
            "claim": "Decision makers systematically underestimate the hidden implementation costs of outsourcing, and the error grows with task complexity and shrinks with experience.",
            "grade": "strong",
            "boundary": "Offshoring Research Network survey data, a survey of 50 outsourcing efforts, and one offshore pilot with a 181 percent cost deviation.",
            "role": "key",
            "sources": [
                {
                    "n": 214,
                    "title": "Uncovering the hidden costs of offshoring: The interplay of complexity, organizational design, and experience",
                    "url": "https://consensus.app/papers/details/w:9bc123b4-6b13-4d7a-8c61-7aa6b9eca8a2/?utm_source=claude_desktop",
                    "authors": "Marcus Møller Larsen et al.",
                    "year": 2012
                },
                {
                    "n": 215,
                    "title": "The Hidden Costs of IT Outsourcing",
                    "url": "https://consensus.app/papers/details/w:728947eb-44a2-4227-9c72-645cd845a875/?utm_source=claude_desktop",
                    "authors": "Jérôme Barthélemy",
                    "year": 2001
                },
                {
                    "n": 216,
                    "title": "Offshore Outsourcing Costs: Known or Still Hidden?",
                    "url": "https://consensus.app/papers/details/w:3de3a4e0-49b3-4913-adb8-c05d81a77866/?utm_source=claude_desktop",
                    "authors": "Darja Šmite et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How long do abandoned files tend to stay?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-139",
            "claim": "Developer turnover leaves abandoned files that often stay in a system for long periods, and extreme knowledge loss from turnover can exceed three times the average loss.",
            "grade": "moderate",
            "boundary": "Eight open source projects plus a replication of an earlier Chromium and Avaya study.",
            "role": "key",
            "sources": [
                {
                    "n": 170,
                    "title": "Revisiting Turnover-Induced Knowledge Loss in Software Projects",
                    "url": "https://consensus.app/papers/details/w:92942d7e-69ca-4177-837d-c755fa96a388/?utm_source=claude_desktop",
                    "authors": "Mathieu Nassif et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How many bugs did testing 13 industrial APIs find?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-190",
            "claim": "Commercial web APIs that millions of applications use carry faults that automated black-box testing finds: 15 days of testing 13 industrial APIs gave 254 bugs, with confirmed faults in the APIs of Amadeus, Foursquare, Yelp and YouTube.",
            "grade": "moderate",
            "boundary": "13 industrial APIs tested online for 15 days, and the Spotify and YouTube APIs tested with metamorphic relations.",
            "role": "key",
            "sources": [
                {
                    "n": 248,
                    "title": "Online testing of RESTful APIs: promises and challenges",
                    "url": "https://consensus.app/papers/details/w:59592946-2096-428a-b2f9-719139137e49/?utm_source=claude_desktop",
                    "authors": "Alberto Martin-Lopez et al.",
                    "year": 2022
                },
                {
                    "n": 249,
                    "title": "Metamorphic Testing of RESTful Web APIs",
                    "url": "https://consensus.app/papers/details/w:a3e9cfe8-63c2-4a22-a9aa-f0bad5088499/?utm_source=claude_desktop",
                    "authors": "Sergio Segura et al.",
                    "year": 2017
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
    "How many error or variation observations did reviewers log?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-91",
            "claim": "Documents produced by EHR systems certified for a document exchange standard still carried errors and permitted variation that limit semantic interoperability: 91 C-CDA samples from 21 technologies gave 615 observations of errors and data expression variation.",
            "grade": "moderate",
            "boundary": "US certified EHR vendors, Meaningful Use Stage 2 C-CDA documents, one collaborative study in 2014",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Are Meaningful Use Stage 2 certified EHRs ready for interoperability? Findings from the SMART C-CDA Collaborative",
                    "url": "https://consensus.app/papers/details/w:7dbf647a-80db-401b-b189-6ea3b5be00bd/?utm_source=claude_desktop",
                    "authors": "D'Amore et al.",
                    "year": 2014
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-111",
            "claim": "A product certified to an exchange standard, or one that passes the certification test suite, will interoperate with partners in production.",
            "grade": "folklore",
            "boundary": "Searched for and contradicted",
            "role": "distractor",
            "sources": [
                {
                    "n": 111,
                    "title": "Are Meaningful Use Stage 2 certified EHRs ready for interoperability? Findings from the SMART C-CDA Collaborative",
                    "url": "https://consensus.app/papers/details/w:7dbf647a-80db-401b-b189-6ea3b5be00bd/?utm_source=claude_desktop",
                    "authors": "D'Amore et al.",
                    "year": 2014
                },
                {
                    "n": 123,
                    "title": "Meaningfully meeting the interoperability mandate: a review of the Assistant Secretary for Technology Policy Real World Testing practices",
                    "url": "https://consensus.app/papers/details/w:ebcdbc3b-df5f-4a22-958a-4346e8b31cc0/?utm_source=claude_desktop",
                    "authors": "Handley et al.",
                    "year": 2025
                },
                {
                    "n": 136,
                    "title": "Real world performance of the 21st Century Cures Act population-level application programming interface",
                    "url": "https://consensus.app/papers/details/w:78b6e95c-0897-4aaf-89a1-c86f20170c69/?utm_source=claude_desktop",
                    "authors": "Jones et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many fully met the native-app best practice?": [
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
    "How many lines did a typical library migration change?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-77",
            "claim": "The effort of a client migration is small in the typical case but has a long tail: a typical Python library migration changed about 8 lines, while some needed far larger changes",
            "grade": "moderate",
            "boundary": "335 Python library migrations in 311 repositories. LLM model retirements show the same shape: a median of 6 added lines for prompt-only apps and nearly 700 for fine-tuned ones (preprint)",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Characterizing Python Library Migrations",
                    "url": "https://consensus.app/papers/details/w:12914fa7-17a6-4f3a-be92-b29f5e07280b/?utm_source=claude_desktop",
                    "authors": "Mohayeminul Islam et al.",
                    "year": 2024
                },
                {
                    "n": 79,
                    "title": "When the Model Retires: An Empirical Study of LLM Migration in Open-Source Applications",
                    "url": "https://consensus.app/papers/details/w:bde228ae-903c-44a3-ba79-22e164b74ac2/?utm_source=claude_desktop",
                    "authors": "Hyungjin Lukas Kim",
                    "year": 2026
                }
            ]
        }
    ],
    "How many migrated data errors appeared the following year?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-128",
            "claim": "Validation of migrated records with a statistically sized random sample for each data type found no errors in the migrated data during 12 months after go-live.",
            "grade": "moderate",
            "boundary": "One hospital electronic health record conversion.",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "A rational approach to legacy data validation when transitioning between electronic health record systems",
                    "url": "https://consensus.app/papers/details/w:a5b5ef14-c520-4488-8ca7-8c6bef63fff0/?utm_source=claude_desktop",
                    "authors": "Natalie M. Pageler et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How many of 15 major AWS outages were like this?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-181",
            "claim": "Metastable failures, where a sustaining effect such as retry load keeps a system down after its trigger ends, occurred in 11 organizations and caused at least 4 of 15 major AWS outages in a decade.",
            "grade": "moderate",
            "boundary": "Public incident reports from hyperscalers to small companies, 22 metastable failures studied in depth.",
            "role": "key",
            "sources": [
                {
                    "n": 237,
                    "title": "This paper is included in the Proceedings of the 16th USENIX Symposium on Operating Systems Design and Implementation. Metastable Failures in the Wild",
                    "url": "https://consensus.app/papers/details/w:7a037008-1d23-4e82-838e-a1ae19f42723/?utm_source=claude_desktop",
                    "authors": "N/A"
                },
                {
                    "n": 49,
                    "title": "Metastable failures in distributed systems",
                    "url": "https://consensus.app/papers/details/w:6a892ab9-d31d-4991-b27f-1090233ca65c/?utm_source=claude_desktop",
                    "authors": "Nathan Grasso Bronson",
                    "year": 2021
                }
            ]
        }
    ],
    "How many of the ten largest vendors gave interoperability context?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-99",
            "claim": "Certified health IT developers did not show how their products interoperate in production: none of the 10 largest inpatient and ambulatory developers presented their required Real World Testing results with the context needed to understand interoperability.",
            "grade": "moderate",
            "boundary": "Qualitative analysis of US transitions-of-care Real World Testing reports from the 5 largest inpatient and 5 largest ambulatory developers",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Meaningfully meeting the interoperability mandate: a review of the Assistant Secretary for Technology Policy Real World Testing practices",
                    "url": "https://consensus.app/papers/details/w:ebcdbc3b-df5f-4a22-958a-4346e8b31cc0/?utm_source=claude_desktop",
                    "authors": "Handley et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-111",
            "claim": "A product certified to an exchange standard, or one that passes the certification test suite, will interoperate with partners in production.",
            "grade": "folklore",
            "boundary": "Searched for and contradicted",
            "role": "distractor",
            "sources": [
                {
                    "n": 111,
                    "title": "Are Meaningful Use Stage 2 certified EHRs ready for interoperability? Findings from the SMART C-CDA Collaborative",
                    "url": "https://consensus.app/papers/details/w:7dbf647a-80db-401b-b189-6ea3b5be00bd/?utm_source=claude_desktop",
                    "authors": "D'Amore et al.",
                    "year": 2014
                },
                {
                    "n": 123,
                    "title": "Meaningfully meeting the interoperability mandate: a review of the Assistant Secretary for Technology Policy Real World Testing practices",
                    "url": "https://consensus.app/papers/details/w:ebcdbc3b-df5f-4a22-958a-4346e8b31cc0/?utm_source=claude_desktop",
                    "authors": "Handley et al.",
                    "year": 2025
                },
                {
                    "n": 136,
                    "title": "Real world performance of the 21st Century Cures Act population-level application programming interface",
                    "url": "https://consensus.app/papers/details/w:78b6e95c-0897-4aaf-89a1-c86f20170c69/?utm_source=claude_desktop",
                    "authors": "Jones et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many parameters were missing from those specs?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-73",
            "claim": "Developer-written OpenAPI specifications omit much of the behavior their APIs implement: across 15 open-source APIs they missed 228 endpoint methods, 2,795 parameters and 502 responses",
            "grade": "moderate",
            "boundary": "Open-source REST APIs. A second tool study found 6 to 27 documentation-implementation discrepancies in each of four open-source APIs",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Generating REST API Specifications through Static Analysis",
                    "url": "https://consensus.app/papers/details/w:b38c3c62-e540-45c3-ac62-2e9f78f5b06a/?utm_source=claude_desktop",
                    "authors": "Ruikai Huang et al.",
                    "year": 2024
                },
                {
                    "n": 81,
                    "title": "REFINE: REst From code and INferred Enhancement",
                    "url": "https://consensus.app/papers/details/w:1773ba2d-e295-4a47-90d1-d12e3ec7aff7/?utm_source=claude_desktop",
                    "authors": "André Mesquita Rincon et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many required fields will FHIR likely miss?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-109",
            "claim": "A data exchange standard covered most but not all of the fields that receivers needed: on average about 80 percent of required registry data elements mapped to FHIR (71, 77 and 92 percent for three registries).",
            "grade": "moderate",
            "boundary": "Systematic mapping of FHIR to the Trauma, Stroke and NSQIP registry data elements, one study",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Measuring the Coverage of the HL7® FHIR® Standard in Supporting Data Acquisition for 3 Public Health Registries",
                    "url": "https://consensus.app/papers/details/w:956eab00-2cdb-4205-87e8-6ab9274c47c4/?utm_source=claude_desktop",
                    "authors": "Bikkanuri et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many services does one cloud outage often hit?": [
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
    "How many topics would cover half the forum questions?": [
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
    "How many visit dates appeared in both sources?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-108",
            "claim": "The same patients' records delivered through two standards differed widely: for 29,512 participants with both FHIR and OMOP data, only 15.9 percent of visit dates appeared in both, and 1.5 percent had encounters in FHIR against 97 percent in OMOP.",
            "grade": "moderate",
            "boundary": "All of Us Research Program, EHR data in OMOP from enrolled sites and FHIR from patient-mediated pulls",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "A comparison of Fast Healthcare Interoperability Resources and Observational Medical Mutcomes Partnership electronic health record data within the All of Us Research Program",
                    "url": "https://consensus.app/papers/details/w:0296f618-a5e0-4231-9a21-8eb07771aef9/?utm_source=claude_desktop",
                    "authors": "Patterson et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much did refactoring effort fall with those tools?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-138",
            "claim": "Exposing mainframe functions as APIs takes significant effort from experienced mainframe developers, and static analysis tools cut the API signature work from weeks to minutes and the refactoring effort by 15 to 50 percent.",
            "grade": "moderate",
            "boundary": "IBM-authored studies on GENAPP and industrial mainframe applications, with a qualitative survey of nine developers.",
            "role": "key",
            "sources": [
                {
                    "n": 168,
                    "title": "Enabling Communication via APIs for Mainframe Applications",
                    "url": "https://consensus.app/papers/details/w:643d2401-57d2-417e-96d4-b9eca4fe9cd7/?utm_source=claude_desktop",
                    "authors": "Vini Kanvar et al.",
                    "year": 2024
                },
                {
                    "n": 169,
                    "title": "Pattern-Guided Static Analysis for APIfication of COBOL Monoliths",
                    "url": "https://consensus.app/papers/details/w:39fbb2d5-be5e-4072-8fcd-44a917589fc1/?utm_source=claude_desktop",
                    "authors": "Vini Kanvar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much does client capability matter versus vendor capability?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-163",
            "claim": "Client-side IT capability matters as much as vendor capability for IT outsourcing success, and firms that keep internal IT staff gain more from outsourcing.",
            "grade": "moderate",
            "boundary": "A meta-analysis of 62 IT outsourcing studies, and a panel of about 300 US firms from 1999 to 2003.",
            "role": "key",
            "sources": [
                {
                    "n": 207,
                    "title": "THE CONTRIBUTION OF GOVERNANCE AND CAPABILITIES TO IT OUTSOURCING SUCCESS: A META-ANALYTIC STUDY",
                    "url": "https://consensus.app/papers/details/w:753ea7c3-150c-4fb8-bca9-a2366cfb81a8/?utm_source=claude_desktop",
                    "authors": "Jason Cohen et al.",
                    "year": 2022
                },
                {
                    "n": 210,
                    "title": "Information Technology Outsourcing and Non-It Operating Costs: An Empirical Investigation1",
                    "url": "https://consensus.app/papers/details/w:bb5656cf-6200-4510-b9fb-1527388dbada/?utm_source=claude_desktop",
                    "authors": "Kunsoo Han et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "How much does that dependence differ between countries?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-180",
            "claim": "Across vantage points in 50 countries, three third-party providers serve on average about 92 percent of popular websites, and critical dependence on a single provider ranges from 5 to 60 percent by country.",
            "grade": "moderate",
            "boundary": "Regional top 500 websites in 50 countries, DNS, CDN and certificate authority only.",
            "role": "key",
            "sources": [
                {
                    "n": 235,
                    "title": "Each at its Own Pace: Third-Party Dependency and Centralization Around the World",
                    "url": "https://consensus.app/papers/details/w:d48096d9-855c-49bd-a8c8-e470c0f6f4d0/?utm_source=claude_desktop",
                    "authors": "Rashna Kumar et al.",
                    "year": 2023
                },
                {
                    "n": 236,
                    "title": "A First Look at Third-Party Service Dependencies of Web Services in Africa",
                    "url": "https://consensus.app/papers/details/w:93f751a4-9509-44e0-b329-dc699d4ec027/?utm_source=claude_desktop",
                    "authors": "Aqsa Kashaf et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How much registry data did FHIR cover on average?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-109",
            "claim": "A data exchange standard covered most but not all of the fields that receivers needed: on average about 80 percent of required registry data elements mapped to FHIR (71, 77 and 92 percent for three registries).",
            "grade": "moderate",
            "boundary": "Systematic mapping of FHIR to the Trauma, Stroke and NSQIP registry data elements, one study",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Measuring the Coverage of the HL7® FHIR® Standard in Supporting Data Acquisition for 3 Public Health Registries",
                    "url": "https://consensus.app/papers/details/w:956eab00-2cdb-4205-87e8-6ab9274c47c4/?utm_source=claude_desktop",
                    "authors": "Bikkanuri et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often are obsolete answers there ever updated?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-84",
            "claim": "Obsolete answers on Stack Overflow are rarely corrected: only 20.5 percent of observed obsolete answers were ever updated, and 58.4 percent were probably obsolete when first posted",
            "grade": "moderate",
            "boundary": "Stack Overflow answers. A survey of 201 high-reputation answerers found that 20 percent of those told about outdated code rarely or never fix it, and outdated snippets persist in 2,109 GitHub projects",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "An Empirical Study of Obsolete Answers on Stack Overflow",
                    "url": "https://consensus.app/papers/details/w:b83f1300-cb5f-42d0-ada6-0d71107405fa/?utm_source=claude_desktop",
                    "authors": "Haoxiang Zhang et al.",
                    "year": 2019
                },
                {
                    "n": 106,
                    "title": "Toxic Code Snippets on Stack Overflow",
                    "url": "https://consensus.app/papers/details/w:f7612f27-468d-47b8-9247-fdd178e80574/?utm_source=claude_desktop",
                    "authors": "Chaiyong Ragkhitwetsagul et al.",
                    "year": 2019
                },
                {
                    "n": 107,
                    "title": "Measuring the Effects of Stack Overflow Code Snippet Evolution on Open-Source Software Security",
                    "url": "https://consensus.app/papers/details/w:9a25e232-e1ea-4ab6-af13-13fc75d39b8f/?utm_source=claude_desktop",
                    "authors": "Alfusainey Jallow et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often did notes name module removals?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-79",
            "claim": "Release notes are more likely to leave information out than to state it wrongly, and breaking changes are the information they most often miss",
            "grade": "moderate",
            "boundary": "1,731 and 1,529 release note issues on GitHub. A preprint on 49 Python audio packages found that notes named an estimated 4.3 percent of module removals",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Demystifying software release note issues on GitHub",
                    "url": "https://consensus.app/papers/details/w:d65af17c-86a2-454c-bba9-c3763aee6685/?utm_source=claude_desktop",
                    "authors": "Jianyu Wu et al.",
                    "year": 2022
                },
                {
                    "n": 94,
                    "title": "A comprehensive analysis of challenges and strategies for software release notes on GitHub",
                    "url": "https://consensus.app/papers/details/w:c7a9b6f2-f1ab-4edf-aa40-4c318825dabe/?utm_source=claude_desktop",
                    "authors": "Jianyu Wu et al.",
                    "year": 2024
                },
                {
                    "n": 95,
                    "title": "How Python Audio Libraries Change Across Releases: Module Structure and Documentation",
                    "url": "https://consensus.app/papers/details/w:5970c1ae-b92b-4a82-a5b8-e805c367e20f/?utm_source=claude_desktop",
                    "authors": "Mateusz Modrzejewski et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did the proxy sign-ons fail?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-100",
            "claim": "In a production federation proxy, sign-on failures were rare (nearly 3,000 failures against 447,428 successful authentications over 30 months), and OpenID Connect failed at about double the rate of SAML.",
            "grade": "moderate",
            "boundary": "CILogon, a research federation proxy with 250+ identity providers, 150+ applications and 8,000+ active users",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Investigating Root Causes of Authentication Failures Using a SAML and OIDC Observatory",
                    "url": "https://consensus.app/papers/details/w:86cd2aad-5ca4-4fc6-b14a-18a91ffaed71/?utm_source=claude_desktop",
                    "authors": "Basney et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How often do academic modernization methods suit industrial use?": [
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
    "How often do such APIs ship breaking minor releases?": [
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
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-03",
            "claim": "A dependency that follows semantic versioning will not break its client in a minor or patch upgrade",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [1], [5] and [6]. A systematic review names the failure of semantic versioning as a trust mechanism as an open challenge [7]",
            "role": "distractor",
            "sources": []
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
    "How often do web APIs name replacements for every deprecation?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-70",
            "claim": "Deprecation notices often name no replacement: only 45 percent of web APIs with deprecations suggest an alternative for every deprecated operation, and most announce deprecation in blogs or release notes rather than in the API response",
            "grade": "moderate",
            "boundary": "1,368 RESTful APIs in APIs.guru. Library projects do better but not fully: a median of 66.7 percent (Java) and 77.8 percent (C#) of deprecated elements carry a replacement message",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "A First Look at the Deprecation of RESTful APIs: An Empirical Study",
                    "url": "https://consensus.app/papers/details/w:e3cabd6d-61bd-47d0-a96a-9d566f2607e7/?utm_source=claude_desktop",
                    "authors": "Jerin Yasmin et al.",
                    "year": 2020
                },
                {
                    "n": 75,
                    "title": "On the use of replacement messages in API deprecation: An empirical study",
                    "url": "https://consensus.app/papers/details/w:f5dd11a3-280b-45ed-81ef-c936a66451c0/?utm_source=claude_desktop",
                    "authors": "Gleison Brito et al.",
                    "year": 2017
                },
                {
                    "n": 76,
                    "title": "API deprecation: a retrospective analysis and detection method for code examples on the web",
                    "url": "https://consensus.app/papers/details/w:f2daed06-2992-4f47-a8a9-338721c1585f/?utm_source=claude_desktop",
                    "authors": "Jing Zhou et al.",
                    "year": 2016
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
    "How old was the median site library version?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-75",
            "claim": "Clients lag far behind the latest releases of what they depend on: half of 806 Java projects updated a library more than 60 days after its release, and the median website used a JavaScript library version released about three years before the newest one",
            "grade": "strong",
            "boundary": "Open-source libraries in Maven, npm and 14 package managers, Android API clients, and 133,000 websites. Not measured for web APIs",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "An Empirical Study of Usages, Updates and Risks of Third-Party Libraries in Java Projects",
                    "url": "https://consensus.app/papers/details/w:8eac16c2-c962-4d68-9557-ca92265fd9c4/?utm_source=claude_desktop",
                    "authors": "Ying Wang et al.",
                    "year": 2020
                },
                {
                    "n": 84,
                    "title": "Thou Shalt Not Depend on Me: Analysing the Use of Outdated JavaScript Libraries on the Web",
                    "url": "https://consensus.app/papers/details/w:7c1873a5-4fd8-4f3f-99e7-3d2fdf249a83/?utm_source=claude_desktop",
                    "authors": "Tobias Lauinger et al.",
                    "year": 2017
                },
                {
                    "n": 85,
                    "title": "An Empirical Study of API Stability and Adoption in the Android Ecosystem",
                    "url": "https://consensus.app/papers/details/w:61f02845-7521-40d2-a72a-62dc6dcaa92b/?utm_source=claude_desktop",
                    "authors": "Tyler McDonnell et al.",
                    "year": 2013
                },
                {
                    "n": 86,
                    "title": "Technical Lag of Dependencies in Major Package Managers",
                    "url": "https://consensus.app/papers/details/w:9986cf77-8467-4bde-95df-997ca103fdeb/?utm_source=claude_desktop",
                    "authors": "Jacob Stringer et al.",
                    "year": 2020
                },
                {
                    "n": 87,
                    "title": "An Empirical Analysis of Technical Lag in npm Package Dependencies",
                    "url": "https://consensus.app/papers/details/w:d6dca29d-ac6e-462c-aa12-c1802f74669b/?utm_source=claude_desktop",
                    "authors": "Ahmed Zerouali et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How strong is published evidence on health record migration?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-130",
            "claim": "Peer-reviewed empirical evidence on data migration during a change of electronic health record system is very thin, and no two sites in the literature report the same migration approach.",
            "grade": "moderate",
            "boundary": "Literature review to 2019 plus two new case studies, in health care.",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Data Migration: A Thorny Issue in Electronic Health Record Transitions, Case Studies and Review of the Literature",
                    "url": "https://consensus.app/papers/details/w:c16c279d-bbc8-4012-8461-2b2743d319a8/?utm_source=claude_desktop",
                    "authors": "Richard Schreiber et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How sure are practitioners such tests find interoperability issues?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-46",
            "claim": "Practitioners who test heterogeneous systems use manual exploratory testing most often, and they are undecided whether their techniques detect interoperability issues",
            "grade": "moderate",
            "boundary": "27 survey responses",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Heterogeneous Systems Testing Techniques: An Exploratory Survey",
                    "url": "https://consensus.app/papers/details/w:69f1aa04-50e1-408d-b5f9-157762b141c6/?utm_source=claude_desktop",
                    "authors": "Ahmad Nauman Ghazi",
                    "year": 2015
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
    "How well do pressured adopters integrate exchanged data internally?": [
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
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-48",
            "claim": "A dominant customer can make an integration succeed by an order to its partners to adopt it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [52] and [53]",
            "role": "distractor",
            "sources": []
        }
    ],
    "In how many organizations were such failures found?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-181",
            "claim": "Metastable failures, where a sustaining effect such as retry load keeps a system down after its trigger ends, occurred in 11 organizations and caused at least 4 of 15 major AWS outages in a decade.",
            "grade": "moderate",
            "boundary": "Public incident reports from hyperscalers to small companies, 22 metastable failures studied in depth.",
            "role": "key",
            "sources": [
                {
                    "n": 237,
                    "title": "This paper is included in the Proceedings of the 16th USENIX Symposium on Operating Systems Design and Implementation. Metastable Failures in the Wild",
                    "url": "https://consensus.app/papers/details/w:7a037008-1d23-4e82-838e-a1ae19f42723/?utm_source=claude_desktop",
                    "authors": "N/A"
                },
                {
                    "n": 49,
                    "title": "Metastable failures in distributed systems",
                    "url": "https://consensus.app/papers/details/w:6a892ab9-d31d-4991-b27f-1090233ca65c/?utm_source=claude_desktop",
                    "authors": "Nathan Grasso Bronson",
                    "year": 2021
                }
            ]
        }
    ],
    "Roughly how many sign-on failures did it record?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-100",
            "claim": "In a production federation proxy, sign-on failures were rare (nearly 3,000 failures against 447,428 successful authentications over 30 months), and OpenID Connect failed at about double the rate of SAML.",
            "grade": "moderate",
            "boundary": "CILogon, a research federation proxy with 250+ identity providers, 150+ applications and 8,000+ active users",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Investigating Root Causes of Authentication Failures Using a SAML and OIDC Observatory",
                    "url": "https://consensus.app/papers/details/w:86cd2aad-5ca4-4fc6-b14a-18a91ffaed71/?utm_source=claude_desktop",
                    "authors": "Basney et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Through what do eBusiness tools improve operations?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-150",
            "claim": "eBusiness technologies give no direct operational performance benefit, and their benefit comes through the supplier and customer integration that they support.",
            "grade": "moderate",
            "boundary": "One manufacturing survey with responses tied to one product, one major customer and one important supplier.",
            "role": "key",
            "sources": [
                {
                    "n": 187,
                    "title": "Impact of eBusiness technologies on operational performance: The role of production information integration in the supply chain",
                    "url": "https://consensus.app/papers/details/w:2b1aaa97-7e49-495f-beca-25223d0df249/?utm_source=claude_desktop",
                    "authors": "Sarv Devaraj et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "Through what do such activities mainly raise performance?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-168",
            "claim": "Boundary-spanning activities by the people who connect partner organizations raise project performance, mainly through better collaboration.",
            "grade": "moderate",
            "boundary": "158 lead public managers in Dutch national infrastructure projects, and four global software project cases with 16 interviews.",
            "role": "key",
            "sources": [
                {
                    "n": 219,
                    "title": "The Impact of Boundary Spanning by Public Managers on Collaboration and Infrastructure Project Performance",
                    "url": "https://consensus.app/papers/details/w:13a2d344-deb3-46da-b9f7-81579229d2ee/?utm_source=claude_desktop",
                    "authors": "Shreya Anna Satheesh et al.",
                    "year": 2022
                },
                {
                    "n": 220,
                    "title": "On the Role of Boundary Spanners as Team Coordination Mechanisms in Organizationally Distributed Projects",
                    "url": "https://consensus.app/papers/details/w:e7f231e6-4b94-4881-9692-754083eea824/?utm_source=claude_desktop",
                    "authors": "Anh Nguyen‐Duc et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What adoption did most of those countries reach?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-59",
            "claim": "The adoption of federated digital identifiers for patient health records stayed below 30 percent in most countries, and the one country with 90 percent adoption used an opt-out model",
            "grade": "moderate",
            "boundary": "Rapid review of 93 references across 11 countries",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "The Implementation of Federated Digital Identifiers in Health Care: Rapid Review",
                    "url": "https://consensus.app/papers/details/w:aad37ce7-0df7-464c-bf0c-6c3f7433de6c/?utm_source=claude_desktop",
                    "authors": "Karishini Ramamoorthi",
                    "year": 2024
                }
            ]
        }
    ],
    "What barrier did most such hospitals still name?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-27",
            "claim": "Barriers to exchange remain after organizations join an exchange: 82 percent of South Carolina hospitals took part in 2020, and 65 percent named adapting to different vendor platforms as a barrier",
            "grade": "moderate",
            "boundary": "69 hospitals in one state, 2014 to 2020",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Successes and Barriers of Health Information Exchange Participation Across Hospitals in South Carolina From 2014 to 2020: Longitudinal Observational Study",
                    "url": "https://consensus.app/papers/details/w:ade48199-f5af-4328-8765-da1b4a141c56/?utm_source=claude_desktop",
                    "authors": "Zhong Li",
                    "year": 2023
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-25",
            "claim": "When two organizations adopt a common standard such as HL7 FHIR or a shared data model, their systems interoperate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [60], [62], [64] and [65]",
            "role": "distractor",
            "sources": []
        }
    ],
    "What barrier remained after most hospitals joined?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-27",
            "claim": "Barriers to exchange remain after organizations join an exchange: 82 percent of South Carolina hospitals took part in 2020, and 65 percent named adapting to different vendor platforms as a barrier",
            "grade": "moderate",
            "boundary": "69 hospitals in one state, 2014 to 2020",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Successes and Barriers of Health Information Exchange Participation Across Hospitals in South Carolina From 2014 to 2020: Longitudinal Observational Study",
                    "url": "https://consensus.app/papers/details/w:ade48199-f5af-4328-8765-da1b4a141c56/?utm_source=claude_desktop",
                    "authors": "Zhong Li",
                    "year": 2023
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
    "What boundary can some outage impacts cross?": [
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
    "What builds the trust that drives partner commitment?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-157",
            "claim": "Information sharing and investments specific to the relationship build trust between supply chain partners, and trust in turn drives commitment.",
            "grade": "moderate",
            "boundary": "Surveys of US supply chain practitioners, the Midwest sample with 171 returns, and separate buyer and supplier samples.",
            "role": "key",
            "sources": [
                {
                    "n": 198,
                    "title": "Factors Affecting the Level of Trust and Commitment in Supply Chain Relationships",
                    "url": "https://consensus.app/papers/details/w:8acbb9cf-3892-4630-a5cb-3ccfce783c37/?utm_source=claude_desktop",
                    "authors": "Ik‐Whan G. Kwon et al.",
                    "year": 2004
                },
                {
                    "n": 199,
                    "title": "Trust, commitment and relationships in supply chain management: a path analysis",
                    "url": "https://consensus.app/papers/details/w:6b5df897-d4ac-425b-bb99-775bf93abefa/?utm_source=claude_desktop",
                    "authors": "Ik‐Whan G. Kwon et al.",
                    "year": 2005
                },
                {
                    "n": 200,
                    "title": "Examining supply chain relationships: Do buyer and supplier perspectives on collaborative relationships differ?",
                    "url": "https://consensus.app/papers/details/w:33b3eb19-b2cd-4f81-b2e6-eabd53caca5d/?utm_source=claude_desktop",
                    "authors": "Gilbert N. Nyaga et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What can added retries cause under overload?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-182",
            "claim": "Retries and failover that improve reliability in the steady state can create the feedback loop of a metastable failure, and in one geo-distributed system they caused a worst-case work amplification of over 100 times.",
            "grade": "moderate",
            "boundary": "Production systems at one hyperscaler (Bronson et al.), with a formal model of retry storms in request-response servers.",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Metastable failures in distributed systems",
                    "url": "https://consensus.app/papers/details/w:6a892ab9-d31d-4991-b27f-1090233ca65c/?utm_source=claude_desktop",
                    "authors": "Nathan Grasso Bronson",
                    "year": 2021
                },
                {
                    "n": 238,
                    "title": "Formal Analysis of Metastable Failures in Software Systems",
                    "url": "https://consensus.app/papers/details/w:0160369b-96ec-448e-8079-a30b9facb2d8/?utm_source=claude_desktop",
                    "authors": "Peter Alvaro et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-67",
            "claim": "More retries on calls to a dependency always make an integration more reliable",
            "grade": "folklore",
            "boundary": "Contradicted by retry evidence from operators as well as by simulation. Retries and failover added for steady-state reliability caused a worst-case work amplification of over 100 times at one hyperscaler, and metastable failures caused at least 4 of 15 major AWS outages in a decade (see the new metastable rows). The 25 percent drop in success rate still rests on one preprint simulation.",
            "role": "distractor",
            "sources": []
        }
    ],
    "What can feed that legacy replacement business case?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-122",
            "claim": "The loss of rare skills that support a legacy system can be forecast, and that loss raises the future cost to support the system enough to feed a business case for replacement.",
            "grade": "moderate",
            "boundary": "One forecasting model and one legacy control system in chemical manufacturing.",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "The Forecasting and Impact of the Loss of Critical Human Skills Necessary for Supporting Legacy Systems",
                    "url": "https://consensus.app/papers/details/w:2f007a58-0436-40f1-955d-37e93698c1a8/?utm_source=claude_desktop",
                    "authors": "Peter A. Sandborn et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What can these reliability features create under stress?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-182",
            "claim": "Retries and failover that improve reliability in the steady state can create the feedback loop of a metastable failure, and in one geo-distributed system they caused a worst-case work amplification of over 100 times.",
            "grade": "moderate",
            "boundary": "Production systems at one hyperscaler (Bronson et al.), with a formal model of retry storms in request-response servers.",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Metastable failures in distributed systems",
                    "url": "https://consensus.app/papers/details/w:6a892ab9-d31d-4991-b27f-1090233ca65c/?utm_source=claude_desktop",
                    "authors": "Nathan Grasso Bronson",
                    "year": 2021
                },
                {
                    "n": 238,
                    "title": "Formal Analysis of Metastable Failures in Software Systems",
                    "url": "https://consensus.app/papers/details/w:0160369b-96ec-448e-8079-a30b9facb2d8/?utm_source=claude_desktop",
                    "authors": "Peter Alvaro et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What cause did a practitioner report give?": [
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
    "What cause did the authors leave untested?": [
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
    "What caused most errors left after the record migration?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-127",
            "claim": "A migration of 13,000 patient records that was judged high in integrity still left 7.8 percent of sampled charts discordant, mostly from missing or wrongly entered data.",
            "grade": "moderate",
            "boundary": "One genetics family history database moved between two commercial tools. 461 charts reviewed.",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "Lessons learned in migrating from one commercial genetics clinical decision-making tool to another: Assessment of data integrity and utilization",
                    "url": "https://consensus.app/papers/details/w:e8529617-b435-4e98-a5e3-389021cea918/?utm_source=claude_desktop",
                    "authors": "Calvin Le et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What causes most faults for payment API consumers?": [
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
    "What challenge do legacy system maintainers report most?": [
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
    "What constraint did the payroll success case not have?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-135",
            "claim": "A cost-bound reimplementation of a state payroll system, estimated from code size and the productivity measured on earlier migrations, stayed within budget over four years.",
            "grade": "moderate",
            "boundary": "One state payroll migration, not bound by time.",
            "role": "key",
            "sources": [
                {
                    "n": 166,
                    "title": "Cost‐driven software migration: An experience report",
                    "url": "https://consensus.app/papers/details/w:9ccc18de-6a7e-43dd-97ef-e0a968394601/?utm_source=claude_desktop",
                    "authors": "Harry Marsh Sneed et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What determines the success of a data migration?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-126",
            "claim": "Data quality determines the success of a data migration project, so data cleansing before the migration lowers its cost and risk.",
            "grade": "moderate",
            "boundary": "Survey of 25 large German and Swiss companies, plus business cases from practice.",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Without Data Quality, There Is No Data Migration",
                    "url": "https://consensus.app/papers/details/w:9f559bd6-d3ce-434a-a6d9-b8567514c9ca/?utm_source=claude_desktop",
                    "authors": "Otmane Azeroual et al.",
                    "year": 2021
                },
                {
                    "n": 154,
                    "title": "Data Quality as a Key Success Factor for Migration Projects",
                    "url": "https://consensus.app/papers/details/w:2befc2ab-5d44-4d4d-b274-b8d36502f475/?utm_source=claude_desktop",
                    "authors": "Delphine Clément et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "What did a case report find about the LOINC codes?": [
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
    "What did a case report find about the units?": [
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
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-25",
            "claim": "When two organizations adopt a common standard such as HL7 FHIR or a shared data model, their systems interoperate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [60], [62], [64] and [65]",
            "role": "distractor",
            "sources": []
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
    "What did a decade of studies find about adoption?": [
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
    "What did a field study find about hybrid connections?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-106",
            "claim": "When a supplier and a retailer build sending and receiving systems with different characteristics for product data synchronization, the resulting hybrid connection is less efficient than a connection between systems with matching characteristics.",
            "grade": "moderate",
            "boundary": "Field study of product information flows from suppliers to French retailers",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "From Ideal Data Synchronization to Hybrid Forms of Interconnections: Architectures, Processes, and Data",
                    "url": "https://consensus.app/papers/details/w:b3cb919c-fc2e-4ee5-8a56-de78d9b1b86b/?utm_source=claude_desktop",
                    "authors": "de Corbiere et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What did a forecasting model show about rare skill loss?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-122",
            "claim": "The loss of rare skills that support a legacy system can be forecast, and that loss raises the future cost to support the system enough to feed a business case for replacement.",
            "grade": "moderate",
            "boundary": "One forecasting model and one legacy control system in chemical manufacturing.",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "The Forecasting and Impact of the Loss of Critical Human Skills Necessary for Supporting Legacy Systems",
                    "url": "https://consensus.app/papers/details/w:2f007a58-0436-40f1-955d-37e93698c1a8/?utm_source=claude_desktop",
                    "authors": "Peter A. Sandborn et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did a long case study link integration problems to?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-43",
            "claim": "Integration problems depend on the relationship between the integrated business units, and differences between the units contribute to the problems",
            "grade": "moderate",
            "boundary": "One three-year longitudinal case",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Understanding enterprise systems-enabled integration",
                    "url": "https://consensus.app/papers/details/w:f9b3d70a-ab7a-4d0b-997f-52aa8251c896/?utm_source=claude_desktop",
                    "authors": "Olga Volkoff",
                    "year": 2005
                }
            ]
        }
    ],
    "What did a meta-analysis find mattered more than contracts?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-162",
            "claim": "In IT and business process outsourcing, relational factors such as trust, communication and knowledge sharing explain success more than contract terms do.",
            "grade": "moderate",
            "boundary": "A meta-analysis of 62 IT outsourcing studies and a survey of 335 business process outsourcing ventures from the client side. For joint innovation, a survey of 344 IT staff found that contract mechanisms mattered more.",
            "role": "key",
            "sources": [
                {
                    "n": 207,
                    "title": "THE CONTRIBUTION OF GOVERNANCE AND CAPABILITIES TO IT OUTSOURCING SUCCESS: A META-ANALYTIC STUDY",
                    "url": "https://consensus.app/papers/details/w:753ea7c3-150c-4fb8-bca9-a2366cfb81a8/?utm_source=claude_desktop",
                    "authors": "Jason Cohen et al.",
                    "year": 2022
                },
                {
                    "n": 208,
                    "title": "Hybrid Relational-Contractual Governance for Business Process Outsourcing",
                    "url": "https://consensus.app/papers/details/w:7c719dc8-a8f9-4358-8fe5-2165c7bfc4e1/?utm_source=claude_desktop",
                    "authors": "Arun Rai et al.",
                    "year": 2012
                },
                {
                    "n": 209,
                    "title": "Strategic innovation in IT outsourcing: Exploring the differential and interaction effects of contractual and relational governance mechanisms",
                    "url": "https://consensus.app/papers/details/w:2491fe56-b386-4d00-bf44-8de19ae590b4/?utm_source=claude_desktop",
                    "authors": "Johann J. Kranz",
                    "year": 2021
                }
            ]
        }
    ],
    "What did a network study of 32 organizations find?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-155",
            "claim": "Trust in a supply chain partner raises both the amount and the quality of the information that firms share with that partner.",
            "grade": "strong",
            "boundary": "Cross-sectional surveys of manufacturers and supply chain managers in the US, China and Taiwan. A network study of 32 production organizations found no direct effect of trust.",
            "role": "key",
            "sources": [
                {
                    "n": 193,
                    "title": "Accessing information sharing and information quality in supply chain management",
                    "url": "https://consensus.app/papers/details/w:5f07a71d-3a5c-47f4-8d67-9460188fad78/?utm_source=claude_desktop",
                    "authors": "Suhong Li et al.",
                    "year": 2006
                },
                {
                    "n": 194,
                    "title": "Implementing supply chain information integration in China: The role of institutional forces and trust⋆",
                    "url": "https://consensus.app/papers/details/w:e24c4db5-9485-4f17-acb0-c0bfac56d050/?utm_source=claude_desktop",
                    "authors": "Shaohan Cai et al.",
                    "year": 2009
                },
                {
                    "n": 195,
                    "title": "Effects of managerial ties and trust on supply chain information sharing and supplier opportunism",
                    "url": "https://consensus.app/papers/details/w:ee9e4ad5-95f6-46aa-8471-d19fbdedc217/?utm_source=claude_desktop",
                    "authors": "Zhiqiang Wang et al.",
                    "year": 2014
                },
                {
                    "n": 196,
                    "title": "How to facilitate inter-organizational knowledge sharing: The impact of trust",
                    "url": "https://consensus.app/papers/details/w:a6e807a4-2130-41e6-a43c-94fd8ead64e5/?utm_source=claude_desktop",
                    "authors": "Ying‐Hueih Chen et al.",
                    "year": 2014
                },
                {
                    "n": 197,
                    "title": "Information sharing antecedents in the supply chain: a dynamic network perspective",
                    "url": "https://consensus.app/papers/details/w:c236a67f-ebe1-471a-9247-68ea75009a1a/?utm_source=claude_desktop",
                    "authors": "Rasool Lavaei Adaryani et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did a newspaper find eight months after translation?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-118",
            "claim": "After an automated COBOL-to-Java translation, new feature work still needed knowledge of COBOL idioms and mainframe concepts, and the team found it hard to recruit Java developers for the translated code.",
            "grade": "moderate",
            "boundary": "One newspaper company, eight months after go-live.",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "COBOL to Java and Newspapers Still Get Delivered",
                    "url": "https://consensus.app/papers/details/w:a4f8c67f-5953-4c11-b38c-05aadba45d7d/?utm_source=claude_desktop",
                    "authors": "Alessandro De Marco et al.",
                    "year": 2018
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-145",
            "claim": "Automated translation of COBOL into a modern language solves the COBOL skills shortage.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 178,
                    "title": "Enterprise-Scale COBOL-to-Java Translation: LLMs Augmented with Program Analysis",
                    "url": "https://consensus.app/papers/details/w:b25fae65-034e-4415-a15f-30afe42c4f91/?utm_source=claude_desktop",
                    "authors": "Venkatesan T. Chakaravarthy et al.",
                    "year": 2026
                },
                {
                    "n": 141,
                    "title": "COBOL to Java and Newspapers Still Get Delivered",
                    "url": "https://consensus.app/papers/details/w:a4f8c67f-5953-4c11-b38c-05aadba45d7d/?utm_source=claude_desktop",
                    "authors": "Alessandro De Marco et al.",
                    "year": 2018
                },
                {
                    "n": 142,
                    "title": "Towards Fully Automated COBOL-to-Java Translation",
                    "url": "https://consensus.app/papers/details/w:09894a2c-272f-4468-8936-a52c7d963ba8/?utm_source=claude_desktop",
                    "authors": "Joanna Abraham et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a standards analysis find these standards share?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-60",
            "claim": "Existing federation standards share shortcomings that slow adoption in large heterogeneous service infrastructures",
            "grade": "moderate",
            "boundary": "One standards analysis, supported by the complexity barrier in [36]",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Federated Identity Management: Shortcomings of existing standards",
                    "url": "https://consensus.app/papers/details/w:5418ad67-9fc0-4dc9-b070-83c32fa76bf2/?utm_source=claude_desktop",
                    "authors": "Wolfgang Hommel and Helmut Reiser"
                },
                {
                    "n": 36,
                    "title": "Benefits of Federated Identity Management - A Survey from an Integrated Operations Viewpoint",
                    "url": "https://consensus.app/papers/details/w:998acc68-18af-4851-80a3-8acc7f0e3ef4/?utm_source=claude_desktop",
                    "authors": "Jostein Jensen",
                    "year": 2011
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
    "What did a study of certified C-CDA documents find?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-91",
            "claim": "Documents produced by EHR systems certified for a document exchange standard still carried errors and permitted variation that limit semantic interoperability: 91 C-CDA samples from 21 technologies gave 615 observations of errors and data expression variation.",
            "grade": "moderate",
            "boundary": "US certified EHR vendors, Meaningful Use Stage 2 C-CDA documents, one collaborative study in 2014",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Are Meaningful Use Stage 2 certified EHRs ready for interoperability? Findings from the SMART C-CDA Collaborative",
                    "url": "https://consensus.app/papers/details/w:7dbf647a-80db-401b-b189-6ea3b5be00bd/?utm_source=claude_desktop",
                    "authors": "D'Amore et al.",
                    "year": 2014
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-111",
            "claim": "A product certified to an exchange standard, or one that passes the certification test suite, will interoperate with partners in production.",
            "grade": "folklore",
            "boundary": "Searched for and contradicted",
            "role": "distractor",
            "sources": [
                {
                    "n": 111,
                    "title": "Are Meaningful Use Stage 2 certified EHRs ready for interoperability? Findings from the SMART C-CDA Collaborative",
                    "url": "https://consensus.app/papers/details/w:7dbf647a-80db-401b-b189-6ea3b5be00bd/?utm_source=claude_desktop",
                    "authors": "D'Amore et al.",
                    "year": 2014
                },
                {
                    "n": 123,
                    "title": "Meaningfully meeting the interoperability mandate: a review of the Assistant Secretary for Technology Policy Real World Testing practices",
                    "url": "https://consensus.app/papers/details/w:ebcdbc3b-df5f-4a22-958a-4346e8b31cc0/?utm_source=claude_desktop",
                    "authors": "Handley et al.",
                    "year": 2025
                },
                {
                    "n": 136,
                    "title": "Real world performance of the 21st Century Cures Act population-level application programming interface",
                    "url": "https://consensus.app/papers/details/w:78b6e95c-0897-4aaf-89a1-c86f20170c69/?utm_source=claude_desktop",
                    "authors": "Jones et al.",
                    "year": 2024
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
    "What did black-box testing of such APIs find?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-190",
            "claim": "Commercial web APIs that millions of applications use carry faults that automated black-box testing finds: 15 days of testing 13 industrial APIs gave 254 bugs, with confirmed faults in the APIs of Amadeus, Foursquare, Yelp and YouTube.",
            "grade": "moderate",
            "boundary": "13 industrial APIs tested online for 15 days, and the Spotify and YouTube APIs tested with metamorphic relations.",
            "role": "key",
            "sources": [
                {
                    "n": 248,
                    "title": "Online testing of RESTful APIs: promises and challenges",
                    "url": "https://consensus.app/papers/details/w:59592946-2096-428a-b2f9-719139137e49/?utm_source=claude_desktop",
                    "authors": "Alberto Martin-Lopez et al.",
                    "year": 2022
                },
                {
                    "n": 249,
                    "title": "Metamorphic Testing of RESTful Web APIs",
                    "url": "https://consensus.app/papers/details/w:a3e9cfe8-63c2-4a22-a9aa-f0bad5088499/?utm_source=claude_desktop",
                    "authors": "Sergio Segura et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did central checks across partners find?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-103",
            "claim": "Data that partners deliver in a common data model still varies in quality from site to site, and central checks across all partners find problems that each partner's local conformance checks miss: 37 of 56 contributing sites (66 percent) showed issues.",
            "grade": "moderate",
            "boundary": "US clinical research networks: N3C with 56 data partners and 4 common data models, and a PCORnet network with 13 sites in 8 states",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Synergies between centralized and federated approaches to data quality: a report from the national COVID cohort collaborative",
                    "url": "https://consensus.app/papers/details/w:0311f084-9bc6-497f-beaf-e2892e79a257/?utm_source=claude_desktop",
                    "authors": "Pfaff et al.",
                    "year": 2021
                },
                {
                    "n": 130,
                    "title": "Electronic health record data quality variability across a multistate clinical research network",
                    "url": "https://consensus.app/papers/details/w:e0eb7581-81a6-411f-9c35-8db74cb4face/?utm_source=claude_desktop",
                    "authors": "Mohamed et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-112",
            "claim": "Data that passes the schema or common data model conformance checks at the sending partner is correct when it arrives.",
            "grade": "folklore",
            "boundary": "Searched for and contradicted",
            "role": "distractor",
            "sources": [
                {
                    "n": 129,
                    "title": "Synergies between centralized and federated approaches to data quality: a report from the national COVID cohort collaborative",
                    "url": "https://consensus.app/papers/details/w:0311f084-9bc6-497f-beaf-e2892e79a257/?utm_source=claude_desktop",
                    "authors": "Pfaff et al.",
                    "year": 2021
                },
                {
                    "n": 131,
                    "title": "A longitudinal analysis of data quality in a large pediatric data research network",
                    "url": "https://consensus.app/papers/details/w:26ee8492-e0d9-4b58-ac3d-5675e8fd9635/?utm_source=claude_desktop",
                    "authors": "Khare et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did each system's own tests miss?": [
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
    "What did expert interviews with API providers report?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-18",
            "claim": "Providers of public web APIs do not know the needs of their consumers and find documentation costly to create and maintain",
            "grade": "moderate",
            "boundary": "13 expert interviews",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Challenges of API Documentation from a Provider Perspective and Best Practices for Examples in Public Web API Documentation",
                    "url": "https://consensus.app/papers/details/w:4e6599cb-7610-48e3-98db-07f5daec34d4/?utm_source=claude_desktop",
                    "authors": "Gloria Bondel",
                    "year": 2022
                }
            ]
        }
    ],
    "What did fuzzing find across seven FHIR parsers?": [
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
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-25",
            "claim": "When two organizations adopt a common standard such as HL7 FHIR or a shared data model, their systems interoperate",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [60], [62], [64] and [65]",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did geo-distributed benchmarks find about API latency?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-189",
            "claim": "The availability and latency of popular web APIs vary with the geographic location of the client, during one measurement period, and between years.",
            "grade": "moderate",
            "boundary": "Popular public web APIs, two three-month geo-distributed benchmarks in 2015 and 2018 by one team.",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Benchmarking Web API Quality,  Revisited",
                    "url": "https://consensus.app/papers/details/w:1bd16b5c-7dc1-4fc6-8973-3122e5d6c9a3/?utm_source=claude_desktop",
                    "authors": "David Bermbach et al.",
                    "year": 2020
                },
                {
                    "n": 247,
                    "title": "Benchmarking Web API Quality",
                    "url": "https://consensus.app/papers/details/w:567262a5-13fd-4808-80b6-3d338ad8136f/?utm_source=claude_desktop",
                    "authors": "David Bermbach et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-196",
            "claim": "A popular third-party web API has stable availability and latency, so a client can treat its quality as constant.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 247,
                    "title": "Benchmarking Web API Quality",
                    "url": "https://consensus.app/papers/details/w:567262a5-13fd-4808-80b6-3d338ad8136f/?utm_source=claude_desktop",
                    "authors": "David Bermbach et al.",
                    "year": 2016
                },
                {
                    "n": 102,
                    "title": "Benchmarking Web API Quality,  Revisited",
                    "url": "https://consensus.app/papers/details/w:1bd16b5c-7dc1-4fc6-8973-3122e5d6c9a3/?utm_source=claude_desktop",
                    "authors": "David Bermbach et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did high-rated apps show compared with low-rated ones?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-85",
            "claim": "Android apps with high user ratings use APIs that are less change-prone and fault-prone than the APIs used by low-rated apps",
            "grade": "moderate",
            "boundary": "5,848 free Android apps and a survey of 45 professional Android developers. A correlation, not a measured cause",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "The Impact of API Change- and Fault-Proneness on the User Ratings of Android Apps",
                    "url": "https://consensus.app/papers/details/w:d3874c14-f6cc-47cf-8030-e6c5b3f9880a/?utm_source=claude_desktop",
                    "authors": "Gabriele Bavota et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What did legal contracts do to the buyer opportunism?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-160",
            "claim": "When a buyer has a much stronger digital capability than its small supplier, the supplier becomes more dependent and more exposed to buyer opportunism, and only relational governance protects it.",
            "grade": "moderate",
            "boundary": "Survey of 125 Korean SME suppliers. Legal contracts did not suppress this opportunism.",
            "role": "key",
            "sources": [
                {
                    "n": 203,
                    "title": "The dark side of supply chain digitalisation: supplier-perceived digital capability asymmetry, buyer opportunism and governance",
                    "url": "https://consensus.app/papers/details/w:89f11fe9-7289-462f-af95-5932e9aade71/?utm_source=claude_desktop",
                    "authors": "Byung‐Gak Son et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did library studies observe about such deprecations?": [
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
    "What did more client and vendor coordination improve?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-167",
            "claim": "Coordination between client and vendor raises the quality of outsourced software but not the speed of its development.",
            "grade": "moderate",
            "boundary": "83 projects from nine Indian software firms, and 96 projects in the Indian software industry.",
            "role": "key",
            "sources": [
                {
                    "n": 217,
                    "title": "Coordination and Performance in Global Software Service Delivery: The Vendor's Perspective",
                    "url": "https://consensus.app/papers/details/w:def82921-fbf8-4bf1-bb52-7808185e88bb/?utm_source=claude_desktop",
                    "authors": "Anandasivam Gopal et al.",
                    "year": 2011
                },
                {
                    "n": 218,
                    "title": "Research Note, The Role of Organizational Controls and Boundary Spanning in Software Development Outsourcing: Implications for Project Performance",
                    "url": "https://consensus.app/papers/details/w:cf728535-84d1-45fe-bbe7-d9c60bb9dbb7/?utm_source=claude_desktop",
                    "authors": "Anandasivam Gopal et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What did new feature work still need after translation?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-118",
            "claim": "After an automated COBOL-to-Java translation, new feature work still needed knowledge of COBOL idioms and mainframe concepts, and the team found it hard to recruit Java developers for the translated code.",
            "grade": "moderate",
            "boundary": "One newspaper company, eight months after go-live.",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "COBOL to Java and Newspapers Still Get Delivered",
                    "url": "https://consensus.app/papers/details/w:a4f8c67f-5953-4c11-b38c-05aadba45d7d/?utm_source=claude_desktop",
                    "authors": "Alessandro De Marco et al.",
                    "year": 2018
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-145",
            "claim": "Automated translation of COBOL into a modern language solves the COBOL skills shortage.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 178,
                    "title": "Enterprise-Scale COBOL-to-Java Translation: LLMs Augmented with Program Analysis",
                    "url": "https://consensus.app/papers/details/w:b25fae65-034e-4415-a15f-30afe42c4f91/?utm_source=claude_desktop",
                    "authors": "Venkatesan T. Chakaravarthy et al.",
                    "year": 2026
                },
                {
                    "n": 141,
                    "title": "COBOL to Java and Newspapers Still Get Delivered",
                    "url": "https://consensus.app/papers/details/w:a4f8c67f-5953-4c11-b38c-05aadba45d7d/?utm_source=claude_desktop",
                    "authors": "Alessandro De Marco et al.",
                    "year": 2018
                },
                {
                    "n": 142,
                    "title": "Towards Fully Automated COBOL-to-Java Translation",
                    "url": "https://consensus.app/papers/details/w:09894a2c-272f-4468-8936-a52c7d963ba8/?utm_source=claude_desktop",
                    "authors": "Joanna Abraham et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did review find after a high-integrity migration?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-127",
            "claim": "A migration of 13,000 patient records that was judged high in integrity still left 7.8 percent of sampled charts discordant, mostly from missing or wrongly entered data.",
            "grade": "moderate",
            "boundary": "One genetics family history database moved between two commercial tools. 461 charts reviewed.",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "Lessons learned in migrating from one commercial genetics clinical decision-making tool to another: Assessment of data integrity and utilization",
                    "url": "https://consensus.app/papers/details/w:e8529617-b435-4e98-a5e3-389021cea918/?utm_source=claude_desktop",
                    "authors": "Calvin Le et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did stakeholder-centered requirements work achieve in one study?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-35",
            "claim": "Stakeholder-centered requirements work on a legacy modernization produced requirements that stakeholders found correct, but did not produce agreement on how those requirements map to legacy functions",
            "grade": "moderate",
            "boundary": "One action research study in one energy company",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "When Stakeholder-Centric Requirements Engineering is not Enough: An Action Research Study on Legacy System Modernisation",
                    "url": "https://consensus.app/papers/details/w:3ddf9583-3b79-4617-a362-8dc6cf445843/?utm_source=claude_desktop",
                    "authors": "Ruward S. Karper",
                    "year": 2026
                }
            ]
        }
    ],
    "What did studies find about the net benefit?": [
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
    "What did studies of buyer-initiated EDI find about gains?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-52",
            "claim": "The benefits of an interorganizational system are unequal and interdependent, so the way that a partner implements it changes the benefit to the firm that started it",
            "grade": "moderate",
            "boundary": "Two buyer-initiated EDI systems. Consistent with 126 cross-border buyer-supplier dyads, where relational learning affected the buyer and the supplier in different ways (Cheung et al. 2011, https://consensus.app/papers/details/w:188eb803-db48-4cbb-9e00-e75492b5c22a/?utm_source=claude_desktop).",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Interdependent Benefits from Interorganizational Systems: Opportunities for Business Partner Reengineering",
                    "url": "https://consensus.app/papers/details/w:c346be8e-590c-48a5-8215-6948148c421b/?utm_source=claude_desktop",
                    "authors": "Frederick J. Riggins and Tridas Mukhopadhyay",
                    "year": 1994
                }
            ]
        }
    ],
    "What did such hidden errors do at Uber?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-186",
            "claim": "In a study of 11 billion RPCs at Uber, top-level requests often succeeded despite errors returned by the services they called, and the time spent on these hidden errors inflated latency enough that fixing them cut the tail latency of one critical endpoint by 30 percent.",
            "grade": "moderate",
            "boundary": "One company, 1,900 user-facing endpoints over more than 6,000 internal microservices. The callees are internal services, not third-party APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 243,
                    "title": "The Tale of Errors in Microservices",
                    "url": "https://consensus.app/papers/details/w:5249764e-faa3-43a4-9165-81dc940f9a06/?utm_source=claude_desktop",
                    "authors": "I-Ting Angelina Lee et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did such large replacements often have first?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-134",
            "claim": "Several case reports of large legacy replacements record one or more earlier failed attempts, by redevelopment, automated conversion or a standard package, before the approach that succeeded.",
            "grade": "moderate",
            "boundary": "Three case reports: a newspaper delivery system, a car leasing system of 6.4 million lines and a state payroll system.",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "COBOL to Java and Newspapers Still Get Delivered",
                    "url": "https://consensus.app/papers/details/w:a4f8c67f-5953-4c11-b38c-05aadba45d7d/?utm_source=claude_desktop",
                    "authors": "Alessandro De Marco et al.",
                    "year": 2018
                },
                {
                    "n": 165,
                    "title": "From COBOL to Business Rules, Extracting Business Rules from Legacy Code",
                    "url": "https://consensus.app/papers/details/w:47def382-9d89-40f4-b438-f76b752a39a0/?utm_source=claude_desktop",
                    "authors": "Harry Marsh Sneed et al.",
                    "year": 2019
                },
                {
                    "n": 166,
                    "title": "Cost‐driven software migration: An experience report",
                    "url": "https://consensus.app/papers/details/w:9ccc18de-6a7e-43dd-97ef-e0a968394601/?utm_source=claude_desktop",
                    "authors": "Harry Marsh Sneed et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did supply chain managers find more intractable than technology?": [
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
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-40",
            "claim": "Integration is mainly a technical problem that the right middleware or integration tool solves",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [27], [28], [29] and [20]",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did surveyed developers say such doc problems caused?": [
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
    "What did that survey find about compliance?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-101",
            "claim": "Many OpenID Providers do not comply with the OpenID Connect specifications, and the misconfiguration hampers interoperability: an automated survey of 10,000 providers in 2025 found non-compliance prevalent.",
            "grade": "moderate",
            "boundary": "Manual review in 2022 and automated compliance analysis in 2025 of OpenID Providers worldwide, private and national. Conformance only",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Best current practices for privacy-preserving OpenID Connect: A study of their adoption in the wild",
                    "url": "https://consensus.app/papers/details/w:221b719f-c907-4bdd-ab2a-3e80e28b533b/?utm_source=claude_desktop",
                    "authors": "Sassetti et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the 210 exception bugs come from?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-184",
            "claim": "In six cloud systems, 74 percent of exception-handling bugs affected availability or data integrity, and 54 percent were triggered by non-semantic conditions such as network errors.",
            "grade": "moderate",
            "boundary": "210 exception bugs in Cassandra, HBase, HDFS, Hadoop MapReduce, YARN and ZooKeeper.",
            "role": "key",
            "sources": [
                {
                    "n": 240,
                    "title": "Understanding Exception-Related Bugs in Large-Scale Cloud Systems",
                    "url": "https://consensus.app/papers/details/w:2dd2a833-0238-4fc8-a137-0b60cc931fa0/?utm_source=claude_desktop",
                    "authors": "Haicheng Chen et al.",
                    "year": 2019
                },
                {
                    "n": 239,
                    "title": "Simple Testing Can Prevent Most Critical Failures --- An Analysis of Production Failures in Distributed Data-intensive Systems",
                    "url": "https://consensus.app/papers/details/w:9fce2712-31e7-4196-acd0-d42dbd663da8/?utm_source=claude_desktop",
                    "authors": "Ding Yuan et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What did the Epic sites export compared with others?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-107",
            "claim": "The same certified standard API performed very differently across vendors: bulk FHIR export ran at 1,555 to 2,500 resources per minute at three Epic sites, over 8,000 at Oracle Cerner and 12,000 at a custom HIE build, and the Epic sites exported only a subset of the data.",
            "grade": "moderate",
            "boundary": "Five US sites, four hospitals on certified EHRs and one HIE, April to September 2023, six FHIR resource types",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "Real world performance of the 21st Century Cures Act population-level application programming interface",
                    "url": "https://consensus.app/papers/details/w:78b6e95c-0897-4aaf-89a1-c86f20170c69/?utm_source=claude_desktop",
                    "authors": "Jones et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the industrial API testing actually show?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-190",
            "claim": "Commercial web APIs that millions of applications use carry faults that automated black-box testing finds: 15 days of testing 13 industrial APIs gave 254 bugs, with confirmed faults in the APIs of Amadeus, Foursquare, Yelp and YouTube.",
            "grade": "moderate",
            "boundary": "13 industrial APIs tested online for 15 days, and the Spotify and YouTube APIs tested with metamorphic relations.",
            "role": "key",
            "sources": [
                {
                    "n": 248,
                    "title": "Online testing of RESTful APIs: promises and challenges",
                    "url": "https://consensus.app/papers/details/w:59592946-2096-428a-b2f9-719139137e49/?utm_source=claude_desktop",
                    "authors": "Alberto Martin-Lopez et al.",
                    "year": 2022
                },
                {
                    "n": 249,
                    "title": "Metamorphic Testing of RESTful Web APIs",
                    "url": "https://consensus.app/papers/details/w:a3e9cfe8-63c2-4a22-a9aa-f0bad5088499/?utm_source=claude_desktop",
                    "authors": "Sergio Segura et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did the largest vendors testing reports lack?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-99",
            "claim": "Certified health IT developers did not show how their products interoperate in production: none of the 10 largest inpatient and ambulatory developers presented their required Real World Testing results with the context needed to understand interoperability.",
            "grade": "moderate",
            "boundary": "Qualitative analysis of US transitions-of-care Real World Testing reports from the 5 largest inpatient and 5 largest ambulatory developers",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Meaningfully meeting the interoperability mandate: a review of the Assistant Secretary for Technology Policy Real World Testing practices",
                    "url": "https://consensus.app/papers/details/w:ebcdbc3b-df5f-4a22-958a-4346e8b31cc0/?utm_source=claude_desktop",
                    "authors": "Handley et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-111",
            "claim": "A product certified to an exchange standard, or one that passes the certification test suite, will interoperate with partners in production.",
            "grade": "folklore",
            "boundary": "Searched for and contradicted",
            "role": "distractor",
            "sources": [
                {
                    "n": 111,
                    "title": "Are Meaningful Use Stage 2 certified EHRs ready for interoperability? Findings from the SMART C-CDA Collaborative",
                    "url": "https://consensus.app/papers/details/w:7dbf647a-80db-401b-b189-6ea3b5be00bd/?utm_source=claude_desktop",
                    "authors": "D'Amore et al.",
                    "year": 2014
                },
                {
                    "n": 123,
                    "title": "Meaningfully meeting the interoperability mandate: a review of the Assistant Secretary for Technology Policy Real World Testing practices",
                    "url": "https://consensus.app/papers/details/w:ebcdbc3b-df5f-4a22-958a-4346e8b31cc0/?utm_source=claude_desktop",
                    "authors": "Handley et al.",
                    "year": 2025
                },
                {
                    "n": 136,
                    "title": "Real world performance of the 21st Century Cures Act population-level application programming interface",
                    "url": "https://consensus.app/papers/details/w:78b6e95c-0897-4aaf-89a1-c86f20170c69/?utm_source=claude_desktop",
                    "authors": "Jones et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the repeated 2018 benchmark show?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-83",
            "claim": "The availability and latency of a popular public web API vary with the client's geographic location and over time",
            "grade": "moderate",
            "boundary": "A three-month geo-distributed benchmark of popular web APIs, run in 2015 and repeated in 2018",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Benchmarking Web API Quality,  Revisited",
                    "url": "https://consensus.app/papers/details/w:1bd16b5c-7dc1-4fc6-8973-3122e5d6c9a3/?utm_source=claude_desktop",
                    "authors": "David Bermbach et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the user-report comparison actually cover?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-194",
            "claim": "User reports of cloud failures capture the major failures that operators report on their own, and they also capture additional failures that operators do not report.",
            "grade": "moderate",
            "boundary": "12 cloud services over 16 months in 2019 and 2020, user reports from one aggregator, compared with operator reports.",
            "role": "key",
            "sources": [
                {
                    "n": 254,
                    "title": "Empirical Characterization of User Reports about Cloud Failures",
                    "url": "https://consensus.app/papers/details/w:8aeca78c-a7eb-4e43-9bb2-f52d9b5cea11/?utm_source=claude_desktop",
                    "authors": "Sacheendra Talluri et al.",
                    "year": 2021
                },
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
    "What did those integration tests cover?": [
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
    "What did those stakeholders still disagree on?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-35",
            "claim": "Stakeholder-centered requirements work on a legacy modernization produced requirements that stakeholders found correct, but did not produce agreement on how those requirements map to legacy functions",
            "grade": "moderate",
            "boundary": "One action research study in one energy company",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "When Stakeholder-Centric Requirements Engineering is not Enough: An Action Research Study on Legacy System Modernisation",
                    "url": "https://consensus.app/papers/details/w:3ddf9583-3b79-4617-a362-8dc6cf445843/?utm_source=claude_desktop",
                    "authors": "Ruward S. Karper",
                    "year": 2026
                }
            ]
        }
    ],
    "What do boundary spanning activities like yours raise?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-168",
            "claim": "Boundary-spanning activities by the people who connect partner organizations raise project performance, mainly through better collaboration.",
            "grade": "moderate",
            "boundary": "158 lead public managers in Dutch national infrastructure projects, and four global software project cases with 16 interviews.",
            "role": "key",
            "sources": [
                {
                    "n": 219,
                    "title": "The Impact of Boundary Spanning by Public Managers on Collaboration and Infrastructure Project Performance",
                    "url": "https://consensus.app/papers/details/w:13a2d344-deb3-46da-b9f7-81579229d2ee/?utm_source=claude_desktop",
                    "authors": "Shreya Anna Satheesh et al.",
                    "year": 2022
                },
                {
                    "n": 220,
                    "title": "On the Role of Boundary Spanners as Team Coordination Mechanisms in Organizationally Distributed Projects",
                    "url": "https://consensus.app/papers/details/w:e7f231e6-4b94-4881-9692-754083eea824/?utm_source=claude_desktop",
                    "authors": "Anh Nguyen‐Duc et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What do buyers in such relationships focus on?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-158",
            "claim": "Buyers and suppliers in the same collaborative relationship value different things: buyers focus on relationship outcomes, and suppliers use information sharing and joint effort to safeguard their specific investments.",
            "grade": "moderate",
            "boundary": "Two separate surveys, one of buyers and one of suppliers, compared with invariance testing.",
            "role": "key",
            "sources": [
                {
                    "n": 200,
                    "title": "Examining supply chain relationships: Do buyer and supplier perspectives on collaborative relationships differ?",
                    "url": "https://consensus.app/papers/details/w:33b3eb19-b2cd-4f81-b2e6-eabd53caca5d/?utm_source=claude_desktop",
                    "authors": "Gilbert N. Nyaga et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What do developer-written OpenAPI files typically miss?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-73",
            "claim": "Developer-written OpenAPI specifications omit much of the behavior their APIs implement: across 15 open-source APIs they missed 228 endpoint methods, 2,795 parameters and 502 responses",
            "grade": "moderate",
            "boundary": "Open-source REST APIs. A second tool study found 6 to 27 documentation-implementation discrepancies in each of four open-source APIs",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Generating REST API Specifications through Static Analysis",
                    "url": "https://consensus.app/papers/details/w:b38c3c62-e540-45c3-ac62-2e9f78f5b06a/?utm_source=claude_desktop",
                    "authors": "Ruikai Huang et al.",
                    "year": 2024
                },
                {
                    "n": 81,
                    "title": "REFINE: REst From code and INferred Enhancement",
                    "url": "https://consensus.app/papers/details/w:1773ba2d-e295-4a47-90d1-d12e3ec7aff7/?utm_source=claude_desktop",
                    "authors": "André Mesquita Rincon et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-19",
            "claim": "The documentation of a customer or vendor API is an accurate account of how the system behaves",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [17], [16] and [6]. Developer-written OpenAPI specifications for 15 open-source APIs missed 228 endpoint methods and 502 responses that the code implements (Huang et al. 2024)",
            "role": "distractor",
            "sources": []
        }
    ],
    "What do developers name instead as the main reason?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-81",
            "claim": "Developers name breaking changes and migration effort as their main reasons not to update a dependency",
            "grade": "moderate",
            "boundary": "Survey of 62 developers in [Mirhosseini], 25 interviews in [Pashchenko], and reasons reported in [Wang]. Open-source and enterprise library dependencies",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Can automated pull requests encourage software developers to upgrade out-of-date dependencies?",
                    "url": "https://consensus.app/papers/details/w:000d9430-38fa-4baf-b74f-bf39ab930370/?utm_source=claude_desktop",
                    "authors": "Samim Mirhosseini et al.",
                    "year": 2017
                },
                {
                    "n": 99,
                    "title": "A Qualitative Study of Dependency Management and Its Security Implications",
                    "url": "https://consensus.app/papers/details/w:77cb2cf5-2b30-43cb-8512-24ae231b5cd2/?utm_source=claude_desktop",
                    "authors": "Пащенко Иван Николаевич et al.",
                    "year": 2020
                },
                {
                    "n": 83,
                    "title": "An Empirical Study of Usages, Updates and Risks of Third-Party Libraries in Java Projects",
                    "url": "https://consensus.app/papers/details/w:8eac16c2-c962-4d68-9557-ca92265fd9c4/?utm_source=claude_desktop",
                    "authors": "Ying Wang et al.",
                    "year": 2020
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
    "What do FHIR implementations often need?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-92",
            "claim": "Implementations of HL7 FHIR often require customization, and the customization complicates interoperability between the systems that use it.",
            "grade": "moderate",
            "boundary": "Systematic review of 99 studies of FHIR, OMOP-CDM and openEHR, 2021 to 2024, mostly research settings (87 percent)",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Challenges of health data standard adoption and usage: a systematic review",
                    "url": "https://consensus.app/papers/details/w:7cbde814-b463-4f8e-a2cd-71b34c686057/?utm_source=claude_desktop",
                    "authors": "Marfoglia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do integration problems depend on, per one case?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-43",
            "claim": "Integration problems depend on the relationship between the integrated business units, and differences between the units contribute to the problems",
            "grade": "moderate",
            "boundary": "One three-year longitudinal case",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Understanding enterprise systems-enabled integration",
                    "url": "https://consensus.app/papers/details/w:f9b3d70a-ab7a-4d0b-997f-52aa8251c896/?utm_source=claude_desktop",
                    "authors": "Olga Volkoff",
                    "year": 2005
                }
            ]
        }
    ],
    "What do large legacy replacement case reports often record?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-134",
            "claim": "Several case reports of large legacy replacements record one or more earlier failed attempts, by redevelopment, automated conversion or a standard package, before the approach that succeeded.",
            "grade": "moderate",
            "boundary": "Three case reports: a newspaper delivery system, a car leasing system of 6.4 million lines and a state payroll system.",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "COBOL to Java and Newspapers Still Get Delivered",
                    "url": "https://consensus.app/papers/details/w:a4f8c67f-5953-4c11-b38c-05aadba45d7d/?utm_source=claude_desktop",
                    "authors": "Alessandro De Marco et al.",
                    "year": 2018
                },
                {
                    "n": 165,
                    "title": "From COBOL to Business Rules, Extracting Business Rules from Legacy Code",
                    "url": "https://consensus.app/papers/details/w:47def382-9d89-40f4-b438-f76b752a39a0/?utm_source=claude_desktop",
                    "authors": "Harry Marsh Sneed et al.",
                    "year": 2019
                },
                {
                    "n": 166,
                    "title": "Cost‐driven software migration: An experience report",
                    "url": "https://consensus.app/papers/details/w:9ccc18de-6a7e-43dd-97ef-e0a968394601/?utm_source=claude_desktop",
                    "authors": "Harry Marsh Sneed et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What do legacy replacement requirements often copy?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-131",
            "claim": "Requirements for a system that replaces a legacy system often copy legacy features and the processes that the legacy system shaped, because analysts do little critical analysis and want to avoid the risk of organizational change.",
            "grade": "moderate",
            "boundary": "Public sector practitioners: one survey and a series of interviews in one dissertation.",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Digital Government Systems: Tackling The Legacy Problem Through A Game-Based Approach To Business Requirements Analysis",
                    "url": "https://consensus.app/papers/details/w:4d2458b7-abbb-40d4-bcc4-8bda41339f84/?utm_source=claude_desktop",
                    "authors": "Assia Alexandrova",
                    "year": 2018
                }
            ]
        }
    ],
    "What do most clients of deprecated elements do?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-71",
            "claim": "Most clients of a deprecated API element do not react to the deprecation and keep calling the deprecated element",
            "grade": "moderate",
            "boundary": "Java library clients on GitHub: 50 API consumers and 297,254 projects in the 2019 study, 25,357 clients of five Java APIs in the 2016 study",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "To react, or not to react: Patterns of reaction to API deprecation",
                    "url": "https://consensus.app/papers/details/w:28670ae1-064d-4b2b-86c2-6e456a01427d/?utm_source=claude_desktop",
                    "authors": "Anand Ashok Sawant et al.",
                    "year": 2019
                },
                {
                    "n": 78,
                    "title": "On the Reaction to Deprecation of 25,357 Clients of 4+1 Popular Java APIs",
                    "url": "https://consensus.app/papers/details/w:d01de296-0c7d-4cee-9861-e9c04fd38573/?utm_source=claude_desktop",
                    "authors": "Anand Ashok Sawant et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-87",
            "claim": "When a provider marks an API element deprecated or announces a shutdown date, its clients move off the element before it is removed",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 77,
                    "title": "To react, or not to react: Patterns of reaction to API deprecation",
                    "url": "https://consensus.app/papers/details/w:28670ae1-064d-4b2b-86c2-6e456a01427d/?utm_source=claude_desktop",
                    "authors": "Anand Ashok Sawant et al.",
                    "year": 2019
                },
                {
                    "n": 79,
                    "title": "When the Model Retires: An Empirical Study of LLM Migration in Open-Source Applications",
                    "url": "https://consensus.app/papers/details/w:bde228ae-903c-44a3-ba79-22e164b74ac2/?utm_source=claude_desktop",
                    "authors": "Hyungjin Lukas Kim",
                    "year": 2026
                }
            ]
        }
    ],
    "What do most such developers still want?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-74",
            "claim": "Mobile developers mostly call a web service through its official client library rather than a generic HTTP client, but most of them still want to modify the requests that the library builds",
            "grade": "moderate",
            "boundary": "500 popular Android apps, 15 services, and a survey of 51 Android developers (37.3 percent call request access mandatory, 47.1 percent call it appreciated)",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Empirical Study on REST APIs Usage in Android Mobile Applications",
                    "url": "https://consensus.app/papers/details/w:b4bccacb-bee9-46af-8097-a32a92dd0e3d/?utm_source=claude_desktop",
                    "authors": "Mohamed A. Oumaziz et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What do most timeout bugs fail to produce?": [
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
    "What do pipeline developers ask about most often?": [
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
    "What do practitioners report about application integration?": [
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
    "What do practitioners report about the batch-to-real-time move?": [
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
    "What do public API providers say about documentation?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-18",
            "claim": "Providers of public web APIs do not know the needs of their consumers and find documentation costly to create and maintain",
            "grade": "moderate",
            "boundary": "13 expert interviews",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Challenges of API Documentation from a Provider Perspective and Best Practices for Examples in Public Web API Documentation",
                    "url": "https://consensus.app/papers/details/w:4e6599cb-7610-48e3-98db-07f5daec34d4/?utm_source=claude_desktop",
                    "authors": "Gloria Bondel",
                    "year": 2022
                }
            ]
        }
    ],
    "What do release notes most often leave out?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-79",
            "claim": "Release notes are more likely to leave information out than to state it wrongly, and breaking changes are the information they most often miss",
            "grade": "moderate",
            "boundary": "1,731 and 1,529 release note issues on GitHub. A preprint on 49 Python audio packages found that notes named an estimated 4.3 percent of module removals",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Demystifying software release note issues on GitHub",
                    "url": "https://consensus.app/papers/details/w:d65af17c-86a2-454c-bba9-c3763aee6685/?utm_source=claude_desktop",
                    "authors": "Jianyu Wu et al.",
                    "year": 2022
                },
                {
                    "n": 94,
                    "title": "A comprehensive analysis of challenges and strategies for software release notes on GitHub",
                    "url": "https://consensus.app/papers/details/w:c7a9b6f2-f1ab-4edf-aa40-4c318825dabe/?utm_source=claude_desktop",
                    "authors": "Jianyu Wu et al.",
                    "year": 2024
                },
                {
                    "n": 95,
                    "title": "How Python Audio Libraries Change Across Releases: Module Structure and Documentation",
                    "url": "https://consensus.app/papers/details/w:5970c1ae-b92b-4a82-a5b8-e805c367e20f/?utm_source=claude_desktop",
                    "authors": "Mateusz Modrzejewski et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-90",
            "claim": "A release note lists every breaking change in the release",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 93,
                    "title": "Demystifying software release note issues on GitHub",
                    "url": "https://consensus.app/papers/details/w:d65af17c-86a2-454c-bba9-c3763aee6685/?utm_source=claude_desktop",
                    "authors": "Jianyu Wu et al.",
                    "year": 2022
                },
                {
                    "n": 95,
                    "title": "How Python Audio Libraries Change Across Releases: Module Structure and Documentation",
                    "url": "https://consensus.app/papers/details/w:5970c1ae-b92b-4a82-a5b8-e805c367e20f/?utm_source=claude_desktop",
                    "authors": "Mateusz Modrzejewski et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do studies find in ad hoc retry code?": [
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
    "What do studies of large systems find in retry wrappers?": [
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
    "What do studies of real retry issues report?": [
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
    "What do suppliers use information sharing to protect?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-158",
            "claim": "Buyers and suppliers in the same collaborative relationship value different things: buyers focus on relationship outcomes, and suppliers use information sharing and joint effort to safeguard their specific investments.",
            "grade": "moderate",
            "boundary": "Two separate surveys, one of buyers and one of suppliers, compared with invariance testing.",
            "role": "key",
            "sources": [
                {
                    "n": 200,
                    "title": "Examining supply chain relationships: Do buyer and supplier perspectives on collaborative relationships differ?",
                    "url": "https://consensus.app/papers/details/w:33b3eb19-b2cd-4f81-b2e6-eabd53caca5d/?utm_source=claude_desktop",
                    "authors": "Gilbert N. Nyaga et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What do user reports add to operator reports?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-194",
            "claim": "User reports of cloud failures capture the major failures that operators report on their own, and they also capture additional failures that operators do not report.",
            "grade": "moderate",
            "boundary": "12 cloud services over 16 months in 2019 and 2020, user reports from one aggregator, compared with operator reports.",
            "role": "key",
            "sources": [
                {
                    "n": 254,
                    "title": "Empirical Characterization of User Reports about Cloud Failures",
                    "url": "https://consensus.app/papers/details/w:8aeca78c-a7eb-4e43-9bb2-f52d9b5cea11/?utm_source=claude_desktop",
                    "authors": "Sacheendra Talluri et al.",
                    "year": 2021
                },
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
    "What documentation did such new exceptions usually get?": [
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
    "What does a large IT distance predict after acquisition?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-152",
            "claim": "A larger difference between the enterprise IT systems of an acquirer and its target predicts worse post-acquisition performance for the acquirer, and more so when the deal seeks operational synergies.",
            "grade": "moderate",
            "boundary": "US acquisitions over seven years. IT distance was measured from each firm's IT systems portfolio.",
            "role": "key",
            "sources": [
                {
                    "n": 189,
                    "title": "Does IT Matter to Acquisitions? The Impacts of IT Distance on Post-Acquisition Performance",
                    "url": "https://consensus.app/papers/details/w:085f61b3-e8f2-4689-b563-2b4404581ca0/?utm_source=claude_desktop",
                    "authors": "Kyung-Hee Lee et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does each new EDI partner usually bring?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-102",
            "claim": "An EDI standard does not fix one message format: each trading relationship negotiates its own subset and local meaning of the standard message, and the dominant partner usually decides it.",
            "grade": "moderate",
            "boundary": "Qualitative case analyses and standards analyses of EDI and EDIFACT, 1994 to 2000",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Binary trading relations and the limits of EDI standards: the Procrustean bed of standards",
                    "url": "https://consensus.app/papers/details/w:11fccaa6-b034-4eaf-aca0-c1200be9afb9/?utm_source=claude_desktop",
                    "authors": "Damsgaard et al.",
                    "year": 2000
                },
                {
                    "n": 127,
                    "title": "The pragmatics of electronic data interchange: The use of EDI will unify business procedures",
                    "url": "https://consensus.app/papers/details/w:2e4f6ca8-a687-4711-9492-56e8876b266d/?utm_source=claude_desktop",
                    "authors": "Horluck",
                    "year": 1994
                },
                {
                    "n": 128,
                    "title": "Meta Messages in Electronic Data Interchange (EDI)",
                    "url": "https://consensus.app/papers/details/w:1f0c06ad-8639-40b0-a79e-f07ff74080cd/?utm_source=claude_desktop",
                    "authors": "Huemer et al.",
                    "year": 1999
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-114",
            "claim": "Once both firms adopt one EDI standard such as X12 or EDIFACT, they can exchange documents without partner-specific mapping or agreement.",
            "grade": "folklore",
            "boundary": "Searched for and contradicted",
            "role": "distractor",
            "sources": [
                {
                    "n": 126,
                    "title": "Binary trading relations and the limits of EDI standards: the Procrustean bed of standards",
                    "url": "https://consensus.app/papers/details/w:11fccaa6-b034-4eaf-aca0-c1200be9afb9/?utm_source=claude_desktop",
                    "authors": "Damsgaard et al.",
                    "year": 2000
                },
                {
                    "n": 127,
                    "title": "The pragmatics of electronic data interchange: The use of EDI will unify business procedures",
                    "url": "https://consensus.app/papers/details/w:2e4f6ca8-a687-4711-9492-56e8876b266d/?utm_source=claude_desktop",
                    "authors": "Horluck",
                    "year": 1994
                }
            ]
        }
    ],
    "What does research link this practice to?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-45",
            "claim": "Integration failures in distributed development come from many factors, among them unclear assumptions about interfaces, informal changes to specifications and incompatible components that appear only at integration",
            "grade": "moderate",
            "boundary": "Literature review with an industrial survey",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Taxonomy of Factors Causing Integration Failure during Global Software Development",
                    "url": "https://consensus.app/papers/details/w:fad74102-3901-46c1-a014-5f3a4b082f66/?utm_source=claude_desktop",
                    "authors": "Atique Ahmad Zafar",
                    "year": 2017
                }
            ]
        }
    ],
    "What does that finding establish about cause?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-85",
            "claim": "Android apps with high user ratings use APIs that are less change-prone and fault-prone than the APIs used by low-rated apps",
            "grade": "moderate",
            "boundary": "5,848 free Android apps and a survey of 45 professional Android developers. A correlation, not a measured cause",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "The Impact of API Change- and Fault-Proneness on the User Ratings of Android Apps",
                    "url": "https://consensus.app/papers/details/w:d3874c14-f6cc-47cf-8030-e6c5b3f9880a/?utm_source=claude_desktop",
                    "authors": "Gabriele Bavota et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What does that indirect dependency do to provider reach?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-179",
            "claim": "Indirect dependencies, where a provider itself depends on another provider, amplify the reach of popular CDN and DNS providers by up to 25 times.",
            "grade": "moderate",
            "boundary": "Alexa top 100,000 websites, DNS, CDN and certificate revocation services only.",
            "role": "key",
            "sources": [
                {
                    "n": 233,
                    "title": "Analyzing Third Party Service Dependencies in Modern Web Services: Have We Learned from the Mirai-Dyn Incident?",
                    "url": "https://consensus.app/papers/details/w:47ea802c-0a04-4396-8c1c-dc0f8a32027e/?utm_source=claude_desktop",
                    "authors": "Aqsa Kashaf et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the lag evidence say about web APIs?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-75",
            "claim": "Clients lag far behind the latest releases of what they depend on: half of 806 Java projects updated a library more than 60 days after its release, and the median website used a JavaScript library version released about three years before the newest one",
            "grade": "strong",
            "boundary": "Open-source libraries in Maven, npm and 14 package managers, Android API clients, and 133,000 websites. Not measured for web APIs",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "An Empirical Study of Usages, Updates and Risks of Third-Party Libraries in Java Projects",
                    "url": "https://consensus.app/papers/details/w:8eac16c2-c962-4d68-9557-ca92265fd9c4/?utm_source=claude_desktop",
                    "authors": "Ying Wang et al.",
                    "year": 2020
                },
                {
                    "n": 84,
                    "title": "Thou Shalt Not Depend on Me: Analysing the Use of Outdated JavaScript Libraries on the Web",
                    "url": "https://consensus.app/papers/details/w:7c1873a5-4fd8-4f3f-99e7-3d2fdf249a83/?utm_source=claude_desktop",
                    "authors": "Tobias Lauinger et al.",
                    "year": 2017
                },
                {
                    "n": 85,
                    "title": "An Empirical Study of API Stability and Adoption in the Android Ecosystem",
                    "url": "https://consensus.app/papers/details/w:61f02845-7521-40d2-a72a-62dc6dcaa92b/?utm_source=claude_desktop",
                    "authors": "Tyler McDonnell et al.",
                    "year": 2013
                },
                {
                    "n": 86,
                    "title": "Technical Lag of Dependencies in Major Package Managers",
                    "url": "https://consensus.app/papers/details/w:9986cf77-8467-4bde-95df-997ca103fdeb/?utm_source=claude_desktop",
                    "authors": "Jacob Stringer et al.",
                    "year": 2020
                },
                {
                    "n": 87,
                    "title": "An Empirical Analysis of Technical Lag in npm Package Dependencies",
                    "url": "https://consensus.app/papers/details/w:d6dca29d-ac6e-462c-aa12-c1802f74669b/?utm_source=claude_desktop",
                    "authors": "Ahmed Zerouali et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the literature lack on modernization methods?": [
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
    "What drives analysts to copy legacy features?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-131",
            "claim": "Requirements for a system that replaces a legacy system often copy legacy features and the processes that the legacy system shaped, because analysts do little critical analysis and want to avoid the risk of organizational change.",
            "grade": "moderate",
            "boundary": "Public sector practitioners: one survey and a series of interviews in one dissertation.",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Digital Government Systems: Tackling The Legacy Problem Through A Game-Based Approach To Business Requirements Analysis",
                    "url": "https://consensus.app/papers/details/w:4d2458b7-abbb-40d4-bcc4-8bda41339f84/?utm_source=claude_desktop",
                    "authors": "Assia Alexandrova",
                    "year": 2018
                }
            ]
        }
    ],
    "What drives the client extra coordination costs here?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-165",
            "claim": "The client's extra costs for requirements, knowledge transfer, control and coordination are much higher when the outsourced work needs knowledge of the client's own processes and systems, and these costs come from knowledge gaps rather than vendor opportunism.",
            "grade": "moderate",
            "boundary": "Six software projects offshored to Indian vendors by one large German financial services firm. Vendor experience with related client projects reduced the costs but did not offset them.",
            "role": "key",
            "sources": [
                {
                    "n": 213,
                    "title": "Explaining Variations in Client Extra Costs between Software Projects Offshored to India1",
                    "url": "https://consensus.app/papers/details/w:24dafc41-05b6-44cf-bb6a-f4a66440ea5e/?utm_source=claude_desktop",
                    "authors": "Jens Dibbern et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "What drives the cost of reverse engineering?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-132",
            "claim": "The cost to reverse engineer or reengineer a legacy system grows with the size and complexity of the code, not with the number of business rules that the work recovers.",
            "grade": "moderate",
            "boundary": "One business rule extraction evaluation at BT, and one cost framework built from practical experience.",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "A method for the manual extraction of business rules from legacy source code",
                    "url": "https://consensus.app/papers/details/w:51d0263d-ae8e-4038-9e9d-f484da8139f8/?utm_source=claude_desktop",
                    "authors": "A.B. Earls et al.",
                    "year": 2002
                },
                {
                    "n": 161,
                    "title": "Economics of software re‐engineering",
                    "url": "https://consensus.app/papers/details/w:dcd9fd42-e298-4de6-b16c-a3e887281d48/?utm_source=claude_desktop",
                    "authors": "Harry Marsh Sneed",
                    "year": 1991
                }
            ]
        }
    ],
    "What drives the decision about a legacy system future?": [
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
    "What effect did coercive power have on supplier use?": [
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
    "What effects do most partition failures have?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-185",
            "claim": "Most failures caused by network partitions in widely used distributed systems have catastrophic effects such as data loss or broken locks, and most of them can be triggered by isolating a single node.",
            "grade": "moderate",
            "boundary": "136 failures in 25 open-source distributed systems, plus partial partition failures in 12 to 13 systems from the same research group.",
            "role": "key",
            "sources": [
                {
                    "n": 241,
                    "title": "An analysis of network-partitioning failures in cloud systems",
                    "url": "https://consensus.app/papers/details/w:6adc91db-2525-4251-bda8-d517f8fa479d/?utm_source=claude_desktop",
                    "authors": "Ahmed Alquraan et al.",
                    "year": 2018
                },
                {
                    "n": 242,
                    "title": "Partial Network Partitioning",
                    "url": "https://consensus.app/papers/details/w:9fd29dcd-10a4-400f-b78e-d9d423babd30/?utm_source=claude_desktop",
                    "authors": "Basil Alkhatib et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What else commonly holds back data sharing between firms?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-172",
            "claim": "Data sharing between organizations is held back by unclear data ownership, unclear responsibilities and decision rights, and the commercial sensitivity of the data, not only by technical barriers.",
            "grade": "moderate",
            "boundary": "14 expert interviews with a literature review, four cases of interorganizational data collaborations, and 16 firms in an automotive supply network.",
            "role": "key",
            "sources": [
                {
                    "n": 225,
                    "title": "Barriers to Data Sharing among Private Sector Organizations",
                    "url": "https://consensus.app/papers/details/w:1bf220e9-cc93-408c-8524-cedf03317d22/?utm_source=claude_desktop",
                    "authors": "Marcel Fassnacht et al.",
                    "year": 2023
                },
                {
                    "n": 226,
                    "title": "Modes of Governance in Inter-Organizational Data Collaborations",
                    "url": "https://consensus.app/papers/details/w:9b3899b1-44d2-4c25-bf65-b1623b7e05b8/?utm_source=claude_desktop",
                    "authors": "Tijs Adriaan Van Den Broek et al.",
                    "year": 2015
                },
                {
                    "n": 227,
                    "title": "The data sharing conundrum: revisiting established theory in the age of digital transformation",
                    "url": "https://consensus.app/papers/details/w:7f1c15f8-16b6-4ef2-8169-0a44d43c5cbd/?utm_source=claude_desktop",
                    "authors": "Giovanna Culot et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What evidence type backs the data cleansing advice?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-126",
            "claim": "Data quality determines the success of a data migration project, so data cleansing before the migration lowers its cost and risk.",
            "grade": "moderate",
            "boundary": "Survey of 25 large German and Swiss companies, plus business cases from practice.",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Without Data Quality, There Is No Data Migration",
                    "url": "https://consensus.app/papers/details/w:9f559bd6-d3ce-434a-a6d9-b8567514c9ca/?utm_source=claude_desktop",
                    "authors": "Otmane Azeroual et al.",
                    "year": 2021
                },
                {
                    "n": 154,
                    "title": "Data Quality as a Key Success Factor for Migration Projects",
                    "url": "https://consensus.app/papers/details/w:2befc2ab-5d44-4d4d-b274-b8d36502f475/?utm_source=claude_desktop",
                    "authors": "Delphine Clément et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "What explains outsourcing success more than contract terms?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-162",
            "claim": "In IT and business process outsourcing, relational factors such as trust, communication and knowledge sharing explain success more than contract terms do.",
            "grade": "moderate",
            "boundary": "A meta-analysis of 62 IT outsourcing studies and a survey of 335 business process outsourcing ventures from the client side. For joint innovation, a survey of 344 IT staff found that contract mechanisms mattered more.",
            "role": "key",
            "sources": [
                {
                    "n": 207,
                    "title": "THE CONTRIBUTION OF GOVERNANCE AND CAPABILITIES TO IT OUTSOURCING SUCCESS: A META-ANALYTIC STUDY",
                    "url": "https://consensus.app/papers/details/w:753ea7c3-150c-4fb8-bca9-a2366cfb81a8/?utm_source=claude_desktop",
                    "authors": "Jason Cohen et al.",
                    "year": 2022
                },
                {
                    "n": 208,
                    "title": "Hybrid Relational-Contractual Governance for Business Process Outsourcing",
                    "url": "https://consensus.app/papers/details/w:7c719dc8-a8f9-4358-8fe5-2165c7bfc4e1/?utm_source=claude_desktop",
                    "authors": "Arun Rai et al.",
                    "year": 2012
                },
                {
                    "n": 209,
                    "title": "Strategic innovation in IT outsourcing: Exploring the differential and interaction effects of contractual and relational governance mechanisms",
                    "url": "https://consensus.app/papers/details/w:2491fe56-b386-4d00-bf44-8de19ae590b4/?utm_source=claude_desktop",
                    "authors": "Johann J. Kranz",
                    "year": 2021
                }
            ]
        }
    ],
    "What failure do release note studies find most?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-79",
            "claim": "Release notes are more likely to leave information out than to state it wrongly, and breaking changes are the information they most often miss",
            "grade": "moderate",
            "boundary": "1,731 and 1,529 release note issues on GitHub. A preprint on 49 Python audio packages found that notes named an estimated 4.3 percent of module removals",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Demystifying software release note issues on GitHub",
                    "url": "https://consensus.app/papers/details/w:d65af17c-86a2-454c-bba9-c3763aee6685/?utm_source=claude_desktop",
                    "authors": "Jianyu Wu et al.",
                    "year": 2022
                },
                {
                    "n": 94,
                    "title": "A comprehensive analysis of challenges and strategies for software release notes on GitHub",
                    "url": "https://consensus.app/papers/details/w:c7a9b6f2-f1ab-4edf-aa40-4c318825dabe/?utm_source=claude_desktop",
                    "authors": "Jianyu Wu et al.",
                    "year": 2024
                },
                {
                    "n": 95,
                    "title": "How Python Audio Libraries Change Across Releases: Module Structure and Documentation",
                    "url": "https://consensus.app/papers/details/w:5970c1ae-b92b-4a82-a5b8-e805c367e20f/?utm_source=claude_desktop",
                    "authors": "Mateusz Modrzejewski et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What gap do tool studies of such specs report?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-73",
            "claim": "Developer-written OpenAPI specifications omit much of the behavior their APIs implement: across 15 open-source APIs they missed 228 endpoint methods, 2,795 parameters and 502 responses",
            "grade": "moderate",
            "boundary": "Open-source REST APIs. A second tool study found 6 to 27 documentation-implementation discrepancies in each of four open-source APIs",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Generating REST API Specifications through Static Analysis",
                    "url": "https://consensus.app/papers/details/w:b38c3c62-e540-45c3-ac62-2e9f78f5b06a/?utm_source=claude_desktop",
                    "authors": "Ruikai Huang et al.",
                    "year": 2024
                },
                {
                    "n": 81,
                    "title": "REFINE: REst From code and INferred Enhancement",
                    "url": "https://consensus.app/papers/details/w:1773ba2d-e295-4a47-90d1-d12e3ec7aff7/?utm_source=claude_desktop",
                    "authors": "André Mesquita Rincon et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What groups did the boundary spanner studies actually cover?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-169",
            "claim": "A boundary spanner integrates knowledge across groups better when the spanner knows who knows what in each group and acts proactively.",
            "grade": "moderate",
            "boundary": "457 engineering consultants in 22 business units of one organization, and 93 software project teams (496 people) in one Chinese technology firm. Both are groups inside one organization.",
            "role": "key",
            "sources": [
                {
                    "n": 221,
                    "title": "From Boundary Spanning to Intergroup Knowledge Integration: The Role of Boundary Spanners’ Metaknowledge and Proactivity",
                    "url": "https://consensus.app/papers/details/w:84f76186-f741-4a15-820a-02dc315a2f10/?utm_source=claude_desktop",
                    "authors": "Julija N. Mell et al.",
                    "year": 2022
                },
                {
                    "n": 222,
                    "title": "Enhancing Team Improvisation Through Boundary Spanners’ Metaknowledge: Evidence From IT Project Teams",
                    "url": "https://consensus.app/papers/details/w:24bad64a-231e-4344-b306-b4996149170a/?utm_source=claude_desktop",
                    "authors": "Suyang Ye et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What growth effect did internal-only APIs show?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-170",
            "claim": "Public firms that opened public APIs to third parties grew about 38.7 percent more over 16 years than similar firms that did not, while APIs used only for internal productivity showed no significant effect.",
            "grade": "moderate",
            "boundary": "US public firms from 2005, with difference-in-differences and synthetic control analysis. Part of the work was funded by API vendors. Public APIs also raised data breach risk.",
            "role": "key",
            "sources": [
                {
                    "n": 223,
                    "title": "How APIs Create Growth by Inverting the Firm",
                    "url": "https://consensus.app/papers/details/w:3815f7ab-dbaf-4b8d-8c7d-75cb2522dee1/?utm_source=claude_desktop",
                    "authors": "Seth G. Benzell et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What guidance did payment API consumers say was missing?": [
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
    "What happened in projects that used such update bots?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-80",
            "claim": "Automated dependency update pull requests make projects upgrade more often, but many of the pull requests are not merged: projects with them upgraded 1.6 times as often, and a third of their pull requests were merged",
            "grade": "moderate",
            "boundary": "7,470 GitHub projects in 2017. A Dependabot study found reduced technical lag after adoption, and 65.42 percent of Dependabot security pull requests in 2,904 JavaScript projects were accepted",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Can automated pull requests encourage software developers to upgrade out-of-date dependencies?",
                    "url": "https://consensus.app/papers/details/w:000d9430-38fa-4baf-b74f-bf39ab930370/?utm_source=claude_desktop",
                    "authors": "Samim Mirhosseini et al.",
                    "year": 2017
                },
                {
                    "n": 97,
                    "title": "Automating Dependency Updates in Practice: An Exploratory Study on GitHub Dependabot",
                    "url": "https://consensus.app/papers/details/w:e92449bd-3ac6-4b1f-8530-cbffdda5b9b9/?utm_source=claude_desktop",
                    "authors": "Runzhi He et al.",
                    "year": 2023
                },
                {
                    "n": 98,
                    "title": "On the Use of Dependabot Security Pull Requests",
                    "url": "https://consensus.app/papers/details/w:f457c568-145c-4b7c-9327-fb33b99ff3f8/?utm_source=claude_desktop",
                    "authors": "Mahmoud Alfadel et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What happened to development speed in those studied projects?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-167",
            "claim": "Coordination between client and vendor raises the quality of outsourced software but not the speed of its development.",
            "grade": "moderate",
            "boundary": "83 projects from nine Indian software firms, and 96 projects in the Indian software industry.",
            "role": "key",
            "sources": [
                {
                    "n": 217,
                    "title": "Coordination and Performance in Global Software Service Delivery: The Vendor's Perspective",
                    "url": "https://consensus.app/papers/details/w:def82921-fbf8-4bf1-bb52-7808185e88bb/?utm_source=claude_desktop",
                    "authors": "Anandasivam Gopal et al.",
                    "year": 2011
                },
                {
                    "n": 218,
                    "title": "Research Note, The Role of Organizational Controls and Boundary Spanning in Software Development Outsourcing: Implications for Project Performance",
                    "url": "https://consensus.app/papers/details/w:cf728535-84d1-45fe-bbe7-d9c60bb9dbb7/?utm_source=claude_desktop",
                    "authors": "Anandasivam Gopal et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What happened to e-invoicing between firms?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-110",
            "claim": "A mandate for electronic invoicing with government did not carry over to exchange between firms: B2B uptake stayed low in Slovenia after a 2015 public-sector mandate, and in Sweden 42 percent of firms sent e-invoices in 2016, more often firms with government clients.",
            "grade": "moderate",
            "boundary": "Surveys of 284 Slovenian organizations and about 1,500 Swedish firms",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "E-invoicing: A Catalyst for Digitalization and Sustainability",
                    "url": "https://consensus.app/papers/details/w:125e4a44-1d81-41f8-9a33-1a5d3afd32fc/?utm_source=claude_desktop",
                    "authors": "Bojanc et al.",
                    "year": 2024
                },
                {
                    "n": 140,
                    "title": "Use and intensity of electronic invoices in firms: The example of Sweden",
                    "url": "https://consensus.app/papers/details/w:f0875cff-5b96-4ed8-856f-7dd790cc26ed/?utm_source=claude_desktop",
                    "authors": "Hagsten et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What happened to the budgets of migrating banks?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-136",
            "claim": "Banks that moved systems to the cloud underestimated the migration cost and exceeded their budgets, and the management of dependencies between applications was the most underestimated cost.",
            "grade": "moderate",
            "boundary": "Ten international corporate banks.",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "The Banking Industry Underestimates Costs of Cloud Migrations",
                    "url": "https://consensus.app/papers/details/w:bb45d9d8-eaa4-41d0-a265-d4f8d28137e1/?utm_source=claude_desktop",
                    "authors": "Fadime Kaya et al.",
                    "year": 2020
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-144",
            "claim": "A move of a legacy system to the public cloud reliably lowers its running cost.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 176,
                    "title": "Reducing Friction in Cloud Migration of Services",
                    "url": "https://consensus.app/papers/details/w:dc90e524-03f5-45cf-9c3b-390eaae7993b/?utm_source=claude_desktop",
                    "authors": "Anders Sundelin et al.",
                    "year": 2025
                },
                {
                    "n": 73,
                    "title": "The Banking Industry Underestimates Costs of Cloud Migrations",
                    "url": "https://consensus.app/papers/details/w:bb45d9d8-eaa4-41d0-a265-d4f8d28137e1/?utm_source=claude_desktop",
                    "authors": "Fadime Kaya et al.",
                    "year": 2020
                },
                {
                    "n": 177,
                    "title": "Cloud Migration: A Case Study of Migrating an Enterprise IT System to IaaS",
                    "url": "https://consensus.app/papers/details/w:f91d04cb-c2f0-4838-806f-26f78dfb4888/?utm_source=claude_desktop",
                    "authors": "Ali Khajeh‐Hosseini et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "What happened to total retry load?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-192",
            "claim": "On one fintech webhook platform, retry behavior chosen by failure category kept delivery success at 99.35 percent while cutting total retry load by 68 percent and median recovery latency from 10 minutes to 1 minute.",
            "grade": "moderate",
            "boundary": "One platform, a replay simulation from about one million anonymized production webhook deliveries. The sender controls the retry policy.",
            "role": "key",
            "sources": [
                {
                    "n": 251,
                    "title": "Smarter Webhook Retries: Category-Aware Decision Logic for Large-Scale Delivery Platforms",
                    "url": "https://consensus.app/papers/details/w:bf25920c-5064-4837-95aa-cdde2e49753f/?utm_source=claude_desktop",
                    "authors": "Seema Shrikant",
                    "year": 2026
                },
                {
                    "n": 252,
                    "title": "Enhancing Retry Policies for Webhook Delivery in Fintech Platforms",
                    "url": "https://consensus.app/papers/details/w:0c2659a1-c39f-4d11-8a27-bdd00b8753b4/?utm_source=claude_desktop",
                    "authors": "Seema Shrikant",
                    "year": 2025
                }
            ]
        }
    ],
    "What happens if that provider goes down?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-178",
            "claim": "89 percent of the top 100,000 websites critically depend on a third-party DNS, CDN or certificate authority, and the top three providers of these services can affect 50 to 70 percent of them.",
            "grade": "moderate",
            "boundary": "Alexa top 100,000 websites, snapshots in 2016 and 2020. Critical dependence means that the site goes down if the one provider goes down.",
            "role": "key",
            "sources": [
                {
                    "n": 233,
                    "title": "Analyzing Third Party Service Dependencies in Modern Web Services: Have We Learned from the Mirai-Dyn Incident?",
                    "url": "https://consensus.app/papers/details/w:47ea802c-0a04-4396-8c1c-dc0f8a32027e/?utm_source=claude_desktop",
                    "authors": "Aqsa Kashaf et al.",
                    "year": 2020
                },
                {
                    "n": 234,
                    "title": "Oh, What a Fragile Web We Weave: Third-party Service Dependencies In Modern Webservices and Implications",
                    "url": "https://consensus.app/papers/details/w:66bf4f82-dee4-4994-99ed-6d5877172576/?utm_source=claude_desktop",
                    "authors": "Aqsa Kashaf et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What happens to results when error differs by source?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-94",
            "claim": "Linkage error biases the results computed on linked data, and the bias is largest when the error rate differs between the sources: in simulation the bias reached 112 percent when linkage error varied by hospital.",
            "grade": "moderate",
            "boundary": "Hospital admission and laboratory infection data from two hospitals, re-linked without unique identifiers, plus simulated data",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Evaluating bias due to data linkage error in electronic healthcare records",
                    "url": "https://consensus.app/papers/details/w:9fa9fbef-fe0b-4ffa-b87f-9c1455b7faa8/?utm_source=claude_desktop",
                    "authors": "Harron et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What happens to the call's response time?": [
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
    "What happens to total execution time?": [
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
    "What helps a spanner integrate knowledge across groups?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-169",
            "claim": "A boundary spanner integrates knowledge across groups better when the spanner knows who knows what in each group and acts proactively.",
            "grade": "moderate",
            "boundary": "457 engineering consultants in 22 business units of one organization, and 93 software project teams (496 people) in one Chinese technology firm. Both are groups inside one organization.",
            "role": "key",
            "sources": [
                {
                    "n": 221,
                    "title": "From Boundary Spanning to Intergroup Knowledge Integration: The Role of Boundary Spanners’ Metaknowledge and Proactivity",
                    "url": "https://consensus.app/papers/details/w:84f76186-f741-4a15-820a-02dc315a2f10/?utm_source=claude_desktop",
                    "authors": "Julija N. Mell et al.",
                    "year": 2022
                },
                {
                    "n": 222,
                    "title": "Enhancing Team Improvisation Through Boundary Spanners’ Metaknowledge: Evidence From IT Project Teams",
                    "url": "https://consensus.app/papers/details/w:24bad64a-231e-4344-b306-b4996149170a/?utm_source=claude_desktop",
                    "authors": "Suyang Ye et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What helps an outsourced software project go better?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-164",
            "claim": "An outsourced software project goes better when the client keeps its own knowledge of the technologies and when business and technical knowledge fit across client and vendor.",
            "grade": "moderate",
            "boundary": "205 US managers of outsourced IT projects, and 209 custom application development projects.",
            "role": "key",
            "sources": [
                {
                    "n": 211,
                    "title": "Client Peripheral Knowledge and Outsourcing Project Outcomes",
                    "url": "https://consensus.app/papers/details/w:4340862d-4e29-4b38-ad37-806c70fc4cf4/?utm_source=claude_desktop",
                    "authors": "Akhilesh Bajaj et al.",
                    "year": 2023
                },
                {
                    "n": 212,
                    "title": "Beyond the Black Box: Knowledge Overlaps in Software Outsourcing",
                    "url": "https://consensus.app/papers/details/w:0db1f9c6-3eb1-4dda-80d9-484d9313a315/?utm_source=claude_desktop",
                    "authors": "Amrit Tiwana",
                    "year": 2004
                }
            ]
        }
    ],
    "What helps post-merger systems integration succeed?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-154",
            "claim": "Post-merger information systems integration succeeds more often with good merger and integration planning, communication to the IS function, end-user involvement and an expert integration team.",
            "grade": "moderate",
            "boundary": "A survey of senior IS executives after US public mergers from 2004 to 2007, and a mixed-methods study of three large acquiring banks in Brazil.",
            "role": "key",
            "sources": [
                {
                    "n": 191,
                    "title": "Post-Merger Technology Integration: Influential Organization and Information Systems Factors",
                    "url": "https://consensus.app/papers/details/w:b649aa4a-4503-4221-ae85-aaad6bc0e0e3/?utm_source=claude_desktop",
                    "authors": "Gianilda A. Morsell et al.",
                    "year": 2009
                },
                {
                    "n": 192,
                    "title": "Relevant Factors in The Post-Merger Systems Integration and Information Technology in Brazilian Banks",
                    "url": "https://consensus.app/papers/details/w:13abb1b9-289c-465c-a4a5-d4b2158933a4/?utm_source=claude_desktop",
                    "authors": "Marcel Ginotti Pires et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What is a known cause of integration failure here?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-45",
            "claim": "Integration failures in distributed development come from many factors, among them unclear assumptions about interfaces, informal changes to specifications and incompatible components that appear only at integration",
            "grade": "moderate",
            "boundary": "Literature review with an industrial survey",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Taxonomy of Factors Causing Integration Failure during Global Software Development",
                    "url": "https://consensus.app/papers/details/w:fad74102-3901-46c1-a014-5f3a4b082f66/?utm_source=claude_desktop",
                    "authors": "Atique Ahmad Zafar",
                    "year": 2017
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
    "What is the status of that fault-tolerance explanation?": [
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
    "What kind of challenge dominates enterprise integration work?": [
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
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-40",
            "claim": "Integration is mainly a technical problem that the right middleware or integration tool solves",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [27], [28], [29] and [20]",
            "role": "distractor",
            "sources": []
        }
    ],
    "What kind of evidence links integration to performance?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-147",
            "claim": "Supply chain integration with customers and suppliers correlates positively and significantly with firm performance.",
            "grade": "strong",
            "boundary": "Meta-analyses of survey studies of manufacturing supply chains: 80 samples with 17,467 observations, and 170 prior studies. Correlational, not causal.",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "A Meta‐Analysis of Supply Chain Integration and Firm Performance",
                    "url": "https://consensus.app/papers/details/w:8a9b124d-df84-4ea3-a39e-b57df7ba0d46/?utm_source=claude_desktop",
                    "authors": "Rudolf Leuschner et al.",
                    "year": 2013
                },
                {
                    "n": 184,
                    "title": "Assessment of supply chain integration and performance relationships: A meta-analytic investigation of the literature",
                    "url": "https://consensus.app/papers/details/w:9143e30d-1718-4283-b6d0-8a471f909430/?utm_source=claude_desktop",
                    "authors": "Çiğdem Ataseven et al.",
                    "year": 2017
                },
                {
                    "n": 185,
                    "title": "Supply chain integration and firm financial performance: A meta-analysis of positional advantage mediation and moderating factors",
                    "url": "https://consensus.app/papers/details/w:28192408-4cc0-473a-9c89-ee450647e960/?utm_source=claude_desktop",
                    "authors": "Woojung Chang et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-173",
            "claim": "More supply chain integration always gives higher firm performance.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 228,
                    "title": "The Relationship Between Strategic Supply Chain Integration and Performance: A Meta‐Analytic Evaluation and Implications for Supply Chain Management Research",
                    "url": "https://consensus.app/papers/details/w:8add085f-2712-4f10-a5d4-dc88109d5753/?utm_source=claude_desktop",
                    "authors": "Alan W. Mackelprang et al.",
                    "year": 2014
                },
                {
                    "n": 229,
                    "title": "Re-evaluating supply chain integration and firm performance: linking operations strategy to supply chain strategy",
                    "url": "https://consensus.app/papers/details/w:357a6e6d-e063-49b2-b9b8-58f1cdbefc2a/?utm_source=claude_desktop",
                    "authors": "Frank Wiengarten et al.",
                    "year": 2019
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
    "What limits the evidence for that migration effort claim?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-120",
            "claim": "In case reports of legacy migration, the test and validation of functional equivalence, not the code conversion, took the largest share of the effort.",
            "grade": "moderate",
            "boundary": "Two case reports in finance and publishing, plus one industrial tool report. Self-reported effort.",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "COBOL to Java and Newspapers Still Get Delivered",
                    "url": "https://consensus.app/papers/details/w:a4f8c67f-5953-4c11-b38c-05aadba45d7d/?utm_source=claude_desktop",
                    "authors": "Alessandro De Marco et al.",
                    "year": 2018
                },
                {
                    "n": 143,
                    "title": "Validating a Migration When There Is No Legacy to Reconcile Against: A Reference-Value Gate for Consolidating Portfolios into a Bank's Valuation and Position Engine",
                    "url": "https://consensus.app/papers/details/w:205d0226-36f0-4305-b761-985070da289b/?utm_source=claude_desktop",
                    "authors": "Luiz Fernando Trinca",
                    "year": 2026
                },
                {
                    "n": 144,
                    "title": "Automated Testing of COBOL to Java Transformation",
                    "url": "https://consensus.app/papers/details/w:52d9cd3c-3496-4d0b-9923-21b285a04677/?utm_source=claude_desktop",
                    "authors": "Sandeep Hans et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What limits those mainframe API tool findings?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-138",
            "claim": "Exposing mainframe functions as APIs takes significant effort from experienced mainframe developers, and static analysis tools cut the API signature work from weeks to minutes and the refactoring effort by 15 to 50 percent.",
            "grade": "moderate",
            "boundary": "IBM-authored studies on GENAPP and industrial mainframe applications, with a qualitative survey of nine developers.",
            "role": "key",
            "sources": [
                {
                    "n": 168,
                    "title": "Enabling Communication via APIs for Mainframe Applications",
                    "url": "https://consensus.app/papers/details/w:643d2401-57d2-417e-96d4-b9eca4fe9cd7/?utm_source=claude_desktop",
                    "authors": "Vini Kanvar et al.",
                    "year": 2024
                },
                {
                    "n": 169,
                    "title": "Pattern-Guided Static Analysis for APIfication of COBOL Monoliths",
                    "url": "https://consensus.app/papers/details/w:39fbb2d5-be5e-4072-8fcd-44a917589fc1/?utm_source=claude_desktop",
                    "authors": "Vini Kanvar et al.",
                    "year": 2026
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
    "What main mocking challenge do developers report?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-187",
            "claim": "Developers report that keeping a mock's behavior compatible with the behavior of the real dependency is one of the main challenges of mocking.",
            "grade": "moderate",
            "boundary": "Three open-source projects and one industrial system, over 2,000 test dependencies, and a survey of more than 100 professionals.",
            "role": "key",
            "sources": [
                {
                    "n": 244,
                    "title": "To Mock or Not to Mock? An Empirical Study on Mocking Practices",
                    "url": "https://consensus.app/papers/details/w:283eb90a-aebe-4eb5-b2b4-545c866ace36/?utm_source=claude_desktop",
                    "authors": "Davide Spadini et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What main reason do developers give for not updating?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-81",
            "claim": "Developers name breaking changes and migration effort as their main reasons not to update a dependency",
            "grade": "moderate",
            "boundary": "Survey of 62 developers in [Mirhosseini], 25 interviews in [Pashchenko], and reasons reported in [Wang]. Open-source and enterprise library dependencies",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Can automated pull requests encourage software developers to upgrade out-of-date dependencies?",
                    "url": "https://consensus.app/papers/details/w:000d9430-38fa-4baf-b74f-bf39ab930370/?utm_source=claude_desktop",
                    "authors": "Samim Mirhosseini et al.",
                    "year": 2017
                },
                {
                    "n": 99,
                    "title": "A Qualitative Study of Dependency Management and Its Security Implications",
                    "url": "https://consensus.app/papers/details/w:77cb2cf5-2b30-43cb-8512-24ae231b5cd2/?utm_source=claude_desktop",
                    "authors": "Пащенко Иван Николаевич et al.",
                    "year": 2020
                },
                {
                    "n": 83,
                    "title": "An Empirical Study of Usages, Updates and Risks of Third-Party Libraries in Java Projects",
                    "url": "https://consensus.app/papers/details/w:8eac16c2-c962-4d68-9557-ca92265fd9c4/?utm_source=claude_desktop",
                    "authors": "Ying Wang et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What makes the API's latency differ between sites?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-189",
            "claim": "The availability and latency of popular web APIs vary with the geographic location of the client, during one measurement period, and between years.",
            "grade": "moderate",
            "boundary": "Popular public web APIs, two three-month geo-distributed benchmarks in 2015 and 2018 by one team.",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Benchmarking Web API Quality,  Revisited",
                    "url": "https://consensus.app/papers/details/w:1bd16b5c-7dc1-4fc6-8973-3122e5d6c9a3/?utm_source=claude_desktop",
                    "authors": "David Bermbach et al.",
                    "year": 2020
                },
                {
                    "n": 247,
                    "title": "Benchmarking Web API Quality",
                    "url": "https://consensus.app/papers/details/w:567262a5-13fd-4808-80b6-3d338ad8136f/?utm_source=claude_desktop",
                    "authors": "David Bermbach et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What median share of Java deprecations carry one?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-70",
            "claim": "Deprecation notices often name no replacement: only 45 percent of web APIs with deprecations suggest an alternative for every deprecated operation, and most announce deprecation in blogs or release notes rather than in the API response",
            "grade": "moderate",
            "boundary": "1,368 RESTful APIs in APIs.guru. Library projects do better but not fully: a median of 66.7 percent (Java) and 77.8 percent (C#) of deprecated elements carry a replacement message",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "A First Look at the Deprecation of RESTful APIs: An Empirical Study",
                    "url": "https://consensus.app/papers/details/w:e3cabd6d-61bd-47d0-a96a-9d566f2607e7/?utm_source=claude_desktop",
                    "authors": "Jerin Yasmin et al.",
                    "year": 2020
                },
                {
                    "n": 75,
                    "title": "On the use of replacement messages in API deprecation: An empirical study",
                    "url": "https://consensus.app/papers/details/w:f5dd11a3-280b-45ed-81ef-c936a66451c0/?utm_source=claude_desktop",
                    "authors": "Gleison Brito et al.",
                    "year": 2017
                },
                {
                    "n": 76,
                    "title": "API deprecation: a retrospective analysis and detection method for code examples on the web",
                    "url": "https://consensus.app/papers/details/w:f2daed06-2992-4f47-a8a9-338721c1585f/?utm_source=claude_desktop",
                    "authors": "Jing Zhou et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What model did that high-adoption country use?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-59",
            "claim": "The adoption of federated digital identifiers for patient health records stayed below 30 percent in most countries, and the one country with 90 percent adoption used an opt-out model",
            "grade": "moderate",
            "boundary": "Rapid review of 93 references across 11 countries",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "The Implementation of Federated Digital Identifiers in Health Care: Rapid Review",
                    "url": "https://consensus.app/papers/details/w:aad37ce7-0df7-464c-bf0c-6c3f7433de6c/?utm_source=claude_desktop",
                    "authors": "Karishini Ramamoorthi",
                    "year": 2024
                }
            ]
        }
    ],
    "What must the project settle before the technology?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-41",
            "claim": "Business integration must come before technology integration in an enterprise application integration project, and some custom adapter work is unavoidable when custom applications must connect",
            "grade": "moderate",
            "boundary": "One financial services case",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Investigating success factors in enterprise application integration: a case-driven analysis",
                    "url": "https://consensus.app/papers/details/w:c316e3ea-85a4-43c7-862b-60b4f66ace62/?utm_source=claude_desktop",
                    "authors": "Wing Lam",
                    "year": 2005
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
    "What operational benefit comes from the tools alone?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-150",
            "claim": "eBusiness technologies give no direct operational performance benefit, and their benefit comes through the supplier and customer integration that they support.",
            "grade": "moderate",
            "boundary": "One manufacturing survey with responses tied to one product, one major customer and one important supplier.",
            "role": "key",
            "sources": [
                {
                    "n": 187,
                    "title": "Impact of eBusiness technologies on operational performance: The role of production information integration in the supply chain",
                    "url": "https://consensus.app/papers/details/w:2b1aaa97-7e49-495f-beca-25223d0df249/?utm_source=claude_desktop",
                    "authors": "Sarv Devaraj et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "What pairs with code comprehension as a main maintenance challenge?": [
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
    "What partition test did those tests leave out?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-185",
            "claim": "Most failures caused by network partitions in widely used distributed systems have catastrophic effects such as data loss or broken locks, and most of them can be triggered by isolating a single node.",
            "grade": "moderate",
            "boundary": "136 failures in 25 open-source distributed systems, plus partial partition failures in 12 to 13 systems from the same research group.",
            "role": "key",
            "sources": [
                {
                    "n": 241,
                    "title": "An analysis of network-partitioning failures in cloud systems",
                    "url": "https://consensus.app/papers/details/w:6adc91db-2525-4251-bda8-d517f8fa479d/?utm_source=claude_desktop",
                    "authors": "Ahmed Alquraan et al.",
                    "year": 2018
                },
                {
                    "n": 242,
                    "title": "Partial Network Partitioning",
                    "url": "https://consensus.app/papers/details/w:9fd29dcd-10a4-400f-b78e-d9d423babd30/?utm_source=claude_desktop",
                    "authors": "Basil Alkhatib et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What practice went with higher FHIR compliance?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-98",
            "claim": "FHIR servers whose developers used validation and testing tools regularly were more compliant with the FHIR specification.",
            "grade": "moderate",
            "boundary": "Usage and result data from two testing tools, Crucible and Touchstone, for FHIR servers. Correlational",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Validation and Testing of Fast Healthcare Interoperability Resources Standards Compliance: Data Analysis",
                    "url": "https://consensus.app/papers/details/w:5f47656b-d8a7-48d7-8f79-cd3c63b5675d/?utm_source=claude_desktop",
                    "authors": "Walonoski et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What predicted both amount and quality of shared information?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-155",
            "claim": "Trust in a supply chain partner raises both the amount and the quality of the information that firms share with that partner.",
            "grade": "strong",
            "boundary": "Cross-sectional surveys of manufacturers and supply chain managers in the US, China and Taiwan. A network study of 32 production organizations found no direct effect of trust.",
            "role": "key",
            "sources": [
                {
                    "n": 193,
                    "title": "Accessing information sharing and information quality in supply chain management",
                    "url": "https://consensus.app/papers/details/w:5f07a71d-3a5c-47f4-8d67-9460188fad78/?utm_source=claude_desktop",
                    "authors": "Suhong Li et al.",
                    "year": 2006
                },
                {
                    "n": 194,
                    "title": "Implementing supply chain information integration in China: The role of institutional forces and trust⋆",
                    "url": "https://consensus.app/papers/details/w:e24c4db5-9485-4f17-acb0-c0bfac56d050/?utm_source=claude_desktop",
                    "authors": "Shaohan Cai et al.",
                    "year": 2009
                },
                {
                    "n": 195,
                    "title": "Effects of managerial ties and trust on supply chain information sharing and supplier opportunism",
                    "url": "https://consensus.app/papers/details/w:ee9e4ad5-95f6-46aa-8471-d19fbdedc217/?utm_source=claude_desktop",
                    "authors": "Zhiqiang Wang et al.",
                    "year": 2014
                },
                {
                    "n": 196,
                    "title": "How to facilitate inter-organizational knowledge sharing: The impact of trust",
                    "url": "https://consensus.app/papers/details/w:a6e807a4-2130-41e6-a43c-94fd8ead64e5/?utm_source=claude_desktop",
                    "authors": "Ying‐Hueih Chen et al.",
                    "year": 2014
                },
                {
                    "n": 197,
                    "title": "Information sharing antecedents in the supply chain: a dynamic network perspective",
                    "url": "https://consensus.app/papers/details/w:c236a67f-ebe1-471a-9247-68ea75009a1a/?utm_source=claude_desktop",
                    "authors": "Rasool Lavaei Adaryani et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What predicted EDI adoption intent more than benefits?": [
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
    "What predicted EDI implementation success in 201 firms?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-51",
            "claim": "Technical and organizational compatibility predict the implementation success of EDI",
            "grade": "moderate",
            "boundary": "201 firms in the United States",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Implementation of Electronic Data Interchange: An Innovation Diffusion Perspective",
                    "url": "https://consensus.app/papers/details/w:1e3fbb68-ac6c-4019-9e68-e48522662f42/?utm_source=claude_desktop",
                    "authors": "G. Prem Premkumar",
                    "year": 1994
                }
            ]
        }
    ],
    "What predicted information sharing better than IT enablers?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-156",
            "claim": "IT enablers did not predict how much information supply chain partners share or the quality of that information, while trust and shared vision did.",
            "grade": "moderate",
            "boundary": "One survey of 196 organizations, analyzed with multiple regression.",
            "role": "key",
            "sources": [
                {
                    "n": 193,
                    "title": "Accessing information sharing and information quality in supply chain management",
                    "url": "https://consensus.app/papers/details/w:5f07a71d-3a5c-47f4-8d67-9460188fad78/?utm_source=claude_desktop",
                    "authors": "Suhong Li et al.",
                    "year": 2006
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-175",
            "claim": "Digital connectivity between firms, such as a shared platform or a blockchain, can replace trust between partners.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 230,
                    "title": "Strategic supplier relationships and supply chain resilience: Is digital transformation that precludes trust beneficial?",
                    "url": "https://consensus.app/papers/details/w:e86ec9f3-b8e6-431b-b720-d7a5efd4de59/?utm_source=claude_desktop",
                    "authors": "Murtaza Faruquee et al.",
                    "year": 2021
                },
                {
                    "n": 231,
                    "title": "The impact of a blockchain platform on trust in established relationships: a case study of wine supply chains",
                    "url": "https://consensus.app/papers/details/w:5225deb5-17e7-48c7-b657-553269940c7a/?utm_source=claude_desktop",
                    "authors": "Mike Brookbanks et al.",
                    "year": 2022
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
    "What predicts this partner's intent to adopt more strongly?": [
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
    "What property do practitioners report of dispersed legacy applications?": [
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
    "What protected small suppliers from buyer opportunism?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-160",
            "claim": "When a buyer has a much stronger digital capability than its small supplier, the supplier becomes more dependent and more exposed to buyer opportunism, and only relational governance protects it.",
            "grade": "moderate",
            "boundary": "Survey of 125 Korean SME suppliers. Legal contracts did not suppress this opportunism.",
            "role": "key",
            "sources": [
                {
                    "n": 203,
                    "title": "The dark side of supply chain digitalisation: supplier-perceived digital capability asymmetry, buyer opportunism and governance",
                    "url": "https://consensus.app/papers/details/w:89f11fe9-7289-462f-af95-5932e9aade71/?utm_source=claude_desktop",
                    "authors": "Byung‐Gak Son et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-175",
            "claim": "Digital connectivity between firms, such as a shared platform or a blockchain, can replace trust between partners.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 230,
                    "title": "Strategic supplier relationships and supply chain resilience: Is digital transformation that precludes trust beneficial?",
                    "url": "https://consensus.app/papers/details/w:e86ec9f3-b8e6-431b-b720-d7a5efd4de59/?utm_source=claude_desktop",
                    "authors": "Murtaza Faruquee et al.",
                    "year": 2021
                },
                {
                    "n": 231,
                    "title": "The impact of a blockchain platform on trust in established relationships: a case study of wine supply chains",
                    "url": "https://consensus.app/papers/details/w:5225deb5-17e7-48c7-b657-553269940c7a/?utm_source=claude_desktop",
                    "authors": "Mike Brookbanks et al.",
                    "year": 2022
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
    "What raises supplier use of such systems better than orders?": [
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
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-48",
            "claim": "A dominant customer can make an integration succeed by an order to its partners to adopt it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [52] and [53]",
            "role": "distractor",
            "sources": []
        }
    ],
    "What raises the amount and quality of shared data?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-155",
            "claim": "Trust in a supply chain partner raises both the amount and the quality of the information that firms share with that partner.",
            "grade": "strong",
            "boundary": "Cross-sectional surveys of manufacturers and supply chain managers in the US, China and Taiwan. A network study of 32 production organizations found no direct effect of trust.",
            "role": "key",
            "sources": [
                {
                    "n": 193,
                    "title": "Accessing information sharing and information quality in supply chain management",
                    "url": "https://consensus.app/papers/details/w:5f07a71d-3a5c-47f4-8d67-9460188fad78/?utm_source=claude_desktop",
                    "authors": "Suhong Li et al.",
                    "year": 2006
                },
                {
                    "n": 194,
                    "title": "Implementing supply chain information integration in China: The role of institutional forces and trust⋆",
                    "url": "https://consensus.app/papers/details/w:e24c4db5-9485-4f17-acb0-c0bfac56d050/?utm_source=claude_desktop",
                    "authors": "Shaohan Cai et al.",
                    "year": 2009
                },
                {
                    "n": 195,
                    "title": "Effects of managerial ties and trust on supply chain information sharing and supplier opportunism",
                    "url": "https://consensus.app/papers/details/w:ee9e4ad5-95f6-46aa-8471-d19fbdedc217/?utm_source=claude_desktop",
                    "authors": "Zhiqiang Wang et al.",
                    "year": 2014
                },
                {
                    "n": 196,
                    "title": "How to facilitate inter-organizational knowledge sharing: The impact of trust",
                    "url": "https://consensus.app/papers/details/w:a6e807a4-2130-41e6-a43c-94fd8ead64e5/?utm_source=claude_desktop",
                    "authors": "Ying‐Hueih Chen et al.",
                    "year": 2014
                },
                {
                    "n": 197,
                    "title": "Information sharing antecedents in the supply chain: a dynamic network perspective",
                    "url": "https://consensus.app/papers/details/w:c236a67f-ebe1-471a-9247-68ea75009a1a/?utm_source=claude_desktop",
                    "authors": "Rasool Lavaei Adaryani et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What retry approach cut load on one fintech platform?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-192",
            "claim": "On one fintech webhook platform, retry behavior chosen by failure category kept delivery success at 99.35 percent while cutting total retry load by 68 percent and median recovery latency from 10 minutes to 1 minute.",
            "grade": "moderate",
            "boundary": "One platform, a replay simulation from about one million anonymized production webhook deliveries. The sender controls the retry policy.",
            "role": "key",
            "sources": [
                {
                    "n": 251,
                    "title": "Smarter Webhook Retries: Category-Aware Decision Logic for Large-Scale Delivery Platforms",
                    "url": "https://consensus.app/papers/details/w:bf25920c-5064-4837-95aa-cdde2e49753f/?utm_source=claude_desktop",
                    "authors": "Seema Shrikant",
                    "year": 2026
                },
                {
                    "n": 252,
                    "title": "Enhancing Retry Policies for Webhook Delivery in Fintech Platforms",
                    "url": "https://consensus.app/papers/details/w:0c2659a1-c39f-4d11-8a27-bdd00b8753b4/?utm_source=claude_desktop",
                    "authors": "Seema Shrikant",
                    "year": 2025
                }
            ]
        }
    ],
    "What risk do availability studies flag for such chains?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-82",
            "claim": "Public web APIs and web services go out of service at a substantial rate, and the applications built on them fail with them: almost one third of 3,649 published scientific web services were offline, and availability fell after the second year",
            "grade": "strong",
            "boundary": "Scientific web services (3,649 and 2,396 tools), a repeated benchmark of popular web APIs from 2015 to 2018, and the ProgrammableWeb catalog, where obsolescence accelerated after 2018",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "A snapshot of 3649 Web-based services published between 1994 and 2017 shows a decrease in availability after 2 years",
                    "url": "https://consensus.app/papers/details/w:ad0b210e-d1dd-4cae-958d-04dc7d2db04c/?utm_source=claude_desktop",
                    "authors": "Ágnes Ősz et al.",
                    "year": 2017
                },
                {
                    "n": 101,
                    "title": "On the lifetime of bioinformatics web services",
                    "url": "https://consensus.app/papers/details/w:4157509a-4fd0-40d6-ade1-9bdba6c29618/?utm_source=claude_desktop",
                    "authors": "Fabian Kern et al.",
                    "year": 2020
                },
                {
                    "n": 102,
                    "title": "Benchmarking Web API Quality,  Revisited",
                    "url": "https://consensus.app/papers/details/w:1bd16b5c-7dc1-4fc6-8973-3122e5d6c9a3/?utm_source=claude_desktop",
                    "authors": "David Bermbach et al.",
                    "year": 2020
                },
                {
                    "n": 103,
                    "title": "Data correction and evolution analysis of the ProgrammableWeb service ecosystem",
                    "url": "https://consensus.app/papers/details/w:6f6b4753-5d56-4df6-9f03-9b86935f02b8/?utm_source=claude_desktop",
                    "authors": "Mingyi Liu et al.",
                    "year": 2021
                },
                {
                    "n": 104,
                    "title": "A method for predicting service deprecation in service systems",
                    "url": "https://consensus.app/papers/details/w:7ad670ad-650d-46b3-ba55-06e5dad85e99/?utm_source=claude_desktop",
                    "authors": "Bofei Xia et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What risk do developers name for such mocks?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-187",
            "claim": "Developers report that keeping a mock's behavior compatible with the behavior of the real dependency is one of the main challenges of mocking.",
            "grade": "moderate",
            "boundary": "Three open-source projects and one industrial system, over 2,000 test dependencies, and a survey of more than 100 professionals.",
            "role": "key",
            "sources": [
                {
                    "n": 244,
                    "title": "To Mock or Not to Mock? An Empirical Study on Mocking Practices",
                    "url": "https://consensus.app/papers/details/w:283eb90a-aebe-4eb5-b2b4-545c866ace36/?utm_source=claude_desktop",
                    "authors": "Davide Spadini et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What risk does that typical figure hide?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-77",
            "claim": "The effort of a client migration is small in the typical case but has a long tail: a typical Python library migration changed about 8 lines, while some needed far larger changes",
            "grade": "moderate",
            "boundary": "335 Python library migrations in 311 repositories. LLM model retirements show the same shape: a median of 6 added lines for prompt-only apps and nearly 700 for fine-tuned ones (preprint)",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Characterizing Python Library Migrations",
                    "url": "https://consensus.app/papers/details/w:12914fa7-17a6-4f3a-be92-b29f5e07280b/?utm_source=claude_desktop",
                    "authors": "Mohayeminul Islam et al.",
                    "year": 2024
                },
                {
                    "n": 79,
                    "title": "When the Model Retires: An Empirical Study of LLM Migration in Open-Source Applications",
                    "url": "https://consensus.app/papers/details/w:bde228ae-903c-44a3-ba79-22e164b74ac2/?utm_source=claude_desktop",
                    "authors": "Hyungjin Lukas Kim",
                    "year": 2026
                }
            ]
        }
    ],
    "What setup triggers most partition failures?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-185",
            "claim": "Most failures caused by network partitions in widely used distributed systems have catastrophic effects such as data loss or broken locks, and most of them can be triggered by isolating a single node.",
            "grade": "moderate",
            "boundary": "136 failures in 25 open-source distributed systems, plus partial partition failures in 12 to 13 systems from the same research group.",
            "role": "key",
            "sources": [
                {
                    "n": 241,
                    "title": "An analysis of network-partitioning failures in cloud systems",
                    "url": "https://consensus.app/papers/details/w:6adc91db-2525-4251-bda8-d517f8fa479d/?utm_source=claude_desktop",
                    "authors": "Ahmed Alquraan et al.",
                    "year": 2018
                },
                {
                    "n": 242,
                    "title": "Partial Network Partitioning",
                    "url": "https://consensus.app/papers/details/w:9fd29dcd-10a4-400f-b78e-d9d423babd30/?utm_source=claude_desktop",
                    "authors": "Basil Alkhatib et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What share consistently bump major for breaking changes?": [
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
    "What share had encounters in FHIR?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-108",
            "claim": "The same patients' records delivered through two standards differed widely: for 29,512 participants with both FHIR and OMOP data, only 15.9 percent of visit dates appeared in both, and 1.5 percent had encounters in FHIR against 97 percent in OMOP.",
            "grade": "moderate",
            "boundary": "All of Us Research Program, EHR data in OMOP from enrolled sites and FHIR from patient-mediated pulls",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "A comparison of Fast Healthcare Interoperability Resources and Observational Medical Mutcomes Partnership electronic health record data within the All of Us Research Program",
                    "url": "https://consensus.app/papers/details/w:0296f618-a5e0-4231-9a21-8eb07771aef9/?utm_source=claude_desktop",
                    "authors": "Patterson et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share integrate it through a third-party broker?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-58",
            "claim": "About 25 percent of websites with single sign-on integrate it through a third-party broker",
            "grade": "moderate",
            "boundary": "One large web measurement",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "“Only as Strong as the Weakest Link”: On the Security of Brokered Single Sign-On on the Web",
                    "url": "https://consensus.app/papers/details/w:e97ad9bf-d4f2-4ada-9855-23a6ff386787/?utm_source=claude_desktop",
                    "authors": "Tommaso Innocenti",
                    "year": 2025
                }
            ]
        }
    ],
    "What share migrated late given a one-year notice?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-72",
            "claim": "Most client migrations away from a retired hosted API version land after the shutdown date: an estimated 82 percent of migrations from retired LLM models were committed after the application had started failing",
            "grade": "moderate",
            "boundary": "Preprint. 5,139 migration commits in GitHub repositories, retirements of OpenAI, Anthropic and Google models, 2024 to 2026. The share fell to 13 percent for a one-year notice",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "When the Model Retires: An Empirical Study of LLM Migration in Open-Source Applications",
                    "url": "https://consensus.app/papers/details/w:bde228ae-903c-44a3-ba79-22e164b74ac2/?utm_source=claude_desktop",
                    "authors": "Hyungjin Lukas Kim",
                    "year": 2026
                }
            ]
        }
    ],
    "What share named vendor platforms as a barrier?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-27",
            "claim": "Barriers to exchange remain after organizations join an exchange: 82 percent of South Carolina hospitals took part in 2020, and 65 percent named adapting to different vendor platforms as a barrier",
            "grade": "moderate",
            "boundary": "69 hospitals in one state, 2014 to 2020",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Successes and Barriers of Health Information Exchange Participation Across Hospitals in South Carolina From 2014 to 2020: Longitudinal Observational Study",
                    "url": "https://consensus.app/papers/details/w:ade48199-f5af-4328-8765-da1b4a141c56/?utm_source=claude_desktop",
                    "authors": "Zhong Li",
                    "year": 2023
                }
            ]
        }
    ],
    "What share of academic methods were judged industrially unfit?": [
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
    "What share of automated Maven updates broke the client?": [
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
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-88",
            "claim": "Most dependency updates break the client, so it is safer not to update",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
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
                },
                {
                    "n": 98,
                    "title": "On the Use of Dependabot Security Pull Requests",
                    "url": "https://consensus.app/papers/details/w:f457c568-145c-4b7c-9327-fb33b99ff3f8/?utm_source=claude_desktop",
                    "authors": "Mahmoud Alfadel et al.",
                    "year": 2021
                },
                {
                    "n": 87,
                    "title": "An Empirical Analysis of Technical Lag in npm Package Dependencies",
                    "url": "https://consensus.app/papers/details/w:d6dca29d-ac6e-462c-aa12-c1802f74669b/?utm_source=claude_desktop",
                    "authors": "Ahmed Zerouali et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What share of clients did breaking changes actually impact?": [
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
    "What share of dependent packages did such breaks affect?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-78",
            "claim": "Clients recover from about half of the breaking changes that hit them without a code change, most often by moving to another version of the provider",
            "grade": "moderate",
            "boundary": "npm packages whose builds broke after a non-major dependency update. About 12 percent of dependent packages were affected",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "I Depended on You and You Broke Me: An Empirical Study of Manifesting Breaking Changes in Client Packages",
                    "url": "https://consensus.app/papers/details/w:c55c2407-c46d-4c5c-9469-32eb5f043b2a/?utm_source=claude_desktop",
                    "authors": "Daniel Venturini et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What share of deprecated web API operations end up removed?": [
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
    "What share of exception bugs had non-semantic triggers?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-184",
            "claim": "In six cloud systems, 74 percent of exception-handling bugs affected availability or data integrity, and 54 percent were triggered by non-semantic conditions such as network errors.",
            "grade": "moderate",
            "boundary": "210 exception bugs in Cassandra, HBase, HDFS, Hadoop MapReduce, YARN and ZooKeeper.",
            "role": "key",
            "sources": [
                {
                    "n": 240,
                    "title": "Understanding Exception-Related Bugs in Large-Scale Cloud Systems",
                    "url": "https://consensus.app/papers/details/w:2dd2a833-0238-4fc8-a137-0b60cc931fa0/?utm_source=claude_desktop",
                    "authors": "Haicheng Chen et al.",
                    "year": 2019
                },
                {
                    "n": 239,
                    "title": "Simple Testing Can Prevent Most Critical Failures --- An Analysis of Production Failures in Distributed Data-intensive Systems",
                    "url": "https://consensus.app/papers/details/w:9fce2712-31e7-4196-acd0-d42dbd663da8/?utm_source=claude_desktop",
                    "authors": "Ding Yuan et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What share of exception bugs hit availability or integrity?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-184",
            "claim": "In six cloud systems, 74 percent of exception-handling bugs affected availability or data integrity, and 54 percent were triggered by non-semantic conditions such as network errors.",
            "grade": "moderate",
            "boundary": "210 exception bugs in Cassandra, HBase, HDFS, Hadoop MapReduce, YARN and ZooKeeper.",
            "role": "key",
            "sources": [
                {
                    "n": 240,
                    "title": "Understanding Exception-Related Bugs in Large-Scale Cloud Systems",
                    "url": "https://consensus.app/papers/details/w:2dd2a833-0238-4fc8-a137-0b60cc931fa0/?utm_source=claude_desktop",
                    "authors": "Haicheng Chen et al.",
                    "year": 2019
                },
                {
                    "n": 239,
                    "title": "Simple Testing Can Prevent Most Critical Failures --- An Analysis of Production Failures in Distributed Data-intensive Systems",
                    "url": "https://consensus.app/papers/details/w:9fce2712-31e7-4196-acd0-d42dbd663da8/?utm_source=claude_desktop",
                    "authors": "Ding Yuan et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What share of framework breaking changes were refactorings?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-76",
            "claim": "Most library changes that break clients are refactorings or come from new features, simplification and maintainability, not from bug fixes",
            "grade": "moderate",
            "boundary": "Four frameworks and one library (over 80 percent refactorings), a field study of 61 Java libraries with developer answers, and 381 npm projects (redundancy, naming and API design as reasons)",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "How do APIs evolve? A story of refactoring",
                    "url": "https://consensus.app/papers/details/w:20c78703-17dd-479d-b337-15497d2ccd11/?utm_source=claude_desktop",
                    "authors": "Danny Dig et al.",
                    "year": 2006
                },
                {
                    "n": 89,
                    "title": "You broke my code: understanding the motivations for breaking changes in APIs",
                    "url": "https://consensus.app/papers/details/w:b25e90e5-f424-4e80-95fb-4babd6175e69/?utm_source=claude_desktop",
                    "authors": "Aline Brito et al.",
                    "year": 2019
                },
                {
                    "n": 90,
                    "title": "Toward Better Comprehension of Breaking Changes in the NPM Ecosystem",
                    "url": "https://consensus.app/papers/details/w:a3302897-9162-4770-9ea6-63c80cf7d815/?utm_source=claude_desktop",
                    "authors": "Dezhen Kong et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of Maven Central releases break something?": [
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
    "What share of npm breaks shipped in minor or patch?": [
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
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-03",
            "claim": "A dependency that follows semantic versioning will not break its client in a minor or patch upgrade",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [1], [5] and [6]. A systematic review names the failure of semantic versioning as a trust mechanism as an open challenge [7]",
            "role": "distractor",
            "sources": []
        }
    ],
    "What share of pipeline data issues trace to types?": [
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
    "What share of popular sites do three providers serve?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-180",
            "claim": "Across vantage points in 50 countries, three third-party providers serve on average about 92 percent of popular websites, and critical dependence on a single provider ranges from 5 to 60 percent by country.",
            "grade": "moderate",
            "boundary": "Regional top 500 websites in 50 countries, DNS, CDN and certificate authority only.",
            "role": "key",
            "sources": [
                {
                    "n": 235,
                    "title": "Each at its Own Pace: Third-Party Dependency and Centralization Around the World",
                    "url": "https://consensus.app/papers/details/w:d48096d9-855c-49bd-a8c8-e470c0f6f4d0/?utm_source=claude_desktop",
                    "authors": "Rashna Kumar et al.",
                    "year": 2023
                },
                {
                    "n": 236,
                    "title": "A First Look at Third-Party Service Dependencies of Web Services in Africa",
                    "url": "https://consensus.app/papers/details/w:93f751a4-9509-44e0-b329-dc699d4ec027/?utm_source=claude_desktop",
                    "authors": "Aqsa Kashaf et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What share of processes involved non-technical governance roles?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-129",
            "claim": "In a government data migration, non-technical data governance roles took part in 65 percent of the migration processes, so most data quality work in the migration was not technical.",
            "grade": "moderate",
            "boundary": "One central government case in Indonesia.",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "The role of data governance in a high-level approach of data migration to open data",
                    "url": "https://consensus.app/papers/details/w:b3974719-6a1c-4191-ac84-36be31d417d1/?utm_source=claude_desktop",
                    "authors": "Alivia Yulfitri et al.",
                    "year": 2024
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
    "What share of such published services were found offline?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-82",
            "claim": "Public web APIs and web services go out of service at a substantial rate, and the applications built on them fail with them: almost one third of 3,649 published scientific web services were offline, and availability fell after the second year",
            "grade": "strong",
            "boundary": "Scientific web services (3,649 and 2,396 tools), a repeated benchmark of popular web APIs from 2015 to 2018, and the ProgrammableWeb catalog, where obsolescence accelerated after 2018",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "A snapshot of 3649 Web-based services published between 1994 and 2017 shows a decrease in availability after 2 years",
                    "url": "https://consensus.app/papers/details/w:ad0b210e-d1dd-4cae-958d-04dc7d2db04c/?utm_source=claude_desktop",
                    "authors": "Ágnes Ősz et al.",
                    "year": 2017
                },
                {
                    "n": 101,
                    "title": "On the lifetime of bioinformatics web services",
                    "url": "https://consensus.app/papers/details/w:4157509a-4fd0-40d6-ade1-9bdba6c29618/?utm_source=claude_desktop",
                    "authors": "Fabian Kern et al.",
                    "year": 2020
                },
                {
                    "n": 102,
                    "title": "Benchmarking Web API Quality,  Revisited",
                    "url": "https://consensus.app/papers/details/w:1bd16b5c-7dc1-4fc6-8973-3122e5d6c9a3/?utm_source=claude_desktop",
                    "authors": "David Bermbach et al.",
                    "year": 2020
                },
                {
                    "n": 103,
                    "title": "Data correction and evolution analysis of the ProgrammableWeb service ecosystem",
                    "url": "https://consensus.app/papers/details/w:6f6b4753-5d56-4df6-9f03-9b86935f02b8/?utm_source=claude_desktop",
                    "authors": "Mingyi Liu et al.",
                    "year": 2021
                },
                {
                    "n": 104,
                    "title": "A method for predicting service deprecation in service systems",
                    "url": "https://consensus.app/papers/details/w:7ad670ad-650d-46b3-ba55-06e5dad85e99/?utm_source=claude_desktop",
                    "authors": "Bofei Xia et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What share of Swedish firms sent e-invoices?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-110",
            "claim": "A mandate for electronic invoicing with government did not carry over to exchange between firms: B2B uptake stayed low in Slovenia after a 2015 public-sector mandate, and in Sweden 42 percent of firms sent e-invoices in 2016, more often firms with government clients.",
            "grade": "moderate",
            "boundary": "Surveys of 284 Slovenian organizations and about 1,500 Swedish firms",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "E-invoicing: A Catalyst for Digitalization and Sustainability",
                    "url": "https://consensus.app/papers/details/w:125e4a44-1d81-41f8-9a33-1a5d3afd32fc/?utm_source=claude_desktop",
                    "authors": "Bojanc et al.",
                    "year": 2024
                },
                {
                    "n": 140,
                    "title": "Use and intensity of electronic invoices in firms: The example of Sweden",
                    "url": "https://consensus.app/papers/details/w:f0875cff-5b96-4ed8-856f-7dd790cc26ed/?utm_source=claude_desktop",
                    "authors": "Hagsten et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What share of tests did the rule-based translator pass?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-119",
            "claim": "On a benchmark of small COBOL programs, a rule-based COBOL-to-Java translator had the highest functional correctness, 86.4 percent of tests passed, but its output was verbose and hard to maintain, and LLM translators were less correct.",
            "grade": "moderate",
            "boundary": "326 small open source programs. Tools available in 2026. Enterprise programs were not tested.",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Towards Fully Automated COBOL-to-Java Translation",
                    "url": "https://consensus.app/papers/details/w:09894a2c-272f-4468-8936-a52c7d963ba8/?utm_source=claude_desktop",
                    "authors": "Joanna Abraham et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of the bot pull requests got merged?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-80",
            "claim": "Automated dependency update pull requests make projects upgrade more often, but many of the pull requests are not merged: projects with them upgraded 1.6 times as often, and a third of their pull requests were merged",
            "grade": "moderate",
            "boundary": "7,470 GitHub projects in 2017. A Dependabot study found reduced technical lag after adoption, and 65.42 percent of Dependabot security pull requests in 2,904 JavaScript projects were accepted",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Can automated pull requests encourage software developers to upgrade out-of-date dependencies?",
                    "url": "https://consensus.app/papers/details/w:000d9430-38fa-4baf-b74f-bf39ab930370/?utm_source=claude_desktop",
                    "authors": "Samim Mirhosseini et al.",
                    "year": 2017
                },
                {
                    "n": 97,
                    "title": "Automating Dependency Updates in Practice: An Exploratory Study on GitHub Dependabot",
                    "url": "https://consensus.app/papers/details/w:e92449bd-3ac6-4b1f-8530-cbffdda5b9b9/?utm_source=claude_desktop",
                    "authors": "Runzhi He et al.",
                    "year": 2023
                },
                {
                    "n": 98,
                    "title": "On the Use of Dependabot Security Pull Requests",
                    "url": "https://consensus.app/papers/details/w:f457c568-145c-4b7c-9327-fb33b99ff3f8/?utm_source=claude_desktop",
                    "authors": "Mahmoud Alfadel et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What share of the sampled charts were discordant?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-127",
            "claim": "A migration of 13,000 patient records that was judged high in integrity still left 7.8 percent of sampled charts discordant, mostly from missing or wrongly entered data.",
            "grade": "moderate",
            "boundary": "One genetics family history database moved between two commercial tools. 461 charts reviewed.",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "Lessons learned in migrating from one commercial genetics clinical decision-making tool to another: Assessment of data integrity and utilization",
                    "url": "https://consensus.app/papers/details/w:e8529617-b435-4e98-a5e3-389021cea918/?utm_source=claude_desktop",
                    "authors": "Calvin Le et al.",
                    "year": 2024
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
    "What share of those breaks came in non-major updates?": [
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
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-03",
            "claim": "A dependency that follows semantic versioning will not break its client in a minor or patch upgrade",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [1], [5] and [6]. A systematic review names the failure of semantic versioning as a trust mechanism as an open challenge [7]",
            "role": "distractor",
            "sources": []
        }
    ],
    "What share of timeout bugs give misleading messages?": [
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
    "What share of top sites can the top three affect?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-178",
            "claim": "89 percent of the top 100,000 websites critically depend on a third-party DNS, CDN or certificate authority, and the top three providers of these services can affect 50 to 70 percent of them.",
            "grade": "moderate",
            "boundary": "Alexa top 100,000 websites, snapshots in 2016 and 2020. Critical dependence means that the site goes down if the one provider goes down.",
            "role": "key",
            "sources": [
                {
                    "n": 233,
                    "title": "Analyzing Third Party Service Dependencies in Modern Web Services: Have We Learned from the Mirai-Dyn Incident?",
                    "url": "https://consensus.app/papers/details/w:47ea802c-0a04-4396-8c1c-dc0f8a32027e/?utm_source=claude_desktop",
                    "authors": "Aqsa Kashaf et al.",
                    "year": 2020
                },
                {
                    "n": 234,
                    "title": "Oh, What a Fragile Web We Weave: Third-party Service Dependencies In Modern Webservices and Implications",
                    "url": "https://consensus.app/papers/details/w:66bf4f82-dee4-4994-99ed-6d5877172576/?utm_source=claude_desktop",
                    "authors": "Aqsa Kashaf et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What share of top websites critically depend on such providers?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-178",
            "claim": "89 percent of the top 100,000 websites critically depend on a third-party DNS, CDN or certificate authority, and the top three providers of these services can affect 50 to 70 percent of them.",
            "grade": "moderate",
            "boundary": "Alexa top 100,000 websites, snapshots in 2016 and 2020. Critical dependence means that the site goes down if the one provider goes down.",
            "role": "key",
            "sources": [
                {
                    "n": 233,
                    "title": "Analyzing Third Party Service Dependencies in Modern Web Services: Have We Learned from the Mirai-Dyn Incident?",
                    "url": "https://consensus.app/papers/details/w:47ea802c-0a04-4396-8c1c-dc0f8a32027e/?utm_source=claude_desktop",
                    "authors": "Aqsa Kashaf et al.",
                    "year": 2020
                },
                {
                    "n": 234,
                    "title": "Oh, What a Fragile Web We Weave: Third-party Service Dependencies In Modern Webservices and Implications",
                    "url": "https://consensus.app/papers/details/w:66bf4f82-dee4-4994-99ed-6d5877172576/?utm_source=claude_desktop",
                    "authors": "Aqsa Kashaf et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What share removed operations with no prior warning?": [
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
    "What share showed issues in central checks?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-103",
            "claim": "Data that partners deliver in a common data model still varies in quality from site to site, and central checks across all partners find problems that each partner's local conformance checks miss: 37 of 56 contributing sites (66 percent) showed issues.",
            "grade": "moderate",
            "boundary": "US clinical research networks: N3C with 56 data partners and 4 common data models, and a PCORnet network with 13 sites in 8 states",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Synergies between centralized and federated approaches to data quality: a report from the national COVID cohort collaborative",
                    "url": "https://consensus.app/papers/details/w:0311f084-9bc6-497f-beaf-e2892e79a257/?utm_source=claude_desktop",
                    "authors": "Pfaff et al.",
                    "year": 2021
                },
                {
                    "n": 130,
                    "title": "Electronic health record data quality variability across a multistate clinical research network",
                    "url": "https://consensus.app/papers/details/w:e0eb7581-81a6-411f-9c35-8db74cb4face/?utm_source=claude_desktop",
                    "authors": "Mohamed et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-112",
            "claim": "Data that passes the schema or common data model conformance checks at the sending partner is correct when it arrives.",
            "grade": "folklore",
            "boundary": "Searched for and contradicted",
            "role": "distractor",
            "sources": [
                {
                    "n": 129,
                    "title": "Synergies between centralized and federated approaches to data quality: a report from the national COVID cohort collaborative",
                    "url": "https://consensus.app/papers/details/w:0311f084-9bc6-497f-beaf-e2892e79a257/?utm_source=claude_desktop",
                    "authors": "Pfaff et al.",
                    "year": 2021
                },
                {
                    "n": 131,
                    "title": "A longitudinal analysis of data quality in a large pediatric data research network",
                    "url": "https://consensus.app/papers/details/w:26ee8492-e0d9-4b58-ac3d-5675e8fd9635/?utm_source=claude_desktop",
                    "authors": "Khare et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What share traced to transformation into the model?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-104",
            "claim": "Most data quality issues found in data submitted by network partners came from the source data itself (83 percent), not from errors in the transformation into the common model (9 percent).",
            "grade": "moderate",
            "boundary": "PEDSnet, a pediatric research network of children's hospitals, 850 annotated issues in one submission cycle, 2,182 issues over 18 months",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "A longitudinal analysis of data quality in a large pediatric data research network",
                    "url": "https://consensus.app/papers/details/w:26ee8492-e0d9-4b58-ac3d-5675e8fd9635/?utm_source=claude_desktop",
                    "authors": "Khare et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What share were probably obsolete when first posted?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-84",
            "claim": "Obsolete answers on Stack Overflow are rarely corrected: only 20.5 percent of observed obsolete answers were ever updated, and 58.4 percent were probably obsolete when first posted",
            "grade": "moderate",
            "boundary": "Stack Overflow answers. A survey of 201 high-reputation answerers found that 20 percent of those told about outdated code rarely or never fix it, and outdated snippets persist in 2,109 GitHub projects",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "An Empirical Study of Obsolete Answers on Stack Overflow",
                    "url": "https://consensus.app/papers/details/w:b83f1300-cb5f-42d0-ada6-0d71107405fa/?utm_source=claude_desktop",
                    "authors": "Haoxiang Zhang et al.",
                    "year": 2019
                },
                {
                    "n": 106,
                    "title": "Toxic Code Snippets on Stack Overflow",
                    "url": "https://consensus.app/papers/details/w:f7612f27-468d-47b8-9247-fdd178e80574/?utm_source=claude_desktop",
                    "authors": "Chaiyong Ragkhitwetsagul et al.",
                    "year": 2019
                },
                {
                    "n": 107,
                    "title": "Measuring the Effects of Stack Overflow Code Snippet Evolution on Open-Source Software Security",
                    "url": "https://consensus.app/papers/details/w:9a25e232-e1ea-4ab6-af13-13fc75d39b8f/?utm_source=claude_desktop",
                    "authors": "Alfusainey Jallow et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What surfaces only when the components are joined?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-45",
            "claim": "Integration failures in distributed development come from many factors, among them unclear assumptions about interfaces, informal changes to specifications and incompatible components that appear only at integration",
            "grade": "moderate",
            "boundary": "Literature review with an industrial survey",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Taxonomy of Factors Causing Integration Failure during Global Software Development",
                    "url": "https://consensus.app/papers/details/w:fad74102-3901-46c1-a014-5f3a4b082f66/?utm_source=claude_desktop",
                    "authors": "Atique Ahmad Zafar",
                    "year": 2017
                }
            ]
        }
    ],
    "What sustaining effect often keeps such systems down?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-181",
            "claim": "Metastable failures, where a sustaining effect such as retry load keeps a system down after its trigger ends, occurred in 11 organizations and caused at least 4 of 15 major AWS outages in a decade.",
            "grade": "moderate",
            "boundary": "Public incident reports from hyperscalers to small companies, 22 metastable failures studied in depth.",
            "role": "key",
            "sources": [
                {
                    "n": 237,
                    "title": "This paper is included in the Proceedings of the 16th USENIX Symposium on Operating Systems Design and Implementation. Metastable Failures in the Wild",
                    "url": "https://consensus.app/papers/details/w:7a037008-1d23-4e82-838e-a1ae19f42723/?utm_source=claude_desktop",
                    "authors": "N/A"
                },
                {
                    "n": 49,
                    "title": "Metastable failures in distributed systems",
                    "url": "https://consensus.app/papers/details/w:6a892ab9-d31d-4991-b27f-1090233ca65c/?utm_source=claude_desktop",
                    "authors": "Nathan Grasso Bronson",
                    "year": 2021
                }
            ]
        }
    ],
    "What tail latency cut came from fixing hidden errors?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-186",
            "claim": "In a study of 11 billion RPCs at Uber, top-level requests often succeeded despite errors returned by the services they called, and the time spent on these hidden errors inflated latency enough that fixing them cut the tail latency of one critical endpoint by 30 percent.",
            "grade": "moderate",
            "boundary": "One company, 1,900 user-facing endpoints over more than 6,000 internal microservices. The callees are internal services, not third-party APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 243,
                    "title": "The Tale of Errors in Microservices",
                    "url": "https://consensus.app/papers/details/w:5249764e-faa3-43a4-9165-81dc940f9a06/?utm_source=claude_desktop",
                    "authors": "I-Ting Angelina Lee et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What trade-off did wrapping show against reengineering?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-123",
            "claim": "Direct migration of COBOL programs to web services by wrapping is cheaper and faster than indirect migration by reengineering, but it produces service interfaces of lower quality.",
            "grade": "moderate",
            "boundary": "Real COBOL systems, including a 35-year-old government system with millions of users. One research group.",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Measuring the impact of the approach to migration in the quality of web service interfaces",
                    "url": "https://consensus.app/papers/details/w:70ad0a80-40e9-4693-a94d-d0e15e841648/?utm_source=claude_desktop",
                    "authors": "Cristian Mateos et al.",
                    "year": 2012
                },
                {
                    "n": 148,
                    "title": "Bottom-Up and Top-Down Cobol System Migration to Web Services",
                    "url": "https://consensus.app/papers/details/w:e39f3e91-dc6f-4d70-97a3-7ef82868f3df/?utm_source=claude_desktop",
                    "authors": "Juan Manuel Rodríguez et al.",
                    "year": 2011
                },
                {
                    "n": 149,
                    "title": "COBOL Systems Migration to SOA: Assessing Antipatterns and Complexity",
                    "url": "https://consensus.app/papers/details/w:e9da33c4-a89a-4577-bf8c-f4148ac44537/?utm_source=claude_desktop",
                    "authors": "Cristian Mateos et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What usually causes library changes that break clients?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-76",
            "claim": "Most library changes that break clients are refactorings or come from new features, simplification and maintainability, not from bug fixes",
            "grade": "moderate",
            "boundary": "Four frameworks and one library (over 80 percent refactorings), a field study of 61 Java libraries with developer answers, and 381 npm projects (redundancy, naming and API design as reasons)",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "How do APIs evolve? A story of refactoring",
                    "url": "https://consensus.app/papers/details/w:20c78703-17dd-479d-b337-15497d2ccd11/?utm_source=claude_desktop",
                    "authors": "Danny Dig et al.",
                    "year": 2006
                },
                {
                    "n": 89,
                    "title": "You broke my code: understanding the motivations for breaking changes in APIs",
                    "url": "https://consensus.app/papers/details/w:b25e90e5-f424-4e80-95fb-4babd6175e69/?utm_source=claude_desktop",
                    "authors": "Aline Brito et al.",
                    "year": 2019
                },
                {
                    "n": 90,
                    "title": "Toward Better Comprehension of Breaking Changes in the NPM Ecosystem",
                    "url": "https://consensus.app/papers/details/w:a3302897-9162-4770-9ea6-63c80cf7d815/?utm_source=claude_desktop",
                    "authors": "Dezhen Kong et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What weakness did rule-based translator output show?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-119",
            "claim": "On a benchmark of small COBOL programs, a rule-based COBOL-to-Java translator had the highest functional correctness, 86.4 percent of tests passed, but its output was verbose and hard to maintain, and LLM translators were less correct.",
            "grade": "moderate",
            "boundary": "326 small open source programs. Tools available in 2026. Enterprise programs were not tested.",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Towards Fully Automated COBOL-to-Java Translation",
                    "url": "https://consensus.app/papers/details/w:09894a2c-272f-4468-8936-a52c7d963ba8/?utm_source=claude_desktop",
                    "authors": "Joanna Abraham et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What weakness did wrapped COBOL services show?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-123",
            "claim": "Direct migration of COBOL programs to web services by wrapping is cheaper and faster than indirect migration by reengineering, but it produces service interfaces of lower quality.",
            "grade": "moderate",
            "boundary": "Real COBOL systems, including a 35-year-old government system with millions of users. One research group.",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Measuring the impact of the approach to migration in the quality of web service interfaces",
                    "url": "https://consensus.app/papers/details/w:70ad0a80-40e9-4693-a94d-d0e15e841648/?utm_source=claude_desktop",
                    "authors": "Cristian Mateos et al.",
                    "year": 2012
                },
                {
                    "n": 148,
                    "title": "Bottom-Up and Top-Down Cobol System Migration to Web Services",
                    "url": "https://consensus.app/papers/details/w:e39f3e91-dc6f-4d70-97a3-7ef82868f3df/?utm_source=claude_desktop",
                    "authors": "Juan Manuel Rodríguez et al.",
                    "year": 2011
                },
                {
                    "n": 149,
                    "title": "COBOL Systems Migration to SOA: Assessing Antipatterns and Complexity",
                    "url": "https://consensus.app/papers/details/w:e9da33c4-a89a-4577-bf8c-f4148ac44537/?utm_source=claude_desktop",
                    "authors": "Cristian Mateos et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What went worse than planned on that translation?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-117",
            "claim": "An automated COBOL-to-Java translation of a two-million-line mainframe application reached functional equivalence and stayed stable in production, at much lower cost than an earlier redevelopment that failed.",
            "grade": "moderate",
            "boundary": "One newspaper home delivery application, translated by a vendor tool, eight months in production. It was delivered later than planned.",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "COBOL to Java and Newspapers Still Get Delivered",
                    "url": "https://consensus.app/papers/details/w:a4f8c67f-5953-4c11-b38c-05aadba45d7d/?utm_source=claude_desktop",
                    "authors": "Alessandro De Marco et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What will most of those clients likely do?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-71",
            "claim": "Most clients of a deprecated API element do not react to the deprecation and keep calling the deprecated element",
            "grade": "moderate",
            "boundary": "Java library clients on GitHub: 50 API consumers and 297,254 projects in the 2019 study, 25,357 clients of five Java APIs in the 2016 study",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "To react, or not to react: Patterns of reaction to API deprecation",
                    "url": "https://consensus.app/papers/details/w:28670ae1-064d-4b2b-86c2-6e456a01427d/?utm_source=claude_desktop",
                    "authors": "Anand Ashok Sawant et al.",
                    "year": 2019
                },
                {
                    "n": 78,
                    "title": "On the Reaction to Deprecation of 25,357 Clients of 4+1 Popular Java APIs",
                    "url": "https://consensus.app/papers/details/w:d01de296-0c7d-4cee-9861-e9c04fd38573/?utm_source=claude_desktop",
                    "authors": "Anand Ashok Sawant et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What will the small rule count do to cost?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-132",
            "claim": "The cost to reverse engineer or reengineer a legacy system grows with the size and complexity of the code, not with the number of business rules that the work recovers.",
            "grade": "moderate",
            "boundary": "One business rule extraction evaluation at BT, and one cost framework built from practical experience.",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "A method for the manual extraction of business rules from legacy source code",
                    "url": "https://consensus.app/papers/details/w:51d0263d-ae8e-4038-9e9d-f484da8139f8/?utm_source=claude_desktop",
                    "authors": "A.B. Earls et al.",
                    "year": 2002
                },
                {
                    "n": 161,
                    "title": "Economics of software re‐engineering",
                    "url": "https://consensus.app/papers/details/w:dcd9fd42-e298-4de6-b16c-a3e887281d48/?utm_source=claude_desktop",
                    "authors": "Harry Marsh Sneed",
                    "year": 1991
                }
            ]
        }
    ],
    "What work did one case find unavoidable here?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-41",
            "claim": "Business integration must come before technology integration in an enterprise application integration project, and some custom adapter work is unavoidable when custom applications must connect",
            "grade": "moderate",
            "boundary": "One financial services case",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Investigating success factors in enterprise application integration: a case-driven analysis",
                    "url": "https://consensus.app/papers/details/w:c316e3ea-85a4-43c7-862b-60b4f66ace62/?utm_source=claude_desktop",
                    "authors": "Wing Lam",
                    "year": 2005
                }
            ]
        }
    ],
    "What worst-case work amplification did researchers measure?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-182",
            "claim": "Retries and failover that improve reliability in the steady state can create the feedback loop of a metastable failure, and in one geo-distributed system they caused a worst-case work amplification of over 100 times.",
            "grade": "moderate",
            "boundary": "Production systems at one hyperscaler (Bronson et al.), with a formal model of retry storms in request-response servers.",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Metastable failures in distributed systems",
                    "url": "https://consensus.app/papers/details/w:6a892ab9-d31d-4991-b27f-1090233ca65c/?utm_source=claude_desktop",
                    "authors": "Nathan Grasso Bronson",
                    "year": 2021
                },
                {
                    "n": 238,
                    "title": "Formal Analysis of Metastable Failures in Software Systems",
                    "url": "https://consensus.app/papers/details/w:0160369b-96ec-448e-8079-a30b9facb2d8/?utm_source=claude_desktop",
                    "authors": "Peter Alvaro et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would have prevented most catastrophic failures here?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-183",
            "claim": "Most catastrophic failures in five distributed data systems came from faulty handling of errors that the system had already signaled, and simple tests of the error-handling code would have prevented the majority of them.",
            "grade": "moderate",
            "boundary": "198 randomly selected user-reported failures in Cassandra, HBase, HDFS, Hadoop MapReduce and Redis.",
            "role": "key",
            "sources": [
                {
                    "n": 239,
                    "title": "Simple Testing Can Prevent Most Critical Failures --- An Analysis of Production Failures in Distributed Data-intensive Systems",
                    "url": "https://consensus.app/papers/details/w:9fce2712-31e7-4196-acd0-d42dbd663da8/?utm_source=claude_desktop",
                    "authors": "Ding Yuan et al.",
                    "year": 2014
                },
                {
                    "n": 240,
                    "title": "Understanding Exception-Related Bugs in Large-Scale Cloud Systems",
                    "url": "https://consensus.app/papers/details/w:2dd2a833-0238-4fc8-a137-0b60cc931fa0/?utm_source=claude_desktop",
                    "authors": "Haicheng Chen et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "When did many late ERP problems actually start?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-140",
            "claim": "The success of an ERP system that replaces older systems depends on when it is measured, and many problems found in later phases started earlier but went unnoticed or uncorrected.",
            "grade": "moderate",
            "boundary": "Multi-company study of ERP adopters, sponsored by an ERP vendor.",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "Learning from Adopters’ Experiences with ERP: Problems Encountered and Success Achieved",
                    "url": "https://consensus.app/papers/details/w:ef3b1a49-93e0-425c-b9c4-a1aec24fb27d/?utm_source=claude_desktop",
                    "authors": "M. Lynne Markus et al.",
                    "year": 2003
                }
            ]
        }
    ],
    "When did most migrations off retired models land?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-72",
            "claim": "Most client migrations away from a retired hosted API version land after the shutdown date: an estimated 82 percent of migrations from retired LLM models were committed after the application had started failing",
            "grade": "moderate",
            "boundary": "Preprint. 5,139 migration commits in GitHub repositories, retirements of OpenAI, Anthropic and Google models, 2024 to 2026. The share fell to 13 percent for a one-year notice",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "When the Model Retires: An Empirical Study of LLM Migration in Open-Source Applications",
                    "url": "https://consensus.app/papers/details/w:bde228ae-903c-44a3-ba79-22e164b74ac2/?utm_source=claude_desktop",
                    "authors": "Hyungjin Lukas Kim",
                    "year": 2026
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-87",
            "claim": "When a provider marks an API element deprecated or announces a shutdown date, its clients move off the element before it is removed",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 77,
                    "title": "To react, or not to react: Patterns of reaction to API deprecation",
                    "url": "https://consensus.app/papers/details/w:28670ae1-064d-4b2b-86c2-6e456a01427d/?utm_source=claude_desktop",
                    "authors": "Anand Ashok Sawant et al.",
                    "year": 2019
                },
                {
                    "n": 79,
                    "title": "When the Model Retires: An Empirical Study of LLM Migration in Open-Source Applications",
                    "url": "https://consensus.app/papers/details/w:bde228ae-903c-44a3-ba79-22e164b74ac2/?utm_source=claude_desktop",
                    "authors": "Hyungjin Lukas Kim",
                    "year": 2026
                }
            ]
        }
    ],
    "When do half of projects adopt such a release?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-75",
            "claim": "Clients lag far behind the latest releases of what they depend on: half of 806 Java projects updated a library more than 60 days after its release, and the median website used a JavaScript library version released about three years before the newest one",
            "grade": "strong",
            "boundary": "Open-source libraries in Maven, npm and 14 package managers, Android API clients, and 133,000 websites. Not measured for web APIs",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "An Empirical Study of Usages, Updates and Risks of Third-Party Libraries in Java Projects",
                    "url": "https://consensus.app/papers/details/w:8eac16c2-c962-4d68-9557-ca92265fd9c4/?utm_source=claude_desktop",
                    "authors": "Ying Wang et al.",
                    "year": 2020
                },
                {
                    "n": 84,
                    "title": "Thou Shalt Not Depend on Me: Analysing the Use of Outdated JavaScript Libraries on the Web",
                    "url": "https://consensus.app/papers/details/w:7c1873a5-4fd8-4f3f-99e7-3d2fdf249a83/?utm_source=claude_desktop",
                    "authors": "Tobias Lauinger et al.",
                    "year": 2017
                },
                {
                    "n": 85,
                    "title": "An Empirical Study of API Stability and Adoption in the Android Ecosystem",
                    "url": "https://consensus.app/papers/details/w:61f02845-7521-40d2-a72a-62dc6dcaa92b/?utm_source=claude_desktop",
                    "authors": "Tyler McDonnell et al.",
                    "year": 2013
                },
                {
                    "n": 86,
                    "title": "Technical Lag of Dependencies in Major Package Managers",
                    "url": "https://consensus.app/papers/details/w:9986cf77-8467-4bde-95df-997ca103fdeb/?utm_source=claude_desktop",
                    "authors": "Jacob Stringer et al.",
                    "year": 2020
                },
                {
                    "n": 87,
                    "title": "An Empirical Analysis of Technical Lag in npm Package Dependencies",
                    "url": "https://consensus.app/papers/details/w:d6dca29d-ac6e-462c-aa12-c1802f74669b/?utm_source=claude_desktop",
                    "authors": "Ahmed Zerouali et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "When do some outages cascade, per outage studies?": [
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
    "When does cleansing lower migration cost and risk?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-126",
            "claim": "Data quality determines the success of a data migration project, so data cleansing before the migration lowers its cost and risk.",
            "grade": "moderate",
            "boundary": "Survey of 25 large German and Swiss companies, plus business cases from practice.",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Without Data Quality, There Is No Data Migration",
                    "url": "https://consensus.app/papers/details/w:9f559bd6-d3ce-434a-a6d9-b8567514c9ca/?utm_source=claude_desktop",
                    "authors": "Otmane Azeroual et al.",
                    "year": 2021
                },
                {
                    "n": 154,
                    "title": "Data Quality as a Key Success Factor for Migration Projects",
                    "url": "https://consensus.app/papers/details/w:2befc2ab-5d44-4d4d-b274-b8d36502f475/?utm_source=claude_desktop",
                    "authors": "Delphine Clément et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "When does such a system improve process efficiency?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-151",
            "claim": "An interorganizational system improves a manufacturer's process efficiency only when its external integration goes beyond simple procurement transactions.",
            "grade": "moderate",
            "boundary": "Buyer-supplier dyads in manufacturing firms. IOS breadth and the party that initiated the IOS raised the buyer's sourcing leverage instead.",
            "role": "key",
            "sources": [
                {
                    "n": 188,
                    "title": "Examining the Impact of Interorganizational Systems on Process Efficiency and Sourcing Leverage in Buyer, Supplier Dyads",
                    "url": "https://consensus.app/papers/details/w:1ce503e9-44a0-4caf-8b12-69e0fe2c4b6b/?utm_source=claude_desktop",
                    "authors": "Khawaja Asjad Saeed et al.",
                    "year": 2005
                }
            ]
        }
    ],
    "Where did most catastrophic failures in such stores start?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-183",
            "claim": "Most catastrophic failures in five distributed data systems came from faulty handling of errors that the system had already signaled, and simple tests of the error-handling code would have prevented the majority of them.",
            "grade": "moderate",
            "boundary": "198 randomly selected user-reported failures in Cassandra, HBase, HDFS, Hadoop MapReduce and Redis.",
            "role": "key",
            "sources": [
                {
                    "n": 239,
                    "title": "Simple Testing Can Prevent Most Critical Failures --- An Analysis of Production Failures in Distributed Data-intensive Systems",
                    "url": "https://consensus.app/papers/details/w:9fce2712-31e7-4196-acd0-d42dbd663da8/?utm_source=claude_desktop",
                    "authors": "Ding Yuan et al.",
                    "year": 2014
                },
                {
                    "n": 240,
                    "title": "Understanding Exception-Related Bugs in Large-Scale Cloud Systems",
                    "url": "https://consensus.app/papers/details/w:2dd2a833-0238-4fc8-a137-0b60cc931fa0/?utm_source=claude_desktop",
                    "authors": "Haicheng Chen et al.",
                    "year": 2019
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
    "Where did most of those issues come from?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-104",
            "claim": "Most data quality issues found in data submitted by network partners came from the source data itself (83 percent), not from errors in the transformation into the common model (9 percent).",
            "grade": "moderate",
            "boundary": "PEDSnet, a pediatric research network of children's hospitals, 850 annotated issues in one submission cycle, 2,182 issues over 18 months",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "A longitudinal analysis of data quality in a large pediatric data research network",
                    "url": "https://consensus.app/papers/details/w:26ee8492-e0d9-4b58-ac3d-5675e8fd9635/?utm_source=claude_desktop",
                    "authors": "Khare et al.",
                    "year": 2017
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
    "Where do most providers announce such deprecations?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-70",
            "claim": "Deprecation notices often name no replacement: only 45 percent of web APIs with deprecations suggest an alternative for every deprecated operation, and most announce deprecation in blogs or release notes rather than in the API response",
            "grade": "moderate",
            "boundary": "1,368 RESTful APIs in APIs.guru. Library projects do better but not fully: a median of 66.7 percent (Java) and 77.8 percent (C#) of deprecated elements carry a replacement message",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "A First Look at the Deprecation of RESTful APIs: An Empirical Study",
                    "url": "https://consensus.app/papers/details/w:e3cabd6d-61bd-47d0-a96a-9d566f2607e7/?utm_source=claude_desktop",
                    "authors": "Jerin Yasmin et al.",
                    "year": 2020
                },
                {
                    "n": 75,
                    "title": "On the use of replacement messages in API deprecation: An empirical study",
                    "url": "https://consensus.app/papers/details/w:f5dd11a3-280b-45ed-81ef-c936a66451c0/?utm_source=claude_desktop",
                    "authors": "Gleison Brito et al.",
                    "year": 2017
                },
                {
                    "n": 76,
                    "title": "API deprecation: a retrospective analysis and detection method for code examples on the web",
                    "url": "https://consensus.app/papers/details/w:f2daed06-2992-4f47-a8a9-338721c1585f/?utm_source=claude_desktop",
                    "authors": "Jing Zhou et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Where does industrial SOA migration practice start?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-124",
            "claim": "Industrial SOA migration practice converges on one approach that engineers forward from requirements and uses legacy code as a reference, while academic approaches mainly reverse engineer and transform the code.",
            "grade": "moderate",
            "boundary": "Interviews in seven SOA solution provider companies, 2011.",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "A Survey of SOA Migration in Industry",
                    "url": "https://consensus.app/papers/details/w:0732765b-5893-4397-8afe-86c51b627743/?utm_source=claude_desktop",
                    "authors": "Maryam Razavian et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "Where does that network-defect finding apply?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-188",
            "claim": "Network programming defects are pervasive in Android apps: a static checker found them in 99 percent of 285 apps, and developers often ignore or misuse the fault-tolerant APIs of network libraries.",
            "grade": "moderate",
            "boundary": "Android apps only. One thesis with 90 studied defects and 285 checked apps, and one study of 50 open-source apps.",
            "role": "key",
            "sources": [
                {
                    "n": 245,
                    "title": "Tooling and Language Support for Robust and Easy Network Programming of Mobile Applications",
                    "url": "https://consensus.app/papers/details/w:29ca646f-1acd-4d9f-869e-6d9583c6de13/?utm_source=claude_desktop",
                    "authors": "Xinxin Jin",
                    "year": 2017
                },
                {
                    "n": 246,
                    "title": "Studying eventual connectivity issues in Android apps",
                    "url": "https://consensus.app/papers/details/w:38866817-6569-4b5e-be74-e0a939f10fe5/?utm_source=claude_desktop",
                    "authors": "Camilo Escobar-Velásquez et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which acquirer capability raised returns from acquisitions?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-153",
            "claim": "Acquirers with a strong capability to integrate IT across business units earn higher announcement returns and higher long-run operating performance from their acquisitions.",
            "grade": "moderate",
            "boundary": "141 acquisitions by 86 Fortune 1000 firms.",
            "role": "key",
            "sources": [
                {
                    "n": 190,
                    "title": "Cross-Business Information Technology Integration and Acquirer Value Creation in Corporate Mergers and Acquisitions",
                    "url": "https://consensus.app/papers/details/w:fba8e54c-c87e-45c5-b89a-648d88089692/?utm_source=claude_desktop",
                    "authors": "Hüseyin Tanriverdi et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "Which activity did migration case reports find most costly?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-120",
            "claim": "In case reports of legacy migration, the test and validation of functional equivalence, not the code conversion, took the largest share of the effort.",
            "grade": "moderate",
            "boundary": "Two case reports in finance and publishing, plus one industrial tool report. Self-reported effort.",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "COBOL to Java and Newspapers Still Get Delivered",
                    "url": "https://consensus.app/papers/details/w:a4f8c67f-5953-4c11-b38c-05aadba45d7d/?utm_source=claude_desktop",
                    "authors": "Alessandro De Marco et al.",
                    "year": 2018
                },
                {
                    "n": 143,
                    "title": "Validating a Migration When There Is No Legacy to Reconcile Against: A Reference-Value Gate for Consolidating Portfolios into a Bank's Valuation and Position Engine",
                    "url": "https://consensus.app/papers/details/w:205d0226-36f0-4305-b761-985070da289b/?utm_source=claude_desktop",
                    "authors": "Luiz Fernando Trinca",
                    "year": 2026
                },
                {
                    "n": 144,
                    "title": "Automated Testing of COBOL to Java Transformation",
                    "url": "https://consensus.app/papers/details/w:52d9cd3c-3496-4d0b-9923-21b285a04677/?utm_source=claude_desktop",
                    "authors": "Sandeep Hans et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which barrier besides ownership did studies name?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-172",
            "claim": "Data sharing between organizations is held back by unclear data ownership, unclear responsibilities and decision rights, and the commercial sensitivity of the data, not only by technical barriers.",
            "grade": "moderate",
            "boundary": "14 expert interviews with a literature review, four cases of interorganizational data collaborations, and 16 firms in an automotive supply network.",
            "role": "key",
            "sources": [
                {
                    "n": 225,
                    "title": "Barriers to Data Sharing among Private Sector Organizations",
                    "url": "https://consensus.app/papers/details/w:1bf220e9-cc93-408c-8524-cedf03317d22/?utm_source=claude_desktop",
                    "authors": "Marcel Fassnacht et al.",
                    "year": 2023
                },
                {
                    "n": 226,
                    "title": "Modes of Governance in Inter-Organizational Data Collaborations",
                    "url": "https://consensus.app/papers/details/w:9b3899b1-44d2-4c25-bf65-b1623b7e05b8/?utm_source=claude_desktop",
                    "authors": "Tijs Adriaan Van Den Broek et al.",
                    "year": 2015
                },
                {
                    "n": 227,
                    "title": "The data sharing conundrum: revisiting established theory in the age of digital transformation",
                    "url": "https://consensus.app/papers/details/w:7f1c15f8-16b6-4ef2-8169-0a44d43c5cbd/?utm_source=claude_desktop",
                    "authors": "Giovanna Culot et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which callees did the Uber study cover?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-186",
            "claim": "In a study of 11 billion RPCs at Uber, top-level requests often succeeded despite errors returned by the services they called, and the time spent on these hidden errors inflated latency enough that fixing them cut the tail latency of one critical endpoint by 30 percent.",
            "grade": "moderate",
            "boundary": "One company, 1,900 user-facing endpoints over more than 6,000 internal microservices. The callees are internal services, not third-party APIs.",
            "role": "key",
            "sources": [
                {
                    "n": 243,
                    "title": "The Tale of Errors in Microservices",
                    "url": "https://consensus.app/papers/details/w:5249764e-faa3-43a4-9165-81dc940f9a06/?utm_source=claude_desktop",
                    "authors": "I-Ting Angelina Lee et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which challenge ranks among the top ten for ERP?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-141",
            "claim": "System integration and data conversion or migration rank among the ten most frequently reported challenges of an ERP implementation.",
            "grade": "moderate",
            "boundary": "Systematic review of 53 studies, 1999 to 2018.",
            "role": "key",
            "sources": [
                {
                    "n": 172,
                    "title": "ERP issues and challenges: a research synthesis",
                    "url": "https://consensus.app/papers/details/w:5b7cb4aa-f2d3-455d-8329-65dcad5d8ac0/?utm_source=claude_desktop",
                    "authors": "Faisal Mahmood et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which challenge type do all three roles agree on?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-44",
            "claim": "Developers, QA managers and project managers perceive integration challenges very differently, and responsibility, requirements and knowledge are the challenge types that they agree on",
            "grade": "moderate",
            "boundary": "Nine practitioners in one company",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Challenges in enterprise software integration: An industrial study using repertory grids",
                    "url": "https://consensus.app/papers/details/w:682b2a25-9587-4e25-89c7-8b9a36610393/?utm_source=claude_desktop",
                    "authors": "Heidi J. Rognerud and Jo Erskine Hannay",
                    "year": 2009
                }
            ]
        }
    ],
    "Which challenge types did legacy cloud migration show?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-38",
            "claim": "Moving a legacy system to the cloud is a difficult, high-cost process with technical and non-technical challenges",
            "grade": "moderate",
            "boundary": "Literature synthesis validated with 104 domain experts [24]. A separate study of ten international banks found that cloud migration budgets were exceeded.",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Challenges in migrating legacy software systems to the cloud — an empirical study",
                    "url": "https://consensus.app/papers/details/w:a582f424-4960-4ef5-a39a-83d6c7eac031/?utm_source=claude_desktop",
                    "authors": "Mahdi Fahmideh",
                    "year": 2017
                },
                {
                    "n": 73,
                    "title": "The Banking Industry Underestimates Costs of Cloud Migrations",
                    "url": "https://consensus.app/papers/details/w:bb45d9d8-eaa4-41d0-a265-d4f8d28137e1/?utm_source=claude_desktop",
                    "authors": "Fadime Kaya et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which COBOL migration route is cheaper and faster?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-123",
            "claim": "Direct migration of COBOL programs to web services by wrapping is cheaper and faster than indirect migration by reengineering, but it produces service interfaces of lower quality.",
            "grade": "moderate",
            "boundary": "Real COBOL systems, including a 35-year-old government system with millions of users. One research group.",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Measuring the impact of the approach to migration in the quality of web service interfaces",
                    "url": "https://consensus.app/papers/details/w:70ad0a80-40e9-4693-a94d-d0e15e841648/?utm_source=claude_desktop",
                    "authors": "Cristian Mateos et al.",
                    "year": 2012
                },
                {
                    "n": 148,
                    "title": "Bottom-Up and Top-Down Cobol System Migration to Web Services",
                    "url": "https://consensus.app/papers/details/w:e39f3e91-dc6f-4d70-97a3-7ef82868f3df/?utm_source=claude_desktop",
                    "authors": "Juan Manuel Rodríguez et al.",
                    "year": 2011
                },
                {
                    "n": 149,
                    "title": "COBOL Systems Migration to SOA: Assessing Antipatterns and Complexity",
                    "url": "https://consensus.app/papers/details/w:e9da33c4-a89a-4577-bf8c-f4148ac44537/?utm_source=claude_desktop",
                    "authors": "Cristian Mateos et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which COBOL-to-Java translator type was most correct?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-119",
            "claim": "On a benchmark of small COBOL programs, a rule-based COBOL-to-Java translator had the highest functional correctness, 86.4 percent of tests passed, but its output was verbose and hard to maintain, and LLM translators were less correct.",
            "grade": "moderate",
            "boundary": "326 small open source programs. Tools available in 2026. Enterprise programs were not tested.",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Towards Fully Automated COBOL-to-Java Translation",
                    "url": "https://consensus.app/papers/details/w:09894a2c-272f-4468-8936-a52c7d963ba8/?utm_source=claude_desktop",
                    "authors": "Joanna Abraham et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which complementor response reduced dependence on the platform?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-171",
            "claim": "Software complementors that diversify beyond a platform after an adverse move by the platform owner reduce their dependence on it, while complementors that insist on their old position become more dependent.",
            "grade": "moderate",
            "boundary": "A 14-year qualitative study of 21 move and response instances in four enterprise software platform partnerships.",
            "role": "key",
            "sources": [
                {
                    "n": 224,
                    "title": "Responding to platform owner moves: A 14‐year qualitative study of four enterprise software complementors",
                    "url": "https://consensus.app/papers/details/w:814e6959-da2c-455b-8a19-9951071a8591/?utm_source=claude_desktop",
                    "authors": "Thomas Kude et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which component failed more often on invalid input?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-191",
            "claim": "In robustness tests of IoT messaging middleware, the message brokers were highly robust, and the client libraries were the weakest link, failing more often on invalid input by passing invalid messages to lower layers.",
            "grade": "moderate",
            "boundary": "ActiveMQ Classic 6.1.5 and RabbitMQ 4.0.5 with MQTT 3.1.1, STOMP 1.2 and AMQP 1.0. One study.",
            "role": "key",
            "sources": [
                {
                    "n": 250,
                    "title": "Testing the Robustness of IoT Messaging Middleware: A Case Study Using Rules and Large Language Models",
                    "url": "https://consensus.app/papers/details/w:23af573f-44b9-4d7d-aa91-3ca3d33759cb/?utm_source=claude_desktop",
                    "authors": "Bruno Jesus et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which cost did migrating banks underestimate most?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-136",
            "claim": "Banks that moved systems to the cloud underestimated the migration cost and exceeded their budgets, and the management of dependencies between applications was the most underestimated cost.",
            "grade": "moderate",
            "boundary": "Ten international corporate banks.",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "The Banking Industry Underestimates Costs of Cloud Migrations",
                    "url": "https://consensus.app/papers/details/w:bb45d9d8-eaa4-41d0-a265-d4f8d28137e1/?utm_source=claude_desktop",
                    "authors": "Fadime Kaya et al.",
                    "year": 2020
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
    "Which factor appeared across successful SOA migration cases?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-125",
            "claim": "In case studies of legacy-to-SOA migration, governance of the services, meaning policies to define, publish and maintain them, appears as a success factor across cases.",
            "grade": "moderate",
            "boundary": "Five European companies, and four published migration cases. Interview and case analysis only.",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "Factors Affecting Success in Migration of Legacy Systems to Service-Oriented Architecture (SOA) - Shared Experiences from Five Case Companies",
                    "url": "https://consensus.app/papers/details/w:ba6f5186-30d7-41e6-a21a-8b609a53fe63/?utm_source=claude_desktop",
                    "authors": "Negar Shahbaz et al.",
                    "year": 2009
                },
                {
                    "n": 152,
                    "title": "SOA migration case studies and lessons learned",
                    "url": "https://consensus.app/papers/details/w:dc0d9f29-84bc-45ac-95a7-8d496445a4a2/?utm_source=claude_desktop",
                    "authors": "Pushparani Bhallamudi et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "Which federation barrier does this delay show?": [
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
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-56",
            "claim": "When both organizations support a standard federation protocol, sign-on across the boundary is only a configuration task",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [34], [38], [40] and [41]",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which firms gain more from IT outsourcing?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-163",
            "claim": "Client-side IT capability matters as much as vendor capability for IT outsourcing success, and firms that keep internal IT staff gain more from outsourcing.",
            "grade": "moderate",
            "boundary": "A meta-analysis of 62 IT outsourcing studies, and a panel of about 300 US firms from 1999 to 2003.",
            "role": "key",
            "sources": [
                {
                    "n": 207,
                    "title": "THE CONTRIBUTION OF GOVERNANCE AND CAPABILITIES TO IT OUTSOURCING SUCCESS: A META-ANALYTIC STUDY",
                    "url": "https://consensus.app/papers/details/w:753ea7c3-150c-4fb8-bca9-a2366cfb81a8/?utm_source=claude_desktop",
                    "authors": "Jason Cohen et al.",
                    "year": 2022
                },
                {
                    "n": 210,
                    "title": "Information Technology Outsourcing and Non-It Operating Costs: An Empirical Investigation1",
                    "url": "https://consensus.app/papers/details/w:bb5656cf-6200-4510-b9fb-1527388dbada/?utm_source=claude_desktop",
                    "authors": "Kunsoo Han et al.",
                    "year": 2013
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
    "Which flaw ranks among the worst in API docs?": [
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
    "Which industry do those integration meta-analyses cover?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-147",
            "claim": "Supply chain integration with customers and suppliers correlates positively and significantly with firm performance.",
            "grade": "strong",
            "boundary": "Meta-analyses of survey studies of manufacturing supply chains: 80 samples with 17,467 observations, and 170 prior studies. Correlational, not causal.",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "A Meta‐Analysis of Supply Chain Integration and Firm Performance",
                    "url": "https://consensus.app/papers/details/w:8a9b124d-df84-4ea3-a39e-b57df7ba0d46/?utm_source=claude_desktop",
                    "authors": "Rudolf Leuschner et al.",
                    "year": 2013
                },
                {
                    "n": 184,
                    "title": "Assessment of supply chain integration and performance relationships: A meta-analytic investigation of the literature",
                    "url": "https://consensus.app/papers/details/w:9143e30d-1718-4283-b6d0-8a471f909430/?utm_source=claude_desktop",
                    "authors": "Çiğdem Ataseven et al.",
                    "year": 2017
                },
                {
                    "n": 185,
                    "title": "Supply chain integration and firm financial performance: A meta-analysis of positional advantage mediation and moderating factors",
                    "url": "https://consensus.app/papers/details/w:28192408-4cc0-473a-9c89-ee450647e960/?utm_source=claude_desktop",
                    "authors": "Woojung Chang et al.",
                    "year": 2015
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
    "Which issue type often meets web API users?": [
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
    "Which kind skews more toward a few popular providers?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-105",
            "claim": "Third-party sign-on on the web is concentrated in a few large identity providers: 58 percent of the top 10,000 websites with a login accept Google, Facebook or Apple, and websites skew toward popular identity providers more than they do toward popular content providers.",
            "grade": "moderate",
            "boundary": "Consumer websites, large-scale crawls of top-ranked sites, 2014 to 2023. Not enterprise federation",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "The Prevalence of Single Sign-On on the Web: Towards the Next Generation of Web Content Measurement",
                    "url": "https://consensus.app/papers/details/w:91640423-5bda-4c99-bf39-3cafb0906d89/?utm_source=claude_desktop",
                    "authors": "Ardi et al.",
                    "year": 2023
                },
                {
                    "n": 133,
                    "title": "Third-Party Identity Management Usage on the Web",
                    "url": "https://consensus.app/papers/details/w:d4029a9e-ac04-4b04-a26f-da432faa4b41/?utm_source=claude_desktop",
                    "authors": "Vapen et al.",
                    "year": 2014
                },
                {
                    "n": 134,
                    "title": "A Look at the Third-Party Identity Management Landscape",
                    "url": "https://consensus.app/papers/details/w:35d36528-20e1-4431-881f-107511bb05c7/?utm_source=claude_desktop",
                    "authors": "Vapen et al.",
                    "year": 2016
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
    "Which libraries broke clients more often in the study?": [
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
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-08",
            "claim": "A popular, actively maintained dependency breaks its clients less often than an obscure one",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [3], which found the opposite association",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which linkage approach gives the better trade-off here?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-97",
            "claim": "Deterministic record linkage gives higher precision and probabilistic linkage gives higher sensitivity, and probabilistic linkage gives the better trade-off unless the linking variables have very few errors (under about 5 percent).",
            "grade": "strong",
            "boundary": "Mostly simulation studies of health registry linkage, plus one real-world public health surveillance match in King County, Washington",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "When to conduct probabilistic linkage vs. deterministic linkage? A simulation study",
                    "url": "https://consensus.app/papers/details/w:2144e894-5122-4160-a3f0-e5f660d9ba32/?utm_source=claude_desktop",
                    "authors": "Zhu et al.",
                    "year": 2015
                },
                {
                    "n": 120,
                    "title": "Results from simulated data sets: probabilistic record linkage outperforms deterministic record linkage",
                    "url": "https://consensus.app/papers/details/w:a3afe326-9e04-451b-90ae-9726a05b23be/?utm_source=claude_desktop",
                    "authors": "Tromp et al.",
                    "year": 2010
                },
                {
                    "n": 121,
                    "title": "Comparing Methods for Record Linkage for Public Health Action: Matching Algorithm Validation Study",
                    "url": "https://consensus.app/papers/details/w:28e32a01-8661-448c-9b48-62e5bdcfe379/?utm_source=claude_desktop",
                    "authors": "Avoundjian et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which linkage error is more common here?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-96",
            "claim": "When records are linked across organizations on names and dates of birth, the errors are mostly missed matches rather than false matches: precision stays above 95 percent while recall is lower, because names are misspelled or change.",
            "grade": "moderate",
            "boundary": "US health data, deterministic and token-based privacy-preserving linkage, and one vendor linkage tool between two academic centers",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Accuracy of privacy preserving record linkage for real world data in the United States: a systemic review",
                    "url": "https://consensus.app/papers/details/w:ad779dd4-71e5-403e-8cb0-e08f9cf7c155/?utm_source=claude_desktop",
                    "authors": "Tyagi et al.",
                    "year": 2024
                },
                {
                    "n": 117,
                    "title": "Real-World Matching Performance of Deidentified Record-Linking Tokens",
                    "url": "https://consensus.app/papers/details/w:c746ee57-70fc-4f9f-a02d-ddc260b16626/?utm_source=claude_desktop",
                    "authors": "Bernstam et al.",
                    "year": 2022
                },
                {
                    "n": 118,
                    "title": "Accuracy of an Electronic Health Record Patient Linkage Module Evaluated between Neighboring Academic Health Care Centers",
                    "url": "https://consensus.app/papers/details/w:5239bbde-3d9b-4dde-84d8-a07590abe97c/?utm_source=claude_desktop",
                    "authors": "Ross et al.",
                    "year": 2020
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-115",
            "claim": "Exact matching on name and date of birth is the safe way to link records from two organizations, because it does not miss true matches.",
            "grade": "folklore",
            "boundary": "Searched for and contradicted",
            "role": "distractor",
            "sources": [
                {
                    "n": 121,
                    "title": "Comparing Methods for Record Linkage for Public Health Action: Matching Algorithm Validation Study",
                    "url": "https://consensus.app/papers/details/w:28e32a01-8661-448c-9b48-62e5bdcfe379/?utm_source=claude_desktop",
                    "authors": "Avoundjian et al.",
                    "year": 2020
                },
                {
                    "n": 120,
                    "title": "Results from simulated data sets: probabilistic record linkage outperforms deterministic record linkage",
                    "url": "https://consensus.app/papers/details/w:a3afe326-9e04-451b-90ae-9726a05b23be/?utm_source=claude_desktop",
                    "authors": "Tromp et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "Which linkage method gives higher sensitivity?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-97",
            "claim": "Deterministic record linkage gives higher precision and probabilistic linkage gives higher sensitivity, and probabilistic linkage gives the better trade-off unless the linking variables have very few errors (under about 5 percent).",
            "grade": "strong",
            "boundary": "Mostly simulation studies of health registry linkage, plus one real-world public health surveillance match in King County, Washington",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "When to conduct probabilistic linkage vs. deterministic linkage? A simulation study",
                    "url": "https://consensus.app/papers/details/w:2144e894-5122-4160-a3f0-e5f660d9ba32/?utm_source=claude_desktop",
                    "authors": "Zhu et al.",
                    "year": 2015
                },
                {
                    "n": 120,
                    "title": "Results from simulated data sets: probabilistic record linkage outperforms deterministic record linkage",
                    "url": "https://consensus.app/papers/details/w:a3afe326-9e04-451b-90ae-9726a05b23be/?utm_source=claude_desktop",
                    "authors": "Tromp et al.",
                    "year": 2010
                },
                {
                    "n": 121,
                    "title": "Comparing Methods for Record Linkage for Public Health Action: Matching Algorithm Validation Study",
                    "url": "https://consensus.app/papers/details/w:28e32a01-8661-448c-9b48-62e5bdcfe379/?utm_source=claude_desktop",
                    "authors": "Avoundjian et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which method becomes a fair choice here?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-97",
            "claim": "Deterministic record linkage gives higher precision and probabilistic linkage gives higher sensitivity, and probabilistic linkage gives the better trade-off unless the linking variables have very few errors (under about 5 percent).",
            "grade": "strong",
            "boundary": "Mostly simulation studies of health registry linkage, plus one real-world public health surveillance match in King County, Washington",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "When to conduct probabilistic linkage vs. deterministic linkage? A simulation study",
                    "url": "https://consensus.app/papers/details/w:2144e894-5122-4160-a3f0-e5f660d9ba32/?utm_source=claude_desktop",
                    "authors": "Zhu et al.",
                    "year": 2015
                },
                {
                    "n": 120,
                    "title": "Results from simulated data sets: probabilistic record linkage outperforms deterministic record linkage",
                    "url": "https://consensus.app/papers/details/w:a3afe326-9e04-451b-90ae-9726a05b23be/?utm_source=claude_desktop",
                    "authors": "Tromp et al.",
                    "year": 2010
                },
                {
                    "n": 121,
                    "title": "Comparing Methods for Record Linkage for Public Health Action: Matching Algorithm Validation Study",
                    "url": "https://consensus.app/papers/details/w:28e32a01-8661-448c-9b48-62e5bdcfe379/?utm_source=claude_desktop",
                    "authors": "Avoundjian et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which metric suffered more in such linkages?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-96",
            "claim": "When records are linked across organizations on names and dates of birth, the errors are mostly missed matches rather than false matches: precision stays above 95 percent while recall is lower, because names are misspelled or change.",
            "grade": "moderate",
            "boundary": "US health data, deterministic and token-based privacy-preserving linkage, and one vendor linkage tool between two academic centers",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Accuracy of privacy preserving record linkage for real world data in the United States: a systemic review",
                    "url": "https://consensus.app/papers/details/w:ad779dd4-71e5-403e-8cb0-e08f9cf7c155/?utm_source=claude_desktop",
                    "authors": "Tyagi et al.",
                    "year": 2024
                },
                {
                    "n": 117,
                    "title": "Real-World Matching Performance of Deidentified Record-Linking Tokens",
                    "url": "https://consensus.app/papers/details/w:c746ee57-70fc-4f9f-a02d-ddc260b16626/?utm_source=claude_desktop",
                    "authors": "Bernstam et al.",
                    "year": 2022
                },
                {
                    "n": 118,
                    "title": "Accuracy of an Electronic Health Record Patient Linkage Module Evaluated between Neighboring Academic Health Care Centers",
                    "url": "https://consensus.app/papers/details/w:5239bbde-3d9b-4dde-84d8-a07590abe97c/?utm_source=claude_desktop",
                    "authors": "Ross et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which migration activity took the largest effort share?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-120",
            "claim": "In case reports of legacy migration, the test and validation of functional equivalence, not the code conversion, took the largest share of the effort.",
            "grade": "moderate",
            "boundary": "Two case reports in finance and publishing, plus one industrial tool report. Self-reported effort.",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "COBOL to Java and Newspapers Still Get Delivered",
                    "url": "https://consensus.app/papers/details/w:a4f8c67f-5953-4c11-b38c-05aadba45d7d/?utm_source=claude_desktop",
                    "authors": "Alessandro De Marco et al.",
                    "year": 2018
                },
                {
                    "n": 143,
                    "title": "Validating a Migration When There Is No Legacy to Reconcile Against: A Reference-Value Gate for Consolidating Portfolios into a Bank's Valuation and Position Engine",
                    "url": "https://consensus.app/papers/details/w:205d0226-36f0-4305-b761-985070da289b/?utm_source=claude_desktop",
                    "authors": "Luiz Fernando Trinca",
                    "year": 2026
                },
                {
                    "n": 144,
                    "title": "Automated Testing of COBOL to Java Transformation",
                    "url": "https://consensus.app/papers/details/w:52d9cd3c-3496-4d0b-9923-21b285a04677/?utm_source=claude_desktop",
                    "authors": "Sandeep Hans et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which mocking challenge does this case show?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-187",
            "claim": "Developers report that keeping a mock's behavior compatible with the behavior of the real dependency is one of the main challenges of mocking.",
            "grade": "moderate",
            "boundary": "Three open-source projects and one industrial system, over 2,000 test dependencies, and a survey of more than 100 professionals.",
            "role": "key",
            "sources": [
                {
                    "n": 244,
                    "title": "To Mock or Not to Mock? An Empirical Study on Mocking Practices",
                    "url": "https://consensus.app/papers/details/w:283eb90a-aebe-4eb5-b2b4-545c866ace36/?utm_source=claude_desktop",
                    "authors": "Davide Spadini et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Which modernization reason do organizations give most often?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-137",
            "claim": "The most common reasons that organizations give for a modernization of a legacy system are lower operating cost, better performance and scalability, and less complexity.",
            "grade": "moderate",
            "boundary": "Rapid review of 126 studies from about 2014 to 2024.",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "Contemporary Software Modernization: Strategies, Driving Forces, and Research Opportunities",
                    "url": "https://consensus.app/papers/details/w:56e1902b-f1ce-44fc-bb03-60ca06760fde/?utm_source=claude_desktop",
                    "authors": "Wesley K. G. Assunção et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which obstacle do surveyed developers rate most severe?": [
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
    "Which of the two systems costs more to reengineer?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-132",
            "claim": "The cost to reverse engineer or reengineer a legacy system grows with the size and complexity of the code, not with the number of business rules that the work recovers.",
            "grade": "moderate",
            "boundary": "One business rule extraction evaluation at BT, and one cost framework built from practical experience.",
            "role": "key",
            "sources": [
                {
                    "n": 160,
                    "title": "A method for the manual extraction of business rules from legacy source code",
                    "url": "https://consensus.app/papers/details/w:51d0263d-ae8e-4038-9e9d-f484da8139f8/?utm_source=claude_desktop",
                    "authors": "A.B. Earls et al.",
                    "year": 2002
                },
                {
                    "n": 161,
                    "title": "Economics of software re‐engineering",
                    "url": "https://consensus.app/papers/details/w:dcd9fd42-e298-4de6-b16c-a3e887281d48/?utm_source=claude_desktop",
                    "authors": "Harry Marsh Sneed",
                    "year": 1991
                }
            ]
        }
    ],
    "Which pair do API consumers rate most critical?": [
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
    "Which part was the weakest link?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-191",
            "claim": "In robustness tests of IoT messaging middleware, the message brokers were highly robust, and the client libraries were the weakest link, failing more often on invalid input by passing invalid messages to lower layers.",
            "grade": "moderate",
            "boundary": "ActiveMQ Classic 6.1.5 and RabbitMQ 4.0.5 with MQTT 3.1.1, STOMP 1.2 and AMQP 1.0. One study.",
            "role": "key",
            "sources": [
                {
                    "n": 250,
                    "title": "Testing the Robustness of IoT Messaging Middleware: A Case Study Using Rules and Large Language Models",
                    "url": "https://consensus.app/papers/details/w:23af573f-44b9-4d7d-aa91-3ca3d33759cb/?utm_source=claude_desktop",
                    "authors": "Bruno Jesus et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which partner tends to give a stronger integration payoff?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-148",
            "claim": "The quality of the relationship between partners and the age of the relationship strengthen the link between supply chain integration and financial performance.",
            "grade": "moderate",
            "boundary": "One meta-analysis of 170 studies. Collectivist national culture also strengthened some links.",
            "role": "key",
            "sources": [
                {
                    "n": 185,
                    "title": "Supply chain integration and firm financial performance: A meta-analysis of positional advantage mediation and moderating factors",
                    "url": "https://consensus.app/papers/details/w:28192408-4cc0-473a-9c89-ee450647e960/?utm_source=claude_desktop",
                    "authors": "Woojung Chang et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Which partner will more likely implement EDI successfully?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-51",
            "claim": "Technical and organizational compatibility predict the implementation success of EDI",
            "grade": "moderate",
            "boundary": "201 firms in the United States",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Implementation of Electronic Data Interchange: An Innovation Diffusion Perspective",
                    "url": "https://consensus.app/papers/details/w:1e3fbb68-ac6c-4019-9e68-e48522662f42/?utm_source=claude_desktop",
                    "authors": "G. Prem Premkumar",
                    "year": 1994
                }
            ]
        }
    ],
    "Which payload problem do event-based developers report?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-193",
            "claim": "Developers who build event-based communication between microservices meet problems with large event payloads, event schemas, debugging event flows, and event dependencies and ordering.",
            "grade": "moderate",
            "boundary": "Repository-mining study of over 8,000 Stack Overflow questions.",
            "role": "key",
            "sources": [
                {
                    "n": 253,
                    "title": "An Empirical Study on Challenges of Event Management in Microservice Architectures",
                    "url": "https://consensus.app/papers/details/w:695dcf8b-2980-4eaf-88b0-e837ee5c1be8/?utm_source=claude_desktop",
                    "authors": "Rodrigo Laigner et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which pipeline problem area does this belong to?": [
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
    "Which problem do event-based developers often report?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-193",
            "claim": "Developers who build event-based communication between microservices meet problems with large event payloads, event schemas, debugging event flows, and event dependencies and ordering.",
            "grade": "moderate",
            "boundary": "Repository-mining study of over 8,000 Stack Overflow questions.",
            "role": "key",
            "sources": [
                {
                    "n": 253,
                    "title": "An Empirical Study on Challenges of Event Management in Microservice Architectures",
                    "url": "https://consensus.app/papers/details/w:695dcf8b-2980-4eaf-88b0-e837ee5c1be8/?utm_source=claude_desktop",
                    "authors": "Rodrigo Laigner et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which problem type affects integrations from design to maintenance?": [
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
    "Which protocol failed at about double the rate?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-100",
            "claim": "In a production federation proxy, sign-on failures were rare (nearly 3,000 failures against 447,428 successful authentications over 30 months), and OpenID Connect failed at about double the rate of SAML.",
            "grade": "moderate",
            "boundary": "CILogon, a research federation proxy with 250+ identity providers, 150+ applications and 8,000+ active users",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Investigating Root Causes of Authentication Failures Using a SAML and OIDC Observatory",
                    "url": "https://consensus.app/papers/details/w:86cd2aad-5ca4-4fc6-b14a-18a91ffaed71/?utm_source=claude_desktop",
                    "authors": "Basney et al.",
                    "year": 2020
                }
            ]
        },
        {
            "area": "systems_integration",
            "claimId": "systems_integration-113",
            "claim": "OpenID Connect is simpler than SAML, so OpenID Connect sign-on fails less often in production.",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by one production dataset",
            "role": "distractor",
            "sources": [
                {
                    "n": 124,
                    "title": "Investigating Root Causes of Authentication Failures Using a SAML and OIDC Observatory",
                    "url": "https://consensus.app/papers/details/w:86cd2aad-5ca4-4fc6-b14a-18a91ffaed71/?utm_source=claude_desktop",
                    "authors": "Basney et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which providers dominate third-party sign-on on the web?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-105",
            "claim": "Third-party sign-on on the web is concentrated in a few large identity providers: 58 percent of the top 10,000 websites with a login accept Google, Facebook or Apple, and websites skew toward popular identity providers more than they do toward popular content providers.",
            "grade": "moderate",
            "boundary": "Consumer websites, large-scale crawls of top-ranked sites, 2014 to 2023. Not enterprise federation",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "The Prevalence of Single Sign-On on the Web: Towards the Next Generation of Web Content Measurement",
                    "url": "https://consensus.app/papers/details/w:91640423-5bda-4c99-bf39-3cafb0906d89/?utm_source=claude_desktop",
                    "authors": "Ardi et al.",
                    "year": 2023
                },
                {
                    "n": 133,
                    "title": "Third-Party Identity Management Usage on the Web",
                    "url": "https://consensus.app/papers/details/w:d4029a9e-ac04-4b04-a26f-da432faa4b41/?utm_source=claude_desktop",
                    "authors": "Vapen et al.",
                    "year": 2014
                },
                {
                    "n": 134,
                    "title": "A Look at the Third-Party Identity Management Landscape",
                    "url": "https://consensus.app/papers/details/w:35d36528-20e1-4431-881f-107511bb05c7/?utm_source=claude_desktop",
                    "authors": "Vapen et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Which reason do developers name most for skipping updates?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-81",
            "claim": "Developers name breaking changes and migration effort as their main reasons not to update a dependency",
            "grade": "moderate",
            "boundary": "Survey of 62 developers in [Mirhosseini], 25 interviews in [Pashchenko], and reasons reported in [Wang]. Open-source and enterprise library dependencies",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Can automated pull requests encourage software developers to upgrade out-of-date dependencies?",
                    "url": "https://consensus.app/papers/details/w:000d9430-38fa-4baf-b74f-bf39ab930370/?utm_source=claude_desktop",
                    "authors": "Samim Mirhosseini et al.",
                    "year": 2017
                },
                {
                    "n": 99,
                    "title": "A Qualitative Study of Dependency Management and Its Security Implications",
                    "url": "https://consensus.app/papers/details/w:77cb2cf5-2b30-43cb-8512-24ae231b5cd2/?utm_source=claude_desktop",
                    "authors": "Пащенко Иван Николаевич et al.",
                    "year": 2020
                },
                {
                    "n": 83,
                    "title": "An Empirical Study of Usages, Updates and Risks of Third-Party Libraries in Java Projects",
                    "url": "https://consensus.app/papers/details/w:8eac16c2-c962-4d68-9557-ca92265fd9c4/?utm_source=claude_desktop",
                    "authors": "Ying Wang et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which sector does the legacy-copying evidence cover?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-131",
            "claim": "Requirements for a system that replaces a legacy system often copy legacy features and the processes that the legacy system shaped, because analysts do little critical analysis and want to avoid the risk of organizational change.",
            "grade": "moderate",
            "boundary": "Public sector practitioners: one survey and a series of interviews in one dissertation.",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Digital Government Systems: Tackling The Legacy Problem Through A Game-Based Approach To Business Requirements Analysis",
                    "url": "https://consensus.app/papers/details/w:4d2458b7-abbb-40d4-bcc4-8bda41339f84/?utm_source=claude_desktop",
                    "authors": "Assia Alexandrova",
                    "year": 2018
                }
            ]
        }
    ],
    "Which separate problem area does that list miss?": [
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
    "Which server was likely more spec compliant?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-98",
            "claim": "FHIR servers whose developers used validation and testing tools regularly were more compliant with the FHIR specification.",
            "grade": "moderate",
            "boundary": "Usage and result data from two testing tools, Crucible and Touchstone, for FHIR servers. Correlational",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Validation and Testing of Fast Healthcare Interoperability Resources Standards Compliance: Data Analysis",
                    "url": "https://consensus.app/papers/details/w:5f47656b-d8a7-48d7-8f79-cd3c63b5675d/?utm_source=claude_desktop",
                    "authors": "Walonoski et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Which side set the retry policy there?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-192",
            "claim": "On one fintech webhook platform, retry behavior chosen by failure category kept delivery success at 99.35 percent while cutting total retry load by 68 percent and median recovery latency from 10 minutes to 1 minute.",
            "grade": "moderate",
            "boundary": "One platform, a replay simulation from about one million anonymized production webhook deliveries. The sender controls the retry policy.",
            "role": "key",
            "sources": [
                {
                    "n": 251,
                    "title": "Smarter Webhook Retries: Category-Aware Decision Logic for Large-Scale Delivery Platforms",
                    "url": "https://consensus.app/papers/details/w:bf25920c-5064-4837-95aa-cdde2e49753f/?utm_source=claude_desktop",
                    "authors": "Seema Shrikant",
                    "year": 2026
                },
                {
                    "n": 252,
                    "title": "Enhancing Retry Policies for Webhook Delivery in Fintech Platforms",
                    "url": "https://consensus.app/papers/details/w:0c2659a1-c39f-4d11-8a27-bdd00b8753b4/?utm_source=claude_desktop",
                    "authors": "Seema Shrikant",
                    "year": 2025
                }
            ]
        }
    ],
    "Which sites did the 50-country study measure?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-180",
            "claim": "Across vantage points in 50 countries, three third-party providers serve on average about 92 percent of popular websites, and critical dependence on a single provider ranges from 5 to 60 percent by country.",
            "grade": "moderate",
            "boundary": "Regional top 500 websites in 50 countries, DNS, CDN and certificate authority only.",
            "role": "key",
            "sources": [
                {
                    "n": 235,
                    "title": "Each at its Own Pace: Third-Party Dependency and Centralization Around the World",
                    "url": "https://consensus.app/papers/details/w:d48096d9-855c-49bd-a8c8-e470c0f6f4d0/?utm_source=claude_desktop",
                    "authors": "Rashna Kumar et al.",
                    "year": 2023
                },
                {
                    "n": 236,
                    "title": "A First Look at Third-Party Service Dependencies of Web Services in Africa",
                    "url": "https://consensus.app/papers/details/w:93f751a4-9509-44e0-b329-dc699d4ec027/?utm_source=claude_desktop",
                    "authors": "Aqsa Kashaf et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which source do you trust for the fee rule?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-133",
            "claim": "When a legacy system is reverse engineered, its code is a more reliable source of its rules than its documentation, because the documentation drifts as the system changes.",
            "grade": "moderate",
            "boundary": "Industrial rule extraction work, a re-implementation method and one port operator modernization.",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "Business rule extraction from legacy code",
                    "url": "https://consensus.app/papers/details/w:2e17f477-f735-4f6f-a398-485b5932cc61/?utm_source=claude_desktop",
                    "authors": "Hai Ping Huang et al.",
                    "year": 2002
                },
                {
                    "n": 163,
                    "title": "Re-implementing a legacy system",
                    "url": "https://consensus.app/papers/details/w:a48dc0f9-f808-4e22-b8d5-ff6c5918dc8a/?utm_source=claude_desktop",
                    "authors": "Harry Marsh Sneed et al.",
                    "year": 2019
                },
                {
                    "n": 164,
                    "title": "IP-Preserving Enterprise System Modernization via LLM-Driven Specification Extraction and Multi-target Code Generation",
                    "url": "https://consensus.app/papers/details/w:82155577-27c5-4abc-abd1-03a1d9d6591b/?utm_source=claude_desktop",
                    "authors": "Andreas Biesdorf et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which source of legacy business rules is more reliable?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-133",
            "claim": "When a legacy system is reverse engineered, its code is a more reliable source of its rules than its documentation, because the documentation drifts as the system changes.",
            "grade": "moderate",
            "boundary": "Industrial rule extraction work, a re-implementation method and one port operator modernization.",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "Business rule extraction from legacy code",
                    "url": "https://consensus.app/papers/details/w:2e17f477-f735-4f6f-a398-485b5932cc61/?utm_source=claude_desktop",
                    "authors": "Hai Ping Huang et al.",
                    "year": 2002
                },
                {
                    "n": 163,
                    "title": "Re-implementing a legacy system",
                    "url": "https://consensus.app/papers/details/w:a48dc0f9-f808-4e22-b8d5-ff6c5918dc8a/?utm_source=claude_desktop",
                    "authors": "Harry Marsh Sneed et al.",
                    "year": 2019
                },
                {
                    "n": 164,
                    "title": "IP-Preserving Enterprise System Modernization via LLM-Driven Specification Extraction and Multi-target Code Generation",
                    "url": "https://consensus.app/papers/details/w:82155577-27c5-4abc-abd1-03a1d9d6591b/?utm_source=claude_desktop",
                    "authors": "Andreas Biesdorf et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which success factor did this plan skip?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-154",
            "claim": "Post-merger information systems integration succeeds more often with good merger and integration planning, communication to the IS function, end-user involvement and an expert integration team.",
            "grade": "moderate",
            "boundary": "A survey of senior IS executives after US public mergers from 2004 to 2007, and a mixed-methods study of three large acquiring banks in Brazil.",
            "role": "key",
            "sources": [
                {
                    "n": 191,
                    "title": "Post-Merger Technology Integration: Influential Organization and Information Systems Factors",
                    "url": "https://consensus.app/papers/details/w:b649aa4a-4503-4221-ae85-aaad6bc0e0e3/?utm_source=claude_desktop",
                    "authors": "Gianilda A. Morsell et al.",
                    "year": 2009
                },
                {
                    "n": 192,
                    "title": "Relevant Factors in The Post-Merger Systems Integration and Information Technology in Brazilian Banks",
                    "url": "https://consensus.app/papers/details/w:13abb1b9-289c-465c-a4a5-d4b2158933a4/?utm_source=claude_desktop",
                    "authors": "Marcel Ginotti Pires et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Which success factor do SOA migration cases share?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-125",
            "claim": "In case studies of legacy-to-SOA migration, governance of the services, meaning policies to define, publish and maintain them, appears as a success factor across cases.",
            "grade": "moderate",
            "boundary": "Five European companies, and four published migration cases. Interview and case analysis only.",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "Factors Affecting Success in Migration of Legacy Systems to Service-Oriented Architecture (SOA) - Shared Experiences from Five Case Companies",
                    "url": "https://consensus.app/papers/details/w:ba6f5186-30d7-41e6-a21a-8b609a53fe63/?utm_source=claude_desktop",
                    "authors": "Negar Shahbaz et al.",
                    "year": 2009
                },
                {
                    "n": 152,
                    "title": "SOA migration case studies and lessons learned",
                    "url": "https://consensus.app/papers/details/w:dc0d9f29-84bc-45ac-95a7-8d496445a4a2/?utm_source=claude_desktop",
                    "authors": "Pushparani Bhallamudi et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "Which systems did the error-handling study cover?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-183",
            "claim": "Most catastrophic failures in five distributed data systems came from faulty handling of errors that the system had already signaled, and simple tests of the error-handling code would have prevented the majority of them.",
            "grade": "moderate",
            "boundary": "198 randomly selected user-reported failures in Cassandra, HBase, HDFS, Hadoop MapReduce and Redis.",
            "role": "key",
            "sources": [
                {
                    "n": 239,
                    "title": "Simple Testing Can Prevent Most Critical Failures --- An Analysis of Production Failures in Distributed Data-intensive Systems",
                    "url": "https://consensus.app/papers/details/w:9fce2712-31e7-4196-acd0-d42dbd663da8/?utm_source=claude_desktop",
                    "authors": "Ding Yuan et al.",
                    "year": 2014
                },
                {
                    "n": 240,
                    "title": "Understanding Exception-Related Bugs in Large-Scale Cloud Systems",
                    "url": "https://consensus.app/papers/details/w:2dd2a833-0238-4fc8-a137-0b60cc931fa0/?utm_source=claude_desktop",
                    "authors": "Haicheng Chen et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which task did implementers name as a pain point?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-29",
            "claim": "Mapping local data to a standard terminology and choosing a profile are major pain points for implementers of a national exchange platform",
            "grade": "moderate",
            "boundary": "Messages in one developer group for one national platform",
            "role": "key",
            "sources": [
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
    "Which testing technique do such practitioners use most often?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-46",
            "claim": "Practitioners who test heterogeneous systems use manual exploratory testing most often, and they are undecided whether their techniques detect interoperability issues",
            "grade": "moderate",
            "boundary": "27 survey responses",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Heterogeneous Systems Testing Techniques: An Exploratory Survey",
                    "url": "https://consensus.app/papers/details/w:69f1aa04-50e1-408d-b5f9-157762b141c6/?utm_source=claude_desktop",
                    "authors": "Ahmad Nauman Ghazi",
                    "year": 2015
                }
            ]
        }
    ],
    "Which timeout root cause did the teammate introduce?": [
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
    "Which timeout root cause does this code show?": [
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
    "Which timeout root cause fits these symptoms?": [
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
    "Which validation approach found no errors for 12 months?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-128",
            "claim": "Validation of migrated records with a statistically sized random sample for each data type found no errors in the migrated data during 12 months after go-live.",
            "grade": "moderate",
            "boundary": "One hospital electronic health record conversion.",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "A rational approach to legacy data validation when transitioning between electronic health record systems",
                    "url": "https://consensus.app/papers/details/w:a5b5ef14-c520-4488-8ca7-8c6bef63fff0/?utm_source=claude_desktop",
                    "authors": "Natalie M. Pageler et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Who do client developers report controls the change pace?": [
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
    "Who likely reports the wider range of API issues?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-14",
            "claim": "Developers who use more web APIs report a wider range of web API issue types",
            "grade": "moderate",
            "boundary": "Survey of 191 web API users",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Web APIs: Features, Issues, and Expectations – A Large-Scale Empirical Study of Web APIs From Two Publicly Accessible Registries Using Stack Overflow and a User Survey",
                    "url": "https://consensus.app/papers/details/w:06da7be4-c5c8-434c-bf35-d4021b357e0f/?utm_source=claude_desktop",
                    "authors": "Neng Zhang",
                    "year": 2022
                }
            ]
        }
    ],
    "Who took part in most data migration processes?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-129",
            "claim": "In a government data migration, non-technical data governance roles took part in 65 percent of the migration processes, so most data quality work in the migration was not technical.",
            "grade": "moderate",
            "boundary": "One central government case in Indonesia.",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "The role of data governance in a high-level approach of data migration to open data",
                    "url": "https://consensus.app/papers/details/w:b3974719-6a1c-4191-ac84-36be31d417d1/?utm_source=claude_desktop",
                    "authors": "Alivia Yulfitri et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Who usually decides the message subset in that pairing?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-102",
            "claim": "An EDI standard does not fix one message format: each trading relationship negotiates its own subset and local meaning of the standard message, and the dominant partner usually decides it.",
            "grade": "moderate",
            "boundary": "Qualitative case analyses and standards analyses of EDI and EDIFACT, 1994 to 2000",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Binary trading relations and the limits of EDI standards: the Procrustean bed of standards",
                    "url": "https://consensus.app/papers/details/w:11fccaa6-b034-4eaf-aca0-c1200be9afb9/?utm_source=claude_desktop",
                    "authors": "Damsgaard et al.",
                    "year": 2000
                },
                {
                    "n": 127,
                    "title": "The pragmatics of electronic data interchange: The use of EDI will unify business procedures",
                    "url": "https://consensus.app/papers/details/w:2e4f6ca8-a687-4711-9492-56e8876b266d/?utm_source=claude_desktop",
                    "authors": "Horluck",
                    "year": 1994
                },
                {
                    "n": 128,
                    "title": "Meta Messages in Electronic Data Interchange (EDI)",
                    "url": "https://consensus.app/papers/details/w:1f0c06ad-8639-40b0-a79e-f07ff74080cd/?utm_source=claude_desktop",
                    "authors": "Huemer et al.",
                    "year": 1999
                }
            ]
        }
    ],
    "Whose effort does mainframe API exposure take?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-138",
            "claim": "Exposing mainframe functions as APIs takes significant effort from experienced mainframe developers, and static analysis tools cut the API signature work from weeks to minutes and the refactoring effort by 15 to 50 percent.",
            "grade": "moderate",
            "boundary": "IBM-authored studies on GENAPP and industrial mainframe applications, with a qualitative survey of nine developers.",
            "role": "key",
            "sources": [
                {
                    "n": 168,
                    "title": "Enabling Communication via APIs for Mainframe Applications",
                    "url": "https://consensus.app/papers/details/w:643d2401-57d2-417e-96d4-b9eca4fe9cd7/?utm_source=claude_desktop",
                    "authors": "Vini Kanvar et al.",
                    "year": 2024
                },
                {
                    "n": 169,
                    "title": "Pattern-Guided Static Analysis for APIfication of COBOL Monoliths",
                    "url": "https://consensus.app/papers/details/w:39fbb2d5-be5e-4072-8fcd-44a917589fc1/?utm_source=claude_desktop",
                    "authors": "Vini Kanvar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Whose side did most payment API faults trace to?": [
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
    "Why do legacy manuals lose reliability over time?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-133",
            "claim": "When a legacy system is reverse engineered, its code is a more reliable source of its rules than its documentation, because the documentation drifts as the system changes.",
            "grade": "moderate",
            "boundary": "Industrial rule extraction work, a re-implementation method and one port operator modernization.",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "Business rule extraction from legacy code",
                    "url": "https://consensus.app/papers/details/w:2e17f477-f735-4f6f-a398-485b5932cc61/?utm_source=claude_desktop",
                    "authors": "Hai Ping Huang et al.",
                    "year": 2002
                },
                {
                    "n": 163,
                    "title": "Re-implementing a legacy system",
                    "url": "https://consensus.app/papers/details/w:a48dc0f9-f808-4e22-b8d5-ff6c5918dc8a/?utm_source=claude_desktop",
                    "authors": "Harry Marsh Sneed et al.",
                    "year": 2019
                },
                {
                    "n": 164,
                    "title": "IP-Preserving Enterprise System Modernization via LLM-Driven Specification Extraction and Multi-target Code Generation",
                    "url": "https://consensus.app/papers/details/w:82155577-27c5-4abc-abd1-03a1d9d6591b/?utm_source=claude_desktop",
                    "authors": "Andreas Biesdorf et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why do per-system tests miss interaction failures?": [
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
    "Why does federation adoption slow in such infrastructures?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-60",
            "claim": "Existing federation standards share shortcomings that slow adoption in large heterogeneous service infrastructures",
            "grade": "moderate",
            "boundary": "One standards analysis, supported by the complexity barrier in [36]",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Federated Identity Management: Shortcomings of existing standards",
                    "url": "https://consensus.app/papers/details/w:5418ad67-9fc0-4dc9-b070-83c32fa76bf2/?utm_source=claude_desktop",
                    "authors": "Wolfgang Hommel and Helmut Reiser"
                },
                {
                    "n": 36,
                    "title": "Benefits of Federated Identity Management - A Survey from an Integrated Operations Viewpoint",
                    "url": "https://consensus.app/papers/details/w:998acc68-18af-4851-80a3-8acc7f0e3ef4/?utm_source=claude_desktop",
                    "authors": "Jostein Jensen",
                    "year": 2011
                }
            ]
        }
    ],
    "Why does FHIR exchange often still need work?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-92",
            "claim": "Implementations of HL7 FHIR often require customization, and the customization complicates interoperability between the systems that use it.",
            "grade": "moderate",
            "boundary": "Systematic review of 99 studies of FHIR, OMOP-CDM and openEHR, 2021 to 2024, mostly research settings (87 percent)",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Challenges of health data standard adoption and usage: a systematic review",
                    "url": "https://consensus.app/papers/details/w:7cbde814-b463-4f8e-a2cd-71b34c686057/?utm_source=claude_desktop",
                    "authors": "Marfoglia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why does that plan often fail for web APIs?": [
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
    "Why is recall lower than precision here?": [
        {
            "area": "systems_integration",
            "claimId": "systems_integration-96",
            "claim": "When records are linked across organizations on names and dates of birth, the errors are mostly missed matches rather than false matches: precision stays above 95 percent while recall is lower, because names are misspelled or change.",
            "grade": "moderate",
            "boundary": "US health data, deterministic and token-based privacy-preserving linkage, and one vendor linkage tool between two academic centers",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Accuracy of privacy preserving record linkage for real world data in the United States: a systemic review",
                    "url": "https://consensus.app/papers/details/w:ad779dd4-71e5-403e-8cb0-e08f9cf7c155/?utm_source=claude_desktop",
                    "authors": "Tyagi et al.",
                    "year": 2024
                },
                {
                    "n": 117,
                    "title": "Real-World Matching Performance of Deidentified Record-Linking Tokens",
                    "url": "https://consensus.app/papers/details/w:c746ee57-70fc-4f9f-a02d-ddc260b16626/?utm_source=claude_desktop",
                    "authors": "Bernstam et al.",
                    "year": 2022
                },
                {
                    "n": 118,
                    "title": "Accuracy of an Electronic Health Record Patient Linkage Module Evaluated between Neighboring Academic Health Care Centers",
                    "url": "https://consensus.app/papers/details/w:5239bbde-3d9b-4dde-84d8-a07590abe97c/?utm_source=claude_desktop",
                    "authors": "Ross et al.",
                    "year": 2020
                }
            ]
        }
    ],
};
