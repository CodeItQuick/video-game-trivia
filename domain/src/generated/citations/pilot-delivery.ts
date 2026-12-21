// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: pilot_delivery

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "How common are such outdated references in projects?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-33",
            "claim": "Outdated references in repository documentation are pervasive: most of over 3,000 GitHub projects contained at least one at some point in their history",
            "grade": "moderate",
            "boundary": "Outdated references in the documentation of open-source GitHub projects, 2023 [20]. The row counts references, not wrong instructions. A 2026 analysis of executable README instructions found that their drift is systematic and rarely repaired (Kassab), and the new README drift row grades that",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Detecting outdated code element references in software repository documentation",
                    "url": "https://consensus.app/papers/details/w:7bc1bfd9-9a1d-4126-8a86-94e835dc8e17/?utm_source=claude_desktop",
                    "authors": "Wen Siang Tan",
                    "year": 2023
                }
            ]
        }
    ],
    "How did engineers acquire software knowledge in maintenance transfers?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-18",
            "claim": "The most critical knowledge in a maintenance transfer is knowledge of the software itself, and engineers acquire it through guided learning tasks on real work with direction from experts",
            "grade": "moderate",
            "boundary": "Five transfers at one Swiss bank, 2020 [5], and a 2013 thesis over eight longitudinal maintenance offshoring cases by the same author. A 2020 grounded theory of recorded industrial pair programming sessions agrees: gaps in project-specific system knowledge hampered a session more than gaps in general programming knowledge. Laboratory experiments agree that people learn best by observation [23]",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Knowledge Transfer in Software Maintenance Outsourcing: The Key Roles of Software Knowledge and Guided Learning Tasks",
                    "url": "https://consensus.app/papers/details/w:70d3afb0-d150-427b-bbcc-fc49c3095dfe/?utm_source=claude_desktop",
                    "authors": "Oliver Krancher and Jens Dibbern",
                    "year": 2020
                },
                {
                    "n": 23,
                    "title": "Transition Process and Performance in IT Outsourcing: Evidence from a Field Study and Laboratory Experiments",
                    "url": "https://consensus.app/papers/details/w:657268f5-98f9-4334-8e03-e6b2b5f75791/?utm_source=claude_desktop",
                    "authors": "Vinay Tiwari",
                    "year": 2010
                }
            ]
        },
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-20",
            "claim": "A complete handover document is enough to transfer a system to a new team",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Software knowledge came from guided tasks [5], a manual was the weakest mechanism tested [23], support teams stayed dependent on the project team despite documents [6], and a 2021 model treats documents and personal interaction as co-agents [28]",
            "role": "distractor",
            "sources": [
                {
                    "n": 5,
                    "title": "Knowledge Transfer in Software Maintenance Outsourcing: The Key Roles of Software Knowledge and Guided Learning Tasks",
                    "url": "https://consensus.app/papers/details/w:70d3afb0-d150-427b-bbcc-fc49c3095dfe/?utm_source=claude_desktop",
                    "authors": "Oliver Krancher and Jens Dibbern",
                    "year": 2020
                },
                {
                    "n": 23,
                    "title": "Transition Process and Performance in IT Outsourcing: Evidence from a Field Study and Laboratory Experiments",
                    "url": "https://consensus.app/papers/details/w:657268f5-98f9-4334-8e03-e6b2b5f75791/?utm_source=claude_desktop",
                    "authors": "Vinay Tiwari",
                    "year": 2010
                },
                {
                    "n": 6,
                    "title": "The ERP post-implementation stage: a knowledge transfer challenge",
                    "url": "https://consensus.app/papers/details/w:0681ee3e-e6e4-490a-b082-8a4feef92246/?utm_source=claude_desktop",
                    "authors": "Sylvain Goyette et al.",
                    "year": 2022
                },
                {
                    "n": 28,
                    "title": "Agility and system documentation in large-scale enterprise system projects: a knowledge management perspective",
                    "url": "https://consensus.app/papers/details/w:00281beb-7a4c-49fe-a491-c3b77439da06/?utm_source=claude_desktop",
                    "authors": "Makoto Nakayama",
                    "year": 2021
                }
            ]
        }
    ],
    "How do the risks behave across its phases?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-23",
            "claim": "A transition moves through distinct phases, and the knowledge at risk and the decisions needed change from phase to phase",
            "grade": "moderate",
            "boundary": "Four phases in a four-year European to Indian transition, 2018 [24]. Three phases in a longitudinal utility case, 2009 [25]",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Exploring the transition phase in offshore outsourcing: Decision making amidst knowledge at risk",
                    "url": "https://consensus.app/papers/details/w:6db9feeb-d41a-4fed-8262-8cd5ca6f9913/?utm_source=claude_desktop",
                    "authors": "Christopher Williams and Susanne Durst",
                    "year": 2018
                },
                {
                    "n": 25,
                    "title": "TRANSITION DURING OFFSHORE OUTSOURCING : A PROCESS MODEL Social and Organizational Aspects of Information Systems",
                    "url": "https://consensus.app/papers/details/w:0f61f0ee-2853-4318-8a90-0ffc92225ada/?utm_source=claude_desktop",
                    "authors": "Vinay Tiwari",
                    "year": 2009
                }
            ]
        }
    ],
    "How large is the measured effect of participation?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-12",
            "claim": "User participation in development has a small to moderate positive effect on system success, stronger on attitudes and satisfaction than on productivity",
            "grade": "strong",
            "boundary": "Meta-analyses of 25 studies [34] and 82 studies [36], a review of 87 studies in which 52 were positive, 12 negative and 23 uncertain [35], and a meta-analysis of structural models [55]. The elicitation side belongs to `customer_discovery`",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "The effect of user engagement on system success: A meta-analytical integration of research findings",
                    "url": "https://consensus.app/papers/details/w:0a3f43c5-2d13-4e5e-b741-0b35cea95519/?utm_source=claude_desktop",
                    "authors": "Mark I. Hwang and Ron G. Thorn",
                    "year": 1999
                },
                {
                    "n": 36,
                    "title": "The Role of User Participation in Information Systems Development: Implications from a Meta-Analysis",
                    "url": "https://consensus.app/papers/details/w:a25c9e3f-c0b4-4f27-81c2-5618ef7e3ed0/?utm_source=claude_desktop",
                    "authors": "Jun He and William Richard King",
                    "year": 2008
                },
                {
                    "n": 35,
                    "title": "A systematic review on the relationship between user involvement and system success",
                    "url": "https://consensus.app/papers/details/w:06835ba4-139d-495f-b810-3411cee8d907/?utm_source=claude_desktop",
                    "authors": "Muneera Bano and Didar Zowghi",
                    "year": 2014
                },
                {
                    "n": 55,
                    "title": "Understanding the Influence of User Participation and Involvement on System Success – a Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/w:c3eaf7e0-50a0-49be-aa63-55e4ba59d49f/?utm_source=claude_desktop",
                    "authors": "Ulrike Abelein and Barbara Paech",
                    "year": 2013
                }
            ]
        },
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-13",
            "claim": "Extensive user participation is enough by itself to make a system succeed",
            "grade": "folklore",
            "boundary": "Searched for and contradicted [36][35][37]. The belief is documented: a 1989 case analysis names user involvement is beneficial among five widely held beliefs of systems analysts and finds a large gap between belief and practice (Newman 1989, International Journal of Information Management, returned by this pass)",
            "role": "distractor",
            "sources": [
                {
                    "n": 36,
                    "title": "The Role of User Participation in Information Systems Development: Implications from a Meta-Analysis",
                    "url": "https://consensus.app/papers/details/w:a25c9e3f-c0b4-4f27-81c2-5618ef7e3ed0/?utm_source=claude_desktop",
                    "authors": "Jun He and William Richard King",
                    "year": 2008
                },
                {
                    "n": 35,
                    "title": "A systematic review on the relationship between user involvement and system success",
                    "url": "https://consensus.app/papers/details/w:06835ba4-139d-495f-b810-3411cee8d907/?utm_source=claude_desktop",
                    "authors": "Muneera Bano and Didar Zowghi",
                    "year": 2014
                },
                {
                    "n": 37,
                    "title": "User Involvement and MIS Success: A Review of Research",
                    "url": "https://consensus.app/papers/details/w:4c40d4b0-5ce5-497e-8bd6-d7d2094244f1/?utm_source=claude_desktop",
                    "authors": "Blake Ives and Margrethe H. Olson",
                    "year": 1984
                }
            ]
        }
    ],
    "How long did benefits take in measured rollouts?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-08",
            "claim": "The benefits of an enterprise system arrive long after go-live: four companies took on average 18.5 months to realize them, after a drop in performance in the first months",
            "grade": "moderate",
            "boundary": "ERP systems in manufacturing and industry. The 18.5-month average comes from 24 months of KPI data in four companies, 2026 [41]. Korean firms in 2013 failed to gain benefit after go-live [42]. At one US manufacturer, a 2002 natural experiment saw the dip end within several months (McAfee 2002, Production and Operations Management, returned by this pass), so the length of the delay varies by firm and by measure",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "Benefit Management for ERP systems",
                    "url": "https://consensus.app/papers/details/w:69f9ff87-6cde-45d4-83b5-dd454772ffb2/?utm_source=claude_desktop",
                    "authors": "Gerhard Jurasek",
                    "year": 2026
                },
                {
                    "n": 42,
                    "title": "Factors affecting the performance of Enterprise Resource Planning (ERP) systems in the post-implementation stage",
                    "url": "https://consensus.app/papers/details/w:48efb679-4ceb-4512-83c7-75c8b830f047/?utm_source=claude_desktop",
                    "authors": "Young Mok Ha and Hyung Jun Ahn",
                    "year": 2013
                }
            ]
        },
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-09",
            "claim": "Go-live is the end of a delivery, and the project team can leave once the system is live",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Benefits took 18.5 months on average [41], post-implementation effort predicted performance [42], users kept learning after go-live [43], and support teams stayed dependent on the project team long after the project closed [6]",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "Benefit Management for ERP systems",
                    "url": "https://consensus.app/papers/details/w:69f9ff87-6cde-45d4-83b5-dd454772ffb2/?utm_source=claude_desktop",
                    "authors": "Gerhard Jurasek",
                    "year": 2026
                },
                {
                    "n": 42,
                    "title": "Factors affecting the performance of Enterprise Resource Planning (ERP) systems in the post-implementation stage",
                    "url": "https://consensus.app/papers/details/w:48efb679-4ceb-4512-83c7-75c8b830f047/?utm_source=claude_desktop",
                    "authors": "Young Mok Ha and Hyung Jun Ahn",
                    "year": 2013
                },
                {
                    "n": 43,
                    "title": "Drivers and effects of enterprise resource planning post-implementation learning",
                    "url": "https://consensus.app/papers/details/w:af991970-47fa-47da-8875-eb5ee873d29c/?utm_source=claude_desktop",
                    "authors": "Hsiu-Hua Chang and Huey-Wen Chou",
                    "year": 2009
                },
                {
                    "n": 6,
                    "title": "The ERP post-implementation stage: a knowledge transfer challenge",
                    "url": "https://consensus.app/papers/details/w:0681ee3e-e6e4-490a-b082-8a4feef92246/?utm_source=claude_desktop",
                    "authors": "Sylvain Goyette et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How well established is that causal link?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-49",
            "claim": "The causal link between the quality of a handoff and later scope drift is weakly established",
            "grade": "moderate",
            "boundary": "A 2026 systematic review of 48 studies, a preprint. A statement about the literature",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Information Loss at IT Project Phase Boundaries: A Systematic Review",
                    "url": "https://consensus.app/papers/details/w:bdb4c023-d61b-40c9-8bbb-bdbd8c0efb4b/?utm_source=claude_desktop",
                    "authors": "Abhishek Singh",
                    "year": 2026
                }
            ]
        }
    ],
    "What did that study find about newcomer retention?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-38",
            "claim": "Expert involvement in newcomer tasks correlates positively with successful contributions but negatively with newcomer retention",
            "grade": "moderate",
            "boundary": "48,402 good first issues in 964 repositories, 2023. Correlational",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Is It Enough to Recommend Tasks to Newcomers? Understanding Mentoring on Good First Issues",
                    "url": "https://consensus.app/papers/details/w:2e38a032-de29-461a-b0b0-830675c3cf4e/?utm_source=claude_desktop",
                    "authors": "Xin Lin Tan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What do agile practitioners themselves report?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-30",
            "claim": "Agile practitioners rate documentation as important and report too little of it in their projects",
            "grade": "moderate",
            "boundary": "79 practitioners in 13 countries [26]. A 2023 review of 74 studies found a minimal level of documentation essential [59]",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "General Terms",
                    "url": "https://consensus.app/papers/details/w:1c24c171-3ca4-4587-a943-9b4319c9ce0a/?utm_source=claude_desktop",
                    "authors": "Christoph Johann Stettina and Werner Heijstek"
                },
                {
                    "n": 59,
                    "title": "Documentation Practices in Agile Software Development: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/w:9402ffca-0d04-425d-b2a7-529460b09f86/?utm_source=claude_desktop",
                    "authors": "Md Athikul Islam",
                    "year": 2023
                }
            ]
        },
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-29",
            "claim": "Agile teams do not need documentation, because face-to-face conversation replaces it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Over half of 79 agile practitioners found documentation important and did not agree with the face-to-face principle [26], 58 practitioners described deliberate documentation strategies [27], and 19 agile teams used 55 artefacts [58]",
            "role": "distractor",
            "sources": [
                {
                    "n": 26,
                    "title": "General Terms",
                    "url": "https://consensus.app/papers/details/w:1c24c171-3ca4-4587-a943-9b4319c9ce0a/?utm_source=claude_desktop",
                    "authors": "Christoph Johann Stettina and Werner Heijstek"
                },
                {
                    "n": 27,
                    "title": "Documentation strategies on agile software development projects",
                    "url": "https://consensus.app/papers/details/w:3d5cef21-bcba-4048-a8d1-28be6e7fe92c/?utm_source=claude_desktop",
                    "authors": "Rashina Hoda",
                    "year": 2012
                },
                {
                    "n": 58,
                    "title": "Working software over comprehensive documentation – Rationales of agile teams for artefacts usage",
                    "url": "https://consensus.app/papers/details/w:ed006753-cf25-427d-9f4e-2bf954705afe/?utm_source=claude_desktop",
                    "authors": "Gerard Wagenaar et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What do industry practitioners prefer before company-wide rollout?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-47",
            "claim": "Industry practitioners want company-specific pilot projects before a company-wide roll-out, more than academic empirical evaluation",
            "grade": "moderate",
            "boundary": "Mixed-methods survey on technology transfer in software engineering, 2023",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "An industry survey on approaches, success factors, and barriers for technology transfer in software engineering",
                    "url": "https://consensus.app/papers/details/w:a8b8dca8-ef56-4a89-8dae-147cc854841b/?utm_source=claude_desktop",
                    "authors": "Marian Daun et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What do long studies of successful pilots show?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-01",
            "claim": "Many technology pilots do not scale up, spread or last, and programs with complexity in several domains rarely, if ever, became part of routine service",
            "grade": "strong",
            "boundary": "Health and care technology. Six programs followed for up to three years plus a review of 28 frameworks [29], a 2026 review of 19 East African studies in which no intervention met its scale-up criteria [33], and a national registry that needed seven years of pilots to reach scale [32]",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Beyond Adoption: A New Framework for Theorizing and Evaluating Nonadoption, Abandonment, and Challenges to the Scale-Up, Spread, and Sustainability of Health and Care Technologies",
                    "url": "https://consensus.app/papers/details/w:47c0203c-56d5-4197-9f15-576c16410c2c/?utm_source=claude_desktop",
                    "authors": "Trisha Greenhalgh et al.",
                    "year": 2017
                },
                {
                    "n": 33,
                    "title": "A systematic review: Evaluating the implementation determinants and progress of artificial intelligence, big data, and cloud computing with East African healthcare systems",
                    "url": "https://consensus.app/papers/details/w:f12bf24e-b03e-49a7-87a1-c900314dad1a/?utm_source=claude_desktop",
                    "authors": "Raidah R Gangji and Mohamed Zahir Alimohamed",
                    "year": 2026
                },
                {
                    "n": 32,
                    "title": "Determinants of Scale-up From a Small Pilot to a National Electronic Immunization Registry in Vietnam: Qualitative Evaluation",
                    "url": "https://consensus.app/papers/details/w:e06594a0-66f4-4b6f-a54c-48102961a2c0/?utm_source=claude_desktop",
                    "authors": "Huyen Dang et al.",
                    "year": 2020
                }
            ]
        },
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-03",
            "claim": "A pilot that succeeds predicts that the same system will succeed at full scale",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Pilots that showed benefit did not reach sustained scale in a 2026 review [33], the extra support and the non-critical setup of a pilot enlarged its effects in a 2023 case [2], and the NASSS work found that complexity, not pilot results, decided mainstreaming [29]",
            "role": "distractor",
            "sources": [
                {
                    "n": 29,
                    "title": "Beyond Adoption: A New Framework for Theorizing and Evaluating Nonadoption, Abandonment, and Challenges to the Scale-Up, Spread, and Sustainability of Health and Care Technologies",
                    "url": "https://consensus.app/papers/details/w:47c0203c-56d5-4197-9f15-576c16410c2c/?utm_source=claude_desktop",
                    "authors": "Trisha Greenhalgh et al.",
                    "year": 2017
                },
                {
                    "n": 33,
                    "title": "A systematic review: Evaluating the implementation determinants and progress of artificial intelligence, big data, and cloud computing with East African healthcare systems",
                    "url": "https://consensus.app/papers/details/w:f12bf24e-b03e-49a7-87a1-c900314dad1a/?utm_source=claude_desktop",
                    "authors": "Raidah R Gangji and Mohamed Zahir Alimohamed",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "Agile Transformation: A Case Study on Early Stage of Agile Adoption",
                    "url": "https://consensus.app/papers/details/w:d395f5f6-74a6-42be-a252-06e52df6c55c/?utm_source=claude_desktop",
                    "authors": "Peter Helmlinger",
                    "year": 2023
                },
                {
                    "n": 31,
                    "title": "Pilot implementation of health information systems: Issues and challenges",
                    "url": "https://consensus.app/papers/details/w:a2291bf9-0f87-441f-bb51-22eb274927d7/?utm_source=claude_desktop",
                    "authors": "Jørgen P. Bansler and Erling C. Havn",
                    "year": 2010
                }
            ]
        }
    ],
    "What do studies of engineers say about stale documentation?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-25",
            "claim": "Out-of-date documentation remains useful in many circumstances",
            "grade": "moderate",
            "boundary": "Three studies by one group in 2003 [16] and a survey of 48 professionals in 2002 [17]",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "How software engineers use documentation: the state of the practice",
                    "url": "https://consensus.app/papers/details/w:c0da4e0d-567a-4602-bf7d-1e777650b8e0/?utm_source=claude_desktop",
                    "authors": "Timothy Christian Lethbridge",
                    "year": 2003
                },
                {
                    "n": 17,
                    "title": "Qualities of Relevant Software Documentation: An Industrial Study",
                    "url": "https://consensus.app/papers/details/w:5a2efbbd-f334-4224-857c-8426d796801f/?utm_source=claude_desktop",
                    "authors": "Andrew Forward and Timothy Christian Lethbridge"
                }
            ]
        },
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-34",
            "claim": "Documentation that is out of date is useless and is worse than none",
            "grade": "folklore",
            "boundary": "Searched for and contradicted for human readers. Out-of-date documentation remained useful in many circumstances [16], and practitioners said not-so-up-to-date documents were still an effective resource [17]. `agent_specs-52` grades the different case of a model that reads wrong documentation",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "How software engineers use documentation: the state of the practice",
                    "url": "https://consensus.app/papers/details/w:c0da4e0d-567a-4602-bf7d-1e777650b8e0/?utm_source=claude_desktop",
                    "authors": "Timothy Christian Lethbridge",
                    "year": 2003
                },
                {
                    "n": 17,
                    "title": "Qualities of Relevant Software Documentation: An Industrial Study",
                    "url": "https://consensus.app/papers/details/w:5a2efbbd-f334-4224-857c-8426d796801f/?utm_source=claude_desktop",
                    "authors": "Andrew Forward and Timothy Christian Lethbridge"
                }
            ]
        }
    ],
    "What do studies of enterprise projects find?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-44",
            "claim": "Most enterprise generative AI projects stay at the proof-of-concept stage",
            "grade": "moderate",
            "boundary": "Enterprise generative AI projects with first-hand access, 2025, and a 2026 preprint synthesis. A 2026 study of 20 cases and deployed systems in 26 domains shows that simple, controllable LLM agents do reach production, so the claim holds for enterprise generative AI projects, not for agents in general",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Bridging the Hype and Reality of Generative AI: Insights from Real-World Enterprise Implementations",
                    "url": "https://consensus.app/papers/details/w:47cdfa8e-b700-48ab-9884-54893ed16588/?utm_source=claude_desktop",
                    "authors": "Miquel Oliver and Daniel López-Fernandez",
                    "year": 2025
                },
                {
                    "n": 38,
                    "title": "The Deployment Wall: A Diagnostic Framework and Instrument for Enterprise AI in the Deployment Era",
                    "url": "https://consensus.app/papers/details/w:12a180bb-f2c9-4935-99e7-74c88a80f886/?utm_source=claude_desktop",
                    "authors": "Fabricio F. Costa",
                    "year": 2026
                }
            ]
        },
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-45",
            "claim": "95 percent of enterprise generative AI pilots fail",
            "grade": "folklore",
            "boundary": "Every returned figure is secondhand and they disagree: fewer than 20 percent reach production, fewer than one third scale, 73 percent fail to scale, and 70 to 87 percent fail. A 2026 commentary found no disclosed survey, sample or calculation behind a Gartner forecast of 40 percent. No returned study measures the share directly",
            "role": "distractor",
            "sources": [
                {
                    "n": 38,
                    "title": "The Deployment Wall: A Diagnostic Framework and Instrument for Enterprise AI in the Deployment Era",
                    "url": "https://consensus.app/papers/details/w:12a180bb-f2c9-4935-99e7-74c88a80f886/?utm_source=claude_desktop",
                    "authors": "Fabricio F. Costa",
                    "year": 2026
                },
                {
                    "n": 40,
                    "title": "The GenAI Divide: Why 95% of Enterprise AI Investments Fail—and How the 5% Succeed",
                    "url": "https://consensus.app/papers/details/w:ab924a68-b9c0-4194-8fb6-1e663c55d532/?utm_source=claude_desktop",
                    "authors": "Jonathan Westover",
                    "year": 2025
                },
                {
                    "n": 61,
                    "title": "The AI Capability Trap: Why Enterprise AI Investments Fail to Scale Beyond Pilots",
                    "url": "https://consensus.app/papers/details/w:2d249010-2a2f-428d-8de1-0364015966de/?utm_source=claude_desktop",
                    "authors": "Ali Sadhik Shaik",
                    "year": 2026
                }
            ]
        }
    ],
    "What do the first tasks shape for a newcomer?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-39",
            "claim": "The tasks given to a newcomer shape three things: learning, confidence and socialization",
            "grade": "moderate",
            "boundary": "Microsoft, 32 developers and 15 managers interviewed, triangulated with surveys of 189 developers and 37 managers, 2021",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "A Case Study of Onboarding in Software Teams: Tasks and Strategies",
                    "url": "https://consensus.app/papers/details/w:69b9afc2-b094-492c-a841-f5c61a349148/?utm_source=claude_desktop",
                    "authors": "An Ju et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What do the same practitioners say about outdated documents?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-32",
            "claim": "Practitioners rank up-to-dateness among the most important qualities of documentation, but they also say that outdated documents still work",
            "grade": "moderate",
            "boundary": "48 professionals, 2002 [17], and one industrial case, 2014, where up-to-date information, accuracy and precision had the highest impact on usefulness [18]",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Qualities of Relevant Software Documentation: An Industrial Study",
                    "url": "https://consensus.app/papers/details/w:5a2efbbd-f334-4224-857c-8426d796801f/?utm_source=claude_desktop",
                    "authors": "Andrew Forward and Timothy Christian Lethbridge"
                },
                {
                    "n": 18,
                    "title": "Usage and usefulness of technical software documentation: An industrial case study",
                    "url": "https://consensus.app/papers/details/w:76e3f6a7-4f20-40b4-b08b-36997040318e/?utm_source=claude_desktop",
                    "authors": "Golara Garousi et al.",
                    "year": 2014
                }
            ]
        },
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-34",
            "claim": "Documentation that is out of date is useless and is worse than none",
            "grade": "folklore",
            "boundary": "Searched for and contradicted for human readers. Out-of-date documentation remained useful in many circumstances [16], and practitioners said not-so-up-to-date documents were still an effective resource [17]. `agent_specs-52` grades the different case of a model that reads wrong documentation",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "How software engineers use documentation: the state of the practice",
                    "url": "https://consensus.app/papers/details/w:c0da4e0d-567a-4602-bf7d-1e777650b8e0/?utm_source=claude_desktop",
                    "authors": "Timothy Christian Lethbridge",
                    "year": 2003
                },
                {
                    "n": 17,
                    "title": "Qualities of Relevant Software Documentation: An Industrial Study",
                    "url": "https://consensus.app/papers/details/w:5a2efbbd-f334-4224-857c-8426d796801f/?utm_source=claude_desktop",
                    "authors": "Andrew Forward and Timothy Christian Lethbridge"
                }
            ]
        }
    ],
    "What do time, cost and scope fail to capture?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-06",
            "claim": "IT project success has no agreed definition, and studies that judge success on time, cost and scope alone miss post-project outcomes such as whether the client uses the deliverables",
            "grade": "strong",
            "boundary": "A 2021 systematic review [52], a 2024 survey of experienced project managers [49] and the 2008 company study [48] converge",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "IT projects success factors: a literature review",
                    "url": "https://consensus.app/papers/details/w:aafb3324-53f1-4afa-abd3-38ff36ac186a/?utm_source=claude_desktop",
                    "authors": "Carmen Iriarte and Sussy Bayona-Oré",
                    "year": 2021
                },
                {
                    "n": 49,
                    "title": "Assessing IT Project Success: Perception vs. Reality",
                    "url": "https://consensus.app/papers/details/w:488afa0b-8e2f-4a77-b550-9ea35f13668f/?utm_source=claude_desktop",
                    "authors": "João Eduardo Varajão and António Trigo",
                    "year": 2024
                },
                {
                    "n": 48,
                    "title": "Success in IT projects: A matter of definition?",
                    "url": "https://consensus.app/papers/details/w:baa5f8d7-dd26-4f9a-99b4-4333c38ee7da/?utm_source=claude_desktop",
                    "authors": "Graeme Thomas and Walter D. Fernandez",
                    "year": 2008
                }
            ]
        }
    ],
    "What does continued user learning tend to change?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-11",
            "claim": "Learning by users after implementation raises how much they use the system and its impact on their work",
            "grade": "moderate",
            "boundary": "812 ERP users in 2009 and 659 in 2011, from one research group. Self-reported",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Drivers and effects of enterprise resource planning post-implementation learning",
                    "url": "https://consensus.app/papers/details/w:af991970-47fa-47da-8875-eb5ee873d29c/?utm_source=claude_desktop",
                    "authors": "Hsiu-Hua Chang and Huey-Wen Chou",
                    "year": 2009
                },
                {
                    "n": 54,
                    "title": "ERP Post-Implementation Learning, ERP Usage And Individual Performance Impact",
                    "url": "https://consensus.app/papers/details/w:f696028e-2765-45fd-9abe-83b8028f5678/?utm_source=claude_desktop",
                    "authors": "Hsiu Hua Chang et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What does pilot research say about this view?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-02",
            "claim": "A pilot is not a small version of a full implementation: it has its own problems of scope, unexpected technical faults and user commitment, and a failed pilot can teach almost nothing",
            "grade": "moderate",
            "boundary": "Health information system pilots in Denmark (2010) and Australia (2025). A conceptual model of pilot implementation with three empirical illustrations (Hertzum et al., 2012) also finds that pilots are neither prototypes nor small versions of a full implementation. In two Danish hospital pilots (2017), a missing integration with the patient record added work that shaped how users judged the whole system.",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Pilot implementation of health information systems: Issues and challenges",
                    "url": "https://consensus.app/papers/details/w:a2291bf9-0f87-441f-bb51-22eb274927d7/?utm_source=claude_desktop",
                    "authors": "Jørgen P. Bansler and Erling C. Havn",
                    "year": 2010
                },
                {
                    "n": 30,
                    "title": "Opportunities and Challenges Associated with the Pilot Implementation of Clinical Decision Support Systems in a Rural Hospital: A Qualitative Study",
                    "url": "https://consensus.app/papers/details/w:00f16425-3157-43f4-809a-6f62a511dd96/?utm_source=claude_desktop",
                    "authors": "Nicki Newton et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does pilot research say often happens next?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-04",
            "claim": "When a pilot has no formal evaluation, its value is not shown to leaders or to users, and this blocks its continuation",
            "grade": "moderate",
            "boundary": "One 2025 hospital pilot that did not continue [30]. 23 public IT projects in 2023 spent few resources to evaluate and document the benefits they realized [50]",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Opportunities and Challenges Associated with the Pilot Implementation of Clinical Decision Support Systems in a Rural Hospital: A Qualitative Study",
                    "url": "https://consensus.app/papers/details/w:00f16425-3157-43f4-809a-6f62a511dd96/?utm_source=claude_desktop",
                    "authors": "Nicki Newton et al.",
                    "year": 2025
                },
                {
                    "n": 50,
                    "title": "Successful IT projects – A multiple case study of benefits management practices",
                    "url": "https://consensus.app/papers/details/w:25c5b8e3-b118-41c2-9218-60618de70893/?utm_source=claude_desktop",
                    "authors": "Helene Berg et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does practice usually show about that promise?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-26",
            "claim": "Engineers do not update documentation as promptly or as completely as managers advocate",
            "grade": "strong",
            "boundary": "Three studies in 2003 [16], a 2021 mapping of 63 studies [19] and over 3,000 GitHub projects in 2023 [20]. For architecture documentation, 147 industrial practitioners said that it was updated only with strong delays (Rost, 2013), and 15,000 open-source views were rarely updated (Migliorini, 2024)",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "How software engineers use documentation: the state of the practice",
                    "url": "https://consensus.app/papers/details/w:c0da4e0d-567a-4602-bf7d-1e777650b8e0/?utm_source=claude_desktop",
                    "authors": "Timothy Christian Lethbridge",
                    "year": 2003
                },
                {
                    "n": 19,
                    "title": "A mapping study on documentation in Continuous Software Development",
                    "url": "https://consensus.app/papers/details/w:339bd7d3-941f-401d-bf00-e53c0cfdf02c/?utm_source=claude_desktop",
                    "authors": "Theo Theunissen",
                    "year": 2021
                },
                {
                    "n": 20,
                    "title": "Detecting outdated code element references in software repository documentation",
                    "url": "https://consensus.app/papers/details/w:7bc1bfd9-9a1d-4126-8a86-94e835dc8e17/?utm_source=claude_desktop",
                    "authors": "Wen Siang Tan",
                    "year": 2023
                }
            ]
        }
    ],
    "What does research find about knowledge loss here?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-28",
            "claim": "Continuous software development treats documentation as waste and lets it drift from the software, and its practices do not solve knowledge loss during maintenance",
            "grade": "moderate",
            "boundary": "A 2021 mapping of 63 studies [19]. 79 agile practitioners reported too little documentation in their projects [26]",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "A mapping study on documentation in Continuous Software Development",
                    "url": "https://consensus.app/papers/details/w:339bd7d3-941f-401d-bf00-e53c0cfdf02c/?utm_source=claude_desktop",
                    "authors": "Theo Theunissen",
                    "year": 2021
                },
                {
                    "n": 26,
                    "title": "General Terms",
                    "url": "https://consensus.app/papers/details/w:1c24c171-3ca4-4587-a943-9b4319c9ce0a/?utm_source=claude_desktop",
                    "authors": "Christoph Johann Stettina and Werner Heijstek"
                }
            ]
        }
    ],
    "What does research on ERP handovers predict?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-21",
            "claim": "Knowledge transfer after a project needs both formal and informal mechanisms: documents are the main carrier of technical knowledge, but without people who move between teams the support team stays dependent on the project team",
            "grade": "moderate",
            "boundary": "Three ERP cases, 2022 [6], and a 2021 model with preliminary confirmation in large enterprise system projects [28]",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "The ERP post-implementation stage: a knowledge transfer challenge",
                    "url": "https://consensus.app/papers/details/w:0681ee3e-e6e4-490a-b082-8a4feef92246/?utm_source=claude_desktop",
                    "authors": "Sylvain Goyette et al.",
                    "year": 2022
                },
                {
                    "n": 28,
                    "title": "Agility and system documentation in large-scale enterprise system projects: a knowledge management perspective",
                    "url": "https://consensus.app/papers/details/w:00281beb-7a4c-49fe-a491-c3b77439da06/?utm_source=claude_desktop",
                    "authors": "Makoto Nakayama",
                    "year": 2021
                }
            ]
        }
    ],
    "What does survey evidence say about this disagreement?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-50",
            "claim": "Practitioners do not agree on what a pilot must be: some want a relevant production use case from the start, others want productive use without time pressure",
            "grade": "moderate",
            "boundary": "Qualitative answers in the 2023 technology transfer survey",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "An industry survey on approaches, success factors, and barriers for technology transfer in software engineering",
                    "url": "https://consensus.app/papers/details/w:a8b8dca8-ef56-4a89-8dae-147cc854841b/?utm_source=claude_desktop",
                    "authors": "Marian Daun et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does the literature on proofs of concept describe?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-48",
            "claim": "The literature on proofs of concept describes their outcomes but rarely their process, and a proof of concept can drive an architectural decision without leaving a durable record",
            "grade": "moderate",
            "boundary": "A 2026 systematic review of academic and grey literature, a preprint",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Proof of Concept as a First-Class Architectural Decision Instrument",
                    "url": "https://consensus.app/papers/details/w:44d1a049-61a1-4576-96e3-fddf057bb77f/?utm_source=claude_desktop",
                    "authors": "Bruno Fernando Antognolli and Fabio Petrillo",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the research base offer?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-16",
            "claim": "Software handover is under-researched: no current process model and no measurement of information loss exist",
            "grade": "moderate",
            "boundary": "A thesis over 61 companies, 2013 [8], and a 2026 systematic review of 48 studies, a preprint [11]",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "A Framework for Software System Handover",
                    "url": "https://consensus.app/papers/details/w:c00e6d20-60b0-4ece-85ce-0256708bb230/?utm_source=claude_desktop",
                    "authors": "Ahmad Salman Khan",
                    "year": 2013
                },
                {
                    "n": 11,
                    "title": "Information Loss at IT Project Phase Boundaries: A Systematic Review",
                    "url": "https://consensus.app/papers/details/w:bdb4c023-d61b-40c9-8bbb-bdbd8c0efb4b/?utm_source=claude_desktop",
                    "authors": "Abhishek Singh",
                    "year": 2026
                }
            ]
        }
    ],
    "What is linked with doing this formally?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-05",
            "claim": "When companies define success criteria formally and then measure them, IT project outcomes improve and resources are used better",
            "grade": "moderate",
            "boundary": "Exploratory study of 36 Australian companies, 2008, and one 2018 implementation in a multinational. Ten Norwegian public IT projects (Holgeid et al., 2022) narrow it: benefits that were specific, measurable, accountable and realistically planned were realized more. All correlational.",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Success in IT projects: A matter of definition?",
                    "url": "https://consensus.app/papers/details/w:baa5f8d7-dd26-4f9a-99b4-4333c38ee7da/?utm_source=claude_desktop",
                    "authors": "Graeme Thomas and Walter D. Fernandez",
                    "year": 2008
                },
                {
                    "n": 51,
                    "title": "Implementing Success Management in an IT project",
                    "url": "https://consensus.app/papers/details/w:b1323c13-187e-4633-9a83-84e7fa8dc187/?utm_source=claude_desktop",
                    "authors": "João Eduardo Varajão et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What predicts how well the system performs after go-live?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-10",
            "claim": "Continuous improvement and ongoing organizational support after go-live predict the performance of an enterprise system",
            "grade": "moderate",
            "boundary": "ERP systems in Korea, 2013 [42], and Saudi SMEs, 2022 [53]. Survey and PLS models, correlational. A 2023 systematic review names post-implementation training and continuous system integration among the three most important post-implementation success factors (Butarbutar et al. 2023, Cogent Business & Management, returned by this pass)",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Factors affecting the performance of Enterprise Resource Planning (ERP) systems in the post-implementation stage",
                    "url": "https://consensus.app/papers/details/w:48efb679-4ceb-4512-83c7-75c8b830f047/?utm_source=claude_desktop",
                    "authors": "Young Mok Ha and Hyung Jun Ahn",
                    "year": 2013
                },
                {
                    "n": 53,
                    "title": "Critical Success Factors for ERP Systems' Post-Implementations of SMEs in Saudi Arabia: A Top Management and Vendors' Perspective",
                    "url": "https://consensus.app/papers/details/w:3b4ddd3b-b6b6-46aa-967c-37a786e8e065/?utm_source=claude_desktop",
                    "authors": "Sayeed Haider Salih et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-09",
            "claim": "Go-live is the end of a delivery, and the project team can leave once the system is live",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Benefits took 18.5 months on average [41], post-implementation effort predicted performance [42], users kept learning after go-live [43], and support teams stayed dependent on the project team long after the project closed [6]",
            "role": "distractor",
            "sources": [
                {
                    "n": 41,
                    "title": "Benefit Management for ERP systems",
                    "url": "https://consensus.app/papers/details/w:69f9ff87-6cde-45d4-83b5-dd454772ffb2/?utm_source=claude_desktop",
                    "authors": "Gerhard Jurasek",
                    "year": 2026
                },
                {
                    "n": 42,
                    "title": "Factors affecting the performance of Enterprise Resource Planning (ERP) systems in the post-implementation stage",
                    "url": "https://consensus.app/papers/details/w:48efb679-4ceb-4512-83c7-75c8b830f047/?utm_source=claude_desktop",
                    "authors": "Young Mok Ha and Hyung Jun Ahn",
                    "year": 2013
                },
                {
                    "n": 43,
                    "title": "Drivers and effects of enterprise resource planning post-implementation learning",
                    "url": "https://consensus.app/papers/details/w:af991970-47fa-47da-8875-eb5ee873d29c/?utm_source=claude_desktop",
                    "authors": "Hsiu-Hua Chang and Huey-Wen Chou",
                    "year": 2009
                },
                {
                    "n": 6,
                    "title": "The ERP post-implementation stage: a knowledge transfer challenge",
                    "url": "https://consensus.app/papers/details/w:0681ee3e-e6e4-490a-b082-8a4feef92246/?utm_source=claude_desktop",
                    "authors": "Sylvain Goyette et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What threatens this transition most, according to vendor-switch studies?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-24",
            "claim": "When a client switches vendors, opportunism by the outgoing vendor threatens the transition, and the relationship between the vendors moderates it",
            "grade": "moderate",
            "boundary": "Three projects, 22 interviews, 2020 [21]. Relationship factors also appear among four factor sets for knowledge transfer success, 2011 [57]",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Vendor Switching: Factors that matter when engineers onboard their own replacement",
                    "url": "https://consensus.app/papers/details/w:e4d55136-c2a0-4400-ad60-e61bb59bc772/?utm_source=claude_desktop",
                    "authors": "Darja Šmite and Nils Brede Moe",
                    "year": 2020
                },
                {
                    "n": 57,
                    "title": "Factors impacting knowledge transfer success in information systems outsourcing",
                    "url": "https://consensus.app/papers/details/w:4735e693-95b4-4b22-9c59-a5c8a7a36a9e/?utm_source=claude_desktop",
                    "authors": "Zahran S. Al-Salti and Ray Hackney",
                    "year": 2011
                }
            ]
        }
    ],
    "When should the maintenance staff join the work?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-14",
            "claim": "Including the maintenance staff in the development process improves a software handover",
            "grade": "moderate",
            "boundary": "30 agile teams, 2013 [4], and one case at ABB, 2014, which advised naming the maintenance staff as early as possible [10]",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Is there an agile handover? An empirical study of documentation and project handover practices across agile software teams",
                    "url": "https://consensus.app/papers/details/w:289701f4-5f2f-4fef-b188-0cb592352e8e/?utm_source=claude_desktop",
                    "authors": "Christoph Johann Stettina and Egbert Kroon",
                    "year": 2013
                },
                {
                    "n": 10,
                    "title": "Tehokas tietämyksen siirto ohjelmistoprojektista ylläpitoon",
                    "url": "https://consensus.app/papers/details/w:f825c83a-b2ae-4043-900b-245883ece86d/?utm_source=claude_desktop",
                    "authors": "Marjaana Krista Ilona Liukkonen",
                    "year": 2014
                }
            ]
        }
    ],
    "Where do practitioners report the deployment problems?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-40",
            "claim": "Practitioners meet problems at every stage of moving machine learning into production, not at one bottleneck",
            "grade": "strong",
            "boundary": "Published deployment case reports, 2022, a meta-summary of 50 papers, 2023, and an MLOps review with expert interviews, 2023. A 2022 interview study of 45 practitioners in 28 organizations adds the collaboration points of requirements, data and integration",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Challenges in Deploying Machine Learning: A Survey of Case Studies",
                    "url": "https://consensus.app/papers/details/w:82d784ab-58ab-4d8e-9abf-173149c59b24/?utm_source=claude_desktop",
                    "authors": "Andrei Paleyes",
                    "year": 2022
                },
                {
                    "n": 15,
                    "title": "A Meta-Summary of Challenges in Building Products with ML Components – Collecting Experiences from 4758+ Practitioners",
                    "url": "https://consensus.app/papers/details/w:43612b6e-a18b-4ea3-bd63-9c2b11dea0b1/?utm_source=claude_desktop",
                    "authors": "Nadia Nahar et al.",
                    "year": 2023
                },
                {
                    "n": 13,
                    "title": "Machine Learning Operations (MLOps): Overview, Definition, and Architecture",
                    "url": "https://consensus.app/papers/details/w:83123198-9fa2-453a-b737-5f92a826ee9d/?utm_source=claude_desktop",
                    "authors": "Dominik Kreuzberger",
                    "year": 2023
                }
            ]
        }
    ],
    "Where do receiving teams find the largest gaps?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-17",
            "claim": "In a handover, receiving teams find the largest gaps in the usefulness of design and requirements documentation",
            "grade": "moderate",
            "boundary": "30 agile teams, 2013 [4]. One ABB case found the transferred documentation lacking [10]",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Is there an agile handover? An empirical study of documentation and project handover practices across agile software teams",
                    "url": "https://consensus.app/papers/details/w:289701f4-5f2f-4fef-b188-0cb592352e8e/?utm_source=claude_desktop",
                    "authors": "Christoph Johann Stettina and Egbert Kroon",
                    "year": 2013
                },
                {
                    "n": 10,
                    "title": "Tehokas tietämyksen siirto ohjelmistoprojektista ylläpitoon",
                    "url": "https://consensus.app/papers/details/w:f825c83a-b2ae-4043-900b-245883ece86d/?utm_source=claude_desktop",
                    "authors": "Marjaana Krista Ilona Liukkonen",
                    "year": 2014
                }
            ]
        }
    ],
    "Which artefacts carry the most knowledge across that handover?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-35",
            "claim": "The artefacts that carry the most knowledge across a handover from design to implementation are the service vision, the product backlog and the concept or prototype",
            "grade": "moderate",
            "boundary": "A 2022 systematic review of 41 studies on service design handover",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Service Design Handover to user experience design – a systematic literature review",
                    "url": "https://consensus.app/papers/details/w:2632f959-382e-42bf-8205-5973aaef5db8/?utm_source=claude_desktop",
                    "authors": "Aarne Leinonen and Virpi Roto",
                    "year": 2022
                }
            ]
        }
    ],
    "Which matters most to transition performance?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-22",
            "claim": "Knowledge transfer is the hardest part of an IT outsourcing transition, and with transition governance it matters more to transition performance than planning or the retained organization",
            "grade": "moderate",
            "boundary": "One global offshore engagement with 25 interviews, 2011 [22], a four-year case, 2018 [24], and a 2020 review chapter [56]",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Understanding transition performance during offshore IT outsourcing",
                    "url": "https://consensus.app/papers/details/w:47a2117b-2550-40ed-8fd0-62eebb5a0a29/?utm_source=claude_desktop",
                    "authors": "Erik Beulen",
                    "year": 2011
                },
                {
                    "n": 24,
                    "title": "Exploring the transition phase in offshore outsourcing: Decision making amidst knowledge at risk",
                    "url": "https://consensus.app/papers/details/w:6db9feeb-d41a-4fed-8262-8cd5ca6f9913/?utm_source=claude_desktop",
                    "authors": "Christopher Williams and Susanne Durst",
                    "year": 2018
                },
                {
                    "n": 56,
                    "title": "Knowledge transfer in the transition phase",
                    "url": "https://consensus.app/papers/details/w:920db40f-78f3-45af-8ebe-e26bf2c9e602/?utm_source=claude_desktop",
                    "authors": "Oliver Krancher",
                    "year": 2020
                }
            ]
        }
    ],
    "Which mechanism gave the best transition performance?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-19",
            "claim": "Of three transfer mechanisms, observation gave better transition performance than training, and training better than a manual, with codification and task complexity as moderators",
            "grade": "moderate",
            "boundary": "Laboratory experiments in one 2010 dissertation, built on a longitudinal field study [23]. A 2013 thesis over eight software maintenance offshoring cases reached the same direction in the field: it calls for people-based rather than codification-based strategies in at least moderately specific and complex software",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Transition Process and Performance in IT Outsourcing: Evidence from a Field Study and Laboratory Experiments",
                    "url": "https://consensus.app/papers/details/w:657268f5-98f9-4334-8e03-e6b2b5f75791/?utm_source=claude_desktop",
                    "authors": "Vinay Tiwari",
                    "year": 2010
                }
            ]
        },
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-20",
            "claim": "A complete handover document is enough to transfer a system to a new team",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Software knowledge came from guided tasks [5], a manual was the weakest mechanism tested [23], support teams stayed dependent on the project team despite documents [6], and a 2021 model treats documents and personal interaction as co-agents [28]",
            "role": "distractor",
            "sources": [
                {
                    "n": 5,
                    "title": "Knowledge Transfer in Software Maintenance Outsourcing: The Key Roles of Software Knowledge and Guided Learning Tasks",
                    "url": "https://consensus.app/papers/details/w:70d3afb0-d150-427b-bbcc-fc49c3095dfe/?utm_source=claude_desktop",
                    "authors": "Oliver Krancher and Jens Dibbern",
                    "year": 2020
                },
                {
                    "n": 23,
                    "title": "Transition Process and Performance in IT Outsourcing: Evidence from a Field Study and Laboratory Experiments",
                    "url": "https://consensus.app/papers/details/w:657268f5-98f9-4334-8e03-e6b2b5f75791/?utm_source=claude_desktop",
                    "authors": "Vinay Tiwari",
                    "year": 2010
                },
                {
                    "n": 6,
                    "title": "The ERP post-implementation stage: a knowledge transfer challenge",
                    "url": "https://consensus.app/papers/details/w:0681ee3e-e6e4-490a-b082-8a4feef92246/?utm_source=claude_desktop",
                    "authors": "Sylvain Goyette et al.",
                    "year": 2022
                },
                {
                    "n": 28,
                    "title": "Agility and system documentation in large-scale enterprise system projects: a knowledge management perspective",
                    "url": "https://consensus.app/papers/details/w:00281beb-7a4c-49fe-a491-c3b77439da06/?utm_source=claude_desktop",
                    "authors": "Makoto Nakayama",
                    "year": 2021
                }
            ]
        }
    ],
    "Which method do newcomers rate as most important?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-36",
            "claim": "Newcomers to a software team report mentoring as the most important form of onboarding",
            "grade": "moderate",
            "boundary": "One agile company, 39 survey responses and 18 interviews, 2024 [45]. Mentored students in nine open-source projects, 2014 [46]. Microsoft new hires in 2015 named having a mentor among the factors that shorten ramp-up, and 102 software professionals in 2019 rated support for new hires above training",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Onboarding for an Agile Software Development Company",
                    "url": "https://consensus.app/papers/details/w:f5759352-0e04-438a-a7e4-db5659ff9cdf/?utm_source=claude_desktop",
                    "authors": "Tomi Enberg",
                    "year": 2024
                },
                {
                    "n": 46,
                    "title": "The role of mentoring and project characteristics for onboarding in open source software projects",
                    "url": "https://consensus.app/papers/details/w:758ea53d-81f4-4c78-9cd9-2cc93dac0cbb/?utm_source=claude_desktop",
                    "authors": "Fabian Fagerholm et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Which problem do handover studies name as core?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-15",
            "claim": "The core problems of a software handover are insufficient system knowledge, missing domain knowledge, insufficient communication, inadequate documentation and changes that are hard to track",
            "grade": "moderate",
            "boundary": "Five IT organizations in 2010 [7], extended to 61 companies by the same group [8]. One ABB case adds that maintenance was not planned for [10]",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Core handover problems",
                    "url": "https://consensus.app/papers/details/w:b14ae702-f44f-46cc-9d82-61812f81caa7/?utm_source=claude_desktop",
                    "authors": "Ahmad Salman Khan and Mira Kajko-Mattsson",
                    "year": 2010
                },
                {
                    "n": 8,
                    "title": "A Framework for Software System Handover",
                    "url": "https://consensus.app/papers/details/w:c00e6d20-60b0-4ece-85ce-0256708bb230/?utm_source=claude_desktop",
                    "authors": "Ahmad Salman Khan",
                    "year": 2013
                },
                {
                    "n": 10,
                    "title": "Tehokas tietämyksen siirto ohjelmistoprojektista ylläpitoon",
                    "url": "https://consensus.app/papers/details/w:f825c83a-b2ae-4043-900b-245883ece86d/?utm_source=claude_desktop",
                    "authors": "Marjaana Krista Ilona Liukkonen",
                    "year": 2014
                }
            ]
        }
    ],
    "Which problems do practitioners name for this deployment step?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-41",
            "claim": "Practitioners name the architecture of production infrastructure and integration with legacy applications as problems of machine learning deployment",
            "grade": "moderate",
            "boundary": "188 respondents in 25 countries, 2024, and the 2022 case survey. Papers returned on AI integration with legacy systems in 2025 were position papers without data, so the claim rests on the survey",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "ML-Enabled Systems Model Deployment and Monitoring: Status Quo and Problems",
                    "url": "https://consensus.app/papers/details/w:1fff93d5-6cd8-451d-9a16-741aebf9f1e0/?utm_source=claude_desktop",
                    "authors": "Eduardo Zimelewicz et al.",
                    "year": 2024
                },
                {
                    "n": 12,
                    "title": "Challenges in Deploying Machine Learning: A Survey of Case Studies",
                    "url": "https://consensus.app/papers/details/w:82d784ab-58ab-4d8e-9abf-173149c59b24/?utm_source=claude_desktop",
                    "authors": "Andrei Paleyes",
                    "year": 2022
                }
            ]
        }
    ],
    "Which source will their engineers most likely read first?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-27",
            "claim": "During maintenance, engineers prefer source code as their information source and consult technical documentation least",
            "grade": "moderate",
            "boundary": "One industrial case: 55 documents, 1,630 revisions and 25 staff, 2014 [18]. Interviews at ten industrial sites (Singer, 2002) and a survey of 45 maintainers in two organizations (Seaman, 2003) agree that code is the first source. The 2003 survey adds that people and lessons learned are as valuable as code under some conditions",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Usage and usefulness of technical software documentation: An industrial case study",
                    "url": "https://consensus.app/papers/details/w:76e3f6a7-4f20-40b4-b08b-36997040318e/?utm_source=claude_desktop",
                    "authors": "Golara Garousi et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Which topic do agile teams deliberately document?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-31",
            "claim": "Agile teams document for specific reasons: customer change decisions, business terminology, work with non-agile teams, quality assurance and governance",
            "grade": "moderate",
            "boundary": "Grounded theory of 58 practitioners, 2012 [27], and 19 teams, 2018 [58]",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Documentation strategies on agile software development projects",
                    "url": "https://consensus.app/papers/details/w:3d5cef21-bcba-4048-a8d1-28be6e7fe92c/?utm_source=claude_desktop",
                    "authors": "Rashina Hoda",
                    "year": 2012
                },
                {
                    "n": 58,
                    "title": "Working software over comprehensive documentation – Rationales of agile teams for artefacts usage",
                    "url": "https://consensus.app/papers/details/w:ed006753-cf25-427d-9f4e-2bf954705afe/?utm_source=claude_desktop",
                    "authors": "Gerard Wagenaar et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Who usually becomes active in the codebase sooner?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-37",
            "claim": "Newcomers who receive deliberate mentoring become active earlier than newcomers who enter a project without it",
            "grade": "moderate",
            "boundary": "More than 120 students in nine open-source projects, 2014 [46]. Expert involvement correlated with successful contributions across 48,402 good first issues, 2023 [60]",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "The role of mentoring and project characteristics for onboarding in open source software projects",
                    "url": "https://consensus.app/papers/details/w:758ea53d-81f4-4c78-9cd9-2cc93dac0cbb/?utm_source=claude_desktop",
                    "authors": "Fabian Fagerholm et al.",
                    "year": 2014
                },
                {
                    "n": 60,
                    "title": "Is It Enough to Recommend Tasks to Newcomers? Understanding Mentoring on Good First Issues",
                    "url": "https://consensus.app/papers/details/w:2e38a032-de29-461a-b0b0-830675c3cf4e/?utm_source=claude_desktop",
                    "authors": "Xin Lin Tan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Why does this plan likely underestimate the work?": [
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-42",
            "claim": "Moving a notebook prototype to production repays a debt that the notebook format makes unavoidable, so a plan that budgets only for code restructuring underestimates the work",
            "grade": "moderate",
            "boundary": "13 machine learning practitioners, 2026, and a 2021 workshop at a consulting company where the notebook was the main prototyping tool and lacked support for software engineering practice. Two qualitative studies",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "\"It Comes in Notebooks\": Changes and Challenges When Operationalizing ML Prototypes",
                    "url": "https://consensus.app/papers/details/w:201efbcc-ff9f-43e7-a72e-330e4c691ef7/?utm_source=claude_desktop",
                    "authors": "Arumoy Shome et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "pilot_delivery",
            "claimId": "pilot_delivery-43",
            "claim": "Turning a working prototype into a production system is mostly a cleanup of its code",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Much of the work is new infrastructure that replaces the oversight the notebook gave [44], and problems arise at every deployment stage [12]",
            "role": "distractor",
            "sources": [
                {
                    "n": 44,
                    "title": "\"It Comes in Notebooks\": Changes and Challenges When Operationalizing ML Prototypes",
                    "url": "https://consensus.app/papers/details/w:201efbcc-ff9f-43e7-a72e-330e4c691ef7/?utm_source=claude_desktop",
                    "authors": "Arumoy Shome et al.",
                    "year": 2026
                },
                {
                    "n": 12,
                    "title": "Challenges in Deploying Machine Learning: A Survey of Case Studies",
                    "url": "https://consensus.app/papers/details/w:82d784ab-58ab-4d8e-9abf-173149c59b24/?utm_source=claude_desktop",
                    "authors": "Andrei Paleyes",
                    "year": 2022
                }
            ]
        }
    ],
};
