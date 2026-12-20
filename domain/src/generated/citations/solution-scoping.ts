// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: solution_scoping

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "How did commercial users handle customer requirement changes?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-38",
            "claim": "Projects that used commercial components had more difficulty estimating selection effort and following customer requirement changes than projects that used open-source components",
            "grade": "moderate",
            "boundary": "115 projects in Norway, Italy and Germany",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "An Empirical Study on Off-the-Shelf Component Usage in Industrial Projects",
                    "url": "https://consensus.app/papers/details/w:7606e35d-fa6b-4afa-b91a-9e7a92c68d32/?utm_source=claude_desktop",
                    "authors": "Jingyue Li",
                    "year": 2005
                }
            ]
        }
    ],
    "How did the early pricers bid on the full specification?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-25",
            "claim": "Companies that gave an early price indication from a brief, incomplete requirements description later bid about 70 percent higher on the full specification than companies that did not",
            "grade": "moderate",
            "boundary": "One real bidding round with 35 companies",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "An empirical study of software project bidding",
                    "url": "https://consensus.app/papers/details/w:37b0f83e-4832-4775-8c19-81fac4374454/?utm_source=claude_desktop",
                    "authors": "Magne Jørgensen and Gunnar J. Carelius",
                    "year": 2004
                }
            ]
        }
    ],
    "How did the first round's winning prices compare?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-26",
            "claim": "A bidding round that starts from the full specification and then asks for a reduced one produces winning prices about 40 percent lower than a round that starts from the reduced one",
            "grade": "moderate",
            "boundary": "30 outsourcing companies in one project",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "The effects of the format of software project bidding processes",
                    "url": "https://consensus.app/papers/details/w:3859f75e-c0f9-4aa6-97f3-a4af2941f915/?utm_source=claude_desktop",
                    "authors": "Magne Jørgensen",
                    "year": 2006
                }
            ]
        }
    ],
    "How do developers usually pick one?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-32",
            "claim": "Developers select open-source components by first fit, not best fit, in an ad hoc and situational way, and seldom use normative selection methods",
            "grade": "strong",
            "boundary": "Interviews in 16 Norwegian companies, 16 interviews and 115 survey responses, 188 survey responses, and five open-source projects. One more interview study of 23 practitioners in 20 companies [Ayala et al. 2010] found that the component repositories that the literature recommends are hardly used in practice.",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "An empirical study on selection of Open Source Software - Preliminary results",
                    "url": "https://consensus.app/papers/details/w:e23c2911-297c-4f8b-82ec-56fef364320c/?utm_source=claude_desktop",
                    "authors": "Øyvind Hauge",
                    "year": 2009
                },
                {
                    "n": 47,
                    "title": "Selecting third-party libraries: the practitioners’ perspective",
                    "url": "https://consensus.app/papers/details/w:fdaafa9d-8e05-4ec8-ac8b-2dbd61674b7d/?utm_source=claude_desktop",
                    "authors": "Enrique Larios Vargas",
                    "year": 2020
                },
                {
                    "n": 7,
                    "title": "Selecting Software Component Sourcing Options : Detailed Survey Description and Analysis",
                    "url": "https://consensus.app/papers/details/w:c2b55f1b-8a5e-4f52-a628-930fc588739e/?utm_source=claude_desktop",
                    "authors": "Markus Borg",
                    "year": 2018
                },
                {
                    "n": 51,
                    "title": "An Empirical Study on the Reuse of Third-Party Libraries in Open-Source Software Development",
                    "url": "https://consensus.app/papers/details/w:f7452b5a-c1c4-4132-98b0-423852af06a1/?utm_source=claude_desktop",
                    "authors": "Asimina Zaimi",
                    "year": 2015
                }
            ]
        }
    ],
    "How do scope creep factors relate to project success?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-05",
            "claim": "The factors that cause scope creep are negatively associated with software project success",
            "grade": "moderate",
            "boundary": "Software SMEs, survey with structural equation modelling after a literature review and expert interviews",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "The Impact of Scope Creep on Project Success: An Empirical Investigation",
                    "url": "https://consensus.app/papers/details/w:82dbcd2f-bc7f-435e-a6c2-5b39f2649519/?utm_source=claude_desktop",
                    "authors": "Bakhtawar Komal",
                    "year": 2020
                }
            ]
        }
    ],
    "How do the large projects do?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-12",
            "claim": "Large IT projects succeed less often than medium-sized ones",
            "grade": "moderate",
            "boundary": "[22]: success falls as size rises. [67]: medium projects did better than both small and large ones in military IT. The row grades success as a category. Jorgensen et al. (2012) show that studies of percent cost overrun by size flip direction with the size measure, so the row must not be read as a percent-overrun claim",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Project success/failure rates in Turkey",
                    "url": "https://consensus.app/papers/details/w:fba2a306-7a63-4bf5-8f0d-9b06cde21d6b/?utm_source=claude_desktop",
                    "authors": "Canser Bilir and Elif Yafez",
                    "year": 2022
                },
                {
                    "n": 67,
                    "title": "The characteristics of successful military IT projects: a cross-country empirical study",
                    "url": "https://consensus.app/papers/details/w:c2521024-24db-46b4-a09b-d24aedb63eaa/?utm_source=claude_desktop",
                    "authors": "Helene Berg and Jonathan D. Ritschel",
                    "year": 2023
                }
            ]
        }
    ],
    "How does that figure compare with other surveys?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-10",
            "claim": "The 1994 CHAOS figure of a 189 percent average cost overrun is far higher than other estimation surveys report, and its sample was probably biased toward failed projects",
            "grade": "strong",
            "boundary": "Three independent critiques agree. None of them supplies a replacement figure for all projects",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "How large are software cost overruns? A review of the 1994 CHAOS report",
                    "url": "https://consensus.app/papers/details/w:1f5d350b-815d-40d3-90c9-5ca3d0221902/?utm_source=claude_desktop",
                    "authors": "Magne Jørgensen and Kjetil Molokken-Ostvold",
                    "year": 2005
                },
                {
                    "n": 19,
                    "title": "The rise and fall of the Chaos report figures",
                    "url": "https://consensus.app/papers/details/w:5f4a011a-9eba-47b0-a197-e20a5c64d248/?utm_source=claude_desktop",
                    "authors": "J.L. Eveleens and Chris Verhoef",
                    "year": 2009
                },
                {
                    "n": 20,
                    "title": "IT Failure Rates - 70% or 10-15%?",
                    "url": "https://consensus.app/papers/details/w:a0d8fab0-2d5f-4383-881b-fb8fdfe89a30/?utm_source=claude_desktop",
                    "authors": "Robert L. Glass",
                    "year": 2005
                }
            ]
        }
    ],
    "How much effort did the prototyping teams spend?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-47",
            "claim": "In a seven-team experiment, prototyping produced about 40 percent less code with 45 percent less effort than specifying, with lower functionality and robustness but higher ease of use",
            "grade": "moderate",
            "boundary": "1984, small teams, one product of 2,000 to 4,000 instructions. Specifying produced more coherent designs that were easier to integrate. A 1996 survey of practitioners in large organizations (Cerpa and Verner) found the same trade-off in perception: prototypers valued early communication and flexibility, and non-prototypers valued control, robustness and maintainability.",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Prototyping Versus Specifying: A Multiproject Experiment",
                    "url": "https://consensus.app/papers/details/w:ff8043ab-e1e4-4ec9-9c1b-48c29e6c9853/?utm_source=claude_desktop",
                    "authors": "Barry W. Boehm",
                    "year": 1984
                }
            ]
        }
    ],
    "How was that choice made in practice?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-53",
            "claim": "In practice, the choice between a prototype, an MVP, a proof of concept and a wireframe as the experiment object is a collaborative decision oriented to the customer",
            "grade": "moderate",
            "boundary": "Eight companies",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Designing experiment objects for Continuous Experimentation: An exploratory multiple-case study",
                    "url": "https://consensus.app/papers/details/w:f1b105d7-9477-4093-811c-d5541845745f/?utm_source=claude_desktop",
                    "authors": "Başak Amasya and Fabian Fagerholm",
                    "year": 2025
                }
            ]
        }
    ],
    "How were those decisions judged afterwards?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-30",
            "claim": "In 22 industrial cases, the final component sourcing decision was perceived negatively in nine and positively in seven",
            "grade": "moderate",
            "boundary": "Case survey",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Choosing Component Origins for Software Intensive Systems: In-House, COTS, OSS or Outsourcing?—A Case Survey",
                    "url": "https://consensus.app/papers/details/w:15a9bf6a-d680-44e3-8c5e-b66780a49cf5/?utm_source=claude_desktop",
                    "authors": "Kai Petersen",
                    "year": 2017
                }
            ]
        }
    ],
    "What did 32,139 prioritization decisions show about those criteria?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-42",
            "claim": "The criteria that decide whether a requirement is implemented change in importance as the requirement moves through development",
            "grade": "moderate",
            "boundary": "32,139 prioritization decisions on 11,110 requirements in one completed project",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Not all requirements prioritization criteria are equal at all times: A quantitative analysis",
                    "url": "https://consensus.app/papers/details/w:247e8692-d283-480e-b7ba-ef443013723f/?utm_source=claude_desktop",
                    "authors": "Richard Berntsson Svensson and Richard Torkar",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a review of 24 studies conclude?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-28",
            "claim": "Research gives little evidence on how the component origin (in-house, commercial off-the-shelf, open source or outsourced) changes cost, time or quality",
            "grade": "moderate",
            "boundary": "A literature review of 24 primary studies. It is a statement about the evidence, not about the options",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Software component decision-making: In-house, OSS, COTS or outsourcing - A systematic literature review",
                    "url": "https://consensus.app/papers/details/w:f8c0e9ab-4aab-46f7-882e-a8f26c0f6e44/?utm_source=claude_desktop",
                    "authors": "Deepika Badampudi",
                    "year": 2016
                }
            ]
        }
    ],
    "What did a study link late design changes to?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-04",
            "claim": "Change requests that the client starts correlate with software defects, and design changes made during coding, testing or after release relate to high-severity defects",
            "grade": "moderate",
            "boundary": "Four e-commerce projects with 30 releases",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "A study to investigate the impact of requirements instability on software defects",
                    "url": "https://consensus.app/papers/details/w:2c4da699-8240-472a-bb2a-61e56414a7f0/?utm_source=claude_desktop",
                    "authors": "Talha Javed",
                    "year": 2004
                }
            ]
        }
    ],
    "What did a study of 171 projects find?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-07",
            "claim": "Across 171 projects from 2006 to 2014, the effort to resolve an issue in a later phase was not consistently or substantially greater than the effort soon after the issue was introduced",
            "grade": "moderate",
            "boundary": "The authors say that the effect can still occur in some kinds of project. It is not a constant across all projects",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Are delayed issues harder to resolve? Revisiting cost-to-fix of defects throughout the lifecycle",
                    "url": "https://consensus.app/papers/details/w:226429a1-630b-41bc-b913-5e85ba7d03c3/?utm_source=claude_desktop",
                    "authors": "Tim Menzies",
                    "year": 2016
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-06",
            "claim": "A requirement or design issue that is found late costs about 100 times more to fix than the same issue found early",
            "grade": "folklore",
            "boundary": "Recorded as a common belief in [41]. The largest test, 171 projects in [40], found no consistent delayed-issue effect",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did a survey of 133 projects find?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-34",
            "claim": "Off-the-shelf components normally do not lower the quality of the whole system",
            "grade": "moderate",
            "boundary": "[52]: 133 projects in three countries. [57]: systematic reuse related to lower defect density in industrial studies",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "A State-of-the-Practice Survey of Risk Management in Development with Off-the-Shelf Software Components",
                    "url": "https://consensus.app/papers/details/w:cb383402-aaa6-423c-9ad1-43bf39e5c815/?utm_source=claude_desktop",
                    "authors": "Jingyue Li",
                    "year": 2008
                },
                {
                    "n": 57,
                    "title": "Quality, productivity and economic benefits of software reuse: a review of industrial studies",
                    "url": "https://consensus.app/papers/details/w:a4404a50-88b9-439b-b636-3070964ca5c6/?utm_source=claude_desktop",
                    "authors": "Parastoo Mohagheghi and Reidar Conradi",
                    "year": 2007
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-35",
            "claim": "Third-party components lower the quality of the system that integrates them",
            "grade": "folklore",
            "boundary": "[52] names this as the common expectation and finds that it does not hold",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did reuse relate to?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-39",
            "claim": "Systematic software reuse relates to lower defect density and less effort to correct problems in industrial studies",
            "grade": "moderate",
            "boundary": "Eleven observational industrial studies, combined by vote counting, found productivity gains in only three. A later review of 30 industrial primary studies [Chen et al. 2024] rates the evidence for better quality and higher productivity from reuse as high, but it judged 20 percent of those studies low quality and 67 percent moderate quality.",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Quality, productivity and economic benefits of software reuse: a review of industrial studies",
                    "url": "https://consensus.app/papers/details/w:a4404a50-88b9-439b-b636-3070964ca5c6/?utm_source=claude_desktop",
                    "authors": "Parastoo Mohagheghi and Reidar Conradi",
                    "year": 2007
                }
            ]
        }
    ],
    "What did simulation studies find?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-55",
            "claim": "Added staff always raise project cost, but they delay a late project only when they are added after a certain point in time and when tasks have sequential constraints",
            "grade": "moderate",
            "boundary": "Simulation studies, not observations of real projects",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Brooks' law revisited: a system dynamics approach",
                    "url": "https://consensus.app/papers/details/w:f9f8f367-f497-409c-89d4-a9acb711edc1/?utm_source=claude_desktop",
                    "authors": "Pei Hsia",
                    "year": 2003
                },
                {
                    "n": 26,
                    "title": "The system dynamics of Brooks’ Law in team production",
                    "url": "https://consensus.app/papers/details/w:aa98ad0d-2007-4d2b-85c1-ac83bd2743d3/?utm_source=claude_desktop",
                    "authors": "D. Chernoguz",
                    "year": 2011
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-54",
            "claim": "Adding people to a late software project always makes it later",
            "grade": "folklore",
            "boundary": "Simulations in [25] and [26] find that the effect depends on when people are added and on task constraints. [30] finds very few empirical studies of the law",
            "role": "distractor",
            "sources": []
        }
    ],
    "What do companies mainly use for these decisions?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-29",
            "claim": "Component sourcing decisions in industry rest mainly on expert judgment, not on the optimization methods that research proposes",
            "grade": "moderate",
            "boundary": "[7]: 188 responses. [6]: 22 industrial cases",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Selecting Software Component Sourcing Options : Detailed Survey Description and Analysis",
                    "url": "https://consensus.app/papers/details/w:c2b55f1b-8a5e-4f52-a628-930fc588739e/?utm_source=claude_desktop",
                    "authors": "Markus Borg",
                    "year": 2018
                },
                {
                    "n": 6,
                    "title": "Choosing Component Origins for Software Intensive Systems: In-House, COTS, OSS or Outsourcing?—A Case Survey",
                    "url": "https://consensus.app/papers/details/w:15a9bf6a-d680-44e3-8c5e-b66780a49cf5/?utm_source=claude_desktop",
                    "authors": "Kai Petersen",
                    "year": 2017
                }
            ]
        }
    ],
    "What do independent surveys of project outcomes find?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-09",
            "claim": "Independent surveys find that most software projects deliver, and that the cancellation rate is well below the rate in the CHAOS reports",
            "grade": "moderate",
            "boundary": "[17]: global web survey of IT departments in 2005 and 2007. Cancelled projects plus delivered but unsuccessful projects came to 26 to 34 percent. [22]: 320 projects, 48 percent successful and 7 percent failed. The overall failure rate is still high for an applied discipline",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "A Replicated Survey of IT Software Project Failures",
                    "url": "https://consensus.app/papers/details/w:39b9d095-77a7-4755-8d61-fe100f0e525e/?utm_source=claude_desktop",
                    "authors": "Khaled El Emam and A. Güneş Koru",
                    "year": 2008
                },
                {
                    "n": 22,
                    "title": "Project success/failure rates in Turkey",
                    "url": "https://consensus.app/papers/details/w:fba2a306-7a63-4bf5-8f0d-9b06cde21d6b/?utm_source=claude_desktop",
                    "authors": "Canser Bilir and Elif Yafez",
                    "year": 2022
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-08",
            "claim": "About 70 percent of software projects fail, as the CHAOS reports show",
            "grade": "folklore",
            "boundary": "[20] traces the belief to one source. [17], [18] and [19] find the CHAOS method biased toward failed projects and the figures much higher than other surveys",
            "role": "distractor",
            "sources": []
        }
    ],
    "What do industrial projects report about integration effort?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-36",
            "claim": "The integration effort for off-the-shelf components is commonly underestimated",
            "grade": "moderate",
            "boundary": "[52]: still a problem in 133 projects. [56]: commercial products seldom fit without adaptation",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "A State-of-the-Practice Survey of Risk Management in Development with Off-the-Shelf Software Components",
                    "url": "https://consensus.app/papers/details/w:cb383402-aaa6-423c-9ad1-43bf39e5c815/?utm_source=claude_desktop",
                    "authors": "Jingyue Li",
                    "year": 2008
                },
                {
                    "n": 56,
                    "title": "Lessons Learned Applying Commercial Off-the-Shelf Products",
                    "url": "https://consensus.app/papers/details/w:c161f292-2ffc-4408-83db-712c42d900e9/?utm_source=claude_desktop",
                    "authors": "Lisa Brownsword and Patrick R. H. Place",
                    "year": 2000
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-37",
            "claim": "A bought component plugs in, so buying removes the integration work",
            "grade": "folklore",
            "boundary": "[55] reports a case that grew from two people for six months to five people for two years. [56] and [52] contradict it. [54] states related figures as hypotheses only",
            "role": "distractor",
            "sources": []
        }
    ],
    "What do reviews say about most such techniques?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-41",
            "claim": "Most proposed requirements prioritization techniques lack evaluation in real industrial settings, and scalability is their main limit",
            "grade": "moderate",
            "boundary": "Two literature reviews, 73 and 102 papers",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "A systematic literature review of software requirements prioritization research",
                    "url": "https://consensus.app/papers/details/w:8e6fde55-10e4-4383-950a-2bdd1c60f641/?utm_source=claude_desktop",
                    "authors": "Philip Achimugu",
                    "year": 2014
                },
                {
                    "n": 43,
                    "title": "A systematic literature review on requirement prioritization techniques and their empirical evaluation",
                    "url": "https://consensus.app/papers/details/w:47a56203-1d30-4eeb-810b-ade653980a47/?utm_source=claude_desktop",
                    "authors": "Faiza Allah Bukhsh",
                    "year": 2019
                }
            ]
        }
    ],
    "What does the evidence show about that choice?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-23",
            "claim": "Selecting the lowest bidder tends to select the most over-optimistic provider and raises the risk that the project fails",
            "grade": "strong",
            "boundary": "Public software tenders show the same direction. An analysis of more than 100 software tenders in Nepal found that higher bid discounts correlate negatively with project success. The source is a low-citation journal. Source: Reforming Software Procurement in Nepal: A Quality and Cost-Based Selection Approach (Maharjan and Thapaliya, 2026), https://consensus.app/papers/details/w:58eaa0f6-606c-4f1d-9e23-db32ed533346/?utm_source=claude_desktop",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Over-Optimism in Software Development Projects: \"The Winner’s Curse\"",
                    "url": "https://consensus.app/papers/details/w:b19fc7a7-59c1-464f-bb28-7e484736a4bb/?utm_source=claude_desktop",
                    "authors": "Magne Jørgensen and Stein Grimstad",
                    "year": 2005
                },
                {
                    "n": 32,
                    "title": "A strong focus on low price when selecting software providers increases the likelihood of failure in software outsourcing projects",
                    "url": "https://consensus.app/papers/details/w:4aa5df1c-cad7-4529-90c0-3b1f9c8f26ac/?utm_source=claude_desktop",
                    "authors": "Magne Jørgensen",
                    "year": 2013
                },
                {
                    "n": 35,
                    "title": "The Winner's Curse in IT Outsourcing: Strategies for Avoiding Relational Trauma",
                    "url": "https://consensus.app/papers/details/w:b40604ff-b5ee-4158-bdd9-1d9825b2d667/?utm_source=claude_desktop",
                    "authors": "Thomas Kern",
                    "year": 2002
                },
                {
                    "n": 36,
                    "title": "You Get What You Pay for: An Analysis of Public Contracts for Engineering Services",
                    "url": "https://consensus.app/papers/details/w:0e27bc39-1e07-498a-8ccc-5f626c6a1cb3/?utm_source=claude_desktop",
                    "authors": "Caio César de Medeiros Costa",
                    "year": 2024
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-27",
            "claim": "The lowest bid gives the client the best value",
            "grade": "folklore",
            "boundary": "[32] and [31] find that low-price selection raises failure risk and selects less skilled or more over-optimistic providers",
            "role": "distractor",
            "sources": []
        }
    ],
    "What explained most of the difference?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-15",
            "claim": "The difference in outcome between contract types is explained by how the provider is selected, how the client takes part, the use of agile practices and benefit management, not by the contract type alone",
            "grade": "moderate",
            "boundary": "Norwegian public-sector projects in the second study of [9]",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Direct and indirect connections between type of contract and software project outcome",
                    "url": "https://consensus.app/papers/details/w:2c1c4ef0-cac0-4f17-9ac2-a4923c78e555/?utm_source=claude_desktop",
                    "authors": "Magne Jørgensen",
                    "year": 2017
                },
                {
                    "n": 66,
                    "title": "What Contributes to the Success of IT Projects? Success Factors, Challenges and Lessons Learned from an Empirical Study of Software Projects in the Norwegian Public Sector",
                    "url": "https://consensus.app/papers/details/w:6a6beb7e-981d-48d3-bfa3-c98e1abda3ae/?utm_source=claude_desktop",
                    "authors": "Parastoo Mohagheghi and Magne Jørgensen",
                    "year": 2017
                }
            ]
        }
    ],
    "What guidance does the published research give?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-49",
            "claim": "Proofs of concept are conceptually underdefined, and the literature describes their outcomes but rarely their process",
            "grade": "moderate",
            "boundary": "One research group. [62] is a preprint",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "Proof of Concept as a First-Class Architectural Decision Instrument",
                    "url": "https://consensus.app/papers/details/w:44d1a049-61a1-4576-96e3-fddf057bb77f/?utm_source=claude_desktop",
                    "authors": "Bruno Fernando Antognolli and Fabio Petrillo",
                    "year": 2026
                },
                {
                    "n": 63,
                    "title": "Proofs of Concept as First-Class Architectural Decision Instruments",
                    "url": "https://consensus.app/papers/details/w:28ea240f-a802-4726-a26a-1bd0851183df/?utm_source=claude_desktop",
                    "authors": "Fabio Petrillo and Bruno Fernando Antognolli",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to the failure frequency?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-24",
            "claim": "In 785,326 small marketplace projects, choosing a bid 25 percent below the average bid raised the failure frequency by 9 percent at the same provider skill, and clients who stressed low price chose less skilled providers",
            "grade": "moderate",
            "boundary": "Small-scale web marketplace projects",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "A strong focus on low price when selecting software providers increases the likelihood of failure in software outsourcing projects",
                    "url": "https://consensus.app/papers/details/w:4aa5df1c-cad7-4529-90c0-3b1f9c8f26ac/?utm_source=claude_desktop",
                    "authors": "Magne Jørgensen",
                    "year": 2013
                }
            ]
        }
    ],
    "What happened to the success rate of such projects?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-43",
            "claim": "Flexible scope and frequent delivery raised the success rate of contracted public-sector software projects",
            "grade": "moderate",
            "boundary": "[66]: 35 Norwegian public-sector projects. [9] names agile practices as part of the contract-type difference",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "What Contributes to the Success of IT Projects? Success Factors, Challenges and Lessons Learned from an Empirical Study of Software Projects in the Norwegian Public Sector",
                    "url": "https://consensus.app/papers/details/w:6a6beb7e-981d-48d3-bfa3-c98e1abda3ae/?utm_source=claude_desktop",
                    "authors": "Parastoo Mohagheghi and Magne Jørgensen",
                    "year": 2017
                },
                {
                    "n": 9,
                    "title": "Direct and indirect connections between type of contract and software project outcome",
                    "url": "https://consensus.app/papers/details/w:2c1c4ef0-cac0-4f17-9ac2-a4923c78e555/?utm_source=claude_desktop",
                    "authors": "Magne Jørgensen",
                    "year": 2017
                }
            ]
        }
    ],
    "What happens to cost overruns?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-44",
            "claim": "In outsourced projects, information exchange, joint problem solving and joint decision making between client and provider reduce cost overruns and raise success",
            "grade": "moderate",
            "boundary": "155 offshore projects and 60 outsourced projects. In the 60 projects, the positive effect of joint decision making grew, and the negative effect of continuous analysis shrank, when requirements risk was high (Krancher 2020, already source [65]).",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Offshore Information Systems Project Success: The Role of Social Embeddedness and Cultural Characteristics1",
                    "url": "https://consensus.app/papers/details/w:c54f221f-3b53-43dc-ba15-80e9d81e76cf/?utm_source=claude_desktop",
                    "authors": "Rai",
                    "year": 2009
                },
                {
                    "n": 65,
                    "title": "Agile Software Development Practices and Success in Outsourced Projects: The Moderating Role of Requirements Risk",
                    "url": "https://consensus.app/papers/details/w:8203c974-2bbf-437b-93b8-7fdd62bdc6cc/?utm_source=claude_desktop",
                    "authors": "Oliver Krancher",
                    "year": 2020
                }
            ]
        }
    ],
    "What happens to project success when providers carry more risk?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-17",
            "claim": "When a contract puts more of the overrun risk on the provider, projects are less successful, the provider focuses less on client benefit and the client spends more effort on administration",
            "grade": "moderate",
            "boundary": "[16]: 24 professionals compared target-price contracts with and without a cap on risk sharing",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "Software Development Contracts: The Impact of the Provider's Risk of Financial Loss on Project Success",
                    "url": "https://consensus.app/papers/details/w:af0370bb-64f8-4529-8fd2-9b378fe1c6b0/?utm_source=claude_desktop",
                    "authors": "Magne Joergensen",
                    "year": 2017
                },
                {
                    "n": 9,
                    "title": "Direct and indirect connections between type of contract and software project outcome",
                    "url": "https://consensus.app/papers/details/w:2c1c4ef0-cac0-4f17-9ac2-a4923c78e555/?utm_source=claude_desktop",
                    "authors": "Magne Jørgensen",
                    "year": 2017
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-16",
            "claim": "A fixed-price contract protects the client, because the provider carries the cost risk",
            "grade": "folklore",
            "boundary": "[9] relates fixed price to a higher failure risk, and [16] relates more provider risk to less successful projects",
            "role": "distractor",
            "sources": []
        }
    ],
    "What happens to schedule and cost overruns?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-03",
            "claim": "Requirements volatility significantly increases schedule overrun and cost overrun in software projects",
            "grade": "moderate",
            "boundary": "Survey-based. Frequent communication between users and developers was associated with more stable requirements",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "A study of the impact of requirements volatility on software project performance",
                    "url": "https://consensus.app/papers/details/w:4a4e6082-1141-48fc-b4c9-df0f01d295cf/?utm_source=claude_desktop",
                    "authors": "Didar Zowghi and Nurie Nurmuliani",
                    "year": 2003
                },
                {
                    "n": 70,
                    "title": "Requirements Volatility and Its Impact on Change Effort: Evidence-based Research in Software Development Projects Return to Published Papers",
                    "url": "https://consensus.app/papers/details/w:2b74cdaf-f97e-496a-a5ea-74056734f900/?utm_source=claude_desktop",
                    "authors": "Unknown authors",
                    "year": 2006
                }
            ]
        }
    ],
    "What happens to the project requirements?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-45",
            "claim": "When the client knows the technologies of an outsourced project, requirements are more stable, and stable requirements improve client satisfaction and time performance",
            "grade": "moderate",
            "boundary": "205 US managers of outsourced IT projects",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Client Peripheral Knowledge and Outsourcing Project Outcomes",
                    "url": "https://consensus.app/papers/details/w:4340862d-4e29-4b38-ad37-806c70fc4cf4/?utm_source=claude_desktop",
                    "authors": "Akhilesh Bajaj",
                    "year": 2023
                }
            ]
        }
    ],
    "What made budget overruns less likely in such contracts?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-19",
            "claim": "Contracts whose type matches the transaction, for example time-and-materials when requirements are uncertain, are less likely to overrun budget than contracts that do not match",
            "grade": "moderate",
            "boundary": "Application service provider contracts",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "A Transaction Cost Perspective of the \"Software as a Service\" Business Model",
                    "url": "https://consensus.app/papers/details/w:9a36bda9-80e4-4bd9-94f2-c61094fa8024/?utm_source=claude_desktop",
                    "authors": "Anjana Susarla",
                    "year": 2009
                }
            ]
        }
    ],
    "What risk does research name?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-48",
            "claim": "Using prototype code as production code puts product quality at risk (scalability, security, robustness) and can give stakeholders an overly positive view that pushes an early release",
            "grade": "moderate",
            "boundary": "Reported in [61] from earlier work (Ramesh et al. 2010, Lichter et al. 1994), not measured in a new sample. Lichter adds that the overly positive impression leads customers to ask for the prototype to be evolved into the final system. [60] measured lower robustness in prototyped products.",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "An empirically based model of software prototyping: a mapping study and a multi-case study",
                    "url": "https://consensus.app/papers/details/w:3d618a7a-205c-4341-855e-dd74be9580c3/?utm_source=claude_desktop",
                    "authors": "Elizabeth Bjarnason",
                    "year": 2023
                },
                {
                    "n": 60,
                    "title": "Prototyping Versus Specifying: A Multiproject Experiment",
                    "url": "https://consensus.app/papers/details/w:ff8043ab-e1e4-4ec9-9c1b-48c29e6c9853/?utm_source=claude_desktop",
                    "authors": "Barry W. Boehm",
                    "year": 1984
                }
            ]
        }
    ],
    "What shape did 5,392 projects actually show?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-01",
            "claim": "IT project cost overruns follow a power-law distribution: most projects overrun a little, and a fat tail of projects overrun by extreme amounts",
            "grade": "moderate",
            "boundary": "5,392 projects. A plan that assumes a normal distribution of overruns underestimates the probability of a very large overrun",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "The Empirical Reality of IT Project Cost Overruns: Discovering A Power-Law Distribution",
                    "url": "https://consensus.app/papers/details/w:6728169d-e112-4325-8f52-f7c310e90486/?utm_source=claude_desktop",
                    "authors": "Bent Flyvbjerg",
                    "year": 2022
                },
                {
                    "n": 4,
                    "title": "The Uniqueness of IT Cost Risk: A Cross-Group Comparison of 23 Project Types",
                    "url": "https://consensus.app/papers/details/w:e23041ae-4919-475b-918f-5b551ec98a6e/?utm_source=claude_desktop",
                    "authors": "Bent Flyvbjerg",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of projects removed a library?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-33",
            "claim": "Library migration is common: 41 percent of 19,652 Java projects removed at least one library, and 8 to 25 percent replaced one with another",
            "grade": "moderate",
            "boundary": "Migrations concentrate in logging, JSON, testing and web-service libraries and run mostly in one direction. [50] finds the same pattern in Java, JavaScript and Python",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "A large-scale empirical study on Java library migrations: prevalence, trends, and rationales",
                    "url": "https://consensus.app/papers/details/w:43ae4083-8d81-47e6-a05d-98f7c8a1b664/?utm_source=claude_desktop",
                    "authors": "Hao He",
                    "year": 2021
                },
                {
                    "n": 50,
                    "title": "Self-Admitted Library Migrations in Java, JavaScript, and Python Packaging Ecosystems: A Comparative Study",
                    "url": "https://consensus.app/papers/details/w:d2cec4cd-68e3-459d-a4c1-bb20ff53ff6e/?utm_source=claude_desktop",
                    "authors": "Haiqiao Gu",
                    "year": 2023
                }
            ]
        }
    ],
    "Where did IT rank?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-02",
            "claim": "IT projects have a fatter cost-overrun tail than any of 22 other project types, and IT is the only type whose tail parameter implies an unbounded mean",
            "grade": "moderate",
            "boundary": "One research group across two papers. The authors name bespoke work and fast decisions as likely causes, which their data does not prove",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "The Uniqueness of IT Cost Risk: A Cross-Group Comparison of 23 Project Types",
                    "url": "https://consensus.app/papers/details/w:e23041ae-4919-475b-918f-5b551ec98a6e/?utm_source=claude_desktop",
                    "authors": "Bent Flyvbjerg",
                    "year": 2025
                }
            ]
        }
    ],
    "Which area held the most debt?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-51",
            "claim": "Startups accumulate most of their technical debt in testing, and larger startup teams accumulate more",
            "grade": "moderate",
            "boundary": "86 startup cases",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Exploration of technical debt in start-ups",
                    "url": "https://consensus.app/papers/details/w:bc9b3102-7be3-4829-8445-97235138ebc5/?utm_source=claude_desktop",
                    "authors": "Eriks Klotins",
                    "year": 2018
                }
            ]
        }
    ],
    "Which attribute ranked as most important?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-31",
            "claim": "Practitioners rank cost as the most important attribute when they select a component, and some still treat in-house development as the only option",
            "grade": "moderate",
            "boundary": "Larger organizations with mature products were considerably more cost aware than smaller ones",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Component attributes and their importance in decisions and component selection",
                    "url": "https://consensus.app/papers/details/w:1c2db87a-3d5a-4748-89fd-d7b91b489bfc/?utm_source=claude_desktop",
                    "authors": "Panagiota Chatzipetrou",
                    "year": 2019
                }
            ]
        }
    ],
    "Which kind of factor ranked highest?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-13",
            "claim": "Practitioners and literature reviews rank non-technical factors, such as clear requirements, client involvement and realistic schedules and budgets, above technical factors as software project success factors",
            "grade": "moderate",
            "boundary": "Perceived success factors, not measured effects. [23]: non-technical factors are 94 percent of the factors across 43 articles",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Critical success factors for software projects: A comparative study",
                    "url": "https://consensus.app/papers/details/w:9ec0f3a2-a2b2-4fb2-83fb-67387f3f2822/?utm_source=claude_desktop",
                    "authors": "Hairul Nizam Nasir Mohd and Shamsul Sahibuddin",
                    "year": 2011
                },
                {
                    "n": 24,
                    "title": "Critical success factors in Software Development Projects",
                    "url": "https://consensus.app/papers/details/w:6ad9326f-3e09-4744-bba0-20c8f2f5c556/?utm_source=claude_desktop",
                    "authors": "Moketo Ephraim Bogopa and Carl Marnewick",
                    "year": 2022
                }
            ]
        }
    ],
    "Which payment term gave the lower cost?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-22",
            "claim": "In a randomized field experiment, freelancers paid by the hour delivered at lower cost than freelancers on fixed price, with no better process or product",
            "grade": "moderate",
            "boundary": "16 small projects. A two-hour work-sample test did not predict project performance",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "A field experiment on trialsourcing and the effect of contract types on outsourced software development",
                    "url": "https://consensus.app/papers/details/w:7558d328-86ff-460e-bfda-ba5767a3f122/?utm_source=claude_desktop",
                    "authors": "Magne Jørgensen and Jon Grov",
                    "year": 2021
                }
            ]
        }
    ],
    "Why did the startups take on that debt?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-50",
            "claim": "Startups take on technical debt on purpose to reach a good-enough level, and trade speed to market against restructuring later",
            "grade": "moderate",
            "boundary": "Interview and grounded-theory studies",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Embracing Technical Debt, from a Startup Company Perspective",
                    "url": "https://consensus.app/papers/details/w:1a9eb113-89cd-40ce-85a5-3789f6743147/?utm_source=claude_desktop",
                    "authors": "Terese Besker",
                    "year": 2018
                },
                {
                    "n": 39,
                    "title": "Software Development in Startup Companies: The Greenfield Startup Model",
                    "url": "https://consensus.app/papers/details/w:edb4785b-e0aa-412a-8fbe-a1888c852cbb/?utm_source=claude_desktop",
                    "authors": "Carmine Giardino",
                    "year": 2015
                }
            ]
        }
    ],
};
